// Texts pushed by Claude into the shared store (references/sync-daily.md).
const DB_PATH='content/messages'; // texts pushed by Claude (references/sync-daily.md)
const info=document.getElementById('syncInfo');
const fmt=t=>{try{return new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}catch(e){return ''}};
const ago=t=>{const s=(Date.now()-new Date(t))/1000;if(!(s>=0))return '';const m=s/60,h=m/60,d=h/24,w=d/7;
  return m<1?'agora':h<1?`há ${Math.floor(m)} min`:d<1?`há ${Math.floor(h)} h`:w<1?`há ${Math.floor(d)} d`:d<365?`há ${Math.floor(w)} sem`:`há ${Math.floor(d/365)} a`;};
let syncAt=null; // relative text ("Sincronizado há 5 min"), full date in the tooltip, refreshed every minute
const showSync=()=>{if(!syncAt)return;const a=ago(syncAt);info.textContent=a==='agora'?'Sincronizado agora':`Sincronizado ${a}`;info.title=`Sincronizado em ${fmt(syncAt)}`;};
setInterval(showSync,60000);
function applyTexts(texts){let n=0;MSGS.forEach(m=>{const t=texts&&texts[m.id];if(typeof t==='string'&&t.trim()){m.text=t;n++;}});if(n)render();return n;}

(async()=>{
  const db=await (window.claude?claude.use('db'):Promise.reject()).catch(()=>null);
  if(db){
    db.doc(DB_PATH).onSnapshot(snap=>{
      if(!snap.exists)return;const v=snap.data();
      if(applyTexts(v.texts)&&v.at){syncAt=v.at;showSync();}
    },()=>{});
  }
})();
