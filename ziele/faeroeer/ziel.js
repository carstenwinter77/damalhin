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
  "hinweis": "Rundreise mit dem Mietwagen. Die Inseln sind durch Tunnel, auch unter dem Meer, verbunden; für die großen Unterseetunnel zahlt man Maut. Mykines, Kalsoy und Suðuroy erreicht man per Fähre, für Mykines vorher buchen."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8
  ],
  "text": "Mai bis August: lange Tage, Papageitaucher, und die Fähren fahren öfter. Das Wetter wechselt ständig, Nebel ist häufig. Von September bis März gibt es Stürme, aber auch Nordlichter.",
  "hinweise": {
   "1": "Stürme, kurze Tage, Nordlichter",
   "5": "Papageitaucher kommen an",
   "6": "Fast keine Dunkelheit",
   "7": "Ólavsøka-Vorbereitung, Papageitaucher",
   "8": "Letzte Papageitaucher, Sturmschwalben auf Nólsoy",
   "9": "Nordlichter kehren zurück",
   "12": "Kurze Tage, Weihnachtsbeleuchtung in Tórshavn"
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"mulafossur","name":"Múlafossur (Gásadalur)","lat":62.10974,"lng":-7.43601,"kat":"wasserfall","region":"Vágar & Mykines","text":"Wasserfall, der vor dem kleinen Dorf Gásadalur direkt ins Meer stürzt.","foto":{"zeit":"Abend","text":"Vom Pfad südlich des Falls nach Norden, das Dorf im Hintergrund"},"prio":1,"std":1,"bild":["Waterfall_at_Gasadalur,_Faroe_Islands.jpg","Felipe Tofani","CC BY-SA 2.0"]},
  {"id":"traelanipa","name":"Trælanípa und Sørvágsvatn","lat":62.0209,"lng":-7.23009,"kat":"kueste","region":"Vágar & Mykines","text":"Der See Sørvágsvatn scheint über der Steilküste zu schweben; Wanderung zur Klippe Trælanípa und zum Fall Bøsdalafossur.","tipp":"Wandergebühr, Ticket vorab online.","foto":{"zeit":"Nachmittag","text":"Vom Rand der Trælanípa nach Norden über den See"},"prio":1,"std":3,"bild":["Sørvágsvatn_from_Trælanípa.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"bour","name":"Bøur","lat":62.08798,"lng":-7.37145,"kat":"kultur","region":"Vágar & Mykines","text":"Dorf mit Grasdachhäusern und Blick auf die Felsen Tindhólmur und Drangarnir.","foto":{"zeit":"Sonnenuntergang","text":"Vom Ortseingang auf Tindhólmur"},"prio":2,"std":0.75,"bild":["Bøur.Vágar.2.jpg","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"drangarnir","name":"Drangarnir","lat":62.0754,"lng":-7.41443,"kat":"kueste","region":"Vágar & Mykines","text":"Gewaltiges Felstor vor der Küste von Vágar, nur mit geführter Wanderung oder vom Boot aus.","geheim":true,"bild":["Drangarnir_-_Flickr_-_Mike_J_Maguire.jpg","Mike Maguire","CC BY 2.0"]},
  {"id":"mykines","name":"Mykines","lat":62.10451,"lng":-7.60465,"kat":"voegel","region":"Vágar & Mykines","text":"Vogelinsel im Westen mit Tausenden Papageitauchern am Weg zum Leuchtturm; nur per Fähre oder Hubschrauber.","reisezeit":{"monate":[5,6,7,8],"text":"Papageitaucher Mai bis August, Fähre nur im Sommer"},"vogel":{"arten":"Papageitaucher, Basstölpel, Eissturmvogel","greif":false,"eule":false,"text":"Papageitaucher direkt am Pfad, Basstölpel-Kolonie gegenüber auf Mykineshólmur; Gebühr und teils Guide nötig","monate":[5,6,7,8]},"bild":["Mykines_2022.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"torshavn","name":"Tórshavn und Tinganes","lat":62.00801,"lng":-6.76929,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Eine der kleinsten Hauptstädte der Welt; auf der Halbinsel Tinganes mit Grasdachhäusern tagt das Parlament seit der Wikingerzeit.","prio":1,"std":2,"bild":["Tinganes,_Tórshavn_2004.1.jpg","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"nationalmuseum","name":"Tjóðsavnið (Nationalmuseum)","lat":62.02967,"lng":-6.75828,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Färöisches Nationalmuseum mit dem Freilicht-Bauernhof Hoyvíksgarður.","museum":true,"prio":2,"std":1.5,"bild":["Hoyviksgardur_2014.JPG","EileenSanda","CC BY-SA 4.0"]},
  {"id":"nordurlandahusid","name":"Norðurlandahúsið","lat":62.02205,"lng":-6.78465,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Nordisches Haus: Konzert- und Kulturhaus mit Grasdach am Stadtrand.","prio":3,"std":1,"bild":["Nordens_Hus_pa_Faeroerne.jpg","Nordens Hus på Færøerne","CC BY 2.5 dk"]},
  {"id":"kirkjubour","name":"Kirkjubøur","lat":61.95371,"lng":-6.79341,"kat":"kultur","region":"Streymoy & Tórshavn","text":"Alter Bischofssitz mit der Ruine der Magnuskathedrale und einem bewohnten Holzhof aus dem 11. Jahrhundert.","museum":true,"prio":1,"std":1.5,"bild":["Faroe_Islands,_Streymoy,_Kirkjubøur_(1).jpg","Vincent van Zeijst","CC BY-SA 3.0"]},
  {"id":"nolsoy","name":"Nólsoy","lat":61.98545,"lng":-6.65314,"kat":"voegel","region":"Streymoy & Tórshavn","text":"Insel gegenüber Tórshavn mit einer der größten Sturmschwalbenkolonien der Welt.","vogel":{"arten":"Sturmschwalbe, Papageitaucher","greif":false,"eule":false,"text":"Nächtliche Führungen im Juli und August zur Kolonie","monate":[7,8]},"nacht":{"text":"Wenig Licht, Nordlicht über Tórshavn","monate":[9,10,11,12,1,2,3]},"bild":["Nólsoy_by_Maciej_Brencz_(1).jpg","Maciej Brencz","CC BY 2.0"]},
  {"id":"saksun","name":"Saksun","lat":62.24423,"lng":-7.17125,"kat":"kueste","region":"Streymoy & Tórshavn","text":"Grasdachkirche über einer Lagune, die man bei Ebbe bis zum Meer durchwandern kann.","tipp":"Bei Flut nicht in die Lagune, die Strömung ist stark.","foto":{"zeit":"Nachmittag","text":"Von oberhalb der Kirche über die Lagune"},"prio":1,"std":1.5,"bild":["Saksun,_Faroe_Islands.jpg","MiroRosa","CC BY-SA 4.0"]},
  {"id":"tjornuvik","name":"Tjørnuvík","lat":62.28951,"lng":-7.14917,"kat":"kueste","region":"Streymoy & Tórshavn","text":"Dorf in einer Bucht mit schwarzem Sand, gegenüber die Felsnadeln Risin und Kellingin.","nacht":{"text":"Dunkle Bucht ohne Licht nach Norden","monate":[9,10,11,12,1,2,3]},"baden":{"typ":"Meer","text":"Surfspot der Färöer, Wasser um 10 °C"},"prio":2,"std":1,"bild":["Tjornuvik_from_Eidiskollur.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"fossa","name":"Fossá","lat":62.242,"lng":-6.954,"kat":"wasserfall","region":"Streymoy & Tórshavn","text":"Höchster Wasserfall der Färöer, 140 m in zwei Stufen, direkt an der Straße.","prio":2,"std":0.5,"bild":["Haldórsvík,_Fossá_waterfall_2026_08.jpg","Pasztilla aka Attila Terbócs","CC BY-SA 4.0"]},
  {"id":"vestmanna","name":"Vestmanna-Vogelklippen","lat":62.15519,"lng":-7.17497,"kat":"voegel","region":"Streymoy & Tórshavn","text":"Bootsfahrt unter 600 m hohen Vogelklippen und in Grotten hinein.","reisezeit":{"monate":[5,6,7,8,9],"text":"Boote fahren meist Mai bis September"},"vogel":{"arten":"Papageitaucher, Trottellumme, Eissturmvogel, Tordalk","greif":false,"eule":false,"text":"Vom Boot unter den Klippen","monate":[5,6,7,8]},"prio":1,"std":2.5},
  {"id":"gjogv","name":"Gjógv","lat":62.32574,"lng":-6.94303,"kat":"kueste","region":"Eysturoy","text":"Dorf an einer schmalen Felsschlucht, die als Naturhafen dient.","foto":{"zeit":"Abend","text":"Vom Hang östlich der Schlucht in die Kluft und aufs Meer"},"nacht":{"text":"Abgelegen am Nordende, wenig Licht","monate":[9,10,11,12,1,2,3]},"prio":1,"std":1.5,"bild":["Gjógv,_Faroe_Islands.JPG","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"slaettaratindur","name":"Slættaratindur","lat":62.29672,"lng":-7.0132,"kat":"berg","region":"Eysturoy","text":"Höchster Berg der Färöer (880 m); bei klarer Sicht sieht man alle Inseln. Weg ab dem Pass zwischen Eiði und Funningur.","reisezeit":{"monate":[6,7,8]},"prio":2,"std":3,"bild":["Slættaratindur_summer_2018.jpg","Alexandar Vujadinovic","CC BY-SA 4.0"]},
  {"id":"risin-kellingin","name":"Risin og Kellingin","lat":62.3235,"lng":-7.10322,"kat":"kueste","region":"Eysturoy","text":"Zwei Felsnadeln vor Eysturoy, der Sage nach versteinerte Trolle.","foto":{"zeit":"Sonnenuntergang","text":"Vom Parkplatz nördlich von Eiði nach Norden"},"prio":1,"std":0.5,"bild":["Risin_and_Kellingin.JPG","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"funningur","name":"Funningur","lat":62.28707,"lng":-6.96634,"kat":"kultur","region":"Eysturoy","text":"Dorf mit einer der ältesten Holzkirchen der Inseln am Ende eines Fjords.","prio":3,"std":0.5,"bild":["Funningur_church_2022.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"klaksvik","name":"Klaksvík","lat":62.22549,"lng":-6.58378,"kat":"kultur","region":"Nordinseln","text":"Zweitgrößte Stadt und Fischereihafen; in der Christianskirkja hängt ein Boot unter der Decke.","prio":2,"std":1.5,"bild":["Klaksvík_harbour.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"kallur","name":"Kallur (Kalsoy)","lat":62.37179,"lng":-6.8148,"kat":"kueste","region":"Nordinseln","text":"Leuchtturm auf Kalsoy, Wanderung über einen Grat mit Blick auf die steilen Nordklippen.","tipp":"Fähre ab Klaksvík, Wandergebühr; bei Wind und Nebel gefährlich.","foto":{"zeit":"Abend","text":"Vom Grat hinter dem Leuchtturm nach Norden"},"prio":1,"std":3,"bild":["Kallur_kalsoy_2.jpg","Ekrem Canli","CC BY-SA 4.0"]},
  {"id":"kopakonan","name":"Kópakonan (Mikladalur)","lat":62.33561,"lng":-6.76303,"kat":"kultur","region":"Nordinseln","text":"Bronzestatue der Robbenfrau am Ufer von Mikladalur, nach einer färöischen Sage.","prio":3,"std":0.5,"bild":["Mikladalur_(2019).jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"vidareidi","name":"Viðareiði und Enniberg","lat":62.3602,"lng":-6.53546,"kat":"kueste","region":"Nordinseln","text":"Nördlichstes Dorf; darüber steigt die Vogelklippe Enniberg fast 750 m aus dem Meer.","vogel":{"arten":"Papageitaucher, Eissturmvogel","greif":false,"eule":false,"text":"Vom Boot unter dem Enniberg im Sommer","monate":[5,6,7,8]},"nacht":{"text":"Nordspitze der Inseln, kaum Licht","monate":[9,10,11,12,1,2,3]},"prio":2,"std":1},
  {"id":"sandoy","name":"Sandoy","lat":61.83339,"lng":-6.72399,"kat":"natur","region":"Sandoy & Suðuroy","text":"Sanfte Insel mit Sandstrand und Seen, seit 2023 durch einen Unterseetunnel erreichbar.","baden":{"typ":"Meer","text":"Sandstrand bei Sandur"},"prio":3,"std":3,"bild":["Sandoy_aerial_2019_b.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"skuvoy","name":"Skúvoy","lat":61.76644,"lng":-6.82696,"kat":"voegel","region":"Sandoy & Suðuroy","text":"Kleine Insel mit Kolonien von Skuas und Papageitauchern; Fähre ab Sandoy.","geheim":true,"vogel":{"arten":"Skua, Papageitaucher, Trottellumme","greif":false,"eule":false,"text":"Skuas verteidigen ihre Nester im Sturzflug, Mütze tragen","monate":[5,6,7,8]},"bild":["Skúvoy,_Faroe_Islands.JPG","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"hvannhagi","name":"Hvannhagi","lat":61.57522,"lng":-6.82397,"kat":"kueste","region":"Sandoy & Suðuroy","text":"Grüne Bucht unter den Klippen von Suðuroy, steiler Pfad ab Tvøroyri.","geheim":true,"bild":["Hvannhagi_9.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"beinisvord","name":"Beinisvørð","lat":61.42308,"lng":-6.75541,"kat":"kueste","region":"Sandoy & Suðuroy","text":"470 m hohe Steilküste im Süden von Suðuroy mit weitem Blick aufs Meer.","vogel":{"arten":"Papageitaucher, Eissturmvogel, Basstölpel","greif":false,"eule":false,"text":"Am Rand der Klippe, mit Abstand zur Kante","monate":[5,6,7,8]},"foto":{"zeit":"Abend","text":"Vom Klippenrand nach Norden die Küste entlang"},"bild":["Beinisvord,_westcoast_of_suduroy,_faroe_islands.JPG","Erik Christensen","CC BY-SA 3.0"]}
 ]
});
