const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'Seedline.html'), 'utf8');
const source = html.slice(html.indexOf('function roundEven('), html.indexOf('// HGSS startup location'));
const invalid = html.slice(html.indexOf('function invalid('), html.indexOf('for(let el of inputs)'));
const next = s => (Math.imul(s, 0x41c64e6d) + 0x6073) >>> 0;
const hex = s => s.toString(16).toUpperCase().padStart(8,'0');
const api = new Function('next','hex',source + invalid +
  ';return {eggTraits,eggDefaults,pickupAt,eggSearch,eggSearchProblem,schedule,planForMatch,goalTitle,nearby,ivsFit}')(next,hex);

// First egg and pickup vectors from Admiral-Fish/PokeFinder Test/Gen4/egg4.json
// HeartGold Bulbasaur, with and without international parents.
const perfect = Array(6).fill(31);
const egg = {...api.eggDefaults(), A:perfect, B:perfect,ratio:'31'};
const profile = {method:'egg',tid:12345,sid:54321,egg};
const first = api.eggTraits(0,profile);
assert.equal(parseInt(first.pid,16),2357136044);
assert.equal(first.ability,0);
assert.equal(first.nature,'Rash');
assert.equal(first.gender,'Male');
assert.equal(first.shiny,false);
assert.equal(parseInt(api.eggTraits(0,{...profile,egg:{...egg,masuda:true}}).pid,16),2745925320);
const examples = [[[31,0,0,31,26,31],[2,0,0,2,0,1]],
  [[31,31,26,31,20,17],[2,2,0,2,0,0]],
  [[31,19,31,31,12,16],[2,0,1,2,0,0]],
  [[16,13,31,31,31,2],[0,0,1,2,1,0]],
  [[2,18,31,22,31,31],[0,0,1,0,2,1]],
  [[31,31,24,31,11,5],[1,1,0,2,0,0]],
  [[5,30,31,31,25,31],[0,0,2,1,0,2]],
  [[27,31,31,31,31,19],[0,2,1,1,0,0]],
  [[19,1,31,31,31,12],[0,0,2,2,1,0]],
  [[12,31,27,2,31,31],[0,1,0,0,2,1]]];
examples.forEach(([iv,origins],advance)=>{
  const res=api.pickupAt(0,advance,egg);
  assert.deepEqual(res.iv,iv);
  assert.deepEqual(res.source,origins.map(n=>['–','A','B'][n]));
});
assert.deepEqual(api.pickupAt(0,0,{A:[1,2,3,4,5,6],B:[11,12,13,14,15,16]}).iv,[11,0,0,14,26,6]);
assert.equal(api.ivsFit([null,31,31,0,31,31],egg.want),false);
assert.ok(api.eggSearchProblem({egg:{...api.eggDefaults(),stage:'pickup'}}));
assert.ok(api.eggSearchProblem({egg,tid:'',sid:''}));
function search(p){
  const iter=api.eggSearch(p);
  let r;
  do { r=iter.next() } while(!r.done);
  return r.value;
}
// Equivalent shiny XOR, synthetic IDs.
const p={method:'egg',tid:0,sid:14,date:'2026-12-29',actual:53,second:53,cd:183,cs:14,min:14000,beeps:6,
  egg:{...egg,ratio:'127',gender:'Female',nature:'Adamant',ability:'1',low:2879,high:2879,parity:'1'}};
const match=search(p);
assert.deepEqual(match,{seed:0x9C070B59,delay:2879,clock:'07:11',goal:0});
assert.equal(api.schedule({...p,...match}).seed,match.seed);
assert.deepEqual(api.eggTraits(match.seed,p),{pid:'D459D455',nature:'Adamant',gender:'Female',shiny:true,ability:1});
assert.equal(search({...p,egg:{...p.egg,parity:'0'}}),null);
const held=api.planForMatch({seed:match.seed,end:23},p,match.seed);
assert.equal(held.k,null);
assert.equal(api.goalTitle(held,23),'First egg seed matched');
assert.equal(api.nearby(match.seed,1,p),null);
const pickup={...p,egg:{...p.egg,stage:'pickup',low:1001,high:1051}};
const hit=search(pickup);
assert.ok(hit);
assert.equal(api.schedule({...pickup,...hit}).seed,hit.seed);
assert.ok(api.ivsFit(api.pickupAt(hit.seed,hit.goal,pickup.egg).iv,egg.want));
const target={...pickup,...hit};
assert.equal(api.planForMatch({seed:hit.seed,end:hit.goal+1},target,hit.seed).k,hit.goal);
assert.equal(api.planForMatch({seed:hit.seed+2,end:10},target,hit.seed).kind,'none');
// A partially known parent can supply the three exact IVs needed for this roll.
const sparse={...pickup,egg:{...pickup.egg,A:Array(6).fill(null),B:[31,null,null,null,31,31],
  low:1001,high:1001,start:39,end:39}};
const sparseHit=search(sparse);
assert.deepEqual(sparseHit,{seed:0x950E0403,delay:1001,clock:'14:04',goal:39});
assert.deepEqual(api.pickupAt(sparseHit.seed,39,sparse.egg).iv,[31,31,31,11,31,31]);
assert.equal(api.eggTraits(0,{...profile,sid:'',egg:{...egg,masuda:true}}),null);
assert.equal(api.eggTraits(0,{...profile,egg:{...egg,ratio:'255'}}).gender,'Genderless');
assert.equal(api.eggTraits(0,{...profile,egg:{...egg,ratio:'254'}}).gender,'Female');
assert.equal(api.eggTraits(0,{...profile,egg:{...egg,ratio:'0'}}).gender,'Male');
assert.equal(api.eggTraits(match.seed,{...p,egg:{...p.egg,masuda:true}}).pid,'D459D455');
assert.equal(api.eggSearchProblem({...sparse,egg:{...sparse.egg,start:40}}),'Minimum pickup advance exceeds maximum.');
assert.equal(api.eggSearchProblem(sparse),'');
assert.equal(api.planForMatch({seed:match.seed+1,end:23},p,match.seed).kind,'none');
console.log('PASS: HGSS egg traits, Masuda, ten inheritance vectors, both searches and stage-aware verification');
