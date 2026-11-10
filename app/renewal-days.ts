export function renewalDaysLeft(expiryDate:string,today:string):number {
  return Math.round((Date.parse(`${expiryDate}T00:00:00+08:00`)-Date.parse(`${today}T00:00:00+08:00`))/86400000);
}
export function renewalDaysLabel(days:number):string {
  return !Number.isFinite(days)?'日期待確認':days<0?`已逾期 ${-days} 天`:days===0?'今天到期':`剩 ${days} 天`;
}
