// Compétition par équipes, Secoue, records sur l'accueil, règles
const GAGES=['Imite une poule pendant 10 secondes 🐔','Chante le refrain de ton choix 🎤','Fais 5 sauts de grenouille 🐸','Parle comme un robot jusqu’au prochain tour 🤖','Fais un compliment à ton voisin 💛','Danse sans musique pendant 15 secondes 💃','Raconte une blague 😄','Mime un animal choisi par le groupe 🦁'];
let comp=null,nbE=2,nbM=1;
R.rec=R.rec||{front:0,trous:0,champion:''};
function secoue(){stop();voir('secoue',`${tete('Secoue !','modes()')}<p>Secoue le téléphone : il donne un gage à faire. Idéal pour l’équipe qui perd.</p><div class="c"><h2 id="r">📳 Secoue !</h2></div>${B('Ou touche ici','tirer()','j')}`)}
function tirer(){$('r').textContent=GAGES[Math.random()*GAGES.length|0];bip(880);R.vib&&navigator.vibrate(200)}
window.secouer=()=>{vue=='secoue'&&tirer()};
function competition(){stop();comp=null;voir('comp',`${tete('Compétition','modes()')}<p>Équipes de 2 : un joueur devine, l’autre fait deviner.</p><p>Nombre d’équipes</p><div class="g">${[2,3,4,5,6].map(n=>B(n,`nbE=${n};competition()`,n==nbE?'oui':'')).join('')}</div><p>Manches</p><div class="g">${[1,2,3].map(n=>B(n,`nbM=${n};competition()`,n==nbM?'oui':'')).join('')}</div>${Array.from({length:nbE},(_,i)=>`<input class="eq" maxlength="24" value="Équipe ${i+1}" style="font:inherit;padding:12px;border-radius:14px">`).join('')}${B('Choisir le thème','themes()','j')}`)}
function themes(){const noms=[...document.querySelectorAll('.eq')].map((e,i)=>e.value.trim()||'Équipe '+(i+1));comp={noms,pts:noms.map(()=>0),tour:0,total:noms.length*nbM,vus:[]};voir('cat',`${tete('Thème','modes()')}<div class="g">${Object.entries(C).map(([n,v])=>B(`<span>${v[0]}</span>${n}`,`cat='${n}';auTour()`,'','background:'+v[1])).join('')}</div>${B('🎲 Tout mélanger',"cat='Mélange';auTour()")}`)}
const tableau=()=>comp.noms.map((n,i)=>[n,comp.pts[i]]).sort((a,b)=>b[1]-a[1]).map(([n,p])=>`${esc(n)} : ${p}`).join('<br>');
function auTour(){stop();mode='front';voir('pret',`<h1>Au tour de<br>${esc(comp.noms[comp.tour%comp.noms.length])}</h1><div class="c">${tableau()}</div>${B('▶ Go !','tourEquipe()','j')}`)}
function tourEquipe(){lancer();pile=pile.filter(m=>!comp.vus.includes(m))}
const finPartie=bilan;
bilan=function(){if(!comp){const m=mode;R.rec[m]=Math.max(R.rec[m]||0,score);sauver();return finPartie()}
stop();bip(150);comp.pts[comp.tour%comp.noms.length]+=score;comp.vus.push(...res.map(r=>r.slice(2)));comp.tour++;
if(comp.tour<comp.total)return auTour();
const max=Math.max(...comp.pts),g=comp.noms.filter((n,i)=>comp.pts[i]==max).join(' et ');R.rec.champion=g+' ('+max+' pts)';sauver();
voir('fin',`<h1>🏆 ${esc(g)}</h1><div class="c">${tableau()}</div>${B('Revanche','competition()','j')}${B('Menu','menu()')}`);comp=null};
const lesModes=modes;
modes=function(){comp=null;lesModes();document.querySelector('.z').insertAdjacentHTML('beforebegin',`${B('🏆 Compétition par équipes','competition()','j','font-size:22px')}${B('📳 Secoue : gages','secoue()')}`)};
const accueil=menu;
menu=function(){comp=null;accueil();$('a').insertAdjacentHTML('beforeend',`<div class="c" style="padding:14px">🙆 Sur le front : ${R.rec.front||0}<br>🧩 Mots à compléter : ${R.rec.trous||0}<br>🏆 Champions : ${esc(R.rec.champion||'aucun')}</div>`)};
const options=params;
params=function(){options();document.querySelector('button[onclick="params()"]')?.remove()};

// Règles affichées à l'entrée de chaque jeu
const REGLES={
front:['Pose le téléphone sur ton front, en largeur, écran vers les autres.','Ils te font deviner le mot sans le dire.','Trouvé : baisse le téléphone. Passer : lève-le. Les boutons marchent aussi.','Trouve un maximum de mots avant la fin du temps.'],
trous:['Il manque des lettres dans le mot.','Touche les lettres manquantes, dans l’ordre, de gauche à droite.','Un indice par mot révèle une lettre. Tu peux aussi passer.','Complète un maximum de mots avant la fin du temps.'],
comp:['Équipes de 2 : un joueur porte le téléphone sur le front, l’autre le fait deviner sans dire le mot.','Chaque équipe joue à son tour. Les autres regardent sans aider.','1 mot trouvé = 1 point.','L’équipe avec le plus de points à la fin gagne.']};
const voirRegles=voir;
voir=function(v,h){voirRegles(v,h);if(v!='pret'&&v!='comp')return;
const l=REGLES[v=='comp'||comp?'comp':mode];
$('a').querySelector('.j').insertAdjacentHTML('beforebegin',`<details open class="c" style="padding:14px;text-align:left"><summary style="text-align:center">📖 Règles du jeu</summary><ul style="padding-left:20px;margin-top:8px">${l.map(t=>`<li>${t}</li>`).join('')}</ul></details>`)};
if(vue=='menu')menu();
