// Reiseziel Griechenland für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "griechenland",
 "name": "Griechenland",
 "land": "Griechenland",
 "flagge": "🇬🇷",
 "untertitel": "Antike Stätten, Pelikane und Geier im Norden, Buchten auf den Inseln",
 "zentrum": [
  38.6,
  23.6
 ],
 "zoom": 7,
 "titelbild": "meteora",
 "zeitzone": "Europe/Athens",
 "regionen": [
  "Athen & Attika",
  "Delphi, Meteora & Pilion",
  "Thessaloniki & Makedonien",
  "Thrakien & Evros",
  "Epirus & Zagori",
  "Peloponnes",
  "Ionische Inseln",
  "Kykladen",
  "Kreta",
  "Ägäis & Dodekanes"
 ],
 "planer": {
  "starts": [
   {
    "id": "ath",
    "name": "Flughafen Athen",
    "lat": 37.9364,
    "lng": 23.9445
   },
   {
    "id": "skg",
    "name": "Flughafen Thessaloniki",
    "lat": 40.5197,
    "lng": 22.9709
   },
   {
    "id": "igoumenitsa",
    "name": "Fähre Igoumenitsa",
    "lat": 39.491,
    "lng": 20.259
   },
   {
    "id": "patras",
    "name": "Fähre Patras",
    "lat": 38.223,
    "lng": 21.721
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 12,
  "kmh": 70,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto auf dem Festland und der Peloponnes. Inseln sind im Planer nicht enthalten, weil Fähren nicht berechnet werden."
 },
 "reisezeit": {
  "monate": [
   4,
   5,
   6,
   9,
   10
  ],
  "text": "April bis Juni und September bis Oktober. Im Hochsommer sind Städte und antike Stätten sehr heiß, die Inseln windig.",
  "hinweise": {
   "1": "Pelikane, Schelladler und Seeadler am Kerkini-See",
   "4": "Zugvögel auf Lesbos",
   "5": "Greifvögel in Dadia, Zugvögel auf Lesbos",
   "7": "Hitze und Waldbrandgefahr, Meltemi-Wind in der Ägäis",
   "9": "Nach der Hauptsaison"
  }
 },
 "strassen": [
  {
   "name": "Griechischer Wetterdienst – Warnungen",
   "url": "https://www.emy.gr/"
  },
  {
   "name": "Zivilschutz – Waldbrandkarte",
   "url": "https://civilprotection.gov.gr/"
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"akropolis","name":"Athen: Akropolis","lat":37.9715,"lng":23.7267,"kat":"kultur","region":"Athen & Attika","text":"Tempelberg mit Parthenon, Erechtheion, Propyläen und Niketempel aus dem 5. Jahrhundert vor Christus. UNESCO-Welterbe.","prio":1,"std":3,"bild":["View_of_the_Acropolis_from_Philopappos_Hill,_Athens,_20240601_1137_0117.jpg","Jakub Hałun","CC BY 4.0"]},
  {"id":"akropolismuseum","name":"Athen: Akropolismuseum","lat":37.9685,"lng":23.7285,"kat":"kultur","region":"Athen & Attika","text":"Museum mit den Funden der Akropolis, 2009 eröffnet und von Bernard Tschumi entworfen.","museum":true,"prio":1,"std":2,"bild":["Acropolis_Museum_in_Athens_with_Acropolis_View.jpg","Pinterpandai.com","CC BY-SA 3.0"]},
  {"id":"nationalmuseum","name":"Athen: Archäologisches Nationalmuseum","lat":37.9891,"lng":23.7327,"kat":"kultur","region":"Athen & Attika","text":"Funde aus ganz Griechenland, darunter die goldene „Maske des Agamemnon“ und Stücke aus dem Wrack von Antikythera.","museum":true,"prio":1,"std":2.5,"bild":["Archäologisches_Nationalmuseum_Athen.jpg","Thomas Wolf, www.foto-tw.de","CC BY-SA 3.0 de"]},
  {"id":"lykabettus","name":"Athen: Lykabettus","lat":37.9819,"lng":23.7431,"kat":"berg","region":"Athen & Attika","text":"277 Meter hoher Hügel, der höchste Punkt im Zentrum Athens. Eine Standseilbahn fährt hinauf.","prio":2,"std":1.5,"bild":["View_of_Lycabettus_Hill_from_the_Areopagus,_Athens,_20240531_1216_9596.jpg","Jakub Hałun","CC BY 4.0"]},
  {"id":"sounion","name":"Kap Sounion","lat":37.6502,"lng":24.0246,"kat":"kultur","region":"Athen & Attika","text":"Südspitze Attikas mit dem Tempel des Poseidon.","prio":1,"std":2,"bild":["Greece_Cape_Sounion_BW_2017-10-09_10-12-43.jpg","Berthold Werner","CC BY-SA 3.0"]},
  {"id":"vouliagmeni","name":"Vouliagmeni-See","lat":37.8078,"lng":23.7855,"kat":"baden","region":"Athen & Attika","text":"Kleiner Brackwassersee, den warmes Wasser aus Höhlen im Berg Hymettos speist. Er wird nie kälter als 18 Grad.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Vouliagmeni_Lake_Athens_Greece.jpg","Salwa Farwaneh","CC0"]},
  {"id":"schinias","name":"Schinias bei Marathon","lat":38.142,"lng":24.038,"kat":"voegel","region":"Athen & Attika","text":"Strand mit Pinien bei Marathon, dahinter ein Feuchtgebiet.","geheim":true,"vogel":{"arten":"Braunsichler, Stelzenläufer, Rohrweihe, Seidenreiher","greif":true,"eule":false,"monate":[3,4,5]},"baden":{"typ":"Meer"},"prio":2,"std":2.5,"bild":["Σχινιάς_Αττικής_7.jpg","Zirintsis","CC BY-SA 4.0"]},
  {"id":"delphi","name":"Delphi","lat":38.4824,"lng":22.501,"kat":"kultur","region":"Delphi, Meteora & Pilion","text":"Heiligtum des Apollon am Parnass, Sitz des berühmtesten Orakels der Antike. UNESCO-Welterbe.","vogel":{"arten":"Felsenkleiber","greif":false,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"museum":true,"prio":1,"std":3,"bild":["View_of_the_Tholos_in_the_Sanctuary_of_Athena_Pronaia_on_October_4,_2020.jpg","George E. Koronaios","CC BY-SA 4.0"]},
  {"id":"meteora","name":"Meteora","lat":39.7217,"lng":21.6306,"kat":"kultur","region":"Delphi, Meteora & Pilion","text":"Klöster auf hohen Felstürmen, gegründet wurden einst 24. Sechs bestehen noch, sie sind seit 1988 UNESCO-Welterbe.","vogel":{"arten":"Schmutzgeier, Schwarzstorch, Wanderfalke","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":5,"bild":["Megalo_Meteoro_panorama.jpg","Janmad","CC BY-SA 2.0"]},
  {"id":"thermopylen","name":"Thermopylen: heiße Quellen","lat":38.793,"lng":22.529,"kat":"baden","region":"Delphi, Meteora & Pilion","text":"Heiße Schwefelquellen, nach denen der Engpass „Heiße Tore“ heißt.","baden":{"typ":"heiß"},"prio":2,"std":1,"bild":["Hot_spring_at_Thermopylae,_September_2022_07.jpg","Calistemon","CC BY-SA 4.0"]},
  {"id":"pilion","name":"Pilion: Damouchari","lat":39.406,"lng":23.177,"kat":"kueste","region":"Delphi, Meteora & Pilion","text":"Dicht bewaldete Gebirgshalbinsel zwischen dem Pagasäischen Golf und der Ägäis, bis 1.624 Meter hoch.","baden":{"typ":"Meer"},"prio":2,"std":4,"bild":["Damouchari_Pelion.jpg","Eleni Alexiou","CC BY-SA 4.0"]},
  {"id":"karla","name":"Karla-See","lat":39.495,"lng":22.82,"kat":"voegel","region":"Delphi, Meteora & Pilion","text":"Der See wurde 1962 trockengelegt und später zum Teil wieder geflutet, eines der größten Projekte dieser Art.","geheim":true,"vogel":{"arten":"Rötelfalke, Rosapelikan, Krauskopfpelikan, Brachschwalbe, Rosaflamingo","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":2,"std":3,"bild":["Lake_Karla_from_Pilio.jpg","Ronnlund","CC BY-SA 4.0"]},
  {"id":"olymp","name":"Olymp: Prionia","lat":40.083,"lng":22.406,"kat":"berg","region":"Delphi, Meteora & Pilion","text":"Höchster Berg Griechenlands, der Gipfel Mytikas misst 2.918 Meter. Seit 1938 der erste Nationalpark des Landes.","vogel":{"arten":"Schwarzspecht","greif":false,"eule":false,"monate":[3,5,6,7,9,10]},"tiere":{"arten":"Balkan-Gämse","monate":[4,5,6,7,8,9,10]},"prio":1,"std":7,"bild":["Mytikas_peak_02.jpg","Stolbovsky","CC BY-SA 3.0"]},
  {"id":"kerkini","name":"Kerkini-See","lat":41.22,"lng":23.13,"kat":"voegel","region":"Thessaloniki & Makedonien","text":"Stausee am Strymon von 1932, einer der wichtigsten Orte Griechenlands zur Vogelbeobachtung.","vogel":{"arten":"Krauskopfpelikan, Rosapelikan, Schelladler, Seeadler, Zwergscharbe","greif":true,"eule":false,"text":"Rosapelikane fehlen im Dezember, Schelladler von April bis September.","monate":[10,11,12,1,2,3]},"tiere":{"arten":"Goldschakal","monate":[12,1,2,3,4,5,6]},"prio":1,"std":6,"bild":["Lake_Kerkini_kz07.jpg","Krzysztof Ziarnek, Kenraiz","CC BY-SA 4.0"]},
  {"id":"thessaloniki","name":"Thessaloniki: Weißer Turm","lat":40.6264,"lng":22.9484,"kat":"kultur","region":"Thessaloniki & Makedonien","text":"Turm am Ufer mit einem Museum, zur osmanischen Zeit Gefängnis. 15 frühchristliche und byzantinische Bauten der Stadt sind seit 1988 UNESCO-Welterbe.","museum":true,"prio":1,"std":3,"bild":["The_White_Tower_of_Thessaloniki_-_2.jpg","Annatsach","CC BY-SA 4.0"]},
  {"id":"axios-delta","name":"Axios-Delta","lat":40.525,"lng":22.72,"kat":"voegel","region":"Thessaloniki & Makedonien","text":"Nationalpark an den Mündungen von Axios und Aliakmonas, Ramsar-Feuchtgebiet.","vogel":{"arten":"Rosaflamingo, Krauskopfpelikan, Löffler, Rohrweihe, Zwergscharbe","greif":true,"eule":false,"monate":[8,9,10,11,12,1,2,3,4,5]},"prio":1,"std":3.5,"bild":["Axios_Delta_Sunrise.jpg","Jolovema","CC BY-SA 4.0"]},
  {"id":"vergina","name":"Aigai: Königsgräber von Vergina","lat":40.4865,"lng":22.3185,"kat":"kultur","region":"Thessaloniki & Makedonien","text":"Königsgräber von Aigai, der ersten Hauptstadt Makedoniens. Hier wurde 336 vor Christus Philipp II. ermordet. UNESCO-Welterbe.","museum":true,"prio":1,"std":2,"bild":["Facade_of_Philip_II_tomb_Vergina_Greece.jpg","Panegyrics of Granovetter (Sarah Murray)","Public domain"]},
  {"id":"edessa","name":"Wasserfälle von Edessa","lat":40.804,"lng":22.054,"kat":"wasserfall","region":"Thessaloniki & Makedonien","text":"Wasserfälle mitten in der Stadt, gespeist vom Fluss Edessaios.","prio":2,"std":1.5,"bild":["Edessa_waterfalls.jpg","Ευαγγελία Κατή","Public domain"]},
  {"id":"pozar","name":"Thermalquellen Pozar","lat":40.969,"lng":21.92,"kat":"baden","region":"Thessaloniki & Makedonien","text":"Thermalquellen mit 37 Grad warmem Wasser bei Loutraki.","baden":{"typ":"heiß"},"prio":1,"std":2.5,"bild":["Pozar_Thermal_Baths.jpg","DocWoKav","CC BY-SA 4.0"]},
  {"id":"prespa","name":"Prespa-Seen: Agios Achillios","lat":40.788,"lng":21.083,"kat":"voegel","region":"Thessaloniki & Makedonien","text":"Insel im Kleinen Prespasee mit der Ruine der Achilleios-Kirche. Hier liegt die größte bekannte Brutkolonie des Krauskopfpelikans, etwa 1.600 Paare.","geheim":true,"vogel":{"arten":"Krauskopfpelikan, Rosapelikan, Zwergscharbe, Purpurreiher","greif":false,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":5,"bild":["View_from_summit_of_Agios_Axillios,_Lake_Prespa,_Greek_side.JPG","Pjposullivan","CC BY-SA 3.0"]},
  {"id":"sithonia","name":"Sithonia: Kavourotrypes","lat":40.123,"lng":23.979,"kat":"kueste","region":"Thessaloniki & Makedonien","text":"Mittlerer der drei Finger der Halbinsel Chalkidiki, östlich davon liegt der Berg Athos.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Halkidiki_Kavourotrypes_beach_4.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"philippi","name":"Philippi","lat":41.013,"lng":24.286,"kat":"kultur","region":"Thessaloniki & Makedonien","text":"Ruinenstadt mit Theater und römischem Forum. Der Apostel Paulus war etwa 49 oder 50 nach Christus hier. Seit 2016 UNESCO-Welterbe.","prio":2,"std":2,"bild":["Ancient_theatre_-_Philippi.jpg","MrPanyGoff","CC BY-SA 3.0"]},
  {"id":"nestos","name":"Nestos-Schlucht","lat":41.117,"lng":24.73,"kat":"natur","region":"Thrakien & Evros","text":"Fluss, der in Bulgarien entspringt und in einem großen Delta in die Ägäis mündet. Im Schutzgebiet wurden 300 Vogelarten gezählt.","vogel":{"arten":"Steinadler, Schwarzstorch","greif":true,"eule":false,"monate":[4,5,8]},"prio":2,"std":3,"bild":["The_Nestos_river_in_the_Nestos_Gorge_in_springtime,_horizontal_landscape_image,_Greece.jpg","Zsolyomi","CC BY-SA 4.0"]},
  {"id":"porto-lagos","name":"Porto Lagos & Vistonida-See","lat":41.009,"lng":25.12,"kat":"voegel","region":"Thrakien & Evros","text":"Ort am Vistonida-See, der zum Nationalpark am Nestos-Delta gehört.","vogel":{"arten":"Krauskopfpelikan, Rosaflamingo, Zwergscharbe, Seeadler","greif":true,"eule":false,"monate":[9,10,11,12,1,2,3,4,5]},"prio":1,"std":3,"bild":["A@a_Agios_Nikolaos_Monastery_10_Porto_Lagos_Greece_-_panoramio.jpg","An. Antoniou","CC BY-SA 3.0"]},
  {"id":"dadia","name":"Dadia: Geierhütte","lat":41.129,"lng":26.224,"kat":"voegel","region":"Thrakien & Evros","text":"Einziger Wald Europas, in dem man alle vier europäischen Geierarten sehen kann. 36 von 38 tagaktiven Greifvogelarten Europas kommen vor.","vogel":{"arten":"Mönchsgeier, Gänsegeier, Schmutzgeier, Schreiadler, Zwergadler","greif":true,"eule":false,"monate":[4,5,9]},"prio":1,"std":5,"bild":["Vultures_in_Dadia_Forest.JPG","Pjposullivan","CC BY-SA 3.0"]},
  {"id":"evros-delta","name":"Evros-Delta","lat":40.8,"lng":26.03,"kat":"voegel","region":"Thrakien & Evros","text":"Flussdelta an der Grenze zur Türkei, Ramsar-Feuchtgebiet.","vogel":{"arten":"Schelladler, Seeadler, Zwergblässgans, Rosaflamingo, Spornkiebitz","greif":true,"eule":false,"text":"Zwergblässgänse von Dezember bis März, Spornkiebitze ab April.","monate":[12,1,2,3,4,5]},"prio":1,"std":5,"bild":["Evros_4.jpg","DocWoKav","CC BY-SA 4.0"]},
  {"id":"samothraki","name":"Samothraki: Vathres","lat":40.487,"lng":25.6,"kat":"wasserfall","region":"Ägäis & Dodekanes","text":"Eine der gebirgigsten Inseln Griechenlands mit dem 1.611 Meter hohen Fengari und mehreren Wasserfällen.","baden":{"typ":"Quelle"},"bild":["20020800_Fonias_waterfall,_Samothrace_island_Thrace_Greece.jpg","Ggia","CC BY-SA 3.0"]},
  {"id":"vikos","name":"Vikos-Schlucht: Oxya","lat":39.914,"lng":20.755,"kat":"natur","region":"Epirus & Zagori","text":"Laut Guinness-Buch die tiefste Schlucht der Welt im Verhältnis zur Breite. Sie liegt in der Region Zagori, die UNESCO-Welterbe ist.","vogel":{"arten":"Steinadler, Gänsegeier, Mauerläufer","greif":true,"eule":false,"monate":[5,6,7,8,9]},"prio":1,"std":4,"bild":["Vikos_Gorge_(Φαρράγγι_του_Βίκου)_by_Pudelek.JPG","Pudelek","CC BY-SA 4.0"]},
  {"id":"kipi","name":"Steinbrücken von Kipi","lat":39.863,"lng":20.792,"kat":"kultur","region":"Epirus & Zagori","text":"Alte Bogenbrücken aus Stein, die früher die Dörfer von Zagori verbanden. Straßen kamen erst in den 1950er-Jahren.","prio":1,"std":1.5,"bild":["Plakidas_Kalogeriko_stone_bridge_Kipi_Zagori.jpg","Aneza Palaiou","CC BY-SA 4.0"]},
  {"id":"voidomatis","name":"Voidomatis bei Papingo","lat":39.966,"lng":20.69,"kat":"baden","region":"Epirus & Zagori","text":"Fluss bei den beiden Dörfern Megalo und Mikro Papingo.","prio":2,"std":3},
  {"id":"dodona","name":"Dodona","lat":39.546,"lng":20.788,"kat":"kultur","region":"Epirus & Zagori","text":"Ältestes Orakel Griechenlands, dem Zeus geweiht, mit einem antiken Theater.","prio":2,"std":1.5,"bild":["D70-0404-dodona.jpg","Onno Zweers","CC BY-SA 3.0"]},
  {"id":"amvrakikos","name":"Amvrakischer Golf: Salaora","lat":39.035,"lng":20.866,"kat":"voegel","region":"Epirus & Zagori","text":"Etwa 40 Kilometer langer, fast geschlossener Golf mit Lagunen, ein Nationalpark. Delfine und Meeresschildkröten leben hier.","geheim":true,"vogel":{"arten":"Krauskopfpelikan, Schelladler, Rohrweihe","greif":true,"eule":false,"monate":[10,11,12,1,2,3]},"tiere":{"arten":"Großer Tümmler, Unechte Karettschildkröte","monate":[5,6,7,8,9]},"prio":1,"std":3.5,"bild":["Κορωνησια_1.jpg","Despina Michailidou","CC BY-SA 4.0"]},
  {"id":"messolonghi","name":"Lagune von Messolonghi","lat":38.34,"lng":21.42,"kat":"voegel","region":"Epirus & Zagori","text":"Stadt zwischen großen Lagunen, die im griechischen Freiheitskampf eine wichtige Rolle spielte.","vogel":{"arten":"Rosaflamingo, Krauskopfpelikan, Fischadler, Gänsegeier","greif":true,"eule":false,"monate":[9,10,11,12,1,2,3,4,5]},"prio":2,"std":3,"bild":["Messolonghi_-_Aitoliko_Lagoon_House.jpg","Dimosthenis Eleftheriadis","CC BY-SA 4.0"]},
  {"id":"olympia","name":"Olympia","lat":37.6379,"lng":21.63,"kat":"kultur","region":"Peloponnes","text":"Heiligtum des Zeus und Austragungsort der antiken Olympischen Spiele. UNESCO-Welterbe.","museum":true,"prio":1,"std":3,"bild":["Philippeion_-_Olympia_-_2.jpg","Annatsach","CC BY-SA 4.0"]},
  {"id":"mykene","name":"Mykene","lat":37.7307,"lng":22.7562,"kat":"kultur","region":"Peloponnes","text":"Burg der Bronzezeit mit Löwentor und dem Schatzhaus des Atreus. Seit 1999 UNESCO-Welterbe.","museum":true,"prio":1,"std":2,"bild":["Lion_Gate,_Mycenae,_201510.jpg","Zde","CC BY-SA 4.0"]},
  {"id":"epidauros","name":"Theater von Epidauros","lat":37.596,"lng":23.0791,"kat":"kultur","region":"Peloponnes","text":"Theater aus dem späten 4. Jahrhundert vor Christus, berühmt für seine Akustik, für bis zu 14.000 Zuschauer. UNESCO-Welterbe.","prio":1,"std":2,"bild":["Epidauros_BW_2017-10-10_16-38-16.jpg","Berthold Werner","CC BY-SA 3.0"]},
  {"id":"nafplio","name":"Nafplio","lat":37.565,"lng":22.797,"kat":"kultur","region":"Peloponnes","text":"Von 1827 bis 1834 die erste Hauptstadt des modernen Griechenlands. Darüber liegt auf 216 Metern die venezianische Festung Palamidi.","prio":1,"std":3,"bild":["Nafplio-Palamidi_Castle.jpg","Georgios Karabelas","CC BY-SA 4.0"]},
  {"id":"korinth-kanal","name":"Kanal von Korinth","lat":37.928,"lng":22.99,"kat":"natur","region":"Peloponnes","text":"6,4 Kilometer langer Kanal durch die Landenge von Korinth, 1893 fertiggestellt und nur knapp 25 Meter breit.","prio":2,"std":0.5,"bild":["The_Corinth_Canal_(11489).jpg","KenSwe72","CC BY-SA 3.0"]},
  {"id":"monemvasia","name":"Monemvasia","lat":36.6876,"lng":23.056,"kat":"kultur","region":"Peloponnes","text":"Befestigte Stadt aus dem 6. Jahrhundert auf einem Felsen im Meer, mit dem Festland durch einen Damm verbunden.","prio":1,"std":3,"bild":["Monemvasia_(45393).jpg","KenSwe72","CC0"]},
  {"id":"mystras","name":"Mystras","lat":37.074,"lng":22.367,"kat":"kultur","region":"Peloponnes","text":"Byzantinische Ruinenstadt am Hang des Taygetos, im 14. und 15. Jahrhundert Hauptstadt des Despotats Morea. Seit 1989 UNESCO-Welterbe.","prio":1,"std":3,"bild":["Mystras,_Kloster_Pantanassa_SO_2015-09.jpg","HerrAdams","CC BY-SA 4.0"]},
  {"id":"elafonisos","name":"Elafonisos: Simos-Strand","lat":36.476,"lng":22.977,"kat":"kueste","region":"Peloponnes","text":"Kleine Insel vor der Peloponnes, bekannt für helle Sandstrände wie Simos.","baden":{"typ":"Meer"},"bild":["Elafonisos_island_Simos_Beach.jpg","Νίκος Α. Κανελλόπουλος","CC BY-SA 3.0"]},
  {"id":"mani-vathia","name":"Mani: Vathia","lat":36.454,"lng":22.467,"kat":"kultur","region":"Peloponnes","text":"Dorf aus festungsartigen Wohntürmen auf einem Felsvorsprung, heute wenig bewohnt.","vogel":{"arten":"Rötelfalke","greif":true,"eule":false,"monate":[3,4,5,9]},"prio":1,"std":3,"bild":["Vathia_Mani_Greece_2.jpg","Taxiarchos228","CC BY-SA 3.0"]},
  {"id":"voidokilia","name":"Voidokilia & Gialova-Lagune","lat":36.964,"lng":21.662,"kat":"voegel","region":"Peloponnes","text":"Halbrunde Sandbucht in Form des griechischen Buchstabens Omega. Hinter den Dünen liegt die Gialova-Lagune, wo auch das Afrikanische Chamäleon lebt.","vogel":{"arten":"Rosaflamingo, Fischadler, Rötelfalke, Braunsichler","greif":true,"eule":false,"monate":[3,4,5,9,10,11]},"tiere":{"arten":"Afrikanisches Chamäleon","monate":[4,5,7,9,10]},"baden":{"typ":"Meer"},"prio":1,"std":4,"bild":["2022_Voidokilia_Beach_Omega_or_ox_belly_bay.jpg","Chris06","CC0"]},
  {"id":"polylimnio","name":"Wasserfälle Polylimnio","lat":36.978,"lng":21.851,"kat":"wasserfall","region":"Peloponnes","text":"Mehrere kleine Seen übereinander, die durch Wasserfälle verbunden sind.","geheim":true,"baden":{"typ":"Quelle"},"prio":2,"std":2,"bild":["Polylimnio,_Messinia.jpg","Pavlos1988","CC BY-SA 4.0"]},
  {"id":"vouraikos","name":"Zahnradbahn Vouraikos-Schlucht","lat":38.193,"lng":22.17,"kat":"strasse","region":"Peloponnes","text":"Zahnradbahn mit 75 Zentimeter Spurweite, die auf 22 Kilometern von Diakopto durch die Schlucht nach Kalavryta fährt.","prio":2,"std":3,"bild":["Odontotos.jpg","Leonidas Kourmadas","CC BY-SA 4.0"]},
  {"id":"kyparissia-bucht","name":"Bucht von Kyparissia","lat":37.35,"lng":21.69,"kat":"tiere","region":"Peloponnes","text":"Strände mit dem zweitgrößten Bestand der Unechten Karettschildkröte im Mittelmeer. Die meisten Nester liegen zwischen Kyparissia und der Mündung der Neda.","geheim":true,"tiere":{"arten":"Unechte Karettschildkröte","text":"Nachts nicht an die Strände gehen und Nester nicht berühren.","monate":[4,5,6,8,9]},"prio":2,"std":2.5,"bild":["Loggerhead_seat_turtle_(Caretta_caretta).jpg","Pierre mkrs","CC0"]},
  {"id":"korfu","name":"Korfu: Altstadt","lat":39.6243,"lng":19.9217,"kat":"kultur","region":"Ionische Inseln","text":"Altstadt mit engen Gassen und Festungen aus der Zeit, als Korfu zu Venedig gehörte (1386 bis 1797). Seit 2007 UNESCO-Welterbe.","bild":["The_Old_Fortress_and_the_Old_Town_of_Corfu_-_September_2017.jpg","Martin Falbisoner","CC BY-SA 4.0"]},
  {"id":"paleokastritsa","name":"Korfu: Paleokastritsa","lat":39.674,"lng":19.707,"kat":"kueste","region":"Ionische Inseln","text":"Ort mit Klippen und Stränden, dazu ein Kloster von 1225 mit Museum.","baden":{"typ":"Meer"},"bild":["Corfu_Paleokastritsa_Beach_R01.jpg","Marc Ryckaert ( MJJR )","CC BY 3.0"]},
  {"id":"navagio","name":"Zakynthos: Schiffswrack-Bucht Navagio","lat":37.8595,"lng":20.6246,"kat":"kueste","region":"Ionische Inseln","text":"Bucht unter hohen Klippen, in der seit 1980 das Wrack des Küstenfrachters „Panagiotis“ liegt.","tipp":"Vorher prüfen, ob Strand und Aussichtspunkt zugänglich sind.","bild":["Navagio_beach_Zakynthos_3.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"zakynthos-schildkroeten","name":"Zakynthos: Bucht von Laganas","lat":37.717,"lng":20.863,"kat":"tiere","region":"Ionische Inseln","text":"Meeresnationalpark seit 1999, der erste im Mittelmeer zum Schutz von Meeresschildkröten.","vogel":{"arten":"Eleonorenfalke, Turteltaube","greif":true,"eule":false,"monate":[4,5,8,9]},"tiere":{"arten":"Unechte Karettschildkröte","monate":[5,6,7,8,9,10]},"bild":["Marathonisi,_in_Laganas_Bay,_Zakynthos_(1).jpg","Jimzoun","CC BY-SA 4.0"]},
  {"id":"myrtos","name":"Kefalonia: Myrtos","lat":38.343,"lng":20.536,"kat":"kueste","region":"Ionische Inseln","text":"Strand aus runden weißen Kieseln zwischen zwei Bergen.","baden":{"typ":"Meer"},"bild":["Myrtos_Beach,_Kefalonia.jpg","Matt Sims","CC BY 2.0"]},
  {"id":"porto-katsiki","name":"Lefkada: Porto Katsiki","lat":38.601,"lng":20.55,"kat":"kueste","region":"Ionische Inseln","text":"Bekannter Strand an der Westküste von Lefkada. Die Insel ist über einen Damm mit dem Festland verbunden.","baden":{"typ":"Meer"},"prio":1,"std":3,"bild":["Porto_Katsiki_Beach,_Lefkada,_Ionian_Islands,_Greece.jpg","Dimitra Papadimitriou","CC BY-SA 4.0"]},
  {"id":"oia","name":"Santorin: Oia","lat":36.4618,"lng":25.3753,"kat":"kultur","region":"Kykladen","text":"Dorf 70 bis 100 Meter über dem Meer am Nordrand der Caldera. Das Erdbeben von 1956 zerstörte einen Teil des Orts.","bild":["Thira_(Santorini)_-_Ia-01.jpg","Taxiarchos228","FAL"]},
  {"id":"akrotiri","name":"Santorin: Akrotiri","lat":36.3515,"lng":25.4036,"kat":"kultur","region":"Kykladen","text":"Stadt der Bronzezeit, die im 16. Jahrhundert vor Christus unter Vulkanasche verschwand. Die Asche hat die Fresken bewahrt.","museum":true,"bild":["Akrotiri_Archeological_Excavation_11.jpg","Ad Meskens You are free to use this picture for any purpose as …","CC BY-SA 4.0"]},
  {"id":"sarakiniko","name":"Milos: Sarakiniko","lat":36.7395,"lng":24.458,"kat":"kueste","region":"Kykladen","text":"Strand aus hellem Vulkangestein ohne Pflanzen. Den Namen hat er von sarazenischen Piraten.","baden":{"typ":"Meer"},"bild":["Sarakiniko_Beach_on_Milos_Island,_Greece_with_a_view_of_the_Aegean_Sea.jpg","dronepicr","CC BY 2.0"]},
  {"id":"delos","name":"Delos","lat":37.401,"lng":25.267,"kat":"kultur","region":"Kykladen","text":"Insel bei Mykonos, der Sage nach Geburtsort von Apollon und Artemis. Seit 1990 UNESCO-Welterbe.","museum":true,"bild":["Terrace_of_the_Lions_03.jpg","Bernard Gagnon","CC BY-SA 3.0"]},
  {"id":"naxos","name":"Naxos: Portara","lat":37.1102,"lng":25.3722,"kat":"kultur","region":"Kykladen","text":"Reste eines antiken Tempels am Hafen von Naxos, darunter das große Marmortor. Der Berg Zas ist mit 1.001 Metern der höchste der Kykladen.","vogel":{"arten":"Gänsegeier, Eleonorenfalke, Habichtsadler","greif":true,"eule":false,"monate":[4,5,6,8,9,10]},"bild":["Naxos_Νάξος_Chora_2020-08-20_28_Portara_Πορτάρα.jpg","Manfred Werner (Tsui)","CC BY-SA 4.0"]},
  {"id":"andros","name":"Andros","lat":37.838,"lng":24.936,"kat":"berg","region":"Kykladen","text":"Gebirgige Insel mit wasserreichen Tälern. Im Dorf Apoikia fließt die Quelle Sariza aus einem steinernen Löwenkopf.","geheim":true,"vogel":{"arten":"Eleonorenfalke","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"bild":["Andros_town.JPG","Vassilis Kyrtatas","Public domain"]},
  {"id":"knossos","name":"Kreta: Knossos","lat":35.298,"lng":25.1631,"kat":"kultur","region":"Kreta","text":"Größter und bekanntester Palast der Minoer. Seit 2025 UNESCO-Welterbe.","museum":true,"bild":["Knossos_palace.jpg","Theofanis Ampatzidis","CC BY-SA 4.0"]},
  {"id":"samaria","name":"Kreta: Samaria-Schlucht","lat":35.308,"lng":23.918,"kat":"berg","region":"Kreta","text":"16 Kilometer lange Schlucht, die auf 1.250 Metern beginnt und am Libyschen Meer endet. Nationalpark seit 1962.","vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler","greif":true,"eule":false,"monate":[4,5,7,9,10]},"bild":["Samaria_Gorge_09.jpg","Lapplaender","CC BY-SA 3.0 de"]},
  {"id":"balos","name":"Kreta: Balos","lat":35.583,"lng":23.589,"kat":"kueste","region":"Kreta","text":"Bucht mit Lagune zwischen der Halbinsel Gramvousa und dem Kap Tigani.","vogel":{"arten":"Eleonorenfalke, Gänsegeier","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"baden":{"typ":"Meer"},"bild":["BalosLagoonCreta.jpg","Mwchalmers","CC BY-SA 4.0"]},
  {"id":"elafonisi","name":"Kreta: Elafonisi","lat":35.271,"lng":23.541,"kat":"kueste","region":"Kreta","text":"Geschützte Insel mit rosa schimmernden Stränden. Bei ruhigem Wetter kann man durch das flache Wasser hinübergehen.","baden":{"typ":"Meer"},"bild":["Aerial_view_of_Elafonisi_beach_separating_Crete_and_Elafonisi_Island_in_Greece.jpg","dronepicr","CC BY 2.0"]},
  {"id":"chania","name":"Kreta: Chania","lat":35.519,"lng":24.017,"kat":"kultur","region":"Kreta","text":"Altstadt am alten Hafen, geprägt von der venezianischen Zeit. An der Hafenseite steht die Hassan-Pascha-Moschee.","bild":["Kreta_(GR),_Chania,_Alter_Hafen,_Leuchtturm_--_2023_--_8527.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"kourtaliotiko","name":"Kreta: Preveli & Kourtaliotiko-Schlucht","lat":35.154,"lng":24.474,"kat":"natur","region":"Kreta","text":"Schlucht im Süden Kretas, durch die eine Straße führt. An der Küste liegen Kloster und Strand von Preveli.","vogel":{"arten":"Gänsegeier, Bartgeier, Habichtsadler","greif":true,"eule":false,"monate":[4,5,6,8,9,10]},"baden":{"typ":"Meer"},"bild":["Preveli_Palm_Beach_01.JPG","Uoaei1","CC BY-SA 4.0"]},
  {"id":"skinakas","name":"Kreta: Psiloritis & Nida-Hochebene","lat":35.209,"lng":24.827,"kat":"berg","region":"Kreta","text":"Höchstes Gebirge Kretas mit 2.456 Metern. In der Idäischen Höhle soll Zeus geboren worden sein.","geheim":true,"vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler","greif":true,"eule":false,"monate":[4,5,6,8,9,10]},"nacht":{"text":"Auf dem Berg Skinakas steht das Observatorium der Universität Kreta."},"bild":["View_from_path_near_Nida,_076735.jpg","Zde","CC BY-SA 4.0"]},
  {"id":"rhodos","name":"Rhodos: Altstadt","lat":36.4445,"lng":28.2243,"kat":"kultur","region":"Ägäis & Dodekanes","text":"Mittelalterliche Altstadt der Johanniter mit dem Großmeisterpalast. UNESCO-Welterbe.","museum":true,"bild":["Street_of_the_Knights,_Medieval_City_of_Rhodes,_Greece.jpg","Julian Lupyan","CC0"]},
  {"id":"lindos","name":"Rhodos: Lindos","lat":36.0915,"lng":28.088,"kat":"kultur","region":"Ägäis & Dodekanes","text":"Dorf unter einer Akropolis mit dem Tempel der Athena Lindia, die im 14. Jahrhundert von den Johannitern befestigt wurde.","baden":{"typ":"Meer"},"bild":["Lindos_Rhodes_3.jpg","Jebulon","CC0"]},
  {"id":"symi","name":"Symi","lat":36.616,"lng":27.837,"kat":"kultur","region":"Ägäis & Dodekanes","text":"Hafenstadt mit bunten klassizistischen Häusern an den Hängen.","bild":["View_of_Symi_settlement_from_its_harbour.jpg","Szilas","Public domain"]},
  {"id":"nisyros","name":"Nisyros: Stefanos-Krater","lat":36.579,"lng":27.166,"kat":"berg","region":"Ägäis & Dodekanes","text":"Vulkaninsel, der Vulkan ist aktiv, bricht aber zurzeit nicht aus.","schauspiel":{"text":"In den Kratern tritt heißer Dampf aus."},"bild":["Nisyros_-_Stefanos_Caldera1.jpg","Taxiarchos228","FAL"]},
  {"id":"patmos","name":"Patmos: Johanneskloster","lat":37.309,"lng":26.548,"kat":"kultur","region":"Ägäis & Dodekanes","text":"Hier soll Johannes die Offenbarung empfangen haben. Kloster, Höhle der Apokalypse und der Ort Chora sind seit 1999 UNESCO-Welterbe.","bild":["Patmos,_Monastery_of_Saint_John_2.JPG","Odysses","CC BY-SA 3.0"]},
  {"id":"lesbos-kalloni","name":"Lesbos: Salinen von Kalloni","lat":39.213,"lng":26.258,"kat":"voegel","region":"Ägäis & Dodekanes","text":"Flaches Feuchtgebiet auf einer Insel, die zu den besten Orten der Welt für Vogelbeobachtung zählt.","vogel":{"arten":"Rosaflamingo, Rötelfalke, Schlangenadler, Türkenkleiber, Zwergohreule, Rotfußfalke","greif":true,"eule":true,"monate":[4,5]},"bild":["Flamingos_over_Kalloni_salt_pans.jpg","Nikostakis78","CC BY-SA 4.0"]},
  {"id":"lesbos-wald","name":"Lesbos: Versteinerter Wald","lat":39.205,"lng":25.9,"kat":"natur","region":"Ägäis & Dodekanes","text":"Baumstämme, die vor 17 bis 20 Millionen Jahren durch Vulkanausbrüche verschüttet wurden und versteinerten. Der Wald gehört zu einem Geopark.","vogel":{"arten":"Adlerbussard, Isabellsteinschmätzer, Rötelfalke","greif":true,"eule":false,"monate":[4,5]},"museum":true,"bild":["Petrified_forest,_Lesbos,_Greece.jpg","Giorgos ab1234","CC BY-SA 4.0"]},
  {"id":"alonissos","name":"Alonissos: Meeresnationalpark","lat":39.147,"lng":23.865,"kat":"tiere","region":"Ägäis & Dodekanes","text":"Der Meerespark wurde 1992 zum Schutz der Mittelmeer-Mönchsrobbe gegründet.","vogel":{"arten":"Eleonorenfalke, Korallenmöwe","greif":true,"eule":false,"monate":[5,6,7,8,9,10]},"tiere":{"arten":"Mönchsrobbe","monate":[5,6,7,8]},"bild":["Alonissos_cove.JPG","Catlemur","CC BY-SA 3.0"]}
 ]
});
