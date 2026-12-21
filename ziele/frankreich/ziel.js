// Reiseziel Frankreich für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "frankreich",
 "name": "Frankreich",
 "land": "Frankreich",
 "flagge": "🇫🇷",
 "untertitel": "Alpen, Atlantik, Geierschluchten, Provence und Korsika",
 "zentrum": [
  46.6,
  2.4
 ],
 "zoom": 6,
 "titelbild": "mont-saint-michel",
 "zeitzone": "Europe/Paris",
 "gezeiten": [
  "SHOM – Gezeiten",
  "https://maree.shom.fr/"
 ],
 "regionen": [
  "Paris & Umland",
  "Normandie & Norden",
  "Bretagne",
  "Loire & Atlantikküste",
  "Südwesten & Dordogne",
  "Pyrenäen",
  "Cevennen & Languedoc",
  "Provence & Côte d'Azur",
  "Alpen",
  "Auvergne & Zentralmassiv",
  "Elsass, Burgund & Champagne",
  "Korsika"
 ],
 "planer": {
  "starts": [
   {
    "id": "cdg",
    "name": "Flughafen Paris CDG",
    "lat": 49.0097,
    "lng": 2.5479
   },
   {
    "id": "strassburg",
    "name": "Grenze bei Straßburg",
    "lat": 48.5734,
    "lng": 7.8
   },
   {
    "id": "lys",
    "name": "Lyon",
    "lat": 45.7256,
    "lng": 5.0811
   },
   {
    "id": "mrs",
    "name": "Flughafen Marseille",
    "lat": 43.4393,
    "lng": 5.2214
   },
   {
    "id": "tls",
    "name": "Toulouse",
    "lat": 43.6293,
    "lng": 1.3678
   },
   {
    "id": "bia",
    "name": "Fähre Bastia (Korsika)",
    "lat": 42.701,
    "lng": 9.4515
   }
  ],
  "minTage": 4,
  "maxTage": 21,
  "standardTage": 12,
  "kmh": 75,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Autobahnen kosten Maut, in manchen Städten braucht man die Umweltplakette Crit'Air. Korsika am besten als eigene Reise planen."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9,
   10
  ],
  "text": "Mai, Juni, September und Oktober. Juli und August sind Hauptsaison.",
  "hinweise": {
   "1": "Skisaison, Kraniche in der Champagne",
   "2": "Skisaison, Kraniche ziehen zurück",
   "4": "Seevögel und Schmutzgeier sind zurück",
   "6": "Lavendelblüte beginnt",
   "7": "Lavendel, Pässe offen, Hauptsaison",
   "9": "Weinlese, Hirschbrunft",
   "10": "Greifvogelzug über die Pyrenäen",
   "11": "Kraniche am Lac du Der",
   "12": "Weihnachtsmärkte im Elsass"
  }
 },
 "strassen": [
  {
   "name": "Bison Futé – Verkehr und Pässe",
   "url": "https://www.bison-fute.gouv.fr/"
  },
  {
   "name": "Météo-France – Warnkarte",
   "url": "https://vigilance.meteofrance.fr/"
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
  {"id":"eiffelturm","name":"Eiffelturm und Trocadéro","lat":48.85826,"lng":2.2945,"kat":"kultur","region":"Paris & Umland","text":"330 Meter hoher Eisenfachwerkturm am Marsfeld nahe der Seine.","prio":1,"std":3,"bild":["Eiffel_tower_from_trocadero.jpg","NonOmnisMoriar","CC BY-SA 3.0"]},
  {"id":"louvre","name":"Louvre","lat":48.86115,"lng":2.33803,"kat":"kultur","region":"Paris & Umland","text":"Größtes und meistbesuchtes Kunstmuseum der Welt, mit der Mona Lisa.","museum":true,"prio":1,"std":4,"bild":["Louvre_Museum_Wikimedia_Commons.jpg","Benh LIEU SONG ( Flickr )","CC BY-SA 3.0"]},
  {"id":"notre-dame","name":"Notre-Dame und Île de la Cité","lat":48.85294,"lng":2.35005,"kat":"kultur","region":"Paris & Umland","text":"Gotische Kathedrale, seit Dezember 2024 nach dem Brand wieder geöffnet. In der Nähe steht die Sainte-Chapelle mit ihren Glasfenstern.","prio":1,"std":2.5,"bild":["Notre_Dame_Paris_front_facade_lower.jpg","Benh LIEU SONG","CC BY-SA 3.0"]},
  {"id":"orsay","name":"Musée d'Orsay","lat":48.85992,"lng":2.32658,"kat":"kultur","region":"Paris & Umland","text":"Kunstmuseum in einem Bahnhof, der zur Weltausstellung 1900 gebaut wurde.","museum":true,"prio":1,"std":2.5,"bild":["Musée_d'Orsay,_vue_interne_-_GT_2024_08_28.jpg","Terragio67","CC BY-SA 4.0"]},
  {"id":"montmartre","name":"Montmartre","lat":48.88681,"lng":2.34302,"kat":"kultur","region":"Paris & Umland","text":"Hügel mit der weißen Basilika Sacré-Cœur.","prio":2,"std":2.5,"bild":["Paris_-_Basilique_du_Sacré-Cœur_de_Montmartre_-_2025-09-30_23-31-57_001.jpg","Giò Terra ( Terragio67 )","CC BY-SA 4.0"]},
  {"id":"versailles","name":"Schloss Versailles","lat":48.80443,"lng":2.12029,"kat":"kultur","region":"Paris & Umland","text":"Eine der größten Palastanlagen Europas mit 75 Meter langem Spiegelsaal und Gärten. UNESCO-Welterbe.","prio":1,"std":5,"bild":["Chateau_Versailles_Galerie_des_Glaces.jpg","Photo: Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"fontainebleau","name":"Wald von Fontainebleau","lat":48.40812,"lng":2.62024,"kat":"natur","region":"Paris & Umland","text":"Eines der größten Waldgebiete Westeuropas mit bizarren Sandsteinfelsen, die Boulderer anziehen.","vogel":{"arten":"Schwarzspecht, Mittelspecht","greif":false,"eule":false,"monate":[2,3,4]},"tiere":{"arten":"Rothirsch","monate":[9,10]},"prio":2,"std":4,"bild":["Forêt_de_Fontainebleau_Rocher_de_Samoreau_@_Rocher_de_Bouligny_02.jpg","Rémih","CC BY-SA 4.0"]},
  {"id":"giverny","name":"Monets Garten Giverny","lat":49.07535,"lng":1.53379,"kat":"natur","region":"Normandie & Norden","text":"Haus und Garten von Claude Monet mit Seerosenteich und japanischer Brücke.","prio":2,"std":2.5,"bild":["The_Water_Lily_Pond,_Monet_bridge_(Giverny).jpg","Qwertzu111111","CC BY-SA 4.0"]},
  {"id":"etretat","name":"Étretat","lat":49.70732,"lng":0.1936,"kat":"kueste","region":"Normandie & Norden","text":"Seebad an weißen Kreideklippen mit Felstoren.","vogel":{"arten":"Dreizehenmöwe, Eissturmvogel, Wanderfalke","greif":true,"eule":false,"monate":[3,4,5,7,8]},"prio":1,"std":3,"bild":["Porte_d'Aval_(Vue_depuis_la_Manneporte).jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"honfleur","name":"Honfleur","lat":49.42018,"lng":0.23315,"kat":"kultur","region":"Normandie & Norden","text":"Hafenstadt mit schmalen, bis zu sechs Stockwerke hohen Häusern am alten Hafenbecken aus dem 17. Jahrhundert.","prio":2,"std":2,"bild":["Old_port_in_Honfleur._France.jpg","Ввласенко","CC BY-SA 3.0"]},
  {"id":"omaha","name":"Omaha Beach und Soldatenfriedhof","lat":49.35863,"lng":-0.85469,"kat":"kultur","region":"Normandie & Norden","text":"Landungsstrand der Alliierten vom Juni 1944. Auf dem amerikanischen Friedhof darüber liegen 9.389 Gräber.","prio":1,"std":3,"bild":["Cimetiere_americain_Colleville-sur-Mer.jpg","Photo: Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"bayeux","name":"Teppich von Bayeux","lat":49.27559,"lng":-0.70368,"kat":"kultur","region":"Normandie & Norden","text":"Altstadt mit Kathedrale. Der 68 Meter lange Teppich von Bayeux ist bis Juli 2027 im British Museum in London zu sehen.","prio":2,"std":2,"bild":["Bayeux_Tapestry_scene57_Harold_death.jpg","Myrabella","Public domain","Tod Harolds"]},
  {"id":"mont-saint-michel","name":"Mont-Saint-Michel","lat":48.63595,"lng":-1.51146,"kat":"kultur","region":"Normandie & Norden","text":"Felseninsel mit Abtei im Wattenmeer der Normandie, rund einen Kilometer vor der Küste. UNESCO-Welterbe.","tiere":{"arten":"Seehund","text":"In der Bucht regelmäßig gemeldet"},"prio":1,"std":4,"bild":["MSM_sunset_02.JPG","Benh LIEU SONG","CC BY 2.5"]},
  {"id":"somme","name":"Bucht der Somme: Marquenterre","lat":50.25992,"lng":1.57143,"kat":"voegel","region":"Normandie & Norden","text":"Größtes Ästuar Nordfrankreichs mit dem Parc du Marquenterre, in dem über 300 Vogelarten vorkommen.","vogel":{"arten":"Löffler, Säbelschnäbler, Weißstorch, Rohrweihe","greif":true,"eule":false,"monate":[3,4,5,6,9,10]},"tiere":{"arten":"Seehund, Kegelrobbe","text":"In der Bucht lebt eine Kolonie aus beiden Arten.","monate":[6,7,8,9,10,11]},"prio":1,"std":4,"bild":["Marquenterre_(Baie_de_Somme)_Spatule_blanche_Hdsr_1dMkIV_2019_08_15_201.jpg","Hyppolyte de Saint-Rambert","CC BY 4.0","Löffler im Marquenterre"]},
  {"id":"cap-blanc-nez","name":"Cap Blanc-Nez und Gris-Nez","lat":50.92633,"lng":1.71106,"kat":"kueste","region":"Normandie & Norden","text":"Steile Landspitze aus Kreide am Ärmelkanal. Bei klarem Wetter sieht man die Felsen von Dover.","vogel":{"arten":"Basstölpel, Wanderfalke","greif":true,"eule":false,"monate":[8,9,10,11]},"prio":2,"std":2.5,"bild":["Cap_Blanc-Nez_(vu_de_la_plage).jpg","JackyM59","CC BY-SA 4.0"]},
  {"id":"saint-malo","name":"Saint-Malo","lat":48.64972,"lng":-2.02366,"kat":"kultur","region":"Bretagne","text":"Ummauerte Hafenstadt. Der Gezeitenunterschied erreicht zwölf Meter, bei Niedrigwasser gehen Besucher zu Fuß zu den Inseln Grand Bé und Petit Bé.","schauspiel":{"text":"Bis zu zwölf Meter Unterschied zwischen Ebbe und Flut, einer der größten Europas"},"prio":1,"std":3,"bild":["Saint-Malo_intra_muros.jpg","Philippe Alès","CC BY-SA 4.0"]},
  {"id":"ploumanach","name":"Rosa Granitküste Ploumanac'h","lat":48.8375,"lng":-3.48335,"kat":"kueste","region":"Bretagne","text":"Bizarre Felsen aus rötlichem Granit an der Nordküste der Bretagne.","prio":1,"std":2.5,"bild":["Phare_de_Ploumanac'h_04.jpg","Stephan Sprinz","CC BY 4.0"]},
  {"id":"sept-iles","name":"Sept-Îles","lat":48.88281,"lng":-3.48091,"kat":"voegel","region":"Bretagne","text":"Inselgruppe vor Perros-Guirec. Auf der Île Rouzic brüten Papageitaucher, Trottellummen und Tordalken.","vogel":{"arten":"Basstölpel, Papageitaucher, Tordalk","greif":false,"eule":false,"monate":[4,5,6,7]},"tiere":{"arten":"Kegelrobbe","text":"Kleine Population auf den Inseln"},"bild":["Fous_de_Bassan_aux_Sept_Iles_(6).JPG","Ibex73","CC BY-SA 4.0"]},
  {"id":"crozon","name":"Halbinsel Crozon: Pointe de Pen-Hir","lat":48.25599,"lng":-4.62174,"kat":"kueste","region":"Bretagne","text":"Halbinsel mit dem felsigen Kap Pointe de Penhir, davor die Felsen Tas de Pois.","prio":1,"std":3,"bild":["Panorama_su_Pointe_de_Pen-Hir.jpg","Llorenzi","CC BY-SA 3.0"]},
  {"id":"pointe-du-raz","name":"Pointe du Raz","lat":48.03992,"lng":-4.73672,"kat":"kueste","region":"Bretagne","text":"72 Meter hohes Felskap im Westen der Bretagne. Durch die Meerenge davor ziehen starke Strömungen.","prio":1,"std":2,"bild":["Pointe_du_Raz,_La_Vieille,_Sein.jpg","Foudebassans","CC BY-SA 4.0"]},
  {"id":"carnac","name":"Steinreihen von Carnac","lat":47.59249,"lng":-3.08126,"kat":"kultur","region":"Bretagne","text":"Über 3.000 Menhire in langen Reihen, aufgestellt zwischen 4500 und 3300 v. Chr.","prio":1,"std":2,"bild":["Alignement_Menec_Carnac.jpg","Photo: Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"quiberon","name":"Côte Sauvage Quiberon","lat":47.52353,"lng":-3.15907,"kat":"kueste","region":"Bretagne","text":"Felsige Westküste der Halbinsel Quiberon.","prio":2,"std":2},
  {"id":"broceliande","name":"Wald von Paimpont","lat":48.019,"lng":-2.173,"kat":"natur","region":"Bretagne","text":"Wald von Paimpont, der als Sagenwald Brocéliande gilt. Hier wurde der Legende nach der Zauberer Merlin gebannt.","geheim":true,"prio":3,"std":2.5,"bild":["Fougères_dans_la_forêt_de_Paimpont-_juillet_2026_01.jpg","Gabriel from92","CC0"]},
  {"id":"chambord","name":"Schloss Chambord","lat":47.61607,"lng":1.51705,"kat":"kultur","region":"Loire & Atlantikküste","text":"Größtes Schloss der Loire mit 440 Räumen, 365 Feuerstellen und 84 Treppen. UNESCO-Welterbe Loiretal.","tiere":{"arten":"Rothirsch, Wildschwein","monate":[9,10]},"prio":1,"std":3,"bild":["Chambord_Castle_Northwest_facade.jpg","Benh LIEU SONG","CC BY-SA 3.0"]},
  {"id":"chenonceau","name":"Schloss Chenonceau","lat":47.32462,"lng":1.07042,"kat":"kultur","region":"Loire & Atlantikküste","text":"Schloss mit einer Galerie, die den Fluss Cher überbrückt.","prio":1,"std":2.5,"bild":["Schloss_Chenonceau.JPG","Taxiarchos228","CC BY-SA 3.0"]},
  {"id":"villandry","name":"Gärten von Villandry","lat":47.34057,"lng":0.51461,"kat":"natur","region":"Loire & Atlantikküste","text":"Renaissanceschloss von 1536 mit französischen Gärten im Stil des 16. Jahrhunderts.","prio":2,"std":2,"bild":["The_fountain._Villandry,_France.jpg","Ввласенко","CC BY-SA 3.0"]},
  {"id":"brenne","name":"La Brenne","lat":46.75477,"lng":1.17296,"kat":"voegel","region":"Loire & Atlantikküste","text":"Regionaler Naturpark mit langen Ketten von Teichen und Seen, die im Mittelalter angelegt wurden.","geheim":true,"vogel":{"arten":"Fischadler, Schlangenadler, Weißbart-Seeschwalbe, Rohrweihe","greif":true,"eule":false,"monate":[4,5,6,7]},"prio":1,"std":4,"bild":["Brenne_-_Mézières-en-Brenne_(36)_-_Prairie_et_étang_à_proximité_des_Guillaumières.jpg","Floppy36","CC BY-SA 3.0"]},
  {"id":"la-rochelle","name":"La Rochelle und Île de Ré","lat":46.15724,"lng":-1.15236,"kat":"kultur","region":"Loire & Atlantikküste","text":"Hafenstadt mit mittelalterlichen Türmen. Eine Brücke führt auf die Île de Ré mit Salinen und Sandstränden.","vogel":{"arten":"Ringelgans, Löffler","greif":false,"eule":false,"monate":[10,11,12,1,2]},"film":[{"titel":"Jäger des verlorenen Schatzes","text":"Hier wurden die Szenen mit dem U-Boot gedreht."}],"prio":2,"std":4,"bild":["Port_La_Rochelle_tours.jpg","Jebulon","CC0"]},
  {"id":"dune-du-pilat","name":"Dune du Pilat","lat":44.58878,"lng":-1.21417,"kat":"natur","region":"Loire & Atlantikküste","text":"Höchste Wanderdüne Europas, bis 110 Meter hoch und 2,7 Kilometer lang.","prio":1,"std":2.5,"bild":["Sommet_de_la_Dune_du_Pilat.jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"teich","name":"Vogelreservat Le Teich","lat":44.64679,"lng":-1.03596,"kat":"voegel","region":"Loire & Atlantikküste","text":"110 Hektar großes Vogelreservat am Becken von Arcachon mit über 320 Arten, 80 davon brüten hier.","vogel":{"arten":"Weißstorch, Löffler, Blaukehlchen, Fischadler","greif":true,"eule":false,"monate":[3,4,5,8,9,10]},"prio":1,"std":3,"bild":["Water_rail_(Rallus_aquaticus).jpg","Hobbyfotowiki","CC0"]},
  {"id":"biarritz","name":"Biarritz","lat":43.48407,"lng":-1.57047,"kat":"baden","region":"Loire & Atlantikküste","text":"Seebad am Atlantik und bekannter Surfort.","baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Grande_plage_de_Biarritz_en_2025.jpg","Christian David","CC BY-SA 4.0"]},
  {"id":"lascaux","name":"Lascaux IV","lat":45.05789,"lng":1.16952,"kat":"kultur","region":"Südwesten & Dordogne","text":"Nachbildungen der Höhle mit ihren berühmten Malereien aus der Altsteinzeit. Das Original ist geschlossen. UNESCO-Welterbe.","museum":true,"prio":1,"std":2.5,"bild":["Lascaux-IV_von_Snøhetta.jpg","JanManu","CC BY-SA 4.0"]},
  {"id":"la-roque-gageac","name":"La Roque-Gageac und Beynac","lat":44.826,"lng":1.184,"kat":"kultur","region":"Südwesten & Dordogne","text":"Dorf am Nordufer der Dordogne unter einer Felswand.","prio":1,"std":3,"bild":["Castle_Tarde_in_La_Roque-Gageac.jpg","Krzysztof Golik","CC BY-SA 4.0"]},
  {"id":"rocamadour","name":"Rocamadour","lat":44.7994,"lng":1.6178,"kat":"kultur","region":"Südwesten & Dordogne","text":"Wallfahrtsort an einer steilen Felsklippe im Alzou-Tal.","vogel":{"arten":"Gänsegeier","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":1,"std":3,"bild":["Rocamadour,_Lot,_Midi-Pyrénées,_france.jpg","Dynamosquito from France","CC BY-SA 2.0"]},
  {"id":"padirac","name":"Schlund von Padirac","lat":44.8582,"lng":1.75039,"kat":"natur","region":"Südwesten & Dordogne","text":"75 Meter tiefer, 33 Meter breiter Schacht zu einem unterirdischen Fluss.","prio":2,"std":2.5,"bild":["Padirac_-_Gouffre_-_09.jpg","Benjamin Smith","CC BY-SA 4.0"]},
  {"id":"cordes","name":"Cordes-sur-Ciel","lat":44.064,"lng":1.953,"kat":"kultur","region":"Südwesten & Dordogne","text":"Mittelalterliche Bastide auf einem Hügel, gegründet 1222.","prio":2,"std":2,"bild":["Aerial_image_of_Cordes-sur-Ciel_(view_from_the_southwest).jpg","Carsten Steger","CC BY-SA 4.0"]},
  {"id":"gavarnie","name":"Cirque de Gavarnie","lat":42.69574,"lng":-0.0103,"kat":"wasserfall","region":"Pyrenäen","text":"Felsenkessel mit 422 Meter hohem Wasserfall, dem höchsten Frankreichs. UNESCO-Welterbe.","vogel":{"arten":"Bartgeier, Gänsegeier, Steinadler, Schmutzgeier","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":1,"std":4.5,"bild":["Cirque_de_Gavarnie,_Haute-Pyrénées,_France.jpg","Benh LIEU SONG","CC BY-SA 2.0"]},
  {"id":"pic-du-midi","name":"Pic du Midi de Bigorre","lat":42.93678,"lng":0.14161,"kat":"berg","region":"Pyrenäen","text":"2.877 Meter hoher Berg mit astronomischem Observatorium. Eine Seilbahn fährt ganzjährig ab La Mongie.","nacht":{"text":"Standort eines astronomischen Observatoriums.","monate":[9,10,11,12,1,2,3]},"prio":1,"std":4,"bild":["France_Hautes-Pyrenees_Pic_du_Midi_de_Bigorre_emetteur_TDF_01.jpg","Calips","CC BY-SA 3.0"]},
  {"id":"pont-d-espagne","name":"Pont d'Espagne und Lac de Gaube","lat":42.85092,"lng":-0.13983,"kat":"natur","region":"Pyrenäen","text":"Steinbrücke in den Pyrenäen am Zusammenfluss zweier Bergbäche.","tiere":{"arten":"Murmeltier, Pyrenäen-Gämse","monate":[5,6,7,8,9]},"prio":1,"std":4,"bild":["Vignemale-Lac_de_Gaube-19740720.jpg","Daniel VILLAFRUELA","CC BY-SA 4.0"]},
  {"id":"ossau","name":"Falaise aux Vautours, Vallée d'Ossau","lat":43.03616,"lng":-0.42128,"kat":"voegel","region":"Pyrenäen","text":"Geierreservat von 1974 bei Aste-Béon mit dem Museum „Falaise aux Vautours“.","vogel":{"arten":"Gänsegeier, Schmutzgeier, Bartgeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8]},"prio":1,"std":2.5,"bild":["Vallee_Ossau.jpg","Photo: Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"organbidexka","name":"Col d'Organbidexka","lat":43.03527,"lng":-1.02293,"kat":"voegel","region":"Pyrenäen","text":"Pass im Baskenland auf einer Zugroute über die Pyrenäen. Vogelkundler zählen hier jedes Jahr von Mitte Juli bis Ende November.","geheim":true,"reisezeit":{"monate":[8,9,10,11],"text":"Zählung von Mitte Juli bis Ende November"},"vogel":{"arten":"Rotmilan, Schwarzmilan, Wespenbussard, Gänsegeier, Kranich","greif":true,"eule":false,"monate":[8,9,10,11]},"prio":2,"std":3,"bild":["Organbidexka-Mendizar.JPG","Iñaki LLM","CC BY-SA 3.0"]},
  {"id":"carcassonne","name":"Carcassonne","lat":43.20633,"lng":2.36405,"kat":"kultur","region":"Cevennen & Languedoc","text":"Festungsstadt mit doppelter Mauer und 52 Türmen. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Cité_de_Carcassonne_–_Porte_de_l'Est_(1).jpg","Lynx1211","CC BY-SA 4.0"]},
  {"id":"peyrepertuse","name":"Katharerburg Peyrepertuse","lat":42.87081,"lng":2.55547,"kat":"kultur","region":"Cevennen & Languedoc","text":"Ruine einer Felsenburg in den Corbières, größte Katharerfestung im heutigen Frankreich.","vogel":{"arten":"Steinadler, Gänsegeier","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"prio":2,"std":2.5,"bild":["Châteaux_du_Pays_cathare_-_Château_de_Peyrepertuse_-_20.jpg","H. Zell","CC BY-SA 3.0"]},
  {"id":"jonte","name":"Geierschlucht Gorges de la Jonte","lat":44.19935,"lng":3.25823,"kat":"voegel","region":"Cevennen & Languedoc","text":"300 bis 450 Meter tiefe Kalkschlucht mit Geierkolonien und dem Besucherzentrum „Maison des vautours“.","vogel":{"arten":"Gänsegeier, Mönchsgeier, Schmutzgeier, Bartgeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9,10]},"prio":1,"std":3,"bild":["00_0409_Belvédère_des_vautours_-_Gorges_de_la_Jonte.jpg","W. Bulach","CC BY-SA 4.0"]},
  {"id":"tarn","name":"Gorges du Tarn: Point Sublime","lat":44.31239,"lng":3.24305,"kat":"natur","region":"Cevennen & Languedoc","text":"Lange Kalkschlucht des Tarn mit dem Aussichtspunkt Point Sublime.","prio":1,"std":3,"bild":["View_of_Gorges_du_Tarn_from_Point_Sublime_17.jpg","Krzysztof Golik","CC BY-SA 4.0"]},
  {"id":"millau","name":"Viadukt von Millau","lat":44.07992,"lng":3.02235,"kat":"kultur","region":"Cevennen & Languedoc","text":"Mit Pfeilern bis 343 Meter die höchste Brücke Europas und mit 2.460 Metern die längste Schrägseilbrücke der Welt.","prio":2,"std":1.5,"bild":["00_0237_Millau_-_Département_Aveyron.jpg","W. Bulach","CC BY-SA 4.0"]},
  {"id":"pont-du-gard","name":"Pont du Gard","lat":43.94707,"lng":4.5356,"kat":"kultur","region":"Cevennen & Languedoc","text":"Römischer Aquädukt mit drei Etagen, 49 Meter hoch. UNESCO-Welterbe.","prio":1,"std":2,"bild":["Pont_du_Gard_(30).jpg","Krzysztof Golik","CC BY-SA 4.0"]},
  {"id":"camargue","name":"Camargue: Pont de Gau","lat":43.4889,"lng":4.40407,"kat":"voegel","region":"Provence & Côte d'Azur","text":"Vogelpark Pont de Gau im Rhonedelta mit wilden Flamingos.","vogel":{"arten":"Rosaflamingo, Schlangenadler, Rohrweihe, Purpurreiher","greif":true,"eule":false,"text":"Flamingos sind das ganze Jahr gemeldet.","monate":[4,5,6,7,8,9]},"tiere":{"arten":"Camargue-Pferd"},"prio":1,"std":3.5,"bild":["Parc_ornithologique_de_Pont-de-Gau_-_Phoenicopterus_roseus_-_27.jpg","Benjamin Smith","CC BY-SA 4.0"]},
  {"id":"alpilles","name":"Les Baux und die Alpilles","lat":43.74397,"lng":4.79681,"kat":"kultur","region":"Provence & Côte d'Azur","text":"Dorf unter einer der flächenmäßig größten Burgruinen Frankreichs.","vogel":{"arten":"Schmutzgeier, Uhu, Habichtsadler","greif":true,"eule":true,"monate":[3,4,5,6]},"prio":2,"std":3,"bild":["Castle_of_Les_Baux-de-Provence_cf01.jpg","Christian Ferrer","CC BY-SA 4.0"]},
  {"id":"avignon","name":"Papstpalast Avignon","lat":43.95071,"lng":4.80769,"kat":"kultur","region":"Provence & Côte d'Azur","text":"Einer der größten gotischen Paläste Europas. Von der Brücke Saint-Bénézet stehen noch vier von 22 Bögen. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Avignon_Papstpalast_Gartenseite_20250629.jpg","Uoaei1","CC BY-SA 4.0"]},
  {"id":"roussillon","name":"Ockerfelsen von Roussillon","lat":43.89969,"lng":5.29859,"kat":"natur","region":"Provence & Côte d'Azur","text":"Dorf an roten Ockerfelsen. Der Abbau lief hier bis 1930.","prio":1,"std":2,"bild":["Roussillon_Vaucluse_sentier_des_ocres_2013_06.jpg","François de Dijon","CC BY-SA 3.0"]},
  {"id":"senanque","name":"Abtei Sénanque und Gordes","lat":43.93098,"lng":5.18928,"kat":"kultur","region":"Provence & Côte d'Azur","text":"Zisterzienserkloster in der Gemeinde Gordes.","reisezeit":{"monate":[6,7],"text":"Zeit der Lavendelblüte in der Provence"},"prio":2,"std":2,"bild":["Abbaye-senanque-gordes-iso.jpg","Greudin","Public domain"]},
  {"id":"valensole","name":"Lavendel auf dem Plateau von Valensole","lat":43.838,"lng":6.01,"kat":"natur","region":"Provence & Côte d'Azur","text":"Hochebene mit Feldern voller Lavandin, Weizen und Mandelbäumen.","reisezeit":{"monate":[6,7],"text":"Lavendelblüte"},"schauspiel":{"text":"Lavendelblüte","monate":[6,7]},"prio":1,"std":2.5,"bild":["Lavender_fields_of_Valensole,_2019.jpg","https://www.reddit.com/user/Grafixart-Photo","CC BY-SA 4.0"]},
  {"id":"verdon","name":"Gorges du Verdon","lat":43.79134,"lng":6.39927,"kat":"natur","region":"Provence & Côte d'Azur","text":"21 Kilometer lange, bis zu 700 Meter tiefe Schlucht des türkisfarbenen Verdon. Sie endet am Stausee Lac de Sainte-Croix.","vogel":{"arten":"Gänsegeier, Mönchsgeier, Schmutzgeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9]},"baden":{"typ":"See","text":"Lac de Sainte-Croix"},"prio":1,"std":5,"bild":["Verdon_Gorge_1.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"calanques","name":"Calanques: En-Vau","lat":43.20097,"lng":5.50108,"kat":"kueste","region":"Provence & Côte d'Azur","text":"Nationalpark mit Kalkfelsen und schmalen Buchten zwischen Marseille und Cassis.","tipp":"Vorab prüfen, ob Wege wegen Brandgefahr gesperrt sind.","vogel":{"arten":"Habichtsadler, Wanderfalke, Uhu","greif":true,"eule":true,"monate":[2,3,4,5]},"baden":{"typ":"Meer"},"prio":1,"std":5,"bild":["En-Vau_calanque_1.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"porquerolles","name":"Porquerolles","lat":43.00024,"lng":6.2023,"kat":"baden","region":"Provence & Côte d'Azur","text":"Größte der Inseln von Hyères vor der Mittelmeerküste.","baden":{"typ":"Meer"},"bild":["Beach-Notre-Dame-Porquerolles.jpg","PQR","CC BY-SA 3.0"]},
  {"id":"nizza","name":"Nizza","lat":43.69465,"lng":7.2799,"kat":"kultur","region":"Provence & Côte d'Azur","text":"Großstadt an der Côte d'Azur mit der Promenade des Anglais. UNESCO-Welterbe.","baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Nice_Baie_des_anges_02.jpg","Cayambe","CC BY-SA 3.0"]},
  {"id":"mercantour","name":"Vallée des Merveilles, Mercantour","lat":44.06526,"lng":7.44062,"kat":"berg","region":"Provence & Côte d'Azur","text":"Hochtal mit rund 40.000 Felsgravuren am Mont Bégo, viele aus der Bronzezeit.","geheim":true,"reisezeit":{"monate":[6,7,8,9],"text":"Hochgebirge, im Winter Schnee"},"vogel":{"arten":"Steinadler, Bartgeier","greif":true,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Alpensteinbock, Gämse","monate":[6,7,8,9]},"prio":2,"std":7,"bild":["Lac_du_Diable_-_Vallée_des_Merveilles_-_July_2007_-_panoramio.jpg","Santiago Puig Vilado…","CC BY-SA 3.0"]},
  {"id":"aiguille-du-midi","name":"Aiguille du Midi","lat":45.87864,"lng":6.88735,"kat":"berg","region":"Alpen","text":"3.842 Meter hoher Gipfel im Mont-Blanc-Massiv, seit 1955 mit der Seilbahn ab Chamonix erschlossen.","tipp":"Auch im Sommer Winterjacke mitnehmen.","prio":1,"std":4,"bild":["AiguilleDuMidiTM.jpg","Nicolas Sanchez","CC BY-SA 3.0"]},
  {"id":"lac-blanc","name":"Lac Blanc","lat":45.98262,"lng":6.88886,"kat":"berg","region":"Alpen","text":"Bergsee oberhalb von Chamonix gegenüber dem Mont-Blanc-Massiv.","reisezeit":{"monate":[6,7,8,9],"text":"Hochgebirge, im Winter Schnee"},"tiere":{"arten":"Alpensteinbock, Murmeltier","monate":[6,7,8,9]},"prio":1,"std":5,"bild":["Chamonix_-_Lac_Blanc_4.jpg","Tiia Monto","CC BY-SA 3.0"]},
  {"id":"annecy","name":"Annecy","lat":45.89857,"lng":6.12706,"kat":"kultur","region":"Alpen","text":"Altstadt mit Burg, durch die der Abfluss des Sees fließt. Der Lac d'Annecy wird von Bergflüssen mit sehr sauberem Wasser gespeist.","baden":{"typ":"See","text":"Im Juli durchschnittlich 22 Grad"},"prio":1,"std":3,"bild":["Palais_de_l'Isle_in_Annecy_11.jpg","Tournasol7","CC BY-SA 4.0"]},
  {"id":"vanoise","name":"Nationalpark Vanoise: Pralognan","lat":45.382,"lng":6.72,"kat":"berg","region":"Alpen","text":"Erster Nationalpark Frankreichs, gegründet 1963.","reisezeit":{"monate":[6,7,8,9],"text":"Hochgebirge, im Winter Schnee"},"vogel":{"arten":"Bartgeier, Steinadler","greif":true,"eule":false,"monate":[6,7,8,9]},"tiere":{"arten":"Alpensteinbock, Gämse, Murmeltier","monate":[6,7,8,9]},"prio":2,"std":5,"bild":["Lac_du_Col_de_la_Vanoise_et_Pointes_de_Pierre_Brune_(août_2022).JPG","Florian Pépellin","CC BY-SA 4.0"]},
  {"id":"iseran","name":"Col de l'Iseran","lat":45.41711,"lng":7.03085,"kat":"strasse","region":"Alpen","text":"Mit 2.764 Metern der höchste asphaltierte Pass der Alpen.","reisezeit":{"monate":[6,7,8,9],"text":"Im Winter gesperrt"},"prio":2,"std":3,"bild":["Col_de_l'Iseran_(Savoie,_2007).JPG","Florian Pépellin","CC BY-SA 3.0"]},
  {"id":"galibier","name":"Col du Galibier","lat":45.06414,"lng":6.40786,"kat":"strasse","region":"Alpen","text":"2.642 Meter hoher Alpenpass, oft Teil der Tour de France.","reisezeit":{"monate":[6,7,8,9],"text":"Im Winter gesperrt"},"prio":2,"std":2.5,"bild":["Galibier.jpg","Stephan Brunker","CC BY-SA 3.0"]},
  {"id":"ecrins","name":"Pré de Madame Carle, Écrins","lat":44.91632,"lng":6.4202,"kat":"berg","region":"Alpen","text":"Nationalpark am Fuß der 4.102 Meter hohen Barre des Écrins. Der Glacier Blanc ist der längste Gletscher des Massivs.","reisezeit":{"monate":[6,7,8,9],"text":"Hochgebirge, im Winter Schnee"},"tiere":{"arten":"Murmeltier, Gämse","monate":[6,7,8,9]},"prio":2,"std":5,"bild":["Barre_des_Écrins_&_Glacier_Blanc.JPG","Jmcc150","CC BY-SA 4.0"]},
  {"id":"mont-aiguille","name":"Mont Aiguille und Vercors","lat":44.84179,"lng":5.55222,"kat":"natur","region":"Alpen","text":"Tafelberg aus Kalk im Vercors, 1492 zum ersten Mal bestiegen.","vogel":{"arten":"Gänsegeier, Bartgeier, Raufußkauz","greif":true,"eule":true,"text":"Der nahe Cirque d'Archiane hat die größte Gänsegeierkolonie des Vercors und einen Geierpfad.","monate":[4,5,6,7,8,9]},"tiere":{"arten":"Alpensteinbock","monate":[6,7,8,9]},"prio":2,"std":3.5},
  {"id":"baronnies","name":"Geier von Rémuzat, Baronnies","lat":44.415,"lng":5.355,"kat":"voegel","region":"Alpen","text":"Felsen Rocher du Caire bei Rémuzat, wo zwischen 1996 und 2001 Gänsegeier wieder angesiedelt wurden.","geheim":true,"vogel":{"arten":"Gänsegeier, Mönchsgeier, Schmutzgeier, Bartgeier","greif":true,"eule":false,"monate":[3,4,5,6,7,8,9,10]},"prio":1,"std":3,"bild":["REMUZAT_-_vu_du_rocher_du_Caire.JPG","Mcleclat","CC BY-SA 3.0"]},
  {"id":"lyon","name":"Lyon","lat":45.76228,"lng":4.82259,"kat":"kultur","region":"Auvergne & Zentralmassiv","text":"Altstadt mit den Traboules genannten Hausdurchgängen und der Basilika auf dem Fourvière-Hügel. UNESCO-Welterbe.","prio":1,"std":4,"bild":["Basilique_de_Fourvière_from_Saone_(Lyon).jpg","MickaëlG","CC BY-SA 3.0","Basilika Fourvière"]},
  {"id":"puy-de-dome","name":"Puy de Dôme","lat":45.77265,"lng":2.96441,"kat":"berg","region":"Auvergne & Zentralmassiv","text":"Höchster Vulkan der Chaîne des Puys, einer 30 Kilometer langen Kette erloschener Vulkane. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Puy_de_Dôme_-_136.jpg","© William Crochot / Wikimedia Commons","CC BY-SA 4.0"]},
  {"id":"sancy","name":"Puy de Sancy","lat":45.52824,"lng":2.81401,"kat":"berg","region":"Auvergne & Zentralmassiv","text":"Mit 1.885 Metern höchster Berg des Zentralmassivs.","tiere":{"arten":"Gämse, Mufflon, Murmeltier","monate":[5,6,7,8,9]},"prio":2,"std":4,"bild":["Puy_de_Sancy_and_cable_car_station.JPG","Myself - Herby talk thyme","CC BY-SA 4.0"]},
  {"id":"puy-mary","name":"Puy Mary","lat":45.10931,"lng":2.67625,"kat":"strasse","region":"Auvergne & Zentralmassiv","text":"Berg vulkanischen Ursprungs im Cantal.","prio":2,"std":2.5,"bild":["Puy_Mary_face_Est.jpg","Jmp48","CC BY-SA 3.0"]},
  {"id":"le-puy","name":"Le Puy-en-Velay","lat":45.05009,"lng":3.88276,"kat":"kultur","region":"Auvergne & Zentralmassiv","text":"Ausgangspunkt des Jakobswegs Via Podiensis, mit der Kapelle Saint-Michel d'Aiguilhe auf einem Vulkanfelsen.","prio":2,"std":2.5,"bild":["Le_rocher_de_l'Aiguilhe_et_sa_chapelle_St-Michel_01.JPG","Hélène Grenier","CC BY-SA 3.0"]},
  {"id":"allier","name":"Loire und Allier: Bec d'Allier","lat":46.959,"lng":3.075,"kat":"voegel","region":"Auvergne & Zentralmassiv","text":"Zusammenfluss von Loire und Allier.","geheim":true,"vogel":{"arten":"Fischadler, Flussseeschwalbe, Bienenfresser","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":3,"std":2,"bild":["15_Bec_d'allier_(Vue_de_cuffy_18).jpg","Skymatt","CC BY-SA 3.0"]},
  {"id":"strassburg","name":"Straßburg","lat":48.58189,"lng":7.75105,"kat":"kultur","region":"Elsass, Burgund & Champagne","text":"Münster aus rosa Vogesensandstein, gebaut von 1176 bis 1439, und das Viertel Petite France. UNESCO-Welterbe.","prio":1,"std":4,"bild":["Straßburg_(Frankreich),_Petite_France_--_2011_--_1759.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"colmar","name":"Colmar","lat":48.07432,"lng":7.35971,"kat":"kultur","region":"Elsass, Burgund & Champagne","text":"Altstadt mit dem Viertel „Klein-Venedig“ und dem Isenheimer Altar im Museum Unterlinden.","museum":true,"prio":1,"std":3,"bild":["Petite_Venise_depuis_le_pont_de_la_rue_des_Écoles_(Colmar)_(8).jpg","Gzen92","CC BY-SA 4.0"]},
  {"id":"riquewihr","name":"Riquewihr und Weinstraße","lat":48.166,"lng":7.297,"kat":"kultur","region":"Elsass, Burgund & Champagne","text":"Weinort im Elsass, dessen Ortskern Fußgängerzone ist.","prio":2,"std":2,"bild":["Riquewihr_Rue_des_Remparts.JPG","Torsade de Pointes","Public domain"]},
  {"id":"hunawihr","name":"Storchenpark Hunawihr","lat":48.17999,"lng":7.32264,"kat":"voegel","region":"Elsass, Burgund & Champagne","text":"Storchenpark im Elsass.","vogel":{"arten":"Weißstorch","greif":false,"eule":false,"monate":[3,4,5,6,7]},"prio":2,"std":2,"bild":["Cigogne_blanche_juvénile_(Ciconia_ciconia).jpg","Gzen92","CC BY-SA 4.0"]},
  {"id":"hohneck","name":"Hohneck und Route des Crêtes","lat":48.03761,"lng":7.01629,"kat":"strasse","region":"Elsass, Burgund & Champagne","text":"Kammstraße durch die Vogesen am Gipfel Hohneck.","tiere":{"arten":"Gämse","monate":[5,6,7,8,9,10]},"prio":1,"std":3.5,"bild":["Hohneck_von_Südosten.jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"lac-du-der","name":"Lac du Der","lat":48.5796,"lng":4.74494,"kat":"voegel","region":"Elsass, Burgund & Champagne","text":"Größter Stausee Frankreichs. Jedes Jahr ziehen hier 200.000 bis 350.000 Kraniche durch.","reisezeit":{"monate":[10,11,12,1,2,3],"text":"Kranichzeit"},"vogel":{"arten":"Kranich, Seeadler, Silberreiher","greif":true,"eule":false,"monate":[10,11,12,1,2]},"schauspiel":{"text":"Im November 2014 wurden an einem Tag über 206.000 Kraniche gezählt.","monate":[11]},"prio":1,"std":3.5,"bild":["Lac_de_Der_DSC_0062.JPG","Pline","CC BY-SA 3.0"]},
  {"id":"reims","name":"Kathedrale von Reims","lat":49.25377,"lng":4.03392,"kat":"kultur","region":"Elsass, Burgund & Champagne","text":"Gotische Kathedrale, in der die französischen Könige gekrönt wurden. UNESCO-Welterbe.","prio":2,"std":2.5,"bild":["Cathédrale_ND_de_Reims_-_façade_ouest_(09).JPG","Fab5669","CC BY-SA 3.0","Westportal"]},
  {"id":"beaune","name":"Hôtel-Dieu Beaune","lat":47.02216,"lng":4.83682,"kat":"kultur","region":"Elsass, Burgund & Champagne","text":"Hospital von 1443 mit bunten Dächern aus glasierten Ziegeln, bis 1971 in Betrieb.","museum":true,"prio":2,"std":2,"bild":["Hospices_beaune_toits1.jpg","Jebulon","Public domain"]},
  {"id":"vezelay","name":"Vézelay","lat":47.46633,"lng":3.7485,"kat":"kultur","region":"Elsass, Burgund & Champagne","text":"Romanische Basilika auf einem Hügel. UNESCO-Welterbe.","schauspiel":{"text":"Zur Sommersonnenwende fallen mittags Lichtpunkte genau auf die Mittelachse der Kirche.","monate":[6]},"prio":2,"std":2,"bild":["Vézelay_-_Basilique_Sainte-Marie-Madeleine_-_Extérieur_-_03.jpg","Benjamin Smith","CC BY-SA 4.0"]},
  {"id":"baume","name":"Cirque de Baume-les-Messieurs","lat":46.6903,"lng":5.63915,"kat":"wasserfall","region":"Elsass, Burgund & Champagne","text":"Talkessel mit gut hundert Meter hohen Felswänden. Unter der Quelle des Dard liegt ein großer Wulst aus Kalktuff.","vogel":{"arten":"Wanderfalke, Uhu","greif":true,"eule":true,"monate":[2,3,5]},"prio":2,"std":3,"bild":["Baume-les-Messieurs_(39)_Cascade_des_tufs_-_01.jpg","GO69","CC BY-SA 4.0"]},
  {"id":"bonifacio","name":"Bonifacio","lat":41.387,"lng":9.159,"kat":"kultur","region":"Korsika","text":"Oberstadt auf einer schmalen Landzunge, die rund 70 Meter senkrecht ins Meer abfällt.","prio":1,"std":3.5,"bild":["Aerial_image_of_Bonifacio_(view_from_the_southwest).jpg","Carsten Steger","CC BY-SA 4.0"]},
  {"id":"scandola","name":"Scandola und Golf von Girolata","lat":42.35688,"lng":8.56134,"kat":"kueste","region":"Korsika","text":"Naturreservat an der Westküste Korsikas. UNESCO-Welterbe.","vogel":{"arten":"Fischadler, Wanderfalke","greif":true,"eule":false,"monate":[4,5,6,7,8]},"bild":["Réserve_naturelle_scandola_(62731).jpg","LySioS-wkp","CC BY-SA 4.0"]},
  {"id":"calanche-piana","name":"Calanche de Piana","lat":42.25252,"lng":8.63281,"kat":"strasse","region":"Korsika","text":"Felsen aus rötlichem Granit rund 400 Meter über dem Meer. Die enge Straße D81 führt hindurch. UNESCO-Welterbe.","prio":1,"std":2,"bild":["01_Calanche_Piana.jpg","Photo: Myrabella / Wikimedia Commons","CC BY-SA 3.0"]},
  {"id":"restonica","name":"Restonica-Tal und Lac de Melu","lat":42.21296,"lng":9.02266,"kat":"berg","region":"Korsika","text":"Granitschlucht oberhalb von Corte. Vom Talende führen Wege zu den Seen Melo und Capitello.","tipp":"Die Straße wurde 2023 durch Stürme beschädigt. Vorher nach der Zufahrt fragen.","vogel":{"arten":"Steinadler, Bartgeier","greif":true,"eule":false,"monate":[5,6,7,8,9]},"prio":1,"std":5,"bild":["Corte_lac_de_Melu_et_Lombarduccio.jpg","Pierre Bona","CC BY-SA 4.0"]},
  {"id":"bavella","name":"Aiguilles de Bavella","lat":41.79587,"lng":9.22496,"kat":"berg","region":"Korsika","text":"Bis 1.855 Meter hohe Granittürme am 1.218 Meter hohen Pass Col de Bavella.","tiere":{"arten":"Mufflon","monate":[4,5,6,7,8,9]},"prio":1,"std":3,"bild":["0_Aiguilles_de_Bavella_JPG1.jpg","Jean-Pol GRANDMONT","CC BY 3.0"]},
  {"id":"palombaggia","name":"Palombaggia","lat":41.5561,"lng":9.3218,"kat":"baden","region":"Korsika","text":"Heller Sandstrand mit roten Felsen und Schirmkiefern.","baden":{"typ":"Meer"},"prio":2,"std":3,"bild":["Plage_de_Palombaggia_(Corse-du-Sud).JPG","Arbarossa","CC BY-SA 3.0"]},
  {"id":"biguglia","name":"Étang de Biguglia","lat":42.61123,"lng":9.47038,"kat":"voegel","region":"Korsika","text":"Große Lagune südlich von Bastia, wichtig für Wasservögel.","geheim":true,"vogel":{"arten":"Rosaflamingo, Rohrweihe, Fischadler, Purpurreiher","greif":true,"eule":false,"monate":[3,4,5,9,10]},"prio":3,"std":2,"bild":["Biguglia-Etang-3.jpg","Pierre Bona","CC BY-SA 3.0"]}
 ]
});
