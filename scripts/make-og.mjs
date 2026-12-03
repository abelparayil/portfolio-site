// Renders public/og.png (the image shown when the site link is shared). Run: npm run og
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#faf9f7"/>
  <text x="96" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="#1a1a1a">Abel Abraham</text>
  <line x1="96" y1="350" x2="1104" y2="350" stroke="#e6e3de" stroke-width="2"/>
  <text x="96" y="420" font-family="Helvetica, Arial, sans-serif" font-size="36" fill="#4a4844">Full-stack engineer — .NET, Angular, TypeScript</text>
  <text x="96" y="474" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#6f6a62">Building production SaaS at PPLIO</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('wrote public/og.png');
