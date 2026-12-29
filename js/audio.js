const music=document.getElementById("music");
const audioToggle=document.getElementById("audio-toggle");
const muteButton=document.getElementById("audio-mute");
const volumeControl=document.getElementById("volume");
const audioStatus=document.getElementById("audio-status");
const AUDIO_KEY="loveExperience:audio";
let audioPreferences={volume:35,muted:false};
try{
  const saved=JSON.parse(localStorage.getItem(AUDIO_KEY));
  if(saved && Number.isFinite(saved.volume) && saved.volume>=0 && saved.volume<=100){
    audioPreferences={volume:saved.volume,muted:saved.muted===true};
  }
}catch(_){}
function saveAudioPreferences(){
  try{localStorage.setItem(AUDIO_KEY,JSON.stringify(audioPreferences));}catch(_){}
}
function updateAudioControls(){
  audioToggle.setAttribute("aria-label",music.paused?"Lire la musique":"Mettre la musique en pause");
  audioToggle.setAttribute("aria-pressed",String(!music.paused));
  audioToggle.querySelector("span").textContent=music.paused?"Musique":"Pause";
  muteButton.textContent=music.muted?"◖×":"◖))";
  muteButton.setAttribute("aria-label",music.muted?"Rétablir le son":"Couper le son");
  muteButton.setAttribute("aria-pressed",String(music.muted));
  volumeControl.value=String(audioPreferences.volume);
  volumeControl.setAttribute("aria-valuetext",audioPreferences.volume+" %");
}
music.volume=audioPreferences.volume/100;
music.muted=audioPreferences.muted;
volumeControl.oninput=()=>{
  audioPreferences.volume=Number(volumeControl.value);
  music.volume=audioPreferences.volume/100;
  if(audioPreferences.volume>0 && music.muted){
    music.muted=false;
    audioPreferences.muted=false;
  }
  saveAudioPreferences();
  updateAudioControls();
};
muteButton.onclick=()=>{
  music.muted=!music.muted;
  audioPreferences.muted=music.muted;
  saveAudioPreferences();
  updateAudioControls();
};
audioToggle.onclick=async()=>{
  if(!music.paused){music.pause();return;}
  audioStatus.textContent="Chargement de la musique…";
  try{await music.play();audioStatus.textContent="";}
  catch(_){audioStatus.textContent="Impossible de lire la musique. Réessaie avec le bouton Musique.";}
  updateAudioControls();
};
music.addEventListener("play",()=>{audioStatus.textContent="";updateAudioControls();});
music.addEventListener("pause",updateAudioControls);
music.addEventListener("error",()=>{audioStatus.textContent="La piste audio est indisponible.";updateAudioControls();});
updateAudioControls();
