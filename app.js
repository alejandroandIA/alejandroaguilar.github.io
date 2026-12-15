// Parallasse mouse + scroll (finestre galleggianti)
const layers=document.querySelectorAll('[data-depth]');
addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;layers.forEach(el=>{const d=+el.dataset.depth;el.style.transform=`translate(${x*d*60}px,${y*d*60}px)`})});
addEventListener('scroll',()=>{const s=scrollY;layers.forEach(el=>{const d=+el.dataset.depth;el.style.translate=`0 ${s*d*0.35}px`})},{passive:true});
// Reveal allo scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('on')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Un reel alla volta
const vids=document.querySelectorAll('video');
vids.forEach(v=>v.addEventListener('play',()=>vids.forEach(o=>{if(o!==v)o.pause()})));
// Chatbot clone
const msgs=document.getElementById('msgs'),form=document.getElementById('chatform'),input=document.getElementById('chatinput');
function add(t,c){const p=document.createElement('p');p.className=c;p.textContent=t;msgs.appendChild(p);msgs.scrollTop=msgs.scrollHeight}
function reply(q){q=q.toLowerCase();
if(/contatt|telefono|email|indirizzo|nato|età|anni|dove abiti|document/.test(q))return 'Questo il clone non lo dice 😎 Chiedimi del sito: musica, reel, biografia, Vinted.';
if(/lingu|parli|idioma|language/.test(q))return 'Italiano e español, un po\' di inglese — e so presentarmi in giapponese: こんにちは、アレハンドロです！';
if(/reel|video/.test(q))return 'I reel sono qui sopra: premi play su This is BK, Estelí o Super Melodía 🎬';
if(/musica|canzon|youtube|spotify|cant|reggaeton/.test(q))return 'Reggaeton e urbano, amore e fede, in spagnolo e italiano. Canale ufficiale YouTube qui sopra 🎵';
if(/vinted|vestit|vend|compr/.test(q))return 'Su Vinted profilo arovid, solo spedizione Vinted, niente consegna a mano 👕';
if(/dio|fede|bibbia|cristian/.test(q))return 'Credo in Dio e studio la fede ogni giorno, con la testa e con il cuore 🙏';
if(/chi sei|biograf|storia|da dove|scriv|libro|romanzo/.test(q))return 'Cantante, scrittore, viaggiatore tra terra calda e montagne fredde. Uno, nessuno, centomila — ma quando canto, uno solo.';
if(/ciao|hola|buongiorno|hey/.test(q))return '¡Hola! Benvenuto nel mio mondo. Musica, reel o Vinted?';
return 'Buena pregunta. Io rispondo su musica, reel, biografia, fede e Vinted — con stile, sempre.'}
function ask(q){if(!q)return;add(q,'me');setTimeout(()=>add(reply(q),'bot'),350)}
form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();input.value='';ask(q)});
document.querySelectorAll('.quick button').forEach(b=>b.addEventListener('click',()=>ask(b.dataset.q)));
