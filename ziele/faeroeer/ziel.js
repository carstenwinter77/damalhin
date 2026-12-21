// Reiseziel Färöer für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "faeroeer",
 "name": "Färöer",
 "land": "Färöer",
 "flagge": "🇫🇴",
 "untertitel": "Steilklippen, Wasserfälle ins Meer, Grasdächer und Papageitaucher",
 "zentrum": [
  62.05,
  -6.9
 ],
 "zoom": 9,
 "titelbild": "mulafossur",
 "zeitzone": "Atlantic/Faroe",
 "regionen": [
  "Vágar & Mykines",
  "Streymoy & Tórshavn",
  "Eysturoy",
  "Nordinseln",
  "Sandoy & Suðuroy"
 ],
 "planer": {
  "starts": [
   {
    "id": "fae",
    "name": "Flughafen Vágar",
    "lat": 62.0636,
    "lng": -7.2772
   },
   {
    "id": "torshavn",
    "name": "Fährhafen Tórshavn",
    "lat": 62.0094,
    "lng": -6.7662
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 6,
  "kmh": 50,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Mietwagen. Die Inseln sind durch Tunnel, auch unter dem Meer, verbunden. Mykines, Kalsoy und Suðuroy erreicht man per Fähre."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8
  ],
  "text": "Mai bis August: lange Tage, Papageitaucher brüten. Das Wetter wechselt ständig. Von September bis März sind die Nächte lang genug für Nordlichter.",
  "hinweise": {
   "6": "Kaum Dunkelheit",
   "7": "Vogelklippen bei Vestmanna voller Brutvögel",
   "9": "Nordlichter wieder möglich"
  }
 },
 "strassen": [
  {
   "name": "Landsverk – Straßen und Wetter",
   "url": "https://www.landsverk.fo/"
  },
  {
   "name": "Strandfaraskip Landsins – Fähren und Busse",
   "url": "https://www.ssl.fo/"
  },
  {
   "name": "Visit Faroe Islands – Wanderungen und Gebühren",
   "url": "https://visitfaroeislands.com/"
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
  "voegel": {
   "name": "Vögel",
   "c": "#8e5bb5"
  },
  "kultur": {
   "name": "Orte & Kultur",
   "c": "#a61e4d"
  }
 },
 "quellen": "Texte geprüft anhand der englischen und deutschen Wikipedia. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"mulafossur","name":"Múlafossur (Gásadalur)","lat":62.10974,"lng":-7.43601,"kat":"wasserfall","region":"Vágar & Mykines","text":"Über 30 m hoher Wasserfall, der beim Dorf Gásadalur ins Meer stürzt, etwa 11 km vom Flughafen Vágar.","foto":{"zeit":"Abend","text":"Vom Pfad südlich des Falls, das Dorf im Hintergrund"},"prio":1,"std":1,"bild":["Waterfall_at_Gasadalur,_Faroe_Islands.jpg","Felipe Tofani","CC BY-SA 2.0"]},
  {"id":"traelanipa","name":"Trælanípa und Sørvágsvatn","lat":62.0209,"lng":-7.23009,"kat":"kueste","region":"Vágar & Mykines","text":"Sørvágsvatn ist der größte See der Färöer und fließt über den Wasserfall Bøsdalafossur ins Meer. Von manchen Blickwinkeln scheint er hoch über dem Meer zu schweben; daneben ragt die Klippe Trælanípa auf.","foto":{"zeit":"Nachmittag","text":"Vom Rand der Trælanípa nach Norden über den See"},"prio":1,"std":3,"bild":["Sørvágsvatn_from_Trælanípa.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"bour","name":"Bøur","lat":62.08798,"lng":-7.37145,"kat":"kultur","region":"Vágar & Mykines","text":"Altes Dorf mit engen Gassen und einer Kirche von 1865, mit Blick auf die Felsinsel Tindhólmur und die Drangarnir.","foto":{"zeit":"Sonnenuntergang","text":"Auf Tindhólmur"},"prio":2,"std":0.75,"bild":["Bøur.Vágar.2.jpg","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"drangarnir","name":"Drangarnir","lat":62.0754,"lng":-7.41443,"kat":"kueste","region":"Vágar & Mykines","text":"Zwei Brandungspfeiler zwischen Tindhólmur und Vágar; der größere, Stóri Drangur, hat ein Felstor.","geheim":true,"bild":["Drangarnir_-_Flickr_-_Mike_J_Maguire.jpg","Mike Maguire","CC BY 2.0"]},
  {"id":"mykines","name":"Mykines","lat":62.10451,"lng":-7.60465,"kat":"voegel","region":"Vágar & Mykines","text":"Vogelinsel im Westen mit großen Kolonien von Papageitauchern und Basstölpeln. Eine 40 m lange Fußgängerbrücke führt zur Insel Mykineshólmur mit Leuchtturm von 1909; für die Papageitaucherkolonie wird eine Gebühr erhoben.","vogel":{"arten":"Papageitaucher, Basstölpel","greif":false,"eule":false,"text":"Tausende Papageitaucher haben ihre Bruthöhlen an den Grashängen über den Vogelklippen"},"bild":["Mykines_2022.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"torshavn","name":"Tórshavn und Tinganes","lat":62.00801,"lng":-6.76929,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Hauptstadt der Färöer. Auf der Halbinsel Tinganes tagte schon in der Wikingerzeit das Thing; heute sitzt hier die Landesregierung, viele Häuser stammen aus dem 16. und 17. Jahrhundert.","prio":1,"std":2,"bild":["Tinganes,_Tórshavn_2004.1.jpg","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"nationalmuseum","name":"Tjóðsavnið (Nationalmuseum)","lat":62.02967,"lng":-6.75828,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Nationalmuseum der Färöer in Tórshavn.","museum":true,"prio":2,"std":1.5,"bild":["Hoyviksgardur_2014.JPG","EileenSanda","CC BY-SA 4.0"]},
  {"id":"nordurlandahusid","name":"Norðurlandahúsið","lat":62.02205,"lng":-6.78465,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Nordisches Haus: Kulturzentrum für nordische und färöische Kultur, eröffnet 1983, mit 2.000 m² großem Grasdach.","prio":3,"std":1,"bild":["Nordens_Hus_pa_Faeroerne.jpg","Nordens Hus på Færøerne","CC BY 2.5 dk"]},
  {"id":"kirkjubour","name":"Kirkjubøur","lat":61.95371,"lng":-6.79341,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Wichtigste historische Stätte der Färöer: Ruine der Magnuskathedrale (um 1300), Olavskirche aus dem 12. Jahrhundert und der Hof Kirkjubøargarður aus dem 11. Jahrhundert.","museum":true,"prio":1,"std":1.5,"bild":["Faroe_Islands,_Streymoy,_Kirkjubøur_(1).jpg","Vincent van Zeijst","CC BY-SA 3.0"]},
  {"id":"nolsoy","name":"Nólsoy","lat":61.98545,"lng":-6.65314,"kat":"voegel","region":"Streymoy & Tórshavn","text":"Insel 4 km östlich von Tórshavn mit einer der größten Sturmschwalbenkolonien der Welt (50.000 Paare) und rund 30.000 Paaren Papageitauchern.","vogel":{"arten":"Sturmschwalbe, Papageitaucher, Gryllteiste","greif":false,"eule":false,"text":"Wichtiges Brutgebiet für Seevögel"},"bild":["Nólsoy_by_Maciej_Brencz_(1).jpg","Maciej Brencz","CC BY 2.0"]},
  {"id":"saksun","name":"Saksun","lat":62.24423,"lng":-7.17125,"kat":"kueste","region":"Streymoy & Tórshavn","text":"Dorf an einer Lagune, die seit einer Sturmflut um 1602 nur bei Flut mit kleinen Booten befahrbar ist. Die Kirche stand ursprünglich in Tjørnuvík und wurde 1858 hier neu errichtet.","tipp":"Für den Besuch der Lagune wird seit 2023 eine Gebühr verlangt.","foto":{"zeit":"Nachmittag","text":"Von oberhalb der Kirche über die Lagune"},"prio":1,"std":1.5,"bild":["Saksun,_Faroe_Islands.jpg","MiroRosa","CC BY-SA 4.0"]},
  {"id":"tjornuvik","name":"Tjørnuvík","lat":62.28951,"lng":-7.14917,"kat":"kueste","region":"Streymoy & Tórshavn","text":"Nördlichstes Dorf auf Streymoy, mit einem der seltenen Sandstrände der Färöer und Blick auf Risin und Kellingin. Einzige Zufahrt ist eine 5 km lange einspurige Straße.","baden":{"typ":"Meer","text":"Sandstrand"},"prio":2,"std":1,"bild":["Tjornuvik_from_Eidiskollur.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"fossa","name":"Fossá","lat":62.2511,"lng":-7.0775,"kat":"wasserfall","region":"Streymoy & Tórshavn","text":"Einer der höchsten Wasserfälle der Färöer, 140 m in zwei Stufen bis zum Meer, bei Haldarsvík.","prio":2,"std":0.5,"bild":["Haldórsvík,_Fossá_waterfall_2026_08.jpg","Pasztilla aka Attila Terbócs","CC BY-SA 4.0"]},
  {"id":"vestmanna","name":"Vestmanna-Vogelklippen","lat":62.15519,"lng":-7.17497,"kat":"voegel","region":"Streymoy & Tórshavn","text":"Von Vestmanna fahren Boote zu den Vogelklippen Vestmannabjørgini, wo im Juni und Juli Millionen Vögel brüten; bei ruhiger See fahren sie in Grotten hinein.","vogel":{"arten":"Seevögel","greif":false,"eule":false,"text":"Vom Boot unter den Klippen","monate":[6,7]},"prio":1,"std":2.5},
  {"id":"gjogv","name":"Gjógv","lat":62.32574,"lng":-6.94303,"kat":"kueste","region":"Eysturoy","text":"Dorf am Nordostende von Eysturoy, benannt nach einer 200 m langen, meergefüllten Schlucht, einem der Naturhäfen der Färöer.","foto":{"zeit":"Abend","text":"Vom Hang östlich der Schlucht in die Kluft und aufs Meer"},"prio":1,"std":1.5,"bild":["Gjógv,_Faroe_Islands.JPG","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"slaettaratindur","name":"Slættaratindur","lat":62.29672,"lng":-7.0132,"kat":"berg","region":"Eysturoy","text":"Höchster Berg der Färöer (880 m), zwischen Eiði, Gjógv und Funningur. Aufstieg in etwa drei Stunden ohne Kletterei; bei klarem Wetter sieht man über alle Inseln.","prio":2,"std":3,"bild":["Slættaratindur_summer_2018.jpg","Alexandar Vujadinovic","CC BY-SA 4.0"]},
  {"id":"risin-kellingin","name":"Risin og Kellingin","lat":62.3235,"lng":-7.10322,"kat":"kueste","region":"Eysturoy","text":"Zwei Brandungspfeiler vor der Nordküste von Eysturoy bei Eiði: der Riese (71 m) und die Hexe (68 m), nach einer alten Sage.","foto":{"zeit":"Sonnenuntergang","text":"Vom Parkplatz nördlich von Eiði nach Norden"},"prio":1,"std":0.5,"bild":["Risin_and_Kellingin.JPG","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"funningur","name":"Funningur","lat":62.28707,"lng":-6.96634,"kat":"kultur","region":"Eysturoy","text":"Dorf am Fuß des Slættaratindur mit einer Holzkirche von 1847, einer der zehn erhaltenen alten Holzkirchen der Färöer.","prio":3,"std":0.5,"bild":["Funningur_church_2022.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"klaksvik","name":"Klaksvík","lat":62.22549,"lng":-6.58378,"kat":"kultur","region":"Nordinseln","text":"Zweitgrößte Stadt der Färöer, auf Borðoy. In der Christianskirkjan von 1963 hängt ein altes Ruderboot unter dem Dach.","prio":2,"std":1.5,"bild":["Klaksvík_harbour.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"kallur","name":"Kallur (Kalsoy)","lat":62.37179,"lng":-6.8148,"kat":"kueste","region":"Nordinseln","text":"Leuchtturm an der Nordspitze von Kalsoy. Die Landschaft war Kulisse im Bond-Film „Keine Zeit zu sterben“.","tipp":"Kalsoy hat weder Brücke noch Tunnel zu anderen Inseln, die Fähre legt in Syðradalur an. Wer zu Fuß nach Norden geht, kommt durch vier unbeleuchtete Tunnel: Lampe mitnehmen.","foto":{"zeit":"Abend","text":"Vom Grat hinter dem Leuchtturm nach Norden"},"prio":1,"std":3,"bild":["Kallur_kalsoy_2.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"kopakonan","name":"Kópakonan (Mikladalur)","lat":62.33561,"lng":-6.76303,"kat":"kultur","region":"Nordinseln","text":"Statue der Robbenfrau (Kópakonan) am Ufer von Mikladalur, nach einer färöischen Sage.","prio":3,"std":0.5,"bild":["Mikladalur_(2019).jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"vidareidi","name":"Viðareiði und Enniberg","lat":62.3602,"lng":-6.53546,"kat":"kueste","region":"Nordinseln","text":"Nördlichster Ort der Färöer, Kirche von 1892. An der Nordküste steigt das Kap Enniberg 754 m aus dem Meer; im Sommer fahren Boote zu seiner Vogelkolonie.","vogel":{"arten":"Seevögel","greif":false,"eule":false,"text":"Bootsfahrten zum Enniberg im Sommer"},"prio":2,"std":1},
  {"id":"sandoy","name":"Sandoy","lat":61.83339,"lng":-6.72399,"kat":"natur","region":"Sandoy & Suðuroy","text":"Insel mit großem Sandstrand bei Sandur, als einzige der Färöer mit Dünen; seit Dezember 2023 durch einen Unterseetunnel angebunden.","baden":{"typ":"Meer","text":"Sandstrand bei Sandur"},"prio":3,"std":3,"bild":["Sandoy_aerial_2019_b.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"skuvoy","name":"Skúvoy","lat":61.76644,"lng":-6.82696,"kat":"voegel","region":"Sandoy & Suðuroy","text":"Kleine Insel, benannt nach den vielen Skuas, die Eindringlinge angreifen; wichtiges Brutgebiet für Eissturmvögel, Atlantiksturmtaucher und Sturmschwalben. Fähre ab Sandur.","geheim":true,"vogel":{"arten":"Skua, Eissturmvogel, Atlantiksturmtaucher, Sturmschwalbe","greif":false,"eule":false,"text":"Skuas greifen Eindringlinge an, Kopf schützen"},"bild":["Skúvoy,_Faroe_Islands.JPG","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"hvannhagi","name":"Hvannhagi","lat":61.57522,"lng":-6.82397,"kat":"kueste","region":"Sandoy & Suðuroy","text":"Bucht unter den Klippen von Suðuroy bei Tvøroyri.","geheim":true,"bild":["Hvannhagi_9.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"beinisvord","name":"Beinisvørð","lat":61.42308,"lng":-6.75541,"kat":"kueste","region":"Sandoy & Suðuroy","text":"469 m hohe Klippe zwischen Lopra und Sumba, die höchste auf Suðuroy. Früher seilten sich Männer aus Sumba hier ab, um Seevögel und Eier zu sammeln.","foto":{"zeit":"Abend","text":"Vom Hang über der Klippe, mit Abstand zur Kante"},"bild":["Beinisvord,_westcoast_of_suduroy,_faroe_islands.JPG","Erik Christensen","CC BY-SA 3.0"]}
 ]
});
