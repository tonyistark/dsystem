const fs = require('fs');
const { createCanvas } = require('canvas');

// Create a 512x512 canvas
const canvas = createCanvas(512, 512);
const ctx = canvas.getContext('2d');

// Fill with purple background
ctx.fillStyle = '#8b5cf6';
ctx.fillRect(0, 0, 512, 512);

// Draw white "V" text
ctx.fillStyle = 'white';
ctx.font = 'bold 300px Arial';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('V', 256, 256);

// Save to PNG
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync('build/icon.png', buffer);

console.log('Icon created successfully!');
