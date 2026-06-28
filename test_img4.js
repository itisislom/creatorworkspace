const https = require('https');
const url = require('url');

function fetchWithCookies(targetUrl, cookieJar) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const options = {
      hostname: parsed.hostname,
      path: parsed.pathname + parsed.search,
      method: 'GET',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Sec-Fetch-User': '?1',
        'Cache-Control': 'max-age=0',
      }
    };
    if (cookieJar) {
      options.headers['Cookie'] = cookieJar;
    }
    https.get(options, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: data }));
    }).on('error', reject);
  });
}

async function main() {
  // First, get the main search page to get cookies and vqd
  const page = await fetchWithCookies('https://duckduckgo.com/?q=test&iax=images&ia=images');
  console.log('Page status:', page.status);
  
  // Extract cookies
  let cookies = '';
  if (page.headers['set-cookie']) {
    const setCookies = Array.isArray(page.headers['set-cookie']) ? page.headers['set-cookie'] : [page.headers['set-cookie']];
    cookies = setCookies.map(c => c.split(';')[0]).join('; ');
    console.log('Cookies:', cookies);
  }

  // Extract vqd
  const vqdMatch = page.body.match(/vqd=([^"& ]+)/);
  const vqd = vqdMatch ? vqdMatch[1] : '';
  console.log('VQD:', vqd);

  if (!vqd) {
    console.log('No VQD found');
    return;
  }

  // Now try image API with cookies and proper headers
  const imgUrl = `https://duckduckgo.com/i.js?q=test&vqd=${vqd}&o=json&p=1&f=,,,`;
  console.log('Fetching images...');
  
  const result = await fetchWithCookies(imgUrl, cookies);
  console.log('Image API status:', result.status);
  console.log('Response headers:', JSON.stringify(result.headers));
  console.log('Body (first 1000):', result.body.substring(0, 1000));
}
main();
