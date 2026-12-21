// Reiseziel Montenegro für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "montenegro",
 "name": "Montenegro",
 "land": "Montenegro",
 "flagge": "🇲🇪",
 "untertitel": "Bucht von Kotor, Skutarisee, Tara-Schlucht und Durmitor",
 "zentrum": [
  42.75,
  19.2
 ],
 "zoom": 8,
 "titelbild": "perast",
 "zeitzone": "Europe/Podgorica",
 "regionen": [
  "Bucht von Kotor",
  "Küste",
  "Skutarisee & Zentrum",
  "Norden & Berge"
 ],
 "planer": {
  "starts": [
   {
    "id": "tgd",
    "name": "Flughafen Podgorica",
    "lat": 42.3594,
    "lng": 19.2519
   },
   {
    "id": "tiv",
    "name": "Flughafen Tivat",
    "lat": 42.4047,
    "lng": 18.7233
   }
  ],
  "minTage": 2,
  "maxTage": 12,
  "standardTage": 6,
  "kmh": 50,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9
  ],
  "text": "Mai, Juni und September. Juli und August zum Baden, Juli bis September für die hohen Berge.",
  "hinweise": {
   "1": "Skisaison am Durmitor",
   "4": "Zugvögel am Skutarisee und bei Ulcinj",
   "7": "Badezeit an der Adria"
  }
 },
 "strassen": [
  {
   "name": "AMSCG – Straßenzustand",
   "url": "https://amscg.org/"
  },
  {
   "name": "Wetterdienst – Warnungen",
   "url": "https://www.meteo.co.me/"
  }
 ],
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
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
  {"id":"kotor","name":"Kotor","lat":42.4247,"lng":18.7712,"kat":"kultur","region":"Bucht von Kotor","text":"Hafenstadt mit Befestigungen aus venezianischer Zeit und der Kathedrale des heiligen Tryphon. Die Mauern ziehen sich 4,5 Kilometer über den Berg hinter der Stadt.","prio":1,"std":3,"bild":["20090719_Crkva_Gospa_od_Zdravlja_Kotor_Bay_Montenegro.jpg","User:Ggia","CC BY-SA 3.0"]},
  {"id":"perast","name":"Perast: Maria vom Felsen","lat":42.4867,"lng":18.6889,"kat":"kultur","region":"Bucht von Kotor","text":"Künstliche Insel mit Kirche und Museum vor Perast. Jedes Jahr am 22. Juli werfen die Bewohner bei Sonnenuntergang neue Steine ins Meer.","prio":1,"std":2,"bild":["Nuestra_Señora_de_las_Rocas,_Perast,_Bahía_de_Kotor,_Montenegro,_2014-04-19,_DD_19.JPG","Diego Delso","CC BY-SA 4.0"]},
  {"id":"herceg-novi","name":"Herceg Novi","lat":42.453,"lng":18.5312,"kat":"kultur","region":"Bucht von Kotor","text":"Stadt am Eingang der Bucht von Kotor, 1382 vom bosnischen König Tvrtko I. als Festung gegründet. Über der Stadt steht ein spanisches Fort.","baden":{"typ":"Meer"},"prio":2,"std":2.5,"bild":["Herceg_Novi_Sunset.JPG","Zlatko at the English Wikipedia","CC BY-SA 3.0"]},
  {"id":"lovcen","name":"Lovćen","lat":42.4,"lng":18.8378,"kat":"berg","region":"Bucht von Kotor","text":"Berg und Nationalpark, von dem das Land seinen Namen „Schwarzer Berg“ hat. Oben steht das Mausoleum des Dichters und Fürsten Njegoš.","prio":1,"std":3,"bild":["Lovcen-008-p1010045.jpg","unbekannt","GPL"]},
  {"id":"cetinje","name":"Cetinje","lat":42.3894,"lng":18.9247,"kat":"kultur","region":"Skutarisee & Zentrum","text":"Alte Königsstadt am Fuß des Lovćen, 1482 gegründet. Hier hat der Präsident seinen Amtssitz.","prio":1,"std":2.5,"bild":["Cetinje_monastery.jpg","Koroner","CC BY-SA 3.0"]},
  {"id":"budva","name":"Budva","lat":42.2781,"lng":18.8375,"kat":"kultur","region":"Küste","text":"Ummauerte Altstadt am Meer und Zentrum des Tourismus im Land.","baden":{"typ":"Meer"},"prio":1,"std":2.5,"bild":["Budva_(26871774051).jpg","Nick Savchenko from Kiev, Ukraine","CC BY-SA 2.0"]},
  {"id":"sveti-stefan","name":"Sveti Stefan","lat":42.2558,"lng":18.8911,"kat":"kueste","region":"Küste","text":"Früheres Dorf auf einer kleinen Insel, die ein schmaler Damm mit dem Festland verbindet. Seit jugoslawischer Zeit ist es ein Luxushotel.","baden":{"typ":"Meer"},"prio":1,"std":1,"bild":["Sveti_Stefan_(06).jpg","Photo: Marcin Konsek / Wikimedia Commons","CC BY-SA 4.0"]},
  {"id":"stari-bar","name":"Stari Bar","lat":42.0933,"lng":19.1361,"kat":"kultur","region":"Küste","text":"Ruinenstadt auf einem Hügel am Fuß des Berges Rumija, drei Kilometer von der neuen Stadt Bar.","prio":1,"std":2,"bild":["The_wall_of_Stari_Bar.jpg","Dudva","CC BY-SA 3.0"]},
  {"id":"ulcinj","name":"Ulcinj: Altstadt","lat":41.92,"lng":19.2,"kat":"kultur","region":"Küste","text":"Eine der ältesten Siedlungen an der Adria, im 5. Jahrhundert vor Christus gegründet.","prio":2,"std":2,"bild":["Ulcinj,_Montenegro_-_Sept._2010.jpg","Andrey from Russia","CC BY 2.0"]},
  {"id":"saline-ulcinj","name":"Saline von Ulcinj","lat":41.92,"lng":19.3,"kat":"voegel","region":"Küste","text":"Ehemalige Saline am Meer mit flachen Becken für Wat- und Wasservögel.","vogel":{"arten":"Rosaflamingo, Krauskopfpelikan, Stelzenläufer, Brachschwalbe, Zwergscharbe, Löffler","greif":false,"eule":false,"monate":[4,5,6,7,8,9,10]},"prio":1,"std":3,"bild":["2025-05-12_Ulcinj_Salina_20.jpg","Alexkom000","CC BY 4.0"]},
  {"id":"velika-plaza","name":"Velika Plaža","lat":41.8925,"lng":19.2958,"kat":"baden","region":"Küste","text":"12 Kilometer langer Sandstrand zwischen Ulcinj und der Mündung der Bojana.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Dolcinium_kitesurf.jpg","Mjuzikxhankej","CC BY-SA 3.0"]},
  {"id":"ada-bojana","name":"Ada Bojana","lat":41.8625,"lng":19.3611,"kat":"baden","region":"Küste","text":"Insel im Delta der Bojana am südlichsten Punkt des Landes.","vogel":{"arten":"Zwergscharbe, Bienenfresser, Eisvogel","greif":false,"eule":false,"monate":[4,5,6,7,8,9]},"baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Buna-muendung.jpg","German Wikipedian De:User:Albinfo","CC BY-SA 3.0"]},
  {"id":"skutarisee","name":"Skutarisee","lat":42.245,"lng":19.09,"kat":"voegel","region":"Skutarisee & Zentrum","text":"Größter See der Balkanhalbinsel an der Grenze zu Albanien. Mit 270 Vogelarten eines der großen Vogelschutzgebiete Europas.","vogel":{"arten":"Krauskopfpelikan, Zwergscharbe, Rallenreiher, Purpurreiher, Weißbart-Seeschwalbe, Haubentaucher","greif":false,"eule":false,"monate":[4,5,6,7,8,9,10]},"prio":1,"std":5,"bild":["Environment_in_and_around_Rijeka_Crnojevića_09.jpg","Miomir Magdevski","CC BY-SA 4.0"]},
  {"id":"podgorica","name":"Podgorica","lat":42.4414,"lng":19.2628,"kat":"kultur","region":"Skutarisee & Zentrum","text":"Hauptstadt am Zusammenfluss von Ribnica und Morača. Von 1946 bis 1992 hieß sie Titograd.","prio":3,"std":1.5,"bild":["P064720-426794_-_Panoramic_view_of_Podgorica.jpg","© European Union, 2024","CC BY 4.0"]},
  {"id":"ostrog","name":"Kloster Ostrog","lat":42.675,"lng":19.0292,"kat":"kultur","region":"Skutarisee & Zentrum","text":"Orthodoxes Kloster in einer fast senkrechten Felswand auf etwa 900 Metern Höhe. Hier liegen die Reliquien des heiligen Basilius.","prio":1,"std":2,"bild":["Monasterio_de_Ostrog,_Montenegro,_2014-04-14,_DD_14.JPG","Diego Delso","CC BY-SA 3.0"]},
  {"id":"moraca","name":"Kloster Morača","lat":42.7661,"lng":19.3906,"kat":"kultur","region":"Norden & Berge","text":"Mittelalterliches Kloster im Tal der Morača, 1252 von Stefan Vukanović gegründet.","prio":2,"std":1,"bild":["Manastir_Moraca.jpg","Djordje Stakić","CC BY 3.0"]},
  {"id":"biogradska-gora","name":"Biogradska Gora","lat":42.8981,"lng":19.6019,"kat":"natur","region":"Norden & Berge","text":"Nationalpark mit altem Wald, Gletscherseen und Bergrücken im Bjelasica-Gebirge.","vogel":{"arten":"Weißrückenspecht, Wasseramsel","greif":false,"eule":false,"monate":[5,6,8,10]},"tiere":{"arten":"Braunbär","monate":[4,5,7,9,10]},"prio":1,"std":4,"bild":["Biogradska_suma.jpg","Snežana Trifunović","CC BY-SA 3.0"]},
  {"id":"durmitor","name":"Durmitor","lat":43.1281,"lng":19.0347,"kat":"berg","region":"Norden & Berge","text":"Gebirgsmassiv mit dem Bobotov Kuk (2.523 Meter) als höchstem Gipfel. Der Nationalpark ist seit 1980 UNESCO-Welterbe.","vogel":{"arten":"Alpenbraunelle, Mauerläufer","greif":false,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Balkan-Gämse","monate":[5,7,8]},"prio":1,"std":7,"bild":["Durmitor.jpg","Andrea Polereczky","CC BY-SA 3.0"]},
  {"id":"schwarzer-see","name":"Schwarzer See","lat":43.1433,"lng":19.0875,"kat":"kueste","region":"Norden & Berge","text":"Gletschersee auf 1.416 Metern am Durmitor, drei Kilometer von Žabljak. Er besteht aus zwei kleineren Seen.","prio":1,"std":2.5,"bild":["The_Black_Lake_in_Montenegro.jpg","Jshnay","CC BY-SA 4.0"]},
  {"id":"tara-schlucht","name":"Tara-Schlucht & Brücke","lat":43.1503,"lng":19.2953,"kat":"natur","region":"Norden & Berge","text":"Die Đurđevića-Tara-Brücke führt 172 Meter über dem Fluss durch die Schlucht. Sie ist 365 Meter lang und hat fünf Bögen.","prio":1,"std":2,"bild":["Мост_Джурджевича.jpg","Daniel Borsos","CC BY-SA 3.0"]}
 ]
});
