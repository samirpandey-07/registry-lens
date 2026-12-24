import {test} from 'node:test'
import assert from 'node:assert/strict'
import {batch} from './site/check.mjs'
const cin='L17110MH1973PLC019786'
const first=x=>batch(x)[0]
test('listed',()=>assert.deepEqual(first(cin).details,['Company','Listed','Maharashtra','1973','Public limited']))
test('private',()=>assert.deepEqual(first(' u12345ka2020ptc000001 ').details,['Company','Unlisted','Karnataka','2020','Private limited']))
test('LLP',()=>assert.deepEqual(first('AAA-0001').details,['LLP','Not encoded','Not encoded','Not encoded','Not applicable']))
test('lines',()=>assert.deepEqual(batch('\n'+cin+'\r\n '+cin).map(x=>x.line),[2,3]))
test('unmapped',()=>assert.match(first(cin.replace('MH','ZZ')).details[2],/Unknown/))
test('components',()=>assert.equal(first('X17A109H9999P1C01978X').errors.length,6))
test('separator',()=>assert.match(first('AAA1234').errors.join(),/hyphen/))
test('blank',()=>assert.throws(()=>batch('  \n')))
test('size',()=>assert.throws(()=>batch('A'.repeat(100001))))
test('disputed FLC',()=>assert.match(first(cin.replace('PLC','FLC')).details[4],/FLC.*ambiguous/i))
test('ASI FTC',()=>assert.equal(first(cin.replace('PLC','FTC')).details[4],'Foreign private limited (incorporated in India)'))
test('Gazette OPC example',()=>assert.deepEqual(first('U01252JK2024OPC016011').details,['Company','Unlisted','Jammu and Kashmir (JK, unverified)','2024','One person company']))
test('batch cap',()=>assert.throws(()=>batch('AAA-1234\n'.repeat(501)),/500/))

test('incomplete CIN stays on the CIN path',()=>{
  for(const input of ['L17110MH','u12345','U12345KA2020PTC00000']){
    assert.deepEqual(first(input).errors,['Incomplete CIN. Received '+input.length+' of 21 characters.'])
  }
})
test('ambiguous short entries get neutral guidance',()=>{
  for(const input of ['L','12345678','ABCDEFGH','???']){
    assert.match(first(input).errors.join(),/21 for CIN or 8 for LLPIN/)
  }
})
test('LLPIN component hints survive classification',()=>{
  assert.deepEqual(first('A1A-1234').errors,['LLPIN prefix requires three letters.'])
  assert.deepEqual(first('AAA-12').errors,['LLPIN suffix requires four digits.'])
  assert.deepEqual(first('AAA/1234').errors,['Insert a hyphen at position 4.'])
  assert.deepEqual(first('AAA1234').errors,['Insert a hyphen at position 4.'])
  assert.equal(first('LAA-1234').details[0],'LLP')
})
test('Pune ROC',()=>assert.equal(first('U74999PN2010PTC135932').details[2],'Maharashtra'))
test('Tamil Nadu ROC',()=>assert.equal(first('U17111TZ1993PTC004480').details[2],'Tamil Nadu'))
test('state confidence',()=>{
  assert.equal(first('U40101UR2004GOI028675').details[2],'Uttarakhand')
  assert.match(first(cin.replace('MH','UK')).details[2],/unverified/)
})

test('CSV escapes delimiters and neutralizes leading formulas',async()=>{
  const {csvCell}=await import('./site/csv.mjs')
  assert.equal(csvCell('a,"b"'),'"a,""b"""')
  for(const x of ['=2+2','+1','-1','@SUM','  =1','\t=1','＝1','\u200b@1']){
    assert.equal(csvCell(x)[1],"'")
  }
})
test('CSV retains the five NIC digits and original lines',async()=>{
  const {csv}=await import('./site/csv.mjs')
  const output=csv(batch('\nU01252JK2024OPC016011\nAAA-1234'))
  assert.match(output,/"2","U01252JK2024OPC016011"/)
  assert.match(output,/"01252"/)
  assert.equal(output.split('\r\n').length,3)
})
