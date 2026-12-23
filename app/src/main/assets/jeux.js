// Nouveaux jeux : Secoue, Anagramme, Petit bac, Classement
const GAGES=['Imite une poule pendant 10 secondes 🐔','Chante le refrain de ton choix 🎤','Fais 5 sauts de grenouille 🐸','Parle comme un robot jusqu’au prochain tour 🤖','Fais un compliment à ton voisin 💛','Danse sans musique pendant 15 secondes 💃','Raconte une blague 😄','Mime un animal choisi par le groupe 🦁','Dis l’alphabet à l’envers depuis M 🔤','Tiens sur un pied jusqu’à ton prochain tour 🦩'];
let type='gage';
const alea=l=>l[Math.random()*l.length|0];
function secoue(t){stop();type=t||type;voir('secoue',`${tete('Secoue !','modes()')}<div class="d">${B('🎯 Gages',"secoue('gage')",type=='gage'?'oui':'')}${B('🎲 Dés',"secoue('de')",type=='de'?'oui':'')}</div>${B('👉 Qui commence ?',"secoue('qui')",type=='qui'?'oui':'')}<div class="c"><h1 id="r" style="color:#300a70;text-shadow:none">📳 Secoue le téléphone</h1></div>${B('Ou touche ici','tirer()','j')}`)}
function tirer(){const r=$('r');r.textContent=type=='gage'?alea(GAGES):type=='de'?alea(['⚀','⚁','⚂','⚃','⚄','⚅'])+' '+alea(['⚀','⚁','⚂','⚃','⚄','⚅']):alea(['Le plus jeune','Le plus âgé','La personne à ta gauche','La personne à ta droite','Toi !','Celui qui a les plus grands pieds']);bip(880);R.vib&&navigator.vibrate(200)}
function bac(){stop();voir('bac',`${tete('Petit bac','modes()')}<div class="c"><div class="mot" id="r">?</div></div><p>Prénom · Animal · Ville · Métier · Aliment · Objet</p><h1 id="t">60 s</h1>${B('📳 Secoue ou touche','lettreBac()','j')}`)}
function lettreBac(){clearInterval(T);$('r').textContent=alea([...'ABCDEFGHIJLMNOPRSTV']);bip(880);const f=Date.now()+60000;T=setInterval(()=>{const s=Math.ceil((f-Date.now())/1000);$('t').textContent=s>0?s+' s':'Stop ! ✋';if(s<=0){clearInterval(T);bip(150)}},250)}
window.secouer=()=>{vue=='secoue'?tirer():vue=='bac'&&lettreBac()};
let but,saisi,reste;
function anagramme(){stop();mode='ana';cat='Anagramme';score=0;res=[];pile=mel(Object.values(C).flatMap(v=>v[2].split(',')).filter(m=>/^\p{L}{4,9}$/u.test(m)));fin=Date.now()+R.duree*1000;T=setInterval(tic,200);motAna()}
function motAna(){but=norm(pile.shift());saisi='';reste=mel([...but]);bloque=false;dessinAna()}
function dessinAna(){voir('jeu',`<h1>⏱ <span id="t"></span> · ⭐ ${score}</h1><div class="c"><div class="mot">${saisi.padEnd(but.length,'_')}</div></div><div class="l">${reste.map((x,i)=>B(x,`lettre2(${i})`)).join('')}</div><div class="d">${B('↩️ Effacer',"saisi='';reste=mel([...but]);dessinAna()")}${B('🔄 Passer','finMot(false)')}</div>${B('Arrêter','bilan()')}`);tic()}
function lettre2(i){saisi+=reste.splice(i,1)[0];if(reste.length)return dessinAna();if(saisi==but)finMot(true);else{bip(220);saisi='';reste=mel([...but]);dessinAna()}}
function finMot(ok){if(ok)score++;res.push((ok?'✅ ':'❌ ')+but);bip(ok?880:220);pile.length?motAna():bilan()}
const finPartie=bilan;
bilan=function(){const s=score,j=mode=='ana'?'Anagramme':mode=='front'?'Front':'Compléter';finPartie();if(mode=='ana')document.querySelector('.j').setAttribute('onclick','anagramme()');if(s>0)$('a').insertAdjacentHTML('afterbegin',`<div id="nom"><input id="n" maxlength="14" placeholder="Ton prénom" style="font:inherit;padding:12px;border-radius:14px;width:55%"> ${B('🏆 Enregistrer',`noter(${s},'${j}')`)}</div>`)};
function noter(s,j){R.scores=[...(R.scores||[]),{n:$('n').value.trim()||'Joueur',s,j}].sort((a,b)=>b.s-a.s).slice(0,10);sauver();$('nom').remove()}
function classement(){voir('top',`${tete('Classement','modes()')}<div class="c">${(R.scores||[]).map((x,i)=>`${['🥇','🥈','🥉'][i]||i+1+'.'} ${esc(x.n)} : ${x.s} (${x.j})`).join('<br>')||'Aucun score pour le moment'}</div>`)}
const lesModes=modes;
modes=function(){lesModes();document.querySelector('.z').insertAdjacentHTML('beforebegin',`<div class="d">${B('<span>📳</span>Secoue !','secoue()')}${B('<span>🔀</span>Anagramme','anagramme()')}${B('<span>📝</span>Petit bac','bac()')}${B('<span>🏆</span>Classement','classement()')}</div>`)};
