require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const https = require('https');
const { execFile } = require('child_process');

const app = express();
const PORT = 3000;

// Логируем ошибки, чтобы сервер не падал молча
process.on('uncaughtException', (err) => {
    console.error('💥 КРИТИЧЕСКАЯ ОШИБКА:', err);
});

app.use(express.json({ limit: '50mb' }));
app.use(cors());
app.use(express.static(__dirname));

const YTDLP_PATH = path.join(__dirname, 'yt-dlp.exe');
let downloadCounter = 0;
const REMOVE_BG_API_KEY = process.env.REMOVE_BG_API_KEY;

// Проверка движка yt-dlp
async function ensureYtDlp() {
    if (fs.existsSync(YTDLP_PATH) && fs.statSync(YTDLP_PATH).size > 1024 * 1024) return true;
    console.log('⏳ Загрузка yt-dlp...');
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(YTDLP_PATH);
        https.get('https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe', (res) => {
            if (res.statusCode >= 300) {
                https.get(res.headers.location, (r) => r.pipe(file));
            } else {
                res.pipe(file);
            }
            file.on('finish', () => { file.close(); resolve(true); });
        }).on('error', reject);
    });
}

// Эндпоинт для видео
app.get('/download', async (req, res) => {
    const videoUrl = req.query.url;
    try {
        await ensureYtDlp();
        downloadCounter++;
        console.log(`📥 Качаем #${downloadCounter}: ${videoUrl}`);
        execFile(YTDLP_PATH, [
            videoUrl, '-g', '-f', 'bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[height<=1080][ext=mp4]/best',
            '--no-playlist', '--no-check-certificates', '--js-runtimes', 'node',
            '--extractor-args', 'youtube:player_client=android,web',
            '--user-agent', 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36'
        ], (error, stdout) => {
            if (error) return res.status(500).send('Ошибка yt-dlp');
            const directUrl = stdout.split('\n').find(line => line.trim().startsWith('http'))?.trim();
            if (!directUrl) return res.status(500).send('Ошибка извлечения ссылки yt-dlp');
            res.setHeader('Content-Disposition', `attachment; filename="video_${downloadCounter}.mp4"`);
            https.get(directUrl, (v) => v.pipe(res));
        });
    } catch (e) { res.status(500).send(e.message); }
});

// Эндпоинт для фото (Remove.bg)
app.post('/remove-bg', (req, res) => {
    const { image } = req.body;
    if (!image) return res.status(400).send('No image');
    console.log('✂️  Вырезаем фон...');
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

    const apiReq = https.request({
        hostname: 'api.remove.bg',
        path: '/v1.0/removebg',
        method: 'POST',
        headers: { 'X-Api-Key': REMOVE_BG_API_KEY, 'Content-Type': 'application/json' }
    }, (apiRes) => {
        let chunks = [];
        apiRes.on('data', (d) => chunks.push(d));
        apiRes.on('end', () => {
            if (apiRes.statusCode === 200) {
                res.setHeader('Content-Type', 'image/png');
                res.send(Buffer.concat(chunks));
                console.log('✅ Готово!');
            } else {
                res.status(apiRes.statusCode).send('API Error');
            }
        });
    });
    apiReq.on('error', (e) => res.status(500).send(e.message));
    apiReq.write(JSON.stringify({ image_file_b64: base64Data, size: 'auto' }));
    apiReq.end();
});

// Эндпоинт для поиска (Materials)
app.get('/api/search', (req, res) => {
    const query = req.query.q;
    const type = req.query.type || 'web';
    if (!query) return res.status(400).json({ error: 'No query' });

    if (type === 'images') {
        const offset = parseInt(req.query.offset) || 0;
        const bingUrl = `https://www.bing.com/images/search?q=${encodeURIComponent(query)}&first=${offset + 1}&FORM=IRFLTR`;
        https.get(bingUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' } }, (pageRes) => {
            let html = '';
            pageRes.on('data', (c) => html += c);
            pageRes.on('end', () => {
                try {
                    const results = [];
                    const iuscRegex = /class="iusc"[^>]*m="([^"]+)"/g;
                    let match;
                    while ((match = iuscRegex.exec(html)) !== null) {
                        try {
                            const mAttr = match[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
                            const meta = JSON.parse(mAttr);
                            if (meta.murl) {
                                results.push({
                                    title: meta.t || '',
                                    image: meta.murl,
                                    thumbnail: meta.turl || meta.murl,
                                    url: meta.purl || '',
                                    width: parseInt(meta.sw) || 0,
                                    height: parseInt(meta.sh) || 0,
                                });
                            }
                        } catch (e) { /* skip malformed entry */ }
                    }
                    res.json(results);
                } catch (e) {
                    res.json([]);
                }
            });
        }).on('error', () => res.json([]));
    } else {
        const body = `q=${encodeURIComponent(query)}`;
        const reqDuck = https.request({
            hostname: 'html.duckduckgo.com',
            path: '/html/',
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0',
                'Content-Length': Buffer.byteLength(body)
            }
        }, (apiRes) => {
            let html = '';
            apiRes.on('data', (c) => html += c);
            apiRes.on('end', () => {
                const results = [];
                const resultBlocks = html.split('<div class="result ');
                for (let i = 1; i < resultBlocks.length; i++) {
                    const block = resultBlocks[i];
                    const urlMatch = block.match(/<a[^>]+class="result__a"[^>]+href="([^"]+)"/);
                    const titleMatch = block.match(/<a[^>]+class="result__a"[^>]*>([\s\S]*?)<\/a>/);
                    const snippetMatch = block.match(/<a[^>]+class="result__snippet"[^>]*>([\s\S]*?)<\/a>/);
                    if (urlMatch && titleMatch) {
                        results.push({
                            url: urlMatch[1],
                            title: titleMatch[1].replace(/<[^>]+>/g, ''),
                            snippet: snippetMatch ? snippetMatch[1].replace(/<[^>]+>/g, '') : '',
                        });
                    }
                }
                res.json(results);
            });
        });
        reqDuck.on('error', () => res.status(500).json([]));
        reqDuck.write(body);
        reqDuck.end();
    }
});

app.listen(PORT, () => {
    console.log(`🚀 СУПЕР-СЕРВЕР ЗАПУЩЕН: http://localhost:${PORT}`);
    console.log(`📂 Папка проекта: ${__dirname}`);

}).on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ ПОРТ ${PORT} ЗАНЯТ! Закрой другие программы или смени порт.`);
    } else {
        console.error('❌ ОШИБКА ЗАПУСКА:', err);
    }
});