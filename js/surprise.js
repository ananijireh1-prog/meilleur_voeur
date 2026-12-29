function celebrate() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas=document.getElementById("celebration");
  const ctx=canvas.getContext("2d");
  if (!ctx) return;
  const w=canvas.width=innerWidth, h=canvas.height=innerHeight;
  const colors=["#a51038","#f1b5c7","#d9b779","#f8ebdd"];
  const pieces=Array.from({length:150},()=>({x:Math.random()*w,y:-Math.random()*h,dx:(Math.random()-.5)*3,dy:2+Math.random()*4,r:3+Math.random()*5,c:colors[Math.floor(Math.random()*4)],angle:Math.random()*6,spin:(Math.random()-.5)*.12}));
  let start,previous;
  function draw(now){
    if(start===undefined) start=previous=now;
    const delta=Math.min(2,(now-previous)/16.67);
    previous=now;
    ctx.clearRect(0,0,w,h);
    pieces.forEach(p=>{
      p.x+=p.dx*delta;p.y+=p.dy*delta;p.angle+=p.spin*delta;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);
      ctx.fillStyle=p.c;
      if(p.r>6.5){
        const r=p.r/2;
        ctx.beginPath();ctx.moveTo(0,r);
        ctx.bezierCurveTo(-2*r,0,-r,-1.8*r,0,-.6*r);
        ctx.bezierCurveTo(r,-1.8*r,2*r,0,0,r);
        ctx.fill();
      } else ctx.fillRect(-p.r/2,-p.r/2,p.r,p.r*.65);
      ctx.restore();
    });
    if(now-start<6000) requestAnimationFrame(draw);
    else ctx.clearRect(0,0,w,h);
  }
  requestAnimationFrame(draw);
}
function invitationMarkup() {
  const invitation=projectConfig.invitation;
  const date=formatInvitationDate(invitation.date);
  const details=[invitation.time,invitation.location].filter(Boolean);
  return `<section class="panel invite">
    <div class="eyebrow">Surprise finale · Invitation privée</div>
    <div class="beach" role="img" aria-label="Coucher de soleil sur la plage">
      <div class="sun"></div>
      <svg class="waves" viewBox="0 0 600 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 20 Q50 8 100 20 T200 20 T300 20 T400 20 T500 20 T600 20 V70 H0Z" fill="#536b80"/>
        <path d="M0 40 Q50 28 100 40 T200 40 T300 40 T400 40 T500 40 T600 40" fill="none" stroke="#f8d4a0" stroke-width="3" opacity=".7"/>
      </svg>
      <svg class="palms" viewBox="0 0 100 130" aria-hidden="true">
        <g fill="currentColor">
          <path d="M12 130 Q35 82 39 31 L45 30 Q44 85 29 130Z"/>
          <path d="M42 33 Q14 5 2 30 Q20 22 42 35 Q16 31 10 54 Q25 39 43 35 Q23 10 39 5 Q44 17 44 32 Q55 4 77 13 Q57 17 45 34 Q74 13 94 36 Q68 26 45 36 Q72 32 77 54 Q59 40 43 36Z"/>
        </g>
      </svg>
    </div>
    <h2>${invitation.title}</h2>
    <p>${invitation.message}</p>
    <p><strong><span style="text-transform:capitalize">${date}</span> · ${invitation.destination}</strong><br>${details.length===2 ? details.join(" · ") : [invitation.time || "Heure à confirmer",invitation.location || "Plage précise à confirmer"].join(" · ")}</p>
    ${countdownMarkup()}
    ${progress.accepted ? `<p role="status"><strong>${invitation.thanks}</strong></p>` : `<button class="primary" id="accept">${invitation.buttonLabel}</button>`}
    <div class="recap-entry"><button class="secondary" id="open-recap" type="button">Voir mes réponses</button></div>
    ${progress.accepted ? heartCardsMarkup() : ""}
    ${progress.accepted ? calendarMarkup() : ""}
    ${progress.accepted ? albumMarkup() : ""}
  </section>`;
}
