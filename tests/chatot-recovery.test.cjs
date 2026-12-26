const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'Seedline.html'), 'utf8');
const audio = html.slice(html.indexOf('const RATE=12000'), html.indexOf('function roundEven('));
const worker = html.slice(html.indexOf('function liveWorkerSource('), html.indexOf('function cancelLive('));
const api = new Function(audio + worker +
  ';return {analyzeCries, liveJob, liveWorkerSource, settledCries, scan, next, hz}')();

// Simulated observations only. No microphone data or trainer IDs.
const seed = 0x80090b73;
const target = seed + 0x1000000 + 10;
function clip(start, count, missing = []) {
  const readings = [];
  let state = seed;
  for (let i = 1; i <= start + count; i++) {
    state = api.next(state);
    if (i <= start || missing.includes(i)) continue;
    const t = (i - start) * .8;
    readings.push({t, end: t + .3, f: api.hz(state) + .12 * Math.sin(i)});
  }
  return readings;
}
function live(readings) {
  let result;
  const self = {postMessage: value => { result = structuredClone(value); }};
  new Function('self', api.liveWorkerSource())(self);
  const settled = api.settledCries(readings, readings.at(-1).end + .5);
  self.onmessage({data: structuredClone(api.liveJob(settled, target))});
  return result.m;
}
const analyze = (readings, prior) => api.analyzeCries(readings, target, prior).m;
const near = analyze(clip(2, 12));
assert.ok(near.ok && !near.extended);
assert.equal(near.end, 14);
assert.equal(analyze(clip(14, 3), near).end, 17);
assert.equal(analyze(clip(2, 12, [8])).shift, 1);
assert.equal(analyze(clip(1500, 8)).end, 1508);
assert.equal(analyze(clip(1450, 8), near).end, 1458);
assert.ok(!analyze(clip(96, 7)).ok);
const tail = analyze([{f: 900, t: 0}, ...clip(500, 8)]);
assert.ok(tail.ok && tail.suffix && tail.end === 508);

// Late start, several internal gaps, then a single pitch after a longer gap.
const omitted = [109, 111, 114, 115, 120, 122, 124, 125, 126, 127];
const sparse = clip(96, 32, omitted);
const uncertain = analyze(sparse);
assert.ok(uncertain.partial && !uncertain.ok);
assert.equal(uncertain.seed, seed);
sparse.hints = [{t: 24.8, f: clip(126, 1)[0].f}];
const recovered = analyze(sparse);
assert.deepEqual(live(sparse), recovered);
assert.ok(recovered.ok && recovered.repair);
assert.deepEqual([recovered.seed, recovered.t, recovered.d, recovered.k, recovered.end],
  [seed, -1, -10, 96, 128]);
assert.equal(recovered.missing, omitted.length);
assert.deepEqual(recovered.mapped, Array.from({length: 32}, (_, i) => 97 + i)
  .filter(i => !omitted.includes(i)));
assert.equal(recovered.expected.length, sparse.length);
assert.ok(recovered.rms < .2);
assert.equal(analyze(clip(128, 4), recovered).end, 132);

// Refuse to guess when later sounds disagree, or the time gaps are impossible.
// Advances 185 and 186 differ by less than 0.3 Hz. Both fit the time window.
const ambiguous = clip(176, 11, [186]);
assert.ok(analyze(ambiguous).partial);
assert.ok(!analyze([...sparse, {t: 26.5, f: 900}]).ok);
assert.ok(!analyze(sparse.map((v, i) => ({...v, t: i * .4}))).ok);
assert.equal(analyze(api.scan(new Float32Array(48000), 48000)), null);
assert.ok(!analyze(Array.from({length: 12}, (_, i) => ({t: i, f: 1000}))).ok);
assert.equal(analyze(clip(0, 181)), null);
console.log('PASS: Chatot recovery, skipped starts, live worker, gaps, continuations and rejection');
