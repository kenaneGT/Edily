// Sons du jeu (générés, aucun fichier audio)
function note(f,t,d,type){au=au||new AudioContext();au.resume();const o=au.createOscillator(),g=au.createGain(),s=au.currentTime+t;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(.5,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(au.destination);o.start(s);o.stop(s+d)}
bip=function(f){if(!R.son)return;
if(f==880){note(660,0,.15);note(880,.1,.15);note(1320,.2,.3)}
else if(f==220){note(220,0,.2,'sawtooth');note(160,.15,.3,'sawtooth')}
else if(f==150){[523,659,784,1047].forEach((n,i)=>note(n,i*.15,.35))}
else note(f,0,.2,'square')};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&R.son&&!/repondre|lettre|aide/.test(b.getAttribute('onclick')))note(700,0,.07,'sine')},true);
