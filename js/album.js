function albumMarkup(){
  if(!projectConfig.album.length) return "";
  return `<div class="album-entry"><button class="secondary" id="album-open" type="button">Découvrir notre album</button></div>`;
}
const albumDialog=document.getElementById("album-dialog");
let albumIndex=0,swipeStart=null;
function displayAlbumPage(){
  const page=projectConfig.album[albumIndex];
  if(!page) return;
  const image=document.getElementById("album-image");
  image.src=page.src;
  image.alt=page.caption;
  document.getElementById("album-caption").textContent=page.caption+" · "+(albumIndex+1)+" / "+projectConfig.album.length;
  document.getElementById("album-prev").disabled=albumIndex===0;
  document.getElementById("album-next").disabled=albumIndex===projectConfig.album.length-1;
}
function moveAlbum(direction){
  albumIndex=Math.max(0,Math.min(projectConfig.album.length-1,albumIndex+direction));
  displayAlbumPage();
}
function bindAlbum(){
  const open=document.getElementById("album-open");
  if(open) open.onclick=()=>{albumIndex=0;displayAlbumPage();albumDialog.showModal();};
}
document.getElementById("album-prev").onclick=()=>moveAlbum(-1);
document.getElementById("album-next").onclick=()=>moveAlbum(1);
document.getElementById("album-close").onclick=()=>albumDialog.close();
albumDialog.addEventListener("keydown",event=>{
  if(event.key==="ArrowLeft"){event.preventDefault();moveAlbum(-1);}
  if(event.key==="ArrowRight"){event.preventDefault();moveAlbum(1);}
});
const albumImage=document.getElementById("album-image");
albumImage.addEventListener("touchstart",event=>{swipeStart=event.changedTouches[0].clientX;},{passive:true});
albumImage.addEventListener("touchend",event=>{
  if(swipeStart===null) return;
  const distance=event.changedTouches[0].clientX-swipeStart;
  if(Math.abs(distance)>45) moveAlbum(distance<0?1:-1);
  swipeStart=null;
},{passive:true});
