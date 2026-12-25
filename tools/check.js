// usage: node tools/check.js <id> [<id> ...]   — hold move files to the contract, one line each
const path = require('node:path');
const check = require('../tests/contract.js');
let bad = 0;
for (const id of process.argv.slice(2)) {
  try {
    const move = require(path.join(__dirname, '../public/moves', id + '.js'));
    if (move.id !== id) throw new Error('file name does not match id ' + move.id);
    check(move);
    console.log('ok   ' + id);
  } catch (e) { bad++; console.log('FAIL ' + id + ': ' + e.message); }
}
process.exit(bad ? 1 : 0);
