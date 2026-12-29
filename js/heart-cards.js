function heartCardsMarkup(){
  return `<section class="heart-cards" aria-label="Les petits mots de la lettre">
    <button class="secondary" id="reveal-cards" type="button" aria-expanded="false" aria-controls="cards-content">Découvrir les 5 petits mots ♥</button>
    <div id="cards-content" hidden>
      <div class="memory-card" aria-live="polite">
        <div class="memory-heart" aria-hidden="true">♥</div>
        <p class="memory-text"></p>
        <div class="memory-count"></div>
      </div>
      <div class="memory-controls">
        <button class="secondary" id="card-prev" type="button">← Précédent</button>
        <button class="secondary" id="card-next" type="button">Suivant →</button>
      </div>
    </div>
  </section>`;
}
function bindHeartCards(){
  const reveal=document.getElementById("reveal-cards");
  if(!reveal) return;
  const content=document.getElementById("cards-content");
  const card=content.querySelector(".memory-card");
  const previous=document.getElementById("card-prev");
  const next=document.getElementById("card-next");
  let index=0;
  function show(){
    card.querySelector(".memory-text").textContent=letter.commitments[index];
    card.querySelector(".memory-count").textContent=(index+1)+" / "+letter.commitments.length;
    previous.disabled=index===0;
    next.disabled=index===letter.commitments.length-1;
    card.classList.remove("turn");
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
      void card.offsetWidth;
      card.classList.add("turn");
    }
  }
  reveal.onclick=()=>{
    content.hidden=!content.hidden;
    reveal.setAttribute("aria-expanded",String(!content.hidden));
    reveal.textContent=content.hidden?"Découvrir les 5 petits mots ♥":"Masquer les petits mots";
    if(!content.hidden) show();
  };
  previous.onclick=()=>{if(index>0){index--;show();}};
  next.onclick=()=>{if(index<letter.commitments.length-1){index++;show();}};
}
