// Reiseziel Zypern für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "zypern",
 "name": "Zypern",
 "land": "Zypern",
 "flagge": "🇨🇾",
 "untertitel": "Flamingos, antike Städte, Troodos und Meeresschildkröten",
 "zentrum": [
  35.05,
  33.2
 ],
 "zoom": 9,
 "titelbild": "petra-tou-romiou",
 "zeitzone": "Asia/Nicosia",
 "regionen": [
  "Paphos & Akamas",
  "Limassol & Troodos",
  "Larnaka & Osten",
  "Nikosia",
  "Norden"
 ],
 "planer": {
  "starts": [
   {
    "id": "lca",
    "name": "Flughafen Larnaka",
    "lat": 34.8751,
    "lng": 33.6249
   },
   {
    "id": "pfo",
    "name": "Flughafen Paphos",
    "lat": 34.718,
    "lng": 32.4857
   }
  ],
  "minTage": 2,
  "maxTage": 12,
  "standardTage": 6,
  "kmh": 60,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Der Norden der Insel gehört faktisch nicht zur Republik Zypern: Für Mietwagen und Versicherung dort vorher beim Anbieter nachfragen."
 },
 "reisezeit": {
  "monate": [
   3,
   4,
   5,
   10,
   11
  ],
  "text": "März bis Mai sowie Oktober und November. Flamingos überwintern an den Salzseen.",
  "hinweise": {
   "1": "Flamingos an den Salzseen von Larnaka und Limassol",
   "4": "Vogelzug und Wildblumen",
   "8": "Sehr heiß"
  }
 },
 "strassen": [
  {
   "name": "Straßenzustand, Polizei Zypern",
   "url": "https://www.police.gov.cy/"
  },
  {
   "name": "Wetterdienst – Warnungen",
   "url": "https://www.dom.org.cy/"
  },
  {
   "name": "Auswärtiges Amt – Reisehinweise",
   "url": "https://www.auswaertiges-amt.de/de/service/laender/zypern-node"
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
  },
  "baden": {
   "name": "Baden & Thermen",
   "c": "#0c8fb5"
  }
 },
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: Wikipedia und Wikidata, teils © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"nea-paphos","name":"Paphos: Archäologischer Park","lat":34.76,"lng":32.407,"kat":"kultur","region":"Paphos & Akamas","text":"Antike Stadt vom Ende des 4. Jahrhunderts vor Christus und lange Hauptstadt der Insel. Berühmt sind die großen Bodenmosaike. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Paphos_panorama_-_Cyprus_-_3_May_2015.jpg","Sergey Galyonkin from Kyiv, Ukraine","CC BY-SA 2.0"]},
  {"id":"koenigsgraeber","name":"Paphos: Königsgräber","lat":34.775,"lng":32.4069,"kat":"kultur","region":"Paphos & Akamas","text":"Unterirdische Gräber, ab dem 4. Jahrhundert vor Christus in den Fels gehauen. Manche haben Säulen wie die Häuser der Lebenden. UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Tombs_of_the_Kings_(Paphos).jpg","Mgiganteus1 at the English-language Wikipedia","CC BY-SA 3.0"]},
  {"id":"paphos-burg","name":"Paphos: Hafenburg","lat":34.7536,"lng":32.4069,"kat":"kultur","region":"Paphos & Akamas","text":"Burg am Hafen aus der Mitte des 13. Jahrhunderts.","baden":{"typ":"Meer"},"prio":2,"std":0.5,"bild":["Fort_pafos.jpg","unbekannt","CC BY-SA 2.5"]},
  {"id":"petra-tou-romiou","name":"Petra tou Romiou","lat":34.6635,"lng":32.627,"kat":"kueste","region":"Paphos & Akamas","text":"„Felsen der Aphrodite“ an der Küstenstraße. Hier soll die Göttin aus dem Meeresschaum geboren worden sein.","baden":{"typ":"Meer"},"prio":1,"std":1,"bild":["Roca_de_Afrodita,_Chipre,_2021-12-10,_DD_65.jpg","Diego Delso","CC BY-SA 4.0"]},
  {"id":"akamas","name":"Akamas-Halbinsel","lat":35.04,"lng":32.32,"kat":"natur","region":"Paphos & Akamas","text":"Schwer zugängliche Halbinsel im Nordwesten mit vielen Pflanzen und Tieren. An zwei Stränden legen Meeresschildkröten ihre Eier ab.","tipp":"Strände mit Schildkrötennestern nachts nicht betreten und die Schutzkäfige nicht berühren.","vogel":{"arten":"Eleonorenfalke, Zypernsteinschmätzer, Zyperngrasmücke, Blauracke","greif":true,"eule":false,"monate":[4,5]},"prio":1,"std":5,"bild":["View_from_Moutti_Tis_Sotiras,_Akamas_Paninsula,_Cyprus.jpg","Michal Klajban","CC BY-SA 4.0"]},
  {"id":"kourion","name":"Kourion","lat":34.6642,"lng":32.8877,"kat":"kultur","region":"Limassol & Troodos","text":"Antike Stadt an der Südwestküste mit griechischem Theater. Im 4. Jahrhundert zerstörten sie mehrere Erdbeben.","vogel":{"arten":"Blauracke, Zypernsteinschmätzer, Wanderfalke","greif":true,"eule":false,"monate":[4,9]},"prio":1,"std":2.5,"bild":["Episkopi_01-2017_img06_Kourion.jpg","A.Savin","FAL"]},
  {"id":"kolossi","name":"Burg Kolossi","lat":34.6653,"lng":32.934,"kat":"kultur","region":"Limassol & Troodos","text":"Burg der Kreuzfahrer bei Limassol, wo die Ritter Zucker aus Zuckerrohr herstellten.","prio":2,"std":1,"bild":["Kolossi_Castle_01.JPG","Vegard Ottervig","Public domain"]},
  {"id":"limassol","name":"Limassol: Burg","lat":34.6722,"lng":33.0417,"kat":"kultur","region":"Limassol & Troodos","text":"Burg am alten Hafen, um 1590 neu gebaut. Der Überlieferung nach heiratete hier Richard Löwenherz 1191 Berengaria von Navarra.","museum":true,"prio":1,"std":1.5,"bild":["Limassol_01-2017_img21_Castle_exterior.jpg","A.Savin","FAL"]},
  {"id":"akrotiri","name":"Salzsee von Limassol","lat":34.6167,"lng":32.9667,"kat":"voegel","region":"Limassol & Troodos","text":"Größte Wasserfläche der Insel. Im Winter leben hier 2.000 bis 20.000 Flamingos.","tipp":"Der See liegt im britischen Militärgebiet, Verbotsschilder beachten.","vogel":{"arten":"Rosaflamingo, Eleonorenfalke, Stelzenläufer, Triel, Wespenbussard","greif":true,"eule":false,"monate":[4,5,9]},"prio":1,"std":2.5},
  {"id":"troodos","name":"Troodos: Olympos","lat":34.936,"lng":32.864,"kat":"berg","region":"Limassol & Troodos","text":"Größtes Gebirge der Insel. Der Olympos ist mit 1.952 Metern der höchste Berg Zyperns.","vogel":{"arten":"Zypernsteinschmätzer, Zyperngrasmücke, Habichtsadler","greif":true,"eule":false,"monate":[4,5,7]},"prio":1,"std":4,"bild":["Chionistra_winter_1.JPG","Chneophytou","CC BY-SA 3.0"]},
  {"id":"platres","name":"Platres & Kaledonia-Fälle","lat":34.8869,"lng":32.8628,"kat":"wasserfall","region":"Limassol & Troodos","text":"Größter Ferienort im Troodos. Ein Naturpfad führt an den Kaledonia-Wasserfällen vorbei.","prio":1,"std":2.5,"bild":["Platres_village_(Cyprus).JPG","AlekosCY","CC BY-SA 3.0"]},
  {"id":"scheunendachkirchen","name":"Bemalte Kirchen: Asinou","lat":35.0464,"lng":32.9733,"kat":"kultur","region":"Limassol & Troodos","text":"Eine von zehn byzantinischen Kirchen im Troodos, die innen ganz ausgemalt sind und steile Holzdächer haben. UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Asinou_-_Kirche_Narthex_4_Kuppel.jpg","Xenophon","CC BY-SA 3.0"]},
  {"id":"kykkos","name":"Kloster Kykkos","lat":34.984,"lng":32.741,"kat":"kultur","region":"Limassol & Troodos","text":"Eines der reichsten Klöster Zyperns auf 1.318 Metern, Ende des 11. Jahrhunderts gegründet.","prio":1,"std":1.5,"bild":["Kykkos_monastery_from_the_air.jpg","Dickelbers","CC BY-SA 3.0"]},
  {"id":"omodos","name":"Omodos","lat":34.8481,"lng":32.8083,"kat":"kultur","region":"Limassol & Troodos","text":"Dorf im Troodos-Gebirge, 80 Kilometer von Nikosia.","prio":2,"std":1.5,"bild":["OmodosMar152023_02.jpg","Hagai Agmon-Snir حچاي اچمون-سنير חגי אגמון-שניר","CC BY-SA 4.0"]},
  {"id":"larnaka-salzsee","name":"Salzsee von Larnaka","lat":34.9,"lng":33.6167,"kat":"voegel","region":"Larnaka & Osten","text":"Vier Salzseen am Stadtrand. 2.000 bis 12.000 Flamingos verbringen hier den Winter.","vogel":{"arten":"Rosaflamingo, Stelzenläufer, Säbelschnäbler, Seidenreiher","greif":false,"eule":false,"monate":[3,4,9]},"prio":1,"std":1.5,"bild":["Larnaca_01-2017_img29_Salt_Lake.jpg","A.Savin","FAL"]},
  {"id":"hala-sultan","name":"Hala Sultan Tekke","lat":34.8853,"lng":33.61,"kat":"kultur","region":"Larnaka & Osten","text":"Moschee mit Mausoleum am Ufer des Salzsees von Larnaka.","prio":1,"std":1,"bild":["Hala_Sultan_Tekke_Larnaca_1.JPG","Dickelbers","CC BY-SA 3.0"]},
  {"id":"lazaruskirche","name":"Larnaka: Lazaruskirche","lat":34.9115,"lng":33.6348,"kat":"kultur","region":"Larnaka & Osten","text":"Kirche vom Ende des 9. Jahrhunderts, der Überlieferung nach über dem zweiten Grab des Lazarus.","prio":1,"std":0.5,"bild":["Agios_Lazaros,_Larnaca_(3).jpg","Chris06","CC BY-SA 4.0"]},
  {"id":"oroklini","name":"Oroklini-See","lat":34.9828,"lng":33.6544,"kat":"voegel","region":"Larnaka & Osten","text":"See bei Larnaka und wichtiges Vogelgebiet, das für Stelzenläufer und Spornkiebitze geschützt wurde.","vogel":{"arten":"Stelzenläufer, Spornkiebitz, Rosaflamingo, Moorente, Braunsichler","greif":false,"eule":false,"monate":[3,4]},"prio":2,"std":1.5,"bild":["A@a_oroklini_lake_(λίμνη_ορόκλινης)_oroklini_larnaca_cy_-_panoramio.jpg","An. Antoniou","CC BY-SA 3.0"]},
  {"id":"chirokitia","name":"Chirokitia","lat":34.7967,"lng":33.3437,"kat":"kultur","region":"Larnaka & Osten","text":"Siedlung aus der Jungsteinzeit und eine der am besten erhaltenen im östlichen Mittelmeer. Seit 1998 UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["Khirokitia_near_Larnaca_01-2017_img7.jpg","A.Savin","FAL"]},
  {"id":"lefkara","name":"Lefkara","lat":34.8667,"lng":33.3069,"kat":"kultur","region":"Larnaka & Osten","text":"Dorf, das für seine Spitzenstickerei und Silberarbeiten bekannt ist.","prio":1,"std":1.5,"bild":["Lefkara_view.jpg","Leonid Mamchenkov","CC BY 2.0"]},
  {"id":"ayia-napa","name":"Ayia Napa: Nissi Beach","lat":34.988,"lng":33.969,"kat":"baden","region":"Larnaka & Osten","text":"500 Meter langer Strand, benannt nach der kleinen Insel davor.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Nissi-Beach.jpg","Urieli100","CC BY-SA 4.0"]},
  {"id":"kap-greco","name":"Kap Greco","lat":34.9639,"lng":34.0733,"kat":"kueste","region":"Larnaka & Osten","text":"Landspitze im Südosten der Insel mit Meereshöhlen und einem Naturpark.","vogel":{"arten":"Eleonorenfalke, Zypernsteinschmätzer, Blaumerle, Bienenfresser","greif":true,"eule":false,"monate":[3,4,9]},"prio":1,"std":2.5,"bild":["Cape_Greco_view_3.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"nikosia","name":"Nikosia: Altstadt","lat":35.1725,"lng":33.365,"kat":"kultur","region":"Nikosia","text":"Letzte geteilte Hauptstadt Europas, seit über 5.500 Jahren bewohnt.","tipp":"Für den Übergang in den Nordteil den Ausweis mitnehmen.","prio":1,"std":3,"bild":["Nicosia's_skyline_2024.jpg","PomposPompou","CC BY-SA 4.0"]},
  {"id":"zypernmuseum","name":"Nikosia: Zypernmuseum","lat":35.1717,"lng":33.3553,"kat":"kultur","region":"Nikosia","text":"Ältestes und größtes archäologisches Museum der Insel. Es zeigt nur Funde aus Zypern.","museum":true,"prio":1,"std":2,"bild":["Nicosia_01-2017_img28_Cyprus_Museum.jpg","A.Savin","FAL"]},
  {"id":"kyrenia","name":"Kyrenia: Burg","lat":35.3414,"lng":33.3222,"kat":"kultur","region":"Norden","text":"Venezianische Burg aus dem 16. Jahrhundert mit einem Museum für ein altes Schiffswrack.","museum":true,"prio":2,"std":1.5,"bild":["Kyrenia_01-2017_img02_Castle_exterior.jpg","A.Savin","FAL"]},
  {"id":"st-hilarion","name":"Burg Sankt Hilarion","lat":35.3119,"lng":33.2811,"kat":"kultur","region":"Norden","text":"Am besten erhaltene der drei Burgruinen im Kyrenia-Gebirge. Sie überwachte die Passstraße nach Nikosia.","prio":2,"std":1.5,"bild":["Saint_Hilarion_Castle,_Northern_Cyprus_-_panoramio_(6).jpg","Maris Teteris","CC BY 3.0"]},
  {"id":"bellapais","name":"Abtei Bellapais","lat":35.3066,"lng":33.3547,"kat":"kultur","region":"Norden","text":"Ruine eines Klosters aus dem 13. Jahrhundert, 220 Meter über dem Meer mit Blick auf Kyrenia.","prio":2,"std":1,"bild":["Kyrenia_-_Girne_Kloster_Bellapaís_Kirche_7.jpg","Zairon","CC BY-SA 4.0"]},
  {"id":"salamis","name":"Salamis","lat":35.1833,"lng":33.9,"kat":"kultur","region":"Norden","text":"Antike Stadt an der Ostküste, 6 Kilometer nördlich von Famagusta.","prio":2,"std":2,"bild":["Gymnasion_und_Therme_aus_Südwest.jpg","Gerhard Haubold","CC BY-SA 3.0"]},
  {"id":"famagusta","name":"Famagusta","lat":35.125,"lng":33.9417,"kat":"kultur","region":"Norden","text":"Hafenstadt mit mächtigen Mauern um die Altstadt. Der Stadtteil Varosha wurde nach 1974 verlassen.","prio":2,"std":2.5,"bild":["Famagusta_01-2017_img26_city_walls_Othello_Tower.jpg","A.Savin","FAL"]},
  {"id":"karpas","name":"Karpas-Halbinsel","lat":35.5278,"lng":34.2773,"kat":"natur","region":"Norden","text":"Lange, schmale Halbinsel im Nordosten bis zum Kap Apostolos Andreas.","vogel":{"arten":"Zypernsteinschmätzer, Zyperngrasmücke","greif":false,"eule":false,"monate":[3,4]},"prio":3,"std":6,"bild":["Golden_Beach,_Karpaz,_Northern_Cyprus.jpg","Michal Klajban","CC BY-SA 4.0"]}
 ]
});
