const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.on('requestfailed', request =>
    console.log('REQUEST FAILED:', request.url(), request.failure().errorText)
  );

  console.log('Navigating to https://sak-nsilme.onrender.com...');
  await page.goto('https://sak-nsilme.onrender.com', { waitUntil: 'networkidle2' });
  console.log('Page loaded. Checking for #root content...');
  
  const rootContent = await page.evaluate(() => document.getElementById('root').innerHTML);
  console.log('Root innerHTML length:', rootContent.length);
  
  await browser.close();
})();
