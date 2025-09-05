const fs = require('fs');
const path = require('path');

console.log('🚀 TechFlow Deployment Checker');
console.log('================================');

// Check if dist folder exists
const distPath = path.join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
    console.error('❌ dist folder not found! Run "npm run build" first.');
    process.exit(1);
}

// Check required files
const requiredFiles = ['index.html', 'bundle.js', 'styles.css'];
const missingFiles = [];

requiredFiles.forEach(file => {
    const filePath = path.join(distPath, file);
    if (!fs.existsSync(filePath)) {
        missingFiles.push(file);
    }
});

if (missingFiles.length > 0) {
    console.error('❌ Missing required files:', missingFiles.join(', '));
    process.exit(1);
}

// Check file sizes
console.log('📁 Build files:');
requiredFiles.forEach(file => {
    const filePath = path.join(distPath, file);
    const stats = fs.statSync(filePath);
    const sizeKB = Math.round(stats.size / 1024);
    console.log(`   ✅ ${file} (${sizeKB} KB)`);
});

// Check HTML content
const htmlPath = path.join(distPath, 'index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

if (!htmlContent.includes('bundle.js')) {
    console.error('❌ HTML file missing bundle.js reference');
    process.exit(1);
}

if (!htmlContent.includes('styles.css')) {
    console.error('❌ HTML file missing styles.css reference');
    process.exit(1);
}

if (!htmlContent.includes('root')) {
    console.error('❌ HTML file missing root div');
    process.exit(1);
}

console.log('✅ HTML file structure looks good');

// Check CSS content
const cssPath = path.join(distPath, 'styles.css');
const cssContent = fs.readFileSync(cssPath, 'utf8');

if (!cssContent.includes('.header')) {
    console.error('❌ CSS file missing header styles');
    process.exit(1);
}

if (!cssContent.includes('.hero')) {
    console.error('❌ CSS file missing hero styles');
    process.exit(1);
}

if (!cssContent.includes('.footer')) {
    console.error('❌ CSS file missing footer styles');
    process.exit(1);
}

console.log('✅ CSS file contains all component styles');

console.log('');
console.log('🎉 Build is ready for deployment!');
console.log('');
console.log('📋 Deployment options:');
console.log('   1. Drag & drop the "dist" folder to netlify.com');
console.log('   2. Connect your Git repository to Netlify');
console.log('   3. Use Netlify CLI: netlify deploy --prod --dir=dist');
console.log('');
console.log('🔗 Your site will be available at: https://your-site-name.netlify.app');
