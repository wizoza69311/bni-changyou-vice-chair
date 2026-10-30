import test from 'node:test';
import assert from 'node:assert/strict';
import {memberReferralAverage} from '../app/member-referral.ts';
test('personal weeks include every attendance code and deduplicate dates',()=>{
 const records=['P','A','L','M','S'].map((code,i)=>({date:`2026-10-${String(i+1).padStart(2,'0')}`,code}));
 assert.deepEqual(memberReferralAverage([...records,records[0]],10),{weeks:5,average:2});
});
test('no personal weeks or missing total does not fall back to chapter weeks',()=>{
 assert.deepEqual(memberReferralAverage([],20),{weeks:0,average:null});
 assert.equal(memberReferralAverage([{date:'2026-10-29'}],null).average,null);
 assert.equal(memberReferralAverage([{date:'2026-10-29'}],0).average,0);
});
