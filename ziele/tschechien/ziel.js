// Reiseziel Tschechien für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "tschechien",
 "name": "Tschechien",
 "land": "Tschechien",
 "flagge": "🇨🇿",
 "untertitel": "Prag, Sandsteinfelsen, Kurbäder und Fischteiche voller Seeadler",
 "zentrum": [
  49.8,
  15.3
 ],
 "zoom": 7,
 "titelbild": "prag-karlsbruecke",
 "zeitzone": "Europe/Prague",
 "regionen": [
  "Prag & Mittelböhmen",
  "Westböhmen",
  "Südböhmen & Böhmerwald",
  "Böhmische Schweiz & Norden",
  "Riesengebirge & Adersbach",
  "Südmähren",
  "Nordmähren & Schlesien"
 ],
 "planer": {
  "starts": [
   {
    "id": "prg",
    "name": "Flughafen Prag",
    "lat": 50.1008,
    "lng": 14.26
   },
   {
    "id": "brq",
    "name": "Brünn",
    "lat": 49.1951,
    "lng": 16.6068
   },
   {
    "id": "waidhaus",
    "name": "Grenze bei Waidhaus",
    "lat": 49.642,
    "lng": 12.525
   },
   {
    "id": "schmilka",
    "name": "Grenze bei Schmilka",
    "lat": 50.887,
    "lng": 14.234
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 7,
  "kmh": 65,
  "umwegFaktor": 1.35,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt. Für Autobahnen braucht man eine elektronische Vignette. Es gilt 0,0 Promille."
 },
 "reisezeit": {
  "monate": [
   5,
   6,
   9,
   10
  ],
  "text": "Mai, Juni, September und Oktober. Im Juli und August sind Prag, Krumau und die Felsenstädte sehr voll.",
  "hinweise": {
   "1": "Schnee im Riesengebirge, Seeadler an den Teichen",
   "2": "Seeadler balzen",
   "5": "Alles blüht, Weinberge in Mähren",
   "7": "Hauptsaison, viele Festivals",
   "9": "Weinlese in Südmähren, Hirschbrunft",
   "10": "Abfischen der Teiche bei Wittingau",
   "12": "Weihnachtsmärkte in Prag, Brünn und Olmütz"
  }
 },
 "strassen": [
  {
   "name": "Dopravní info – Verkehrslage",
   "url": "https://www.dopravniinfo.cz/"
  },
  {
   "name": "ČHMÚ – Wetterwarnungen",
   "url": "https://www.chmi.cz/"
  },
  {
   "name": "Bergrettung Horská služba",
   "url": "https://www.horskasluzba.cz/"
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
 "quellen": "Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.",
 "orte": [
  {"id":"prag-karlsbruecke","name":"Karlsbrücke Prag","lat":50.08649,"lng":14.41137,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Steinbrücke aus dem 14. Jahrhundert mit 30 Heiligenfiguren zwischen Altstadt und Kleinseite. UNESCO-Welterbe.","tipp":"Vor 7 Uhr ist die Brücke fast leer.","foto":{"zeit":"Sonnenaufgang","text":"Vom Altstädter Brückenturm nach Westen auf die Burg"},"prio":1,"std":2,"bild":["Prague_Charles_Bridge_2021_12.jpg","© Scotch Mist / Wikimedia Commons / CC BY-SA 4.0","CC BY-SA 4.0"]},
  {"id":"prager-burg","name":"Prager Burg und Veitsdom","lat":50.09086,"lng":14.40057,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Größtes geschlossenes Burgareal der Welt mit gotischem Dom und Goldenem Gässchen.","prio":1,"std":3.5,"bild":["View_of_Prague_and_St._Vitus_Cathedral_from_Vyšehrad._Czech_Republic.jpg","Ввласенко","CC BY-SA 3.0"]},
  {"id":"prag-altstadt","name":"Altstädter Ring","lat":50.08745,"lng":14.42097,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Platz mit der astronomischen Uhr von 1410 und der Teynkirche.","prio":1,"std":2,"bild":["Prague,_Old_Town_Square,_COVID.jpg","Tadeáš Gregor","CC BY-SA 4.0"]},
  {"id":"josefov","name":"Jüdisches Viertel Josefov","lat":50.08998,"lng":14.41691,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Sechs Synagogen und der alte Friedhof mit rund 12.000 Grabsteinen.","museum":true,"prio":2,"std":2.5,"bild":["Old_Jewish_Cemetery_in_Josefov,_Prague_-_8363.jpg","© Jorge Royan / http://www.royan.com.ar","CC BY-SA 3.0"]},
  {"id":"letna","name":"Letná-Park","lat":50.09366,"lng":14.41261,"kat":"natur","region":"Prag & Mittelböhmen","text":"Park über der Moldau mit Biergarten und dem besten Blick auf die Brückenreihe.","foto":{"zeit":"Blaue Stunde","text":"Vom Hanau-Pavillon auf die Brücken"},"prio":2,"std":1.5,"bild":["Vltava_river_in_Prague.jpg","Dmitry A. Mottl","CC BY-SA 4.0"]},
  {"id":"karlstejn","name":"Burg Karlštejn","lat":49.93936,"lng":14.18825,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Gotische Burg, die Karl IV. für die Reichskleinodien bauen ließ.","prio":1,"std":3,"bild":["Karlštejn_in_winter.jpg","Radomír Šalda","CC BY-SA 4.0"]},
  {"id":"kutna-hora","name":"Kuttenberg","lat":49.94493,"lng":15.26365,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Silberstadt mit dem Dom der heiligen Barbara. UNESCO-Welterbe.","prio":1,"std":3,"bild":["Saint_Barbara_Kutna_Hora_2010_3.jpg","Perituss","CC0"]},
  {"id":"sedlec","name":"Beinhaus Sedlec","lat":49.96178,"lng":15.28809,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Kapelle, geschmückt mit den Knochen von rund 40.000 Menschen.","tipp":"Fotografieren ist im Inneren nicht erlaubt.","prio":2,"std":1,"bild":["Ossuary_in_Sedlec.JPG","Jan Kameníček","CC BY-SA 3.0"]},
  {"id":"krivoklat","name":"Burg Křivoklát","lat":50.03777,"lng":13.87231,"kat":"kultur","region":"Prag & Mittelböhmen","text":"Königliche Burg in einem großen Waldgebiet an der Berounka.","vogel":{"arten":"Schwarzstorch, Uhu, Rotmilan","greif":true,"eule":true,"text":"In den Tälern des Biosphärenreservats","monate":[3,4,5,6]},"prio":3,"std":2,"bild":["Křivoklát,_výhled_na_hrad_(2018-05-08;_01).jpg","Harold","CC BY-SA 3.0"]},
  {"id":"velka-amerika","name":"Steinbruch Velká Amerika","lat":49.95956,"lng":14.19797,"kat":"natur","region":"Prag & Mittelböhmen","text":"80 Meter tiefer Kalksteinbruch mit blauem Wasser, das „Grand Canyon“ Böhmens.","tipp":"Nur von oben ansehen, der Abstieg ist verboten.","foto":{"zeit":"Mittags","text":"Vom Rand im Süden, dann steht Licht im Bruch"},"prio":3,"std":1,"bild":["187_Lom_Velká_Amerika_JZ.jpg","Janmanak","CC BY-SA 4.0"]},
  {"id":"karlsbad","name":"Karlsbad","lat":50.22273,"lng":12.88344,"kat":"baden","region":"Westböhmen","text":"Kurstadt mit Kolonnaden und zwölf heißen Trinkquellen, der Sprudel schießt bis 12 Meter hoch. UNESCO-Welterbe.","baden":{"typ":"heiß","text":"Thermalwasser in den Kurhäusern, Quellen bis 73 Grad"},"prio":1,"std":3,"bild":["Karlovy_Vary_colonnade_1..jpg","Ivanhoe","CC BY-SA 3.0"]},
  {"id":"marienbad","name":"Marienbad","lat":49.97841,"lng":12.70641,"kat":"kultur","region":"Westböhmen","text":"Gelb-weiße Kurstadt mit gusseiserner Kolonnade und singendem Brunnen. UNESCO-Welterbe.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":2,"std":2.5,"bild":["Gusseiserne_Kolonnade_Eingang_Marianske_Lazne.jpg","Harke","CC BY-SA 3.0"]},
  {"id":"soos","name":"Naturreservat Soos","lat":50.14676,"lng":12.40283,"kat":"natur","region":"Westböhmen","text":"Moor mit Schlammvulkanen und Salzkrusten, über einen Bohlenweg zu erkunden.","geheim":true,"reisezeit":{"monate":[4,5,6,7,8,9,10]},"schauspiel":{"text":"Kohlensäure blubbert durch Schlammtrichter"},"prio":2,"std":1.5,"bild":["SOOS_mofety_(1).jpg","Lubor Ferenc","CC BY-SA 4.0"]},
  {"id":"loket","name":"Loket","lat":50.18719,"lng":12.75466,"kat":"kultur","region":"Westböhmen","text":"Burgstadt in einer engen Schleife der Eger.","foto":{"zeit":"Vormittags","text":"Vom Aussichtspunkt gegenüber der Brücke"},"prio":2,"std":2,"bild":["Loket_castle-0413.jpg","Isiwal/Wikimedia Commons/CC BY-SA 4.0","CC BY-SA 4.0"]},
  {"id":"pilsen","name":"Pilsen","lat":49.74667,"lng":13.37276,"kat":"kultur","region":"Westböhmen","text":"Heimat des Pilsner Biers mit Brauereiführung und einer der größten Synagogen der Welt.","prio":2,"std":3,"bild":["Plzeň_-_Sady_Pětatřicátníků_-_View_NW_on_Velká_Synagoga_(Great_Synagogue)_1893_by_Max_Fleischer_-_Neo-Romanesque_architecture_with_Moorish_elements.jpg","Txllxt TxllxT","CC BY-SA 4.0"]},
  {"id":"krumau","name":"Krumau","lat":48.81283,"lng":14.31417,"kat":"kultur","region":"Südböhmen & Böhmerwald","text":"Altstadt in einer Moldauschleife unter einem riesigen Schloss. UNESCO-Welterbe.","tipp":"Über Nacht bleiben, ab 17 Uhr wird es ruhig.","foto":{"zeit":"Sonnenaufgang","text":"Vom Schlossgarten oder der Mantelbrücke"},"prio":1,"std":3.5,"bild":["Český_Krumlov_(Krummau)_-_panorama_-_old_city.JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"budweis","name":"Budweis","lat":48.97455,"lng":14.47399,"kat":"kultur","region":"Südböhmen & Böhmerwald","text":"Einer der größten quadratischen Marktplätze Europas mit Laubengängen.","prio":2,"std":2,"bild":["Náměstí_Přemysla_Otakara_II._by_night_-_České_Budějovice.jpg","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"hluboka","name":"Schloss Hluboká","lat":49.0509,"lng":14.44151,"kat":"kultur","region":"Südböhmen & Böhmerwald","text":"Weißes Schloss nach dem Vorbild von Windsor.","prio":2,"std":2,"bild":["Hluboká_nad_Vltavou_Castle_-_panoramio_(1).jpg","Davide Cappelli","CC BY-SA 3.0"]},
  {"id":"holasovice","name":"Holašovice","lat":48.96916,"lng":14.27252,"kat":"kultur","region":"Südböhmen & Böhmerwald","text":"Dorf mit 23 Höfen im südböhmischen Bauernbarock. UNESCO-Welterbe.","geheim":true,"prio":3,"std":1,"bild":["Holašovice,_náves_východ.jpg","Palickap","CC BY-SA 4.0"]},
  {"id":"trebon","name":"Teiche bei Wittingau","lat":49.04624,"lng":14.75104,"kat":"voegel","region":"Südböhmen & Böhmerwald","text":"Hunderte Fischteiche aus dem Mittelalter um die Stadt Třeboň, Biosphärenreservat.","vogel":{"arten":"Seeadler, Fischadler, Rohrweihe, Silberreiher","greif":true,"eule":false,"text":"Seeadler ganzjährig, im Winter an eisfreien Teichen. Beim Abfischen im Herbst besonders viele Vögel","monate":[10,11,12,1,2,3]},"schauspiel":{"text":"Abfischen des Rosenberg-Teichs mit Netzen","monate":[10]},"prio":1,"std":4,"bild":["Rybník_-_Rožmberk_(Třeboň),_Třeboň.JPG","Kralpilot","CC BY-SA 3.0"]},
  {"id":"rezabinec","name":"Řežabinec-Teich","lat":49.25342,"lng":14.0894,"kat":"voegel","region":"Südböhmen & Böhmerwald","text":"Naturschutzgebiet bei Ražice mit Schilf und einer ornithologischen Station.","geheim":true,"vogel":{"arten":"Seeadler, Rohrweihe, Purpurreiher","greif":true,"eule":false,"text":"Vom Aussichtspunkt am Ufer","monate":[3,4,5,8,9]},"prio":3,"std":1.5,"bild":["Řežabinec2009-pozorovatelna2.jpg","Ben Skála","CC BY-SA 3.0"]},
  {"id":"sumava","name":"Moore von Modrava","lat":49.025,"lng":13.497,"kat":"natur","region":"Südböhmen & Böhmerwald","text":"Hochmoore und Fichtenwald im Nationalpark Šumava, Bohlenweg am Chalupská slať.","vogel":{"arten":"Auerhuhn, Sperlingskauz, Raufußkauz, Habichtskauz","greif":false,"eule":true,"text":"Eulen in der Dämmerung im März und April, auf den Wegen bleiben","monate":[3,4]},"tiere":{"arten":"Rothirsch, Luchs, Elch","text":"Rothirsche sieht man am Wildgehege Kvilda, Luchse kaum"},"prio":1,"std":4,"bild":["Klostermannova_Chata_Modrava_Sumava.jpg","Max Jonák (1885-1931) ( http://www.csfd.cz/tvurce/81154-max-jonak/ )","Public domain"]},
  {"id":"schwarzer-see","name":"Schwarzer See","lat":49.17914,"lng":13.18228,"kat":"natur","region":"Südböhmen & Böhmerwald","text":"Größter und tiefster Gletschersee Tschechiens, zu Fuß ab dem Spitzbergsattel.","prio":2,"std":3,"bild":["Šumava_-_Černé_jezero_(2).jpg","Lubor Ferenc","CC BY-SA 4.0"]},
  {"id":"pravcicka-brana","name":"Prebischtor","lat":50.88371,"lng":14.28125,"kat":"natur","region":"Böhmische Schweiz & Norden","text":"Größter natürlicher Sandsteinbogen Europas mit 26 Metern Spannweite.","tipp":"Der Zustand der Wege nach dem Waldbrand von 2022 steht auf der Seite des Nationalparks.","vogel":{"arten":"Wanderfalke, Uhu","greif":true,"eule":true,"text":"Brutfelsen zeitweise gesperrt","monate":[2,3,4,5,6]},"foto":{"zeit":"Nachmittags","text":"Von den Aussichtsfelsen oberhalb des Falkennests"},"prio":1,"std":4,"bild":["Pravčická_brána_(Prebischtor)_-_by_Pudelek.jpg","Pudelek","CC BY-SA 4.0"]},
  {"id":"edmundsklamm","name":"Kamnitzklammen","lat":50.87176,"lng":14.2611,"kat":"natur","region":"Böhmische Schweiz & Norden","text":"Enge Schluchten bei Hřensko, durch die Fährleute Kähne staken.","reisezeit":{"monate":[4,5,6,7,8,9,10],"text":"Vorher prüfen, ob die Boote fahren, die Klammen waren nach 2022 lange gesperrt"},"prio":1,"std":3,"bild":["Edmundova_Soutěska_(Edmundsklamm)_2015-08_--2.JPG","Zinneke","CC BY-SA 3.0"]},
  {"id":"panska-skala","name":"Panská skála","lat":50.76947,"lng":14.48492,"kat":"natur","region":"Böhmische Schweiz & Norden","text":"Basaltsäulen wie Orgelpfeifen über einem kleinen Teich.","foto":{"zeit":"Sonnenuntergang","text":"Mit Spiegelung vom Teichufer"},"prio":2,"std":1,"bild":["Panská_skála(6)_edit.jpg","This image is a work by Miloslav Rejha ( User:M.Rejha ). When …","CC BY-SA 3.0"]},
  {"id":"jested","name":"Ještěd","lat":50.73277,"lng":14.98392,"kat":"berg","region":"Böhmische Schweiz & Norden","text":"Fernsehturm mit Hotel, der die Bergspitze von 1.012 Metern verlängert.","foto":{"zeit":"Blaue Stunde","text":"Vom Weg unterhalb, im Winter mit Raureif"},"prio":2,"std":2,"bild":["Jested.jpg","Bernd Gutte","CC BY-SA 3.0"]},
  {"id":"cesky-raj","name":"Böhmisches Paradies: Hrubá Skála","lat":50.54092,"lng":15.19919,"kat":"natur","region":"Böhmische Schweiz & Norden","text":"Felsenstadt aus Sandsteintürmen, daneben die Doppelruine Trosky auf zwei Basaltkegeln.","vogel":{"arten":"Wanderfalke, Uhu","greif":true,"eule":true,"text":"In den Felsen, Sperrungen im Frühjahr beachten","monate":[3,4,5,6]},"foto":{"zeit":"Morgens","text":"Aussichtspunkt Mariánská vyhlídka"},"prio":1,"std":4,"bild":["Rozhled_z_vyhlídky_U_Lvíčka_(13).jpg","User:ŠJů","CC BY-SA 3.0"]},
  {"id":"trosky","name":"Burgruine Trosky","lat":50.5164,"lng":15.23025,"kat":"kultur","region":"Böhmische Schweiz & Norden","text":"Zwei Türme auf zwei Vulkanschloten, Wahrzeichen des Böhmischen Paradieses.","reisezeit":{"monate":[4,5,6,7,8,9,10]},"foto":{"zeit":"Sonnenaufgang","text":"Vom Teich Vidlák aus der Ferne"},"prio":2,"std":1.5,"bild":["Trosky002.jpg","Olaf1541","CC BY-SA 3.0"]},
  {"id":"mumlava","name":"Mumlava-Wasserfall","lat":50.77062,"lng":15.45318,"kat":"wasserfall","region":"Riesengebirge & Adersbach","text":"Breite Granitstufen bei Harrachov im Riesengebirge.","prio":2,"std":1.5,"bild":["Mumlavský_vodopád_3.jpg","MatoušMichálko","CC BY-SA 4.0"]},
  {"id":"schneekoppe","name":"Schneekoppe","lat":50.736,"lng":15.7398,"kat":"berg","region":"Riesengebirge & Adersbach","text":"Mit 1.603 Metern der höchste Berg des Landes, direkt an der polnischen Grenze. Seilbahn ab Pec.","tipp":"Oben windet es fast immer stark, die Seilbahn steht dann still.","prio":1,"std":5,"bild":["Chapel_of_Saint_Lawrence,_Śnieżka_(Schneekoppe,_Sněžka).jpg","Pudelek","CC BY-SA 4.0"]},
  {"id":"elbquelle","name":"Elbquelle und Elbfall","lat":50.7757,"lng":15.53614,"kat":"berg","region":"Riesengebirge & Adersbach","text":"Gefasste Quelle der Elbe auf 1.387 Metern mit den Wappen der Städte am Fluss.","reisezeit":{"monate":[5,6,7,8,9,10]},"prio":2,"std":4,"bild":["Pramen_Labe,_23.7.1997r.jpg","MOs810","CC BY-SA 4.0"]},
  {"id":"adrspach","name":"Adersbacher Felsenstadt","lat":50.61522,"lng":16.12293,"kat":"natur","region":"Riesengebirge & Adersbach","text":"Labyrinth aus bis zu 100 Meter hohen Sandsteintürmen mit Rundweg und Bootsfahrt.","tipp":"Karten mit Uhrzeit vorab online kaufen.","vogel":{"arten":"Wanderfalke, Uhu","greif":true,"eule":true,"text":"In den Teplitzer Felsen nebenan","monate":[3,4,5,6]},"prio":1,"std":4,"bild":["Adršpašskoteplické_skály_02.JPG","Lestat (Jan Mehlich)","CC BY-SA 3.0"]},
  {"id":"josefov-wiesen","name":"Vogelpark Josefovské louky","lat":50.34144,"lng":15.95136,"kat":"voegel","region":"Riesengebirge & Adersbach","text":"Wiesen, die mit einem 100 Jahre alten Bewässerungssystem wieder geflutet werden, bei der Festung Josefov.","geheim":true,"vogel":{"arten":"Bekassine, Kiebitz, Weißstorch, Rohrweihe","greif":true,"eule":false,"text":"Beobachtungsturm und Hütten","monate":[3,4,5,6]},"prio":3,"std":2,"bild":["Ptačí_park_Josefovské_louky_(Josefov_Meadows)_16.jpg","Kozuch","CC BY-SA 4.0"]},
  {"id":"litomysl","name":"Schloss Litomyšl","lat":49.87345,"lng":16.31261,"kat":"kultur","region":"Riesengebirge & Adersbach","text":"Renaissanceschloss mit Tausenden Sgraffito-Kassetten, Geburtsort von Smetana. UNESCO-Welterbe.","prio":2,"std":1.5,"bild":["Litomyšl_(Leitomischl)_chateau_-_by_Pudelek.jpg","Pudelek","CC BY-SA 4.0"]},
  {"id":"bruenn","name":"Brünn und Villa Tugendhat","lat":49.20717,"lng":16.61606,"kat":"kultur","region":"Südmähren","text":"Mährens Hauptstadt mit Burg Špilberk und der Villa von Mies van der Rohe. UNESCO-Welterbe.","tipp":"Führungen durch die Villa sind Monate im Voraus ausgebucht.","museum":true,"prio":1,"std":3.5,"bild":["Villa_Tugendhat,_Brno.jpg","Thomas Ledl","CC BY 4.0"]},
  {"id":"macocha","name":"Macocha-Schlucht und Punkva-Höhlen","lat":49.37322,"lng":16.72993,"kat":"natur","region":"Südmähren","text":"138 Meter tiefer Einsturz im Mährischen Karst, unten fährt man mit dem Boot durch die Höhle.","prio":1,"std":4,"bild":["Macocha_Abyss_at_Punkva_Caves,_Czechia.jpg","7oanna","CC BY-SA 4.0"]},
  {"id":"lednice","name":"Lednice und Valtice","lat":48.8016,"lng":16.80537,"kat":"kultur","region":"Südmähren","text":"Schlösser, Teiche und künstliche Ruinen, zusammen eine der größten gestalteten Landschaften Europas. UNESCO-Welterbe.","prio":1,"std":4,"bild":["Lednice_(Eisgrub)_-_zámek.JPG","Pudelek (Marcin Szala)","CC BY-SA 3.0"]},
  {"id":"palava","name":"Pálava und Mikulov","lat":48.8068,"lng":16.64812,"kat":"berg","region":"Südmähren","text":"Weiße Kalkfelsen über Weinbergen und dem Städtchen Nikolsburg.","reisezeit":{"monate":[4,5,6,9,10]},"foto":{"zeit":"Sonnenuntergang","text":"Vom Heiligen Berg auf Mikulov"},"prio":1,"std":3.5,"bild":["Overview_of_Mikulov_from_Svatý_Kopeček_2020_01.jpg","Tadeáš Bednarz","CC BY-SA 4.0"]},
  {"id":"nove-mlyny","name":"Stauseen Nové Mlýny","lat":48.89554,"lng":16.60031,"kat":"voegel","region":"Südmähren","text":"Drei Seen am Fuß der Pálava, im mittleren steht eine Kirche auf einer Insel.","vogel":{"arten":"Seeadler, Blässgans, Saatgans, Flussseeschwalbe","greif":true,"eule":false,"text":"Zehntausende Gänse schlafen im Winter auf dem Wasser, Seeadler warten am Eis","monate":[11,12,1,2]},"prio":2,"std":2,"bild":["Mušov_-_kostel_svatého_Linharta_obr09.jpg","RomanM82","CC BY-SA 4.0"]},
  {"id":"soutok","name":"Auwald Soutok","lat":48.72802,"lng":16.89457,"kat":"voegel","region":"Südmähren","text":"Auwald am Zusammenfluss von Thaya und March mit uralten Eichen.","geheim":true,"vogel":{"arten":"Rotmilan, Schwarzmilan, Seeadler, Weißstorch","greif":true,"eule":false,"text":"Storchenkolonie auf Bäumen beim Schloss Pohansko","monate":[4,5,6,7]},"prio":2,"std":3,"bild":["Zámeček_Pohansko_2.jpg","Paveln4","CC BY-SA 3.0"]},
  {"id":"thaya","name":"Nationalpark Thayatal","lat":48.818,"lng":15.976,"kat":"natur","region":"Südmähren","text":"Tiefes Flusstal an der Grenze zu Österreich, Ausgangspunkt ist Znaim.","vogel":{"arten":"Uhu, Schwarzstorch, Seeadler","greif":true,"eule":true,"text":"Vom Aussichtspunkt Königsstuhl oder Hardegg","monate":[3,4,5,6]},"prio":2,"std":3.5,"bild":["PodyjiHardegg.jpg","Martin Vavřík","Public domain"]},
  {"id":"moravske-toskansko","name":"Mährische Toskana bei Kyjov","lat":48.96403,"lng":17.02812,"kat":"natur","region":"Südmähren","text":"Wellige Felder um Šardice und Karlín, bei Fotografen sehr beliebt.","reisezeit":{"monate":[4,5,10,11]},"foto":{"zeit":"Kurz nach Sonnenaufgang","text":"Mit Teleobjektiv aus der Höhe, Streiflicht im April und Oktober"},"prio":1,"std":3},
  {"id":"telc","name":"Telč","lat":49.18437,"lng":15.45297,"kat":"kultur","region":"Südmähren","text":"Langgestreckter Marktplatz mit pastellfarbenen Renaissancegiebeln und Teichen ringsum. UNESCO-Welterbe.","foto":{"zeit":"Vormittags","text":"Vom Turm der Heiliggeistkirche"},"prio":1,"std":2,"bild":["Telč_náměstí_horní_kašna_4.jpg","VitVit","CC BY-SA 4.0"]},
  {"id":"trebic","name":"Třebíč","lat":49.2175,"lng":15.87322,"kat":"kultur","region":"Südmähren","text":"Erhaltenes jüdisches Viertel und romanisch-gotische Basilika. UNESCO-Welterbe.","prio":3,"std":2,"bild":["Overview_of_octopartite_cross-ribbed_vault_in_portal_in_Basilica_of_Saint_Procopius_in_Třebíč,_Třebíč_District.jpg","Jiří Sedláček","CC BY-SA 4.0"]},
  {"id":"zdar","name":"Wallfahrtskirche Zelená hora","lat":49.58015,"lng":15.942,"kat":"kultur","region":"Südmähren","text":"Sternförmige Kirche von Johann Santini bei Žďár nad Sázavou. UNESCO-Welterbe.","geheim":true,"prio":3,"std":1},
  {"id":"olmuetz","name":"Olmütz","lat":49.59392,"lng":17.25044,"kat":"kultur","region":"Nordmähren & Schlesien","text":"Barocke Brunnen und die 35 Meter hohe Dreifaltigkeitssäule. UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Olomouc,_Horní_náměstí_(2017).jpg","Pudelek","CC BY-SA 4.0"]},
  {"id":"kromeriz","name":"Kroměříž","lat":49.29796,"lng":17.38311,"kat":"kultur","region":"Nordmähren & Schlesien","text":"Erzbischöfliches Schloss mit Blumengarten und langer Kolonnade. UNESCO-Welterbe.","prio":2,"std":2.5,"bild":["Kroměříž_-_Květná_zahrada_-_Baroque_Flower_Garden_1665-1675_by_Italian_architects_Filibert_Luches_&_Giovanni_Pietro_Tencalla_-_View_NNW_along_Tritons_Fountain_towards_244_m_long_sculpture_colonnade_-_UNESCO_World_Heritage_Site.jpg","Txllxt TxllxT","CC BY-SA 4.0"]},
  {"id":"stramberk","name":"Štramberk","lat":49.59236,"lng":18.11625,"kat":"kultur","region":"Nordmähren & Schlesien","text":"Bergstädtchen mit Holzhäusern unter dem runden Turm Trúba.","geheim":true,"prio":2,"std":1.5,"bild":["Bílá_hora_a_Štramberská_Trúba,_Štramberk,_okres_Nový_Jičín,_Moravskoslezský_kraj.jpg","Fry72 (Karel Frydrýšek)","CC BY-SA 4.0"]},
  {"id":"ostrava","name":"Dolní Vítkovice Ostrava","lat":49.81848,"lng":18.27584,"kat":"kultur","region":"Nordmähren & Schlesien","text":"Stillgelegtes Eisenwerk mit Hochofen, auf den ein Lift und ein Aussichtsturm führen.","museum":true,"foto":{"zeit":"Blaue Stunde","text":"Vom Bolt Tower über das Gelände"},"prio":2,"std":2.5,"bild":["Dolní_Oblast_Vítkovice_2024.jpg","Czech Tea","CC BY 4.0"]},
  {"id":"poodri","name":"Teiche im Odertal bei Studénka","lat":49.66884,"lng":18.05461,"kat":"voegel","region":"Nordmähren & Schlesien","text":"Schutzgebiet Poodří mit Teichen und Auwiesen an der Oder.","geheim":true,"vogel":{"arten":"Seeadler, Rohrweihe, Rohrdommel, Kranich","greif":true,"eule":false,"text":"Dämme zwischen den Teichen bei Bartošovice","monate":[3,4,5,9,10]},"prio":3,"std":2.5,"bild":["Horní_Bartošobvický_rybník_2.jpg","Dr. Killer","CC BY-SA 3.0"]},
  {"id":"pustevny","name":"Pustevny und Radhošť","lat":49.48961,"lng":18.26515,"kat":"berg","region":"Nordmähren & Schlesien","text":"Bunte Holzbauten im Volksstil auf dem Kamm der Beskiden, zum Heidengott Radegast führt ein Kammweg.","prio":2,"std":3,"bild":["Pustevny,_Libušín.jpg","Michal Klajban","CC BY-SA 3.0"]},
  {"id":"praded","name":"Altvater und Weißer Oppa-Fall","lat":50.08324,"lng":17.23087,"kat":"berg","region":"Nordmähren & Schlesien","text":"Höchster Berg Mährens mit 1.491 Metern, daneben ein Wasserfallweg ab Karlova Studánka.","prio":2,"std":4,"bild":["Praděd_v_Jeseníkách_03.jpg","Michal Klajban","CC BY-SA 4.0"]}
 ]
});
