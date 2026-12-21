// Reiseziel Russland (europäischer Teil) für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "russland",
 "name": "Russland (europäischer Teil)",
 "land": "Russland",
 "flagge": "🇷🇺",
 "untertitel": "Reisewarnung des Auswärtigen Amts. Nur zum Kennenlernen, nicht als Reiseplan",
 "zentrum": [
  58.5,
  42
 ],
 "zoom": 4,
 "titelbild": "kischi",
 "regionen": [
  "Moskau & Goldener Ring",
  "Sankt Petersburg & Nordwesten",
  "Karelien & Weißes Meer",
  "Kola-Halbinsel",
  "Wolga & Ural",
  "Kaukasus"
 ],
 "reisezeit": {
  "monate": [
   6,
   7,
   8
  ],
  "text": "Das Auswärtige Amt warnt vor Reisen nach Russland. Die Orte stehen hier nur zum Kennenlernen, einen Planer gibt es deshalb nicht. Vom Klima her sind Juni bis August am angenehmsten.",
  "hinweise": {
   "1": "Sehr kalt, Polarnacht auf der Kola-Halbinsel"
  }
 },
 "strassen": [
  {
   "name": "Auswärtiges Amt – Reisewarnungen",
   "url": "https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/10.2.8Reisewarnungen"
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
  }
 },
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: Wikipedia und Wikidata. Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"kreml","name":"Moskau: Kreml","lat":55.7517,"lng":37.6178,"kat":"kultur","region":"Moskau & Goldener Ring","text":"Befestigte Anlage im Zentrum mit fünf Palästen und vier Kathedralen. Seit 1990 UNESCO-Welterbe.","prio":1,"std":3,"bild":["Moscow_Kremlin_(8281675670).jpg","Pavel Kazachkov from Moscow, Russia","CC BY 2.0"]},
  {"id":"basilius","name":"Moskau: Basilius-Kathedrale","lat":55.7525,"lng":37.6231,"kat":"kultur","region":"Moskau & Goldener Ring","text":"Kirche am Roten Platz, von 1555 bis 1561 im Auftrag Iwans des Schrecklichen gebaut. Heute Museum.","prio":1,"std":1,"bild":["Saint_Basil's_Cathedral_in_Moscow.jpg","Tsy1980","CC BY-SA 4.0"]},
  {"id":"tretjakow","name":"Moskau: Tretjakow-Galerie","lat":55.7414,"lng":37.6209,"kat":"kultur","region":"Moskau & Goldener Ring","text":"Wichtigste Sammlung russischer Kunst. Der Kaufmann Pawel Tretjakow begann sie 1856.","museum":true,"prio":1,"std":2.5,"bild":["Moscow_05-2012_TretyakovGallery.jpg","A.Savin","CC BY-SA 3.0"]},
  {"id":"sergijew-possad","name":"Dreifaltigkeitskloster Sergijew Possad","lat":56.3103,"lng":38.1312,"kat":"kultur","region":"Moskau & Goldener Ring","text":"Wichtigstes russisches Kloster, 1337 vom heiligen Sergius gegründet, etwa 70 Kilometer von Moskau.","prio":1,"std":2.5,"bild":["Сергиев_Посад._Троице-Сергиева_лавра._1.jpg","Александр Гришин","CC BY-SA 3.0"]},
  {"id":"susdal","name":"Susdal","lat":56.4167,"lng":40.45,"kat":"kultur","region":"Moskau & Goldener Ring","text":"Kleinste Stadt des Goldenen Rings, 26 Kilometer nördlich von Wladimir.","prio":1,"std":4,"bild":["SuzdalPanoramaC_9345.jpg","Ludvig14","CC BY-SA 4.0"]},
  {"id":"prioksko","name":"Naturreservat Prioksko-Terrasny","lat":54.9036,"lng":37.5467,"kat":"natur","region":"Moskau & Goldener Ring","text":"Kleines Reservat an der Oka mit einer Zuchtstation für Wisente seit 1948.","vogel":{"arten":"Schwarzspecht, Kranich","greif":false,"eule":false,"monate":[4,5,6,7]},"prio":2,"std":2.5,"bild":["ПТЗ_зубр.jpg","Alphatetia","CC BY-SA 4.0"]},
  {"id":"eremitage","name":"Sankt Petersburg: Eremitage","lat":59.9406,"lng":30.3136,"kat":"kultur","region":"Sankt Petersburg & Nordwesten","text":"Kunstmuseum mit der größten Gemäldesammlung der Welt, 1764 von Katharina der Großen begonnen.","museum":true,"prio":1,"std":4,"bild":["5174-3._St._Petersburg._Greater_Hermitage.jpg","GAlexandrova","CC BY-SA 4.0"]},
  {"id":"blutskirche","name":"Sankt Petersburg: Blutskirche","lat":59.94,"lng":30.3286,"kat":"kultur","region":"Sankt Petersburg & Nordwesten","text":"Kirche von 1883 bis 1907 mit über 7.000 Quadratmetern Mosaiken.","prio":1,"std":1,"bild":["Auferstehungskirche_(Sankt_Petersburg).JPG","Je-str","CC BY-SA 3.0"]},
  {"id":"peter-paul","name":"Sankt Petersburg: Peter-und-Paul-Festung","lat":59.95,"lng":30.317,"kat":"kultur","region":"Sankt Petersburg & Nordwesten","text":"Ursprung der Stadt, 1703 von Peter dem Großen gegründet. Später Gefängnis für politische Häftlinge.","prio":1,"std":2,"bild":["RUS-2016-Aerial-SPB-Peter_and_Paul_Fortress_02.jpg","Andrew Shiva / Wikipedia","CC BY-SA 4.0"]},
  {"id":"peterhof","name":"Peterhof","lat":59.8844,"lng":29.9089,"kat":"kultur","region":"Sankt Petersburg & Nordwesten","text":"Paläste und Gärten Peters des Großen, bekannt für die Große Kaskade und viele Brunnen.","prio":1,"std":3.5,"bild":["Peterhof_Palace,_Saint_Petersburg,_Russia_(44408938295).jpg","Ninara from Helsinki, Finland","CC BY 2.0"]},
  {"id":"katharinenpalast","name":"Zarskoje Selo: Katharinenpalast","lat":59.7161,"lng":30.3956,"kat":"kultur","region":"Sankt Petersburg & Nordwesten","text":"Rokokopalast und Sommerresidenz der Zaren mit dem Bernsteinzimmer.","prio":1,"std":2.5,"bild":["Царское_Село._Екатерининский_дворец_1.jpg","Alexander2018","CC BY-SA 4.0"]},
  {"id":"nowgorod","name":"Weliki Nowgorod","lat":58.5215,"lng":31.2757,"kat":"kultur","region":"Sankt Petersburg & Nordwesten","text":"Eine der ältesten Städte Russlands, im 9. Jahrhundert erstmals erwähnt.","prio":1,"std":3,"bild":["Veliky_Novgorod._Volkhov_river._Kremlin_P7201042_2350.jpg","Alexxx1979","CC BY-SA 4.0"]},
  {"id":"pskow","name":"Pskow: Kreml","lat":57.8214,"lng":28.3294,"kat":"kultur","region":"Sankt Petersburg & Nordwesten","text":"Mittelalterliche Festung am Zusammenfluss von Welikaja und Pskowa.","prio":2,"std":1.5,"bild":["Pskov_asv07-2018_Kremlin_before_sunset.jpg","A.Savin","FAL"]},
  {"id":"kurische-nehrung","name":"Kurische Nehrung","lat":55.14,"lng":20.8,"kat":"kueste","region":"Sankt Petersburg & Nordwesten","text":"98 Kilometer lange Landzunge aus Sanddünen zwischen Ostsee und Haff. Der südliche Teil gehört zu Russland. UNESCO-Welterbe.","vogel":{"arten":"Sperber, Mäusebussard, Seeadler, Kranich","greif":true,"eule":false,"monate":[3,4,5,8,9,10]},"prio":1,"std":4,"bild":["Curonian_Spit_NP_05-2017_img17_aerial_view_at_Epha_Dune.jpg","A.Savin","FAL"]},
  {"id":"kischi","name":"Kischi","lat":62.0667,"lng":35.225,"kat":"kultur","region":"Karelien & Weißes Meer","text":"Insel im Onegasee mit zwei großen Holzkirchen aus der Zeit um 1700. Eine hat 22 Kuppeln und ist 37 Meter hoch.","prio":1,"std":3,"bild":["Kizhi_06-2017_img08_Pogost_view.jpg","A.Savin","FAL"]},
  {"id":"walaam","name":"Kloster Walaam","lat":61.3889,"lng":30.9453,"kat":"kultur","region":"Karelien & Weißes Meer","text":"Orthodoxes Kloster auf der größten Insel im Ladogasee, dem größten See Europas.","prio":1,"std":4,"bild":["Valaam_Monastery_(2017-07-11).jpg","Kremlin.ru","CC BY 4.0"]},
  {"id":"solowezki","name":"Solowezki-Inseln","lat":65.0244,"lng":35.7092,"kat":"kultur","region":"Karelien & Weißes Meer","text":"Inselgruppe im Weißen Meer mit einem Kloster aus dem 15. Jahrhundert und alten Steinlabyrinthen.","vogel":{"arten":"Eiderente, Küstenseeschwalbe","greif":false,"eule":false,"monate":[6,7,8]},"tiere":{"arten":"Weißwal","monate":[6,7,8]},"prio":1,"std":6,"bild":["Бухта_Кислая.jpg","Trasprd","CC BY-SA 4.0"]},
  {"id":"kandalakscha","name":"Naturreservat Kandalakscha","lat":67.0761,"lng":32.525,"kat":"voegel","region":"Kola-Halbinsel","text":"Eines der ältesten Reservate Russlands, 1932 vor allem zum Schutz der Eiderenten gegründet.","vogel":{"arten":"Eiderente, Austernfischer, Seeadler, Küstenseeschwalbe","greif":true,"eule":false,"monate":[6,7,8]},"prio":1,"std":3,"bild":["Kandalaksha_nature_reserve.jpg","Игорь Шпиленок","CC BY-SA 3.0"]},
  {"id":"chibinen","name":"Chibinen","lat":67.735,"lng":33.7267,"kat":"berg","region":"Kola-Halbinsel","text":"Gebirge nördlich des Polarkreises auf der Kola-Halbinsel, heute Nationalpark.","vogel":{"arten":"Schneeammer, Alpenschneehuhn","greif":false,"eule":false,"monate":[7,8,9]},"prio":1,"std":6,"bild":["Hibiny_winter.jpg","Lite","CC BY-SA 3.0"]},
  {"id":"teriberka","name":"Teriberka","lat":69.1667,"lng":35.1667,"kat":"kueste","region":"Kola-Halbinsel","text":"Fischerdorf an der Barentssee, schon im 16. Jahrhundert erwähnt.","vogel":{"arten":"Eiderente, Seeadler, Prachteiderente","greif":true,"eule":false,"monate":[3,6,7]},"prio":1,"std":4,"bild":["Полярное_сияние_над_заброшенным_зданием_метеостанцией.jpg","Ted.ns","CC BY 4.0"]},
  {"id":"murmansk","name":"Murmansk","lat":68.9706,"lng":33.075,"kat":"kultur","region":"Kola-Halbinsel","text":"Größte Stadt der Welt nördlich des Polarkreises, Hafen an der Kola-Bucht.","prio":2,"std":3,"bild":["Murmansk_(cropped).jpg","Tom Thiel","CC BY 2.0"]},
  {"id":"kasan","name":"Kasan: Kreml","lat":55.7992,"lng":49.1056,"kat":"kultur","region":"Wolga & Ural","text":"Zitadelle mit Kathedrale und Kul-Scharif-Moschee. Seit 2000 UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Казанский_кремль._Панорама_с_колеса_обозрения.jpg","Fendes","CC BY-SA 4.0"]},
  {"id":"wolgograd","name":"Wolgograd: Mamajew-Hügel","lat":48.7425,"lng":44.5369,"kat":"kultur","region":"Wolga & Ural","text":"Gedenkstätte für die Schlacht von Stalingrad auf einem Hügel über der Stadt.","prio":1,"std":2,"bild":["Монумент_«Родина-мать_зовёт!»_на_Мамаевом_кургане.jpg","Чуринъ","CC BY-SA 4.0"]},
  {"id":"wolgadelta","name":"Wolgadelta","lat":46.733,"lng":47.85,"kat":"natur","region":"Wolga & Ural","text":"Größtes Flussdelta Europas und wichtiger Rastplatz für Wasservögel und Greifvögel.","prio":1,"std":6,"bild":["Дельта_Волги_сверху.jpg","Ted.ns","CC BY-SA 4.0"]},
  {"id":"kungur","name":"Eishöhle Kungur","lat":57.4409,"lng":57.0059,"kat":"natur","region":"Wolga & Ural","text":"Höhle im Ural mit Eisformen, seit 1703 bekannt. Die Rundgänge sind 1,5 bis 2 Kilometer lang.","prio":1,"std":2,"bild":["Kungur_asv2019-05_img29_Ice_Cave.jpg","A.Savin","FAL"]},
  {"id":"komi","name":"Urwälder von Komi","lat":63.6258,"lng":58.9525,"kat":"natur","region":"Wolga & Ural","text":"Mit 32.800 Quadratkilometern der größte Urwald Europas und seit 1995 UNESCO-Welterbe.","prio":3,"std":8,"bild":["Mountain_plateau_in_Yugyd_Va_N.P.jpg","J. Metselaar & M. Grishchenko","CC BY-SA 4.0"]},
  {"id":"manpupuner","name":"Manpupuner","lat":62.2578,"lng":59.2981,"kat":"natur","region":"Wolga & Ural","text":"Sieben Steinsäulen im Nordural, 30 bis 42 Meter hoch.","prio":3,"std":8,"bild":["Мансийские_болваны.jpg","Aleksandr Chazov","CC BY-SA 4.0"]},
  {"id":"elbrus","name":"Elbrus","lat":43.355,"lng":42.4392,"kat":"berg","region":"Kaukasus","text":"Mit 5.642 Metern der höchste Berg Russlands und, wenn man den Kaukasus zu Europa zählt, ganz Europas. Ein ruhender Vulkan.","vogel":{"arten":"Bartgeier, Gänsegeier, Alpenkrähe","greif":true,"eule":false,"monate":[5,6,7,8,9,10]},"prio":1,"std":6,"bild":["Mount_Elbrus_(cropped).jpg","Aleksandr Markin","CC BY-SA 2.0"]},
  {"id":"teberda","name":"Naturreservat Teberda","lat":43.35,"lng":41.7,"kat":"berg","region":"Kaukasus","text":"Reservat auf der Nordseite des Kaukasus und eines der meistbesuchten Russlands.","vogel":{"arten":"Bartgeier, Gänsegeier","greif":true,"eule":false,"monate":[7,8,9]},"prio":2,"std":5,"bild":["Гора_Чотча,_Тебердинский_заповедник,_август_2017_г.jpg","Drevotochets (Малафеева Елена)","CC BY-SA 4.0"]},
  {"id":"derbent","name":"Derbent","lat":42.0578,"lng":48.2889,"kat":"kultur","region":"Kaukasus","text":"Südlichste und wohl älteste Stadt Russlands zwischen Kaspischem Meer und Kaukasus.","prio":1,"std":3,"bild":["Derbent_city._Dagestan.jpg","Шамиль Магомедов","CC BY-SA 2.0"]}
 ]
});
