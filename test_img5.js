const https = require('https');

const url = 'https://duckduckgo.com/?q=test&iax=images&ia=images';
https.get(url, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
  }
}, (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Set-Cookie:', JSON.stringify(res.headers['set-cookie']));
    
    // Check for vqd in various places
    const vqd1 = data.match(/vqd=([^"&' \n\r\t]+)/);
    console.log('vqd regex1:', vqd1 ? vqd1[1] : 'none');
    
    const vqd2 = data.match(/["']vqd["']\s*:\s*["']([^"']+)["']/);
    console.log('vqd regex2:', vqd2 ? vqd2[1] : 'none');

    const vqd3 = data.match(/vqd["']?\s*[:=]\s*["']?([a-zA-Z0-9_-]+)/);
    console.log('vqd regex3:', vqd3 ? vqd3[1] : 'none');
    
    // Search for any "vqd" in the HTML
    const vqdIdx = data.indexOf('vqd');
    if (vqdIdx >= 0) {
      console.log('vqd found at index:', vqdIdx);
      console.log('Context:', data.substring(Math.max(0, vqdIdx - 30), vqdIdx + 80));
    } else {
      console.log('vqd not found in page');
    }

    // Look for __DDG__ or similar data
    const ddgIdx = data.indexOf('__DDG__');
    console.log('__DDG__ found:', ddgIdx >= 0);
    
    // Look for images data
    const imgDataIdx = data.indexOf('"images"');
    console.log('"images" found:', imgDataIdx >= 0);
    if (imgDataIdx >= 0) {
      console.log('Context:', data.substring(Math.max(0, imgDataIdx - 50), imgDataIdx + 100));
    }

    // Check if vqd is in a script tag
    const scripts = data.match(/<script[^>]*>[\s\S]*?vqd[\s\S]*?<\/script>/g);
    if (scripts) {
      console.log('Scripts with vqd:', scripts.length);
      scripts.forEach((s, i) => {
        const m = s.match(/vqd[^<]{0,100}/);
        if (m) console.log('Script', i, 'vqd context:', m[0]);
      });
    } else {
      console.log('No scripts with vqd found');
    }
  });
}).on('error', (e) => console.log('Error:', e.message));
