import puppeteer from 'puppeteer-core';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = 'https://product-site-hershey.vercel.app/';

async function capture() {
  console.log('Launching headless Chrome...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--hide-scrollbars']
  });

  // --- 1. CAPTURE DESKTOP ---
  console.log('Opening page for Desktop capture...');
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  await desktopPage.goto(URL, { waitUntil: 'networkidle2', timeout: 60000 });
  
  console.log('Waiting 6s for 3D canvas and animations...');
  await new Promise(r => setTimeout(r, 6000));

  // Scroll down step-by-step to trigger animations
  await desktopPage.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 150);
    });
  });

  await new Promise(r => setTimeout(r, 3000));
  console.log('Capturing Desktop full page screenshot...');
  await desktopPage.screenshot({
    path: path.resolve('public/img/hershey-desktop-live.png'),
    fullPage: true
  });
  await desktopPage.close();

  // --- 2. CAPTURE MOBILE ---
  console.log('Opening page for Mobile capture...');
  const mobilePage = await browser.newPage();
  await mobilePage.setUserAgent(
    'Mozilla/5.0 (iPhone; CPU iPhone OS 16_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.5 Mobile/15E148 Safari/604.1'
  );
  await mobilePage.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await mobilePage.goto(URL, { waitUntil: 'networkidle2', timeout: 60000 });

  console.log('Waiting 6s for mobile rendering...');
  await new Promise(r => setTimeout(r, 6000));

  // Scroll down to trigger mobile animations
  await mobilePage.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 300;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 150);
    });
  });

  await new Promise(r => setTimeout(r, 3000));
  console.log('Capturing Mobile full page screenshot...');
  await mobilePage.screenshot({
    path: path.resolve('public/img/hershey-mobile-live.png'),
    fullPage: true
  });
  await mobilePage.close();

  await browser.close();
  console.log('Both screenshots captured successfully!');
}

capture().catch(err => {
  console.error('Capture error:', err);
  process.exit(1);
});
