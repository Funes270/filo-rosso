// Contenuti scritti a mano per le prove speciali. Aree: 0 Tempo, 1 Terra, 2 Natura, 3 Ingegno, 4 Arte, 5 Vita
const P=module.exports={};
// frase | area | membri veri | intrusi
P.gruppi=`sono pianeti del sistema solare|2|Mercurio,Venere,Marte,Giove,Saturno,Urano,Nettuno|Titano,Plutone,Sirio,Europa
sono sette nani di Biancaneve|4|Brontolo,Pisolo,Mammolo,Gongolo,Eolo,Cucciolo,Dotto|Grillo,Lucignolo,Pollicino,Anacleto
sono re di Roma|0|Romolo,Numa Pompilio,Tullo Ostilio,Anco Marzio,Servio Tullio,Tarquinio Prisco|Giulio Cesare,Augusto,Spartaco,Cicerone
sono imperatori romani|0|Augusto,Tiberio,Nerone,Vespasiano,Traiano,Adriano,Marco Aurelio|Cicerone,Annibale,Pompeo,Giulio Cesare
erano repubbliche marinare|0|Venezia,Genova,Pisa,Amalfi|Napoli,Ancona no,Livorno,Palermo
sono Muse|4|Calliope,Clio,Erato,Euterpe,Talia,Tersicore,Urania,Melpomene|Medusa,Circe,Pandora,Arianna
sono opere di Verdi|4|Rigoletto,Aida,Nabucco,Otello,Falstaff,Macbeth,La traviata|Tosca,Norma,Carmen,Turandot
sono opere di Puccini|4|Tosca,Turandot,La bohème,Madama Butterfly,Manon Lescaut|Aida,Norma,Carmen,Rigoletto
sono opere di Shakespeare|4|Amleto,Macbeth,Otello,La tempesta,Re Lear,Romeo e Giulietta|Faust,Antigone,La locandiera,Il malato immaginario
sono romanzi di Dickens|4|Oliver Twist,David Copperfield,Grandi speranze,Tempi difficili,Canto di Natale|Emma,Jane Eyre,Ivanhoe,Dracula
sono strumenti a corda|4|Violino,Arpa,Chitarra,Mandolino,Violoncello,Liuto|Oboe,Flauto,Tromba,Fagotto
sono strumenti a fiato|4|Oboe,Flauto,Tromba,Clarinetto,Fagotto,Trombone|Violino,Arpa,Timpano,Cembalo
sono pittori impressionisti|4|Claude Monet,Edgar Degas,Camille Pissarro,Alfred Sisley,Berthe Morisot|Raffaello,Goya,Caravaggio,Andy Warhol
sono danze|5|Tango,Valzer,Polca,Tarantella,Samba,Mazurca,Flamenco|Sonetto,Judo,Curling,Haiku
sono venti|1|Bora,Scirocco,Maestrale,Libeccio,Grecale,Tramontana|Adige,Stromboli,Gargano,Salento
sono segni zodiacali|5|Ariete,Toro,Gemelli,Cancro,Leone,Vergine,Bilancia,Acquario|Orsa,Delfino,Orione,Cigno
sono note musicali|4|Do,Re,Mi,Fa,Sol,La,Si|Da,Ro,Ti,Su
sono formaggi|5|Taleggio,Gorgonzola,Asiago,Brie,Emmental,Pecorino,Fontina|Bresaola,Mostarda,Polenta,Culatello
sono vini rossi|5|Barolo,Chianti,Amarone,Nero d'Avola,Barbera,Primitivo|Vermentino,Prosecco,Grappa,Soave
sono formati di pasta|5|Rigatoni,Farfalle,Orecchiette,Trofie,Bucatini,Paccheri|Focaccia,Grissini,Cantucci,Taralli
sono spezie|5|Cannella,Curcuma,Cardamomo,Zafferano,Noce moscata,Cumino|Basilico,Prezzemolo,Rucola,Salvia
sono mammiferi|2|Balena,Pipistrello,Delfino,Ornitorinco,Riccio,Foca|Pinguino,Squalo,Salamandra,Struzzo
sono rettili|2|Tartaruga,Coccodrillo,Iguana,Camaleonte,Vipera|Rana,Salamandra,Anguilla,Tritone
sono uccelli che non volano|2|Struzzo,Emù,Kiwi,Pinguino,Casuario|Aquila,Rondine,Cigno,Pellicano
sono ossa|2|Femore,Tibia,Omero,Scapola,Sterno,Radio|Bicipite,Aorta,Pancreas,Retina
sono alberi|2|Faggio,Olmo,Larice,Betulla,Frassino,Tiglio|Tulipano,Ortica,Muschio,Felce
sono fiori|2|Tulipano,Giglio,Peonia,Gardenia,Narciso,Dalia|Larice,Muschio,Porcino,Lenticchia
sono gas nobili|3|Elio,Neon,Argon,Kripton,Xeno,Radon|Ossigeno,Idrogeno,Cloro,Azoto
sono metalli|3|Ferro,Rame,Zinco,Titanio,Nichel,Stagno,Argento|Zolfo,Carbonio,Iodio,Fosforo
sono figure piane|3|Rombo,Trapezio,Triangolo,Pentagono,Cerchio|Cubo,Sfera,Piramide,Cono
sono numeri primi|3|2,3,5,7,11,13,17,19,23|9,15,21,27
sono quadrati perfetti|3|4,9,16,25,36,49,64,81|20,35,50,72
sono linguaggi di programmazione|3|Python,Java,Pascal,Cobol,JavaScript,Fortran|Esperanto,Bluetooth,Android,Excel
hanno vinto il Nobel|3|Enrico Fermi,Marie Curie,Albert Einstein,Rita Levi-Montalcini,Guglielmo Marconi,Carlo Rubbia|Galileo Galilei,Alessandro Volta,Nikola Tesla,Thomas Edison
sono dei egizi|4|Anubi,Horus,Osiride,Iside,Ra,Thot|Odino,Ganesha,Efesto,Quetzalcoatl
sono dei nordici|4|Odino,Thor,Loki,Freya,Balder|Anubi,Ares,Shiva,Osiride
sono isole Eolie|1|Lipari,Salina,Vulcano,Stromboli,Filicudi,Panarea,Alicudi|Ponza,Ustica,Capri,Favignana
sono affluenti del Po|1|Ticino,Adda,Oglio,Mincio,Tanaro,Trebbia|Arno,Piave,Aniene,Brenta
sono regioni italiane|1|Molise,Umbria,Marche,Basilicata,Abruzzo|Salento,Gargano,Cilento,Maremma
sono città della Francia|1|Lione,Nizza,Tolosa,Bordeaux,Nantes,Lille|Ginevra,Liegi,Losanna,Lussemburgo
sono città della Germania|1|Amburgo,Colonia,Dresda,Stoccarda,Lipsia,Brema|Salisburgo,Zurigo,Graz,Basilea
sono mari|1|Mar Baltico,Mar Rosso,Mar Ionio,Mar dei Caraibi,Mar Nero|Lago Vittoria,Oceano Indiano,Lago Michigan,Golfo di Napoli
sono navigatori|0|Vasco da Gama,Magellano,James Cook,Giovanni Caboto,Cristoforo Colombo|Marco Polo,Gengis Khan,David Livingstone,Roald Dahl
sono filosofi greci|0|Socrate,Platone,Aristotele,Epicuro,Eraclito|Omero,Fidia,Seneca,Pericle
sono stati papi|0|Giulio II,Leone X,Pio IX,Giovanni XXIII,Gregorio XIII|Luigi XIV,Enrico VIII,Carlo V,Federico II
furono presidenti degli Stati Uniti|0|Abraham Lincoln,George Washington,John F. Kennedy,Ronald Reagan,Franklin D. Roosevelt|Benjamin Franklin,Winston Churchill,Martin Luther King,Al Gore
furono presidenti della Repubblica italiana|0|Luigi Einaudi,Sandro Pertini,Francesco Cossiga,Carlo Azeglio Ciampi,Giorgio Napolitano|Aldo Moro,Alcide De Gasperi,Palmiro Togliatti,Bettino Craxi
sono sport con la racchetta|5|Tennis,Badminton,Ping pong,Squash,Padel|Pallamano,Hockey,Cricket,Curling
sono pezzi degli scacchi|5|Torre,Alfiere,Cavallo,Regina,Re,Pedone|Fante,Dama,Jolly,Scudiero
sono carte dei tarocchi|5|La Torre,Il Matto,La Luna,Il Carro,L'Appeso|Il Fante Nero,La Regina Rossa,Lo Scudo,Il Drago`.split('\n').map(l=>{const[f,a,v,n]=l.split('|');return{f,a:+a,v:v.split(','),n:n.split(',').filter(x=>!/ no$/.test(x))}});

