const https = require('https');
const url = 'https://duckduckgo.com/i.js?q=test&o=json';
const options = {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'application/json, text/javascript, */*; q=0.01',
    'Accept-Language': 'en-US,en;q=0.9',
    'Referer': 'https://duckduckgo.com/',
    'X-Requested-With': 'XMLHttpRequest'
  }
};
https.get(url, options, (res) => {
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
          console.log('First:', JSON.stringify(json.results[0]).substring(0, 300));
        }
      } catch (e) {
        console.log('Parse error:', e.message);
        console.log('Data:', data.substring(0, 500));
      }
    } else {
      console.log('Data:', data.substring(0, 500));
    }
  });
}).on('error', (e) => console.log('Error:', e.message));
