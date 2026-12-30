/* Pagina spagnola: foto delle camere di questa proposta, testi degli script e dati tradotti (i prezzi restano quelli di data.js). */
(function(){
const P=window.PODERE;const TX=window.podereTesti('es'); /* apertura e supplementi da shared/listino.js */
P.fotoBase='../../shared/img/';
window.PODERE_T={
  lang:'es', locale:'es-ES', dec:',',
  mesi:['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
  gg:['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],
  mesePrec:'Mes anterior', meseSucc:'Mes siguiente', occupato:'Ocupado', chiuso:'Cerrado',
  legenda:'<span class="dot free"></span>Disponible <span class="dot busy"></span>Ocupado o cerrado (×) · precio por noche · abierto '+TX.apertura,
  ospiti:'huéspedes', da:'desde', aNotte:'por noche, por habitación', vediCal:'Ver calendario y precios', nascondiCal:'Ocultar calendario',
  su:'de', recensioni:'reseñas',
  scriviciWa:'Escríbenos por WhatsApp', chiediWa:'Preguntar por WhatsApp',
  msgCamera:n=>`Hola, me gustaría información sobre la ${n} en Il Podere (fechas: ...).`,
  mappa:'Mapa', indirizzo:'Dirección', comeArrivare:'Cómo llegar →', telefono:'WhatsApp / teléfono', email:'Email',
  suRecAirbnb:(su,n)=>`de ${su} · ${n} reseñas en Airbnb`, citano:'Lo que mencionan los huéspedes', citanoNota:'Número de reseñas que mencionan cada tema',
  apriMenu:'Abrir menú', chiudiMenu:'Cerrar menú', chiudi:'Cerrar', fotoPrec:'Foto anterior', fotoSucc:'Foto siguiente',
  foto:'Foto',
  ospitiTxt:(a,b)=>`${a} ${a==='1'?'adulto':'adultos'}`+(b?` y ${b} ${b===1?'niño':'niños'}`:''),
  msgForm:(da,a,osp)=>`Hola, ¿hay disponibilidad en Il Podere del ${da} al ${a} para ${osp}? ¿Me podéis indicar el precio? Gracias.`,
  msgCameraDate:(n,da,a)=>`Hola, ¿está disponible la ${n} en Il Podere del ${da} al ${a}? ¿Me podéis indicar el precio? Gracias.`,
  chiusoMsg:'Abrimos '+TX.apertura+': elige fechas dentro de ese periodo.',
  minNottiMsg:n=>`La estancia mínima en este periodo es de ${n} noches.`,
  galMore:'Ver 11 fotos más', galLess:'Ver menos fotos', tradotta:'traducida',
  mappaMostra:"Mostrar el mapa", mappaNota:"El mapa es de Google. Si lo abres, Google recibe tu dirección IP y puede usar cookies.", mappaPrivacy:"Política de privacidad de Google", privacy:"Privacidad y cookies",
  barraPrezzo:p=>`<b>desde €<span data-minprice>${p}</span></b>por noche`, barraWa:'Escríbenos', barraWaLabel:'Escríbenos por WhatsApp'
};
P.messaggioWhatsapp='Hola, me gustaría saber la disponibilidad y los precios de Il Podere.';
P.indirizzo='Via Lama delle Campane, 8 · 76125 Trani (BT), Italia';
P.arrivo=[
  {titolo:'Centro de Trani',testo:'3 minutos en coche, 8–10 en bicicleta'},
  {titolo:'Aparcamiento',testo:'Gratuito, dentro de la propiedad'},
  {titolo:'Check-in',testo:'Nos ponemos de acuerdo contigo por WhatsApp o email'}];
P.servizi=[
  {t:'Desayuno buffet',d:'Cruasanes, focaccia de Puglia, fruta, cereales y café'},
  {t:'Bicicletas',d:'Úsalas cuando quieras: en 8–10 minutos estás en el centro de Trani'},
  {t:'Barbacoa, huerto y hamaca',d:'Con los productos del huerto y los frutales cuando es temporada'},
  {t:'Aparcamiento gratuito',d:'Dentro de la propiedad'},
  {t:'Wi-Fi y mesa para trabajar',d:'Wi-Fi gratuito y un sitio tranquilo para el portátil, si hace falta'},
  {t:'En la habitación',d:'Baño privado, TV, ventilador de techo (aire acondicionado en la cuádruple), secador'},
  {t:'Jardín, patio, cuna y equipaje',d:'Césped al aire libre, cuna gratuita bajo petición y consigna gratuita de maletas'}];
const C={
  'doppia-singoli':{nome:'Habitación doble con camas individuales',letti:'2 camas individuales',descrizione:"Para quienes viajan juntos y prefieren camas separadas. Tiene escritorio."},
  'matrimoniale':{nome:'Habitación de matrimonio',letti:'1 cama de matrimonio',descrizione:"La cama está junto a una pared de piedra clara; también hay un escritorio."},
  'matrimoniale-ampia':{nome:'Amplia habitación de matrimonio',letti:'1 cama de matrimonio',descrizione:`La de matrimonio más grande, con armario y escritorio. Si nos lo pides, añadimos una cama (${TX.letto} por noche).`},
  'tripla-terrazzo':{nome:'Habitación triple con terraza',letti:'1 cama de matrimonio y 1 individual',descrizione:"Terraza privada con banco y mesita entre las plantas. Precio para 3 personas."},
  'tripla-giardino':{nome:'Habitación triple con vista al jardín',letti:'1 cama de matrimonio y 1 individual',descrizione:"La puerta acristalada se abre al jardín. Precio para 3 personas."},
  'quadrupla':{nome:'Habitación cuádruple con vista al jardín',letti:'1 cama de matrimonio y 1 litera',descrizione:`La habitación para familias, con vistas al jardín. Es la única con aire acondicionado (${TX.aria} al día, tarifa fija para estancias largas). Precio para 4 personas; otra cama, si la pides, cuesta ${TX.letto} por noche.`}};
P.camere.forEach(c=>Object.assign(c,C[c.id]||{}));
const nomi={'Pulizia':'Limpieza','Precisione':'Veracidad','Check-in':'Llegada','Communication':'Comunicación','Comunicazione':'Comunicación','Posizione':'Ubicación','Qualità/prezzo':'Calidad/precio','Ospitalità':'Hospitalidad','Colazione':'Desayuno',"Spazi all'aperto":'Espacios exteriores'};
P.ospiti.categorie.forEach(c=>c.n=nomi[c.n]||c.n);P.ospiti.temi.forEach(t=>t.n=nomi[t.n]||t.n);
P.ospiti.citazioni=[
  {"testo": "¡Pasamos una estancia maravillosa! La habitación estaba limpia y tenía baño privado, lo cual fue genial. La terraza privada justo afuera era un lugar fantástico para relajarse después de un día explorando. […] las opciones de desayuno también eran muy buenas. ¡Muy recomendable!", "nome": "Joanna", "voto": 5, "quando": "septiembre de 2026", "tradotta": true},
  {"testo": "El propietario fue increíblemente amable y nos hizo sentir muy bienvenidos desde el momento en que llegamos. El delicioso aceite de oliva y las uvas frescas del huerto fueron un regalo maravilloso. Las bicicletas estaban a disposición de los huéspedes y recorrer la zona en bicicleta era como estar en una película italiana. El propietario también nos recomendó restaurantes fantásticos en Trani, lo que hizo nuestra estancia aún más agradable.", "nome": "Aleksandra", "voto": 5, "quando": "julio de 2026", "tradotta": true},
  {"testo": "¡Mi pequeña familia y yo pasamos las mejores vacaciones de 10 días en Trani! […] Max y su mujer son increíblemente amables y atentos. En cuanto pides algo, se resuelve. Dan muy buenos consejos sobre adónde ir y qué ver y hacer en la zona. También está muy bien que tengan bicicletas que puedes tomar prestadas para moverte por la zona. Todo está limpio, ordenado y perfectamente cuidado.", "nome": "Rasmus", "voto": 5, "quando": "junio de 2026", "tradotta": true},
  {"testo": "Lugar fantástico, habitación fantástica y una acogida muy bonita por parte de Nicol y Max. Nos recogieron en la estación de tren, disfrutamos de los vinos caseros y recibimos buenos consejos para visitar los alrededores. ¡¡Recomendado para todos!!", "nome": "Pleun", "voto": 5, "quando": "septiembre de 2025", "tradotta": true},
  {"testo": "Fuimos con un grupo numeroso de amigos y todo estuvo a la altura de las expectativas. Massimo y su mujer estuvieron siempre disponibles para cualquier necesidad, siempre amables y atentos. El lugar es un verdadero oasis de paz, perfecto para desconectar y relajarse. ¡Volveremos seguro, nos sentimos como en casa!", "nome": "Lucia", "voto": 5, "quando": "septiembre de 2025", "tradotta": true},
  {"testo": "Un alojamiento muy bonito con un ambiente mediterráneo. Tiene todo lo necesario para pasar buenos momentos. Lo mejor: el vino y el aceite de oliva de producción propia, uvas directamente de la parra y un pequeño huerto con fruta y verdura. Ideal para mi familia con 3 niños. […] Y Massimo es realmente un súper anfitrión...", "nome": "Michael", "voto": 5, "quando": "septiembre de 2025", "tradotta": true},
  {"testo": "Max fue un anfitrión fantástico y el alojamiento, una joya. Viví en Trani varios años y nunca supe que existía esta parte de la ciudad. ¡Parece el campo, pero en realidad estás en la ciudad! Sin duda vale la pena y volvería. ¡Muy recomendable!", "nome": "Mark Anthony", "voto": 5, "quando": "agosto de 2025", "tradotta": true},
  {"testo": "El B&B es precioso y cuidado, con aparcamiento, […] barbacoa, futbolín y bicicletas a disposición, todo incluido en el precio. […] El desayuno es excelente y abundante, sobre todo dulce al estilo italiano, aunque nunca falta la focaccia de Apulia para los amantes de lo salado. Los productos del huerto también están siempre a disposición. ¡Excelentes el aceite, el vino, la fruta y las verduras de producción propia! […] ¡Estuvimos muy a gusto!", "nome": "Alessandra", "voto": 5, "quando": "agosto de 2023", "tradotta": true},
  {"testo": "La experiencia fue absolutamente positiva. Massimiliano (hijo del anfitrión) nos recibió con entusiasmo y, junto con Nicole, fueron muy atentos, cercanos y nunca invasivos durante toda la estancia. El alojamiento te permite sentirte libre como en casa y, al mismo tiempo, mimado como en un hotel: justo lo que buscábamos. […] la fruta a disposición y el desayuno con la cafetera siempre encendida son algunas de las cosas que recordaremos como lo mejor.", "nome": "Serena", "voto": 5, "quando": "julio de 2023", "tradotta": true},
  {"testo": "La finca está rodeada de verde, justo a las afueras de Trani, a la que se llega incluso a pie en 20 minutos. Nuestra habitación era amplia y muy limpia. […] Buen desayuno con cruasanes frescos y focaccia de Apulia. La verdadera joya es la amabilidad y disponibilidad de los propietarios, que ofrecen a los huéspedes las verduras del huerto, la fruta y el vino que producen. ¡Lo recomendamos y esperamos volver algún día!", "nome": "Gabriele", "voto": 5, "quando": "agosto de 2018", "tradotta": true}];
})();
