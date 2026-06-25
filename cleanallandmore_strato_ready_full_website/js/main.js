const toggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
if(toggle&&nav){
  toggle.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded",String(open));
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
}
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const form=document.getElementById("contactForm");
const note=document.getElementById("formNote");
if(form){
  form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const data=new FormData(form);
    const name=encodeURIComponent(data.get("name")||"");
    const contact=encodeURIComponent(data.get("contact")||"");
    const message=encodeURIComponent(data.get("message")||"");
    const subject=`Anfrage von ${decodeURIComponent(name)} über die Webseite`;
    const body=`Name: ${decodeURIComponent(name)}%0D%0AKontakt: ${decodeURIComponent(contact)}%0D%0A%0D%0ANachricht:%0D%0A${decodeURIComponent(message)}`;
    window.location.href=`mailto:cleanallandmore@gmx.de?subject=${encodeURIComponent(subject)}&body=${body}`;
    if(note) note.textContent="Ihr E-Mail-Programm wird geöffnet. Falls nicht, schreiben Sie bitte direkt an cleanallandmore@gmx.de.";
  });
}