import { socials } from "./data/socials.js";

const pages = [
  ["HOME","index.html"],["ABOUT","about.html"],["MUSIC","music.html"],
  ["VIDEOS","videos.html"],["GALLERY","gallery.html"],["CONTACTS","contacts.html"]
];
const current = location.pathname.split("/").pop() || "index.html";

function renderShell(){
  const header = document.querySelector("[data-site-header]");
  const footer = document.querySelector("[data-site-footer]");
  if(header){
    header.innerHTML = `
      <div class="topline"><span>n1wream:// personal archive</span><span class="status">SYSTEM ONLINE</span></div>
      <div class="masthead"><p class="brand">n1wream</p><p class="tagline">independent music // digital space // personal archive</p></div>
      <div class="nav-wrap">
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="main-nav">[ MENU ]</button>
        <nav class="main-nav" id="main-nav" aria-label="Main navigation">
          ${pages.map(([label,url])=>`<a href="${url}" ${current===url?'aria-current="page"':''}>${label}</a>`).join("")}
        </nav>
      </div>`;
    const toggle=header.querySelector(".nav-toggle"), nav=header.querySelector(".main-nav");
    toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
  }
  if(footer) footer.innerHTML = `<span>© ${new Date().getFullYear()} n1wream // personal archive</span><span>LAST UPDATED: 2026.12.22</span>`;
}
function addBackTop(){
  const btn=document.createElement("button");btn.className="retro-button back-top";btn.type="button";btn.textContent="↑ TOP";btn.setAttribute("aria-label","Back to top");
  document.body.append(btn);window.addEventListener("scroll",()=>btn.classList.toggle("visible",window.scrollY>350),{passive:true});
  btn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
}
function safeLink(url,label){
  if(!url) return `<span class="missing">${label}: link not added</span>`;
  return `<a class="button-link" href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}
function renderSocialPreview(){
  const node=document.querySelector("[data-social-preview]");
  if(!node)return;
  node.innerHTML=Object.entries(socials).filter(([,v])=>v.url).map(([k,v])=>safeLink(v.url,v.label||k)).join(" ") || `<span class="missing">Social links have not been added yet.</span>`;
}
document.addEventListener("DOMContentLoaded",()=>{renderShell();addBackTop();renderSocialPreview();document.querySelector("main")?.classList.add("fade-in");});
export { safeLink };
