/* Pagina inglese: foto delle camere di questa proposta, testi degli script e dati tradotti (i prezzi restano quelli di data.js). */
(function(){
const P=window.PODERE;const TX=window.podereTesti('en'); /* apertura e supplementi da shared/listino.js */
P.fotoBase='../../shared/img/';
P.voti.forEach(v=>v.voto=v.voto.replace(',','.'));P.ospiti.voto=P.ospiti.voto.replace(',','.');
window.PODERE_T={
  lang:'en', locale:'en-GB', dec:'.',
  mesi:['January','February','March','April','May','June','July','August','September','October','November','December'],
  gg:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
  mesePrec:'Previous month', meseSucc:'Next month', occupato:'Booked', chiuso:'Closed',
  legenda:'<span class="dot free"></span>Available <span class="dot busy"></span>Booked or closed (×) · price per night · open '+TX.apertura,
  ospiti:'guests', da:'from', aNotte:'per night, per room', vediCal:'See calendar and prices', nascondiCal:'Hide calendar',
  su:'out of', recensioni:'reviews',
  scriviciWa:'Message us on WhatsApp', chiediWa:'Ask on WhatsApp',
  msgCamera:n=>`Hello, I'd like some information about the ${n} at Il Podere (dates: ...).`,
  mappa:'Map', indirizzo:'Address', comeArrivare:'Get directions →', telefono:'WhatsApp / phone', email:'Email',
  suRecAirbnb:(su,n)=>`out of ${su} · ${n} reviews on Airbnb`, citano:'What guests mention', citanoNota:'Number of reviews mentioning each topic',
  apriMenu:'Open menu', chiudiMenu:'Close menu', chiudi:'Close', fotoPrec:'Previous photo', fotoSucc:'Next photo',
  foto:'Photo',
  ospitiTxt:(a,b)=>`${a} ${a==='1'?'adult':'adults'}`+(b?` and ${b} ${b===1?'child':'children'}`:''),
  msgForm:(da,a,osp)=>`Hello, is there availability at Il Podere from ${da} to ${a} for ${osp}? Could you tell me the price? Thank you.`,
  msgCameraDate:(n,da,a)=>`Hello, is the ${n} at Il Podere available from ${da} to ${a}? Could you tell me the price? Thank you.`,
  chiusoMsg:'We\'re open from '+TX.apertura+': please choose dates in that period.',
  minNottiMsg:n=>`Minimum stay in this period is ${n} nights.`,
  galMore:'Show 11 more photos', galLess:'Show fewer photos', tradotta:'translated',
  mappaMostra:"Show the map", mappaNota:"The map is provided by Google. If you open it, Google receives your IP address and may use cookies.", mappaPrivacy:"Google's privacy policy", privacy:"Privacy and cookies",
  barraPrezzo:p=>`<b>from €<span data-minprice>${p}</span></b>per night`, barraWa:'Message us', barraWaLabel:'Message us on WhatsApp'
};
P.messaggioWhatsapp="Hello, I'd like to know about availability and prices at Il Podere.";
P.indirizzo='Via Lama delle Campane, 8 · 76125 Trani (BT), Italy';
P.arrivo=[
  {titolo:'Trani centre',testo:'3 minutes by car, 8–10 by bike'},
  {titolo:'Parking',testo:'Free, inside the property'},
  {titolo:'Check-in',testo:'Agreed with us on WhatsApp or by email'}];
P.servizi=[
  {t:'Buffet breakfast',d:'Croissants, Apulian focaccia, fruit, cereals and coffee'},
  {t:'Bicycles',d:'Take one anytime: 8–10 minutes to Trani centre'},
  {t:'Barbecue, garden and hammock',d:'With produce from the garden and orchard when in season'},
  {t:'Free parking',d:'Inside the property'},
  {t:'Wi-Fi and table to work',d:'Free Wi-Fi and a quiet spot for your laptop, if needed'},
  {t:'In your room',d:'Private bathroom, TV, ceiling fan (air conditioning in the quadruple), hairdryer'},
  {t:'Garden, patio, cot and luggage',d:'Outdoor lawn, free cot on request and free luggage storage'}];
const C={
  'doppia-singoli':{nome:'Twin room',letti:'2 single beds',descrizione:"For people travelling together who prefer separate beds. There's a desk in the room."},
  'matrimoniale':{nome:'Double room',letti:'1 double bed',descrizione:"The bed stands against a pale stone wall; there's also a desk."},
  'matrimoniale-ampia':{nome:'Large double room',letti:'1 double bed',descrizione:`Our largest double, with a wardrobe and a desk. We can add an extra bed on request (${TX.letto} per night).`},
  'tripla-terrazzo':{nome:'Triple room with terrace',letti:'1 double bed and 1 single',descrizione:"Private terrace with a bench and small table among the plants. Price for 3 guests."},
  'tripla-giardino':{nome:'Triple room with garden view',letti:'1 double bed and 1 single',descrizione:"The French window opens onto the garden. Price for 3 guests."},
  'quadrupla':{nome:'Quadruple room with garden view',letti:'1 double bed and 1 bunk bed',descrizione:`The family room, overlooking the garden. It's the only one with air conditioning (${TX.aria} per day, flat rate for longer stays). Price for 4 guests; one more bed, on request, is ${TX.letto} per night.`}};
P.camere.forEach(c=>Object.assign(c,C[c.id]||{}));
const nomi={'Pulizia':'Cleanliness','Precisione':'Accuracy','Check-in':'Check-in','Comunicazione':'Communication','Posizione':'Location','Qualità/prezzo':'Value','Ospitalità':'Hospitality','Colazione':'Breakfast',"Spazi all'aperto":'Outdoor spaces'};
P.ospiti.categorie.forEach(c=>c.n=nomi[c.n]||c.n);P.ospiti.temi.forEach(t=>t.n=nomi[t.n]||t.n);
P.ospiti.citazioni=[
  {"testo": "We had a wonderful stay! The room was clean and came with a private bathroom, which was great. The private terrace right outside was a fantastic spot to relax after a day of exploring. […] the breakfast options were really nice too. Highly recommended!", "nome": "Joanna", "voto": 5, "quando": "September 2026", "tradotta": false},
  {"testo": "The owner was incredibly friendly and made us feel very welcome from the moment we arrived. […] Cycling around the area felt like being part of an Italian movie.", "nome": "Aleksandra", "voto": 5, "quando": "July 2026", "tradotta": false},
  {"testo": "My little family and I had the best 10-day holiday in Trani! […] Max and his wife are incredibly sweet and helpful. As soon as you ask for something, it gets sorted. They are really good at giving tips on where to go and what to see and do in the area. It's also lovely that they have bikes you can simply borrow to get around. Everything is clean, tidy and perfectly kept.", "nome": "Rasmus", "voto": 5, "quando": "June 2026", "tradotta": true},
  {"testo": "Fantastic place, fantastic room, a lovely welcome from Nicol and Max. They picked us up at the train station, we enjoyed the home-made wines and got good tips for exploring the area. Recommended to everyone!!", "nome": "Pleun", "voto": 5, "quando": "September 2025", "tradotta": true},
  {"testo": "We came with a big group of friends and everything lived up to our expectations. Massimo and his wife were always on hand for anything we needed, always kind and attentive. The place is a true oasis of peace, perfect for switching off and relaxing. We'll definitely be back: we felt at home!", "nome": "Lucia", "voto": 5, "quando": "September 2025", "tradotta": true},
  {"testo": "A very beautiful place with a Mediterranean atmosphere. It has everything you need for a great time. The highlights are the home-made wine and olive oil, grapes straight from the vine and a small garden with fruit and vegetables. Ideal for my family with 3 children. […] And Massimo is a truly super host...", "nome": "Michael", "voto": 5, "quando": "September 2025", "tradotta": true},
  {"testo": "Max was a fantastic host and the place was a gem. I lived in Trani for several years and never knew this part of town existed! It feels like the countryside, but you're actually in town! Definitely worth the time spent here and I'd come back! Highly recommended!", "nome": "Mark Anthony", "voto": 5, "quando": "August 2025", "tradotta": true},
  {"testo": "The B&B is beautiful and well kept, with parking, […] barbecue, table football and bikes available, all included in the price. […] Breakfast is excellent and plentiful, mostly sweet Italian-style, but there's always Apulian focaccia for those who prefer savoury. Produce from the garden is always available too. Excellent home-grown oil, wine, fruit and vegetables! […] We had a great time!", "nome": "Alessandra", "voto": 5, "quando": "August 2023", "tradotta": true},
  {"testo": "Our experience was absolutely positive. Massimiliano (the host's son) welcomed us with enthusiasm and, together with Nicole, was extremely helpful, engaging and never intrusive throughout our stay. The place lets you feel as free as at home and, at the same time, pampered as in a hotel: just what we were looking for. […] the fruit for guests and breakfast with the coffee machine always on are some of the things we'll remember as the best!", "nome": "Serena", "voto": 5, "quando": "July 2023", "tradotta": true},
  {"testo": "The estate is surrounded by greenery, just outside Trani, which you can even reach on foot in 20 minutes. Our room was large and very clean. […] Good breakfast with fresh croissants and Apulian focaccia. The real treat is the kindness and helpfulness of the owners, who share the vegetables from their garden, the fruit and the wine they produce with guests. We recommend it and hope to come back one day!", "nome": "Gabriele", "voto": 5, "quando": "August 2018", "tradotta": true}];
})();
