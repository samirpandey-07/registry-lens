const states={PN:'Maharashtra',TZ:'Tamil Nadu',AN:'Andaman and Nicobar Islands',AP:'Andhra Pradesh',AR:'Arunachal Pradesh',AS:'Assam',BR:'Bihar',CH:'Chandigarh',CT:'Chhattisgarh',DN:'Dadra and Nagar Haveli',DD:'Daman and Diu',DL:'Delhi',GA:'Goa',GJ:'Gujarat',HR:'Haryana',HP:'Himachal Pradesh',JK:'Jammu and Kashmir',JH:'Jharkhand',KA:'Karnataka',KL:'Kerala',LA:'Ladakh',LD:'Lakshadweep',MP:'Madhya Pradesh',MH:'Maharashtra',MN:'Manipur',ML:'Meghalaya',MZ:'Mizoram',NL:'Nagaland',OR:'Odisha',OD:'Odisha',PB:'Punjab',PY:'Puducherry',RJ:'Rajasthan',SK:'Sikkim',TN:'Tamil Nadu',TG:'Telangana',TS:'Telangana',TR:'Tripura',UP:'Uttar Pradesh',UR:'Uttarakhand',UK:'Uttarakhand',WB:'West Bengal'}
// Evidence and limitations are listed in RELEASE.md.
const supportedStates=new Set(['MH','KA','PN','TZ','UR'])
function stateLabel(code){
  const name=states[code]
  if(!name) return 'Unknown '+code
  return supportedStates.has(code)?name:name+' ('+code+', unverified)'
}
const types={PLC:'Public limited',PTC:'Private limited',OPC:'One person company',NPL:'Nonprofit',GOI:'Union government',SGC:'State government',FLC:'FLC (ambiguous historical code)',FTC:'Foreign private limited (incorporated in India)',GAP:'Public guarantee company',GAT:'Private guarantee company',ULL:'Public unlimited',ULT:'Private unlimited'}
function check(raw,line){
  const id=raw.replace(/[a-z]/g,c=>c.toUpperCase())
  const errors=[]
  const result={id,line,errors}
  if(id.length>21) {
    errors.push('Received '+id.length+' characters. CIN requires 21 and LLPIN requires 8.')
    return result
  }
  // A complete listing and industry segment identify a likely truncated CIN.
  if(id.length<21 && /^[LU]\d{5}/.test(id)){
    errors.push('Incomplete CIN. Received '+id.length+' of 21 characters.')
    return result
  }
  // Length alone cannot establish intent. Look for the divider or serial.
  const looksLikeLLP = id[3]==='-' || /^[A-Z]{3}\d/.test(id) ||
    (id.length===8 && /^[A-Z]{3}.\d{4}$/.test(id))
  if(id.length<15 && looksLikeLLP){
    if(!/^[A-Z]{3}/.test(id)) errors.push('LLPIN prefix requires three letters.')
    if(id[3]!=='-') errors.push('Insert a hyphen at position 4.')
    if(!/^\d{4}$/.test(id.slice(id.length===7 && id[3]!=='-'?3:4))) errors.push('LLPIN suffix requires four digits.')
    if(!errors.length) result.details=['LLP','Not encoded','Not encoded','Not encoded','Not applicable']
  } else if(id.length!==21){
    errors.push('Received '+id.length+' characters. Expected 21 for CIN or 8 for LLPIN (AAA-1234).')
  } else {
    const state=id.slice(6,8), year=id.slice(8,12), type=id.slice(12,15)
    if(!/^[LU]/.test(id)) errors.push('Listing (1) must be L or U.')
    if(!/^\d{5}$/.test(id.slice(1,6))) errors.push('Industry (2–6) requires five digits.')
    if(!/^[A-Z]{2}$/.test(state)) errors.push('State (7–8) requires two letters.')
    if(!/^\d{4}$/.test(year)||+year===0||+year>new Date().getUTCFullYear()) errors.push('Year (9–12) requires four digits, nonzero and no later than this year.')
    if(!/^[A-Z]{3}$/.test(type)) errors.push('Company type (13–15) requires three letters.')
    if(!/^\d{6}$/.test(id.slice(15))) errors.push('Registration (16–21) requires six digits.')
    if(!errors.length) result.details=['Company',id[0]==='L'?'Listed':'Unlisted',stateLabel(state),year,types[type]??'Unknown '+type]
  }
  return result
}
export function batch(input){
  if(input.length>100000) throw Error('Reduce the input to 100,000 characters or fewer.')
  const rows=[]
  for(const [i,value] of input.split(/\r\n?|\n/).entries()){
    if(!value.trim()) continue
    if(rows.length===500) throw Error('Check up to 500 identifiers at once.')
    rows.push(check(value.trim(),i+1))
  }
  if(!rows.length) throw Error('Enter at least one CIN or LLPIN.')
  return rows
}