// titolo | area | unità | voce=valore
P.ordini=`Dal più vicino al più lontano dal Sole|2||Mercurio=1,Venere=2,Terra=3,Marte=4,Giove=5,Saturno=6,Urano=7,Nettuno=8
Dal pianeta più piccolo al più grande|2| km di diametro|Mercurio=4880,Marte=6780,Venere=12100,Terra=12740,Nettuno=49200,Urano=50700,Saturno=116500,Giove=139800
Dalla montagna più bassa alla più alta|1| m|Vesuvio=1281,Etna=3400,Cervino=4478,Monte Bianco=4806,Kilimangiaro=5895,Denali=6190,Aconcagua=6961,Everest=8849
Dal fiume più corto al più lungo|1| km|Arno=241,Tevere=405,Adige=410,Po=652,Senna=775,Reno=1230,Danubio=2850,Volga=3530,Nilo=6650
Dal Paese più piccolo al più grande|1| km²|Vaticano=0.44,San Marino=61,Malta=316,Svizzera=41300,Italia=302000,Francia=550000,India=3290000,Brasile=8510000,Russia=17100000
Dall'isola più piccola alla più grande|1| km²|Capri=10,Elba=224,Corsica=8700,Sardegna=24000,Sicilia=25500,Cuba=105000,Madagascar=587000,Groenlandia=2170000
Dalla città più a nord alla più a sud|1|° di latitudine|Bolzano=-46.5,Milano=-45.46,Bologna=-44.5,Firenze=-43.77,Roma=-41.9,Napoli=-40.85,Catanzaro=-38.9,Palermo=-38.1
Dalla costruzione più bassa alla più alta|1| m|Torre di Pisa=57,Duomo di Milano=108,San Pietro=136,Grande Piramide=139,Mole Antonelliana=167,Tour Eiffel=330,Empire State Building=443,Burj Khalifa=828
Dall'animale più lento al più veloce|2| km/h|Lumaca=0.05,Tartaruga gigante=0.4,Uomo in corsa=40,Elefante=41,Gatto=48,Cavallo da corsa=70,Ghepardo=105,Falco pellegrino=320
Dall'animale più leggero al più pesante|2| kg|Topo=0.02,Gatto=4,Lupo=40,Leone=190,Cavallo=500,Giraffa=1100,Ippopotamo=1800,Elefante africano=6000,Balenottera azzurra=140000
Da chi vive meno a chi vive di più|2| anni|Moscerino della frutta=0.15,Topo=2,Cane=12,Cavallo=28,Elefante=65,Tartaruga gigante=150,Squalo della Groenlandia=270
Dalla gravidanza più breve alla più lunga|2| giorni|Topo=20,Coniglio=31,Gatto=64,Leone=110,Donna=270,Cavallo=340,Giraffa=450,Elefante=650
Dal più freddo al più caldo|3| °C|Azoto liquido=-196,Ghiaccio che fonde=0,Corpo umano=37,Acqua che bolle=100,Piombo che fonde=327,Oro che fonde=1064,Ferro che fonde=1538,Superficie del Sole=5500
Dal numero più piccolo al più grande|3||Una dozzina=12,Una ventina=20,I minuti di un'ora=60,Un centinaio=100,Le ossa di un adulto=206,I giorni di un anno=365,I metri di un chilometro=1000,I secondi di un'ora=3600
Dall'invenzione più antica alla più recente|3||Ruota=-3500,Carta=100,Occhiali=1286,Telescopio=1608,Macchina a vapore di Watt=1769,Pila di Volta=1800,Telefono di Bell=1876,Aereo dei Wright=1903,World Wide Web=1989
Dal mezzo più lento al più veloce|3| km/h|A piedi=5,Bicicletta=18,Autobus in città=30,Treno ad alta velocità=300,Aereo di linea=900,Concorde=2150,Stazione spaziale=27600
Da chi è nato prima a chi è nato dopo|4||Omero=-750,Virgilio=-70,Giotto=1267,Leonardo da Vinci=1452,Caravaggio=1571,Mozart=1756,Van Gogh=1853,Pablo Picasso=1881
Dallo scrittore più antico al più recente|4||Dante=1265,Boccaccio=1313,Ariosto=1474,Goldoni=1707,Leopardi=1798,Verga=1840,Pirandello=1867,Calvino=1923
Dal film più vecchio al più recente|4||Metropolis=1927,Ladri di biciclette=1948,La dolce vita=1960,Il padrino=1972,E.T.=1982,Titanic=1997,La grande bellezza=2013,Parasite=2019
Dallo stile più antico al più recente|4||Romanico=1000,Gotico=1150,Rinascimento=1420,Barocco=1600,Neoclassicismo=1760,Impressionismo=1874,Cubismo=1907,Pop art=1955
Dal compositore più antico al più recente|4||Monteverdi=1567,Vivaldi=1678,Mozart=1756,Beethoven=1770,Chopin=1810,Puccini=1858,Stravinskij=1882,Morricone=1928
Dallo strumento più piccolo al più grande|4| cm|Ottavino=32,Violino=59,Viola=68,Chitarra=100,Violoncello=122,Contrabbasso=185,Pianoforte a coda da concerto=274
Dal meno al più piccante|5| unità Scoville|Peperone dolce=0,Jalapeño=5000,Tabasco=40000,Peperoncino thai=75000,Habanero=250000,Carolina Reaper=1600000
Dalla gara più breve alla più lunga|5| m|Salto in lungo=8.95,110 ostacoli=110,Giro di pista=400,Miglio=1609,Diecimila=10000,Mezza maratona=21097,Maratona=42195
Dalla palla più piccola alla più grande|5| cm|Ping pong=4,Golf=4.3,Tennis=6.7,Baseball=7.4,Pallavolo=21,Calcio=22,Basket=24
Dalla squadra con meno giocatori a quella con più|5| in campo|Beach volley=2,Curling=4,Basket=5,Pallavolo=6,Pallanuoto=7,Baseball=9,Calcio=11,Rugby=15
Dal periodo più antico al più recente|0||Dinosauri=-66000000,Pitture di Lascaux=-17000,Stonehenge=-2500,Fondazione di Roma=-753,Caduta di Roma=476,Scoperta dell'America=1492,Rivoluzione francese=1789,Sbarco sulla Luna=1969
Da chi regnò prima a chi regnò dopo|0||Cheope=-2580,Tutankhamon=-1330,Alessandro Magno=-336,Augusto=-27,Carlo Magno=800,Federico II=1220,Luigi XIV=1643,Napoleone=1804
Dalla guerra più antica alla più recente|0||Guerre persiane=-490,Guerre puniche=-264,Prima crociata=1096,Guerra dei Cent'anni=1337,Guerra dei Trent'anni=1618,Guerra civile americana=1861,Prima guerra mondiale=1914,Guerra del Vietnam=1955
Dalla moneta o banconota euro che vale meno a quella che vale di più|5| euro|2 centesimi=0.02,20 centesimi=0.2,Un euro=1,Due euro=2,Banconota grigia=5,Banconota rossa=10,Banconota blu=20,Banconota arancione=50,Banconota verde=100`.split('\n').map(l=>{const[t,a,u,v]=l.split('|');return{t,a:+a,u,v:v.split(',').map(x=>{const i=x.lastIndexOf('=');return[x.slice(0,i),+x.slice(i+1)]})}});

