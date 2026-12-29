const stage=document.getElementById("stage");
const heartSvg=`<svg viewBox="0 0 200 190" aria-hidden="true"><defs><linearGradient id="heartFill" x2=".8" y2="1"><stop stop-color="#ff6587"/><stop offset=".5" stop-color="#c81b46"/><stop offset="1" stop-color="#850a30"/></linearGradient></defs><path fill="url(#heartFill)" stroke="#ff91ab" stroke-width="2" d="M100 174 C82 155 12 111 12 61 C12 12 72 4 100 46 C128 4 188 12 188 61 C188 111 118 155 100 174Z"/><path d="M31 54 Q42 27 65 31" fill="none" stroke="#ffb6c9" stroke-width="6" stroke-linecap="round" opacity=".65"/></svg>`;
function render(){
  stopCountdown();
  document.body.classList.toggle("light",progress.step>=3);
  if(progress.step===0){
    stage.innerHTML=`<section class="panel welcome">
      <div class="eyebrow">Une surprise pour ${projectConfig.recipientName}</div>
      <h1>Hey honey...</h1>
      <p class="intro">J’ai préparé une petite aventure pour toi. Mais attention, il faudra répondre à quelques questions avant de découvrir ce qui t’attend.</p>
      <div class="heart-scene">
        <span class="orbit orbit-one" aria-hidden="true"></span>
        <span class="orbit orbit-two" aria-hidden="true"></span>
        <span class="scene-glow" aria-hidden="true"></span>
        <button class="heart-button" id="start" aria-label="Cliquer sur le cœur pour commencer">${heartSvg}</button>
      </div>
      <div class="hint">Touche le cœur pour commencer</div>
    </section>`;
    document.getElementById("start").onclick=()=>{
      if(music.paused) audioToggle.click();
      playHeartOpening(()=>goTo(1));
    };
  } else if(progress.step===1) renderLove();
  else if(progress.step===2) renderConnection();
  else if(progress.step===3) renderLetter();
  else {
    stage.innerHTML=invitationMarkup();
    startCountdown();
    bindHeartCards();
    bindCalendar();
    bindAlbum();
    const accept=document.getElementById("accept");
    if(accept) accept.onclick=()=>{progress.accepted=true;saveProgress();render();celebrate();};
    const recap=document.getElementById("open-recap");
    if(recap) recap.onclick=openRecap;
  }
}
function cardHeader(label,index,total){
  return `<div class="progress-meta"><span>${label}</span><span>${index+1} / ${total}</span></div>
    <div class="progress" role="progressbar" aria-label="Progression" aria-valuenow="${index+1}" aria-valuemin="0" aria-valuemax="${total}"><span style="width:${(index+1)/total*100}%"></span></div>`;
}
function renderLove(){
  const q=loveQuestions[progress.index];
  let selected=Number.isInteger(progress.loveAnswers[progress.index]) ? progress.loveAnswers[progress.index] : -1;
  stage.innerHTML=`<section class="panel card">${cardHeader("Questionnaire amoureux",progress.index,loveQuestions.length)}
    <h2 class="question">${q.text}</h2><div class="options">
    ${q.options.map((o,i)=>`<button class="option ${i===selected?"selected":""}" aria-pressed="${i===selected}" data-choice="${i}">${o}</button>`).join("")}
    </div><p class="reaction" role="status">${q.reactions[selected]||""}</p>
    <div class="actions"><button class="secondary" id="back">Retour</button><button class="primary" id="next" ${selected<0?"disabled":""}>Continuer →</button></div></section>`;
  stage.querySelectorAll("[data-choice]").forEach(btn=>btn.onclick=()=>{
    selected=Number(btn.dataset.choice);
    progress.loveAnswers[progress.index]=selected;
    saveProgress();
    stage.querySelectorAll("[data-choice]").forEach(b=>{const active=Number(b.dataset.choice)===selected;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active));});
    stage.querySelector(".reaction").textContent=q.reactions[selected];
    document.getElementById("next").disabled=false;
  });
  document.getElementById("back").onclick=()=>progress.index>0?goTo(1,progress.index-1):goTo(0);
  document.getElementById("next").onclick=()=>progress.index<loveQuestions.length-1?goTo(1,progress.index+1):goTo(2);
}
function renderConnection(){
  stage.innerHTML=`<section class="panel card">${cardHeader("Test de complicité",progress.index,connectionQuestions.length)}
    <h2 class="question" id="connection-label">${connectionQuestions[progress.index]}</h2>
    <textarea id="answer" aria-labelledby="connection-label" placeholder="Écris ce qui te vient à l’esprit…"></textarea>
    <p class="reaction">Réponse libre et facultative ♥</p>
    <div class="actions"><button class="secondary" id="back">Retour</button><button class="primary" id="next">Continuer →</button></div></section>`;
  const answer=document.getElementById("answer");
  answer.value=typeof progress.connectionAnswers[progress.index]==="string"?progress.connectionAnswers[progress.index]:"";
  answer.oninput=()=>{progress.connectionAnswers[progress.index]=answer.value;saveProgress();};
  document.getElementById("back").onclick=()=>progress.index>0?goTo(2,progress.index-1):goTo(1,5);
  document.getElementById("next").onclick=()=>progress.index<4?goTo(2,progress.index+1):goTo(3);
}
function renderLetter(){
  if(!progress.letterOpened){
    stage.innerHTML=`<section class="panel"><div class="eyebrow">Un mot pour toi</div><h2>Une lettre t’attend</h2>
      <button class="envelope" id="open-letter" aria-label="Ouvrir la lettre pour Reine Amy"><span class="seal">♥</span></button>
      <p>Pour ${projectConfig.recipientName}, avec affection.</p><button class="primary" id="open-text">Ouvrir la lettre</button></section>`;
    const open=()=>{
      const envelope=document.getElementById("open-letter");
      if(envelope.classList.contains("opening")) return;
      envelope.classList.add("opening");
      document.getElementById("open-text").disabled=true;
      const finish=()=>{progress.letterOpened=true;saveProgress();renderLetter();focusStageHeading();};
      if(matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
      else setTimeout(finish,800);
    };
    document.getElementById("open-letter").onclick=open;
    document.getElementById("open-text").onclick=open;
    return;
  }
  stage.innerHTML=`<section class="panel"><div class="paper">
    <div class="eyebrow" style="color:#795525">Lettre d’engagement</div>
    <h2 class="signature">${letter.greeting}</h2>
    ${letter.paragraphs.map((p,i)=>`<p style="--i:${i}">${p}</p>`).join("")}
    <ul>${letter.commitments.map((p,i)=>`<li style="--i:${i+4}">${p}</li>`).join("")}</ul>
    ${letter.closing.map((p,i)=>`<p style="--i:${i+9}">${p}</p>`).join("")}
    <p class="signature">${letter.signature}</p></div>
    <div class="actions"><button class="secondary" id="back">Retour</button><button class="primary" id="next">Découvrir la surprise →</button></div></section>`;
  document.getElementById("back").onclick=()=>goTo(2,4);
  document.getElementById("next").onclick=()=>goTo(4);
}
document.getElementById("reset").onclick=()=>{
  if(confirm("Recommencer et effacer les réponses enregistrées sur cet appareil ?")) resetProgress();
};
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
  const particles=document.getElementById("particles");
  for(let i=0;i<20;i++){
    const el=document.createElement("span");
    el.className="floating";el.textContent=i%3===0?"♥":"·";
    el.style.left=(Math.random()*100)+"%";
    el.style.fontSize=(8+Math.random()*15)+"px";
    el.style.animationDuration=(12+Math.random()*15)+"s";
    el.style.animationDelay=(-Math.random()*22)+"s";
    particles.appendChild(el);
  }
}
document.getElementById("recipient-footer").textContent="Pour "+projectConfig.recipientName;
document.getElementById("project-name").textContent=projectConfig.projectName;
document.title=projectConfig.projectName+" · Pour "+projectConfig.recipientName;
render();
