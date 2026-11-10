import test from 'node:test';
import assert from 'node:assert/strict';
import {renewalDaysLeft,renewalDaysLabel} from '../app/renewal-days.ts';
test('renewal countdown uses current calendar date, including overdue and year boundaries',()=>{
 assert.equal(renewalDaysLeft('2026-11-01','2026-11-11'),-10);
 assert.equal(renewalDaysLeft('2026-12-01','2026-11-11'),20);
 assert.equal(renewalDaysLeft('2027-01-01','2026-11-11'),51);
 assert.equal(renewalDaysLeft('2026-12-01','2026-11-12'),19);
 assert.equal(renewalDaysLabel(-10),'已逾期 10 天');
 assert.equal(renewalDaysLabel(0),'今天到期');
 assert.equal(renewalDaysLabel(20),'剩 20 天');
});
