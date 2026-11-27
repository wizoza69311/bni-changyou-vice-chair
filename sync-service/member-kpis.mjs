import {spreadsheetRows} from './yearly-visitors.mjs';
const normalize=v=>String(v||'').toLowerCase().replace(/[\s_\-–—／/()（）:：.]/g,'');
const aliases={member:['會員姓名','會員名稱','姓名','membername','member'],surname:['姓氏','會員姓氏','lastname','surname'],given:['名字','會員名字','firstname','givenname'],trainingPoints:['分會教育單位','教育分數','教育點數','ceu','chaptereducationunits'],visitorCount:['來賓','來賓人數','訪客','visitors'],oneToOne:['一對一會面','一對一','121','one-to-ones','one to one'],inside:['提供內部引薦','內部引薦','referralsgiveninside','rgbi'],outside:['提供外部引薦','外部引薦','referralsgivenoutside','rgbo'],dreamReferralAmount:['交易價值','引薦金額','tyfcb','thankyouforclosedbusiness'],weeks:['會議次數','例會次數','weeks','meetings']};
export function parseMemberKpis(text,rosterMembers,records){
 const rows=spreadsheetRows(text), col=(row,names)=>row.findIndex(cell=>names.some(name=>normalize(cell)===normalize(name)));
 let h,at;
 for(let i=0;i<rows.length;i++){
  const c=Object.fromEntries(Object.entries(aliases).map(([key,names])=>[key,col(rows[i],names)]));
  if((c.member>=0||c.surname>=0&&c.given>=0)&&c.visitorCount>=0){h=c;at=i;break;}
 }
 if(!h)throw Error('六個月 KPI 報表缺少會員欄位');
 const needed=['trainingPoints','visitorCount','oneToOne','inside','outside','dreamReferralAmount'];
 const missing=needed.filter(key=>h[key]<0);
 if(missing.length)throw Error(`六個月 KPI 報表缺少欄位：${missing.join(',')}；欄名：${rows[at].join('、')}`);
 const seen=new Set(),kpis=[];
 for(const row of rows.slice(at+1)){
  const raw=h.member>=0?row[h.member]:`${row[h.surname]||''}${row[h.given]||''}`,member=rosterMembers.get(normalize(raw));
  if(!member)continue;
  if(seen.has(member))throw Error(`KPI 會員重複：${member}`);seen.add(member);
  const number=key=>{const raw=String(row[h[key]]??'').replace(/[,\s]/g,'');if(!/^\d+(\.\d+)?$/.test(raw))throw Error(`${member} 的 ${key} 無有效數值`);const n=Number(raw);if(!Number.isFinite(n)||n<0)throw Error('KPI 數值異常');return n;};
  const weeks=h.weeks>=0?number('weeks'):new Set(records.filter(r=>normalize(r.member)===normalize(member)).map(r=>r.date)).size;
  if(!weeks)continue;
  const total=number('inside')+number('outside');
  kpis.push({member,trainingPoints:Math.round(number('trainingPoints')),visitorCount:Math.round(number('visitorCount')),oneToOneWeeklyAverage:number('oneToOne')/weeks,referralTotal:Math.round(total),referralWeeklyAverage:total/weeks,dreamReferralAmount:Math.round(number('dreamReferralAmount'))});
 }
 if(kpis.length<Math.ceil(rosterMembers.size*.8))throw Error(`KPI 只辨識 ${kpis.length}/${rosterMembers.size} 位，未覆寫資料`);
 return kpis;
}
