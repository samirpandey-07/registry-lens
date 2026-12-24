import {csv} from './csv.mjs'
import {batch} from './check.mjs'
const get=selector=>document.querySelector(selector)
const form=get('form'), input=get('textarea'), status=get('#status'), table=get('table')
const headings=Array.from(document.querySelectorAll('th'),th=>th.textContent)
const tools=get('#tools'), download=get('#export')
const filters=[...document.querySelectorAll('#filters button')]
let rows=[], visible=[]
function clearResults(){
  rows=[]
  visible=[]
  tools.hidden=true
  table.hidden=true
  get('tbody').replaceChildren()
  status.textContent='Your results will appear here.'
}
const sample=get('#sample')
function setSampleAvailability(hasText){
  sample.disabled=hasText
  get("#sample-help").hidden=!hasText
}
function syncSample(){
  setSampleAvailability(input.value.length>0)
}
window.addEventListener('pageshow',syncSample)
input.oninput=()=>{
  clearResults()
  syncSample()
}
form.onreset=()=>{
  clearResults()
  // The reset event fires before the textarea returns to its default value.
  setSampleAvailability(input.defaultValue.length>0)
}
sample.onclick=()=>{
  if(input.value.length) return
  input.value=['L17110MH1973PLC019786','U12345KA2020PTC000001','AAA-1234','AAA1234','X17110MH1973PLC019786'].join('\n')
  syncSample()
  input.focus()
  form.requestSubmit()
}
form.onsubmit=event=>{
  event.preventDefault()
  clearResults()
  try {rows=batch(input.value)}
  catch(error){status.textContent=error.message;input.focus();return}
  tools.hidden=false
  const valid=rows.filter(row=>row.details).length
  const counts=[rows.length,valid,rows.length-valid]
  filters.forEach((button,i)=>button.querySelector('b').textContent=counts[i])
  render('All')
}
filters.forEach(button=>button.onclick=()=>render(button.dataset.filter))
function render(filter){
  filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===filter)))
  visible=rows.filter(row=>filter==='All'||(row.details?'Valid':'Invalid')===filter)
  get('tbody').replaceChildren()
  for(const {id,line,errors,details} of visible){
    const row=get('tbody').insertRow()
    function cell(value,label=headings[row.cells.length]){
      const td=row.insertCell()
      td.dataset.label=label
      td.textContent=value
      return td
    }
    const identifier=cell(line+' · '+(id.length>30?id.slice(0,27)+'…':id))
    const badge=document.createElement('strong')
    badge.textContent=details?'Valid':'Invalid'
    cell('').append(badge)
    if(details){
      const fields=details.map(value=>cell(value))
      if(details[0]==='Company'){
        tag(identifier,'NIC '+id.slice(1,6))
        const state=details[2]
        if(state.includes('unverified')){
          fields[2].textContent=state.replace(', unverified)',')')
          tag(fields[2],'Unverified','warn')
        }else if(!state.startsWith('Unknown')) tag(fields[2],'Verified mapping')
      }
    }else{
      badge.className='bad'
      cell(errors.join(' '),'Issue').colSpan=5
    }
  }
  const count=visible.length
  status.textContent=filter==='All'
    ? filters[1].querySelector('b').textContent+' valid · '+filters[2].querySelector('b').textContent+' invalid'
    : count?'Showing '+count+' '+filter.toLowerCase()+' of '+rows.length:'No '+filter.toLowerCase()+' identifiers.'
  table.hidden=!count
  download.disabled=!count
  download.textContent='Export CSV ('+count+')'
}
function tag(parent,text,style=''){
  const label=document.createElement('span')
  label.className='tag '+style
  label.textContent=text
  parent.append(label)
}
download.onclick=()=>{
  if(!visible.length) return
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\uFEFF',csv(visible)],{type:'text/csv;charset=utf-8'}))
  link.download='registry-lens-'+get('#filters [aria-pressed=true]').dataset.filter.toLowerCase()+'.csv'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
