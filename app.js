// Transizioni stile GTA6: parallasse scroll+mouse, reveal, progress
const bar=document.getElementById('scrollProgressBar');
addEventListener('scroll',()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
document.querySelectorAll('[data-parallax]').forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform=`translateY(${r.top*parseFloat(el.dataset.parallax)*-0.35}px)`})},{passive:true});
addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
document.querySelectorAll('.hero-panel,.float').forEach(el=>el.style.translate=`${x*14}px ${y*10}px`)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const mt=document.getElementById('menuToggle'),nav=document.getElementById('mainNav');
mt.onclick=()=>{const o=nav.classList.toggle('open');mt.setAttribute('aria-expanded',o)};
// Chatbot libero rule-based ampio, niente dati personali
const msgs=document.getElementById('msgs');
function add(t,c){const p=document.createElement('p');p.className=c;p.textContent=t;msgs.appendChild(p);msgs.scrollTop=msgs.scrollHeight}
const rules=[
[/dove abiti|indirizzo|telefono|email privata|password|codice fiscale|data di nascita|quanti anni|documento|conto|iban/i,"Eso no te lo digo 😄 Niente dati personali. Però posso parlarti di musica, fede, storie e Vinted quanto vuoi."],
[/musica|canzon|reggaeton|cant|microfono|chitarra|bk|estel|melod/i,"La mia musica è reggaeton e urbano, amore e fede senza zucchero, in spagnolo e italiano. Niente chitarra: microfono, ritmo e voce 🎤 Nei reel qui sopra senti This is BK, Estelí e Super Melodía Meravigliosa, le mie vere."],
[/lingu|parli|idioma|japon|giapponese|inglese|portoghese/i,"Parlo italiano e spagnolo, un po' di inglese, e so presentarmi in giapponese: こんにちは、アレハンドロです 🇯🇵"],
[/vinted|vend|compr|prezz|scarpe|giacca|lotto|sandali|puma/i,"Su Vinted sono arovid: lotto 10 capi uomo 19,99€, giacca denim MAD'S 20€, PUMA Trinity 43 a 19€, sandali blu 11€. Solo spedizione Vinted, niente consegna a mano. I link sono nella vetrina qui sopra 👕"],
[/fede|dio|bibbia|cristian|preghiera|chiesa/i,"Credo in Dio e studio la fede con la testa e con il cuore, senza paura delle domande. Per me la fede non è uno slogan: è una ricerca quotidiana, critica e viva 🙏"],
[/giappone|tokyo|kyoto|osaka|viaggio/i,"Il Giappone mi chiama da sempre: cultura, rispetto, bellezza nei dettagli. Sto anche imparando a presentarmi in giapponese. Un giorno voglio cantare pure lì 🇯🇵"],
[/chi sei|raccontami|biografia|storia|da dove|origine/i,"Uno, nessuno e centomila — ma quando canto, uno solo. Arrivo da una terra calda, vivo tra montagne fredde senza perdere il sole addosso. Scrivo storie, canto l'amore vero e trasformo la nostalgia in ritmo."],
[/reel|video|ghibli|animat/i,"I reel qui sopra: personaggio animato stile Ghibli, senza barba, che cammina e canta sul lungomare con le mie canzoni vere. Premi play 🎬"],
[/libro|romanzo|don jos|scriv/i,"Scrivo anche storie: il mio romanzo parla di provvidenza e generosità, con un pizzico pirandelliano. La vita è una scena, io scelgo di cantarla ✍️"],
[/ciao|hola|buongiorno|buonasera|hey/i,"¡Hola! Che bello vederti qui. Vuoi musica, una storia, o diamo un'occhiata alla vetrina Vinted? 🎤"],
[/grazie|gracias/i,"De nada, con gusto 😄"],
[/amore|fidanzata|ragazza|cuore/i,"L'amore vero è il tema di metà delle mie canzoni. L'altra metà è fede. Il resto è ritmo ❤️"],
[/lavoro|burger|turni/i,"Lavoro, canto, scrivo: giornate piene, ma la musica trova sempre spazio. This is BK racconta proprio quell'energia 🍔🎤"],
[/come stai|come va|qué tal/i,"¡Muy bien, gracias a Dios! Con una canzone in testa e voglia di raccontarla. Tu come stai?"],
[/consiglio|motivazione|triste|stanco/i,"Respira. Le maschere cadono, la voce resta. Fai un passo piccolo oggi, Dio fa il resto. E metti una canzone che ti rialzi 💪"]];
function reply(q){for(const[r,a]of rules)if(r.test(q))return a;
return "Bella domanda. Io la vedo così: tra musica, fede e strada, ogni giorno è una scena nuova. Chiedimi pure di canzoni, reel, Giappone, storie o Vinted, e ti rispondo volentieri 🎤"}
document.getElementById('chatform').onsubmit=e=>{e.preventDefault();const i=document.getElementById('chatinput');const q=i.value.trim();if(!q)return;add(q,'me');i.value='';setTimeout(()=>add(reply(q),'bot'),350)};
document.querySelectorAll('.quick button').forEach(b=>b.onclick=()=>{add(b.dataset.q,'me');setTimeout(()=>add(reply(b.dataset.q),'bot'),350)});
