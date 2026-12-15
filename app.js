const msgs=document.getElementById('msgs'),form=document.getElementById('chatform'),input=document.getElementById('chatinput');
function add(t,c){const p=document.createElement('p');p.className=c;p.textContent=t;msgs.appendChild(p);msgs.scrollTop=msgs.scrollHeight}
function reply(q){q=q.toLowerCase();
if(/musica|canzon|youtube|spotify|cant/.test(q))return 'La musica è il mio cuore: reggaeton, urbano e indie, in spagnolo e italiano. Trovi tutto sul canale ufficiale YouTube qui sopra 🎵';
if(/vinted|vestit|vend|compr/.test(q))return 'Su Vinted vendo capi selezionati, profilo arovid. Solo spedizione Vinted, niente consegne a mano 👕';
if(/dio|fede|bibbia|cristian/.test(q))return 'Credo in Dio e studio la fede ogni giorno, con la testa e con il cuore 🙏';
if(/chi sei|biograf|storia|da dove/.test(q))return 'Sono Alejandro Aguilar: cantante, scrittore e viaggiatore tra America Latina e Trentino. Il resto è mistero… e musica.';
if(/ciao|hola|buongiorno/.test(q))return '¡Hola! Benvenuto nel mio mondo. Musica, storia o Vinted?';
if(/contatt|telefono|email|indirizzo|nato|età|anni/.test(q))return 'Questo il clone non lo dice 😎 Chiedimi del sito: musica, biografia, Vinted.';
return 'Buena pregunta. Io rispondo su musica, biografia, fede e Vinted — con stile, sempre.'}
form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'me');input.value='';setTimeout(()=>add(reply(q),'bot'),400)});
