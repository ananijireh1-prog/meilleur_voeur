function buildRecap(){
  const lines=[projectConfig.projectName+" · Réponses de "+projectConfig.recipientName,"","Questionnaire amoureux"];
  loveQuestions.forEach((q,i)=>{
    const answer=progress.loveAnswers[i];
    lines.push("",(i+1)+". "+q.text,Number.isInteger(answer) && q.options[answer] ? q.options[answer] : "Sans réponse");
  });
  lines.push("","Test de complicité");
  connectionQuestions.forEach((q,i)=>{
    const answer=progress.connectionAnswers[i];
    lines.push("",(i+1)+". "+q,typeof answer==="string" && answer.trim() ? answer.trim() : "Sans réponse");
  });
  lines.push("","Invitation à la plage",progress.accepted ? "Invitation acceptée ♥" : "Invitation non confirmée");
  return lines.join("\n");
}
const recapDialog=document.getElementById("recap-dialog");
const recapPreview=document.getElementById("recap-preview");
const recapStatus=document.getElementById("recap-status");
let recapText="";
function openRecap(){
  recapText=buildRecap();
  recapPreview.textContent=recapText;
  recapStatus.textContent="";
  recapDialog.showModal();
}
document.getElementById("recap-close").onclick=()=>recapDialog.close();
document.getElementById("recap-download").onclick=()=>{
  const url=URL.createObjectURL(new Blob([recapText],{type:"text/plain;charset=utf-8"}));
  const link=document.createElement("a");
  link.href=url;link.download="mon-souvenir-love-experience.txt";
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  recapStatus.textContent="Le téléchargement du récapitulatif a été demandé.";
};
document.getElementById("recap-whatsapp").onclick=()=>{
  const url="https://wa.me/?text="+encodeURIComponent(recapText);
  window.open(url,"_blank","noopener,noreferrer");
  recapStatus.textContent="Choisis le destinataire dans WhatsApp et confirme l’envoi si tu le souhaites.";
};
