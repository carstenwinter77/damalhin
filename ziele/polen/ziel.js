// Reiseziel Polen für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "polen",
 "name": "Polen",
 "land": "Polen",
 "flagge": "🇵🇱",
 "untertitel": "Urwald mit Wisenten, Ostseedünen, Tatra und alte Königsstädte",
 "zentrum": [
  52.1,
  19.4
 ],
 "zoom": 6,
 "titelbild": "morskie-oko",
 "zeitzone": "Europe/Warsaw",
 "regionen": [
  "Ostseeküste & Danzig",
  "Westpommern & Oder",
  "Masuren & Podlachien",
  "Warschau & Mitte",
  "Posen & Niederschlesien",
  "Krakau & Kleinpolen",
  "Tatra & Pieninen",
  "Bieszczady & Südosten"
 ],
 "planer": {
  "starts": [
   {
    "id": "waw",
    "name": "Flughafen Warschau",
    "lat": 52.1657,
    "lng": 20.9671
   },
   {
    "id": "krk",
    "name": "Flughafen Krakau",
    "lat": 50.0777,
    "lng": 19.7848
   },
   {
    "id": "gdn",
    "name": "Flughafen Danzig",
    "lat": 54.3776,
    "lng": 18.4662
   },
   {
    "id": "goerlitz",
    "name": "Grenze bei Görlitz",
    "lat": 51.17,
    "lng": 15
   },
   {
    "id": "ffo",
    "name": "Grenze bei Frankfurt (Oder)",
    "lat": 52.32,
    "lng": 14.6
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 12,
  "kmh": 75,
  "umwegFaktor": 1.3,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Von der Ostsee bis zur Tatra sind es rund 700 km, für eine Woche besser eine Hälfte des Landes wählen."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9,
   10
  ],
  "text": "Mai, Juni und September sind mild und nicht so voll. Juli und August passen für Ostsee und Masuren, der Oktober für den „goldenen Herbst“ in den Bieszczady.",
  "hinweise": {
   "1": "Skisaison in der Tatra",
   "4": "Krokusse in der Westtatra, Schreiadler kehren zurück",
   "5": "Beste Zeit für Vögel in Białowieża und Biebrza",
   "7": "Hauptsaison an der Ostsee",
   "9": "Hirschbrunft, Kraniche rasten",
   "10": "Herbstfarben in den Bieszczady",
   "12": "Weihnachtsmärkte in Breslau und Krakau"
  }
 },
 "strassen": [
  {
   "name": "GDDKiA – Verkehrslage",
   "url": "https://www.gov.pl/web/gddkia"
  },
  {
   "name": "IMGW – Wetterwarnungen",
   "url": "https://meteo.imgw.pl/"
  },
  {
   "name": "TOPR – Lawinenlage Tatra",
   "url": "https://lawiny.topr.pl/"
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
 "quellen": "Texte geprüft anhand der deutsch- und fremdsprachigen Wikipedia, Tierarten und Monate anhand der Beobachtungsdaten von GBIF. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"danzig","name":"Danzig Rechtstadt","lat":54.34855,"lng":18.65323,"kat":"kultur","region":"Ostseeküste & Danzig","text":"Stadtviertel mit Langem Markt, Marienkirche und Krantor an der Mottlau, nach dem Krieg historisierend wieder aufgebaut.","prio":1,"std":4,"bild":["Gdańsk_Długi_Targ_nocą.jpg","Marcin Białek","CC BY-SA 4.0"]},
  {"id":"solidarnosc","name":"Europäisches Zentrum der Solidarność","lat":54.36136,"lng":18.64942,"kat":"kultur","region":"Ostseeküste & Danzig","text":"Museum an der Danziger Werft über die Gewerkschaft Solidarność, die 1980 entstand.","museum":true,"prio":1,"std":2,"bild":["Europejskie_Centrum_Solidarności_ECS4.JPG","Justyna Malinowska","CC BY-SA 4.0"]},
  {"id":"museum-2wk","name":"Museum des Zweiten Weltkriegs","lat":54.35594,"lng":18.66112,"kat":"kultur","region":"Ostseeküste & Danzig","text":"2017 eröffnetes Museum über den Zweiten Weltkrieg.","museum":true,"prio":2,"std":3,"bild":["Muzeum_II_Wojny_Światowej_w_Gdańsku.jpg","Adam Kumiszcza","CC BY-SA 4.0"]},
  {"id":"marienburg","name":"Marienburg","lat":54.04002,"lng":19.02782,"kat":"kultur","region":"Ostseeküste & Danzig","text":"Burg des Deutschen Ordens, nach Grundfläche die größte Burg der Welt. UNESCO-Welterbe.","museum":true,"prio":1,"std":3,"bild":["Panorama_of_Malbork_Castle,_part_4.jpg","DerHexer ; derivate work: Carschten","CC BY-SA 3.0"]},
  {"id":"hel","name":"Halbinsel Hel","lat":54.60689,"lng":18.80009,"kat":"kueste","region":"Ostseeküste & Danzig","text":"34 Kilometer lange Landzunge zwischen Ostsee und Putziger Bucht, stellenweise nur 200 Meter breit.","tiere":{"arten":"Kegelrobbe","text":"Robbenstation der Universität Danzig im Ort Hel"},"baden":{"typ":"Meer"},"prio":1,"std":4,"bild":["Hel_spit_-_south_beach.jpg","Jarba","Public domain"]},
  {"id":"slowinski","name":"Wanderdünen bei Łeba","lat":54.75417,"lng":17.43449,"kat":"kueste","region":"Ostseeküste & Danzig","text":"Nationalpark mit Wanderdünen, die höchste misst etwa 42 Meter.","vogel":{"arten":"Seeadler, Kranich","greif":true,"eule":false,"monate":[3,4,5,9,10]},"schauspiel":{"text":"Große Wanderdünen auf einer Nehrung"},"prio":1,"std":3.5,"bild":["Dune_in_Słowiński_National_Park_01.JPG","Tony Jones","CC BY-SA 4.0"]},
  {"id":"zoppot-mole","name":"Mole von Sopot","lat":54.44741,"lng":18.57473,"kat":"kueste","region":"Ostseeküste & Danzig","text":"511 Meter lange hölzerne Seebrücke im Seebad zwischen Danzig und Gdynia.","prio":2,"std":1.5,"bild":["Muelle_de_Sopot,_Polonia,_2013-05-22,_DD_21.jpg","Diego Delso","CC BY-SA 3.0"]},
  {"id":"wolin","name":"Wolin","lat":53.93412,"lng":14.47662,"kat":"natur","region":"Westpommern & Oder","text":"Nationalpark mit bis zu 95 Meter hoher Steilküste und alten Buchenwäldern.","vogel":{"arten":"Seeadler, Zwergschnäpper","greif":true,"eule":false,"monate":[4,5,6]},"prio":2,"std":3,"bild":["Wolin_National_Park-path.jpg","Mariochom","CC BY-SA 4.0"]},
  {"id":"krzywy-las","name":"Krummer Wald","lat":53.21399,"lng":14.47583,"kat":"natur","region":"Westpommern & Oder","text":"Naturdenkmal mit ursprünglich rund 400 Kiefern, deren Stämme am Boden stark gebogen sind. Gepflanzt in den 1930er Jahren.","geheim":true,"prio":2,"std":1,"bild":["Krzywy_Las_-_Nowe_Czarnowo_1.JPG","Rzuwig","CC BY-SA 3.0"]},
  {"id":"warthemuendung","name":"Nationalpark Warthemündung","lat":52.56493,"lng":14.80538,"kat":"voegel","region":"Westpommern & Oder","text":"Nationalpark mit Wiesen und Weiden an der Mündung der Warthe in die Oder.","vogel":{"arten":"Seeadler, Kranich, Rotmilan, Rohrweihe","greif":true,"eule":false,"monate":[3,4,5,9,10]},"schauspiel":{"text":"Große Scharen von Saat- und Blässgänsen rasten hier","monate":[11]},"prio":1,"std":3,"bild":["Ujscie_Warty_PN_09-2017_img10.jpg","A.Savin","FAL"]},
  {"id":"bialowieza","name":"Białowieża-Urwald","lat":52.7,"lng":23.86,"kat":"natur","region":"Masuren & Podlachien","text":"Eines der letzten Urwaldgebiete Europas mit der größten Wisentpopulation der Welt. UNESCO-Welterbe.","vogel":{"arten":"Sperlingskauz, Raufußkauz, Schreiadler, Wespenbussard, Weißrückenspecht","greif":true,"eule":true,"monate":[3,4,5,6]},"tiere":{"arten":"Wisent, Elch, Wolf, seltener Luchs","text":"Wisente leben auch in einem Schaugehege.","monate":[1,2,3,4,5,6,7,8,9,10,12]},"prio":1,"std":6,"bild":["European_bison_(Bison_bonasus)_male_Białowieza.jpg","Charles J. Sharp","CC BY-SA 4.0"]},
  {"id":"biebrza","name":"Biebrza-Sümpfe","lat":53.28626,"lng":22.60816,"kat":"voegel","region":"Masuren & Podlachien","text":"Größter Nationalpark Polens mit dem größten Torfmoorkomplex des Landes.","vogel":{"arten":"Schelladler, Schreiadler, Seeadler, Wiesenweihe, Sumpfohreule, Doppelschnepfe, Seggenrohrsänger","greif":true,"eule":true,"monate":[4,5,6]},"tiere":{"arten":"Elch","monate":[4,5,6,7]},"prio":1,"std":5,"bild":["Biebrza_National_Park_(by_Pudelek)_05.JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"narew","name":"Narew-Nationalpark","lat":53.07627,"lng":22.81434,"kat":"natur","region":"Masuren & Podlachien","text":"Nationalpark am Fluss Narew. Ein über einen Kilometer langer Steg verbindet Waniewo und Śliwno, teils fährt man auf Pontonflößen.","geheim":true,"vogel":{"arten":"Rohrweihe, Seeadler, Rohrdommel","greif":true,"eule":false,"monate":[4,5,6]},"prio":2,"std":2.5,"bild":["Narew_National_Park_marshes.jpg","Przemek Pietrak","CC BY-SA 3.0"]},
  {"id":"wolfsschanze","name":"Wolfsschanze","lat":54.08047,"lng":21.49835,"kat":"kultur","region":"Masuren & Podlachien","text":"Hitlers Hauptquartier im Wald, 1945 von der Wehrmacht gesprengt. Ort des Attentats vom 20. Juli 1944.","museum":true,"prio":2,"std":2,"bild":["Hitler's_Bunker_-_Wolfsschanze_(Wolf's_Lair)_-_Hitler's_Eastern_Headquarters_-_Gierloz_-_Masuria_-_Poland_-_01_(28059735955).jpg","Adam Jones from Kelowna, BC, Canada","CC BY-SA 2.0"]},
  {"id":"masuren-mikolajki","name":"Mikołajki","lat":53.802,"lng":21.571,"kat":"kueste","region":"Masuren & Podlachien","text":"Ort in den Masuren an einem Arm des Śniardwy, des größten Sees Polens.","vogel":{"arten":"Seeadler, Fischadler, Höckerschwan","greif":true,"eule":false,"monate":[4,5,6,7,8]},"prio":1,"std":3,"bild":["Mikołajki_miasto.jpg","Monika Towiańska","CC BY-SA 4.0"]},
  {"id":"krutynia","name":"Krutynia","lat":53.68715,"lng":21.43022,"kat":"natur","region":"Masuren & Podlachien","text":"Fluss durch zahlreiche Seen der Masuren.","prio":1,"std":5,"bild":["Polen_Fluß_Krutynia_Bei_Krutyn.JPG","Joergsam","CC BY-SA 4.0"]},
  {"id":"swieta-lipka","name":"Heiligelinde","lat":54.0254,"lng":21.21678,"kat":"kultur","region":"Masuren & Podlachien","text":"Barocke Wallfahrtskirche, eines der bedeutendsten Barockdenkmäler Nordpolens.","prio":3,"std":1,"bild":["Święta_Lipka,_Bazylika_Nawiedzenia_NMP.jpg","Alfista33","CC BY-SA 3.0 pl"]},
  {"id":"wigry","name":"Wigry","lat":54.07,"lng":23.09,"kat":"natur","region":"Masuren & Podlachien","text":"See im Nationalpark mit ehemaligem Kamaldulenserkloster. Im Park leben Elche, Wölfe und Biber.","geheim":true,"prio":2,"std":3,"bild":["Monastery_in_Wigry_(13).jpg","Sylwia Botev","CC BY 3.0 pl"]},
  {"id":"warschau-altstadt","name":"Altstadt Warschau","lat":52.2498,"lng":21.01217,"kat":"kultur","region":"Warschau & Mitte","text":"Im Zweiten Weltkrieg zerstört und bis 1955 weitgehend originalgetreu wieder aufgebaut. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Old_Town_Market_Square.,_2026,_Warsaw,_Poland.jpg","Igor123121","CC BY 4.0"]},
  {"id":"polin","name":"Museum POLIN","lat":52.24937,"lng":20.99316,"kat":"kultur","region":"Warschau & Mitte","text":"Museum zur Geschichte der Juden in Polen, mit nachgebautem bemaltem Gewölbe einer zerstörten Holzsynagoge.","museum":true,"prio":1,"std":3,"bild":["Museum_of_the_History_of_Polish_Jews_in_Warsaw_building_0011.jpg","Wojciech Kryński","CC BY-SA 3.0 pl"]},
  {"id":"aufstand-museum","name":"Museum des Warschauer Aufstands","lat":52.2321,"lng":20.98138,"kat":"kultur","region":"Warschau & Mitte","text":"Museum über den Warschauer Aufstand von 1944 in einem ehemaligen Elektrizitätswerk der Straßenbahn.","museum":true,"prio":1,"std":2.5,"bild":["Muzeum_Powstania_Warszawskiego_2023.jpg","Adrian Grycuk","CC BY 3.0 pl"]},
  {"id":"lazienki","name":"Łazienki-Park","lat":52.21506,"lng":21.03581,"kat":"kultur","region":"Warschau & Mitte","text":"80 Hektar großer Park mit dem Palast auf dem Wasser und einem Theater auf der Insel.","prio":2,"std":2,"bild":["Palace_on_the_Isle_in_Lazienki_Park_Warsaw_2008.jpg","Miłośnik Podróży","CC BY-SA 4.0"]},
  {"id":"torun","name":"Thorn (Toruń)","lat":53.01052,"lng":18.60412,"kat":"kultur","region":"Warschau & Mitte","text":"Hansestadt in Backsteingotik an der Weichsel, Geburtsort von Nikolaus Kopernikus. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Torun01CenterWithWall_level_corr.jpg","René Klein","CC BY-SA 3.0"]},
  {"id":"posen-rynek","name":"Alter Markt Posen","lat":52.40858,"lng":16.93402,"kat":"kultur","region":"Posen & Niederschlesien","text":"Marktplatz von 1253 mit dem Rathaus, an dem täglich um zwölf Uhr zwei mechanische Ziegenböcke erscheinen.","tipp":"Posener Martinshörnchen mit Weißmohnfüllung probieren.","prio":2,"std":2,"bild":["Poznan_10-2013_img10_Town_hall.jpg","A.Savin","CC BY-SA 3.0"]},
  {"id":"rogalin","name":"Eichen von Rogalin","lat":52.23,"lng":16.93,"kat":"natur","region":"Posen & Niederschlesien","text":"Dorf mit Palast rund 20 Kilometer südlich von Posen an der Warthe, bekannt für seine alten Eichen.","geheim":true,"prio":3,"std":1.5,"bild":["2017_-_Rogalin_oaks_\"Rus\"_01(js).jpg","Jerzy Strzelecki","CC BY-SA 4.0"]},
  {"id":"breslau","name":"Breslau Altstadt","lat":51.10958,"lng":17.03207,"kat":"kultur","region":"Posen & Niederschlesien","text":"Drittgrößte Stadt Polens mit Dominsel und vielen kleinen Zwergenfiguren in der Altstadt.","prio":1,"std":4,"bild":["2016_Wrocław,_Rynek_49.jpg","Jacek Halicki","CC BY-SA 4.0"]},
  {"id":"jahrhunderthalle","name":"Jahrhunderthalle Breslau","lat":51.10689,"lng":17.07732,"kat":"kultur","region":"Posen & Niederschlesien","text":"Veranstaltungshalle aus Stahlbeton, von 1911 bis 1913 nach Plänen von Max Berg gebaut. UNESCO-Welterbe.","prio":3,"std":1,"bild":["Wroclaw_-_Hala_Stulecia_03.jpg","Jar.ciurus","CC BY-SA 3.0 pl"]},
  {"id":"friedenskirche","name":"Friedenskirche Schweidnitz","lat":50.84649,"lng":16.49169,"kat":"kultur","region":"Posen & Niederschlesien","text":"Gilt als größte Fachwerkkirche Europas, begonnen 1656. UNESCO-Welterbe.","geheim":true,"prio":2,"std":1,"bild":["Kościół_Pokoju,_Świdnica,_8_lipca_2024_KsP.jpg","Krzysztof Popławski","CC BY 4.0"]},
  {"id":"fuerstenstein","name":"Schloss Fürstenstein","lat":50.84222,"lng":16.29185,"kat":"kultur","region":"Posen & Niederschlesien","text":"Größtes Schloss Schlesiens. Die SS wollte die Anlage im Projekt „Riese“ als Führungsort ausbauen.","museum":true,"prio":2,"std":2,"bild":["20160502_Zamek_Książ_6244.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"schneekoppe","name":"Schneekoppe","lat":50.73603,"lng":15.73961,"kat":"berg","region":"Posen & Niederschlesien","text":"Höchster Berg des Riesengebirges mit 1.603 Metern, auf der Grenze zu Tschechien.","prio":2,"std":6,"bild":["Śnieżka_z_zachodu.jpg","Derbeth","CC BY 2.5"]},
  {"id":"heuscheuer","name":"Heuscheuergebirge","lat":50.48391,"lng":16.34197,"kat":"berg","region":"Posen & Niederschlesien","text":"Tafelberg Szczeliniec mit Felsenlabyrinth, über rund 680 Steinstufen erreichbar. In der Nähe liegt die Felsenstadt Błędne Skały.","prio":1,"std":3.5,"bild":["Błędne_Skały_11.JPG","SkyMaja","CC BY-SA 4.0"]},
  {"id":"krakau-markt","name":"Krakau Hauptmarkt","lat":50.0617,"lng":19.93735,"kat":"kultur","region":"Krakau & Kleinpolen","text":"Vier Hektar großer Marktplatz aus dem 13. Jahrhundert mit Tuchhallen und Marienkirche. UNESCO-Welterbe.","tipp":"Zu jeder vollen Stunde spielt ein Trompeter vom Turm in alle vier Himmelsrichtungen.","prio":1,"std":3,"bild":["Krakow_-_Cloth_Hall_from_Basilica_-_1.jpg","Ingo Mehling","CC BY-SA 4.0"]},
  {"id":"wawel","name":"Wawel","lat":50.05441,"lng":19.93602,"kat":"kultur","region":"Krakau & Kleinpolen","text":"Hügel mit Schloss und Kathedrale der polnischen Könige. Die Drachenfigur am Fuß speit alle paar Minuten Feuer.","museum":true,"prio":1,"std":2.5,"bild":["20200826_Wawel_i_Wisła_w_Krakowie_1752_1334.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"wieliczka","name":"Salzbergwerk Wieliczka","lat":49.98339,"lng":20.05543,"kat":"kultur","region":"Krakau & Kleinpolen","text":"Eines der ältesten Salzbergwerke der Welt. Die Besucherroute führt bis in 130 Meter Tiefe. UNESCO-Welterbe.","museum":true,"prio":1,"std":3,"bild":["Wieliczka_Salt_Mine_2024-07-08_(17).jpg","Renata3","CC BY-SA 4.0"]},
  {"id":"auschwitz","name":"Gedenkstätte Auschwitz-Birkenau","lat":50.03891,"lng":19.1713,"kat":"kultur","region":"Krakau & Kleinpolen","text":"Größtes deutsches Vernichtungslager, heute Gedenkstätte und Museum. UNESCO-Welterbe.","tipp":"Einlass nur mit vorab reserviertem Zeitfenster.","museum":true,"prio":1,"std":3.5,"bild":["Arbeit_Mach_Frei_gate_Auschwitz_2012.jpg","Marcin Białek","CC BY-SA 3.0"]},
  {"id":"ojcow","name":"Nationalpark Ojców","lat":50.21,"lng":19.83,"kat":"natur","region":"Krakau & Kleinpolen","text":"Nationalpark 16 Kilometer nördlich von Krakau mit Kalkfelsen und Höhlen, darunter die „Keule des Herkules“.","prio":2,"std":3,"bild":["Maczuga_Herkulesa_(Pieskowa_Skała)_(1).jpg","Radosław Botev & Sylwia Botev","CC BY 3.0 pl"]},
  {"id":"morskie-oko","name":"Morskie Oko","lat":49.2014,"lng":20.07126,"kat":"berg","region":"Tatra & Pieninen","text":"Größter See der Tatra.","vogel":{"arten":"Steinadler","greif":true,"eule":false,"monate":[5,6,7,8,9]},"tiere":{"arten":"Gämse, Murmeltier","monate":[6,7,8,9]},"prio":1,"std":6,"bild":["Morskie_Oko_2019.jpg","kallerna","CC BY-SA 4.0"]},
  {"id":"kasprowy","name":"Kasprowy Wierch","lat":49.2318,"lng":19.98156,"kat":"berg","region":"Tatra & Pieninen","text":"1.987 Meter hoher Berg an der slowakischen Grenze. Die Seilbahn fährt seit 1936 von Kuźnice auf den Gipfel.","prio":1,"std":3.5,"bild":["20161230_Kasprowy_Wierch_2443.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"chocholow-krokusse","name":"Krokuswiesen Chochołów-Tal","lat":49.23767,"lng":19.79365,"kat":"natur","region":"Tatra & Pieninen","text":"Tal in der Westtatra, in dem im Frühling massenhaft Krokusse auf den Wiesen blühen.","reisezeit":{"monate":[3,4]},"schauspiel":{"text":"Krokusblüte","monate":[3,4]},"prio":2,"std":3,"bild":["Krokusy,_Dolina_Chochołowska,_Tatry_Zachodnie.jpg","Paweł M.","CC BY 3.0"]},
  {"id":"chocholow-therme","name":"Chochołów-Therme","lat":49.35183,"lng":19.82391,"kat":"baden","region":"Tatra & Pieninen","text":"2016 eröffnetes Thermalbad am Fuß der Westtatra.","baden":{"typ":"heiß","text":"Mineralhaltiges Thermalwasser, das mit 82 Grad gefördert wird"},"prio":2,"std":3},
  {"id":"dunajec","name":"Dunajec-Floßfahrt","lat":49.40522,"lng":20.34027,"kat":"natur","region":"Tatra & Pieninen","text":"Floßfahrten auf dem Grenzfluss durch die Pieninen, vorbei an den Kalkfelsen der Drei Kronen.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"vogel":{"arten":"Schwarzstorch, Wanderfalke","greif":true,"eule":false,"monate":[4,5,6]},"prio":1,"std":3.5,"bild":["Dunajec_i_Trzy_Korony_-_widok_z_Czerwonego_Klasztoru,_20210807_0845_1374.jpg","Jakub Hałun","CC BY-SA 4.0"]},
  {"id":"bieszczady","name":"Połoniny in den Bieszczady","lat":49.16103,"lng":22.54375,"kat":"berg","region":"Bieszczady & Südosten","text":"Teil der Waldkarpaten im äußersten Südosten mit offenen Bergwiesen, den Połoninen. Wichtiges Rückzugsgebiet des Braunbären.","vogel":{"arten":"Schreiadler, Habichtskauz","greif":true,"eule":true,"monate":[4,5,6,7]},"nacht":{"text":"Sternenpark Bieszczady, der zweite Lichtschutzpark Polens.","monate":[4,5,8,9,10,11,12,1,2,3]},"tiere":{"arten":"Wisent, Braunbär, Wolf","monate":[4,5,6,7,8,9,10]},"prio":1,"std":5,"bild":["Połonina_Wetlińska_(by_Pudelek).JPG","Pudelek","CC BY-SA 4.0"]},
  {"id":"zamosc","name":"Zamość","lat":50.7175,"lng":23.25258,"kat":"kultur","region":"Bieszczady & Südosten","text":"Von Bernardo Morando geplante Idealstadt der Renaissance. Das Rathaus hat eine geschwungene Freitreppe. UNESCO-Welterbe.","prio":2,"std":2,"bild":["Zamość._Rynek_Wielki._Pierzeja_północna_(1).jpg","Gorofil","CC BY-SA 4.0"]},
  {"id":"roztocze","name":"Szumy nad Tanwią","lat":50.39355,"lng":23.17581,"kat":"wasserfall","region":"Bieszczady & Südosten","text":"Naturschutzgebiet am Fluss Tanew mit 24 kleinen Felsstufen.","geheim":true,"prio":3,"std":2,"bild":["Tanew_Szumy_0068.jpg","Robsuper","CC BY-SA 3.0"]}
 ]
});
