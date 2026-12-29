const STORAGE_KEY="loveExperience:progress";
const SCHEMA_VERSION=2;
const freshProgress=()=>({
  schemaVersion:SCHEMA_VERSION,step:0,index:0,loveAnswers:[],connectionAnswers:[],
  letterOpened:false,accepted:false,updatedAt:null
});
let storageWritable=true;
function migrateProgress(saved){
  if(!saved || typeof saved!=="object" || Array.isArray(saved)) return null;
  let data={...saved};
  if(data.schemaVersion===1) data={...data,schemaVersion:2,updatedAt:null};
  return data.schemaVersion===SCHEMA_VERSION ? data : null;
}
function normalizeProgress(data){
  const result=freshProgress();
  if(!data) return result;
  if(Number.isInteger(data.step) && data.step>=0 && data.step<=4) result.step=data.step;
  const limit=result.step===1 ? loveQuestions.length : result.step===2 ? connectionQuestions.length : 1;
  if(Number.isInteger(data.index) && data.index>=0 && data.index<limit) result.index=data.index;
  if(Array.isArray(data.loveAnswers)){
    result.loveAnswers=data.loveAnswers.slice(0,loveQuestions.length).map((answer,i)=>
      Number.isInteger(answer) && answer>=0 && answer<loveQuestions[i].options.length ? answer : null);
  }
  if(Array.isArray(data.connectionAnswers)){
    result.connectionAnswers=data.connectionAnswers.slice(0,connectionQuestions.length).map(answer=>typeof answer==="string"?answer:"");
  }
  result.letterOpened=data.letterOpened===true;
  result.accepted=data.accepted===true;
  result.updatedAt=typeof data.updatedAt==="string"?data.updatedAt:null;
  return result;
}
function loadProgress(){
  try{
    const raw=localStorage.getItem(STORAGE_KEY);
    if(!raw) return freshProgress();
    const saved=JSON.parse(raw);
    if(saved && Number.isInteger(saved.schemaVersion) && saved.schemaVersion>SCHEMA_VERSION){
      storageWritable=false;
      return freshProgress();
    }
    const migrated=migrateProgress(saved);
    if(!migrated) return freshProgress();
    const normalized=normalizeProgress(migrated);
    if(saved.schemaVersion!==SCHEMA_VERSION){
      try{localStorage.setItem(STORAGE_KEY,JSON.stringify(normalized));}catch(_){}
    }
    return normalized;
  }catch(_){return freshProgress();}
}
let progress=loadProgress();
function saveProgress(){
  progress.updatedAt=new Date().toISOString();
  if(!storageWritable) return;
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(progress));}catch(_){}
}
