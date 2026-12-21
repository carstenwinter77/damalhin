// Reiseziel Ungarn für Da mal hin. Format siehe CLAUDE.md.
DMH.ziel({
 "id": "ungarn",
 "name": "Ungarn",
 "land": "Ungarn",
 "flagge": "🇭🇺",
 "untertitel": "Budapest, Thermalbäder, Balaton und die Puszta",
 "zentrum": [
  47.2,
  19.3
 ],
 "zoom": 7,
 "titelbild": "parlament",
 "zeitzone": "Europe/Budapest",
 "regionen": [
  "Budapest",
  "Donauknie & Norden",
  "Puszta & Osten",
  "Balaton & Mitte",
  "Westen",
  "Süden"
 ],
 "planer": {
  "starts": [
   {
    "id": "bud",
    "name": "Flughafen Budapest",
    "lat": 47.4369,
    "lng": 19.2556
   },
   {
    "id": "sopron",
    "name": "Grenze bei Sopron",
    "lat": 47.745,
    "lng": 16.5
   },
   {
    "id": "deb",
    "name": "Flughafen Debrecen",
    "lat": 47.4889,
    "lng": 21.6153
   }
  ],
  "minTage": 2,
  "maxTage": 14,
  "standardTage": 7,
  "kmh": 75,
  "umwegFaktor": 1.25,
  "hinweis": "Rundreise mit dem Auto ab dem gewählten Startpunkt."
 },
 "reisezeit": {
  "monate": [
   4,
   5,
   6,
   9,
   10
  ],
  "text": "April bis Juni sowie September und Oktober für Städte und Vögel. Zum Baden im Balaton eignen sich Juni bis August.",
  "hinweise": {
   "2": "Busójárás in Mohács, das Fest endet am Tag vor Aschermittwoch",
   "7": "Badezeit am Balaton",
   "10": "Kraniche in der Hortobágy"
  }
 },
 "strassen": [
  {
   "name": "Útinform – Straßenzustand",
   "url": "https://www.utinform.hu/"
  },
  {
   "name": "HungaroMet – Wetterwarnungen",
   "url": "https://www.met.hu/"
  },
  {
   "name": "Digitale Vignette",
   "url": "https://nemzetiutdij.hu/"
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
  {"id":"burgpalast","name":"Budapest: Burgpalast","lat":47.49599,"lng":19.0398,"kat":"kultur","region":"Budapest","text":"Schloss der ungarischen Könige, 1265 zum ersten Mal fertiggestellt. Der heutige barocke Bau stammt aus den Jahren 1749 bis 1769. Das Burgviertel ist seit 1987 UNESCO-Welterbe.","prio":1,"std":3,"bild":["Budavári_Palota,_ABCDEF_épület.jpg","Varius","CC BY-SA 3.0"]},
  {"id":"fischerbastei","name":"Budapest: Fischerbastei","lat":47.50292,"lng":19.0347,"kat":"kultur","region":"Budapest","text":"Aussichtsterrassen im neuromanischen Stil mit Blick über die Stadt. Die sieben Türme stehen für die sieben ungarischen Stämme von 895.","prio":1,"std":1,"bild":["Halászbástya_2017.jpg","Brian Adamson","CC BY 2.0"]},
  {"id":"parlament","name":"Budapest: Parlament","lat":47.50705,"lng":19.04592,"kat":"kultur","region":"Budapest","text":"Sitz der ungarischen Nationalversammlung am Ostufer der Donau und eines der Wahrzeichen des Landes.","prio":1,"std":1.5,"bild":["Hungarian_Parliament_Building_from_across_the_Danube,_2025-01-11.jpg","Kilyann Le Hen","CC BY 4.0"]},
  {"id":"kettenbruecke","name":"Budapest: Kettenbrücke","lat":47.4989,"lng":19.0436,"kat":"kultur","region":"Budapest","text":"1849 eröffnet und die erste feste Brücke über die Donau in Ungarn. Sie verbindet Buda und Pest.","prio":1,"std":0.5,"bild":["Széchenyi_Chain_Bridge_in_Budapest_at_night.jpg","Wilfredo Rodríguez (Wilfredor)","CC0"]},
  {"id":"grosse-synagoge","name":"Budapest: Große Synagoge","lat":47.4961,"lng":19.06087,"kat":"kultur","region":"Budapest","text":"Größte Synagoge Europas in der Dohány-Straße mit knapp 3.000 Plätzen.","prio":1,"std":1.5,"bild":["Synagogue-Budapest.jpg","The original uploader was OsvátA at Hungarian Wikipedia .","CC BY-SA 3.0"]},
  {"id":"szechenyi-bad","name":"Budapest: Széchenyi-Bad","lat":47.5186,"lng":19.0819,"kat":"baden","region":"Budapest","text":"Eines der größten Thermalbäder Europas. Zwei Quellen liefern 74 und 77 Grad heißes Wasser.","baden":{"typ":"heiß"},"prio":1,"std":2.5,"bild":["Budapest_Széchenyi_Baths_R02.jpg","Marc Ryckaert ( MJJR )","CC BY 3.0"]},
  {"id":"gellert-bad","name":"Budapest: Gellért-Bad","lat":47.48931,"lng":19.04695,"kat":"baden","region":"Budapest","text":"Jugendstilbad, gebaut von 1912 bis 1918, seit 1927 mit Wellenbad.","tipp":"Vorher prüfen, ob das Bad geöffnet ist.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Budapest,_Gellért_fürdő.jpg","József Rozsnyai","CC BY-SA 3.0"]},
  {"id":"margareteninsel","name":"Budapest: Margareteninsel","lat":47.5275,"lng":19.0475,"kat":"natur","region":"Budapest","text":"2,5 Kilometer lange Parkinsel in der Donau mit Resten mittelalterlicher Klöster und einem Freibad.","prio":2,"std":1.5,"bild":["19-10-03-Margarethenbrücke_und_Margaretheninsel-RalfR.jpg","Ralf Roletschek","CC BY-SA 1.0 fi"]},
  {"id":"memento-park","name":"Budapest: Memento-Park","lat":47.42623,"lng":18.99896,"kat":"kultur","region":"Budapest","text":"Freilichtmuseum mit 42 Denkmälern aus der kommunistischen Zeit, darunter Statuen von Lenin und Marx.","museum":true,"prio":3,"std":1.5,"bild":["Main_entrance_of_the_Memento_Park.JPG","Ferran Cornellà","CC BY-SA 3.0"]},
  {"id":"goedoelloe","name":"Schloss Gödöllő","lat":47.59559,"lng":19.34765,"kat":"kultur","region":"Donauknie & Norden","text":"Eines der größten Schlösser Ungarns, in dem Königin Elisabeth („Sisi“) besonders gern war. Eine Ausstellung erinnert an sie.","museum":true,"prio":2,"std":2,"bild":["Grassalkovich-kastély_(7051._számú_műemlék)_6.jpg","oPPÁRÉ","CC BY-SA 2.5 hu"]},
  {"id":"szentendre","name":"Szentendre","lat":47.66758,"lng":19.07618,"kat":"kultur","region":"Donauknie & Norden","text":"Kleinstadt an der Donau mit Museen und Galerien. Seit 1929 gibt es hier eine Künstlerkolonie.","prio":1,"std":2.5,"bild":["Szentendre_Fő_tér.jpg","The original uploader was Mkesmarki at Hungarian Wikipedia .","CC BY-SA 3.0"]},
  {"id":"skanzen","name":"Freilichtmuseum Szentendre","lat":47.69353,"lng":19.04831,"kat":"kultur","region":"Donauknie & Norden","text":"Größtes Freilichtmuseum Ungarns, 1967 gegründet. Auf 63 Hektar stehen Bauernhäuser aus vielen Landesteilen.","museum":true,"prio":2,"std":3,"bild":["SzentendreiSkanzenFotoThalerTamas29.jpg","Thaler Tamas","CC BY-SA 4.0"]},
  {"id":"visegrad","name":"Visegrád","lat":47.78857,"lng":18.97101,"kat":"kultur","region":"Donauknie & Norden","text":"Mittelalterliche Zitadelle über dem Donauknie und Reste des Sommerpalasts von König Matthias Corvinus.","prio":1,"std":2.5,"bild":["Fellegvár_(7612._számú_műemlék)_6.jpg","Szvitek Péter","CC BY 2.5 hu"]},
  {"id":"esztergom","name":"Basilika Esztergom","lat":47.79911,"lng":18.73654,"kat":"kultur","region":"Donauknie & Norden","text":"Größte Kirche Ungarns und Sitz der katholischen Kirche des Landes, hoch über der Donau.","prio":1,"std":2,"bild":["Basilica_in_Esztergom,_Hungary_01.jpg","Pudelek","CC BY-SA 4.0"]},
  {"id":"holloko","name":"Hollókő","lat":48,"lng":19.6,"kat":"kultur","region":"Donauknie & Norden","text":"Dorf der Palozen mit alten Holzbauten und einer Burgruine, seit 1987 UNESCO-Welterbe.","prio":1,"std":2,"bild":["Holloko_Village_Center.jpg","Kfbs06","CC BY-SA 3.0"]},
  {"id":"eger","name":"Burg von Eger","lat":47.90411,"lng":20.37949,"kat":"kultur","region":"Donauknie & Norden","text":"Burg, in der 1552 gut 2.000 Verteidiger einem osmanischen Heer von 35.000 bis 40.000 Mann standhielten.","prio":1,"std":2.5,"bild":["Erődrendszer_romjai_(17237._számú_műemlék).jpg","krokophoto","CC BY-SA 2.5 hu"]},
  {"id":"eger-minarett","name":"Minarett von Eger","lat":47.90465,"lng":20.37642,"kat":"kultur","region":"Donauknie & Norden","text":"40 Meter hohes Minarett aus dem frühen 17. Jahrhundert, eines der nördlichsten aus osmanischer Zeit in Europa.","prio":3,"std":0.5,"bild":["Minaret_-_Eger,_2013.JPG","Derzsi Elekes Andor","CC BY-SA 3.0"]},
  {"id":"egerszalok","name":"Egerszalók","lat":47.8667,"lng":20.3333,"kat":"baden","region":"Donauknie & Norden","text":"Freibad an einer Thermalquelle mit 68 Grad heißem Wasser. Der Kalk hat am Hang eine weiße Kaskade gebildet, den „Salzhügel“.","baden":{"typ":"heiß"},"prio":2,"std":2,"bild":["Egerszalók1.jpg","Civertan","CC BY-SA 3.0"]},
  {"id":"szalajka","name":"Szalajka-Tal","lat":48.08561,"lng":20.40681,"kat":"wasserfall","region":"Donauknie & Norden","text":"Bewaldetes Bachtal bei Szilvásvárad im Bükk-Gebirge mit gut ausgebauten Wegen.","vogel":{"arten":"Schwarzspecht, Halsbandschnäpper","greif":false,"eule":false,"monate":[3,4,5,6]},"prio":2,"std":2.5,"bild":["Szalajka-völgy_(2015).JPG","Jávori István","CC BY-SA 3.0"]},
  {"id":"buekk","name":"Nationalpark Bükk","lat":48.0975,"lng":20.48104,"kat":"natur","region":"Donauknie & Norden","text":"Größter Nationalpark Ungarns, 1977 gegründet. Im Kalkgestein liegen viele Höhlen, darunter die längste und tiefste des Landes.","vogel":{"arten":"Kaiseradler, Habichtskauz, Weißrückenspecht, Halsbandschnäpper","greif":true,"eule":true,"monate":[3,4,5,6,7]},"prio":2,"std":4,"bild":["Heves_megye,_Bélapátfalva,_Gyári-tó_és_Bél-kő.jpg","Horvabe","CC BY-SA 3.0"]},
  {"id":"lillafuered","name":"Lillafüred","lat":48.10293,"lng":20.62301,"kat":"natur","region":"Donauknie & Norden","text":"Ferienort im Bükk-Gebirge bei Miskolc mit dem höchsten Wasserfall Ungarns. Er ist 20 Meter hoch und künstlich angelegt.","prio":2,"std":2,"bild":["Lillafüred,_Palace_Hotel_(1).jpg","Palickap","CC BY-SA 4.0"]},
  {"id":"miskolctapolca","name":"Höhlenbad Miskolctapolca","lat":48.06056,"lng":20.74444,"kat":"baden","region":"Donauknie & Norden","text":"Bad von 1959, dessen Becken zum Teil in einer natürlichen Höhle liegen. Der Höhlenteil ist 150 Meter lang.","baden":{"typ":"heiß"},"prio":1,"std":2.5,"bild":["Mtapolca_cave_bath_entrance_2.jpg","No machine-readable author provided. Alensha assumed (based on …","Public domain"]},
  {"id":"aggtelek","name":"Baradla-Höhle bei Aggtelek","lat":48.4667,"lng":20.5,"kat":"natur","region":"Donauknie & Norden","text":"Tropfsteinhöhle mit einem 7 Kilometer langen Hauptgang. Das Höhlensystem ist über 25 Kilometer lang, reicht bis in die Slowakei und ist UNESCO-Welterbe.","prio":1,"std":2.5,"bild":["Minerva_sisakja.jpg","Borzsák Péter. Original uploader was Reszegi Attila at hu.wikipedia","CC BY-SA 3.0"]},
  {"id":"sarospatak","name":"Sárospatak","lat":48.31659,"lng":21.56735,"kat":"kultur","region":"Donauknie & Norden","text":"Stadt am Bodrog mit einer Burg der Familie Rákóczi. In einem Zimmer mit gemalten Rosen trafen sich die Verschwörer um Wesselényi.","prio":2,"std":2,"bild":["Sárospatak_-_Castle.jpg","Unknown author Unknown author","CC BY-SA 2.5"]},
  {"id":"tokaj","name":"Tokaj","lat":48.12565,"lng":21.40647,"kat":"kultur","region":"Donauknie & Norden","text":"Weinregion aus 28 Orten im Nordosten Ungarns, die bis in die Slowakei reicht.","vogel":{"arten":"Kaiseradler, Weißstorch, Bienenfresser, Uhu","greif":true,"eule":true,"monate":[5]},"prio":1,"std":2,"bild":["Tokaj_-_Hegyalja-06.jpg","Unknown author Unknown author","CC BY-SA 2.5"]},
  {"id":"hortobagy","name":"Hortobágy-Puszta","lat":47.60637,"lng":21.07313,"kat":"voegel","region":"Puszta & Osten","text":"Größtes Schutzgebiet Ungarns und größtes naturnahes Grasland Europas. Nationalpark seit 1973, seit 1999 UNESCO-Welterbe.","vogel":{"arten":"Kranich, Seeadler, Sakerfalke, Rotfußfalke, Großtrappe, Blauracke","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"prio":1,"std":5,"bild":["Hortobagy-ziehbrunnen.jpg","self2","CC BY 2.0 at"]},
  {"id":"neunbogenbruecke","name":"Neunbogenbrücke Hortobágy","lat":47.58179,"lng":21.14765,"kat":"kultur","region":"Puszta & Osten","text":"167 Meter lange Steinbrücke, gebaut von 1827 bis 1833, das Wahrzeichen der Hortobágy.","prio":2,"std":0.5,"bild":["Hortobagy_híd.jpg","Lily15","CC BY-SA 3.0"]},
  {"id":"tisza-see","name":"Theiß-See","lat":47.64355,"lng":20.65607,"kat":"kueste","region":"Puszta & Osten","text":"Größter künstlicher See Ungarns, 1973 mit dem Bau eines Damms an der Theiß entstanden.","vogel":{"arten":"Seeadler, Purpurreiher, Weißbart-Seeschwalbe, Zwergscharbe, Eisvogel, Nachtreiher","greif":true,"eule":false,"monate":[5,6,7,8]},"prio":2,"std":3,"bild":["Tisza-tó.jpg","Németh Dániel","CC BY-SA 4.0"]},
  {"id":"debrecen","name":"Debrecen: Große Reformierte Kirche","lat":47.5319,"lng":21.6239,"kat":"kultur","region":"Puszta & Osten","text":"Größte protestantische Kirche Ungarns, gebaut von 1805 bis 1824. Wegen ihr heißt Debrecen auch „calvinistisches Rom“.","prio":2,"std":1.5,"bild":["Debreceni_református_nagytemplom.jpg","PePM at Hungarian Wikipedia","CC BY-SA 3.0"]},
  {"id":"devavanya","name":"Dévaványa","lat":47.0958,"lng":20.9581,"kat":"voegel","region":"Puszta & Osten","text":"Schutzgebiet für Großtrappen im Nationalpark Körös-Maros, der 1997 für den Vogelschutz gegründet wurde.","vogel":{"arten":"Großtrappe, Kaiseradler, Rotfußfalke, Kranich, Triel, Blauracke","greif":true,"eule":false,"monate":[4,5,7,8,9]},"prio":2,"std":3},
  {"id":"gyula","name":"Gyula","lat":46.64598,"lng":21.2857,"kat":"kultur","region":"Puszta & Osten","text":"Stadt mit einer mittelalterlichen Burg und einem Thermalbad. Hier wurde Ferenc Erkel geboren, der Komponist der ungarischen Nationalhymne.","prio":2,"std":2.5,"bild":["Hungary-gyula-var3.jpg","unbekannt","CC BY-SA 2.0"]},
  {"id":"tihany","name":"Tihany","lat":46.91373,"lng":17.8897,"kat":"kultur","region":"Balaton & Mitte","text":"Halbinsel am Nordufer des Balatons mit einer Benediktinerabtei von 1055. In der Krypta liegt König Andreas I.","prio":1,"std":2.5,"bild":["Apátsági_templom_(10483._számú_műemlék)_10.jpg","wyx","CC BY-SA 2.5 hu"]},
  {"id":"balatonfuered","name":"Balatonfüred","lat":46.95555,"lng":17.89922,"kat":"baden","region":"Balaton & Mitte","text":"Ferien- und Seglerort am Nordufer des Balatons mit alter Kurtradition.","baden":{"typ":"See"},"prio":2,"std":2,"bild":["Balatonfüred,_Tagore_sétány,_2.jpg","Christo","CC BY-SA 4.0"]},
  {"id":"badacsony","name":"Badacsony","lat":46.80329,"lng":17.49617,"kat":"berg","region":"Balaton & Mitte","text":"Tafelberg aus Basalt über dem Balaton, durch Vulkane entstanden. An den Hängen wachsen viele seltene Pflanzen.","prio":1,"std":3,"bild":["Badacsony_mountain_from_Balatonmáriafürdő,_Hungary.jpg","Tomas Orth","CC BY-SA 3.0"]},
  {"id":"tapolca","name":"Seehöhle Tapolca","lat":46.88334,"lng":17.44341,"kat":"natur","region":"Balaton & Mitte","text":"Höhle mit einem See mitten in der Stadt, durch die man mit kleinen Booten fährt.","prio":2,"std":1,"bild":["Lake_Cave,Tapolca_2.jpg","Shaambo.ghosh","CC BY-SA 3.0"]},
  {"id":"keszthely","name":"Schloss Festetics in Keszthely","lat":46.7706,"lng":17.2417,"kat":"kultur","region":"Balaton & Mitte","text":"Barockschloss, an dem ab 1745 mehr als hundert Jahre gebaut wurde. Heute ist es Museum.","museum":true,"prio":2,"std":2,"bild":["Keszthely_-_Festetics_Castle.jpg","Unknown author Unknown author","CC BY-SA 2.5"]},
  {"id":"heviz","name":"Thermalsee Hévíz","lat":46.78682,"lng":17.19282,"kat":"baden","region":"Balaton & Mitte","text":"Größter Thermalsee Europas, in dem man schwimmen kann. Im Sommer hat er 33 bis 35 Grad, im Winter mindestens 22 Grad.","baden":{"typ":"heiß"},"prio":1,"std":2.5,"bild":["Hévíz.jpg","HTME","CC BY-SA 3.0"]},
  {"id":"kis-balaton","name":"Kis-Balaton","lat":46.61384,"lng":17.16585,"kat":"voegel","region":"Balaton & Mitte","text":"Sumpfgebiet an der Mündung des Flusses Zala, das bis ins 19. Jahrhundert mit dem Balaton verbunden war. Große Teile stehen unter Schutz.","vogel":{"arten":"Seeadler, Purpurreiher, Löffler, Nachtreiher, Silberreiher, Zwergscharbe","greif":true,"eule":false,"monate":[1,4,5,6,7,8,9,10]},"prio":1,"std":3,"bild":["Kis-Balaton_from_the_Kányavári_sziget_island.jpg","Jarba","CC BY 3.0"]},
  {"id":"veszprem","name":"Veszprém","lat":47.093,"lng":17.9138,"kat":"kultur","region":"Balaton & Mitte","text":"Eine der ältesten Städte Ungarns mit einem Burgviertel. Sie heißt „Stadt der Königinnen“, weil der Bischof von Veszprém die ungarischen Königinnen krönte.","prio":2,"std":2.5,"bild":["Veszprém_castle.jpg","Csendesmark","CC BY-SA 4.0"]},
  {"id":"herend","name":"Porzellanmanufaktur Herend","lat":47.13167,"lng":17.75357,"kat":"kultur","region":"Balaton & Mitte","text":"1826 gegründete Manufaktur für handbemaltes Porzellan, die auch die Habsburger belieferte.","prio":3,"std":1.5,"bild":["Herend_Porcelain_Museum.jpg","Davidi Vardi","CC BY-SA 4.0"]},
  {"id":"suemeg","name":"Burg Sümeg","lat":46.98218,"lng":17.28255,"kat":"kultur","region":"Balaton & Mitte","text":"Burg auf einem Hügel über der Kleinstadt Sümeg, 20 Kilometer nördlich des Balatons.","prio":2,"std":1.5,"bild":["Hungary,_Sümeg_Castle.jpg","Peter Stehlik PS-2507","CC BY 3.0"]},
  {"id":"pannonhalma","name":"Erzabtei Pannonhalma","lat":47.5528,"lng":17.7611,"kat":"kultur","region":"Westen","text":"Benediktinerabtei auf einem Hügel, 996 als erstes Kloster des Ordens in Ungarn gegründet. Seit 1996 UNESCO-Welterbe.","prio":1,"std":2,"bild":["Pannonhalma_-_Bencés_apátság.jpg","Unknown author Unknown author","CC BY-SA 2.5"]},
  {"id":"gyor","name":"Győr","lat":47.68823,"lng":17.63424,"kat":"kultur","region":"Westen","text":"Größte Stadt im Nordwesten Ungarns auf halbem Weg zwischen Wien und Budapest.","prio":2,"std":2,"bild":["Széchenyi_Square,_Győr.jpg","goga504","CC BY-SA 4.0"]},
  {"id":"sopron","name":"Sopron","lat":47.6868,"lng":16.59137,"kat":"kultur","region":"Westen","text":"Stadt an der österreichischen Grenze, die auf das römische Scarbantia zurückgeht. Am Hauptplatz steht der Feuerturm.","prio":1,"std":2.5,"bild":["Storno-ház_Tűztorony_és_Városháza.jpg","Thaler","CC BY-SA 3.0"]},
  {"id":"fertoed","name":"Schloss Esterházy in Fertőd","lat":47.62101,"lng":16.87065,"kat":"kultur","region":"Westen","text":"Prächtigstes Rokokoschloss Ungarns, das „ungarische Versailles“. Joseph Haydn lebte und arbeitete hier von 1766 bis 1790.","museum":true,"prio":1,"std":2,"bild":["Aerial_image_of_Esterházy_Palace,_Fertőd_(view_from_the_southeast).jpg","Carsten Steger","CC BY-SA 4.0"]},
  {"id":"fertoe","name":"Nationalpark Fertő-Hanság","lat":47.63437,"lng":16.86075,"kat":"voegel","region":"Westen","text":"Nationalpark am ungarischen Ufer des Neusiedler Sees, seit 1991.","vogel":{"arten":"Löffler, Silberreiher, Purpurreiher, Graugans, Seeadler, Kornweihe","greif":true,"eule":false,"monate":[4,5,6,7,8,9,10]},"prio":1,"std":3.5,"bild":["Fertőrákos_Fertő_tavi_látkép.jpg","Sóhivatal","CC BY-SA 3.0"]},
  {"id":"koeszeg","name":"Kőszeg","lat":47.3819,"lng":16.5522,"kat":"kultur","region":"Westen","text":"Historische Stadt an der Grenze zu Österreich, im 13. Jahrhundert gegründet.","prio":2,"std":2,"bild":["Kőszeg.jpg","Philipp Hütter","CC BY-SA 4.0"]},
  {"id":"szombathely","name":"Szombathely","lat":47.22855,"lng":16.622,"kat":"kultur","region":"Westen","text":"Älteste bekannte Stadt Ungarns. Die Römer gründeten sie im Jahr 45 als Savaria, später war sie Hauptstadt der Provinz Oberpannonien.","prio":2,"std":2,"bild":["Szombathely,_Iseum_03.jpg","Szalax","CC BY-SA 4.0"]},
  {"id":"orseg","name":"Őrség","lat":46.8667,"lng":16.4167,"kat":"natur","region":"Westen","text":"Nationalpark seit 2002 mit einer alten Kulturlandschaft aus kleinen Feldern. Der Name kommt von den Wachposten, die hier die Westgrenze schützten.","prio":2,"std":3,"bild":["OrsegiNemzetiPark2.jpg","János Korom Dr. from Wien, Austria","CC BY-SA 2.0"]},
  {"id":"pecs","name":"Pécs","lat":46.07612,"lng":18.22787,"kat":"kultur","region":"Süden","text":"Stadt am Mecsek-Gebirge mit frühchristlichen Grabkammern aus dem 4. Jahrhundert, die seit 2000 UNESCO-Welterbe sind.","prio":1,"std":3,"bild":["Pécs,_Széchenyi_tér_2022_02.jpg","Pasztilla aka Attila Terbócs","CC BY-SA 4.0"]},
  {"id":"villany","name":"Villány","lat":45.8695,"lng":18.4556,"kat":"kultur","region":"Süden","text":"Weinort in der südlichsten Weinregion Ungarns, die auch die meisten Sonnenstunden hat.","prio":2,"std":2,"bild":["Villány_légifotó.jpg","Civertan","CC BY-SA 3.0"]},
  {"id":"mohacs","name":"Mohács: Busójárás","lat":45.99003,"lng":18.68881,"kat":"kultur","region":"Süden","text":"Sechstägiges Fest zum Ende des Karnevals mit Masken, Umzügen und Musik. Seit 2009 auf der UNESCO-Liste des immateriellen Kulturerbes.","reisezeit":{"monate":[2,3],"text":"Zum Fest Busójárás, der Termin wechselt mit Ostern."},"schauspiel":{"text":"Maskenumzüge, das Fest endet am Tag vor Aschermittwoch","monate":[2,3]},"prio":2,"std":2,"bild":["Busojaras-Buso_and_Son.jpg","User:Themightyquill","CC BY-SA 2.5"]},
  {"id":"gemenc","name":"Gemenc-Wald","lat":46.20511,"lng":18.81237,"kat":"natur","region":"Süden","text":"Einziger Auwald an der ungarischen Donau, der noch regelmäßig überflutet wird. Bekannt für seine Hirsche.","vogel":{"arten":"Seeadler, Schwarzstorch, Eisvogel, Graureiher","greif":true,"eule":false,"monate":[4,5,6,7,8,9]},"tiere":{"arten":"Rothirsch, Wildschwein","monate":[1,2,3,4,5,11,12]},"prio":1,"std":3,"bild":["Gemenc2.jpg","Cserlajos at the English-language Wikipedia","CC BY-SA 3.0"]},
  {"id":"kalocsa","name":"Kalocsa","lat":46.52988,"lng":18.97325,"kat":"kultur","region":"Süden","text":"Bischofsstadt in einem Anbaugebiet für Paprika. Hier steht das einzige Paprikamuseum Ungarns.","prio":2,"std":1.5,"bild":["Kalocsa_-_Archiepiscopal_palace.jpg","Unknown author Unknown author","CC BY-SA 2.5"]},
  {"id":"kecskemet","name":"Kecskemét","lat":46.9075,"lng":19.6917,"kat":"kultur","region":"Süden","text":"Stadt mit sehenswertem Jugendstil, zum Beispiel dem Rathaus und dem Cifra-Palast.","prio":2,"std":2,"bild":["Városi_Tanácsház_(2253._számú_műemlék)_4.jpg","bree88","CC BY-SA 2.5 hu"]},
  {"id":"bugac","name":"Bugac-Puszta","lat":46.6833,"lng":19.6833,"kat":"natur","region":"Süden","text":"Größter von sieben Teilen des Nationalparks Kiskunság, der 1975 gegründet wurde und Biosphärenreservat ist.","vogel":{"arten":"Blauracke, Bienenfresser, Wiedehopf","greif":false,"eule":false,"monate":[5,6,7,8]},"prio":2,"std":3,"bild":["Bugac4.jpg","Civertan","CC BY-SA 3.0"]},
  {"id":"kiskunsag","name":"Salzseen im Kiskunság","lat":46.82014,"lng":19.23956,"kat":"voegel","region":"Süden","text":"Seen und Weiden im Nationalpark Kiskunság zwischen Donau und Theiß.","vogel":{"arten":"Großtrappe, Säbelschnäbler, Stelzenläufer, Rotfußfalke, Kranich, Seeadler","greif":true,"eule":false,"monate":[1,3,4,5,6,7,8,9,12]},"prio":2,"std":3,"bild":["Kiskunság_National_Park_1.jpg","Goga504","CC BY-SA 4.0"]},
  {"id":"opusztaszer","name":"Ópusztaszer","lat":46.4895,"lng":20.0962,"kat":"kultur","region":"Süden","text":"Freilichtmuseum zur ungarischen Geschichte. Hauptattraktion ist das Rundgemälde von Árpád Feszty aus dem Jahr 1894 zur Landnahme.","museum":true,"prio":2,"std":2.5,"bild":["Árpád_emlékmű_Ópusztaszer3.JPG","Csanády","Public domain"]},
  {"id":"szeged","name":"Szeged","lat":46.255,"lng":20.145,"kat":"kultur","region":"Süden","text":"Drittgrößte Stadt Ungarns und Universitätsstadt an der Theiß. Am Dóm-Platz steht der Dom mit zwei Türmen, 1913 begonnen und 1930 fertig.","prio":1,"std":3,"bild":["Fogadalmi_templom_(12498._számú_műemlék)_3.jpg","rezirezi","CC BY-SA 2.5 hu"]},
  {"id":"feherto","name":"Fehér-tó bei Szeged","lat":46.32622,"lng":20.08353,"kat":"voegel","region":"Süden","text":"Größter Salzsee Ungarns nördlich von Szeged, ein wichtiger Rastplatz auf dem europäischen Vogelzug. Man kann ihn mit Führung besuchen.","vogel":{"arten":"Kranich, Seeadler, Löffler, Säbelschnäbler, Zwergscharbe, Nachtreiher","greif":true,"eule":false,"monate":[1,2,3,4,5,6,7,8,9,10,11,12]},"prio":1,"std":3,"bild":["Szegedi_Fehér-tó,_Csongrád1.jpg","Kalyob","CC BY-SA 3.0"]}
 ]
});
