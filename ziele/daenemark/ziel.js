// Reiseziel Dänemark für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "daenemark",
 "name": "Dänemark",
 "land": "Dänemark",
 "flagge": "🇩🇰",
 "untertitel": "Nordseestrände, Wanderdünen, Kreidefelsen und Inselstädtchen von Skagen bis Bornholm",
 "zentrum": [
  56,
  10.5
 ],
 "zoom": 7,
 "titelbild": "mons-klint",
 "zeitzone": "Europe/Copenhagen",
 "regionen": [
  "Kopenhagen & Nordseeland",
  "Møn, Lolland & Südseeland",
  "Fünen & Inseln",
  "Südjütland & Wattenmeer",
  "Westküste & Limfjord",
  "Nordjütland & Skagen",
  "Ostjütland & Djursland",
  "Bornholm"
 ],
 "planer": {
  "starts": [
   {
    "id": "cph",
    "name": "Flughafen Kopenhagen",
    "lat": 55.618,
    "lng": 12.656
   },
   {
    "id": "bll",
    "name": "Flughafen Billund",
    "lat": 55.7403,
    "lng": 9.1518
   },
   {
    "id": "flensburg",
    "name": "Grenze bei Flensburg",
    "lat": 54.806,
    "lng": 9.33
   },
   {
    "id": "rodby",
    "name": "Fähre Puttgarden–Rødby",
    "lat": 54.655,
    "lng": 11.351
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 10,
  "kmh": 70,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Bornholm, Ærø und Mandø plant er nicht ein, die sind gute Extratage. Die Brücken über den Großen Belt und den Öresund kosten Maut.",
  "hotelHinweis": "Geschätzte Richtwerte pro Nacht im Doppelzimmer in der Hochsaison (Juli und August), umgerechnet in Euro. Außerhalb der Saison oft günstiger."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   7,
   8,
   9
  ],
  "text": "Mai bis September ist es am wärmsten, Juli und August sind Ferienzeit an den Küsten. Im März, April und Oktober tanzen im Wattenmeer die Starenschwärme.",
  "hinweise": {
   "3": "Starenschwärme im Marschland bei Tønder",
   "4": "Starenschwärme und Greifvogelzug bei Skagen",
   "5": "Buchenwälder in frischem Grün, viel Sonne",
   "7": "Hauptsaison, Meer am wärmsten",
   "9": "Hirschbrunft in Dyrehaven, Kronhirsche in Westjütland",
   "10": "Starenschwärme, Bernstein nach Stürmen"
  }
 },
 "strassen": [
  {
   "name": "Vejdirektoratet – Verkehrslage",
   "url": "https://trafikkort.vejdirektoratet.dk/"
  },
  {
   "name": "DMI – Wetter und Warnungen",
   "url": "https://www.dmi.dk/"
  }
 ],
 "gezeiten": [
  "DMI: Wasserstand",
  "https://www.dmi.dk/vandstand"
 ],
 "hotelAnzahl": 75,
 "waehrung": "EUR",
 "einheit": "km",
 "kategorien": {
  "kueste": {
   "name": "Küste, Seen & Inseln",
   "c": "#0b7285"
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
  }
 },
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten und Hotels: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"nyhavn","name":"Nyhavn","lat":55.67974,"lng":12.59089,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Hafenkanal von 1673 mit bunten Giebelhäusern und alten Holzschiffen. Hans Christian Andersen wohnte hier in drei Häusern.","foto":{"zeit":"Morgens","text":"Von der Nyhavnsbroen nach Westen, die Sonnenseite liegt im Norden"},"prio":1,"std":1,"bild":["Kopenhagen_(DK),_Nyhavn_--_2017_--_1711.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"tivoli","name":"Tivoli","lat":55.67342,"lng":12.56918,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Vergnügungspark von 1843 mitten in der Stadt, mit alter Holzachterbahn, Gärten und Abendbeleuchtung.","tipp":"Am schönsten ab der Dämmerung, wenn die Lampen angehen.","prio":1,"std":3,"bild":["Fountain_in_Tivoli_Gardens,_Copenhagen,_20220618_1307_7156.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"rosenborg","name":"Schloss Rosenborg","lat":55.68569,"lng":12.57742,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Renaissanceschloss Christians IV. mit den Kronjuwelen im Keller. Der Schlosspark Kongens Have ist frei zugänglich.","museum":true,"prio":2,"std":1.5,"bild":["Rosenborg_Castle_in_Copenhagen2.jpg","Marco Almbauer","CC0"]},
  {"id":"nationalmuseet","name":"Nationalmuseum Kopenhagen","lat":55.67471,"lng":12.57435,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Dänische Geschichte von der Eiszeit bis heute, mit Sonnenwagen von Trundholm und Moorfunden.","museum":true,"prio":2,"std":2,"bild":["Kopenhagen_(DK),_Nationalmuseum_--_2017_--_1473-9.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"louisiana","name":"Louisiana Museum","lat":55.96935,"lng":12.54316,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Museum für moderne Kunst direkt am Öresund, mit Skulpturenpark und Blick nach Schweden.","museum":true,"prio":1,"std":2.5},
  {"id":"kronborg","name":"Schloss Kronborg","lat":56.03905,"lng":12.62121,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Festung an der engsten Stelle des Öresunds, Schauplatz von Shakespeares Hamlet. UNESCO-Welterbe.","museum":true,"prio":1,"std":2,"bild":["Kronborg_April_2026_06.jpg","ArildV","CC BY-SA 4.0"]},
  {"id":"frederiksborg","name":"Schloss Frederiksborg","lat":55.93506,"lng":12.30174,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Größtes Renaissanceschloss Skandinaviens, auf drei Inseln in einem See, mit barockem Garten.","museum":true,"foto":{"zeit":"Nachmittags","text":"Vom Barockgarten über den See auf das Schloss"},"prio":1,"std":2,"bild":["Frederiksborg_Slot_i_sol.jpg","Kresten Hartvig Klit","CC BY-SA 2.5"]},
  {"id":"dyrehaven","name":"Jægersborg Dyrehave","lat":55.79417,"lng":12.56648,"kat":"tiere","region":"Kopenhagen & Nordseeland","text":"Alter königlicher Jagdpark mit mächtigen Eichen und rund 2.000 Hirschen nördlich von Kopenhagen.","foto":{"zeit":"Sonnenaufgang","text":"Hirsche im Nebel auf der Eremitagesletten"},"tiere":{"arten":"Rothirsch, Damhirsch, Sikahirsch","text":"Freie Rudel auf der Ebene vor der Eremitage, mit Abstand gut zu fotografieren","monate":[9,10]},"prio":2,"std":2,"bild":["Eremitageslottet_på_Dyrehaven_4_2010-02-13.jpg","Guillaume Baviere","CC BY 2.0"]},
  {"id":"roskilde-dom","name":"Dom zu Roskilde","lat":55.64264,"lng":12.08043,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Backsteingotik und Grablege von rund 40 dänischen Königinnen und Königen. UNESCO-Welterbe.","prio":2,"std":1,"bild":["Roskilde_domkirke,_exteriör_8.jpg","Väsk","CC BY-SA 3.0"]},
  {"id":"wikingerschiffe","name":"Wikingerschiffsmuseum Roskilde","lat":55.65087,"lng":12.08147,"kat":"kultur","region":"Kopenhagen & Nordseeland","text":"Fünf Schiffe aus dem 11. Jahrhundert, gehoben aus dem Fjord. Im Museumshafen liegen Nachbauten.","museum":true,"prio":1,"std":1.5,"bild":["View_of_Viking_Ship_Museum_from_Roskilde_Fjord.jpg","Jami430","CC BY-SA 4.0"]},
  {"id":"mons-klint","name":"Møns Klint","lat":54.96606,"lng":12.54834,"kat":"kueste","region":"Møn, Lolland & Südseeland","text":"Kreidefelsen bis 128 Meter über der Ostsee. Holztreppen führen vom Buchenwald hinunter zum Strand.","tipp":"Am Strand nach Donnerkeilen und versteinerten Seeigeln suchen.","vogel":{"arten":"Wanderfalke","greif":true,"eule":false,"text":"Wanderfalken brüten in der Klippe, vom Strand und von den Aussichtspunkten zu sehen","monate":[4,5,6,7]},"foto":{"zeit":"Sonnenaufgang","text":"Vom Strand unterhalb der Klippen, das Licht kommt vom Meer"},"prio":1,"std":3,"bild":["Møns_Klint_chalk_cliffs_3.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"mon-sternenpark","name":"Sternenpark Møn","lat":54.955,"lng":12.4,"kat":"natur","region":"Møn, Lolland & Südseeland","text":"Møn und Nyord sind als Dark-Sky-Gebiet ausgewiesen, eines der dunkelsten in Dänemark.","geheim":true,"nacht":{"text":"Kaum Streulicht, Milchstraße mit bloßem Auge","monate":[9,10,11,12,1,2,3,4]},"prio":3,"std":1.5,"bild":["Mons_klint_20130729_115_(9696282867).jpg","News Oresund","CC BY 2.0"]},
  {"id":"nyord","name":"Nyord","lat":55.04125,"lng":12.19549,"kat":"voegel","region":"Møn, Lolland & Südseeland","text":"Winzige Insel mit autofreiem Hafendorf und großen Salzwiesen, über eine Brücke erreichbar.","geheim":true,"vogel":{"arten":"Rohrweihe, Seeadler, Kornweihe, Gänse, Säbelschnäbler","greif":true,"eule":false,"text":"Beobachtungsturm an der Straße über die Wiesen","monate":[3,4,5,9,10,11]},"prio":3,"std":1.5,"bild":["Nyord_-_Lodsudkigshuset.jpg","Erik Christensen","CC BY 3.0"]},
  {"id":"stevns-klint","name":"Stevns Klint","lat":55.2791,"lng":12.44577,"kat":"kueste","region":"Møn, Lolland & Südseeland","text":"In der Klippe sieht man die dunkle Schicht vom Asteroideneinschlag vor 66 Millionen Jahren. Die alte Kirche von Højerup steht halb über dem Abgrund.","prio":2,"std":1.5,"bild":["Stevns_Klint_-_Højerup_Gamle_Kirke.jpg","Hubertus45","CC BY-SA 3.0"]},
  {"id":"faergegarden-camp","name":"Waldturm Camp Adventure","lat":55.25317,"lng":11.97701,"kat":"natur","region":"Møn, Lolland & Südseeland","text":"45 Meter hoher, gedrehter Aussichtsturm, der über eine lange Rampe durch den Wald nach oben führt.","prio":2,"std":2,"bild":["Forest_Tower_-_Camp_Adventure,_Gisselfeld1.jpg","Stig Nygaard","CC BY 2.0"]},
  {"id":"odense-andersen","name":"H.C.-Andersen-Haus Odense","lat":55.3984,"lng":10.39061,"kat":"kultur","region":"Fünen & Inseln","text":"Museum über den Märchendichter mit runden Holzbauten und Gärten im alten Viertel.","museum":true,"prio":2,"std":1.5},
  {"id":"egeskov","name":"Schloss Egeskov","lat":55.17619,"lng":10.49015,"kat":"kultur","region":"Fünen & Inseln","text":"Wasserschloss von 1554, gebaut auf Eichenpfählen im See. Dazu Gärten, Labyrinthe und Oldtimer.","prio":1,"std":2.5,"bild":["Egeskov_Slot_spejling_Edit_2.jpg","Malene Thyssen","CC BY-SA 3.0"]},
  {"id":"aeroskobing","name":"Ærøskøbing","lat":54.88966,"lng":10.41117,"kat":"kultur","region":"Fünen & Inseln","text":"Fachwerkstädtchen aus dem 17. und 18. Jahrhundert auf der Insel Ærø, bunte Badehäuschen am Strand Vesterstrand.","tipp":"Fähre ab Svendborg, am besten mit dem Rad über die Insel.","foto":{"zeit":"Sonnenuntergang","text":"Badehäuschen am Vesterstrand"},"bild":["Ærøskøbing_gågade.jpg","Erik Christensen","CC BY-SA 3.0"]},
  {"id":"ribe","name":"Ribe","lat":55.3284,"lng":8.76478,"kat":"kultur","region":"Südjütland & Wattenmeer","text":"Älteste Stadt Dänemarks mit krummen Gassen, Dom und Nachtwächterrunden.","tipp":"Vom Domturm sieht man bis zum Wattenmeer.","prio":1,"std":2,"bild":["RibeVue.jpg","Hjart","CC BY-SA 4.0"]},
  {"id":"mando","name":"Mandø","lat":55.28123,"lng":8.55533,"kat":"kueste","region":"Südjütland & Wattenmeer","text":"Wattinsel, die man bei Ebbe über einen Weg im Meer erreicht, meist mit dem Traktorbus.","schauspiel":{"text":"Der Zufahrtsweg verschwindet zweimal am Tag im Meer","monate":[4,5,6,7,8,9,10]},"tiere":{"arten":"Seehund, Kegelrobbe","text":"Robben auf den Sandbänken, geführte Touren","monate":[6,7,8,9]},"bild":["Mandø_Brugs_store_Denmark_(2026-08-11)_1.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"sort-sol","name":"Sort Sol bei Tønder","lat":54.96388,"lng":8.69514,"kat":"voegel","region":"Südjütland & Wattenmeer","text":"In der Marsch sammeln sich abends riesige Starenschwärme und verdunkeln den Himmel, daher der Name „schwarze Sonne“.","vogel":{"arten":"Star, Wanderfalke, Seeadler, Rohrweihe","greif":true,"eule":false,"text":"Greifvögel jagen die Schwärme bei Sonnenuntergang, Schlafplätze wechseln","monate":[3,4,9,10]},"schauspiel":{"text":"Hunderttausende Stare formen Wolken am Abendhimmel","monate":[3,4,9,10]},"prio":1,"std":2,"bild":["Sort_sol_pdfnet.jpg","Tommy Hansen","Public domain"]},
  {"id":"romo-sonderstrand","name":"Rømø Sønderstrand","lat":55.08598,"lng":8.52503,"kat":"kueste","region":"Südjütland & Wattenmeer","text":"Kilometerbreiter Sandstrand, den man mit dem Auto befahren darf. Strandsegler und Buggys im Süden.","baden":{"typ":"Meer","text":"Flach, bei Ebbe weit zum Wasser"},"prio":2,"std":2,"bild":["Lakolk_Strand_beach_Rømø_Denmark_(2026-08-10)_1.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"legoland","name":"Legoland Billund","lat":55.73593,"lng":9.12676,"kat":"kultur","region":"Südjütland & Wattenmeer","text":"Der erste Legoland-Park, eröffnet 1968, mit Miniaturland aus Millionen Steinen.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"prio":2,"std":6,"bild":["Billund_Legoland_12.jpg","Andrzej Otrębski","CC BY-SA 4.0"]},
  {"id":"jelling","name":"Runensteine von Jelling","lat":55.75671,"lng":9.41972,"kat":"kultur","region":"Südjütland & Wattenmeer","text":"Königshügel und Runensteine aus dem 10. Jahrhundert, der große gilt als Taufschein Dänemarks. UNESCO-Welterbe.","museum":true,"prio":1,"std":1.5,"bild":["Jelling_rune_stones.2.ajb.jpg","Ajepbah","CC BY-SA 3.0"]},
  {"id":"blavandshuk","name":"Blåvandshuk","lat":55.55783,"lng":8.08325,"kat":"kueste","region":"Westküste & Limfjord","text":"Westlichster Punkt Dänemarks mit weißem Leuchtturm. Am Strand stehen Bunker mit Pferdeköpfen.","vogel":{"arten":"Seetaucher, Trauerente, Raubmöwen, Merlin","greif":true,"eule":false,"text":"Vogelzug über See, morgens mit Spektiv an der Spitze","monate":[8,9,10,11]},"prio":2,"std":1.5,"bild":["Blåvandshuk_-_Leuchtturm9.jpg","Taxiarchos228","FAL"]},
  {"id":"tirpitz","name":"Tirpitz-Museum","lat":55.5504,"lng":8.1722,"kat":"kultur","region":"Westküste & Limfjord","text":"In die Dünen geschnittenes Museum an einem alten Bunker, mit großer Bernsteinausstellung.","museum":true,"prio":2,"std":1.5,"bild":["Tirpitz_Museum_exterior_01.jpg","Sintakso","CC BY-SA 4.0"]},
  {"id":"filso","name":"Filsø","lat":55.7,"lng":8.23,"kat":"voegel","region":"Westküste & Limfjord","text":"Renaturierter See hinter den Dünen, einst trockengelegt und seit 2012 wieder geflutet.","geheim":true,"vogel":{"arten":"Seeadler, Fischadler, Wanderfalke, Kurzschnabelgans","greif":true,"eule":false,"text":"Vom Damm Kærgårdvej und den Beobachtungshütten","monate":[3,4,9,10,11]},"tiere":{"arten":"Rothirsch","text":"Große Rudel in der Kærgård Plantage nebenan","monate":[9,10]},"prio":3,"std":2,"bild":["Lake_Filsø,_Storeholm_isle.jpg","Mipani","CC0"]},
  {"id":"thy-cold-hawaii","name":"Klitmøller","lat":57.04015,"lng":8.49851,"kat":"kueste","region":"Westküste & Limfjord","text":"Fischerdorf mit dem Spitznamen „Cold Hawaii“, Treffpunkt der Wind- und Wellensurfer.","schauspiel":{"text":"Hohe Nordseewellen bei Westwind, Surfer dicht vor der Mole","monate":[9,10,11,3,4]},"baden":{"typ":"Meer","text":"Wellen und Strömung beachten"},"prio":1,"std":2,"bild":["Klitmøller_kitesurfing_Cold_Hawaii_Denmark_(2026-08-17)_1.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"thy-nationalpark","name":"Nationalpark Thy","lat":56.95,"lng":8.42,"kat":"natur","region":"Westküste & Limfjord","text":"Dänemarks ältester Nationalpark mit Dünenheide, Kiefernwald und klaren Heideseen.","vogel":{"arten":"Kranich, Fischadler, Ziegenmelker, Bruchwasserläufer","greif":true,"eule":false,"text":"Vogelschutzgebiet Hanstholm und See Sjørring","monate":[4,5,6]},"nacht":{"text":"Eine der dunkelsten Küsten Dänemarks","monate":[9,10,11,12,1,2,3]},"prio":2,"std":3,"bild":["Nørre_Vorupør_Coast_2012-11-18.jpg","Slaunger","CC BY-SA 3.0"]},
  {"id":"bulbjerg","name":"Bulbjerg","lat":57.15841,"lng":9.02492,"kat":"kueste","region":"Westküste & Limfjord","text":"47 Meter hoher Kalkfelsen, die einzige Vogelklippe auf dem dänischen Festland.","geheim":true,"vogel":{"arten":"Dreizehenmöwe, Eissturmvogel","greif":false,"eule":false,"text":"Dreizehenmöwen brüten in der Wand","monate":[4,5,6,7]},"prio":3,"std":1,"bild":["Bulbjerg_bunker_Denmark_(2024-08-25).jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"bovbjerg","name":"Bovbjerg Klint","lat":56.51318,"lng":8.11968,"kat":"kueste","region":"Westküste & Limfjord","text":"Steilküste mit rotem Leuchtturm, in dem heute Café und Ausstellungen sind.","foto":{"zeit":"Sonnenuntergang","text":"Leuchtturm vor der Abendsonne"},"prio":3,"std":1,"bild":["Bovbjerg_Fyr_-_Ansicht_(33).jpg","Ragnar1904","CC BY-SA 4.0"]},
  {"id":"grenen","name":"Grenen","lat":57.74624,"lng":10.65017,"kat":"kueste","region":"Nordjütland & Skagen","text":"Nordspitze Dänemarks, an der Nordsee und Ostsee sichtbar aufeinandertreffen.","tipp":"Mit dem Traktorbus „Sandormen“ oder zu Fuß in etwa 30 Minuten zur Spitze. Baden ist verboten.","vogel":{"arten":"Wespenbussard, Mäusebussard, Rotmilan, Merlin, Steinadler","greif":true,"eule":false,"text":"Greifvogelzug im Frühjahr bei Ost- und Südostwind","monate":[4,5]},"schauspiel":{"text":"Wellen zweier Meere laufen gegeneinander"},"tiere":{"arten":"Kegelrobbe, Seehund","text":"Robben liegen oft an der Spitze, Abstand halten"},"prio":1,"std":2,"bild":["Grenen_Skagen_Odde_(2024-08-24).jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"skagens-museum","name":"Skagens Museum","lat":57.72452,"lng":10.59679,"kat":"kultur","region":"Nordjütland & Skagen","text":"Bilder der Skagen-Maler Krøyer und Ancher, die hier das besondere Licht suchten.","museum":true,"prio":2,"std":1.5,"bild":["Skagens_Museum_2017_(37252127714).jpg","Skagens Kunstmuseer","CC BY-SA 2.0"]},
  {"id":"rabjerg-mile","name":"Råbjerg Mile","lat":57.64781,"lng":10.40961,"kat":"natur","region":"Nordjütland & Skagen","text":"Größte Wanderdüne Nordeuropas, sie zieht jedes Jahr rund 15 Meter nach Osten.","schauspiel":{"text":"Wüstenlandschaft in Bewegung"},"foto":{"zeit":"Sonnenuntergang","text":"Rippelmuster im Streiflicht"},"prio":1,"std":1.5,"bild":["Råbjerg_Mile_Denmark_(2026-08-21)_15.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"tilsandede-kirke","name":"Versandete Kirche Skagen","lat":57.71364,"lng":10.55056,"kat":"kultur","region":"Nordjütland & Skagen","text":"Vom Dünensand begrabene Kirche, nur der weiße Turm schaut noch heraus.","prio":2,"std":0.5,"bild":["Den_tilsandede_kirke_(Sankt_Laurentii_Kirke)_Denmark_(2026-08-21)_2.jpg","Olgierd Rudak","CC BY-SA 4.0"]},
  {"id":"rubjerg-knude","name":"Rubjerg Knude","lat":57.44905,"lng":9.77549,"kat":"kueste","region":"Nordjütland & Skagen","text":"Leuchtturm auf einer Steilküste voller Flugsand. 2019 wurde er auf Schienen 70 Meter landeinwärts geschoben.","foto":{"zeit":"Sonnenuntergang","text":"Von der Düne auf den Turm, dahinter das Meer"},"prio":1,"std":1.5,"bild":["Rubjerg_Knude_Fyr_2015.jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"lille-vildmose","name":"Lille Vildmose","lat":56.88767,"lng":10.22101,"kat":"tiere","region":"Nordjütland & Skagen","text":"Größtes Hochmoor Nordwesteuropas, mit wieder angesiedelten Elchen.","vogel":{"arten":"Steinadler, Seeadler, Kranich, Sumpfohreule","greif":true,"eule":true,"text":"Beobachtungstürme am Birkesø und Møllesø","monate":[2,3,4,10,11]},"tiere":{"arten":"Elch, Rothirsch, Wildschwein","text":"Elche im eingezäunten Moorgebiet, am besten früh und spät","monate":[5,6,7,8,9]},"prio":1,"std":3,"bild":["Lille_Vildmose_from_viewpoint.jpg","Wusel007","CC BY-SA 3.0"]},
  {"id":"aarhus-aros","name":"ARoS Aarhus","lat":56.14971,"lng":10.20391,"kat":"kultur","region":"Ostjütland & Djursland","text":"Kunstmuseum mit begehbarem Regenbogenring von Ólafur Elíasson auf dem Dach.","museum":true,"prio":1,"std":2,"bild":["Your_rainbow_panorama_på_taget_af_ARoS_Aarhus_Kunstmuseum.jpg","Ssjensby","CC BY-SA 4.0"]},
  {"id":"den-gamle-by","name":"Den Gamle By","lat":56.15896,"lng":10.19152,"kat":"kultur","region":"Ostjütland & Djursland","text":"Freilichtmuseum mit Stadthäusern aus ganz Dänemark, Stadtviertel von etwa 1860 bis 1974.","museum":true,"prio":1,"std":2.5,"bild":["Den_Gamle_By,_Aarhus,_Denmark_28.jpg","Simon Burchell","CC BY-SA 4.0"]},
  {"id":"moesgaard","name":"Moesgaard Museum","lat":56.08635,"lng":10.22252,"kat":"kultur","region":"Ostjütland & Djursland","text":"Archäologie unter einem schrägen Grasdach, mit dem 2.000 Jahre alten Grauballe-Mann.","museum":true,"prio":2,"std":2.5,"bild":["Moesgaard_fra_SV.jpg","Nico-dk","CC BY-SA 3.0"]},
  {"id":"mols-bjerge","name":"Mols Bjerge","lat":56.20419,"lng":10.52981,"kat":"natur","region":"Ostjütland & Djursland","text":"Nationalpark mit runden Grashügeln und Bronzezeitgräbern über der Bucht.","foto":{"zeit":"Sonnenuntergang","text":"Von Trehøje über drei Buchten"},"prio":2,"std":2.5,"bild":["Kvæg_Mols_Bjerge.jpg","Fugit hora","CC BY-SA 4.0"]},
  {"id":"himmelbjerget","name":"Himmelbjerget","lat":56.10521,"lng":9.68508,"kat":"natur","region":"Ostjütland & Djursland","text":"147 Meter hoher Aussichtsberg über den Seen von Silkeborg, erreichbar auch mit dem Raddampfer Hjejlen.","prio":3,"std":1.5,"bild":["Himmelbjerget_2011.jpg","Poul Krogsgård","CC0"]},
  {"id":"hammershus","name":"Hammershus","lat":55.27091,"lng":14.75519,"kat":"kultur","region":"Bornholm","text":"Größte Burgruine Nordeuropas, auf einem Felsen 74 Meter über der Ostsee.","foto":{"zeit":"Sonnenuntergang","text":"Vom Weg Richtung Hammeren auf die Ruine"},"bild":["Bornholm_Hammershus_01.jpg","Unukorno","CC BY 4.0"]},
  {"id":"dueodde","name":"Dueodde","lat":54.9918,"lng":15.07429,"kat":"kueste","region":"Bornholm","text":"Strand aus so feinem Sand, dass er früher für Sanduhren verwendet wurde.","baden":{"typ":"Meer","text":"Flach und feinsandig"},"bild":["Dueodde,_Bornholm_(2012-07-09),_by_Klugschnacker_in_Wikipedia_(1).JPG","Klugschnacker","CC BY-SA 3.0"]},
  {"id":"helligdomsklipperne","name":"Helligdomsklipperne","lat":55.22346,"lng":14.8938,"kat":"kueste","region":"Bornholm","text":"Bis 22 Meter hohe Granitsäulen und Höhlen an Bornholms Nordküste, daneben das Kunstmuseum.","bild":["Helligdomsklipperne_asv2024-07_img1.jpg","A.Savin","FAL"]},
  {"id":"christianso","name":"Christiansø","lat":55.32045,"lng":15.18924,"kat":"kueste","region":"Bornholm","text":"Alte Festungsinsel im äußersten Osten Dänemarks, ohne Autos und Katzen.","geheim":true,"vogel":{"arten":"Tordalk, Trottellumme, Eiderente","greif":false,"eule":false,"text":"Alke brüten auf Græsholm, im Frühjahr und Herbst rasten Zugvögel","monate":[4,5,6,9,10]},"bild":["Ertholmene_Christiansø_Havn_asv2024-07_img1.jpg","A.Savin","FAL"]}
 ]
});
