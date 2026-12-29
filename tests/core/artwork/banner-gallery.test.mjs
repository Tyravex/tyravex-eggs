import test from 'node:test';
import assert from 'node:assert/strict';
import {parseArtwork} from '../../../src/core/artwork/artwork-v1.mjs';
const first={id:'primary',name:'Primary',image:{path:'artwork/game/one.png',sha256:'a'.repeat(64)}};
const second={id:'alternate',name:'Alternate',image:{path:'artwork/game/two.png',sha256:'b'.repeat(64)}};
test('one Egg may declare several independently verified banner choices',()=>{
 assert.deepEqual(parseArtwork({banners:[first,second]}),[first.image,second.image]);
});
test('banner choices reject duplicate IDs, traversal and excessive lists',()=>{
 for(const banners of [[first,first],Array(9).fill(first),[{...first,image:{...first.image,path:'../private.png'}}]])
  assert.throws(()=>parseArtwork({banners}));
});
