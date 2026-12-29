// Contenu de personnalisation du projet.
const projectConfig=Object.freeze({
  projectName:"Love Experience",
  recipientName:"Reine Amy",
  nickname:"honey",
  authorName:"ANANI Jireh-Nissi",
  album:[
    {src:"assets/images/etoiles.svg",caption:"Nos rêves sous les étoiles"},
    {src:"assets/images/lettre.svg",caption:"Nos mots et nos promesses"},
    {src:"assets/images/plage.svg",caption:"Notre rendez-vous à la plage"}
  ],
  invitation:Object.freeze({
    title:"Honey, c’est notre rendez-vous !",
    date:"2027-01-02",
    destination:"La plage",
    location:null,
    time:null,
    message:"Un moment à deux, des sourires, des souvenirs et une nouvelle année à commencer ensemble.",
    buttonLabel:"J’accepte avec plaisir ♥",
    thanks:"Merci honey ! J’ai hâte de vivre ce moment avec toi. ♥"
  })
});
function formatInvitationDate(date){
  const parsed=new Date(date+"T12:00:00");
  return new Intl.DateTimeFormat("fr-FR",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(parsed);
}
