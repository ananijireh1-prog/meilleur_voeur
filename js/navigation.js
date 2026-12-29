function goTo(step,index=0) {
  progress.step=step;
  progress.index=index;
  saveProgress();
  render();
  focusStageHeading();
  window.scrollTo({top:0,behavior:"instant"});
}
function focusStageHeading(){
  const heading=document.querySelector("#stage h1, #stage h2");
  if(heading){
    heading.setAttribute("tabindex","-1");
    heading.focus({preventScroll:true});
  }
}
function resetProgress() {
  progress=freshProgress();
  storageWritable=true;
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  render();
}
