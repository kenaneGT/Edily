// Sons du jeu (générés, aucun fichier audio)
function note(f,t,d,type){au=au||new AudioContext();au.resume();const o=au.createOscillator(),g=au.createGain(),s=au.currentTime+t;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(.5,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(au.destination);o.start(s);o.stop(s+d)}
bip=function(f){if(!R.son)return;
if(f==880){note(660,0,.15);note(880,.1,.15);note(1320,.2,.3)}
else if(f==220){note(220,0,.2,'sawtooth');note(160,.15,.3,'sawtooth')}
else if(f==150){[523,659,784,1047].forEach((n,i)=>note(n,i*.15,.35))}
else note(f,0,.2,'square')};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&R.son&&!/repondre|lettre|aide|tirer/.test(b.getAttribute('onclick')))note(700,0,.07,'sine')},true);

// Image d'accueil toujours entière
document.head.insertAdjacentHTML('beforeend','<style>.logo{width:auto;height:auto;max-width:92%;max-height:42vh;object-fit:contain;flex:none}</style>');

// Mouvements : inclinaison nette, tenue un court instant
let depuis=0;
pencher=function(z){if(mode!='front'||vue!='jeu')return;const s={0.5:.45,0.65:.58,0.8:.72}[R.seuil]||.58;
if(Math.abs(z)<.3){arme=true;depuis=0;return}
if(!arme||bloque||Math.abs(z)<=s){depuis=0;return}
if(!depuis)depuis=Date.now();else if(Date.now()-depuis>150){arme=false;depuis=0;repondre((z<0)!=R.inv)}};

// Pause pendant la partie : reprendre, recommencer, options, sortir
let restant=0;
const voirBase=voir;
voir=function(v,h){voirBase(v,h);if(v=='jeu'&&h.includes('id="t"'))document.getElementById('a').insertAdjacentHTML('afterbegin',B('⏸ Pause','pause()','','padding:8px 18px;align-self:flex-end'))};
function pause(){if(vue=='jeu'){if(bloque)return;restant=fin-Date.now();clearInterval(T);bloque=true}
voirBase('pause',`<h1>⏸ Pause</h1>${B('▶ Reprendre','reprendre()','j')}${B('🔁 Recommencer','recommencer()')}<div class="d">${B('🔊 Son : '+(R.son?'oui':'non'),'R.son=!R.son;sauver();pause()')}${B('🎵 Musique : '+(R.musique===false?'non':'oui'),'R.musique=R.musique===false;sauver();jouerMusique();pause()')}</div>${B('🏠 Quitter au menu','menu()','non')}`)}
function reprendre(){fin=Date.now()+restant;bloque=false;arme=false;depuis=0;T=setInterval(tic,200);dessin()}
function recommencer(){clearInterval(T);typeof comp!='undefined'&&comp?tourEquipe():lancer()}
const retourBase=retour;
retour=function(){if(vue=='jeu'&&!bloque)pause();else if(vue=='pause')reprendre();else retourBase()};

// Musique de fond : les deux morceaux joués à tour de rôle
const PISTES=['gr0za-fun-fun-music-468332.mp3','gr0za-fun-fun-music-627580.mp3'];
let piste=0;const zik=new Audio(PISTES[0]);zik.volume=.3;
zik.onended=()=>{piste=(piste+1)%PISTES.length;zik.src=PISTES[piste];jouerMusique()};
function jouerMusique(){R.musique!==false&&!document.hidden?zik.play().catch(()=>{}):zik.pause()}
function basculeMusique(){R.musique=R.musique===false;sauver();jouerMusique();params()}
const reglages=params;
params=function(){reglages();document.getElementById('a').insertAdjacentHTML('beforeend',B('🎵 Musique : '+(R.musique===false?'non':'oui'),'basculeMusique()'))};
document.addEventListener('visibilitychange',()=>{jouerMusique();if(document.hidden&&vue=='jeu')pause()});
document.addEventListener('click',()=>{zik.paused&&jouerMusique()});
jouerMusique();

['mots.js','jeux.js'].forEach(f=>{const js=document.createElement('script');js.src=f+'?v=5';js.async=false;document.body.appendChild(js)});
