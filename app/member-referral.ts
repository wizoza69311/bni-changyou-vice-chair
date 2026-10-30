// PALMS has one record per member/meeting, including absence and substitutes.
export function memberReferralAverage(records: {date:string}[], total:number|null|undefined) {
  const weeks=new Set(records.map(record=>record.date)).size;
  return {weeks, average:weeks>0&&total!=null?total/weeks:null};
}
