import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {assess} from './health.mjs';
const input=JSON.parse(await readFile(new URL('./releases.example.json',import.meta.url)));
test('selects earlier healthy revisions with enough samples',()=>{
 const result=assess(input);
 assert.deepEqual(result.candidates.map(r=>r.version),['v1.2.0']);
 assert.equal(result.releases[0].healthy,false);
 assert.equal(result.releases[2].healthy,false);
});
test('rejects corrupt metrics and excludes zero samples',()=>{
 assert.throws(()=>assess({...input,releases:[{...input.releases[0],errors:-1}]}));
 assert.throws(()=>assess({...input,currentVersion:'missing'}));
 const result=assess({...input,releases:input.releases.map(r=>({...r,requests:0,errors:0}))});
 assert.equal(result.candidates.length,0);
});
