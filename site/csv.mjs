// Keep spreadsheet formula triggers inert, even after whitespace or formatting marks.
export function csvCell(value){
  let text=String(value)
  if(/^[\s\p{Cf}\p{Cc}]*[=+@＝＋＠－-]|^[\t\r\n]/u.test(text)) text="'"+text
  return '"'+text.replaceAll('"','""')+'"'
}
export function csv(rows){
  const header=['Line','Identifier','Format','Entity','Listing','State or UT','Year','Company type','NIC','Errors']
  const values=rows.map(({line,id,details,errors})=>[
    line,id,details?'Valid':'Invalid',...(details??['','','','','']),
    details?.[0]==='Company'?id.slice(1,6):'',errors.join(' ')
  ])
  return [header,...values].map(row=>row.map(csvCell).join(',')).join('\r\n')
}
