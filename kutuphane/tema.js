/* Gece / gündüz: kayıtlı seçim yoksa telefonun ayarına uyar. */
(()=>{const m=matchMedia('(prefers-color-scheme:dark)'),oku=()=>{try{return localStorage.getItem('isa_tema')||'oto'}catch(e){return'oto'}};
let secim=oku();
const uygula=()=>{const k=secim==='oto'?(m.matches?'dark':'light'):secim;document.documentElement.dataset.theme=k;const t=document.querySelector('meta[name=theme-color]');if(t)t.content=k==='dark'?'#10173a':'#1d2a6b'};
window.TEMA={get secim(){return secim},sec(v){secim=v;try{localStorage.setItem('isa_tema',v)}catch(e){}uygula()}};
m.addEventListener('change',uygula);uygula()})();
