// Reiseziel Finnland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "finnland",
 "name": "Finnland",
 "land": "Finnland",
 "flagge": "🇫🇮",
 "untertitel": "Seen, Schären, Bären und Nordlichter von Helsinki bis Lappland",
 "zentrum": [
  64.5,
  26
 ],
 "zoom": 5,
 "titelbild": "koli",
 "zeitzone": "Europe/Helsinki",
 "nordlicht": true,
 "regionen": [
  "Helsinki & Südküste",
  "Turku & Schären",
  "Seenland",
  "Karelien & Kuhmo",
  "Westküste & Oulu",
  "Kuusamo & Ruka",
  "Lappland"
 ],
 "planer": {
  "starts": [
   {
    "id": "hel",
    "name": "Flughafen Helsinki",
    "lat": 60.3172,
    "lng": 24.9633
   },
   {
    "id": "tku",
    "name": "Fährhafen Turku",
    "lat": 60.4352,
    "lng": 22.2197
   },
   {
    "id": "rvn",
    "name": "Flughafen Rovaniemi",
    "lat": 66.5648,
    "lng": 25.8304
   },
   {
    "id": "kuo",
    "name": "Flughafen Kuusamo",
    "lat": 65.9876,
    "lng": 29.2394
   }
  ],
  "minTage": 3,
  "maxTage": 28,
  "standardTage": 14,
  "kmh": 75,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Von Helsinki bis Lappland sind es über 800 km, für den Norden besser ab Rovaniemi oder Kuusamo starten. Auf Elche und Rentiere achten.",
  "hotelHinweis": "Geschätzte Richtwerte pro Nacht im Doppelzimmer in der Hauptsaison. In Lappland ist der Winter teurer, in den Städten oft das Wochenende günstiger."
 },
 "reisezeit": {
  "monate": [
   2,
   3,
   6,
   7,
   8,
   9
  ],
  "text": "Juni bis August für Seen, Schären und Bären, Anfang bis Mitte September für die Herbstfarben „Ruska“. Februar und März für Schnee, Nordlicht und wieder mehr Tageslicht.",
  "hinweise": {
   "1": "Polarnacht im Norden, sehr kalt",
   "2": "Schnee, Nordlichter, Eulen und Steinadler am Ansitz",
   "3": "Beste Zeit für Winter mit Sonne",
   "4": "Birkhuhnbalz, Bären wachen auf",
   "5": "Vogelzug, Bären am Ansitz",
   "6": "Mitternachtssonne, Mittsommerfest",
   "7": "Wärmster Monat, viele Mücken im Norden",
   "9": "Ruska-Herbstfarben, Nordlichter",
   "12": "Polarnacht, Weihnachten in Rovaniemi"
  }
 },
 "strassen": [
  {
   "name": "Fintraffic – Verkehrslage",
   "url": "https://liikennetilanne.fintraffic.fi/"
  },
  {
   "name": "Ilmatieteen laitos – Wetter und Warnungen",
   "url": "https://www.ilmatieteenlaitos.fi/"
  }
 ],
 "hotelAnzahl": 63,
 "waehrung": "EUR",
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
  },
  "wasserfall": {
   "name": "Wasserfälle",
   "c": "#2e6fdb"
  },
  "berg": {
   "name": "Berge & Wandern",
   "c": "#1b998b"
  },
  "natur": {
   "name": "Natur & Parks",
   "c": "#2f9e44"
  },
  "strasse": {
   "name": "Panoramastraßen",
   "c": "#e8890c"
  },
  "tiere": {
   "name": "Tiere",
   "c": "#5c940d"
  },
  "voegel": {
   "name": "Vögel",
   "c": "#8e5bb5"
  },
  "kultur": {
   "name": "Orte & Kultur",
   "c": "#a61e4d"
  },
  "baden": {
   "name": "Baden & Thermen",
   "c": "#0c8fb5"
  }
 },
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten und Hotels: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"suomenlinna","name":"Suomenlinna","lat":60.1454,"lng":24.9881,"kat":"kultur","region":"Helsinki & Südküste","text":"Seefestung auf mehreren Inseln vor Helsinki, 15 Minuten mit der Fähre. UNESCO-Welterbe.","tipp":"Fähre ab dem Marktplatz mit normalem Nahverkehrsticket.","prio":1,"std":3,"bild":["Bridge_view_in_Suomenlinna_In_Helsinki.jpg","John Samuel","CC BY-SA 4.0"]},
  {"id":"dom-helsinki","name":"Dom von Helsinki","lat":60.17042,"lng":24.95218,"kat":"kultur","region":"Helsinki & Südküste","text":"Weiße Kirche von 1852 über dem Senatsplatz, das Wahrzeichen der Stadt.","prio":1,"std":0.5,"bild":["Helsinki_July_2013-27a.jpg","Alvesgaspar","CC BY-SA 3.0"]},
  {"id":"temppeliaukio","name":"Felsenkirche Temppeliaukio","lat":60.17296,"lng":24.92523,"kat":"kultur","region":"Helsinki & Südküste","text":"In den Granit gesprengte Kirche von 1969 mit Kupferkuppel.","prio":1,"std":0.5,"bild":["Temppeliaukio_Church_on_28th_September_2014_1.jpg","Lauren Stevens","CC BY-SA 4.0"]},
  {"id":"oodi","name":"Bibliothek Oodi","lat":60.17394,"lng":24.93798,"kat":"kultur","region":"Helsinki & Südküste","text":"Zentralbibliothek mit Holzfassade, Werkstätten und großer Dachterrasse.","prio":2,"std":1,"bild":["Helsinki_Central_Library_Oodi_from_north.jpg","TuukkaH","CC0"]},
  {"id":"ateneum","name":"Ateneum","lat":60.17002,"lng":24.94407,"kat":"kultur","region":"Helsinki & Südküste","text":"Finnische Nationalgalerie mit Akseli Gallen-Kallela, Helene Schjerfbeck und Hugo Simberg.","museum":true,"prio":2,"std":1.5,"bild":["Ateneum_Helsinki_2026-01-04_01.jpg","Leonhard Lenz","CC0"]},
  {"id":"loyly","name":"Löyly","lat":60.15218,"lng":24.93044,"kat":"baden","region":"Helsinki & Südküste","text":"Öffentliche Sauna aus Holz am Meer, mit Einstieg in die Ostsee, im Winter durchs Eisloch.","baden":{"typ":"Meer","text":"Sauna und Bad in der Ostsee, Badekleidung ist Pflicht"},"prio":2,"std":2,"bild":["Löyly_in_Hernesaari,_Helsinki,_Finland,_2022_May.jpg","Ximonic (Simo Räsänen)","CC BY-SA 4.0"]},
  {"id":"nuuksio","name":"Nationalpark Nuuksio","lat":60.30946,"lng":24.51419,"kat":"natur","region":"Helsinki & Südküste","text":"Wald, Felsen und stille Seen eine halbe Stunde von Helsinki. Ausgangspunkt ist Haukkalampi.","prio":2,"std":3,"bild":["Nuuksio_National_Park_8-2022_49.jpg","Stephan van Helden","CC BY-SA 4.0"]},
  {"id":"porvoo","name":"Porvoo","lat":60.395,"lng":25.658,"kat":"kultur","region":"Helsinki & Südküste","text":"Zweitälteste Stadt Finnlands mit roten Speicherhäusern am Fluss und Pflastergassen.","foto":{"zeit":"Abends","text":"Vom gegenüberliegenden Ufer auf die roten Speicher"},"prio":1,"std":2,"bild":["Porvoo_Cathedral_and_old_town_Dec_2017.jpg","Havu Pellikka","CC BY-SA 4.0"]},
  {"id":"laajalahti","name":"Laajalahti","lat":60.20169,"lng":24.8224,"kat":"voegel","region":"Helsinki & Südküste","text":"Vogelbucht am Stadtrand von Espoo mit Stegen und Beobachtungstürmen.","geheim":true,"vogel":{"arten":"Rohrweihe, Fischadler, Kraniche, Watvögel","greif":true,"eule":false,"text":"Turm bei Villa Elfvik, morgens mit der Sonne im Rücken","monate":[4,5,8,9]},"prio":3,"std":1.5,"bild":["Bredis_Laajalahti_Espoo_150724_b.jpg","Drefer","CC BY-SA 4.0"]},
  {"id":"hanko","name":"Hanko","lat":59.823,"lng":22.969,"kat":"kueste","region":"Helsinki & Südküste","text":"Südlichste Stadt Finnlands mit Holzvillen, langen Sandstränden und Leuchtturminsel Bengtskär.","vogel":{"arten":"Seeadler, Sperber, Eiderente","greif":true,"eule":false,"text":"Vogelstation Halias auf der Halbinsel Uddskatan, Zug am frühen Morgen","monate":[3,4,9,10]},"baden":{"typ":"Meer","text":"Sandstrand mitten im Ort"},"prio":2,"std":2.5,"bild":["Hankoo_water_tower_and_church_July_10_2005.jpg","Bbx","Public domain"]},
  {"id":"fiskars","name":"Fiskars","lat":60.13157,"lng":23.54193,"kat":"kultur","region":"Helsinki & Südküste","text":"Altes Eisenhüttendorf, aus dem die orange Schere kommt. Heute Werkstätten, Cafés und Ausstellungen.","geheim":true,"prio":3,"std":2,"bild":["Fiskars_view.png","Vitaly repin","CC BY-SA 4.0"]},
  {"id":"turku-burg","name":"Burg Turku","lat":60.43534,"lng":22.22862,"kat":"kultur","region":"Turku & Schären","text":"Mittelalterliche Burg an der Mündung des Aurajoki, größter erhaltener Bau dieser Art in Finnland.","museum":true,"prio":1,"std":1.5,"bild":["Turku_Castle_in_September_2024.jpg","Christian David","CC BY-SA 4.0"]},
  {"id":"naantali","name":"Naantali","lat":60.4675,"lng":22.0256,"kat":"kultur","region":"Turku & Schären","text":"Holzhausstadt am Meer mit Klosterkirche. Auf der Insel Kailo liegt die Muminwelt, im Sommer geöffnet.","prio":2,"std":2,"bild":["Naantali_old_town,_tourist_tram.jpg","Jari","CC BY 2.0"]},
  {"id":"scharenring","name":"Schärenringstraße","lat":60.185,"lng":21.91,"kat":"strasse","region":"Turku & Schären","text":"Rund 250 km über Inseln, Brücken und Fähren im Schärenmeer, auch als mehrtägige Radtour.","reisezeit":{"monate":[5,6,7,8,9],"text":"Alle Fähren fahren nur im Sommer"},"vogel":{"arten":"Seeadler, Eiderente, Fischadler","greif":true,"eule":false,"text":"Seeadler kreisen über den Fährstrecken","monate":[4,5,6,7,8]},"prio":1,"std":6,"bild":["Nauvo_Marina_Archipelago_sea.jpg","Mikasarkijarvi","CC0"]},
  {"id":"rauma","name":"Alt-Rauma","lat":61.12764,"lng":21.51409,"kat":"kultur","region":"Turku & Schären","text":"Rund 600 Holzhäuser in farbigen Reihen, noch immer bewohnt. UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Vanha_Rauma_vesitornista.jpg","kallerna","CC BY-SA 3.0"]},
  {"id":"olavinlinna","name":"Olavinlinna","lat":61.8639,"lng":28.89993,"kat":"kultur","region":"Seenland","text":"Wasserburg von 1475 auf einer Felseninsel in Savonlinna, im Juli Bühne der Opernfestspiele.","museum":true,"foto":{"zeit":"Abends","text":"Von der Uferpromenade, die Burg spiegelt sich im Wasser"},"prio":1,"std":1.5,"bild":["Olavinlinna_Savonlinna.jpg","Mikkoau","CC BY-SA 4.0"]},
  {"id":"punkaharju","name":"Punkaharju","lat":61.7561,"lng":29.38924,"kat":"natur","region":"Seenland","text":"Schmaler Höhenrücken der Eiszeit zwischen zwei Seen, sieben Kilometer lang, mit alter Straße unter Kiefern.","foto":{"zeit":"Sonnenuntergang","text":"Vom Rücken auf den Puruvesi"},"prio":1,"std":1.5,"bild":["Punkaharju_esker_between_Syvälahti_and_Laukanlahti_in_Savonlinna,_Southern_Savonia,_Finland,_2022_June.jpg","Ximonic (Simo Räsänen)","CC BY-SA 4.0"]},
  {"id":"linnansaari","name":"Nationalpark Linnansaari","lat":62.06022,"lng":28.58366,"kat":"tiere","region":"Seenland","text":"Inselwelt im Haukivesi, Heimat der Saimaa-Ringelrobbe, einer der seltensten Robben der Welt.","vogel":{"arten":"Fischadler, Prachttaucher","greif":true,"eule":false,"text":"Viele Fischadlerhorste auf den Inseln","monate":[5,6,7]},"tiere":{"arten":"Saimaa-Ringelrobbe","text":"Bootstouren ab Oravi und Rantasalmi, im Mai liegen die Tiere auf den Uferfelsen","monate":[5,6]},"bild":["Linnansaari_National_Park_20140725_01.jpg","Sino Yu","CC BY-SA 4.0"]},
  {"id":"pyynikki","name":"Aussichtsturm Pyynikki","lat":61.49638,"lng":23.73196,"kat":"natur","region":"Seenland","text":"Kieferbewachsener Kiesrücken in Tampere mit Aussichtsturm von 1929 und berühmten Donuts im Café.","prio":2,"std":1,"bild":["Pyynikki_observation_tower_on_5th_January_2016_1.jpg","Lauren Stevens","CC BY-SA 4.0"]},
  {"id":"rajaportti","name":"Rajaportin Sauna","lat":61.50211,"lng":23.71975,"kat":"baden","region":"Seenland","text":"Älteste noch betriebene öffentliche Sauna Finnlands, seit 1906 in Tampere.","geheim":true,"baden":{"typ":"Sauna","text":"Holzbefeuert, Abkühlen im Hof"},"prio":3,"std":2,"bild":["Rajaportin_sauna_Pispalassa_-_panoramio.jpg","Harri Hedman","CC BY 3.0"]},
  {"id":"repovesi","name":"Nationalpark Repovesi","lat":61.1649,"lng":26.8359,"kat":"natur","region":"Seenland","text":"Wilde Felsen und Seen mit Hängebrücke Lapinsalmi und Aussicht vom Olhavanvuori.","prio":2,"std":4,"bild":["Lapinsalmi_bridge_Repovesi_National_Park.jpg","Antti Leppänen","CC BY 4.0"]},
  {"id":"petajavesi","name":"Alte Kirche Petäjävesi","lat":62.25014,"lng":25.18393,"kat":"kultur","region":"Seenland","text":"Holzkirche von 1765, komplett aus Kiefernstämmen gezimmert. UNESCO-Welterbe.","reisezeit":{"monate":[6,7,8]},"prio":2,"std":1,"bild":["Petäjävesi_Old_Church_2018.jpg","Tiia Monto","CC BY-SA 4.0"]},
  {"id":"koli","name":"Koli","lat":63.09439,"lng":29.80886,"kat":"berg","region":"Karelien & Kuhmo","text":"Weiße Quarzitkuppen hoch über dem Pielinen, die berühmteste Aussicht Finnlands.","foto":{"zeit":"Sonnenaufgang","text":"Vom Ukko-Koli über die Inseln, im Herbst oft Nebel auf dem See"},"prio":1,"std":3,"bild":["Koli_National_Park,_Finland_(52176449527).jpg","Ninara","CC BY 2.0"]},
  {"id":"kuhmo-baeren","name":"Bärenansitz bei Kuhmo","lat":64.25483,"lng":30.37495,"kat":"tiere","region":"Karelien & Kuhmo","text":"Nahe der russischen Grenze übernachtet man in Fotohütten und wartet auf Braunbären, Wölfe und Vielfraße.","tipp":"Früh buchen, warme Kleidung mitnehmen. Mehrere Anbieter rund um Kuhmo und Suomussalmi.","vogel":{"arten":"Seeadler, Schwarzmilan","greif":true,"eule":false,"text":"Kommen tagsüber an dieselben Plätze","monate":[5,6,7,8]},"tiere":{"arten":"Braunbär, Wolf, Vielfraß","text":"Nachtansitz in Hütten am Moor, im Sommer hell genug zum Fotografieren","monate":[5,6,7,8,9]},"prio":1,"std":10,"bild":["Brown_bear_(Ursus_arctic),_Viiksimo,_Kainuu_region,_Finland_(50865628406).jpg","Frank Vassen","CC BY 2.0"]},
  {"id":"patvinsuo","name":"Nationalpark Patvinsuo","lat":63.11,"lng":30.7,"kat":"natur","region":"Karelien & Kuhmo","text":"Weite Moore mit Bohlenwegen und Sandstrand am See Suomunjärvi.","geheim":true,"vogel":{"arten":"Kranich, Singschwan, Fischadler","greif":true,"eule":false,"text":"Beobachtungstürme am Moor Teretinniemi","monate":[5,6]},"tiere":{"arten":"Braunbär, Biber, Elch","text":"Spuren häufiger als Begegnungen"},"prio":3,"std":4,"bild":["Patvinsuo_lintutornilta.JPG","ThePeter","Public domain"]},
  {"id":"valamo","name":"Kloster Neu-Valamo","lat":62.5612,"lng":28.79213,"kat":"kultur","region":"Karelien & Kuhmo","text":"Einziges orthodoxes Mönchskloster Finnlands, mit Museum und Klosterwein.","prio":3,"std":1.5,"bild":["New_Valamo_Monastery_main_church.jpg","Pertsaboy","CC BY-SA 3.0"]},
  {"id":"kvarken","name":"Kvarken-Archipel","lat":63.35792,"lng":21.29129,"kat":"kueste","region":"Westküste & Oulu","text":"Land, das nach der Eiszeit noch immer aus dem Meer steigt, fast einen Zentimeter pro Jahr. UNESCO-Naturerbe.","vogel":{"arten":"Seeadler, Eiderente, Gryllteiste","greif":true,"eule":false,"text":"Aussichtsturm Saltkaret in Svedjehamn","monate":[4,5,6]},"schauspiel":{"text":"Neue Inseln tauchen durch die Landhebung auf"},"prio":1,"std":3,"bild":["Svedjehamn_strandbodar_2020.jpg","LPfi","CC BY-SA 3.0"]},
  {"id":"hailuoto","name":"Hailuoto","lat":65.04005,"lng":24.56152,"kat":"kueste","region":"Westküste & Oulu","text":"Größte Insel im Bottnischen Meerbusen mit Dünen, Kiefern und Leuchtturm Marjaniemi.","reisezeit":{"monate":[5,6,7,8,9]},"prio":2,"std":4,"bild":["Marjaniemi_Hailuoto_20160803.jpg","Estormiz","CC0"]},
  {"id":"liminganlahti","name":"Liminganlahti","lat":64.82424,"lng":25.31061,"kat":"voegel","region":"Westküste & Oulu","text":"Eine der wichtigsten Vogelbuchten Finnlands, mit Besucherzentrum, Türmen und Hütten.","vogel":{"arten":"Seeadler, Rohrweihe, Wiesenweihe, Kornweihe, Sumpfohreule, Kranich","greif":true,"eule":true,"text":"Turm am Besucherzentrum, größte Trupps Ende April bis Mitte Mai","monate":[4,5,8,9]},"prio":1,"std":2.5,"bild":["Liminganlahti_Liminka_20170731.jpg","Estormiz","CC0"]},
  {"id":"oulu-eulen","name":"Eulenwälder bei Oulu","lat":65.05,"lng":25.6,"kat":"voegel","region":"Westküste & Oulu","text":"In den Wäldern um Oulu und Liminka führen lokale Guides zu Eulenrevieren.","tipp":"Nur mit Guide: Brutplätze sind empfindlich und werden nicht öffentlich genannt.","geheim":true,"vogel":{"arten":"Bartkauz, Habichtskauz, Sperlingskauz, Raufußkauz, Sperbereule","greif":false,"eule":true,"text":"Rufzeit im März und April, Brut im Mai und Juni","monate":[3,4,5,6]},"prio":2,"std":4,"bild":["Great_Grey_Owl_(155578418).jpg","Alastair Rae","CC BY-SA 2.0"]},
  {"id":"oulanka","name":"Oulanka und Kleine Bärenrunde","lat":66.27152,"lng":29.38092,"kat":"natur","region":"Kuusamo & Ruka","text":"Schluchten, Stromschnellen und Hängebrücken im Nationalpark. Die kleine Runde Pieni Karhunkierros ist 12 km lang.","foto":{"zeit":"Vormittags","text":"Mühle Myllykoski und Stromschnelle Jyrävä"},"prio":1,"std":4,"bild":["Myllykoski_(37023403785).jpg","Timo Newton-Syms","CC BY-SA 2.0"]},
  {"id":"kiutakongas","name":"Kiutaköngäs","lat":66.36776,"lng":29.32767,"kat":"wasserfall","region":"Kuusamo & Ruka","text":"Stromschnellen des Oulankajoki zwischen rötlichen Felswänden, kurzer Weg vom Besucherzentrum.","prio":2,"std":1,"bild":["Kiutaköngäs_rapids6.jpg","Ninara","CC BY 2.0"]},
  {"id":"riisitunturi","name":"Riisitunturi","lat":66.22305,"lng":28.55918,"kat":"berg","region":"Kuusamo & Ruka","text":"Fjell mit Hangmooren und im Winter dick vereisten Bäumen, den „Tykky“-Figuren.","schauspiel":{"text":"Bäume verschwinden unter schwerem Reif und Schnee","monate":[12,1,2]},"foto":{"zeit":"Sonnenaufgang","text":"Schneebäume im Januar und Februar, im Sommer kleine Moorseen"},"nacht":{"text":"Freier Blick nach Norden, kein Ort in der Nähe","monate":[9,10,11,12,1,2,3]},"prio":1,"std":3,"bild":["Riisitunturi_(39133827390).jpg","Timo Newton-Syms","CC BY-SA 2.0"]},
  {"id":"kuusamo-adler","name":"Adleransitz Kuusamo","lat":65.97,"lng":29.19,"kat":"voegel","region":"Kuusamo & Ruka","text":"Aus festen Fotohütten beobachtet man Steinadler am Winterfutterplatz und Fischadler beim Jagen.","tipp":"Nur mit lokalen Anbietern, Hütten vor Sonnenaufgang beziehen.","vogel":{"arten":"Steinadler, Fischadler, Habicht, Unglückshäher, Birkhuhn","greif":true,"eule":false,"text":"Steinadler am Ansitz im Winter, Fischadler am Fischteich im Sommer","monate":[10,11,12,1,2,3,5,6,7,8]},"prio":1,"std":8,"bild":["Maakotka_(Aquila_chrysaetos)_by_Jarkko_Järvinen.jpg","Jarkko Järvinen","CC BY-SA 2.0"]},
  {"id":"rovaniemi-arktikum","name":"Arktikum Rovaniemi","lat":66.50945,"lng":25.72906,"kat":"kultur","region":"Lappland","text":"Museum zur Arktis und zur Geschichte Lapplands, mit langem Glastunnel zum Fluss.","museum":true,"prio":1,"std":2,"bild":["Arktikum_Rovaniemi_2022-09-15_01.jpg","Leonhard Lenz","CC0"]},
  {"id":"napapiiri","name":"Weihnachtsmanndorf am Polarkreis","lat":66.54326,"lng":25.84583,"kat":"kultur","region":"Lappland","text":"Hier verläuft die Polarkreislinie, dazu ganzjährig Weihnachtsmann und Postamt.","prio":2,"std":1.5,"bild":["Santa_Claus_Village_(5306867729).jpg","Timo Newton-Syms","CC BY-SA 2.0"]},
  {"id":"ranua","name":"Wildpark Ranua","lat":65.94086,"lng":26.46341,"kat":"tiere","region":"Lappland","text":"Zoo mit arktischen Tieren an einem langen Bohlenweg durch den Wald.","vogel":{"arten":"Bartkauz, Schneeeule, Steinadler","greif":true,"eule":true,"text":"Volieren am Rundweg"},"tiere":{"arten":"Eisbär, Luchs, Vielfraß, Elch","text":"Große Gehege, gut für Porträts"},"prio":2,"std":2.5,"bild":["Moschusochsen_Ranua_Zoo.jpg","Matzedeluxe77","CC BY-SA 4.0"]},
  {"id":"pyha-luosto","name":"Pyhä-Luosto","lat":67.06,"lng":26.97,"kat":"berg","region":"Lappland","text":"Älteste Fjellkette Finnlands mit Schlucht Isokuru. In der Amethystmine Lampivaara darf man selbst graben.","prio":2,"std":4,"bild":["Pyhä-Luosto_National_Park.jpg","Timo_w2s","CC BY-SA 2.0"]},
  {"id":"pallas","name":"Pallastunturi","lat":68.04605,"lng":24.0625,"kat":"berg","region":"Lappland","text":"Baumlose Kuppen im Nationalpark mit der saubersten gemessenen Luft Europas. Wanderweg Hetta–Pallas über 55 km.","foto":{"zeit":"Abends im September","text":"Herbstfarben vom Taivaskero"},"nacht":{"text":"Offene Fjellhänge, kaum Licht","monate":[9,10,11,12,1,2,3]},"prio":1,"std":4,"bild":["Pallastunturi_from_the_east,_Kittilä,_Finland,_2019_January_-_2.jpg","Ximonic (Simo Räsänen)","CC BY-SA 3.0"]},
  {"id":"levi","name":"Levi","lat":67.8039,"lng":24.80015,"kat":"berg","region":"Lappland","text":"Eines der größten Skigebiete Finnlands, mit Rentierfarmen und Glas-Iglus in der Umgebung.","reisezeit":{"monate":[11,12,1,2,3,4]},"nacht":{"text":"Vom Fjell oberhalb der Pisten","monate":[9,10,11,12,1,2,3]},"prio":3,"std":3,"bild":["Gondola_in_Levi,_Finland.jpg","DanielMichaelPerry","CC0"]},
  {"id":"siida","name":"Siida Inari","lat":68.91088,"lng":27.0134,"kat":"kultur","region":"Lappland","text":"Museum der Sámi-Kultur und der Natur Nordlapplands mit Freilichtteil am Inarisee.","museum":true,"prio":1,"std":2,"bild":["Inari_-_Siida_-_20180725151949.jpg","Nemo bis","CC BY-SA 4.0"]},
  {"id":"inarisee","name":"Inarisee","lat":69.04045,"lng":27.7438,"kat":"kueste","region":"Lappland","text":"Drittgrößter See Finnlands mit über 3.000 Inseln, darunter die heilige Insel Ukonsaari.","foto":{"zeit":"Mitternacht im Juni","text":"Mitternachtssonne über den Inseln"},"nacht":{"text":"Weiter Himmel über dem Eis, sehr wenig Licht","monate":[9,10,11,12,1,2,3]},"prio":1,"std":3,"bild":["BoatInari1.jpg","Francisco M. Marzoa Alonso","CC BY-SA 2.5"]},
  {"id":"kiilopaa","name":"Kiilopää","lat":68.34144,"lng":27.50253,"kat":"berg","region":"Lappland","text":"Wanderstützpunkt am Nationalpark Urho Kekkonen mit Rauchsauna und Eisloch.","nacht":{"text":"Abseits von Orten, Fjell frei zugänglich","monate":[9,10,11,12,1,2,3]},"baden":{"typ":"Quelle","text":"Rauchsauna mit Bad im kalten Fjellbach"},"prio":2,"std":3,"bild":["Kiilopää_2011_1.jpg","Koothe","CC BY-SA 4.0"]},
  {"id":"kilpisjarvi-saana","name":"Saana bei Kilpisjärvi","lat":69.0437,"lng":20.85648,"kat":"berg","region":"Lappland","text":"Markanter Berg im „Arm“ Finnlands, 1.029 Meter hoch. Vom Gipfel sieht man Schweden und Norwegen.","reisezeit":{"monate":[6,7,8,9]},"foto":{"zeit":"Abends","text":"Von der Straße 21 über den See auf den Berg"},"nacht":{"text":"Trockenes Klima, oft klarer Himmel","monate":[9,10,11,12,1,2,3]},"prio":1,"std":4,"bild":["Saana_at_Kilpisjärvi,_2012_March.jpg","Ximonic (Simo Räsänen)","CC BY-SA 3.0"]},
  {"id":"utsjoki","name":"Tenotal bei Utsjoki","lat":69.908,"lng":27.028,"kat":"strasse","region":"Lappland","text":"Nördlichste Gemeinde Finnlands am Lachsfluss Teno. Die Straße nach Nuorgam folgt dem Fluss an der Grenze.","geheim":true,"vogel":{"arten":"Raufußbussard, Gerfalke, Merlin","greif":true,"eule":false,"text":"Hänge entlang der Straße","monate":[5,6,7]},"prio":3,"std":3,"bild":["Teno_River_in_Utsjoki_Finland.jpg","Ninara","CC BY 2.0"]}
 ]
});
