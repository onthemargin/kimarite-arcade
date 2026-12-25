// usage: node tools/frame.js <id> <t> <out.ppm>   — one frame of the pixel animation, t from 0 to 1
const path = require('node:path');
const R = require('../public/rig.js'), G = require('../public/raster.js');
const [id, t, out] = process.argv.slice(2);
const move = require(path.join(__dirname, '../public/moves', id + '.js'));
const px = G.rgba(G.frame(R.sample(move, +t)));
const b = Buffer.alloc(R.W * R.H * 3);
for (let i = 0; i < R.W * R.H; i++) { b[i * 3] = px[i * 4]; b[i * 3 + 1] = px[i * 4 + 1]; b[i * 3 + 2] = px[i * 4 + 2]; }
require('node:fs').writeFileSync(out, Buffer.concat([Buffer.from(`P6 ${R.W} ${R.H} 255\n`), b]));
