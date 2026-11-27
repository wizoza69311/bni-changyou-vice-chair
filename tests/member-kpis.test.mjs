import test from 'node:test';import assert from 'node:assert/strict';import {parseMemberKpis} from '../sync-service/member-kpis.mjs';
const xml=rows=>'<Workbook>'+rows.map(r=>'<Row>'+r.map(c=>`<Cell><Data>${c}</Data></Cell>`).join('')+'</Row>').join('')+'</Workbook>';
const headers=['會員姓名','分會教育單位','來賓','一對一會面','提供內部引薦','提供外部引薦','交易價值','會議次數'];
test('all KPI values include per-member weeks and comma amounts',()=>{
 const r=parseMemberKpis(xml([headers,['賴伸泰',5,2,12,3,9,'10,000',6]]),new Map([['賴伸泰','賴伸泰']]),[]);
 assert.equal(r[0].oneToOneWeeklyAverage,2);assert.equal(r[0].referralTotal,12);assert.equal(r[0].dreamReferralAmount,10000);
});
test('missing columns and blank data never become zero',()=>{
 assert.throws(()=>parseMemberKpis(xml([headers.slice(0,3),['賴伸泰',5,2]]),new Map(),[]));
 assert.throws(()=>parseMemberKpis(xml([headers,['賴伸泰','',2,12,3,9,0,6]]),new Map([['賴伸泰','賴伸泰']]),[]));
});
