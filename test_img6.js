const https = require('https');
const http = require('http');

async function main() {
  const vqd = '4-265442498721143521796353602473436321107';
  const url = `https://duckduckgo.com/i.js?q=test&vqd=${vqd}&o=json&p=1&f=,,,`;
  const parsed = new URL(url);

  const options = {
    hostname: parsed.hostname,
    path: parsed.pathname + parsed.search,
    method: 'GET',
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'application/json, text/javascript, */*; q=0.01',
      'Accept-Language': 'en-US,en;q=0.9',
      'Referer': 'https://duckduckgo.com/',
      'X-Requested-With': 'XMLHttpRequest',
      'Sec-Fetch-Dest': 'empty',
      'Sec-Fetch-Mode': 'cors',
      'Sec-Fetch-Site': 'same-origin',
      'Connection': 'keep-alive',
    }
  };

  console.log('Requesting:', url);
  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', c => data += c);
    res.on('end', () => {
      console.log('Status:', res.statusCode);
      console.log('Headers:', JSON.stringify(res.headers));
      if (res.statusCode === 200) {
        try {
          const json = JSON.parse(data);
          console.log('Results:', json.results ? json.results.length : 0);
          if (json.results && json.results.length > 0) {
            console.log('First:', JSON.stringify(json.results[0]).substring(0, 500));
          }
        } catch (e) {
          console.log('Parse error:', e.message);
          console.log('Body:', data.substring(0, 500));
        }
      } else {
        console.log('Body:', data.substring(0, 500));
      }
    });
  });
  req.on('error', (e) => console.log('Error:', e.message));
  req.end();
}
main();
