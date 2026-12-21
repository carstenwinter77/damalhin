// Reiseziel Estland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "estland",
 "name": "Estland",
 "land": "Estland",
 "flagge": "🇪🇪",
 "untertitel": "Moore mit Bohlenwegen, Ostseeinseln, Bären und eine Hansestadt",
 "zentrum": [
  58.7,
  25.3
 ],
 "zoom": 7,
 "titelbild": "tallinn",
 "zeitzone": "Europe/Tallinn",
 "nordlicht": true,
 "regionen": [
  "Tallinn & Norden",
  "Westen & Matsalu",
  "Saaremaa & Hiiumaa",
  "Osten & Peipussee",
  "Süden"
 ],
 "planer": {
  "starts": [
   {
    "id": "tll",
    "name": "Tallinn, Hafen und Flughafen",
    "lat": 59.443,
    "lng": 24.77
   },
   {
    "id": "valga",
    "name": "Grenze bei Valga",
    "lat": 57.776,
    "lng": 26.03
   },
   {
    "id": "ikla",
    "name": "Grenze bei Ikla",
    "lat": 57.873,
    "lng": 24.38
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 7,
  "kmh": 70,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Saaremaa und Hiiumaa kommt die Fähre dazu, die der Planer nicht berechnet."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September. Im Juni sind die Nächte fast taghell, Für den Vogelzug eignen sich April, Mai, September und Oktober.",
  "hinweise": {
   "1": "Kurze Tage, Schnee und Eis",
   "4": "„Fünfte Jahreszeit“: Hochwasser in Soomaa, Zugvögel",
   "5": "Meeresenten ziehen an Põõsaspea vorbei",
   "6": "Weiße Nächte, Johannisfest",
   "9": "Kranichrast in Matsalu",
   "12": "Weihnachtsmarkt in Tallinn"
  }
 },
 "strassen": [
  {
   "name": "Tark Tee – Straßenzustand",
   "url": "https://tarktee.ee/"
  },
  {
   "name": "Estnischer Wetterdienst – Warnungen",
   "url": "https://www.ilmateenistus.ee/"
  },
  {
   "name": "Fähren nach Saaremaa und Hiiumaa",
   "url": "https://www.praamid.ee/"
  }
 ],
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"tallinn","name":"Tallinn: Altstadt","lat":59.43858,"lng":24.74102,"kat":"kultur","region":"Tallinn & Norden","text":"Alte Hansestadt und eine der am besten erhaltenen mittelalterlichen Städte Europas. UNESCO-Welterbe.","prio":1,"std":4,"bild":["View_to_Tallinna_vanalinn_from_Patkuli_vaateplats_in_Tallinn,_Estonia,_2015_August.jpg","Simo Räsänen","CC BY-SA 4.0"]},
  {"id":"kadriorg","name":"Schloss Kadriorg & Kumu","lat":59.43847,"lng":24.79102,"kat":"kultur","region":"Tallinn & Norden","text":"Barockschloss von 1718 bis 1725 mit ausländischer Kunst. Nahebei liegt das Kumu mit estnischer Kunst ab dem 18. Jahrhundert, eines der größten Kunstmuseen Nordeuropas.","museum":true,"prio":2,"std":3,"bild":["Tallinn_asv2022-04_img18_Kadriorg_Palace.jpg","A.Savin","FAL"]},
  {"id":"lennusadam","name":"Wasserflugzeughafen Tallinn","lat":59.45172,"lng":24.73844,"kat":"kultur","region":"Tallinn & Norden","text":"Außenstelle des Estnischen Meeresmuseums in einem alten Hangar. Hier liegen historische Schiffe und das U-Boot Lembit.","museum":true,"prio":1,"std":2.5,"bild":["Lennusadam_2015.jpg","Hiiumaa mudeliklubi","CC BY-SA 4.0"]},
  {"id":"viru-moor","name":"Viru-Hochmoor","lat":59.47124,"lng":25.65977,"kat":"natur","region":"Tallinn & Norden","text":"Hochmoor von 235 Hektar im Lahemaa-Nationalpark, dem größten Nationalpark Estlands.","vogel":{"arten":"Birkhuhn, Bruchwasserläufer, Baumfalke","greif":true,"eule":false,"monate":[4,5,6]},"prio":1,"std":2.5,"bild":["Viru_Bog,_Parque_Nacional_Lahemaa,_Estonia,_2012-08-12,_DD_60.JPG","Diego Delso","CC BY-SA 3.0"]},
  {"id":"palmse","name":"Gutshof Palmse","lat":59.51238,"lng":25.95479,"kat":"kultur","region":"Tallinn & Norden","text":"Gutshof im Lahemaa-Nationalpark, der von 1676 bis 1919 der Familie von der Pahlen gehörte. Mit dem Bau des Herrenhauses wurde 1697 begonnen.","museum":true,"prio":2,"std":1.5,"bild":["Palmse_mõis_(by_Pudelek).JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0 ee"]},
  {"id":"kaesmu","name":"Käsmu","lat":59.60355,"lng":25.92099,"kat":"kueste","region":"Tallinn & Norden","text":"Küstendorf im Lahemaa-Nationalpark mit einem Meeresmuseum, 1524 zum ersten Mal erwähnt.","prio":2,"std":2,"bild":["Käsmu_sadam_2015.jpg","Hiiumaamudeliklubi","CC BY-SA 4.0"]},
  {"id":"jaegala","name":"Jägala-Wasserfall","lat":59.44984,"lng":25.17856,"kat":"wasserfall","region":"Tallinn & Norden","text":"Größter natürlicher Wasserfall Estlands, etwa 50 Meter breit und 8 Meter hoch.","schauspiel":{"text":"Im Frühjahr können bis zu 200 Kubikmeter Wasser je Sekunde hinabstürzen.","monate":[3,4]},"prio":2,"std":1,"bild":["Jägala_juga,_Jõelähtme,_Estonia,_2012-08-12,_DD_36.JPG","Diego Delso","CC BY-SA 3.0"]},
  {"id":"paldiski","name":"Pakri-Klippen bei Paldiski","lat":59.38742,"lng":24.03771,"kat":"kueste","region":"Tallinn & Norden","text":"Kalksteinküste des Baltischen Klint bei Paldiski mit einem Leuchtturm.","vogel":{"arten":"Gryllteiste, Eisente","greif":false,"eule":false,"monate":[3,4,5]},"prio":2,"std":1.5,"bild":["Pakri_lighthouse_and_Pakri_old_lighthouse.jpg","Radosław Botev","CC BY 3.0 pl"]},
  {"id":"rummu","name":"Steinbruch Rummu","lat":59.22674,"lng":24.21605,"kat":"natur","region":"Tallinn & Norden","text":"Mit Wasser gefüllter Steinbruch neben dem früheren Gefängnis Murru.","prio":2,"std":2,"bild":["Rummu_karjäär1.jpg","Ivar Leidus","CC BY-SA 3.0"]},
  {"id":"poosaspea","name":"Kap Põõsaspea","lat":59.22927,"lng":23.50752,"kat":"voegel","region":"Westen & Matsalu","text":"Landspitze an der Nordwestküste Estlands, an der viele Meeresenten vorbeiziehen.","geheim":true,"vogel":{"arten":"Trauerente, Eisente, Prachttaucher, Schmarotzerraubmöwe","greif":false,"eule":false,"monate":[4,5,9,10]},"prio":1,"std":3,"bild":["Põõsaspea_neem..JPG","Neeme Sihv","CC BY-SA 4.0"]},
  {"id":"haapsalu","name":"Haapsalu","lat":58.94702,"lng":23.53947,"kat":"kultur","region":"Westen & Matsalu","text":"Kurort mit einer Bischofsburg. Ihre Kirche ist die größte einschiffige Estlands. In die Schlammbäder kam auch die Zarenfamilie Romanow.","vogel":{"arten":"Singschwan, Reiherente, Rohrweihe","greif":true,"eule":false,"monate":[4,5,10]},"prio":2,"std":2.5,"bild":["Piiskopilinnus_28.05.2013.JPG","RitaHe1962","CC BY-SA 3.0 ee"]},
  {"id":"matsalu","name":"Matsalu-Nationalpark: Keemu und Haeska","lat":58.7455,"lng":23.6742,"kat":"voegel","region":"Westen & Matsalu","text":"Eines der wichtigsten Feuchtgebiete Europas für Vögel, 282 Arten wurden gezählt.","vogel":{"arten":"Seeadler, Kranich, Weißwangengans, Rohrweihe","greif":true,"eule":false,"monate":[4,5,9,10]},"schauspiel":{"text":"Im Herbst ziehen etwa 300.000 Wasservögel durch, dazu ist hier der größte Herbstrastplatz des Kranichs in Europa.","monate":[9,10]},"tiere":{"arten":"Elch, Wildschwein","monate":[4,5]},"prio":1,"std":5,"bild":["Haeska_linnutorn.JPG","Olev Mihkelmaa , olev.ee","CC BY-SA 3.0"]},
  {"id":"paernu","name":"Pärnu-Strand","lat":58.37388,"lng":24.49649,"kat":"baden","region":"Westen & Matsalu","text":"Sandstrand im Seebad Pärnu, das seit 1838 Badeort ist.","baden":{"typ":"Meer"},"prio":2,"std":2.5,"bild":["Pärnu_beach_2023.jpg","Matpaver","CC BY-SA 4.0"]},
  {"id":"soomaa","name":"Soomaa: Riisa-Moor","lat":58.48823,"lng":24.982,"kat":"natur","region":"Westen & Matsalu","text":"Nationalpark seit 1993, 390 Quadratkilometer groß. Der Name bedeutet „Land der Moore“.","vogel":{"arten":"Habichtskauz, Schreiadler, Auerhuhn","greif":true,"eule":true,"monate":[4,5]},"schauspiel":{"text":"Im Frühjahr treten die Flüsse über die Ufer und überschwemmen Wiesen, Wälder und Straßen.","monate":[3,4]},"tiere":{"arten":"Biber, Elch","monate":[4,5,6,7,8,9]},"prio":1,"std":4,"bild":["Öördi_raba.jpg","Ivar Leidus","CC BY-SA 3.0"]},
  {"id":"kuressaare","name":"Bischofsburg Kuressaare","lat":58.2469,"lng":22.47957,"kat":"kultur","region":"Saaremaa & Hiiumaa","text":"Burg der Bischöfe auf Saaremaa, ab den 1380er-Jahren erwähnt.","museum":true,"bild":["Kuressaare_linnus_idast_suvel_2014.jpg","MinuHiiumaa","CC BY-SA 3.0 ee"]},
  {"id":"kaali","name":"Meteoritenkrater Kaali","lat":58.37121,"lng":22.66478,"kat":"natur","region":"Saaremaa & Hiiumaa","text":"Gruppe von neun Meteoritenkratern auf Saaremaa. Der Einschlag liegt etwa 3.500 Jahre zurück, im größten Krater steht ein runder See.","bild":["Kaali_crater_from_the_south.jpg","Ymblanter","CC BY-SA 4.0"]},
  {"id":"panga","name":"Panga-Klippe","lat":58.5702,"lng":22.28803,"kat":"kueste","region":"Saaremaa & Hiiumaa","text":"Höchste Klippe von Saaremaa und Muhu, etwa 20 Meter hoch.","bild":["Panga_pank_2.jpg","Mats Volberg","CC BY-SA 3.0"]},
  {"id":"soerve","name":"Halbinsel Sõrve","lat":57.90982,"lng":22.05536,"kat":"voegel","region":"Saaremaa & Hiiumaa","text":"Halbinsel, die bis zu 30 Kilometer weit ins Meer ragt, mit einem Leuchtturm an der Südspitze von Saaremaa.","vogel":{"arten":"Sperber, Wespenbussard, Prachttaucher","greif":true,"eule":false,"monate":[4,5,8,9,10]},"bild":["Sõrve_tuletorn_2013.jpg","Ruta Badina","CC BY-SA 3.0"]},
  {"id":"vilsandi","name":"Vilsandi-Nationalpark","lat":58.38287,"lng":21.81272,"kat":"tiere","region":"Saaremaa & Hiiumaa","text":"Nationalpark, der aus einem Vogelschutzgebiet von 1910 entstand. 247 Vogelarten wurden gezählt.","vogel":{"arten":"Eiderente, Seeadler, Weißwangengans, Scheckente","greif":true,"eule":false,"text":"Scheckenten von Dezember bis März, Weißwangengänse ab April.","monate":[1,2,3,4,5,6]},"tiere":{"arten":"Kegelrobbe","monate":[4,5,6]},"bild":["Vilsandi_lighthouse_before_storm_in_July.jpg","TormiTuulik","CC BY-SA 4.0"]},
  {"id":"angla","name":"Windmühlen von Angla","lat":58.52548,"lng":22.70027,"kat":"kultur","region":"Saaremaa & Hiiumaa","text":"Alte Holzwindmühlen im Dorf Angla auf Saaremaa.","bild":["Angla_tuulikud_Saaremaal.jpg","Abrget47j","CC BY-SA 3.0 ee"]},
  {"id":"koepu","name":"Leuchtturm Kõpu","lat":58.91596,"lng":22.19966,"kat":"kultur","region":"Saaremaa & Hiiumaa","text":"Leuchtturm auf Hiiumaa, der seit 1531 leuchtet. Er ist 37,7 Meter hoch, sein Licht steht 103,6 Meter über dem Meer.","bild":["Kõpu_tuletorn_Hiiumaal.jpg","Abrget47j","CC BY-SA 3.0 ee"]},
  {"id":"alutaguse","name":"Alutaguse: Bärenhütte","lat":59.10101,"lng":27.31056,"kat":"tiere","region":"Osten & Peipussee","text":"Nationalpark seit 2018. 54 Prozent der Fläche sind Moore, 42 Prozent Wald.","vogel":{"arten":"Habichtskauz, Sperlingskauz, Auerhuhn","greif":false,"eule":true,"monate":[3,4,5]},"tiere":{"arten":"Braunbär, Elch, Marderhund","monate":[4,5,6]},"prio":1,"std":10,"bild":["Selisoo_raba,_Ida-Virumaa.JPG","Aime Pae","CC BY-SA 3.0"]},
  {"id":"valaste","name":"Valaste-Wasserfall","lat":59.44384,"lng":27.3351,"kat":"wasserfall","region":"Osten & Peipussee","text":"Höchster Wasserfall Estlands mit 30,5 Metern.","prio":2,"std":1,"bild":["Valaste_waterfall,_June_2010,_2.jpg","Hannu","Public domain"]},
  {"id":"narva","name":"Hermannsfeste Narva","lat":59.37556,"lng":28.20043,"kat":"kultur","region":"Osten & Peipussee","text":"Um 1256 von Dänen gegründete Burg, seit 1346 beim Deutschen Orden. Gegenüber steht am russischen Ufer die Festung Iwangorod.","museum":true,"prio":2,"std":2,"bild":["Narva_asv2022-04_img09_Castle.jpg","A.Savin","FAL"]},
  {"id":"peipus","name":"Peipussee: Zwiebelstraße","lat":58.55269,"lng":27.21558,"kat":"kueste","region":"Osten & Peipussee","text":"Dörfer russischer Altgläubiger am fünftgrößten See Europas. Weil sie am Straßenrand Zwiebeln verkaufen, heißt die Strecke Zwiebelstraße.","geheim":true,"vogel":{"arten":"Seeadler","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9,10]},"prio":2,"std":3,"bild":["Tiheda_tänavküla_ja_laululava_2022._aasta_juulis.jpg","Sillerkiil","CC BY-SA 4.0"]},
  {"id":"tartu","name":"Tartu","lat":58.38,"lng":26.72178,"kat":"kultur","region":"Süden","text":"Universitätsstadt, die Universität besteht seit 1632. Im Zentrum liegt der Rathausplatz.","prio":1,"std":3.5,"bild":["Tartu_Town_Hall_2015.jpg","Cayambe","CC BY-SA 4.0"]},
  {"id":"erm","name":"Estnisches Nationalmuseum","lat":58.3958,"lng":26.74641,"kat":"kultur","region":"Süden","text":"Museum zur Geschichte und Kultur Estlands, 1909 gegründet.","museum":true,"prio":1,"std":3,"bild":["Estonian_National_Museum,_Tartu_(54197975213).jpg","Ninara","CC BY 2.0"]},
  {"id":"ilmatsalu","name":"Flusswiesen Ilmatsalu und Kärevere","lat":58.44405,"lng":26.46296,"kat":"voegel","region":"Süden","text":"Auwiesen am Rand von Alam-Pedja, dem größten Naturschutzgebiet Estlands mit 342 Quadratkilometern.","geheim":true,"vogel":{"arten":"Doppelschnepfe, Schreiadler","greif":true,"eule":false,"monate":[4,5,6]},"prio":1,"std":3,"bild":["Alam-Pedja,_2010-11.jpg","Hannu","Public domain"]},
  {"id":"taevaskoda","name":"Taevaskoda","lat":58.10782,"lng":27.04991,"kat":"natur","region":"Süden","text":"Felswände aus Sandstein aus der Zeit des Devons am Fluss Ahja.","vogel":{"arten":"Eisvogel, Zwergschnäpper","greif":false,"eule":false,"monate":[5,6]},"prio":2,"std":2,"bild":["Suur_Taevaskoda_2019.jpg","Geonarva","CC BY-SA 4.0"]},
  {"id":"suur-munamaegi","name":"Suur Munamägi","lat":57.71401,"lng":27.05997,"kat":"berg","region":"Süden","text":"Höchster Berg des Baltikums mit 318 Metern, auf dem Gipfel steht ein Aussichtsturm.","prio":2,"std":1.5,"bild":["Suur_Munamägi_tower_-_panoramio.jpg","Guntars Mednis","CC BY-SA 3.0"]},
  {"id":"piusa","name":"Sandhöhlen von Piusa","lat":57.84151,"lng":27.46743,"kat":"natur","region":"Süden","text":"Höhlen, die ab 1922 beim Abbau von Sand entstanden. Heute sind sie zum Schutz der Fledermäuse Naturschutzgebiet.","tiere":{"arten":"Fledermäuse"},"prio":3,"std":1.5,"bild":["Piusa_koopad_2011_09.jpg","Vaido Otsar","CC BY-SA 3.0"]}
 ]
});
