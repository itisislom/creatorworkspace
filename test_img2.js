const https = require('https');
const url = 'https://duckduckgo.com/?q=test&iax=images&ia=images';
https.get(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  }
}, (res) => {
  let html = '';
  res.on('data', c => html += c);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    const vqdMatch = html.match(/vqd=([^"& ]+)/);
    console.log('VQD:', vqdMatch ? vqdMatch[1] : 'not found');

    const imgMatch = html.match(/window\.__DDG__\s*=\s*({[\s\S]+?});/);
    if (imgMatch) {
      console.log('Found __DDG__ data, length:', imgMatch[1].length);
      try {
        const data = JSON.parse(imgMatch[1]);
        console.log('Keys:', Object.keys(data));
      } catch (e) {
        console.log('Parse error:', e.message);
        console.log('First 500 chars:', imgMatch[1].substring(0, 500));
      }
    } else {
      console.log('No __DDG__ found');
      const scripts = html.match(/<script[^>]*>[\s\S]*?<\/script>/g);
      console.log('Scripts:', scripts ? scripts.length : 0);
      const imagesData = html.match(/images/gi);
      console.log('images mentions:', imagesData ? imagesData.length : 0);
      console.log('HTML length:', html.length);
      console.log('First 2000 chars:', html.substring(0, 2000));
    }
  });
}).on('error', (e) => console.log('Error:', e.message));
