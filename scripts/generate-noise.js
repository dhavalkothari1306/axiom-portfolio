/* eslint-disable @typescript-eslint/no-var-requires */
/**
 * Generate a 200x200 grayscale noise texture at public/noise.png.
 *
 * Spec-compatible script (uses the `canvas` package).
 * If you don't have it installed, either:
 * - `npm i canvas`, then `node scripts/generate-noise.js`
 * - or generate via PowerShell (this repo already includes public/noise.png when built by the agent)
 */
const { createCanvas } = require('canvas')
const fs = require('fs')

const size = 200
const canvas = createCanvas(size, size)
const ctx = canvas.getContext('2d')

for (let x = 0; x < size; x += 1) {
  for (let y = 0; y < size; y += 1) {
    const v = Math.floor(Math.random() * 255)
    ctx.fillStyle = `rgb(${v},${v},${v})`
    ctx.fillRect(x, y, 1, 1)
  }
}

fs.writeFileSync('public/noise.png', canvas.toBuffer('image/png'))
console.log('Generated public/noise.png')

