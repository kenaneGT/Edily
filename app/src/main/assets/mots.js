// Grande bibliothèque de mots et anti-répétition
const PLUS={
"Animaux":"Lion,Tigre,Zèbre,Hippopotame,Rhinocéros,Singe,Perroquet,Hibou,Chauve-souris,Dauphin,Baleine,Pieuvre,Tortue,Lézard,Caméléon,Coq,Chèvre,Mouton,Vache,Cochon,Cheval,Âne,Lapin,Souris,Fourmi,Abeille,Papillon,Moustique,Araignée,Autruche,Paon,Hérisson,Panda,Koala,Loup,Renard",
"Métiers":"Maçon,Menuisier,Électricien,Couturière,Infirmier,Médecin,Professeur,Avocat,Juge,Policier,Soldat,Journaliste,Photographe,Chanteur,Danseur,Peintre,Jardinier,Vendeur,Serveur,Chauffeur de taxi,Architecte,Informaticien,Arbitre,Clown,Forgeron,Berger,Pharmacien,Hôtesse de l'air,Boucher,Éboueur",
"Objets":"Brosse à dents,Fer à repasser,Aspirateur,Ordinateur,Clé,Lampe torche,Seau,Trampoline,Fourchette,Marmite,Bougie,Horloge,Lunettes,Sac à dos,Stylo,Cahier,Peigne,Savon,Serviette,Oreiller,Moustiquaire,Tournevis,Pelle,Brouette,Cadenas,Appareil photo,Casque audio,Manette,Chargeur,Ballon",
"Films & Séries":"Black Panther,Toy Story,Kung Fu Panda,Madagascar,Aladdin,Cendrillon,Star Wars,Superman,Rocky,Matrix,Fast and Furious,James Bond,Le Seigneur des anneaux,La Casa de Papel,Game of Thrones,Squid Game,Stranger Things,Naruto,Dragon Ball,Tom et Jerry,Vaiana,Coco",
"Aliments":"Riz,Poulet,Poisson braisé,Mangue,Papaye,Goyave,Orange,Pomme,Fraise,Raisin,Tomate,Oignon,Carotte,Arachide,Manioc,Igname,Plantain,Maïs,Haricot,Sardine,Yaourt,Miel,Gâteau,Crêpe,Salade,Hamburger,Frites,Noix de coco,Gingembre,Pain",
"Sports":"Volley-ball,Handball,Athlétisme,Saut en hauteur,Marathon,Karaté,Lutte,Haltérophilie,Gymnastique,Plongeon,Équitation,Tir à l'arc,Ping-pong,Badminton,Baseball,Patinage,Parachutisme,Pétanque,Canoë",
"Villes & Pays":"Sénégal,Côte d'Ivoire,Nigeria,Gabon,Tchad,Congo,Kenya,Afrique du Sud,Tunisie,Algérie,Ghana,Mali,États-Unis,Espagne,Allemagne,Angleterre,Russie,Inde,Australie,Argentine,Abidjan,Lagos,Libreville,Kinshasa,New York,Rome,Dubaï,Tokyo",
"Célébrités":"Nelson Mandela,Barack Obama,Pelé,Zinédine Zidane,Neymar,Didier Drogba,Roger Milla,Francis Ngannou,Manu Dibango,Charlotte Dipanda,Fally Ipupa,Burna Boy,Davido,Shakira,Drake,Will Smith,Jackie Chan,Mr Bean,Bob Marley,Marie Curie",
"Plantes":"Fleur,Herbe,Lierre,Sapin,Chêne,Bananier,Papayer,Cacaoyer,Caféier,Palmier à huile,Aloé vera,Menthe,Basilic,Orchidée,Nénuphar,Canne à sucre,Coton,Hévéa,Ananas,Moringa"};
Object.entries(PLUS).forEach(([n,m])=>C[n][2]=[...new Set((C[n][2]+','+m).split(','))].join(','));
Object.assign(C,{
"Cameroun":["🇨🇲","#0a8a4a","Ndolé,Eru,Koki,Achu,Poulet DG,Bobolo,Miondo,Safou,Beignet haricot,Makossa,Bikutsi,Ben skin,Lions Indomptables,Mont Cameroun,Kribi,Limbé,Bafoussam,Garoua,Bamenda,Maroua,Chutes de la Lobé,Ngondo,Toghu,Sanza,Balafon,Marché Mokolo,Monument de la Réunification,Soya,Matango,Kwacoco"],
"Maison":["🏠","#c2571b","Lit,Canapé,Table,Chaise,Armoire,Réfrigérateur,Cuisinière,Douche,Robinet,Fenêtre,Porte,Escalier,Toit,Rideau,Tapis,Télévision,Ampoule,Prise électrique,Poubelle,Évier,Congélateur,Matelas,Balcon,Garage"],
"Transports":["🚗","#d93a3a","Voiture,Moto,Vélo,Bus,Camion,Train,Avion,Hélicoptère,Bateau,Pirogue,Sous-marin,Fusée,Montgolfière,Trottinette,Tracteur,Ambulance,Taxi,Métro,Charrette,Planche à voile"],
"Vêtements":["👕","#d12fa8","Chemise,Pantalon,Robe,Jupe,Short,Cravate,Chapeau,Casquette,Chaussettes,Baskets,Sandales,Bottes,Ceinture,Écharpe,Gants,Pyjama,Maillot de bain,Boubou,Pagne,Veste,Manteau,Talons hauts"],
"Actions":["🏃","#5563e8","Pêcher,Éternuer,Nager,Jongler,Skier,Ramer,Cuisiner,Dormir,Danser,Conduire,Grimper,Chanter,Repasser,Boxer,Se maquiller,Bâiller,Tousser,Pleurer,Balayer,Se brosser les dents,Prendre un selfie,Monter à cheval,Piler,Faire la lessive,Téléphoner,Applaudir,Ronfler,Se raser"]});

// Les cartes jamais vues (ou vues il y a longtemps) sortent en premier
R.vus=R.vus||{};
const lancerBase=lancer;
lancer=function(){lancerBase();pile.sort((a,b)=>(R.vus[a]||0)-(R.vus[b]||0))};
const suivantBase=suivant;
suivant=function(){suivantBase();if(mot){R.vus[mot]=Date.now();sauver()}};
