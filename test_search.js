const https = require('https');
const body = 'q=test';
const req = https.request({
  hostname: 'html.duckduckgo.com',
  path: '/html/',
  method: 'POST',
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
    'User-Agent': 'Mozilla/5.0',
    'Content-Length': Buffer.byteLength(body)
  }
}, (res) => {
  let html = '';
  res.on('data', c => html += c);
  res.on('end', () => {
    const resultA = html.match(/result__a/g);
    const resultSnippet = html.match(/result__snippet/g);
    console.log('result__a count:', resultA ? resultA.length : 0);
    console.log('result__snippet count:', resultSnippet ? resultSnippet.length : 0);

    const anchors = html.match(/<a[^>]*class="[^"]*result__a[^"]*"[^>]*>/g);
    console.log('result__a anchors:', anchors ? anchors.length : 0);
    if (anchors) {
      for (let i = 0; i < Math.min(3, anchors.length); i++) {
        console.log('  anchor', i, ':', anchors[i].substring(0, 250));
      }
    }

    const snippets = html.match(/<a[^>]*class="[^"]*result__snippet[^"]*"[^>]*>[\s\S]*?<\/a>/g);
    console.log('result__snippet matches:', snippets ? snippets.length : 0);
  });
});
req.write(body);
req.end();
