// Remplace les fonctions Android dans le navigateur de l'iPhone
window.Natif={paysage(){},quitter(){},whatsapp(t){location.href='https://wa.me/237694367475?text='+encodeURIComponent(t)}};

function capteurs(){
addEventListener('deviceorientation',e=>{if(e.beta==null)return;const r=Math.PI/180;pencher(Math.cos(e.beta*r)*Math.cos(e.gamma*r))});
let dernier=0;
addEventListener('devicemotion',e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;
if(a.x*a.x+a.y*a.y+a.z*a.z>440&&Date.now()-dernier>900){dernier=Date.now();window.secouer&&secouer()}})}

// L'iPhone demande l'autorisation des capteurs au premier toucher
document.addEventListener('click',()=>{
for(const E of [window.DeviceOrientationEvent,window.DeviceMotionEvent])E&&E.requestPermission&&E.requestPermission().catch(()=>{});
},{once:true,capture:true});
capteurs();
