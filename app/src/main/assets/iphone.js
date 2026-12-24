// Remplace les fonctions Android dans le navigateur (version web)

// L'iPhone n'a pas de vibration : sans ceci, les boutons Trouvé / Passer plantent
if(!navigator.vibrate)navigator.vibrate=()=>false;

// L'iPhone ne peut pas forcer la rotation : on tourne l'affichage pendant le jeu
document.head.insertAdjacentHTML('beforeend','<style>@media (orientation:portrait){body.pays main{position:fixed;top:50%;left:50%;width:100vh;width:100dvh;max-width:none;height:100vw;margin:0;overflow:auto;justify-content:center;transform:translate(-50%,-50%) rotate(90deg);padding:12px 40px}body.pays .c{padding:18px}}</style>');

window.Natif={paysage(on){document.body.classList.toggle('pays',!!on);scrollTo(0,0)},quitter(){},whatsapp(t){location.href='https://wa.me/237694367475?text='+encodeURIComponent(t)}};

// Proposition d'installation sur l'accueil (masquée si déjà installé)
const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent);
const installe=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
function installer(){
if(!iOS){location.href='https://github.com/kenaneGT/Edily/releases/latest/download/tete-en-carton.apk';return}
document.body.insertAdjacentHTML('beforeend','<div id="ins" style="position:fixed;inset:0;background:#2c0670f2;z-index:20;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:24px;font-size:20px"><h2>Installer Charades</h2><p>1. Touche le bouton Partager (carré avec une flèche), ou •••</p><p>2. Fais défiler et choisis « Sur l’écran d’accueil »</p><p>3. Touche « Ajouter »</p><button onclick="document.getElementById(\'ins\').remove()">J’ai compris</button></div>')}
if(!installe){const avant=menu;menu=function(){avant();document.querySelector('#a .j')?.insertAdjacentHTML('afterend',B('📲 Installer l’application','installer()'))}}

// Mouvements : on suit la gravité perpendiculaire à l'écran (baisser / lever).
// L'iPhone donne le signe inverse d'Android.
const signe=window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission?-1:1;
let branche=false,dernier=0,z=0;
function brancher(){if(branche)return;branche=true;
addEventListener('devicemotion',e=>{const a=e.accelerationIncludingGravity;if(!a||a.z==null)return;
const force=Math.hypot(a.x,a.y,a.z)/9.81;
if(force>2.1&&Date.now()-dernier>900){dernier=Date.now();window.secouer&&secouer()}
// on ignore les à-coups (gestes brusques sur le côté)
if(force<.6||force>1.5)return;
z=.5*z+.5*signe*a.z/9.81;pencher(z)})}

// L'iPhone demande l'autorisation des capteurs lors d'un toucher
let accorde=false,prevenu=false;
document.addEventListener('click',()=>{
if(accorde)return;
const E=window.DeviceMotionEvent;
if(!E||!E.requestPermission){accorde=true;return brancher()}
E.requestPermission().then(r=>{
if(r=='granted'){accorde=true;brancher()}
else if(!prevenu){prevenu=true;alert('Capteurs refusés. Ferme complètement le jeu, rouvre-le et choisis Autoriser. Les boutons restent utilisables.')}
}).catch(()=>{});
},true);
