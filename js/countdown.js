let countdownTimer=null;
function stopCountdown(){
  if(countdownTimer!==null){clearInterval(countdownTimer);countdownTimer=null;}
}
function countdownMarkup(){
  return `<div class="countdown" aria-label="Compte à rebours avant la sortie">
    <div class="countdown-label">Notre rendez-vous approche</div>
    <div class="countdown-units" aria-hidden="true">
      <div><strong data-unit="days">00</strong><span>Jours</span></div>
      <div><strong data-unit="hours">00</strong><span>Heures</span></div>
      <div><strong data-unit="minutes">00</strong><span>Minutes</span></div>
      <div><strong data-unit="seconds">00</strong><span>Secondes</span></div>
    </div>
    <p class="countdown-summary" role="status"></p>
  </div>`;
}
function startCountdown(){
  stopCountdown();
  const container=document.querySelector(".countdown");
  if(!container) return;
  // La date est interprétée à minuit dans le fuseau horaire du visiteur.
  const target=new Date(projectConfig.invitation.date+"T00:00:00");
  if(Number.isNaN(target.getTime())){container.hidden=true;return;}
  const summary=container.querySelector(".countdown-summary");
  const label=container.querySelector(".countdown-label");
  const units=container.querySelector(".countdown-units");
  function update(){
    const now=new Date();
    const remaining=target.getTime()-now.getTime();
    if(remaining<=0){
      const tomorrow=new Date(target);
      tomorrow.setDate(tomorrow.getDate()+1);
      label.textContent=now<tomorrow ? "C’est le grand jour !" : "Notre rendez-vous est arrivé";
      units.hidden=true;
      summary.textContent=now<tomorrow ? "Profitions de ce moment ensemble ♥" : "Un beau souvenir à garder ♥";
      stopCountdown();
      return;
    }
    const seconds=Math.floor(remaining/1000);
    const values={days:Math.floor(seconds/86400),hours:Math.floor(seconds/3600)%24,minutes:Math.floor(seconds/60)%60,seconds:seconds%60};
    Object.entries(values).forEach(([key,value])=>{
      container.querySelector('[data-unit="'+key+'"]').textContent=String(value).padStart(2,"0");
    });
    // Annonce accessible actualisée uniquement lorsque la minute change.
    const message=values.days+" jours, "+values.hours+" heures et "+values.minutes+" minutes avant la sortie.";
    if(summary.textContent!==message) summary.textContent=message;
  }
  update();
  if(target.getTime()>Date.now()) countdownTimer=setInterval(update,1000);
}
