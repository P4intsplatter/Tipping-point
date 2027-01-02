import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Exercise the same embedded models that ship in the offline page.
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const source=html.slice(html.indexOf('// Deep-sea models'),html.indexOf('const oceanArt='));
const {vents}=runInNewContext(source+';({vents})');
test('vents require a food web, with recovery possible after the shift',()=>{
 for(const manage of [false,true]){
  const g=vents.init();
  for(let i=0;i<240;i++){
   if(manage&&i%5===0)g.p[g.p.indexOf(Math.min(...g.p))]+=32;
   if(i===180)g.band=0;
   vents.step(g);
   assert.ok(g.p.every(x=>x>=0&&x<=100));
  }
  assert.equal(vents.score(g),manage?3:0);
 }
});
