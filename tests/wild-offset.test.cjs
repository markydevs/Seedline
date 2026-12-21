const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'Seedline.html'), 'utf8');
const source = html.slice(html.indexOf('function hasIds('), html.indexOf('function seedTime('));
const planning = html.slice(html.indexOf('function planForMatch('), html.indexOf('function advanceLabel('));
const next = s => (Math.imul(s, 0x41c64e6d) + 0x6073) >>> 0;
const hex = n => (n >>> 0).toString(16).toUpperCase().padStart(8, '0');
const two = n => String(n).padStart(2, '0');
const api = new Function('next', 'hex', 'two', source + planning +
  ';return {wildAt,wildOffset,loadSettings,planForMatch,remainingFor}')(next, hex, two);
const seed = 0x2F021077;
// Synthetic trainer IDs with the same shiny XOR.
const base = {method: 'KW', goal: 136, wildLead: 'Timid', wildSlots: '', tid: 0, sid: 14};
const fresh = api.loadSettings(base);
const migrated = api.loadSettings({...base, wildOffset: '1'});
assert.equal(api.wildOffset(fresh), 0);
assert.equal(api.wildOffset(migrated), 0);
assert.equal(api.loadSettings({...migrated, wildOffset: 1}).wildOffset, 1);
assert.equal(api.loadSettings({...base, wildOffset: 2}).wildOffset, 2);
const missed = api.wildAt(seed, 135, fresh);
assert.deepEqual(missed, {pid:'923F62E5', nature:'Gentle', slot:1, iv:[8,6,3,27,15,22], shiny:false});
const target = api.wildAt(seed, 136, fresh);
assert.deepEqual(target, {pid:'39943999', nature:'Timid', slot:4, iv:[24,31,14,31,30,31], shiny:true});
const plan = api.planForMatch({seed,end:131}, migrated, seed);
assert.equal(plan.k, 136);
assert.equal(api.remainingFor(plan, 131), 5);
assert.equal(api.remainingFor(plan, 136), 0);
console.log('PASS: wild encounter offset, legacy migration, shiny prediction and exact stop');
