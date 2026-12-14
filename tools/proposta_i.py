#!/usr/bin/env python3
"""Genera proposta-i/index.html, proposta-i/en/index.html, proposta-i/es/index.html
da un unico modello. Uso: python3 tools/proposta_i.py  (dalla cartella del progetto).
I testi stanno nel dizionario L; i segnaposto nel modello sono «chiave».
"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://www.ilpoderetrani.com/proposta-i/"
AIRBNB = "https://www.airbnb.it/rooms/7263808/reviews"

ICON_WA = '<svg class="i-wa" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.8A13 13 0 0 0 16 29c7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.6c-2 0-3.9-.5-5.5-1.5l-.4-.2-4 1.1 1.1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.6 5.8 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z" fill="currentColor"/></svg>'

IC = {
 'park': '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.5 16.5v-9h3.3a2.7 2.7 0 0 1 0 5.4H9.5"/>',
 'wifi': '<path d="M3 9.5a13 13 0 0 1 18 0"/><path d="M6.2 12.8a8.5 8.5 0 0 1 11.6 0"/><path d="M9.4 16a4 4 0 0 1 5.2 0"/><circle cx="12" cy="19" r=".9" fill="currentColor"/>',
 'bike': '<circle cx="6" cy="16.5" r="3.5"/><circle cx="18" cy="16.5" r="3.5"/><path d="M6 16.5 9.5 9h6l2.5 7.5M9.5 9 12 16.5h-6M14 6h2.5l-1 3"/>',
 'bed': '<path d="M3 18.5v-11M3 14.5h18v4M21 14.5v-3a2.5 2.5 0 0 0-2.5-2.5H11v5.5"/><circle cx="7" cy="11" r="1.8"/>',
 'sun': '<circle cx="12" cy="12" r="3.8"/><path d="M12 2.8v2.2M12 19v2.2M2.8 12H5M19 12h2.2M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M5.5 18.5l1.6-1.6M16.9 7.1l1.6-1.6"/>',
 'bag': '<rect x="4" y="7.5" width="16" height="12" rx="2"/><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M9 11v5M15 11v5"/>',
}

def svg(k):
    return f'<svg viewBox="0 0 24 24" aria-hidden="true">{IC[k]}</svg>'

GAL = ['hp02', 'hp05', 'hp04', 'hp10', 'hp13']

L = {
'it': dict(
 dir='proposta-i/', base='../', url=SITE, html_lang='it', locale='it-IT', dec=',',
 title="Il Podere · B&B a Trani con piscina, in campagna | Puglia",
 desc="Il Podere: B&B in una tenuta di campagna a 3 minuti dal centro di Trani, con piscina, giardino e colazione. Da €100 a notte per camera, tutto l'anno. Chiedi su WhatsApp.",
 ld_desc="B&B in una tenuta di campagna accanto a una villa storica, a 3 minuti dal centro di Trani. Camere con bagno privato, piscina, colazione, parcheggio gratuito.",
 langs='<a class="lang" href="en/" hreflang="en" lang="en">English</a><a class="lang" href="es/" hreflang="es" lang="es">Español</a>',
 top_l="Via Lama delle Campane 8 · Trani (BT)",
 logo_sr="Il Podere, torna all'inizio", nav_lbl="Principale",
 nav_rooms="Camere e prezzi", nav_serv="Servizi", nav_rev="Recensioni", nav_foto="Foto", nav_trani="Trani",
 ask="Chiedi su WhatsApp", call="Chiama",
 h1='In campagna,<br>a tre minuti<br>da <em>Trani.</em>',
 lead="Camere con bagno privato in una tenuta di famiglia accanto a una villa storica, con piscina, orto e frutteto.",
 lead2="Ti accogliamo noi, di persona: è la cosa che 104 ospiti su 121 citano nelle recensioni.",
 price_line='<b>Da €<span data-minprice>100</span> a notte per camera</b>, stesso prezzo tutto l\'anno',
 see_rooms="Vedi le camere",
 seal_b="su 5 · Airbnb", seal_sub="121 recensioni", f_cot="Di cui in culla (0–2 anni)",
 hero_alt="La facciata rosa della villa storica tra gli oleandri fioriti",
 hero_cap="La villa storica della tenuta",
 stamp="3 min<br>dal centro<br>di Trani",
 ask_h="Chiedi disponibilità per le tue date",
 ask_p="Ti rispondiamo su WhatsApp, di solito in giornata. Prenotando direttamente con noi non paghi i costi di servizio delle piattaforme e non serve pagare online.",
 f_a="Arrivo", f_p="Partenza", f_ad="Adulti", f_bi="Bambini", f_room="Camera",
 room_any="Nessuna preferenza", f_age="Età dei bambini", f_age_ph="es. 3 e 7 anni",
 hint_big="Le camere ospitano fino a 4 persone: per gruppi più numerosi ti proponiamo più camere.",
 rooms_h="Tre camere, bagno privato, prezzo fisso.",
 rooms_p="Il prezzo è per camera, non a persona, ed è lo stesso tutto l'anno, anche ad agosto. Si aggiunge solo la tassa di soggiorno. Scegli le date: vedi il totale e ti confermiamo la disponibilità su WhatsApp.",
 per_room="a notte, per camera",
 rooms=[
  ('doppia', 'Camera Doppia', 'Doppia', 'hp14', 'Camera Doppia: letto matrimoniale e porta-finestra sul giardino', '2 ospiti · 1 letto matrimoniale', 'Pietra a vista, soffitto in legno e porta-finestra sul giardino. Bagno privato in camera.', 100),
  ('tripla', 'Camera Tripla', 'Tripla', 'hp09', 'Camera Tripla: letto matrimoniale e letto singolo, parete in pietra', '3 ospiti · 1 matrimoniale + 1 singolo', 'Ampia, con ventilatore a pale, TV e accesso diretto al patio.', 115),
  ('quadrupla', 'Camera Quadrupla', 'Quadrupla', 'hp08', 'Camera Quadrupla: più letti e una scrivania', '4 ospiti · 1 matrimoniale + 2 singoli', 'Pensata per famiglie e piccoli gruppi, con spazio e bagno in camera.', 130),
 ],
 serv_h="Piscina, giardino, colazione.",
 feat=[('hp01', 'La piscina illuminata di sera davanti alla villa', 'Piscina', 'Condivisa, con lettini e ombrelloni, tra il verde del giardino.'),
       (None, '<span class="big">39</span>recensioni su Airbnb citano la colazione tra i punti forti', 'Colazione a buffet', 'Cornetti, focaccia pugliese, frutta, cereali e caffè, con prodotti locali e, di stagione, la frutta del podere.'),
       ('hp15', 'Il forno a legna acceso con la griglia', 'Giardino, orto e forno a legna', "Barbecue, amaca e i prodotti dell'orto e del frutteto.")],
 scroll_hint="Scorri per vedere tutto →",
 prat_lbl="Servizi pratici",
 prat=[('park', 'Parcheggio gratuito', 'Dentro la struttura'), ('wifi', 'Wi-Fi gratuito', 'E una postazione di lavoro'), ('bike', 'Biciclette', 'A disposizione degli ospiti'),
       ('bed', 'In camera', 'Bagno privato, TV, ventilatore a soffitto, asciugacapelli'), ('sun', 'Patio e cortile', "Spazi all'aperto per stare insieme"), ('bag', 'Culla e bagagli', 'Culla per i più piccoli, deposito bagagli')],
 host_h="Un'ospitalità di famiglia.",
 host_p="Il Podere è una tenuta agricola di famiglia accanto a una villa storica, tra ulivi, vigneti, frutteti e viali di oleandri. Ti accogliamo di persona e ti diamo volentieri i nostri consigli su dove mangiare e cosa vedere a Trani e dintorni.",
 host_big="ospiti su 121 citano l'ospitalità nelle recensioni",
 host_q="Il proprietario è stato incredibilmente cordiale e ci ha fatto sentire accolti con grande calore dal momento in cui siamo arrivati.",
 host_who="Aleksandra · Airbnb, luglio 2026 · tradotta da Airbnb",
 host_alt="Il porticato della tenuta con una poltrona a dondolo",
 rev_h="Cosa dicono gli ospiti.",
 rev_score_sub="su 5 · 121 recensioni su Airbnb",
 rev_top="Cosa citano di più",
 temi=[('Ospitalità', 104), ('Piscina', 54), ('Colazione', 39), ("Spazi all'aperto", 38), ('Posizione', 36)],
 rev_cat="Voti per categoria: Pulizia 4,9 · Precisione 4,9 · Check-in 5,0 · Comunicazione 5,0 · Posizione 4,5 · Qualità/prezzo 4,9.",
 rev_booking="Su Booking.com: 9,0 su 10, con 4 recensioni. Voti aggiornati a dicembre 2026.",
 quotes=[("Una villa affascinante con una piscina mozzafiato e vigneti tutt'intorno. Abbiamo anche potuto gustare prodotti freschi del giardino, tra cui melanzane, uva, vino e cachi.", 'Chiara', 'Airbnb · ottobre 2025 · tradotta da Airbnb'),
         ("L'alloggio ti consente di sentirsi liberi come a casa e allo stesso tempo coccolati come in hotel, quello che cercavamo.", 'Serena', 'Airbnb · luglio 2023')],
 rev_all="Leggi tutte le recensioni su Airbnb",
 gal_h="Altri angoli del Podere.",
 gal_alt={'hp02': 'Il prato del giardino con il porticato e le siepi', 'hp05': "Il viale d'ingresso tra due file di oleandri", 'hp04': 'Il portico in pietra con panca e gerani',
          'hp06': 'Camera con soffitto in legno e ventilatore a pale', 'hp10': 'Sedie in ferro battuto nel cortile fiorito', 'hp11': 'Angolo del giardino tra i fiori viola',
          'hp12': 'Piante grasse in vaso nel giardino', 'hp13': 'Ospiti che giocano a calcio balilla in giardino'},
 open_photo="Apri la foto", lb_lbl="Foto", lb_prev="Foto precedente", lb_next="Foto successiva", lb_close="Chiudi",
 trani_h="Trani, a 3 minuti.",
 trani_p="Dalla Cattedrale sul mare alle barche ormeggiate al porto. Tempi indicativi in auto dal Podere.",
 near_h="Vicino", trips_h="Gite e collegamenti",
 near=[('Centro storico e Cattedrale', '3 min in auto · 8–10 in bici'), ('Porto e spiaggia', 'circa 20 min a piedi')],
 trips=[('Bari e aeroporto', 'circa 40 min'), ('Castel del Monte', 'circa 45 min'), ('Polignano a Mare', 'circa 1 ora'), ('Alberobello', 'circa 1 ora e 15'), ('Matera', 'circa 1 ora e 20')],
 trips_note="Chiedici pure dove mangiare e cosa vedere: ti diamo volentieri i nostri consigli.",
 addr_h="Indirizzo", route="Come arrivare →", map_btn="Mostra la mappa", map_note="La mappa è di Google: si carica solo se la apri.", map_title="Mappa: Il Podere, Trani", map_hl='it',
 faq_h="Domande frequenti",
 faq=[("C'è l'aria condizionata?", "Le camere hanno il ventilatore a soffitto. Se l'aria condizionata è importante per te, chiedicelo su WhatsApp prima di prenotare."),
      ("Si possono portare animali?", "Scrivici prima di prenotare: ti diciamo se è possibile per il periodo che ti interessa."),
      ("A che ora si arriva e si riparte?", "Check-in e check-out si concordano con noi su WhatsApp o via email, in base al tuo viaggio."),
      ("Si può venire con bambini?", "Sì: su richiesta c'è la culla, ci sono spazi all'aperto per giocare e camere fino a 4 posti letto. Nel modulo indica l'età dei bambini."),
      ("C'è la tassa di soggiorno?", "Sì: € 1,50 a notte per ospite oltre i 16 anni, da pagare in struttura."),
      ("Perché prenotare direttamente?", "Parli subito con noi, non paghi online e non paghi i costi di servizio delle piattaforme. Il prezzo della camera è lo stesso tutto l'anno.")],
 ct_h="Scrivici le tue date.",
 ct_p="Ti rispondiamo su WhatsApp, di solito in giornata. Se preferisci, chiamaci o scrivici un'email.",
 ct_phone="WhatsApp / telefono", ct_mail="Email",
 foot_p="Bed &amp; Breakfast in campagna a Trani (BT), Puglia. Camere con bagno privato, piscina e colazione.",
 foot_h="Esplora", foot_hosts="Chi vi accoglie", foot_faq="Domande frequenti", foot_ct="Contatti",
 foot_langs='<li><a href="en/" hreflang="en" lang="en">English version</a></li><li><a href="es/" hreflang="es" lang="es">Versión en español</a></li>',
 legal="Tassa di soggiorno: € 1,50 a notte per ospite oltre i 16 anni, da pagare in struttura<br>La richiesta apre WhatsApp: non avviene alcuna prenotazione automatica. Nessun cookie: i caratteri sono su questo sito e la mappa di Google si carica solo se la apri.",
 back="← Tutte le proposte", back_href="../proposte/",
 logo_alt="Disegno della facciata della villa",
 js=dict(
  menuOpen="Apri il menu", menuClose="Chiudi il menu",
  adulti=["adulto", "adulti"], bambini=["bambino", "bambini"], e="e",
  msg="Buongiorno, vorrei sapere se c'è disponibilità al Podere dal {da} al {a} per {osp}{room}{ages}. Grazie.",
  msgRoom=", nella {room} ({n} notti, €{tot} come indicato sul sito, più tassa di soggiorno)", msgAges=" (età dei bambini: {ages})", pick="Scegli le date", errPast="La data di arrivo è già passata.", nights=["notte","notti"], total="{n} {nn}, {range}: €{tot} + €{tax} di tassa di soggiorno",
  cap="La {room} ospita fino a {cap} persone: per {n} ti consigliamo la {best}.", room_x="Togli la camera", room_lbl="Camera:", skip="Vai alla richiesta", contact="Contatta Il Podere", msgCot=", di cui {c} in culla",
  switched="Per {n} ospiti abbiamo scelto la {room}.", upTo="Fino a {cap} ospiti", forN="Per {n} ospiti: {room} · €{tot}",
  sumRoom="{room} · {n} {nn} · €{tot} + €{tax} di tassa di soggiorno", sumAny="{n} {nn} · da €{tot} + €{tax} di tassa di soggiorno",
  errA="Scegli la data di arrivo.", errP="Scegli una partenza almeno un giorno dopo l'arrivo.",
  pickFor="Scegli le date per la {room}, poi premi «Chiedi su WhatsApp».",
  roomBtn="Chiedi la {room} · €{tot}",
  sentH="Abbiamo aperto WhatsApp con questo messaggio:", sentNo="Non si è aperto?", copy="Copia il messaggio", copied="Messaggio copiato",
  mail="Scrivi un'email", mailSubj="Richiesta di disponibilità",
 ),
),
'en': dict(
 dir='proposta-i/en/', base='../../', url=SITE + 'en/', html_lang='en', locale='en-GB', dec='.',
 title="Il Podere · B&B in Trani with pool, in the countryside | Puglia, Italy",
 desc="Il Podere: B&B on a country estate 3 minutes from Trani's centre, with pool, garden and breakfast. From €100 per room per night, all year round. Ask on WhatsApp.",
 ld_desc="B&B on a country estate next to a historic villa, 3 minutes from the centre of Trani. Rooms with private bathroom, pool, breakfast, free parking.",
 langs='<a class="lang" href="../" hreflang="it" lang="it">Italiano</a><a class="lang" href="../es/" hreflang="es" lang="es">Español</a>',
 top_l="Via Lama delle Campane 8 · Trani (BT), Italy",
 logo_sr="Il Podere, back to top", nav_lbl="Main",
 nav_rooms="Rooms and prices", nav_serv="Amenities", nav_rev="Reviews", nav_foto="Photos", nav_trani="Trani",
 ask="Ask on WhatsApp", call="Call",
 h1='In the countryside,<br>three minutes<br>from <em>Trani.</em>',
 lead="Rooms with private bathroom on a family estate next to a historic villa, with pool, vegetable garden and orchard.",
 lead2="We welcome you ourselves, in person: it's what 104 of 121 guests mention in their reviews.",
 price_line="<b>From €<span data-minprice>100</span> per room per night</b>, same price all year round",
 see_rooms="See the rooms",
 seal_b="out of 5 · Airbnb", seal_sub="121 reviews", f_cot="Of whom in a cot (0–2)",
 hero_alt="The pink façade of the historic villa among flowering oleanders",
 hero_cap="The estate's historic villa",
 stamp="3 min<br>from Trani's<br>centre",
 ask_h="Check availability for your dates",
 ask_p="We reply on WhatsApp, usually the same day. Booking directly with us, you pay no platform service fees and no online payment is needed.",
 f_a="Arrival", f_p="Departure", f_ad="Adults", f_bi="Children", f_room="Room",
 room_any="No preference", f_age="Children's ages", f_age_ph="e.g. 3 and 7",
 hint_big="Rooms sleep up to 4 people: for larger groups we'll suggest more than one room.",
 rooms_h="Three rooms, private bathroom, fixed price.",
 rooms_p="The price is per room, not per person, and it's the same all year round, August included. Only the tourist tax is added. Choose your dates: you'll see the total and we'll confirm availability on WhatsApp.",
 per_room="per night, per room",
 rooms=[
  ('doppia', 'Double Room', 'Double', 'hp14', 'Double Room: double bed and French window onto the garden', '2 guests · 1 double bed', 'Exposed stone, wooden ceiling and a French window onto the garden. Private bathroom in the room.', 100),
  ('tripla', 'Triple Room', 'Triple', 'hp09', 'Triple Room: double bed and single bed, stone wall', '3 guests · 1 double + 1 single', 'Spacious, with ceiling fan, TV and direct access to the patio.', 115),
  ('quadrupla', 'Quadruple Room', 'Quadruple', 'hp08', 'Quadruple Room: several beds and a desk', '4 guests · 1 double + 2 singles', 'Designed for families and small groups, with space and a private bathroom.', 130),
 ],
 serv_h="Pool, garden, breakfast.",
 feat=[('hp01', 'The pool lit up in the evening in front of the villa', 'Swimming pool', 'Shared, with sun loungers and umbrellas, surrounded by the garden.'),
       (None, '<span class="big">39</span>Airbnb reviews mention breakfast as a highlight', 'Buffet breakfast', 'Croissants, Apulian focaccia, fruit, cereals and coffee, with local produce and, in season, fruit from the estate.'),
       ('hp15', 'The wood-fired oven lit, with the grill', 'Garden, vegetable plot and wood-fired oven', 'Barbecue, hammock and produce from the vegetable garden and orchard.')],
 scroll_hint="Swipe to see more →",
 prat_lbl="Practical amenities",
 prat=[('park', 'Free parking', 'On the property'), ('wifi', 'Free Wi-Fi', 'And a workspace'), ('bike', 'Bicycles', 'Available to guests'),
       ('bed', 'In your room', 'Private bathroom, TV, ceiling fan, hairdryer'), ('sun', 'Patio and courtyard', 'Outdoor spaces to spend time together'), ('bag', 'Cot and luggage', 'Cot for little ones, luggage storage')],
 host_h="Family hospitality.",
 host_p="Il Podere is a family-run farm estate next to a historic villa, among olive trees, vineyards, orchards and oleander-lined paths. We welcome you in person and are happy to share our tips on where to eat and what to see in Trani and the surrounding area.",
 host_big="of 121 guests mention the hospitality in their reviews",
 host_q="The host was incredibly friendly and made us feel welcomed so warmly from the moment we arrived.",
 host_who="Aleksandra · Airbnb, July 2026",
 host_alt="The estate's portico with a rocking chair",
 rev_h="What our guests say.",
 rev_score_sub="out of 5 · 121 reviews on Airbnb",
 rev_top="What they mention most",
 temi=[('Hospitality', 104), ('Pool', 54), ('Breakfast', 39), ('Outdoor spaces', 38), ('Location', 36)],
 rev_cat="Category ratings: Cleanliness 4.9 · Accuracy 4.9 · Check-in 5.0 · Communication 5.0 · Location 4.5 · Value 4.9.",
 rev_booking="On Booking.com: 9.0 out of 10, from 4 reviews. Ratings updated December 2026.",
 quotes=[("A charming villa with a breathtaking pool and vineyards all around. We even got to enjoy fresh produce from the garden, including aubergines, grapes, wine and persimmons.", 'Chiara', 'Airbnb · October 2025'),
         ("The place lets you feel as free as at home and, at the same time, pampered as in a hotel: just what we were looking for.", 'Serena', 'Airbnb · July 2023 · translated from Italian')],
 rev_all="Read all reviews on Airbnb",
 gal_h="More corners of Il Podere.",
 gal_alt={'hp02': 'The garden lawn with the portico and hedges', 'hp05': 'The entrance drive between two rows of oleanders', 'hp04': 'The stone portico with a bench and geraniums',
          'hp06': 'Room with wooden ceiling and ceiling fan', 'hp10': 'Wrought-iron chairs in the flowering courtyard', 'hp11': 'A corner of the garden among purple flowers',
          'hp12': 'Potted succulents in the garden', 'hp13': 'Guests playing table football in the garden'},
 open_photo="Open photo", lb_lbl="Photo", lb_prev="Previous photo", lb_next="Next photo", lb_close="Close",
 trani_h="Trani, 3 minutes away.",
 trani_p="From the cathedral by the sea to the boats moored in the harbour. Approximate driving times from Il Podere.",
 near_h="Nearby", trips_h="Trips and connections",
 near=[('Old town and Cathedral', '3 min by car · 8–10 by bike'), ('Harbour and beach', 'about 20 min on foot')],
 trips=[('Bari and airport', 'about 40 min'), ('Castel del Monte', 'about 45 min'), ('Polignano a Mare', 'about 1 hour'), ('Alberobello', 'about 1 h 15'), ('Matera', 'about 1 h 20')],
 trips_note="Ask us where to eat and what to see: we're happy to share our tips.",
 addr_h="Address", route="Get directions →", map_btn="Show the map", map_note="The map is by Google: it only loads if you open it.", map_title="Map: Il Podere, Trani", map_hl='en',
 faq_h="Frequently asked questions",
 faq=[("Is there air conditioning?", "The rooms have ceiling fans. If air conditioning matters to you, ask us on WhatsApp before booking."),
      ("Can I bring pets?", "Write to us before booking: we'll tell you whether it's possible for your dates."),
      ("What time is check-in and check-out?", "We arrange check-in and check-out with you on WhatsApp or by email, to suit your trip."),
      ("Can we come with children?", "Yes: a cot is available on request, there are outdoor spaces to play and rooms sleeping up to 4. Add the children's ages in the form."),
      ("Is there a tourist tax?", "Yes: € 1.50 per night per guest over 16, paid on site."),
      ("Why book directly?", "You talk to us straight away, there's no online payment and no platform service fees. The room price is the same all year round.")],
 ct_h="Send us your dates.",
 ct_p="We reply on WhatsApp, usually the same day. If you prefer, call us or send an email.",
 ct_phone="WhatsApp / phone", ct_mail="Email",
 foot_p="Countryside Bed &amp; Breakfast in Trani (BT), Puglia. Rooms with private bathroom, pool and breakfast.",
 foot_h="Explore", foot_hosts="Your hosts", foot_faq="FAQ", foot_ct="Contact",
 foot_langs='<li><a href="../" hreflang="it" lang="it">Versione italiana</a></li><li><a href="../es/" hreflang="es" lang="es">Versión en español</a></li>',
 legal="Tourist tax: € 1.50 per night per guest over 16, paid on site<br>Your request opens WhatsApp: nothing is booked automatically. No cookies: fonts are served from this site and the Google map only loads if you open it.",
 back="← All proposals", back_href="../../proposte/",
 logo_alt="Drawing of the villa's façade",
 js=dict(
  menuOpen="Open the menu", menuClose="Close the menu",
  adulti=["adult", "adults"], bambini=["child", "children"], e="and",
  msg="Hello, is there availability at Il Podere from {da} to {a} for {osp}{room}{ages}? Thank you.",
  msgRoom=", in the {room} ({n} nights, €{tot} as shown on the website, plus tourist tax)", msgAges=" (children's ages: {ages})", pick="Choose your dates", errPast="The arrival date has already passed.", nights=["night","nights"], total="{n} {nn}, {range}: €{tot} + €{tax} tourist tax",
  cap="The {room} sleeps up to {cap}: for {n} we suggest the {best}.", room_x="Remove the room", room_lbl="Room:", skip="Skip to the request form", contact="Contact Il Podere", msgCot=", {c} of them in a cot",
  switched="For {n} guests we picked the {room}.", upTo="Up to {cap} guests", forN="For {n} guests: {room} · €{tot}",
  sumRoom="{room} · {n} {nn} · €{tot} + €{tax} tourist tax", sumAny="{n} {nn} · from €{tot} + €{tax} tourist tax",
  errA="Choose your arrival date.", errP="Choose a departure at least one day after arrival.",
  pickFor="Choose your dates for the {room}, then press “Ask on WhatsApp”.",
  roomBtn="Ask for the {room} · €{tot}",
  sentH="We opened WhatsApp with this message:", sentNo="Didn't it open?", copy="Copy the message", copied="Message copied",
  mail="Send an email", mailSubj="Availability request",
 ),
),
'es': dict(
 dir='proposta-i/es/', base='../../', url=SITE + 'es/', html_lang='es', locale='es-ES', dec=',',
 title="Il Podere · B&B en Trani con piscina, en el campo | Puglia, Italia",
 desc="Il Podere: B&B en una finca de campo a 3 minutos del centro de Trani, con piscina, jardín y desayuno. Desde 100 € por habitación y noche, todo el año. Pregunta por WhatsApp.",
 ld_desc="B&B en una finca de campo junto a una villa histórica, a 3 minutos del centro de Trani. Habitaciones con baño privado, piscina, desayuno, aparcamiento gratuito.",
 langs='<a class="lang" href="../" hreflang="it" lang="it">Italiano</a><a class="lang" href="../en/" hreflang="en" lang="en">English</a>',
 top_l="Via Lama delle Campane 8 · Trani (BT), Italia",
 logo_sr="Il Podere, volver al inicio", nav_lbl="Principal",
 nav_rooms="Habitaciones y precios", nav_serv="Servicios", nav_rev="Reseñas", nav_foto="Fotos", nav_trani="Trani",
 ask="Preguntar por WhatsApp", call="Llamar",
 h1='En el campo,<br>a tres minutos<br>de <em>Trani.</em>',
 lead="Habitaciones con baño privado en una finca familiar junto a una villa histórica, con piscina, huerto y frutales.",
 lead2="Te recibimos nosotros, en persona: es lo que destacan 104 de 121 huéspedes en sus reseñas.",
 price_line="<b>Desde <span data-minprice>100</span> € por habitación y noche</b>, mismo precio todo el año",
 see_rooms="Ver las habitaciones",
 seal_b="sobre 5 · Airbnb", seal_sub="121 reseñas", f_cot="De ellos en cuna (0–2 años)",
 hero_alt="La fachada rosa de la villa histórica entre adelfas en flor",
 hero_cap="La villa histórica de la finca",
 stamp="A 3 min<br>del centro<br>de Trani",
 ask_h="Consulta la disponibilidad para tus fechas",
 ask_p="Te respondemos por WhatsApp, normalmente el mismo día. Reservando directamente con nosotros no pagas comisiones de las plataformas ni hace falta pagar online.",
 f_a="Llegada", f_p="Salida", f_ad="Adultos", f_bi="Niños", f_room="Habitación",
 room_any="Sin preferencia", f_age="Edad de los niños", f_age_ph="p. ej. 3 y 7 años",
 hint_big="Las habitaciones son para hasta 4 personas: para grupos más grandes te proponemos varias habitaciones.",
 rooms_h="Tres habitaciones, baño privado, precio fijo.",
 rooms_p="El precio es por habitación, no por persona, y es el mismo todo el año, también en agosto. Solo se añade la tasa turística. Elige las fechas: verás el total y te confirmamos la disponibilidad por WhatsApp.",
 per_room="por noche, por habitación",
 rooms=[
  ('doppia', 'Habitación Doble', 'Doble', 'hp14', 'Habitación Doble: cama de matrimonio y ventanal al jardín', '2 huéspedes · 1 cama de matrimonio', 'Piedra vista, techo de madera y ventanal al jardín. Baño privado en la habitación.', 100),
  ('tripla', 'Habitación Triple', 'Triple', 'hp09', 'Habitación Triple: cama de matrimonio y cama individual, pared de piedra', '3 huéspedes · 1 de matrimonio + 1 individual', 'Amplia, con ventilador de techo, TV y acceso directo al patio.', 115),
  ('quadrupla', 'Habitación Cuádruple', 'Cuádruple', 'hp08', 'Habitación Cuádruple: varias camas y un escritorio', '4 huéspedes · 1 de matrimonio + 2 individuales', 'Pensada para familias y grupos pequeños, con espacio y baño en la habitación.', 130),
 ],
 serv_h="Piscina, jardín, desayuno.",
 feat=[('hp01', 'La piscina iluminada de noche delante de la villa', 'Piscina', 'Compartida, con tumbonas y sombrillas, rodeada por el jardín.'),
       (None, '<span class="big">39</span>reseñas de Airbnb destacan el desayuno', 'Desayuno bufé', 'Cruasanes, focaccia de Apulia, fruta, cereales y café, con productos locales y, en temporada, fruta de la finca.'),
       ('hp15', 'El horno de leña encendido, con la parrilla', 'Jardín, huerto y horno de leña', 'Barbacoa, hamaca y los productos del huerto y de los frutales.')],
 scroll_hint="Desliza para ver más →",
 prat_lbl="Servicios prácticos",
 prat=[('park', 'Aparcamiento gratuito', 'Dentro de la finca'), ('wifi', 'Wi-Fi gratuito', 'Y un espacio de trabajo'), ('bike', 'Bicicletas', 'A disposición de los huéspedes'),
       ('bed', 'En la habitación', 'Baño privado, TV, ventilador de techo, secador'), ('sun', 'Patio y terraza', 'Espacios al aire libre para estar juntos'), ('bag', 'Cuna y equipaje', 'Cuna para los más pequeños, consigna de equipaje')],
 host_h="Hospitalidad familiar.",
 host_p="Il Podere es una finca agrícola familiar junto a una villa histórica, entre olivos, viñedos, frutales y caminos de adelfas. Te recibimos en persona y te damos con gusto nuestros consejos sobre dónde comer y qué ver en Trani y alrededores.",
 host_big="de 121 huéspedes destacan la hospitalidad en sus reseñas",
 host_q="El anfitrión fue increíblemente amable y nos hizo sentir acogidos con mucho cariño desde el momento en que llegamos.",
 host_who="Aleksandra · Airbnb, julio de 2026 · traducida",
 host_alt="El pórtico de la finca con una mecedora",
 rev_h="Lo que dicen los huéspedes.",
 rev_score_sub="sobre 5 · 121 reseñas en Airbnb",
 rev_top="Lo que más destacan",
 temi=[('Hospitalidad', 104), ('Piscina', 54), ('Desayuno', 39), ('Espacios al aire libre', 38), ('Ubicación', 36)],
 rev_cat="Notas por categoría: Limpieza 4,9 · Veracidad 4,9 · Llegada 5,0 · Comunicación 5,0 · Ubicación 4,5 · Calidad-precio 4,9.",
 rev_booking="En Booking.com: 9,0 sobre 10, con 4 reseñas. Notas actualizadas en diciembre de 2026.",
 quotes=[("Una villa encantadora con una piscina impresionante y viñedos alrededor. Incluso pudimos disfrutar de productos frescos del jardín, como berenjenas, uvas, vino y caquis.", 'Chiara', 'Airbnb · octubre de 2025 · traducida'),
         ("El alojamiento te permite sentirte libre como en casa y, al mismo tiempo, mimado como en un hotel: justo lo que buscábamos.", 'Serena', 'Airbnb · julio de 2023 · traducida')],
 rev_all="Leer todas las reseñas en Airbnb",
 gal_h="Otros rincones de Il Podere.",
 gal_alt={'hp02': 'El césped del jardín con el pórtico y los setos', 'hp05': 'El camino de entrada entre dos hileras de adelfas', 'hp04': 'El pórtico de piedra con banco y geranios',
          'hp06': 'Habitación con techo de madera y ventilador', 'hp10': 'Sillas de hierro forjado en el patio florido', 'hp11': 'Un rincón del jardín entre flores moradas',
          'hp12': 'Plantas suculentas en macetas en el jardín', 'hp13': 'Huéspedes jugando al futbolín en el jardín'},
 open_photo="Abrir la foto", lb_lbl="Foto", lb_prev="Foto anterior", lb_next="Foto siguiente", lb_close="Cerrar",
 trani_h="Trani, a 3 minutos.",
 trani_p="De la catedral junto al mar a las barcas amarradas en el puerto. Tiempos aproximados en coche desde Il Podere.",
 near_h="Cerca", trips_h="Excursiones y conexiones",
 near=[('Casco antiguo y Catedral', '3 min en coche · 8–10 en bici'), ('Puerto y playa', 'unos 20 min a pie')],
 trips=[('Bari y aeropuerto', 'unos 40 min'), ('Castel del Monte', 'unos 45 min'), ('Polignano a Mare', 'alrededor de 1 hora'), ('Alberobello', 'alrededor de 1 h 15'), ('Matera', 'alrededor de 1 h 20')],
 trips_note="Pregúntanos dónde comer y qué ver: te damos con gusto nuestros consejos.",
 addr_h="Dirección", route="Cómo llegar →", map_btn="Mostrar el mapa", map_note="El mapa es de Google: solo se carga si lo abres.", map_title="Mapa: Il Podere, Trani", map_hl='es',
 faq_h="Preguntas frecuentes",
 faq=[("¿Hay aire acondicionado?", "Las habitaciones tienen ventilador de techo. Si el aire acondicionado es importante para ti, pregúntanos por WhatsApp antes de reservar."),
      ("¿Se pueden traer mascotas?", "Escríbenos antes de reservar: te diremos si es posible en las fechas que te interesan."),
      ("¿A qué hora se llega y se sale?", "La llegada y la salida se acuerdan con nosotros por WhatsApp o por email, según tu viaje."),
      ("¿Se puede venir con niños?", "Sí: hay cuna bajo petición, espacios al aire libre para jugar y habitaciones de hasta 4 plazas. Indica la edad de los niños en el formulario."),
      ("¿Hay tasa turística?", "Sí: 1,50 € por noche por huésped mayor de 16 años, a pagar en el alojamiento."),
      ("¿Por qué reservar directamente?", "Hablas con nosotros desde el principio, no pagas online y no pagas comisiones de las plataformas. El precio de la habitación es el mismo todo el año.")],
 ct_h="Escríbenos tus fechas.",
 ct_p="Te respondemos por WhatsApp, normalmente el mismo día. Si lo prefieres, llámanos o escríbenos un email.",
 ct_phone="WhatsApp / teléfono", ct_mail="Email",
 foot_p="Bed &amp; Breakfast en el campo en Trani (BT), Puglia. Habitaciones con baño privado, piscina y desayuno.",
 foot_h="Explora", foot_hosts="Quién os recibe", foot_faq="Preguntas frecuentes", foot_ct="Contacto",
 foot_langs='<li><a href="../" hreflang="it" lang="it">Versione italiana</a></li><li><a href="../en/" hreflang="en" lang="en">English version</a></li>',
 legal="Tasa turística: 1,50 € por noche por huésped mayor de 16 años, a pagar en el alojamiento<br>La solicitud abre WhatsApp: no se hace ninguna reserva automática. Sin cookies: las fuentes están en este sitio y el mapa de Google solo se carga si lo abres.",
 back="← Todas las propuestas", back_href="../../proposte/",
 logo_alt="Dibujo de la fachada de la villa",
 js=dict(
  menuOpen="Abrir el menú", menuClose="Cerrar el menú",
  adulti=["adulto", "adultos"], bambini=["niño", "niños"], e="y",
  msg="Hola, ¿hay disponibilidad en Il Podere del {da} al {a} para {osp}{room}{ages}? Gracias.",
  msgRoom=", en la {room} ({n} noches, {tot} € según la web, más tasa turística)", msgAges=" (edad de los niños: {ages})", pick="Elige las fechas", errPast="La fecha de llegada ya ha pasado.", nights=["noche","noches"], total="{n} {nn}, {range}: {tot} € + {tax} € de tasa turística",
  cap="La {room} es para hasta {cap} personas: para {n} te recomendamos la {best}.", room_x="Quitar la habitación", room_lbl="Habitación:", skip="Ir al formulario", contact="Contactar con Il Podere", msgCot=", {c} en cuna",
  switched="Para {n} huéspedes hemos elegido la {room}.", upTo="Hasta {cap} huéspedes", forN="Para {n} huéspedes: {room} · {tot} €",
  sumRoom="{room} · {n} {nn} · {tot} € + {tax} € de tasa turística", sumAny="{n} {nn} · desde {tot} € + {tax} € de tasa turística",
  errA="Elige la fecha de llegada.", errP="Elige una salida al menos un día después de la llegada.",
  pickFor="Elige las fechas para la {room} y pulsa «Preguntar por WhatsApp».",
  roomBtn="Preguntar por la {room} · {tot} €",
  sentH="Hemos abierto WhatsApp con este mensaje:", sentNo="¿No se ha abierto?", copy="Copiar el mensaje", copied="Mensaje copiado",
  mail="Escribir un email", mailSubj="Consulta de disponibilidad",
 ),
),
}

FONTS = """@font-face{font-family:Newsreader;font-style:normal;font-weight:200 800;font-display:swap;src:url(«base»shared/fonts/newsreader-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Newsreader;font-style:normal;font-weight:200 800;font-display:swap;src:url(«base»shared/fonts/newsreader-latin-ext.woff2) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Newsreader;font-style:italic;font-weight:200 800;font-display:swap;src:url(«base»shared/fonts/newsreader-italic-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:Newsreader;font-style:italic;font-weight:200 800;font-display:swap;src:url(«base»shared/fonts/newsreader-italic-latin-ext.woff2) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:"Source Sans 3";font-style:normal;font-weight:200 900;font-display:swap;src:url(«base»shared/fonts/source-sans-3-latin.woff2) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
@font-face{font-family:"Source Sans 3";font-style:normal;font-weight:200 900;font-display:swap;src:url(«base»shared/fonts/source-sans-3-latin-ext.woff2) format("woff2");unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}"""

CSS = """:root{--cream:#f7f1e6;--paper:#fffdf8;--sand:#ece2d0;--green:#1d3b33;--green-d:#13281f;--terra:#9c4226;--terra-l:#e3a27f;--ink:#2b2721;--mute:#5d564c;--line:#2b27211f;--field:#2b27218f;
--wa:#177a3d;--wa-d:#0f5e31;--serif:Newsreader,Georgia,serif;--sans:'Source Sans 3',system-ui,sans-serif}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{font:400 clamp(1rem,.95rem + .25vw,1.0625rem)/1.6 var(--sans);background:var(--cream);color:var(--ink);font-variant-numeric:lining-nums}
::selection{background:var(--green);color:var(--cream)}
:focus-visible{outline:2px solid var(--terra);outline-offset:3px}
h1,h2,h3{font-family:var(--serif);font-weight:400;font-optical-sizing:auto;text-wrap:balance}
h1{font-size:clamp(2.75rem,1.6rem + 4.6vw,5.25rem);line-height:1.02;letter-spacing:-.015em}
h1 em{font-style:italic;color:var(--terra)}
h2{font-size:clamp(2rem,1.4rem + 2.6vw,3.25rem);line-height:1.1;letter-spacing:-.01em;margin:0 0 1.2rem}
h3{font-size:clamp(1.375rem,1.2rem + .8vw,1.75rem);line-height:1.2;font-weight:500}
p,blockquote,li{text-wrap:pretty}
p{max-width:62ch}
a{color:inherit;text-underline-offset:.2em}
b,strong{font-weight:600}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.wrap{max-width:1160px;margin:auto}
section{padding:6rem 6vw}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.55rem;min-height:48px;padding:.8rem 1.6rem;background:var(--wa);color:#fff;text-decoration:none;font:600 .9375rem/1.2 var(--sans);letter-spacing:.01em;border:0;border-radius:99px;cursor:pointer;transition:background .2s;text-align:center}
.btn:hover{background:var(--wa-d)}
.btn .i-wa{width:1.15rem;height:1.15rem;flex:none}
.btn.ghost{background:none;color:inherit;border:1px solid currentColor}
.btn.ghost:hover{background:var(--ink);color:var(--cream)}
.head-row{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:end;margin-bottom:2.5rem}
.head-row h2{margin:0}
.head-row p{color:var(--mute);max-width:30rem;justify-self:end}

/* striscia */
.top{background:var(--green-d);color:#e9e1d2;font-size:.875rem;display:flex;justify-content:space-between;align-items:center;padding:.45rem 4vw;gap:1rem}
.top a{text-decoration:none;white-space:nowrap;font-weight:600}
.top-r{display:flex;gap:.6rem 1rem;align-items:center}
.top a.lang{border:1px solid #e9e1d266;border-radius:99px;padding:.15rem .8rem}
.top span:first-child{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}

/* header */
header{position:sticky;top:0;z-index:40;background:var(--paper);height:76px;display:flex;align-items:center;justify-content:space-between;padding:0 4vw;border-bottom:1px solid var(--line)}
header nav{flex:1;display:flex;align-items:center;gap:clamp(1rem,2vw,2rem)}
header nav a{text-decoration:none;font-size:.9375rem;white-space:nowrap}
header nav a:hover{color:var(--terra)}
header nav .gap{flex:1;min-width:220px}
header nav a.cta{background:var(--wa);color:#fff;padding:.75rem 1.3rem;border-radius:99px;font-weight:600}
header nav a.cta:hover{background:var(--wa-d);color:#fff}
.logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;align-items:center;gap:.75rem;text-decoration:none;z-index:2}
.logo img{width:74px;height:auto}
.logo b{font:500 1.5rem/1 var(--serif);color:var(--green)}
.nav-toggle{display:none;width:48px;height:48px;border:1px solid var(--line);border-radius:50%;background:none;cursor:pointer;flex-direction:column;align-items:center;justify-content:center;gap:5px}
.nav-toggle span{display:block;width:20px;height:1.5px;background:var(--ink);transition:transform .2s,opacity .2s}
header.open .nav-toggle span:nth-child(1){transform:translateY(6.5px) rotate(45deg)}
header.open .nav-toggle span:nth-child(2){opacity:0}
header.open .nav-toggle span:nth-child(3){transform:translateY(-6.5px) rotate(-45deg)}

/* hero */
.hero{padding:5rem 6vw 6.5rem}
.hero .wrap{display:grid;grid-template-columns:1.05fr 1fr;gap:4rem;align-items:center}
.hero h1{margin:0 0 1.3rem}
.hero .lead{font-size:clamp(1.0625rem,1rem + .4vw,1.1875rem);line-height:1.55;max-width:33rem;color:#3b362f}
.hero .lead2{margin-top:.9rem;max-width:33rem;color:var(--green);font-weight:600}
.from-price{margin-top:1.4rem;font-size:1.0625rem}.from-price b{color:var(--green)}
.acts{display:flex;flex-wrap:wrap;align-items:center;gap:1rem 1.8rem;margin-top:1.8rem}
.acts a.more{text-decoration:none;font-weight:600;border-bottom:1px solid var(--terra);padding:.4rem 0}
.seal{display:flex;align-items:center;gap:.9rem;margin-top:2rem;font-size:.9375rem;color:var(--mute)}
.seal .n{display:grid;place-items:center;min-width:3.6rem;height:3.6rem;border-radius:50%;background:var(--green);color:var(--cream);font:500 1.2rem/1 var(--serif);font-variant-numeric:tabular-nums lining-nums}
.seal b{display:block;color:var(--ink)}
.archwrap{position:relative}
.arch{position:relative;aspect-ratio:5/6;max-height:640px;border-radius:999px 999px 0 0;overflow:hidden;background:var(--green-d);margin:0}
.arch img{width:100%;height:100%;object-fit:cover;display:block}
.arch::after{content:"";position:absolute;inset:auto 0 0 0;height:40%;background:linear-gradient(transparent,#000a);pointer-events:none}
.arch figcaption{position:absolute;left:1.6rem;right:1.6rem;bottom:1.6rem;z-index:2;color:#fff;font:italic 400 1.15rem/1.3 var(--serif);text-shadow:0 1px 8px #0008}

/* modulo */
.ask{padding:0 6vw;margin-top:-4.3rem;position:relative;z-index:6}
.askcard{max-width:1160px;margin:auto;background:var(--paper);box-shadow:0 18px 40px #2a1f1a1f;padding:1.8rem 2rem 1.9rem}
.askcard .intro{display:flex;justify-content:space-between;align-items:baseline;gap:1rem 3rem;flex-wrap:wrap;margin-bottom:1.3rem}
.askcard h2{font-size:1.65rem;font-weight:500;margin:0}
.askcard .intro p{font-size:.9375rem;color:var(--mute);max-width:34rem;line-height:1.5}
.form{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.3fr);grid-template-areas:"a p ad bi room" "kids kids kids kids kids" "note note note btn btn";gap:.9rem 1rem;align-items:start}
.form .fa{grid-area:a}.form .fp{grid-area:p}.form .fad{grid-area:ad}.form .fbi{grid-area:bi}.form .room-f{grid-area:room}
.form .kids{grid-area:kids;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.9rem;max-width:42rem}
.form .kids[hidden]{display:none}
.form .note{grid-area:note;align-self:center}
.form .chip{grid-area:chip}
.form.compact{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"a p" "ad bi" "kids kids" "chip chip" "note note" "btn btn"}
.form label{display:block;font-size:.8125rem;font-weight:600;letter-spacing:.02em;color:var(--mute)}
.form input,.form select{width:100%;min-width:0;margin-top:.3rem;height:48px;border:1px solid var(--field);background:#fff;padding:0 .7rem;font:inherit;color:var(--ink);border-radius:0}
.form input[type=date]{-webkit-appearance:none;appearance:none;display:block;max-width:100%;line-height:48px;text-align:left}
.form input[type=date]::-webkit-date-and-time-value{text-align:left;margin:0}
.form input[aria-invalid=true]{border-color:var(--terra);box-shadow:inset 0 0 0 1px var(--terra)}
.form .btn{grid-area:btn;justify-self:end;white-space:nowrap}
.form.compact .btn{justify-self:stretch}
.form .err{display:block;font-size:.8125rem;font-weight:600;color:var(--terra);margin-top:.3rem}
.form .err:empty{display:none}
.sum{font-size:.9375rem;font-weight:600;color:var(--green)}
.sum:empty{display:none}
.hint{font-size:.875rem;color:var(--green);background:#1d3b330f;padding:.6rem .8rem;margin-top:.4rem}
.hint:empty{display:none}
.nodates [data-ask] .i-wa,.nodates .room-ask .i-wa,.room-ask.full .i-wa{display:none}
.room-ask.full{background:none;color:var(--ink);border:1px solid #2b272166}
.room-ask.full:hover{background:var(--ink);color:var(--cream)}
.sent{margin-top:1.2rem;border:1px solid var(--line);background:var(--cream);padding:1.1rem 1.2rem}
.sent[hidden]{display:none}
.sent p{font-size:.9375rem}
.sent blockquote{font:italic 400 1.0625rem/1.45 var(--serif);margin:.5rem 0 .8rem;color:var(--green)}
.sent .alt{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;align-items:center;font-size:.9375rem}
.sent .alt button{font:inherit;font-weight:600;background:none;border:0;padding:.4rem 0;color:var(--ink);text-decoration:underline;text-underline-offset:.2em;cursor:pointer}
.sent .alt a{font-weight:600;padding:.4rem 0}

/* camere */
.rooms-s{background:var(--paper);padding-top:7rem}
.rooms-s .head{max-width:46rem;margin:0 auto 3rem;text-align:center}
.rooms-s .head p{color:var(--mute);margin:auto}
.rooms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.6rem;align-items:start}
.room{background:var(--cream);display:flex;flex-direction:column;height:100%}
.room-photo{display:block;padding:0;border:0;background:none;cursor:zoom-in}
.room-photo img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:140px 140px 0 0;display:block}
.room-body{padding:1.5rem 1.5rem 1.7rem;display:flex;flex-direction:column;flex:1}
.room h3{font-size:1.75rem}
.room-meta{font-size:.9375rem;color:var(--terra);font-weight:600;margin:.3rem 0 .7rem}
.room-body>p:not(.room-meta):not(.room-price){font-size:.9375rem;color:#3b362f;margin-bottom:1.4rem}
.room-price{margin:auto 0 1rem;padding-top:1rem;border-top:1px solid var(--line);color:var(--mute)}
.room-price strong{font:500 2.3rem/1 var(--serif);color:var(--ink);font-variant-numeric:lining-nums tabular-nums;margin-right:.3rem}
.room .btn{width:100%}

/* servizi */
.feat{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6rem}
.feat article{display:flex;flex-direction:column}
.feat .ph{aspect-ratio:4/4.6;border-radius:999px 999px 0 0;overflow:hidden;background:var(--green);display:flex;align-items:flex-end}
.feat .ph img{width:100%;height:100%;object-fit:cover;display:block}
.feat .ph.txt{padding:2rem 1.8rem}
.feat .ph.txt p{color:var(--cream);font:italic 400 1.25rem/1.35 var(--serif);max-width:15rem}
.feat .ph.txt .big{display:block;font:400 5rem/1 var(--serif);font-style:normal;color:var(--terra-l);margin-bottom:.4rem}
.feat h3{font:500 1.375rem/1.2 var(--serif);color:var(--green);margin:1.1rem 0 .35rem}
.feat p{font-size:.96875rem;line-height:1.55;color:var(--mute);max-width:26rem}
.prat{list-style:none;padding:2rem 0 0;margin:3rem 0 0;display:grid;grid-template-columns:repeat(3,1fr);gap:1.6rem 2rem;border-top:1px solid var(--line)}
.prat li{display:grid;grid-template-columns:2.6rem 1fr;grid-template-rows:auto 1fr;gap:.15rem .9rem;align-items:start;font-size:.9375rem;line-height:1.45;color:var(--mute)}
.prat svg{grid-row:span 2;width:2.6rem;height:2.6rem;padding:.55rem;border-radius:50%;background:var(--sand);color:var(--green);fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.prat b{font:600 1rem/1.3 var(--sans);color:var(--ink);padding-top:.15rem}

/* chi vi accoglie */
.hosts{background:var(--green);color:var(--cream)}
.hosts .wrap{display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:center}
.hosts h2{color:var(--cream)}
.hosts p{color:#e4ddcf}
.hosts .num{display:flex;align-items:baseline;gap:1rem;margin:2rem 0 0;border-top:1px solid #f7f1e633;padding-top:1.6rem}
.hosts .q{margin-top:2.2rem}
.hosts .num strong{font:400 4.5rem/1 var(--serif);color:var(--terra-l)}
.hosts .num span{font:italic 400 1.2rem/1.35 var(--serif);max-width:16rem}
.hosts blockquote{font:400 1.25rem/1.45 var(--serif);color:var(--cream)}
.hosts .q blockquote::before{content:"“";display:block;font:400 3rem/.6 var(--serif);color:var(--terra-l);margin-bottom:.6rem}
.hosts figcaption{font-size:.875rem;color:#cfc6b6;margin-top:.6rem}
.hosts .photo img{width:100%;height:auto;aspect-ratio:4/4.4;object-fit:cover;border-radius:0 220px 0 0;display:block}

/* recensioni */
.rev-top{display:grid;grid-template-columns:auto 1fr;gap:2rem 4rem;align-items:start}
.rev-score strong{display:block;font:400 clamp(3.5rem,8vw,5.5rem)/1 var(--serif);color:var(--terra)}
.rev-score span{display:block;max-width:12rem;font-size:.9375rem;color:var(--mute);margin-top:.5rem}
.temi h3{font:600 .9375rem/1.3 var(--sans);color:var(--mute);margin-bottom:.8rem}
.temi ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:.2rem 2rem}
.temi li{display:flex;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--line);padding:.6rem 0}
.temi li b{font-variant-numeric:tabular-nums lining-nums;color:var(--green)}
.cats{grid-column:2}
.cats h3{font:600 .9375rem/1.3 var(--sans);color:var(--mute);margin-bottom:.8rem}
.cats ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:.2rem 2rem}
.cats li{display:flex;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--line);padding:.5rem 0;font-size:.9375rem}
.cats li b{font-variant-numeric:tabular-nums lining-nums}
.rev-note{grid-column:1/-1;font-size:.9375rem;color:var(--mute)}
.quotes{display:grid;grid-template-columns:repeat(2,1fr);gap:1.6rem;margin-top:3rem}
.quotes figure{background:var(--paper);padding:1.8rem;border:1px solid var(--line);display:flex;flex-direction:column}
.quotes blockquote{font:400 1.1875rem/1.45 var(--serif);flex:1}
.quotes figcaption{margin-top:1.2rem;font-size:.9375rem}
.quotes figcaption b{display:block}
.quotes figcaption span{color:var(--mute);font-size:.875rem}
.stars{color:var(--terra);letter-spacing:.12em;margin-bottom:.6rem}
.rev-all{margin-top:1.4rem;font-size:.9375rem}.rev-all a{display:inline-block;padding:.5rem 0;font-weight:600}

/* galleria */
.gal-s{background:var(--paper)}
.gal{display:grid;grid-template-columns:repeat(4,1fr);gap:.7rem;list-style:none;padding:0}
.gal li:first-child{grid-column:span 2;grid-row:span 2}
.gal button{display:block;width:100%;height:100%;padding:0;border:0;background:var(--sand);cursor:zoom-in}
.gal img{width:100%;height:100%;aspect-ratio:7/5;object-fit:cover;display:block}
.lb{position:fixed;inset:0;z-index:100;background:#13281ff2;display:grid;grid-template-rows:1fr auto;place-items:center;padding:4rem 4vw 1.5rem}
.lb[hidden]{display:none}
.lb img{max-width:100%;max-height:calc(100vh - 9rem);object-fit:contain;display:block}
.lb .bar{display:flex;align-items:center;gap:1rem;color:var(--cream);font-size:.9375rem;margin-top:1rem}
.lb button{width:48px;height:48px;border-radius:50%;border:1px solid #f7f1e655;background:none;color:var(--cream);font:400 1.4rem/1 var(--sans);cursor:pointer}
.lb button:hover{background:#f7f1e61a}
.lb .x{position:absolute;top:1rem;right:1rem}

/* Trani */
.trips{display:grid;grid-template-columns:1fr 1fr;gap:1rem 3rem;margin-bottom:2.5rem}
.trips h3{font-size:1.4rem;margin-bottom:.6rem}
.trips ul{list-style:none;padding:0}
.trips li{display:flex;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--line);padding:.75rem 0}
.trips li span{color:var(--mute);text-align:right;font-size:.9375rem}
.trips-note{grid-column:1/-1;color:var(--mute);font-size:.9375rem}
.where{display:grid;grid-template-columns:1.6fr 1fr;border:1px solid var(--line);background:var(--paper)}
.map{min-height:340px;background:var(--sand);display:grid;place-items:center;text-align:center;padding:2rem}
.map iframe{width:100%;height:100%;min-height:340px;border:0;display:block}
.map p{font-size:.875rem;color:var(--mute);margin:.8rem auto 0}
.addr{padding:2rem}
.addr h3{font:600 .9375rem var(--sans);color:var(--mute);margin-bottom:.4rem}
.addr a{display:inline-block;margin-top:.8rem;font-weight:600;padding:.3rem 0}

/* FAQ */
.faq{background:var(--paper)}
.faq-list{max-width:52rem;border-top:1px solid var(--line)}
.faq details{border-bottom:1px solid var(--line)}
.faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.1rem 0;min-height:48px;font:500 1.25rem/1.3 var(--serif)}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font:400 1.6rem/1 var(--sans);color:var(--terra);transition:transform .2s}
.faq details[open] summary::after{transform:rotate(45deg)}
.faq details p{padding:0 0 1.2rem;color:#3b362f}

/* contatti */
.contact .wrap{display:grid;grid-template-columns:1.2fr 1fr;gap:4rem;align-items:start}
.contact .lead{color:#3b362f;margin-bottom:1.6rem}
.ccard{background:var(--paper);padding:2.2rem;border:1px solid var(--line)}
.ccard h3{font-size:1.6rem;margin-bottom:1rem}
.ccard dl div{padding:.9rem 0;border-top:1px solid var(--line)}
.ccard dt{font-size:.8125rem;font-weight:600;color:var(--mute)}
.ccard dd{margin:0}
.ccard dd a{display:inline-block;padding:.2rem 0}

/* footer */
footer{background:var(--sand);color:#3b362f;padding:4.5rem 6vw 6rem}
footer .cols{display:grid;grid-template-columns:1.6fr 1fr;gap:3rem;max-width:1160px;margin:auto}
footer h3{font-size:1.5rem;color:var(--green);margin-bottom:1rem}
footer ul{list-style:none;padding:0}
footer li a{display:inline-block;padding:.35rem 0;text-decoration:none}
footer li a:hover{color:var(--terra)}
footer p{font-size:.9375rem}
footer .logo-foot{width:170px;height:auto;margin-bottom:.6rem}
footer .legal{max-width:1160px;margin:3rem auto 0;border-top:1px solid var(--line);padding-top:1.4rem;font-size:.875rem;color:var(--mute)}
footer .legal a{display:inline-block;padding:.4rem 0}

/* bottoni fissi */
.float{position:fixed;right:1.5rem;bottom:1.5rem;z-index:50;box-shadow:0 10px 24px #0003;transition:opacity .25s,transform .25s,visibility .25s}
.float.off{opacity:0;transform:translateY(1rem);pointer-events:none;visibility:hidden}
.skip{position:absolute;left:1rem;top:-4rem;z-index:200;background:var(--green);color:var(--cream);padding:.7rem 1rem;font-weight:600}
.skip:focus{top:1rem}
.room-total{font-size:.9375rem;color:var(--green);font-weight:600;margin:-.4rem 0 1rem}
.room-total:empty{display:none}
.chip{grid-column:1/-1;display:flex;align-items:center;gap:.5rem;font-size:.9375rem;background:#1d3b330f;padding:.2rem .3rem .2rem .8rem;width:max-content;max-width:100%}
.chip[hidden]{display:none}
.chip button{width:40px;height:40px;border:0;background:none;font-size:1.3rem;cursor:pointer;color:var(--ink)}
.lb .cap{flex-basis:100%;text-align:center}
.lb .bar{flex-wrap:wrap;justify-content:center;max-width:40rem}
.mbar{display:none}

@media(max-width:1140px){
 header{height:64px}
 header nav .gap{display:none}
 .logo{position:static;transform:none;gap:.6rem}
 .logo img{width:56px}.logo b{font-size:1.35rem}
 header nav{display:none}
 .nav-toggle{display:inline-flex}
 header.open nav{display:flex;flex-direction:column;align-items:stretch;position:absolute;top:100%;left:0;right:0;background:var(--paper);padding:.5rem 6vw 1.2rem;box-shadow:0 14px 30px #0003}
 header.open nav a{padding:.95rem 0;min-height:48px;border-bottom:1px solid var(--line);font-size:1.05rem}
 header.open nav a.cta{margin-top:.8rem;text-align:center;border:0}
 .form{grid-template-columns:repeat(3,minmax(0,1fr));grid-template-areas:"a p ad" "bi room room" "kids kids kids" "note note btn"}
 .prat{grid-template-columns:1fr 1fr}
 .temi ul,.cats ul{grid-template-columns:1fr 1fr}
}
@media(max-width:900px){
 .rooms{grid-template-columns:1fr}
 .room{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}
 .room-photo img{height:100%;border-radius:120px 120px 0 0}
}
@media(max-width:860px){
 section{padding:4.2rem 6vw}
 .hero{padding:1.2rem 6vw 2.5rem}
 .hero .wrap,.hosts .wrap,.contact .wrap,.head-row,footer .cols,.rev-top,.where{grid-template-columns:1fr;gap:2.2rem}
 .hero .wrap{gap:1.8rem}
 .head-row p{justify-self:start}
 .archwrap{order:-1}
 .arch{aspect-ratio:4/3.4;max-height:520px}
 .ask{margin-top:0}
 .rooms-s{padding-top:4.2rem}
 .form{grid-template-columns:1fr 1fr;grid-template-areas:"a p" "ad bi" "kids kids" "room room" "note note" "btn btn"}
 .form .btn{justify-self:stretch}
 .feat{gap:1rem}
 .quotes,.trips{grid-template-columns:1fr}
 .gal{grid-template-columns:1fr 1fr}
 .hosts .photo{order:-1}
}
@media(max-width:600px){
 .top span:first-child{display:none}.top{justify-content:center}
 .askcard{padding:1.4rem 1.2rem}
 .ccard{padding:1.6rem}
 .room{display:flex}
 .room-photo img{height:auto}
 .feat{grid-auto-flow:row;grid-auto-columns:auto;grid-template-columns:1fr;overflow:visible;margin-right:0;padding-right:0;gap:2.2rem}
 .feat .ph{aspect-ratio:4/3}
 .feat .ph.txt .big{font-size:4rem}
 .temi ul,.cats ul{grid-template-columns:1fr}
 .cats{grid-column:auto}
}
@media(max-width:430px){.form{grid-template-areas:"a a" "p p" "ad bi" "kids kids" "room room" "note note" "btn btn"}.form.compact{grid-template-areas:"a a" "p p" "ad bi" "kids kids" "chip chip" "note note" "btn btn"}.prat{grid-template-columns:1fr}}
@media(max-width:760px){
 .float{display:none}
 .mbar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:grid;grid-template-columns:1fr 2fr;gap:.5rem;padding:.55rem .7rem calc(.55rem + env(safe-area-inset-bottom));background:var(--cream);border-top:1px solid #1d3b3326;transition:transform .25s}
 .mbar a,.mbar button{display:flex;align-items:center;justify-content:center;gap:.45rem;min-height:48px;border-radius:99px;font:600 1rem var(--sans);text-decoration:none;cursor:pointer}
 .mbar .call{border:1.5px solid var(--green);color:var(--green);background:var(--cream)}
 .mbar button{border:0;background:var(--wa);color:#fff}
 .mbar .i-wa{width:1.1rem;height:1.1rem}
 .mbar.off{transform:translateY(110%);visibility:hidden}
 .mbar{transition:transform .25s,visibility .25s}
 body{padding-bottom:72px}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
"""

def esc(s):
    return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

def form_html(t, fid, compact=False):
    ad = ''.join(f'<option{" selected" if n == 2 else ""}>{n}</option>' for n in range(1, 9))
    bi = ''.join(f'<option{" selected" if n == 0 else ""}>{n}</option>' for n in range(0, 5))
    p = fid
    out = [f'<form class="form{" compact" if compact else ""}" id="{fid}" novalidate>',
           f'<label class="fa">{t["f_a"]}<input type="date" name="a" required aria-describedby="{p}-ea"><span class="err" id="{p}-ea" aria-live="polite"></span></label>',
           f'<label class="fp">{t["f_p"]}<input type="date" name="p" required aria-describedby="{p}-ep"><span class="err" id="{p}-ep" aria-live="polite"></span></label>',
           f'<label class="fad">{t["f_ad"]}<select name="ad">{ad}</select></label>',
           f'<label class="fbi">{t["f_bi"]}<select name="bi">{bi}</select></label>',
           f'<div class="kids" hidden><label>{t["f_age"]}<input type="text" name="age" placeholder="{t["f_age_ph"]}" autocomplete="off"></label><label>{t["f_cot"]}<select name="cot"><option>0</option><option>1</option><option>2</option></select></label></div>']
    if not compact:
        rooms = ''.join(f'<option value="{r[0]}">{r[1]}</option>' for r in t['rooms'])
        out.append(f'<label class="room-f">{t["f_room"]}<select name="room"><option value="">{t["room_any"]}</option>{rooms}</select></label>')
    else:
        out.append(f'<p class="chip" hidden><span></span><button type="button" aria-label="{t["js"]["room_x"]}">×</button></p>')
    out.append('<div class="note"><p class="sum"></p><p class="hint"></p></div>')
    out.append(f'<button class="btn" type="submit">{ICON_WA}<span class="sublbl">{t["ask"]}</span></button>')
    out.append('</form>')
    out.append(f'<div class="sent" hidden aria-live="polite"><p class="sent-h"></p><blockquote></blockquote><p class="alt"><span class="sent-no"></span><button type="button" class="copy"></button><a class="tel" href="#"></a><a class="mail" href="#"></a></p></div>')
    return '\n'.join(out)

def page(lang):
    t = L[lang]
    b = t['base']
    img = lambda h: f'{b}shared/img/hp/{h}.webp'
    rooms = []
    CAP = {'doppia': 2, 'tripla': 3, 'quadrupla': 4}
    for rid, nome, corto, foto, alt, meta, d, prezzo in t['rooms']:
        cap = CAP[rid]
        rooms.append(f'<article class="room" id="room-{rid}"><button type="button" class="room-photo" aria-label="{t["open_photo"]}: {esc(nome)}"><img src="{img(foto)}" alt="{esc(alt)}" width="700" height="500" loading="lazy"></button>'
                     f'<div class="room-body"><h3>{nome}</h3><p class="room-meta">{meta}</p><p>{d}</p>'
                     f'<p class="room-price"><strong>€{prezzo}</strong> {t["per_room"]}</p><p class="room-total"></p>'
                     f'<button type="button" class="btn room-ask" data-room="{rid}" data-name="{esc(nome)}" data-short="{esc(corto)}" data-price="{prezzo}" data-cap="{cap}">{ICON_WA}<span class="lbl">{t["js"]["pick"]}</span></button></div></article>')
    if lang == 'es':
        rooms = [r.replace('<strong>€100</strong>', '<strong>100 €</strong>').replace('<strong>€115</strong>', '<strong>115 €</strong>').replace('<strong>€130</strong>', '<strong>130 €</strong>') for r in rooms]
    feat = []
    for im, alt, h, p in t['feat']:
        ph = f'<div class="ph"><img src="{img(im)}" alt="{esc(alt)}" width="700" height="500" loading="lazy"></div>' if im else f'<div class="ph txt"><p>{alt}</p></div>'
        feat.append(f'<article>{ph}<h3>{h}</h3><p>{p}</p></article>')
    prat = ''.join(f'<li>{svg(i)}<b>{h}</b><span>{x}</span></li>' for i, h, x in t['prat'])
    temi = ''.join(f'<li>{n}<b>{c}</b></li>' for n, c in t['temi'])
    quotes = ''.join(f'<figure><div class="stars" role="img" aria-label="5/5">★★★★★</div><blockquote>{q}</blockquote><figcaption><b>{n}</b><span>{w}</span></figcaption></figure>' for q, n, w in t['quotes'])
    gal = ''.join(f'<li><button type="button" aria-label="{t["open_photo"]}: {esc(t["gal_alt"][h])}"><img src="{img(h)}" alt="{esc(t["gal_alt"][h])}" width="700" height="500" loading="lazy"></button></li>' for h in GAL)
    near = ''.join(f'<li>{a} <span>{c}</span></li>' for a, c in t['near'])
    trips = ''.join(f'<li>{a} <span>{c}</span></li>' for a, c in t['trips'])
    faq = '\n'.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in t['faq'])
    q = 'Via%20Lama%20delle%20Campane%208%2C%2076125%20Trani'
    ld = {"@context": "https://schema.org", "@type": "BedAndBreakfast", "name": "Il Podere", "url": t['url'], "inLanguage": lang,
          "description": t['ld_desc'], "image": ["https://www.ilpoderetrani.com/shared/img/hp/hp03.webp", "https://www.ilpoderetrani.com/shared/img/hp/hp01.webp"],
          "telephone": "+39 339 437 0387", "email": "ilpoderetrani@gmail.com", "priceRange": "€100–€130",
          "address": {"@type": "PostalAddress", "streetAddress": "Via Lama delle Campane, 8", "postalCode": "76125", "addressLocality": "Trani", "addressRegion": "BT", "addressCountry": "IT"},
          "amenityFeature": [{"@type": "LocationFeatureSpecification", "name": n, "value": True} for n in ["Swimming pool", "Free parking", "Free Wi-Fi", "Breakfast", "Garden", "Bicycles"]]}
    J = dict(t['js'], locale=t['locale'], ask=t['ask'], call=t['call'], lbl=t['lb_lbl'], prev=t['lb_prev'], next=t['lb_next'], close=t['lb_close'],
             hintBig=t['hint_big'], mapTitle=t['map_title'], mapHl=t['map_hl'], mapQ=q)
    html = f"""<!DOCTYPE html>
<html lang="{t['html_lang']}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>{esc(t['title']).replace('&amp;', '&')}</title>
<link rel="alternate" hreflang="it" href="{SITE}">
<link rel="alternate" hreflang="x-default" href="{SITE}">
<link rel="alternate" hreflang="en" href="{SITE}en/">
<link rel="alternate" hreflang="es" href="{SITE}es/">
<meta name="description" content="{esc(t['desc'])}">
<link rel="preload" as="image" href="{img('hp03')}" fetchpriority="high">
<link rel="preload" as="font" type="font/woff2" href="{b}shared/fonts/newsreader-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="{b}shared/fonts/source-sans-3-latin.woff2" crossorigin>
<style>
{FONTS.replace('«base»', b)}
{CSS}</style>
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=1)}
</script>
</head>
<body class="nodates">
<a class="skip" href="#richiesta">{t['js']['skip']}</a>
<div class="top"><span>{t['top_l']}</span><span class="top-r"><a href="tel:+393394370387">+39 339 437 0387</a>{t['langs']}</span></div>
<header>
<a class="logo" href="#top" aria-label="{t['logo_sr']}"><img src="{b}shared/img/logo-verde.png" alt="" width="360" height="285"><b>Il Podere</b></a>
<nav id="site-nav" aria-label="{t['nav_lbl']}">
<a href="#camere">{t['nav_rooms']}</a><a href="#servizi">{t['nav_serv']}</a><a href="#ospiti">{t['nav_rev']}</a>
<span class="gap" aria-hidden="true"></span>
<a href="#galleria">{t['nav_foto']}</a><a href="#trani">{t['nav_trani']}</a><a class="cta" href="#richiesta" data-ask><span class="lbl">{t['js']['pick']}</span></a>
</nav>
<button type="button" class="nav-toggle" aria-controls="site-nav" aria-expanded="false" aria-label="{t['js']['menuOpen']}"><span></span><span></span><span></span></button>
</header>

<main id="top">
<section class="hero" id="top-hero"><div class="wrap">
<div>
<h1>{t['h1']}</h1>
<p class="lead">{t['lead']}</p>
<p class="lead2">{t['lead2']}</p>
<p class="from-price">{t['price_line']}</p>
<div class="acts"><a class="btn" href="#richiesta" data-ask>{ICON_WA}<span class="lbl">{t['js']['pick']}</span></a><a class="more" href="#camere">{t['see_rooms']} ↓</a></div>
<p class="seal"><span class="n">{'4.85' if t['dec'] == '.' else '4,85'}</span><span><b>{t['seal_b']}</b>{t['seal_sub']}</span></p>
</div>
<div class="archwrap">
<figure class="arch"><img fetchpriority="high" src="{img('hp03')}" alt="{esc(t['hero_alt'])}" width="700" height="500"><figcaption>{t['hero_cap']}</figcaption></figure>
</div>
</div></section>

<section class="ask" id="richiesta" aria-labelledby="ask-t"><div class="askcard">
<div class="intro"><h2 id="ask-t">{t['ask_h']}</h2><p>{t['ask_p']}</p></div>
{form_html(t, 'ask-form')}
</div></section>

<section class="rooms-s" id="camere"><div class="wrap">
<div class="head"><h2>{t['rooms_h']}</h2>
<p>{t['rooms_p']}</p></div>
<div class="rooms">
{chr(10).join(rooms)}
</div>
</div></section>

<section class="serv" id="servizi"><div class="wrap">
<div class="head-row"><h2>{t['serv_h']}</h2></div>
<div class="feat">{''.join(feat)}</div>
<ul class="prat" aria-label="{t['prat_lbl']}">{prat}</ul>
</div></section>

<section class="hosts" id="accoglienza"><div class="wrap">
<div>
<h2>{t['host_h']}</h2>
<p>{t['host_p']}</p>
<p class="num"><strong>104</strong><span>{t['host_big']}</span></p>
<figure class="q"><blockquote>{t['host_q']}</blockquote><figcaption>{t['host_who']}</figcaption></figure>
</div>
<div class="photo"><img src="{img('hp07')}" alt="{esc(t['host_alt'])}" width="700" height="500" loading="lazy"></div>
</div></section>

<section class="ospiti" id="ospiti"><div class="wrap">
<h2>{t['rev_h']}</h2>
<div class="rev-top">
<div class="rev-score"><strong>{'4.85' if t['dec'] == '.' else '4,85'}</strong><span>{t['rev_score_sub']}</span></div>
<div class="temi"><h3>{t['rev_top']}</h3><ul>{temi}</ul></div>
<div class="cats"><h3>{t['rev_cat'].split(': ',1)[0]}</h3><ul>{''.join('<li>'+x.rsplit(' ',1)[0]+'<b>'+x.rsplit(' ',1)[1]+'</b></li>' for x in t['rev_cat'].split(': ',1)[1].rstrip('.').split(' · '))}</ul></div>
<p class="rev-note">{t['rev_booking']}</p>
</div>
<div class="quotes">{quotes}</div>
<p class="rev-all"><a href="{AIRBNB}" target="_blank" rel="noopener">{t['rev_all']} →</a></p>
</div></section>

<section class="gal-s" id="galleria"><div class="wrap">
<div class="head-row"><h2>{t['gal_h']}</h2></div>
<ul class="gal" id="gal">{gal}</ul>
</div></section>

<section class="trani" id="trani"><div class="wrap">
<div class="head-row"><h2>{t['trani_h']}</h2><p>{t['trani_p']}</p></div>
<div class="trips">
<div><h3>{t['near_h']}</h3><ul>{near}</ul><p class="trips-note">{t['trips_note']}</p></div>
<div><h3>{t['trips_h']}</h3><ul>{trips}</ul></div>
</div>
<div class="where">
<div class="map" id="map"><div><button type="button" class="btn ghost" id="map-btn">{t['map_btn']}</button><p>{t['map_note']}</p></div></div>
<div class="addr"><h3>{t['addr_h']}</h3><p>Via Lama delle Campane, 8<br>76125 Trani (BT)</p><a href="https://www.google.com/maps/dir/?api=1&amp;destination={q}" target="_blank" rel="noopener">{t['route']}</a></div>
</div>
</div></section>

<section class="faq" id="faq"><div class="wrap">
<h2>{t['faq_h']}</h2>
<div class="faq-list">
{faq}
</div>
</div></section>

<section class="contact" id="contatti"><div class="wrap">
<div><h2>{t['ct_h']}</h2>
<p class="lead">{t['ct_p']}</p>
{form_html(t, 'ask-form-2', compact=True)}
</div>
<div class="ccard"><h3>Il Podere · Trani</h3><dl>
<div><dt>{t['ct_phone']}</dt><dd><a href="tel:+393394370387">+39 339 437 0387</a></dd></div>
<div><dt>{t['ct_mail']}</dt><dd><a href="mailto:ilpoderetrani@gmail.com">ilpoderetrani@gmail.com</a></dd></div>
<div><dt>{t['addr_h']}</dt><dd>Via Lama delle Campane,&nbsp;8 · 76125&nbsp;Trani&nbsp;(BT)</dd></div>
</dl></div>
</div></section>
</main>

<footer>
<div class="cols">
<div><img class="logo-foot" src="{b}shared/img/logo-verde.png" alt="{esc(t['logo_alt'])}" width="360" height="285" loading="lazy"><h3>Il Podere</h3><p>{t['foot_p']}</p></div>
<div><h3>{t['foot_h']}</h3><ul><li><a href="#camere">{t['nav_rooms']}</a></li><li><a href="#servizi">{t['nav_serv']}</a></li><li><a href="#accoglienza">{t['foot_hosts']}</a></li><li><a href="#ospiti">{t['nav_rev']}</a></li><li><a href="#galleria">{t['nav_foto']}</a></li><li><a href="#trani">{t['nav_trani']}</a></li><li><a href="#faq">{t['foot_faq']}</a></li><li><a href="#contatti">{t['foot_ct']}</a></li>{t['foot_langs']}</ul></div>
</div>
<div class="legal">© Il Podere · Trani · CIN IT110009B400076757 · {t['legal']} · Proposta I<br><a href="{t['back_href']}">{t['back']}</a></div>
</footer>

<div class="float off" id="float"><a class="btn" href="#richiesta" data-ask>{ICON_WA}<span class="lbl">{t['js']['pick']}</span></a></div>
<div class="mbar" id="mbar" role="region" aria-label="{t['js']['contact']}"><a class="call" href="tel:+393394370387">{t['call']}</a><button type="button" data-ask>{ICON_WA}<span class="lbl">{t['js']['pick']}</span></button></div>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="{t['lb_lbl']}" hidden><button type="button" class="x" aria-label="{t['lb_close']}">×</button><div class="bar" aria-live="polite"><button type="button" class="pv" aria-label="{t['lb_prev']}">‹</button><span class="ct"></span><span class="cap"></span><button type="button" class="nx" aria-label="{t['lb_next']}">›</button></div></div>

<script src="{b}shared/data.js"></script>
<script>
const T={json.dumps(J, ensure_ascii=False)};
{JS}
</script>
</body>
</html>
"""
    return html

JS = r"""(function(){
  const D=window.PODERE||{};
  const WA=D.whatsapp||'393394370387', TEL=(D.telefono||'+39 339 437 0387').replace(/\s/g,''), MAIL=D.email||'ilpoderetrani@gmail.com';
  const waUrl=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const mobile=matchMedia('(pointer:coarse)').matches;
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(_,k)=>o[k]??'');
  const pad=n=>String(n).padStart(2,'0');
  const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const addDay=(v,n)=>{const d=new Date(v+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
  const diff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
  const oggi=iso(new Date());
  const long=v=>new Date(v+'T12:00').toLocaleDateString(T.locale,{day:'numeric',month:'long',year:'numeric'});
  const NB=' ';
  const short=(a,p)=>{const o={day:'numeric',month:'short'};const f=v=>new Date(v+'T12:00').toLocaleDateString(T.locale,o).replace(/ /g,NB);return f(a)+NB+'–'+NB+f(p)};
  const nf=n=>n.toLocaleString(T.locale,{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
  const TAX=1.5;

  /* menu */
  const header=document.querySelector('header'),tog=header.querySelector('.nav-toggle');
  const setMenu=o=>{header.classList.toggle('open',o);tog.setAttribute('aria-expanded',o);tog.setAttribute('aria-label',o?T.menuClose:T.menuOpen)};
  tog.onclick=()=>setMenu(!header.classList.contains('open'));
  header.querySelector('nav').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

  /* stato condiviso dai due moduli */
  const forms=[...document.querySelectorAll('.form')];
  const main=document.getElementById('ask-form');
  const roomBtns=[...document.querySelectorAll('.room-ask')];
  const ROOMS=Object.fromEntries(roomBtns.map(b=>[b.dataset.room,{name:b.dataset.name,short:b.dataset.short,price:+b.dataset.price,cap:+b.dataset.cap}]));
  const F=['a','p','ad','bi','cot','room','age'];
  const state={a:'',p:'',ad:'2',bi:'0',cot:'0',room:'',age:''};
  let nights=1,note='',live=main;
  const hasDates=()=>state.a&&state.p&&state.p>state.a&&state.a>=oggi;
  const guests=()=>+state.ad+ +state.bi- +state.cot;
  const best=()=>Object.keys(ROOMS).find(fits)||'';
  const minPrice=Math.min(...Object.values(ROOMS).map(R=>R.price));
  const fits=id=>!id||ROOMS[id].cap>=guests();
  function sync(from,user,changed){
    const prevA=state.a;
    if(from)F.forEach(k=>{if(from[k])state[k]=from[k].value});
    if(changed==='a'&&state.a){
      if(prevA&&state.p&&state.p>prevA)state.p=addDay(state.a,diff(prevA,state.p));
      else if(!state.p||state.p<=state.a)state.p=addDay(state.a,nights);
    }
    if(state.a&&state.p&&state.p<=state.a)state.p=addDay(state.a,nights);
    if(state.a&&state.p&&state.p>state.a)nights=diff(state.a,state.p);
    if(+state.cot>+state.bi)state.cot=state.bi;
    if(user&&(changed==='room'||changed==='a'||changed==='p'))note='';
    if(state.room&&!fits(state.room)){const b=best();note=b?fill(T.switched,{n:guests(),room:ROOMS[b].name}):'';state.room=b}
    const hint=guests()>4?T.hintBig:note;
    forms.forEach(f=>{
      F.forEach(k=>{if(f[k]&&f[k]!==document.activeElement)f[k].value=state[k]});
      if(f.a===document.activeElement&&f.p.value!==state.p)f.p.value=state.p;
      f.p.min=state.a?addDay(state.a,1):addDay(oggi,1);
      f.querySelector('.kids').hidden=!(+state.bi>0);
      [...f.cot.options].forEach(o=>o.disabled=+o.value>+state.bi);
      f.querySelector('.hint').textContent=hint;
      const nt=f.querySelector('.note');if(f===live)nt.setAttribute('aria-live','polite');else nt.removeAttribute('aria-live');
      const chip=f.querySelector('.chip');if(chip){chip.hidden=!state.room;if(state.room)chip.querySelector('span').textContent=ROOMS[state.room].name}
      if(user){const box=f.nextElementSibling;if(box&&box.classList.contains('sent'))box.hidden=true}
    });
    if(main.room)[...main.room.options].forEach(o=>{if(o.value)o.disabled=ROOMS[o.value].cap<guests()});
    updLabels();
  }
  forms.forEach(f=>{
    f.a.min=oggi;f.p.min=addDay(oggi,1);
    f.addEventListener('input',e=>{live=f;sync(f,true,e.target.name);clearErr(f)});
    f.addEventListener('change',e=>{live=f;sync(f,true,e.target.name)});
    f.addEventListener('submit',e=>{e.preventDefault();send(f)});
    const chip=f.querySelector('.chip');if(chip)chip.querySelector('button').onclick=()=>{state.room='';sync(null,true)};
  });
  function clearErr(f){['a','p'].forEach(k=>{if(f[k].value&&!(k==='a'&&f.a.value<oggi)){f[k].removeAttribute('aria-invalid');document.getElementById(f.id+'-e'+k).textContent=''}})}
  function valid(f){
    let first=null;
    const errA=!f.a.value?T.errA:(f.a.value<oggi?T.errPast:'');
    const errP=(!f.p.value||!f.a.value||f.p.value<=f.a.value)?T.errP:'';
    [['a',errA],['p',errP]].forEach(([k,msg])=>{
      document.getElementById(f.id+'-e'+k).textContent=msg;
      if(msg){f[k].setAttribute('aria-invalid','true');first=first||f[k]}else f[k].removeAttribute('aria-invalid')});
    if(first)first.focus();
    return !first;
  }
  function message(){
    const a=+state.ad,b=+state.bi;
    const c=+state.cot;
    const osp=`${a} ${T.adulti[a===1?0:1]}`+(b?` ${T.e} ${b} ${T.bambini[b===1?0:1]}`+(c?fill(T.msgCot,{c}):''):'');
    const R=state.room&&fits(state.room)?ROOMS[state.room]:null;
    const n=diff(state.a,state.p);
    return fill(T.msg,{da:long(state.a),a:long(state.p),osp,room:R?fill(T.msgRoom,{room:R.name,n,tot:nf(R.price*n)}):'',ages:(b&&state.age.trim())?fill(T.msgAges,{ages:state.age.trim()}):''});
  }
  function open(url){if(mobile)location.href=url;else window.open(url,'_blank','noopener')}
  function send(f,reveal){
    sync(f);
    if(!valid(f))return;
    const msg=message(),url=waUrl(msg);
    const box=f.nextElementSibling;
    box.querySelector('.sent-h').textContent=T.sentH;
    box.querySelector('blockquote').textContent=msg;
    box.querySelector('.sent-no').textContent=T.sentNo;
    const c=box.querySelector('.copy');c.textContent=T.copy;
    c.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(msg).then(()=>{c.textContent=T.copied})};
    const tel=box.querySelector('.tel');tel.href='tel:'+TEL;tel.textContent=T.call;
    const m=box.querySelector('.mail');m.href=`mailto:${MAIL}?subject=${encodeURIComponent(T.mailSubj)}&body=${encodeURIComponent(msg)}`;m.textContent=T.mail;
    box.hidden=false;
    if(reveal)box.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
    open(url);
  }
  function goForm(room){
    if(room)state.room=room;
    sync(null);
    document.getElementById('richiesta').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
    if(room&&fits(room))main.querySelector('.hint').textContent=fill(T.pickFor,{room:ROOMS[room].name});
    setTimeout(()=>main.a.focus({preventScroll:true}),350);
  }
  document.querySelectorAll('[data-ask]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();if(hasDates())send(main,true);else goForm()}));
  roomBtns.forEach(bt=>bt.addEventListener('click',()=>{
    const id=bt.dataset.room;
    if(!fits(id)){const b=best();if(b){const t=document.getElementById('room-'+b);t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});setTimeout(()=>t.querySelector('.room-ask').focus({preventScroll:true}),350)}else goForm();return}
    if(hasDates()&&fits(id)){state.room=id;sync(null);send(main,true)}else goForm(id);
  }));
  function updLabels(){
    const ok=hasDates(), n=ok?diff(state.a,state.p):0, nn=T.nights[n===1?0:1], tax=nf(+state.ad*n*TAX), b=best();
    document.body.classList.toggle('nodates',!ok);
    document.querySelectorAll('[data-ask] .lbl').forEach(l=>l.textContent=ok?T.ask:T.pick);
    roomBtns.forEach(bt=>{
      const id=bt.dataset.room,R=ROOMS[id],tot=document.querySelector(`#room-${id} .room-total`);
      bt.classList.toggle('full',!fits(id));
      if(!fits(id)){bt.querySelector('.lbl').textContent=fill(T.upTo,{cap:R.cap});tot.textContent=ok&&b?fill(T.forN,{n:guests(),room:ROOMS[b].name,tot:nf(ROOMS[b].price*n)}):''}
      else if(ok){bt.querySelector('.lbl').textContent=fill(T.roomBtn,{room:R.short,tot:nf(R.price*n)});tot.textContent=fill(T.total,{n,nn,range:short(state.a,state.p),tot:nf(R.price*n),tax})}
      else{bt.querySelector('.lbl').textContent=T.pick;tot.textContent=''}
    });
    forms.forEach(f=>{
      const R=state.room?ROOMS[state.room]:null;
      f.querySelector('.sum').textContent=!ok?'':R?fill(T.sumRoom,{room:R.name,n,nn,tot:nf(R.price*n),tax}):fill(T.sumAny,{n,nn,tot:nf(minPrice*n),tax});
      f.querySelector('.sublbl').textContent=ok&&R?fill(T.roomBtn,{room:R.short,tot:nf(R.price*n)}):T.ask;
    });
  }


  /* bottoni fissi: spariscono vicino ai moduli */
  const fl=document.getElementById('float'),mb=document.getElementById('mbar');
  const seen=new Set();
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target.id):seen.delete(e.target.id));
      fl.classList.toggle('off',seen.size>0);mb.classList.toggle('off',seen.has('richiesta')||seen.has('contatti'))},{threshold:.15});
    ['richiesta','contatti','top-hero'].forEach(id=>{const el=document.getElementById(id);if(el)io.observe(el)});
  }

  /* galleria + lightbox */
  const lb=document.getElementById('lb'),ct=lb.querySelector('.ct'),cap=lb.querySelector('.cap'),lbImg=document.createElement('img');lb.insertBefore(lbImg,lb.querySelector('.bar'));
  const items=[...document.querySelectorAll('#gal img'),...document.querySelectorAll('.room-photo img')];
  let cur=0,back=null;
  function show(n){cur=(n+items.length)%items.length;lbImg.src=items[cur].src;lbImg.alt='';ct.textContent=`${cur+1} / ${items.length}`;cap.textContent=items[cur].alt}
  function lbOpen(n,from){back=from;show(n);lb.hidden=false;document.body.style.overflow='hidden';lb.querySelector('.x').focus()}
  function lbClose(){lb.hidden=true;document.body.style.overflow='';back&&back.focus()}
  items.forEach((im,k)=>im.parentElement.addEventListener('click',()=>lbOpen(k,im.parentElement)));
  lb.querySelector('.x').onclick=lbClose;lb.querySelector('.pv').onclick=()=>show(cur-1);lb.querySelector('.nx').onclick=()=>show(cur+1);
  lb.addEventListener('click',e=>{if(e.target===lb)lbClose()});
  lb.addEventListener('keydown',e=>{
    if(e.key==='Escape')lbClose();else if(e.key==='ArrowLeft')show(cur-1);else if(e.key==='ArrowRight')show(cur+1);
    else if(e.key==='Tab'){const f=[...lb.querySelectorAll('button')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
  let sx=null;lb.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));sx=null});

  /* mappa solo su richiesta */
  document.getElementById('map-btn').onclick=()=>{
    const m=document.getElementById('map');
    m.innerHTML=`<iframe title="${T.mapTitle}" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${T.mapQ}&hl=${T.mapHl}&z=14&output=embed"></iframe>`;
    m.style.padding='0';
    m.querySelector('iframe').focus();
  };
  sync(null);
})();"""

if __name__ == '__main__':
    for lang, t in L.items():
        out = os.path.join(ROOT, t['dir'], 'index.html')
        os.makedirs(os.path.dirname(out), exist_ok=True)
        html = page(lang)
        left = re.findall(r'«\w+»', html)
        assert not left, left
        with open(out, 'w', encoding='utf-8') as fh:
            fh.write(html)
        print('ok', out)
