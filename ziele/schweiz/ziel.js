// Reiseziel Schweiz für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "schweiz",
 "name": "Schweiz",
 "land": "Schweiz",
 "flagge": "🇨🇭",
 "untertitel": "Viertausender, Bartgeier, Bergseen und Zahnradbahnen",
 "zentrum": [
  46.8,
  8.2
 ],
 "zoom": 8,
 "titelbild": "matterhorn",
 "zeitzone": "Europe/Zurich",
 "regionen": [
  "Zürich & Ostschweiz",
  "Zentralschweiz",
  "Berner Oberland",
  "Bern, Basel & Jura",
  "Genfersee & Westschweiz",
  "Wallis",
  "Tessin",
  "Graubünden"
 ],
 "planer": {
  "starts": [
   {
    "id": "zrh",
    "name": "Flughafen Zürich",
    "lat": 47.4582,
    "lng": 8.5555
   },
   {
    "id": "gva",
    "name": "Flughafen Genf",
    "lat": 46.237,
    "lng": 6.1092
   },
   {
    "id": "bsl",
    "name": "Basel",
    "lat": 47.5476,
    "lng": 7.5896
   },
   {
    "id": "konstanz",
    "name": "Grenze bei Konstanz",
    "lat": 47.655,
    "lng": 9.177
   }
  ],
  "minTage": 3,
  "maxTage": 21,
  "standardTage": 9,
  "kmh": 65,
  "umwegFaktor": 1.4,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Autobahnen braucht man eine Vignette. Zermatt und Mürren sind autofrei, viele Gipfel erreicht man nur mit Bergbahnen. Pässe sind meist von Juni bis Oktober offen."
 },
 "reisezeit": {
  "monate": [
   6,
   7,
   8,
   9
  ],
  "text": "Juni bis September für Berge und Pässe. April und Mai passen fürs Tessin und den Genfersee, Dezember bis März für Schnee.",
  "hinweise": {
   "1": "Skisaison",
   "2": "Skisaison, Bartgeier und Steinadler am Gemmipass",
   "4": "Milane sind zurück",
   "5": "Zahnradbahn auf den Pilatus fährt wieder",
   "6": "Hohe Pässe öffnen, Murmeltiere sind aktiv",
   "7": "Hauptsaison in den Bergen",
   "9": "Hirschbrunft im Nationalpark",
   "10": "Lärchen im Engadin färben sich",
   "12": "Weihnachtsmärkte, Skisaison"
  }
 },
 "strassen": [
  {
   "name": "TCS – Verkehr und Pässe",
   "url": "https://www.tcs.ch/de/tools/verkehrsinfo-verkehrslage/"
  },
  {
   "name": "SLF – Lawinenbulletin",
   "url": "https://www.slf.ch/de/"
  },
  {
   "name": "Naturgefahrenportal des Bundes",
   "url": "https://www.naturgefahren.ch/"
  }
 ],
 "einheit": "km",
 "kategorien": {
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
  {"id":"zuerich-altstadt","name":"Zürich Altstadt","lat":47.37012,"lng":8.54391,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Altstadt beiderseits der Limmat. Im Fraumünster sind Glasfenster von Marc Chagall zu sehen.","prio":1,"std":3,"bild":["View_of_Limmatquai_and_Grossmünster,_Zürich_20120626_1.jpg","DXR","CC BY-SA 4.0"]},
  {"id":"landesmuseum","name":"Landesmuseum Zürich","lat":47.37919,"lng":8.54073,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Museum zur Schweizer Geschichte in einem Bau mit Türmen, Erkern und großem Hof.","museum":true,"prio":2,"std":2,"bild":["Landesmuseum_Zürich,_2017.jpg","Burkhard Mücke","CC BY-SA 4.0"]},
  {"id":"rheinfall","name":"Rheinfall","lat":47.67772,"lng":8.61507,"kat":"wasserfall","region":"Zürich & Ostschweiz","text":"Einer der mächtigsten Wasserfälle Europas, 150 Meter breit und 23 Meter hoch.","schauspiel":{"text":"Im Sommer stürzen im Mittel rund 600 Kubikmeter pro Sekunde herab, im Jahresmittel 373.","monate":[6,7,8]},"prio":1,"std":2,"bild":["Neuhausen_am_Rheinfall.jpg","Jörg Braukmann","CC BY-SA 4.0"]},
  {"id":"stein-am-rhein","name":"Stein am Rhein","lat":47.65963,"lng":8.85914,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Gut erhaltene Altstadt mit Fachwerk, Erkern und bemalten Fassaden, die älteste von etwa 1520.","prio":2,"std":1.5,"bild":["Erker_und_Fassadenmalereien_in_Stein_am_Rhein.jpg","JoachimKohler-HB","CC BY-SA 4.0"]},
  {"id":"stiftsbibliothek","name":"Stiftsbibliothek St. Gallen","lat":47.42279,"lng":9.37644,"kat":"kultur","region":"Zürich & Ostschweiz","text":"Eine der bedeutendsten historischen Bibliotheken der Welt mit mittelalterlichen Handschriften. UNESCO-Welterbe.","museum":true,"prio":1,"std":1.5,"bild":["Library_hall_of_the_Stiftsbibliothek_St._Gallen,_20250502_1524_8642.jpg","Jakub Hałun","CC BY 4.0"]},
  {"id":"aescher","name":"Aescher und Ebenalp","lat":47.2834,"lng":9.41445,"kat":"berg","region":"Zürich & Ostschweiz","text":"Berggasthaus an einer Felswand. Von der Ebenalp sind es 15 Minuten zu Fuß durch mehrere Höhlen.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":1,"std":3.5,"bild":["Aescher-Wildkirchli_20210528_01.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"saentis","name":"Säntis","lat":47.24944,"lng":9.34324,"kat":"berg","region":"Zürich & Ostschweiz","text":"2.502 Meter hoher Aussichtsberg, von dem man in sechs Länder sieht. Seilbahn ab der Schwägalp.","tiere":{"arten":"Alpensteinbock, Gämse","monate":[6,7,8,9]},"prio":2,"std":3,"bild":["Säntis_(Bergstation)_im_Winter.jpg","JoachimKohler-HB","CC BY-SA 4.0"]},
  {"id":"luzern","name":"Kapellbrücke Luzern","lat":47.05154,"lng":8.30743,"kat":"kultur","region":"Zentralschweiz","text":"Gedeckte Holzbrücke von etwa 1365 über die Reuss, mit Wasserturm. 1993 brannte ein großer Teil ab.","prio":1,"std":2.5,"bild":["Luzern_asv2022-10_Kapellbrücke_img1.jpg","A.Savin","FAL"]},
  {"id":"verkehrshaus","name":"Verkehrshaus der Schweiz","lat":47.05275,"lng":8.33664,"kat":"kultur","region":"Zentralschweiz","text":"Schienen-, Luft- und Raumfahrt, Straßen- und Wasserverkehr im meistbesuchten Museum der Schweiz.","museum":true,"prio":2,"std":3,"bild":["Swiss_Museum_of_Transportation(Verkehrshaus_der_Schweiz)_Lucerne,_Switzerland_(Ank_Kumar,_Infosys_Limited)_05.jpg","Ank Kumar","CC BY-SA 4.0"]},
  {"id":"pilatus","name":"Pilatus","lat":46.97937,"lng":8.25508,"kat":"berg","region":"Zentralschweiz","text":"Berg bei Luzern mit der steilsten Zahnradbahn der Welt, bis 48 Prozent Steigung.","reisezeit":{"monate":[5,6,7,8,9,10,11],"text":"Zahnradbahn von Mai bis November"},"tiere":{"arten":"Alpensteinbock","text":"1961 begann hier die Wiederansiedlung.","monate":[6,7,8,9]},"prio":1,"std":4,"bild":["Esel-Pilatus_Kulm.jpg","Tobi 87","CC BY-SA 3.0"]},
  {"id":"rigi","name":"Rigi","lat":47.05679,"lng":8.48614,"kat":"berg","region":"Zentralschweiz","text":"„Königin der Berge“, erreichbar mit der ersten Bergbahn Europas von 1871.","prio":2,"std":3.5,"bild":["RB_BDhe_2-4_II_Rigi_Staffel_-_Rigi_Kulm.jpg","Kabelleger / David Gubler","CC BY-SA 4.0"]},
  {"id":"ruetli","name":"Rütli","lat":46.8789,"lng":8.59878,"kat":"kultur","region":"Zentralschweiz","text":"Wiese am Urnersee, auf der der Sage nach 1291 die Eidgenossenschaft beschworen wurde.","prio":3,"std":2,"bild":["Rütliwiese.jpg","Daniel Reust","CC BY 4.0"]},
  {"id":"sempach","name":"Vogelwarte Sempach","lat":47.12778,"lng":8.19243,"kat":"voegel","region":"Zentralschweiz","text":"Ort am Sempachersee mit Besuchszentrum der Schweizerischen Vogelwarte.","vogel":{"arten":"Rotmilan, Schwarzmilan, Haubentaucher","greif":true,"eule":false,"monate":[4,5,6,7]},"museum":true,"prio":2,"std":2,"bild":["Besuchszentrum_Vogelwarte_MB.jpg","VogelwarteCH","CC BY-SA 4.0"]},
  {"id":"lauterbrunnen","name":"Lauterbrunnental","lat":46.58978,"lng":7.90543,"kat":"wasserfall","region":"Berner Oberland","text":"„Tal der 72 Wasserfälle“. Der Staubbachfall ist 297 Meter hoch.","prio":1,"std":3,"bild":["Lauterbrunnen_-_Staubbachfall.jpg","Noel Reynolds","CC BY 2.0"]},
  {"id":"truemmelbach","name":"Trümmelbachfälle","lat":46.57001,"lng":7.91321,"kat":"wasserfall","region":"Berner Oberland","text":"Zehn Wasserfälle in einer Klamm, bis zu 20.000 Liter Wasser pro Sekunde.","prio":1,"std":1.5,"bild":["X3.10_Trümmelbachfälle.jpg","Falk2","CC BY-SA 4.0"]},
  {"id":"jungfraujoch","name":"Jungfraujoch","lat":46.54744,"lng":7.98272,"kat":"berg","region":"Berner Oberland","text":"Höchster Bahnhof Europas auf 3.454 Metern, mit Blick über den Aletschgletscher. UNESCO-Welterbe.","prio":1,"std":6,"bild":["Jungfraujoch,_Swiss_Alps(_Ank_Kumar_,_Infosys_Limited_)_11.jpg","Ank Kumar","CC BY-SA 4.0"]},
  {"id":"oeschinensee","name":"Oeschinensee","lat":46.4985,"lng":7.72684,"kat":"natur","region":"Berner Oberland","text":"Bergsee auf 1.578 Metern unter den Dreitausendern Blüemlisalp und Doldenhorn. UNESCO-Welterbe.","prio":1,"std":4,"bild":["Oeschinensee_0437.jpg","Martin Thurnherr","CC BY-SA 4.0"]},
  {"id":"bachalpsee","name":"Bachalpsee","lat":46.66958,"lng":8.02095,"kat":"natur","region":"Berner Oberland","text":"Bergsee auf 2.266 Metern oberhalb von Grindelwald. Der Weg ab First gehört zur Route zum Faulhorn.","reisezeit":{"monate":[6,7,8,9,10]},"tiere":{"arten":"Murmeltier, Gämse","monate":[6,7,9]},"prio":1,"std":3.5,"bild":["Bachalpsee_track.jpg","Marketa Wranova","CC BY-SA 4.0"]},
  {"id":"gemmi","name":"Bartgeier am Gemmipass","lat":46.39779,"lng":7.61618,"kat":"voegel","region":"Wallis","text":"Passhöhe über Leukerbad, seit 1957 mit einer Luftseilbahn erreichbar. Bartgeier und Steinadler sind das ganze Jahr gemeldet.","vogel":{"arten":"Bartgeier, Steinadler, Alpendohle, Schneesperling","greif":true,"eule":false,"monate":[1,2,3,4,5,11,12]},"prio":1,"std":5,"bild":["Bartgeier_(Gypaetus_barbatus)_Goldau.jpg","Chme82","CC BY-SA 4.0"]},
  {"id":"niederhorn","name":"Niederhorn","lat":46.71055,"lng":7.77515,"kat":"tiere","region":"Berner Oberland","text":"1.963 Meter hoher Gipfel über dem Thunersee, bekannt für seine Steinböcke.","tiere":{"arten":"Alpensteinbock, Gämse","text":"In den Sommermonaten rund um den Grat.","monate":[5,6,7,8,9,10]},"prio":1,"std":4,"bild":["2005-Beatenberg-Gondelbahn.jpg","Roland Zumbuehl","CC BY-SA 4.0","Gondelbahn ab Beatenberg"]},
  {"id":"ballenberg","name":"Freilichtmuseum Ballenberg","lat":46.7487,"lng":8.0804,"kat":"kultur","region":"Berner Oberland","text":"110 historische Gebäude aus allen Landesteilen, mit Bauernhoftieren und Handwerksvorführungen.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"museum":true,"prio":2,"std":4,"bild":["Ballenberg_Freilichtmuseum2.JPG","Noemieki","CC BY-SA 3.0"]},
  {"id":"grimsel","name":"Grimselpass","lat":46.56152,"lng":8.3377,"kat":"strasse","region":"Berner Oberland","text":"Passstraße auf 2.163 Meter zwischen Berner Oberland und Oberwallis, vorbei an mehreren Stauseen.","reisezeit":{"monate":[6,7,8,9,10],"text":"Im Winter gesperrt"},"nacht":{"text":"Hochgebirge auf über 2.100 Metern.","monate":[7,8,9]},"prio":2,"std":2,"bild":["Grimselpass_2023.jpg","Daniel Reust","CC BY-SA 4.0"]},
  {"id":"bern","name":"Berner Altstadt","lat":46.94795,"lng":7.4478,"kat":"kultur","region":"Bern, Basel & Jura","text":"Sandsteinhäuser mit sechs Kilometern Lauben in der Aareschleife. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Bern_Altstadt_von_Rosengarten_20211007.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"klee","name":"Zentrum Paul Klee","lat":46.94907,"lng":7.47429,"kat":"kultur","region":"Bern, Basel & Jura","text":"Museum von Renzo Piano, 2005 eröffnet, mit der weltweit bedeutendsten Sammlung von Werken Paul Klees.","museum":true,"prio":2,"std":1.5,"bild":["Zentrum_Paul_Klee_Bern_15.JPG","Norbert Aepli","CC BY 2.5"]},
  {"id":"basel-beyeler","name":"Fondation Beyeler","lat":47.58805,"lng":7.65099,"kat":"kultur","region":"Bern, Basel & Jura","text":"Eines der meistbesuchten Kunstmuseen der Schweiz in Riehen, mit Werken von Monet, van Gogh und Picasso.","museum":true,"prio":1,"std":2,"bild":["Riehen_-_Fondation_Beyeler.jpg","Taxiarchos228","FAL"]},
  {"id":"creux-du-van","name":"Creux du Van","lat":46.93202,"lng":6.72301,"kat":"natur","region":"Bern, Basel & Jura","text":"Felskessel im Jura. Die Wände fallen rund 160 Meter senkrecht ab und sind etwa vier Kilometer lang.","vogel":{"arten":"Wanderfalke","greif":true,"eule":false},"tiere":{"arten":"Alpensteinbock, Gämse","monate":[4,5,6,7,8,9,10]},"prio":1,"std":3.5,"bild":["002_Wild_Alpine_Ibex_Swiss_Alps_and_Creux_du_Van_Photo_by_Giles_Laurent.jpg","Giles Laurent","CC BY-SA 4.0"]},
  {"id":"subigerberg","name":"Beringungsstation Subigerberg","lat":47.25316,"lng":7.4366,"kat":"voegel","region":"Bern, Basel & Jura","text":"Jurakamm bei Gänsbrunnen, auf dem im Herbst Zugvögel gefangen und beringt werden. Besucher können zusehen.","geheim":true,"reisezeit":{"monate":[9,10],"text":"Beringung und Ausstellung etwa Ende September bis Ende Oktober"},"vogel":{"arten":"Zugvögel, Sperber","greif":true,"eule":false,"text":"Vier Beringungswochen im Herbst","monate":[9,10]},"prio":3,"std":4,"tipp":"Ab Bahnhof Gänsbrunnen rund 45 Minuten zu Fuß."},
  {"id":"fanel","name":"Fanel am Neuenburgersee","lat":46.97581,"lng":7.0541,"kat":"voegel","region":"Bern, Basel & Jura","text":"Naturschutzgebiet am Neuenburgersee in der Grande Cariçaie, dem größten zusammenhängenden Schilfgebiet der Schweiz. Über 300 Vogelarten.","vogel":{"arten":"Schwarzmilan, Rohrweihe, Baumfalke, Fischadler, Bartmeise","greif":true,"eule":false,"text":"An der Lagune steht ein Beobachtungsturm der Berner Ala.","monate":[3,4,5,6,8,9]},"prio":1,"std":3},
  {"id":"chillon","name":"Schloss Chillon","lat":46.41424,"lng":6.9276,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Mittelalterliche Wasserburg auf einer Felseninsel im Genfersee.","museum":true,"prio":1,"std":2,"bild":["001_Chateau_de_Chillon_and_Dents_du_Midi_Photo_by_Giles_Laurent.jpg","Giles Laurent","CC BY-SA 4.0"]},
  {"id":"lavaux","name":"Lavaux","lat":46.49151,"lng":6.74756,"kat":"natur","region":"Genfersee & Westschweiz","text":"Steile Weinterrassen über dem Genfersee, angelegt seit dem 12. Jahrhundert. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Lavaux_Switzerland.jpg","Lorenz Poffet","CC BY-SA 4.0"]},
  {"id":"genf-jetdeau","name":"Jet d'eau Genf","lat":46.20738,"lng":6.15589,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Springbrunnen im Genfersee mit bis zu 140 Meter hohem Wasserstrahl.","prio":2,"std":1.5,"bild":["Arc-en-ciel_sur_le_jet_d'eau_de_Genève_-_GT_2025.jpg","Terragio67","CC BY-SA 4.0"]},
  {"id":"cern","name":"CERN Science Gateway","lat":46.23367,"lng":6.05664,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Ausstellungen am größten Forschungszentrum für Teilchenphysik der Welt.","museum":true,"prio":2,"std":2.5,"bild":["At_Geneva_2024_207.jpg","Mike Peel","CC BY-SA 4.0"]},
  {"id":"olympisches-museum","name":"Olympisches Museum Lausanne","lat":46.50869,"lng":6.63407,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Museum zur Geschichte der Olympischen Spiele am Genfersee, mit Skulpturen im Park.","museum":true,"prio":2,"std":2,"bild":["Olympic_museum_in_Lausanne_(Olympic_torches).jpg","MollySVH","CC BY 4.0"]},
  {"id":"gruyeres","name":"Greyerz","lat":46.58438,"lng":7.08311,"kat":"kultur","region":"Genfersee & Westschweiz","text":"Mittelalterliches Städtchen mit Schloss und dem HR Giger Museum. Im Ortsteil Pringy liegt eine Schaukäserei.","museum":true,"prio":1,"std":2.5,"bild":["Gruyères_Castle_Drone.jpg","Simon Broccard","CC BY-SA 4.0"]},
  {"id":"matterhorn","name":"Matterhorn vom Riffelsee","lat":45.98336,"lng":7.76205,"kat":"berg","region":"Wallis","text":"Der kleine Riffelsee auf 2.770 Metern spiegelt die Ostwand des Matterhorns. Er liegt nahe der Station Rotenboden der Gornergratbahn.","tipp":"Zermatt ist autofrei, die Straße ist nur bis Täsch frei befahrbar.","foto":{"zeit":"Bei Windstille","text":"Am Riffelsee, wenn er eisfrei ist"},"prio":1,"std":4,"bild":["Matterhorn_Riffelsee_Spiegelung.jpg","Robertuswiki","CC BY-SA 4.0"]},
  {"id":"aletsch","name":"Aletschgletscher","lat":46.43135,"lng":8.09423,"kat":"berg","region":"Wallis","text":"Größter und längster Gletscher der Alpen, 22,6 Kilometer lang. UNESCO-Welterbe.","tiere":{"arten":"Gämse, Murmeltier","monate":[6,7,8,9]},"prio":1,"std":4,"bild":["Aletschgletscher-Eggishorn.jpg","Tobias Alt, Tobi 87","CC BY-SA 4.0"]},
  {"id":"leukerbad","name":"Leukerbad","lat":46.378,"lng":7.6255,"kat":"baden","region":"Wallis","text":"Thermalkurort auf rund 1.400 Metern am Fuß der Gemmi.","baden":{"typ":"heiß","text":"Öffentliche Thermalbäder im Ort"},"prio":1,"std":3,"bild":["Leukerbad_vom_Gemmipass.JPG","Adrian Michael","CC BY-SA 3.0"]},
  {"id":"saas-fee-murmeltiere","name":"Murmeltiere in Saas-Fee","lat":46.0922,"lng":7.90019,"kat":"tiere","region":"Wallis","text":"Station oberhalb von Saas-Fee, mit der Gondelbahn erreichbar. In der Gegend leben viele Murmeltiere.","reisezeit":{"monate":[6,7,8,9]},"tiere":{"arten":"Murmeltier","monate":[6,7,8,9]},"prio":2,"std":2.5,"bild":["Alpine_Marmot_Family.jpg","EpsilonEridani","CC BY-SA 4.0"]},
  {"id":"bellinzona","name":"Burgen von Bellinzona","lat":46.1929,"lng":9.02175,"kat":"kultur","region":"Tessin","text":"Drei Burgen, Castelgrande, Montebello und Sasso Corbaro, sperrten das Tal des Tessins. UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Piazza_del_Sole_and_Castelgrande,_Bellinzona,_Ticino.jpg","Christian David","CC BY-SA 4.0"]},
  {"id":"verzasca","name":"Verzascatal","lat":46.26001,"lng":8.83592,"kat":"natur","region":"Tessin","text":"Tal der Verzasca im Tessin mit der alten Steinbrücke Ponte dei Salti bei Lavertezzo.","prio":1,"std":3,"bild":["Ponte_dei_salti_in_Lavertezzo_Ticino_Svizzera_01.jpg","Martin Thurnherr","CC BY-SA 4.0"]},
  {"id":"monte-bre","name":"Monte San Salvatore","lat":45.97711,"lng":8.9473,"kat":"berg","region":"Tessin","text":"912 Meter hoher Aussichtsberg San Salvatore bei Lugano, mit Standseilbahn ab Paradiso und Rundblick über den See.","prio":2,"std":2.5,"bild":["Monte_San_Salvatore_LCD.jpg","Murdockcrc","CC BY 3.0"]},
  {"id":"brissago","name":"Brissago-Inseln","lat":46.13206,"lng":8.73518,"kat":"natur","region":"Tessin","text":"Botanischer Garten mit subtropischen Pflanzen auf einer Insel im Lago Maggiore.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"prio":2,"std":3,"bild":["Isole_di_Brissago-1.jpg","Marioricotta9292","CC BY-SA 4.0"]},
  {"id":"nationalpark","name":"Schweizerischer Nationalpark","lat":46.69925,"lng":10.0954,"kat":"tiere","region":"Graubünden","text":"Ältester Nationalpark der Alpen, gegründet 1914. Die markierten Wege darf man nicht verlassen.","vogel":{"arten":"Bartgeier, Steinadler, Tannenhäher","greif":true,"eule":false,"monate":[5,6,7,8,9,10]},"tiere":{"arten":"Rothirsch, Alpensteinbock, Gämse, Murmeltier","text":"Das Val Trupchun ist zur Hirschbrunft im Herbst gut geeignet.","monate":[6,7,8,9,10]},"prio":1,"std":5,"bild":["Bergtocht_van_Prasüras,_door_het_Val_Trupchun_naar_Alp_Purcher_18-09-2019._(actm.)_07.jpg","Agnes Monkelbaan","CC BY-SA 4.0"]},
  {"id":"landwasser","name":"Landwasserviadukt","lat":46.68094,"lng":9.67602,"kat":"kultur","region":"Graubünden","text":"65 Meter hohes Viadukt der Rhätischen Bahn, das direkt in eine Tunnelwand führt. UNESCO-Welterbe.","prio":1,"std":1.5,"bild":["RhB_Ge_4-4_III_UNESCO_Weltkulturerbe_auf_Landwasserviadukt.jpg","Kabelleger / David Gubler","CC BY-SA 3.0"]},
  {"id":"berninapass","name":"Berninapass","lat":46.41088,"lng":10.02232,"kat":"strasse","region":"Graubünden","text":"Alpenpass zwischen Engadin und Puschlav. Die Berninabahn erreicht hier 2.253 Meter und gehört zum UNESCO-Welterbe.","prio":1,"std":3,"bild":["RhB_ABe_4-4_III_mit_Bernina-Express_am_Lago_Bianco.jpg","Kabelleger / David Gubler","CC BY-SA 3.0"]},
  {"id":"morteratsch","name":"Morteratschgletscher","lat":46.3922,"lng":9.92673,"kat":"berg","region":"Graubünden","text":"Gletscherlehrpfad mit 20 Stationen. Schilder zeigen, wie weit das Eis früher reichte.","prio":2,"std":3,"bild":["Trail_to_Morteratsch_Glacier_in_2012_July.jpg","Ximonic (Simo Räsänen)","CC BY-SA 3.0"]},
  {"id":"staz","name":"Stazerwald bei Pontresina","lat":46.49635,"lng":9.86885,"kat":"voegel","region":"Graubünden","text":"Wald aus Lärchen, Bergföhren und Arven zwischen St. Moritz und Pontresina, mit dem Stazersee.","geheim":true,"vogel":{"arten":"Tannenhäher, Haubenmeise, Dreizehenspecht, Sperlingskauz","greif":false,"eule":true,"monate":[3,4,5,6,7,8,9,10]},"prio":2,"std":2,"bild":["Lej_da_Staz_with_Piz_Muragl.jpg","Paradise Chronicle","CC BY-SA 4.0"]},
  {"id":"caumasee","name":"Caumasee","lat":46.8202,"lng":9.29634,"kat":"baden","region":"Graubünden","text":"Waldsee bei Flims mit bewaldeter Insel, gespeist aus unterirdischen Quellen. Eine kleine Standseilbahn führt hinab.","reisezeit":{"monate":[6,7,8,9]},"baden":{"typ":"See"},"prio":1,"std":2.5,"bild":["Caumasee_from_above_20210614.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"rheinschlucht","name":"Rheinschlucht Ruinaulta","lat":46.8127,"lng":9.31982,"kat":"natur","region":"Graubünden","text":"Bis zu 400 Meter tiefe, 13 Kilometer lange Schlucht des Vorderrheins in den Trümmern des Flimser Bergsturzes.","vogel":{"arten":"Flussuferläufer, Flussregenpfeifer","greif":false,"eule":false,"monate":[4,5,6,7]},"prio":1,"std":3,"bild":["Il_Spir_panorama_20210614.jpg","Daniel Kraft","CC BY-SA 3.0"]},
  {"id":"vals","name":"Therme Vals","lat":46.622,"lng":9.18127,"kat":"baden","region":"Graubünden","text":"Thermalbad von Peter Zumthor aus 60.000 Steinplatten aus Valser Gneis, 1996 eröffnet.","baden":{"typ":"heiß"},"prio":2,"std":3,"bild":["Therme_Vals_wall_structure,_Vals,_Graubünden,_Switzerland_-_20040530.jpg","p2cl","CC BY-SA 2.0"]},
  {"id":"muestair","name":"Kloster St. Johann Müstair","lat":46.62926,"lng":10.44862,"kat":"kultur","region":"Graubünden","text":"Sehr gut erhaltenes Kloster der Karolingerzeit mit großen Freskenzyklen. UNESCO-Welterbe.","geheim":true,"museum":true,"prio":2,"std":1.5,"bild":["Kloster_Müstair_April11.JPG","Adrian Michael","CC BY-SA 3.0"]},
  {"id":"grindelwald","name":"Grindelwald","lat":46.61667,"lng":8.03333,"kat":"berg","region":"Berner Oberland","text":"Dorf auf 1.034 m unter den Berner Alpen zwischen Wetterhorn und Eiger, seit dem 19. Jahrhundert ein bekanntes Ziel für Bergsteiger und Urlauber.","film":[{"titel":"Star Wars: Episode III – Die Rache der Sith","text":"Aufnahmen der Berglandschaft wurden später als Hintergrund für den Planeten Alderaan in den Film eingefügt."}],"prio":2,"std":2,"bild":["Eiger_seen_from_Grindelwald_village_2022-10-02_01.jpg","Leonhard Lenz","CC0","Eiger vom Dorf aus"]}
 ]
});
