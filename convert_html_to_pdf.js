const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function convertHtmlToPdf() {
  const htmlPath = path.join(__dirname, 'Hospital_Management_Documentation.html');
  const pdfPath = path.join(__dirname, 'Hospital_Management_Documentation_fixed.pdf');

  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  console.log('Opening new page...');
  const page = await browser.newPage();

  console.log('Reading HTML file...');
  const htmlContent = fs.readFileSync(htmlPath, 'utf8');

  console.log('Setting content...');
  await page.setContent(htmlContent, { waitUntil: 'networkidle0' });

  console.log('Generating PDF...');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '1in',
      right: '1in',
      bottom: '1in',
      left: '1in'
    }
  });

  console.log('Closing browser...');
  await browser.close();

  console.log(`PDF generated successfully: ${pdfPath}`);
}

convertHtmlToPdf().catch(console.error);