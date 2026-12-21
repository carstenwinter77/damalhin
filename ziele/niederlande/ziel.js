// Reiseziel Niederlande für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "niederlande",
 "name": "Niederlande",
 "land": "Niederlande",
 "flagge": "🇳🇱",
 "untertitel": "Grachten, Watteninseln, Windmühlen und Seeadler",
 "zentrum": [
  52.2,
  5.4
 ],
 "zoom": 7,
 "titelbild": "kinderdijk",
 "zeitzone": "Europe/Amsterdam",
 "regionen": [
  "Amsterdam & Nordholland",
  "Watteninseln & Friesland",
  "Flevoland & IJsselmeer",
  "Den Haag, Rotterdam & Leiden",
  "Zeeland & Brabant",
  "Utrecht & Veluwe",
  "Osten & Drenthe",
  "Limburg"
 ],
 "planer": {
  "starts": [
   {
    "id": "ams",
    "name": "Flughafen Amsterdam Schiphol",
    "lat": 52.3105,
    "lng": 4.7683
   },
   {
    "id": "venlo",
    "name": "Grenze bei Venlo",
    "lat": 51.371,
    "lng": 6.216
   },
   {
    "id": "emmerich",
    "name": "Grenze bei Emmerich",
    "lat": 51.862,
    "lng": 6.13
   },
   {
    "id": "bunde",
    "name": "Grenze bei Bunde",
    "lat": 53.181,
    "lng": 7.205
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 7,
  "kmh": 75,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Amsterdam und andere Altstädte besser am Stadtrand parken. Terschelling, Schiermonnikoog und Marker Wadden plant er nicht ein, die sind gute Extratage mit der Fähre."
 },
 "reisezeit": {
  "monate": [
   4,
   5,
   6,
   9
  ],
  "text": "Mitte April bis Anfang Mai blühen die Tulpen. Mai, Juni und September sind mild und weniger voll als der Hochsommer.",
  "hinweise": {
   "1": "Wintergänse und Seeadler",
   "2": "Seeadler und Kornweihen",
   "4": "Tulpenblüte, Königstag am 27. April",
   "5": "Löffler und Rohrweihen brüten",
   "7": "Hauptsaison an der Küste",
   "8": "Heideblüte auf der Veluwe",
   "9": "Hirschbrunft auf der Veluwe",
   "11": "Gänse aus der Arktis"
  }
 },
 "strassen": [
  {
   "name": "Rijkswaterstaat – Verkehrslage",
   "url": "https://www.rwsverkeersinfo.nl/"
  },
  {
   "name": "KNMI – Wetterwarnungen",
   "url": "https://www.knmi.nl/nederland-nu/weer/waarschuwingen"
  }
 ],
 "gezeiten": [
  "Rijkswaterstaat: Waterinfo",
  "https://waterinfo.rws.nl/"
 ],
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
  {"id":"grachtengurtel","name":"Grachtengürtel Amsterdam","lat":52.36462,"lng":4.89589,"kat":"kultur","region":"Amsterdam & Nordholland","text":"Ring aus Kanälen aus dem 17. Jahrhundert, gesäumt von Giebelhäusern. UNESCO-Welterbe.","prio":1,"std":3,"bild":["KeizersgrachtReguliersgrachtAmsterdam.jpg","Massimo Catarinella","CC BY-SA 3.0"]},
  {"id":"rijksmuseum","name":"Rijksmuseum","lat":52.35984,"lng":4.88504,"kat":"kultur","region":"Amsterdam & Nordholland","text":"Nationalmuseum mit Rembrandts „Nachtwache“ und Werken von Vermeer und Frans Hals.","museum":true,"prio":1,"std":3,"bild":["Rijksmuseum_in_Amsterdam.jpg","Marco Almbauer","CC BY-SA 3.0"]},
  {"id":"van-gogh","name":"Van Gogh Museum","lat":52.35837,"lng":4.88109,"kat":"kultur","region":"Amsterdam & Nordholland","text":"Größte Sammlung mit Werken von Vincent van Gogh.","tipp":"Nur mit vorab gebuchtem Zeitfenster.","museum":true,"prio":1,"std":2,"bild":["Vincent_van_Gogh_-_The_yellow_house_('The_street').jpg","Vincent van Gogh","Public domain"]},
  {"id":"anne-frank","name":"Anne-Frank-Haus","lat":52.37516,"lng":4.88408,"kat":"kultur","region":"Amsterdam & Nordholland","text":"Hinterhaus an der Prinsengracht, in dem sich Anne Frank mit ihrer Familie versteckte.","tipp":"Karten gibt es nur online mit Zeitfenster, oft Wochen vorher ausverkauft.","museum":true,"prio":1,"std":1.5,"bild":["Amsterdam_(NL),_Anne-Frank-Huis_--_2015_--_7185.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"zaanse-schans","name":"Zaanse Schans","lat":52.47505,"lng":4.81798,"kat":"kultur","region":"Amsterdam & Nordholland","text":"Hierher versetzte alte Holzhäuser und Windmühlen aus der Zaanstreek, mit Holzschuhwerkstatt, Käserei und Farbmühle.","prio":1,"std":2,"bild":["Windmills_at_Zaanse_Schans,_Zaanstad,_2022.jpg","DimiTalen","CC0"]},
  {"id":"keukenhof","name":"Keukenhof","lat":52.26987,"lng":4.54726,"kat":"natur","region":"Den Haag, Rotterdam & Leiden","text":"32 Hektar großer Frühlingspark mit rund sieben Millionen Blumenzwiebeln.","reisezeit":{"monate":[3,4,5],"text":"Nur etwa acht Wochen im Frühjahr geöffnet"},"schauspiel":{"text":"Blüte der Tulpen und anderer Zwiebelblumen","monate":[4]},"prio":1,"std":3,"bild":["Tulips_and_tree_at_Keukenhof_gardens.jpg","Elena.laps","CC BY-SA 4.0"]},
  {"id":"schermerhorn","name":"Museumsmühle Schermerhorn","lat":52.60013,"lng":4.87341,"kat":"kultur","region":"Amsterdam & Nordholland","text":"Windmühlen im Polder bei Schermerhorn.","geheim":true,"museum":true,"prio":3,"std":1,"bild":["Schermerhorn_-_Poldermolen_O_vanuit_het_zuiden.jpg","Quistnix","CC BY-SA 3.0"]},
  {"id":"zuid-kennemerland","name":"Zuid-Kennemerland","lat":52.37793,"lng":4.56541,"kat":"natur","region":"Amsterdam & Nordholland","text":"Dünen-Nationalpark bei Haarlem mit Wisenten, Koniks und Hochlandrindern.","vogel":{"arten":"Mäusebussard, Waldkauz, Habicht","greif":true,"eule":true},"tiere":{"arten":"Wisent, Damhirsch","text":"Zum eingezäunten Wisentgebiet Kraansvlak gehören ein Pfad und ein Aussichtspunkt.","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":2,"std":2.5,"bild":["Wisentenuitkijkpunt_P1140284.jpg","G.Lanting","CC BY 4.0"]},
  {"id":"texel","name":"Texel","lat":53.18218,"lng":4.85517,"kat":"kueste","region":"Watteninseln & Friesland","text":"24 Kilometer lange Watteninsel mit Dünen und rotem Leuchtturm im Norden.","vogel":{"arten":"Löffler, Sumpfohreule, Kornweihe, Rohrweihe","greif":true,"eule":true,"monate":[4,5,6,9,10]},"tiere":{"arten":"Seehund, Kegelrobbe","text":"Die Station Ecomare pflegt seit 1952 Seehunde.","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"baden":{"typ":"Meer","text":"Sandstrand an der Westküste"},"prio":1,"std":6,"bild":["De_Cocksdorp,_vuurtoren_Eierland_RM35278_IMG_6024_2020-06-07_11.32.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"terschelling","name":"Terschelling","lat":53.39949,"lng":5.25866,"kat":"kueste","region":"Watteninseln & Friesland","text":"Watteninsel mit dem Leuchtturm Brandaris von 1594 und dem zehn Kilometer langen Naturschutzgebiet De Boschplaat.","nacht":{"text":"Schutzgebiet De Boschplaat im Osten der Insel, weit weg von den Orten.","monate":[9,10,11,12,1,2,3]},"baden":{"typ":"Meer"},"bild":["'Lighthouse_Brandaris'_Terschelling_(2533912217).jpg","FaceMePLS from The Hague, The Netherlands","CC BY 2.0"]},
  {"id":"schiermonnikoog","name":"Schiermonnikoog","lat":53.48,"lng":6.19,"kat":"kueste","region":"Watteninseln & Friesland","text":"Insel ohne Autos von Besuchern, großenteils Nationalpark, mit einem der breitesten Badestrände Europas.","geheim":true,"vogel":{"arten":"Kornweihe, Sumpfohreule, Wanderfalke, Löffler","greif":true,"eule":true,"monate":[4,5,9,10,11]},"baden":{"typ":"Meer","text":"Bis zu ein Kilometer breiter Strand"},"bild":["Schiermonnikoog_-_Mixed_laridae_on_the_beach.jpg","Rudolphous","CC BY-SA 4.0"]},
  {"id":"lauwersmeer","name":"Lauwersmeer","lat":53.40363,"lng":6.21424,"kat":"voegel","region":"Watteninseln & Friesland","text":"1969 eingedeichte Meeresbucht, heute Nationalpark und wichtiger Rastplatz für Zugvögel.","vogel":{"arten":"Seeadler, Rohrweihe, Wiesenweihe, Kornweihe, Raufußbussard, Nonnengans","greif":true,"eule":false,"monate":[10,11,12,1,2,3,4,5]},"nacht":{"text":"Offizieller Dark Sky Park","monate":[9,10,11,12,1,2,3]},"tiere":{"arten":"Seehund","text":"In Lauwersoog liegt das Welterbezentrum Wattenmeer mit Seehundstation.","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":1,"std":3,"bild":["Vogelkijkhut_Lauwersmeer_gebied_2.jpg","Uberprutser","CC BY-SA 3.0 nl"]},
  {"id":"ezumakeeg","name":"Ezumakeeg","lat":53.34914,"lng":6.15369,"kat":"voegel","region":"Watteninseln & Friesland","text":"Flache Wasserflächen am Lauwersmeer, in denen sich große Mengen Vögel aufhalten.","geheim":true,"vogel":{"arten":"Kampfläufer, Säbelschnäbler, Wanderfalke, Seeadler","greif":true,"eule":false,"monate":[4,5,7,8,9]},"prio":3,"std":1.5,"bild":["Lauwersmeer_Jaap_Deensgat_Ezumakeeg_17_05_04_410000.jpeg","Ahospers","CC0"]},
  {"id":"wadlopen","name":"Wattwandern Pieterburen","lat":53.42,"lng":6.45,"kat":"kueste","region":"Watteninseln & Friesland","text":"Lange Wanderungen über den Meeresboden bei Ebbe, teils bis zu einer Watteninsel.","tipp":"Nur mit anerkanntem Wattführer erlaubt.","reisezeit":{"monate":[5,6,7,8,9]},"schauspiel":{"text":"Das Meer zieht sich zweimal am Tag kilometerweit zurück","monate":[5,6,7,8,9]},"bild":["Mudflat_hiking.JPG","Cosmicgirl","CC BY-SA 3.0"]},
  {"id":"eisinga","name":"Planetarium Eisinga","lat":53.18747,"lng":5.54381,"kat":"kultur","region":"Watteninseln & Friesland","text":"Ältestes funktionsfähiges Modell des Sonnensystems, von 1774 bis 1781 an der Wohnzimmerdecke in Franeker gebaut. UNESCO-Welterbe.","geheim":true,"museum":true,"prio":2,"std":1,"bild":["20140530_Eise_Eisingastraat_1-2-3_(Eise_Eisinga_Planetarium)_Franeker_Fr_NL.jpg","Wutsje","CC BY-SA 3.0"]},
  {"id":"afsluitdijk","name":"Afsluitdijk","lat":53.018,"lng":5.19,"kat":"strasse","region":"Watteninseln & Friesland","text":"32 Kilometer langer Damm von 1932, der die Zuiderzee zum IJsselmeer machte.","prio":2,"std":1,"bild":["Afsluitdijk_1031.jpg","C messier","CC BY-SA 4.0"]},
  {"id":"giethoorn","name":"Giethoorn","lat":52.7396,"lng":6.0777,"kat":"kultur","region":"Osten & Drenthe","text":"Wasserdorf mit Kanälen und Holzbrücken. Durch den alten Ort führt an Land nur ein Rad- und Fußweg.","prio":1,"std":2.5,"bild":["Giethoorn_Netherlands_Channels-and-houses-of-Giethoorn-05.jpg","CEphoto, Uwe Aranas","CC BY-SA 3.0"]},
  {"id":"weerribben","name":"Weerribben-Wieden","lat":52.78,"lng":5.95,"kat":"natur","region":"Osten & Drenthe","text":"Größte Sumpflandschaft Westeuropas aus Moorwiesen, Schilf und Bruchwald.","vogel":{"arten":"Rohrweihe, Fischadler, Trauerseeschwalbe, Purpurreiher","greif":true,"eule":false,"monate":[4,5,6]},"tiere":{"arten":"Fischotter","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":2,"std":3,"bild":["Weerribben_Wieden._Poeltje_in_de_Weerribben.JPG","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"oostvaardersplassen","name":"Oostvaardersplassen","lat":52.45733,"lng":5.41714,"kat":"voegel","region":"Flevoland & IJsselmeer","text":"Riedmoor auf Polderland, das erst 1968 trockengelegt wurde. Hier leben Herden von Koniks, Heckrindern und Rothirschen.","vogel":{"arten":"Seeadler, Rohrweihe, Silberreiher, Blaukehlchen, Habicht","greif":true,"eule":false,"text":"Seeadler brüten hier seit 2006. Am Praamweg stehen zwei Beobachtungshütten.","monate":[1,2,3,4,5,10,11,12]},"tiere":{"arten":"Rothirsch, Konik","monate":[9,10]},"prio":1,"std":3,"bild":["Oostvaardersplassen._Nieuwe_natuur_op_de_bodem_van_de_voormalige_Zuiderzee_26.jpg","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"marker-wadden","name":"Marker Wadden","lat":52.58192,"lng":5.36985,"kat":"voegel","region":"Flevoland & IJsselmeer","text":"Seit 2016 aufgeschüttete Inseln im Markermeer, neun Kilometer Bootsfahrt von Lelystad.","geheim":true,"vogel":{"arten":"Seeadler, Flussseeschwalbe, Säbelschnäbler, Zwergseeschwalbe","greif":true,"eule":false,"monate":[4,5,6,7,8]},"bild":["View_east_from_the_observation_tower,_Marker_Wadden,_2022.jpg","DimiTalen","CC0"]},
  {"id":"urk","name":"Urk","lat":52.66112,"lng":5.59201,"kat":"kultur","region":"Flevoland & IJsselmeer","text":"Ehemalige Insel mit altem Fischereihafen, vielen alten Häusern und Leuchtturm.","prio":3,"std":1.5,"bild":["Lighthouse_and_boulevard_Urk.jpg","Uberprutser","CC BY-SA 3.0"]},
  {"id":"batavialand","name":"Batavialand Lelystad","lat":52.52136,"lng":5.43698,"kat":"kultur","region":"Flevoland & IJsselmeer","text":"Museum mit Werft für historische Schiffe in Lelystad, auf der ein Nachbau der „Batavia“ entstand.","museum":true,"prio":3,"std":1.5,"bild":["Ship_Batavia_1.jpg","Malis","Public domain"]},
  {"id":"mauritshuis","name":"Mauritshuis","lat":52.08039,"lng":4.31431,"kat":"kultur","region":"Den Haag, Rotterdam & Leiden","text":"Kleines Museum in Den Haag mit Vermeers „Mädchen mit dem Perlenohrring“.","museum":true,"prio":1,"std":1.5,"bild":["Den_Haag_-_Mauritshuis_-_Room_12.jpg","Txllxt TxllxT","CC BY-SA 4.0"]},
  {"id":"delft","name":"Delft","lat":52.01229,"lng":4.36072,"kat":"kultur","region":"Den Haag, Rotterdam & Leiden","text":"Alte Grachtenstadt. In der Nieuwe Kerk liegt die Gruft der niederländischen Königsfamilie.","prio":1,"std":2.5,"bild":["0804_Delft,_Nieuwe_Kerk,_Delft_408.jpg","Jan Geerling","CC BY-SA 4.0"]},
  {"id":"kinderdijk","name":"Kinderdijk","lat":51.8836,"lng":4.6377,"kat":"kultur","region":"Den Haag, Rotterdam & Leiden","text":"19 Windmühlen zur Entwässerung der Polder, die meisten von 1738 und 1740. UNESCO-Welterbe.","prio":1,"std":2,"bild":["KinderdijkMolens02.jpg","Lucas Hirschegger","CC BY-SA 3.0"]},
  {"id":"rotterdam-markthal","name":"Markthal und Kubushäuser","lat":51.91977,"lng":4.48626,"kat":"kultur","region":"Den Haag, Rotterdam & Leiden","text":"Gewölbte Markthalle mit riesigem Deckenbild, in der Nähe die Kubushäuser von Piet Blom.","prio":1,"std":1.5,"bild":["Markthal-Rotterdam.jpg","Exmpletree","CC BY-SA 3.0"]},
  {"id":"naturalis","name":"Naturalis Leiden","lat":52.16492,"lng":4.47289,"kat":"kultur","region":"Den Haag, Rotterdam & Leiden","text":"Größtes Naturkundemuseum des Landes mit „Trix“, einem der drei vollständigsten Tyrannosaurier.","museum":true,"prio":2,"std":2,"bild":["Naturalis-Leiden-2019-1.jpg","Hay Kranen","CC BY 4.0"]},
  {"id":"biesbosch","name":"Biesbosch","lat":51.76495,"lng":4.77107,"kat":"voegel","region":"Zeeland & Brabant","text":"Süßwasser-Gezeitengebiet mit Prielen und Weidenwald. Die Gezeiten sind seit der Absperrung des Haringvliet schwächer.","vogel":{"arten":"Seeadler, Fischadler, Eisvogel, Silberreiher","greif":true,"eule":false,"monate":[4,5,6,7,8]},"tiere":{"arten":"Biber","text":"Zwischen 1988 und 1992 wurden hier 42 Biber ausgesetzt.","monate":[5,6,7,8,9]},"prio":1,"std":4,"bild":["Biesbosch_by_boat_2.jpg","Travelamāns","CC0"]},
  {"id":"neeltje-jans","name":"Oosterscheldekering","lat":51.62919,"lng":3.69587,"kat":"kultur","region":"Zeeland & Brabant","text":"Neun Kilometer langes Sturmflutwehr der Deltawerke, auf der Insel Neeltje Jans zu besichtigen.","schauspiel":{"text":"62 Stahltore können die Oosterschelde bei Sturmflut von der Nordsee absperren."},"museum":true,"tiere":{"arten":"Schweinswal, Seehund","monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":1,"std":2,"bild":["Vrouwenpolder_(NL),_Oosterscheldekering_--_2022_--_5016.jpg","Dietmar Rabich","CC BY-SA 4.0"]},
  {"id":"domburg","name":"Domburg","lat":51.564,"lng":3.496,"kat":"kueste","region":"Zeeland & Brabant","text":"Ältestes Seebad Zeelands. Piet Mondrian zeichnete hier das Meer und die Kirche.","baden":{"typ":"Meer"},"prio":2,"std":2.5,"bild":["Duinen_Strand_Domburg_P1390201.jpg","G.Lanting","CC BY 4.0"]},
  {"id":"middelburg","name":"Middelburg","lat":51.49957,"lng":3.61477,"kat":"kultur","region":"Zeeland & Brabant","text":"Stadt um eine Fluchtburg aus dem 9. Jahrhundert, mit Abtei und dem Turm Lange Jan als Wahrzeichen.","prio":3,"std":1.5,"bild":["Middelburg,_zicht_naar_de_Lange_Jan_RM28674_vanaf_het_station_IMG_0320_2022-02-27_10.39.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"plompe-toren","name":"Plompe Toren","lat":51.6834,"lng":3.77521,"kat":"kueste","region":"Zeeland & Brabant","text":"23 Meter hoher Turm am Deich, Rest der Kirche des untergegangenen Dorfes Koudekerke.","geheim":true,"prio":3,"std":1,"bild":["Plompe_Toren_Koudekerke_R02.jpg","Marc Ryckaert","CC BY-SA 4.0"]},
  {"id":"loonse-drunense","name":"Loonse en Drunense Duinen","lat":51.65274,"lng":5.13183,"kat":"natur","region":"Zeeland & Brabant","text":"Nationalpark mit rund 30 Quadratkilometern Flugsand, auch „Brabanter Sahara“ genannt.","prio":2,"std":2.5,"bild":["Duingebied_van_Loonse_en_drunense_Duinen_01.jpg","Klankbeeld","CC BY 4.0"]},
  {"id":"dom-utrecht","name":"Domturm Utrecht","lat":52.09065,"lng":5.12131,"kat":"kultur","region":"Utrecht & Veluwe","text":"Höchster Kirchturm des Landes mit 112 Metern. An der Oudegracht liegen Werftkeller auf Wasserhöhe.","prio":1,"std":1.5,"bild":["Utrecht,_de_Domtoren_(RM36075)_vanaf_de_Oudegracht_230_ongeveer_foto5_2015-11-01_08.56.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"de-haar","name":"Schloss De Haar","lat":52.12144,"lng":4.98622,"kat":"kultur","region":"Utrecht & Veluwe","text":"Größtes Schloss der Niederlande, von 1892 bis 1912 neugotisch wieder aufgebaut.","museum":true,"prio":2,"std":2,"bild":["Kasteel_de_Haar_-_Main_Building.jpg","APK","CC BY-SA 4.0"]},
  {"id":"hoge-veluwe","name":"De Hoge Veluwe","lat":52.08,"lng":5.83,"kat":"natur","region":"Utrecht & Veluwe","text":"Heide, Dünen und Wald, zu erkunden mit kostenlosen weißen Fahrrädern.","schauspiel":{"text":"Heideblüte","monate":[8]},"tiere":{"arten":"Rothirsch, Mufflon, Wildschwein, Reh","monate":[9,10]},"prio":1,"std":4,"bild":["De_Hoge_Veluwe_landscape.jpg","Deb Collins","CC BY 2.0"]},
  {"id":"kroeller-mueller","name":"Kröller-Müller Museum","lat":52.09591,"lng":5.81783,"kat":"kultur","region":"Utrecht & Veluwe","text":"Zweitgrößte Van-Gogh-Sammlung der Welt mitten im Nationalpark, mit großem Skulpturengarten.","museum":true,"prio":1,"std":2,"bild":["Entrance_Kröller-Müller_Museum.JPG","Gerardus","Public domain"]},
  {"id":"posbank","name":"Posbank","lat":52.0294,"lng":6.02335,"kat":"natur","region":"Utrecht & Veluwe","text":"90 Meter hoher Aussichtspunkt am Heidegebiet Herikhuizerveld im Nationalpark Veluwezoom, mit Blick bis Deutschland.","reisezeit":{"monate":[8,9,10]},"prio":1,"std":2,"bild":["De_Posbank_IMG_2340_2019-08-25_09.14.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"apenheul","name":"Apenheul","lat":52.21533,"lng":5.91874,"kat":"tiere","region":"Utrecht & Veluwe","text":"Affenpark in Apeldoorn. Kattas, Totenkopfäffchen und Berberaffen leben in begehbaren Anlagen.","prio":3,"std":3,"bild":["Saimiri_boliviensis_Apenheul_2023.jpg","Tuxyso","CC BY-SA 4.0"]},
  {"id":"dwingelderveld","name":"Dwingelderveld","lat":52.81,"lng":6.4,"kat":"natur","region":"Osten & Drenthe","text":"Größtes Heide-Feuchtgebiet Westeuropas mit Schafherden und einem Radioteleskop von 1956.","vogel":{"arten":"Kranich, Raubwürger, Wespenbussard, Baumfalke","greif":true,"eule":false,"monate":[3,4,5,6,8,9]},"prio":2,"std":3,"bild":["Nationaal_Park_Dwingelderveld_20-08-2019_(actm.)_19.jpg","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"hunebed-borger","name":"Hünengräber Borger","lat":52.93069,"lng":6.79858,"kat":"kultur","region":"Osten & Drenthe","text":"Größtes Großsteingrab der Niederlande, 22,6 Meter lang.","museum":true,"prio":2,"std":1.5,"bild":["Hunebed_D27_in_Borger_flickr.jpg","Minko Soomers","CC0"]},
  {"id":"bargerveen","name":"Bargerveen","lat":52.68,"lng":7.03,"kat":"voegel","region":"Osten & Drenthe","text":"2.100 Hektar großes Schutzgebiet an der deutschen Grenze, überwiegend Hochmoor.","geheim":true,"vogel":{"arten":"Kornweihe, Kranich, Merlin, Ziegenmelker","greif":true,"eule":false,"monate":[4,5,11,12,1,2]},"prio":2,"std":2.5,"bild":["Bargerveen_23-08-2019._(actm.)._02.jpg","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"maastricht","name":"Maastricht","lat":50.85012,"lng":5.68964,"kat":"kultur","region":"Limburg","text":"Stadt mit römischem Ursprung und dem Platz Vrijthof. In der gotischen Dominikanerkirche ist eine Buchhandlung.","prio":1,"std":3,"bild":["Maastricht,_de_Servaasbrug_RM28026_en_de_Sint-Martinuskerk_RM27823_IMG_0965_2022-04-03_12.44.jpg","Michielverbeek","CC BY-SA 4.0"]},
  {"id":"st-pietersberg","name":"Sint-Pietersberg","lat":50.836,"lng":5.68402,"kat":"natur","region":"Limburg","text":"Kalkberg mit einem Labyrinth aus rund 20.000 unterirdischen Gängen.","vogel":{"arten":"Uhu, Wanderfalke","greif":true,"eule":true,"text":"Der große ehemalige Kalksteinbruch der Firma ENCI liegt am Berg.","monate":[2,3,4,5,6]},"prio":2,"std":2,"bild":["2016_Maastricht,_St-Pietersberg,_uitzicht_ENCI-groeve_03.jpg","Kleon3","CC BY-SA 4.0"]},
  {"id":"thermae-valkenburg","name":"Valkenburg","lat":50.8601,"lng":5.82389,"kat":"baden","region":"Limburg","text":"Kurort mit Höhenburgruine und Thermalbad auf dem Cauberg.","baden":{"typ":"heiß","text":"Thermae 2000 mit Innen- und Außenbecken, warmes Wasser aus eigenen Quellen"},"prio":3,"std":3,"bild":["Valkenburg,_Kasteelruïne,_overzicht01.jpg","Kleon3","CC BY-SA 3.0 nl","Burgruine Valkenburg"]}
 ]
});
