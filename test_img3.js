const https = require('https');

function fetch(url, options) {
  return new Promise((resolve, reject) => {
    https.get(url, options, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

async function main() {
  // Get vqd from page
  const page = await fetch('https://duckduckgo.com/?q=test&iax=images&ia=images', {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
  });
  const vqdMatch = page.body.match(/vqd=([^"& ]+)/);
  const vqd = vqdMatch ? vqdMatch[1] : '';
  console.log('VQD:', vqd || 'not found');

  if (!vqd) {
    console.log('Could not find vqd token');
    return;
  }

  const imgUrl = `https://duckduckgo.com/i.js?q=test&vqd=${vqd}&o=json&p=1&f=,,,`;
  console.log('Fetching:', imgUrl);
  
  const result = await fetch(imgUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      'Accept': 'application/json, text/javascript, */*; q=0.01',
      'Referer': 'https://duckduckgo.com/',
      'Cookie': 'd=1'
    }
  });
  console.log('Status:', result.status);
  if (result.status === 200) {
    try {
      const json = JSON.parse(result.body);
      console.log('Results:', json.results ? json.results.length : 0);
      if (json.results && json.results.length > 0) {
        console.log('First:', JSON.stringify(json.results[0]).substring(0, 400));
      }
    } catch (e) {
      console.log('Parse error:', e.message);
      console.log('Body:', result.body.substring(0, 500));
    }
  } else {
    console.log('Body:', result.body.substring(0, 500));
  }
}
main();
