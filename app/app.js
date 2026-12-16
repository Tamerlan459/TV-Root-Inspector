'use strict';
const $ = (id) => document.getElementById(id);
function row(container,label,value,status){
  const item=document.createElement('div');item.className='item';
  const key=document.createElement('div');key.className='key';key.textContent=label;
  const val=document.createElement('div');val.className='val'+(status?' '+status:'');
  val.textContent=value===undefined||value===null||value===''?'Not exposed':String(value);
  item.append(key,val);container.append(item);
}
function property(name){return new Promise(resolve=>{
  try{
    if(!window.tizen||!tizen.systeminfo)return resolve(null);
    tizen.systeminfo.getPropertyValue(name,v=>{
      if(name==='MEMORY')resolve(v&&v.totalMemory?Math.round(v.totalMemory/1048576)+' MB total':'Available');
      else if(name==='CPU')resolve(v&&v.load!==undefined?'Load '+Math.round(v.load*100)+'%':'Available');
      else resolve(v?JSON.stringify(v):null);
    },()=>resolve(null));
  }catch(_){resolve(null);}
});}
async function refresh(){
  const rows=$('rows'),apis=$('apis');rows.replaceChildren();apis.replaceChildren();
  row(rows,'User agent',navigator.userAgent||'Unavailable');
  row(rows,'Platform',navigator.platform||'Unavailable');
  row(rows,'Secure context',window.isSecureContext?'Yes':'No');
  row(rows,'Tizen Web API',window.tizen?'Available':'Not exposed',window.tizen?'ok':'no');
  const [build,device,cpu,memory]=await Promise.all([property('BUILD'),property('DEVICE'),property('CPU'),property('MEMORY')]);
  row(rows,'Build info',build);row(rows,'Device info',device);row(rows,'CPU info',cpu);row(rows,'Memory info',memory);
  row(apis,'Tizen systeminfo',window.tizen&&tizen.systeminfo?'Available':'Not exposed',window.tizen&&tizen.systeminfo?'ok':'no');
  row(apis,'Node service UID','See TizenBrew service log');
  row(apis,'SDB root flags','Not accessible from this browser module');
  row(apis,'Shell execution','Not attempted');
  $('rootState').textContent='Not verified';
  $('rootNote').textContent='Check the TizenBrew service log for the Node process UID. UID 0 would mean root for that service process only.';
}
$('refresh').addEventListener('click',refresh);refresh();