// risposta | area | famiglia | quattro indizi, dal più difficile al più facile
P.indizi=`Cleopatra|0|donna|Parlavo molte lingue, tra cui l'egiziano|Discendevo da un generale greco|Ho amato due romani potenti|La leggenda dice che mi uccise un serpente
Napoleone|0|uomo|Da ragazzo parlavo meglio il corso del francese|Portai degli studiosi in Egitto|Fui esiliato due volte su un'isola|Persi a Waterloo
Giulio Cesare|0|uomo|Da giovane fui rapito dai pirati|Riformai il calendario|Conquistai la Gallia|Morii alle idi di marzo
Giovanna d'Arco|0|donna|Ero figlia di contadini|Sentivo delle voci|Indossavo l'armatura|Fui bruciata a Rouen
Cristoforo Colombo|0|uomo|Feci quattro viaggi, non uno|Ero convinto di essere arrivato in Asia|Mi finanziò Isabella di Castiglia|Partii con tre navi nel 1492
Giuseppe Garibaldi|0|uomo|Lavorai anche in una fabbrica di candele a New York|Combattei in Sud America|Vivevo a Caprera|Guidai i Mille
Galileo Galilei|3|uomo|Mio padre era un musicista|Scoprii che la Luna ha le montagne|Fui processato dalla Chiesa|Puntai il cannocchiale su Giove
Albert Einstein|3|uomo|Lavorai in un ufficio brevetti|Mi offrirono la presidenza di Israele|Amavo il violino e odiavo i calzini|La mia formula è E = mc²
Marie Curie|3|donna|Chiamai un elemento come il mio Paese|Durante la guerra guidavo auto con i raggi X|Fui la prima donna a insegnare alla Sorbona|Vinsi due premi Nobel
Leonardo da Vinci|4|uomo|Scrivevo da destra a sinistra|Progettai ponti, carri e macchine per volare|Morii in Francia|Dipinsi la Gioconda
Frida Kahlo|4|donna|La mia casa è blu|Ebbi un terribile incidente da ragazza|Sposai due volte Diego Rivera|Sono famosa per gli autoritratti
Vincent van Gogh|4|uomo|Volevo fare il pastore protestante|Mio fratello Theo mi manteneva|In vita vendetti pochissimo|Dipinsi i girasoli
Wolfgang Amadeus Mozart|4|uomo|A quattordici anni trascrissi a memoria un brano segreto del Vaticano|Giravo l'Europa in carrozza da bambino|Morii a 35 anni|Composi Il flauto magico
Dante Alighieri|4|uomo|Fui priore della mia città|Morii a Ravenna|Amai Beatrice|Scrissi la Divina Commedia
Agatha Christie|4|donna|Scomparvi per undici giorni nel 1926|Conoscevo bene i veleni|Una mia commedia è in scena a Londra da decenni|Inventai Poirot
Charlie Chaplin|4|uomo|Nacqui a Londra in una famiglia poverissima|Composi anche musiche per i miei film|Presi in giro Hitler|Avevo bombetta, baffetti e bastone
Pelé|5|uomo|Da bambino giocavo con un calzino pieno di stracci|Chiusi la carriera a New York|Vinsi tre Mondiali|Ero il numero 10 del Brasile
Muhammad Ali|5|uomo|Cominciai perché mi rubarono la bicicletta|Cambiai nome|Rifiutai di andare in Vietnam|Volavo come una farfalla sul ring
Venezia|1|luogo|La mia forma ricorda un pesce|Da qui viene la parola «ghetto»|Ho più di 400 ponti|Le mie strade sono d'acqua
Istanbul|1|luogo|Ho cambiato nome più volte|Sotto di me c'è una cisterna con teste di Medusa|Ho un Gran Bazar|Sto tra due continenti
Parigi|1|luogo|Sotto le mie strade ci sono sei milioni di scheletri|Mi chiamavo Lutezia|Sono detta la Ville Lumière|Ho una torre di ferro
New York|1|luogo|All'inizio appartenevo agli olandesi|Ho un parco più grande di Monaco|Sono divisa in cinque distretti|Ho la Statua della Libertà
Islanda|1|luogo|Ho uno dei parlamenti più antichi del mondo|I miei elenchi sono ordinati per nome, non per cognome|D'inverno ho l'aurora boreale|Il mio nome parla di ghiaccio ma sono piena di vulcani
Egitto|1|luogo|La mia bandiera ha un'aquila dorata|Quasi tutti i miei abitanti vivono su una piccola striscia di terra|Ho un canale famoso|Ho le piramidi
Giappone|1|luogo|Ho più di quattordicimila isole|Non ho un esercito tradizionale nella Costituzione|I miei treni sono puntualissimi|Da me fioriscono i ciliegi e si mangia il sushi
Everest|1|luogo|Continuo a crescere di qualche millimetro l'anno|I tibetani mi chiamano Madre dell'Universo|Porto il nome di un geografo inglese|Sono la cima più alta del mondo
Polpo|2|animale|Vivo poco, spesso meno di due anni|Ho tre cuori|So aprire i barattoli|Ho otto braccia
Elefante|2|animale|Ho paura delle api|Riconosco i miei morti|Uso il naso come una mano|Sono l'animale terrestre più grande
Ape|2|animale|In tutta la vita produco meno di un cucchiaino del mio tesoro|Ho cinque occhi|Comunico danzando|Faccio il miele
Pipistrello|2|animale|In Australia posso avere un metro e mezzo di apertura alare|Posso mangiare centinaia di zanzare in una notte|Vedo con le orecchie|Dormo a testa in giù
Camaleonte|2|animale|Muovo gli occhi uno alla volta|La mia lingua è più lunga del mio corpo|Metà della mia specie vive in Madagascar|Cambio colore
Pinguino|2|animale|Regalo sassolini per corteggiare|Ho una ghiandola che elimina il sale|Volo, ma solo sott'acqua|Sembro in smoking
Lupo|2|animale|Sono stato reintrodotto a Yellowstone|Vivo in famiglia|Ululo per ritrovare i miei|Ho allattato Romolo e Remo
Girasole|2|pianta|Da adulto guardo sempre a est|Seguo la serie di Fibonacci|Da me si ricava un olio|Van Gogh mi ha messo in un vaso
Ulivo|2|pianta|Posso vivere più di mille anni|Atena mi regalò a una città|Un mio ramo significa pace|Dal mio frutto si fa l'olio
Cacao|2|pianta|I miei fiori spuntano dal tronco|Il mio nome scientifico vuol dire «cibo degli dei»|Sono velenoso per i cani|Con me si fa il cioccolato
Luna|2|cielo|Mi allontano di quasi 4 centimetri l'anno|Mostro sempre la stessa faccia|Muovo i mari|Ci hanno camminato dodici uomini
Saturno|2|cielo|Al mio polo nord c'è un esagono|Galleggerei in una vasca enorme|La mia luna più famosa è Titano|Ho gli anelli
Sole|2|cielo|Perdo quattro milioni di tonnellate al secondo|Sono una nana gialla|La mia luce arriva in otto minuti|Tutti i pianeti mi girano intorno
Ossigeno|3|elemento|Allo stato liquido sono azzurrino|Nel Carbonifero ero molto più abbondante|Faccio arrugginire il ferro|Mi respirate
Oro|3|elemento|Tutto quello estratto starebbe in un cubo di poco più di venti metri|Non mi ossido|Il mio simbolo è Au|Sono sul primo gradino del podio
Mercurio|3|elemento|Gli alchimisti mi adoravano|Ci galleggia sopra perfino il piombo|Stavo nei vecchi termometri|Sono un metallo liquido
Bussola|3|oggetto|Prima di navigare servivo a scegliere dove costruire|Non punto esattamente a nord|Mi manda in confusione una calamita|Ho un ago
Orologio|3|oggetto|I monaci mi volevano per pregare in orario|Quello di Praga ha gli apostoli|Posso essere a sabbia, ad acqua o a cucù|Ho le lancette
Occhiali|3|oggetto|Nacqui in Italia nel Duecento|Un vescovo dipinto a Treviso mi indossa|Benjamin Franklin mi volle bifocali|Sto sul naso
Pizza|5|cibo|Sono patrimonio dell'umanità, o meglio lo è chi mi prepara|Cuocio in un minuto e mezzo|Porto il nome di una regina|Vengo da Napoli
Caffè|5|cibo|Qualcuno chiese al papa di vietarmi|Cresco meglio all'ombra e in montagna|La mia leggenda parla di capre|Si beve in tazzina
Cioccolato|5|cibo|Sono stato una moneta|Arrivai in Europa come medicina|A Modica mi lavorano a freddo|Si mangia a Pasqua in forma di uovo
Scacchi|5|gioco|Ho più partite possibili che atomi nell'universo|Nacqui in India|Un computer batté un mio campione nel 1997|Il mio re non deve cadere
Calcio|5|gioco|Le mie prime regole furono scritte in una taverna|Durante la tregua di Natale del 1914 mi giocarono tra le trincee|Duro novanta minuti|Ho undici giocatori per squadra
Tennis|5|gioco|All'inizio mi giocavano con il palmo della mano|Un re di Francia fece costruire i miei campi al chiuso|Conto 15, 30, 40|Il mio torneo più famoso è sull'erba
Minotauro|4|mito|Il mio vero nome è Asterio|Mia madre si innamorò di un toro|Dedalo costruì la mia casa|Vivo in un labirinto
Medusa|4|mito|Prima ero bellissima|Dal mio collo nacque un cavallo alato|Caravaggio mi dipinse su uno scudo|Chi mi guarda diventa di pietra
Sfinge|4|mito|In Grecia sono femmina, altrove spesso maschio|Stavo alle porte di Tebe|Ho il corpo di leone|Faccio indovinelli
Ulisse|4|mito|Mi finsi pazzo per non partire|Il mio cane mi aspettò vent'anni|Mi feci legare a un albero maestro|Ideai il cavallo di Troia`.split('\n').map(l=>{const[r,a,f,...i]=l.split('|');return{r,a:+a,f,i}});
