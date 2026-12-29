function calendarMarkup(){
  return `<div class="calendar-entry">
    <button class="secondary" id="calendar-download" type="button">Ajouter à mon calendrier</button>
    <p id="calendar-status" role="status"></p>
  </div>`;
}
function calendarEscape(value){
  return String(value).replace(/\\/g,"\\\\").replace(/\r?\n/g,"\\n").replace(/;/g,"\\;").replace(/,/g,"\\,");
}
function downloadCalendar(){
  const invitation=projectConfig.invitation;
  const date=invitation.date;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const end=new Date(date+"T00:00:00Z");
  if(Number.isNaN(end.getTime()) || end.toISOString().slice(0,10)!==date) return false;
  end.setUTCDate(end.getUTCDate()+1);
  const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const lines=[
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Love Experience//Invitation//FR",
    "BEGIN:VEVENT","UID:love-experience-"+date+"@love-experience.local",
    "DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+date.replace(/-/g,""),
    "DTEND;VALUE=DATE:"+end.toISOString().slice(0,10).replace(/-/g,""),
    "SUMMARY:"+calendarEscape(invitation.title),
    "LOCATION:"+calendarEscape(invitation.location || invitation.destination),
    "DESCRIPTION:"+calendarEscape(invitation.message+(invitation.time ? " · Heure prévue : "+invitation.time : " · Heure à confirmer")),
    "END:VEVENT","END:VCALENDAR"
  ];
  // Les lignes longues du format iCalendar sont repliées en UTF-8.
  const encoder=new TextEncoder();
  function fold(line){
    let result="",part="",size=0;
    for(const char of line){
      const bytes=encoder.encode(char).length;
      if(size+bytes>75){result+=part+"\r\n";part=" ";size=1;}
      part+=char;size+=bytes;
    }
    return result+part;
  }
  const content=lines.map(fold).join("\r\n")+"\r\n";
  const url=URL.createObjectURL(new Blob([content],{type:"text/calendar;charset=utf-8"}));
  const link=document.createElement("a");
  link.href=url;link.download="rendez-vous-love-experience.ics";
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  return true;
}
function bindCalendar(){
  const button=document.getElementById("calendar-download");
  if(!button) return;
  button.onclick=()=>{
    const status=document.getElementById("calendar-status");
    status.textContent=downloadCalendar()?"Ouvre le fichier .ics téléchargé pour importer le rendez-vous.":"La date de l’invitation est invalide.";
  };
}
