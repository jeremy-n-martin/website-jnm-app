// Qui possède quel média. Chaque propriétaire : n nom, c nom court du cercle, k sorte (m milliardaire, e public, a autre), d d'où vient l'argent,
// m médias [nom, t télé / r radio / p presse / w web, précision], p nature du contrôle, le date de l'information, s source.
// Base : Le Monde diplomatique et Acrimed, décembre 2024, licence ODC-By 1.0, mise à jour le 1er janvier 2027. « Milliardaire » : présent dans Forbes ou Challenges en 2026.
window.MEDIAS = {
  France: {
    mot: "État au 1er janvier 2027. La carte montre les grands titres : des journaux locaux et des centaines de médias indépendants n'y sont pas.",
    qui: [
      { n: 'Vincent Bolloré', c: 'Bolloré', k: 'm', d: 'transport, logistique, communication', m: [['CNews', 't'], ['Canal+', 't'], ['CStar', 't'], ['Europe 1', 'r'], ['Europe 2', 'r'], ['RFM', 'r'], ['Le Journal du dimanche', 'p'], ['Capital', 'p'], ['Voici', 'p'], ['Femme Actuelle', 'p'], ['Geo', 'p'], ['Télé-Loisirs', 'p'], ['Ici Paris', 'p'], ['France Dimanche', 'p'], ['Front Populaire', 'p']],
        p: 'Premier actionnaire de Canal+ et de Louis Hachette Group, avec environ 30 % de chacun. Les trois radios sont gérées par une société que contrôle Arnaud Lagardère.', le: 'décembre 2026', s: 'https://www.lalibre.be/dernieres-depeches/2026/12/03/lempire-mediatique-et-culturel-de-vincent-bollore-EZF2UQI64VEGRIBYU7DU3NG6E4/' },
      { n: 'Bernard Arnault', c: 'Arnault', k: 'm', d: 'luxe (LVMH)', m: [['Les Échos', 'p'], ['Le Parisien', 'p'], ["Aujourd'hui en France", 'p'], ['Investir', 'p'], ["L'Opinion", 'p'], ["L'Agefi", 'p'], ['Paris Match', 'p'], ['Challenges', 'p'], ['Radio Classique', 'r']],
        p: "Par LVMH. L'Opinion et L'Agefi sont à 100 % depuis juillet 2025, Challenges depuis fin 2025. Sciences et Avenir et La Recherche ont été revendus en décembre 2026.", le: 'décembre 2026', s: 'https://www.cbnews.fr/medias/unify-group-finalise-rachat-sciences-avenir-recherche' },
      { n: 'Rodolphe Saadé', c: 'Saadé', k: 'm', d: 'transport maritime (CMA CGM)', m: [['BFM TV', 't'], ['BFM Business', 't'], ['RMC Story', 't'], ['RMC Découverte', 't'], ['RMC Life', 't', 'ex-Chérie 25'], ['RMC Sport', 't'], ['RMC', 'r'], ['La Tribune', 'p'], ['La Tribune Dimanche', 'p'], ['La Provence', 'p'], ['Corse-Matin', 'p'], ['Brut', 'w']],
        p: 'Par CMA Média. Il a aussi environ 10 % de M6.', le: 'octobre 2026', s: 'https://fr.wikipedia.org/wiki/CMA_M%C3%A9dia' },
      { n: 'Famille Bouygues', c: 'Bouygues', k: 'm', d: 'bâtiment, télécoms', m: [['TF1', 't'], ['LCI', 't'], ['TMC', 't'], ['TFX', 't'], ['TF1 Séries Films', 't']],
        p: 'Bouygues a près de 47 % de TF1. Le groupe négocie le rachat de M6 et de RTL depuis le 9 décembre 2026. Rien n\'est encore vendu : la fin est visée pour 2028.', le: 'décembre 2026', s: 'https://fr.themedialeader.com/tf1-va-racheter-m6-pour-19-milliard-deuros/' },
      { n: 'Daniel Křetínský', c: 'Křetínský', k: 'm', d: 'énergie, distribution', m: [['Elle', 'p'], ['Marianne', 'p'], ['Franc-Tireur', 'p'], ['T18', 't'], ['Loopsider', 'w', 'en partie']],
        p: "Par CMI France. Il prête aussi de l'argent à Libération, sans en être actionnaire. Télé 7 Jours a été vendu au groupe allemand Bauer en janvier 2026.", le: 'octobre 2026', s: 'https://fr.themedialeader.com/cmi-france-cede-art-decoration-a-sword-media-group/' },
      { n: 'Xavier Niel', c: 'Niel', k: 'm', d: 'télécoms (Free)', m: [['Nice-Matin', 'p'], ['Var-Matin', 'p'], ['Monaco-Matin', 'p'], ['France-Antilles', 'p'], ['France-Guyane', 'p'], ['Paris-Turf', 'p']],
        p: 'Par NJJ. Le Monde ne lui appartient plus : il a cédé ses parts à un fonds. Il doit reprendre 60 Millions de consommateurs, transfert pas encore effectif.', le: 'décembre 2026 (Antilles, Guyane et Paris-Turf : base de 2024)', s: 'https://www.mediaterranee.com/3142026-60-millions-de-consommateurs-chez-xavier-niel-ce-qui-attend-les-abonnes-et-les-tests.html' },
      { n: 'Famille Dassault', c: 'Dassault', k: 'm', d: 'aviation, armement', m: [['Le Figaro', 'p'], ['Le Figaro Magazine', 'p'], ['Le Particulier', 'p'], ['Gala', 'p']], p: 'À 100 %.', le: '2026', s: 'https://lucideinfo.fr/proprietaires' },
      { n: 'François Pinault', c: 'Pinault', k: 'm', d: 'luxe (Kering)', m: [['Le Point', 'p'], ['Point de vue', 'p'], ['Le 1 Hebdo', 'p', '40 %']], p: 'Par Artémis.', le: 'Le Point : 2026 ; les autres : base de 2024', s: 'https://www.cbnews.fr/medias/directeur-du-point-etienne-gernelle-tourmente' },
      { n: 'Christian Latouche', c: 'Latouche', k: 'm', d: 'services aux entreprises (Fiducial)', m: [['Sud Radio', 'r'], ['Lyon Capitale', 'p']], le: '2026', s: 'https://www.lalettre.pro/Sud-Radio-audiences-offres-publicitaires-radio-audio-et-video-tarifs-et-contacts-2026_a41803.html' },
      { n: 'Patrick Drahi', c: 'Drahi', k: 'm', d: 'télécoms (Altice, SFR)', m: [['i24 News', 't']], p: 'Il a vendu BFM TV et RMC à Rodolphe Saadé en 2024, puis RMC Sport en 2026.', le: 'base de 2024', s: 'https://github.com/mdiplo/Medias_francais' },
      { n: 'Ariane de Rothschild', c: 'Roth- schild', k: 'm', d: 'banque', m: [['Slate.fr', 'w']], p: 'Actionnaire principale ; sa part exacte varie selon les sources.', le: '2026', s: 'https://lettreaudiovisuel.com/le-site-slate-est-a-vendre/' },
      { n: 'État français', c: 'État', k: 'e', d: 'argent public', m: [['France 2', 't'], ['France 3', 't'], ['France 4', 't'], ['France 5', 't'], ['France Info', 't'], ['La Première', 't'], ['France 24', 't'], ['TV5 Monde', 't', 'en partie'], ['Arte', 't', 'avec l\'Allemagne'], ['LCP', 't'], ['Public Sénat', 't'], ['France Inter', 'r'], ['France Culture', 'r'], ['France Musique', 'r'], ['FIP', 'r'], ['Mouv\'', 'r'], ['ici', 'r', 'ex-France Bleu'], ['RFI', 'r'], ['Monte Carlo Doualiya', 'r']],
        p: 'France Télévisions, Radio France et France Médias Monde sont trois entreprises séparées. LCP et Public Sénat dépendent du Parlement.', le: '2025 et base de 2024', s: 'https://www.cbnews.fr/medias/france-bleu-deviendra-6-janvier-2025' },
      { n: 'Bertelsmann', c: 'Bertels- mann', k: 'a', d: 'groupe allemand, fondations et famille Mohn', m: [['M6', 't'], ['W9', 't'], ['6ter', 't'], ['Gulli', 't'], ['RTL', 'r'], ['RTL2', 'r'], ['Fun Radio', 'r']], p: 'RTL Group, sa filiale, a environ 49,5 % de M6, en cours de vente à TF1. Des fondations ont 81 % de Bertelsmann et la famille Mohn 19 % ; elle y a une influence déterminante.', le: 'décembre 2026', s: 'https://fr.themedialeader.com/tf1-va-racheter-m6-pour-19-milliard-deuros/' },
      { n: "Fonds pour l'indépendance de la presse", c: 'Fonds Le Monde', k: 'a', d: 'fonds de dotation créé par Xavier Niel', m: [['Le Monde', 'p'], ['Télérama', 'p'], ['Courrier international', 'p'], ['La Vie', 'p'], ['Le Nouvel Obs', 'p'], ['HuffPost', 'w', '85 %']], p: 'Le fonds a 72,5 % du Groupe Le Monde. Les salariés et les lecteurs en ont 25,4 %.', le: '2026', s: 'https://www.ccfi.asso.fr/lactionnariat-du-groupe-le-monde-en-2026/' },
      { n: 'Groupe Rossel', c: 'Rossel', k: 'a', d: 'groupe de presse belge, famille Hurbain', m: [['La Voix du Nord', 'p'], ['Courrier picard', 'p'], ["L'Union - L'Ardennais", 'p'], ["L'Est-éclair", 'p'], ['Nord Littoral', 'p'], ['Paris-Normandie', 'p'], ['Sud Ouest', 'p'], ['Charente Libre', 'p'], ['La République des Pyrénées', 'p'], ['20 Minutes', 'w']], p: '20 Minutes à 100 % et Sud Ouest à 80 % depuis décembre 2026.', le: 'décembre 2026', s: 'https://business-times.fr/rossel-sud-ouest-rachat-finalise-20-minutes/' },
      { n: 'Crédit Mutuel', c: 'Crédit Mutuel', k: 'a', d: 'banque mutualiste', m: [["L'Est républicain", 'p'], ['Le Républicain lorrain', 'p'], ["Dernières Nouvelles d'Alsace", 'p'], ["L'Alsace", 'p'], ['Vosges Matin', 'p'], ['Le Progrès', 'p'], ['Le Dauphiné libéré', 'p'], ['Le Bien public', 'p'], ['Numerama', 'w'], ['Frandroid', 'w'], ['Clubic', 'w']], p: 'Par le groupe EBRA.', le: '2026', s: 'https://siecledigital.fr/2026/01/22/clubic-change-de-proprietaire-et-rejoint-le-groupe-ebra/' },
      { n: 'Sipa - Ouest-France', c: 'Ouest- France', k: 'a', d: 'association à but non lucratif', m: [['Ouest-France', 'p'], ['Presse Océan', 'p'], ['Le Maine libre', 'p'], ["Le Courrier de l'Ouest", 'p'], ['La Presse de la Manche', 'p'], ['Novo19', 't']], p: 'Novo19 est née en septembre 2025.', le: '2025', s: 'https://www.ouest-france.fr/medias/novo19/novo19-se-lance-ce-soir-sur-la-tnt-voici-19-choses-a-savoir-sur-la-nouvelle-chaine-1e0d17fc-7ced-11f0-a01f-a0b34f4aa520' },
      { n: 'Groupe Centre France', c: 'Centre France', k: 'a', d: 'fondation et holding de presse', m: [['La Montagne', 'p'], ['Le Populaire du Centre', 'p'], ['Le Berry républicain', 'p'], ["L'Yonne républicaine", 'p'], ["L'Écho républicain", 'p'], ['La République du Centre', 'p']], le: 'base de 2024', s: 'https://github.com/mdiplo/Medias_francais' },
      { n: 'Famille Baylet', c: 'Baylet', k: 'a', d: 'presse (Groupe La Dépêche)', m: [['La Dépêche du Midi', 'p'], ['Midi libre', 'p'], ["L'Indépendant", 'p'], ['Centre Presse', 'p', 'Aveyron'], ['Le Petit Bleu', 'p']], le: 'base de 2024', s: 'https://github.com/mdiplo/Medias_francais' },
      { n: 'Famille Baudecroux', c: 'Baude- croux', k: 'a', d: 'radio (NRJ Group)', m: [['NRJ', 'r'], ['Nostalgie', 'r'], ['Chérie FM', 'r'], ['Rire & Chansons', 'r']], p: 'NRJ 12 a fermé en février 2025 et Chérie 25 a été vendue.', le: 'novembre 2025', s: 'https://www.zonebourse.com/actualite-bourse/nrj-group-dement-la-rumeur-de-la-vente-par-jean-paul-baudecroux-et-affirme-qu-aucun-projet-en-ce-sen-ce7d5fd8d981ff22' },
      { n: 'Matthieu Pigasse', c: 'Pigasse', k: 'a', d: 'banque d\'affaires', m: [['Radio Nova', 'r'], ['Les Inrockuptibles', 'p']], p: 'Par Combat Média. Il a aussi 15 % du HuffPost.', le: 'novembre 2026', s: 'https://www.cbnews.fr/medias/independance-nouveau-cadre-juridique-combat-media' },
      { n: 'Bayard', c: 'Bayard', k: 'a', d: 'congrégation des Augustins de l\'Assomption', m: [['La Croix', 'p'], ['Pèlerin', 'p'], ['Notre Temps', 'p']], le: '2026', s: 'https://fr.themedialeader.com/le-groupe-bayard-envisage-jusqua-59-suppressions-de-postes/' },
      { n: 'Famille Coudurier', c: 'Coudu- rier', k: 'a', d: 'presse (Advenn, ex-Groupe Télégramme)', m: [['Le Télégramme', 'p'], ['Tébéo', 't'], ['Tébésud', 't']], le: 'septembre 2026', s: 'https://www.bretagne-economique.com/actualites/le-groupe-telegramme-change-de-nom-pour-advenn/' },
      { n: 'Unify', c: 'Unify', k: 'a', d: 'magazines et sites (ex-Reworld Media)', m: [['Sciences et Avenir', 'p'], ['La Recherche', 'p']], p: 'Seuls les deux titres rachetés à LVMH en décembre 2026 sont comptés ici ; le groupe en a beaucoup d\'autres.', le: 'décembre 2026', s: 'https://www.cbnews.fr/medias/unify-group-finalise-rachat-sciences-avenir-recherche' },
      { n: 'La Combe, Caude et Stérin', c: 'La Combe', k: 'a', d: 'trois investisseurs', m: [['Valeurs actuelles', 'p']], p: 'Vente signée en décembre 2025. Pierre-Édouard Stérin, milliardaire selon Challenges, y est décrit comme minoritaire.', le: 'décembre 2025', s: 'https://fr.themedialeader.com/la-vente-de-valeurs-actuelles-finalisee/' },
      { n: 'Fonds de dotation de Libération', c: 'Fonds Libé', k: 'a', d: 'fonds créé par Altice, renfloué par des prêts de Daniel Křetínský', m: [['Libération', 'p']], le: 'décembre 2025', s: 'https://www.linforme.com/medias-culture/article/daniel-kretinsky-renfloue-encore-liberation_3757.html' },
      { n: 'Alain Weill', c: 'Weill', k: 'a', d: 'médias et télécoms', m: [["L'Express", 'p']], le: 'décembre 2026', s: 'https://www.influencia.net/articles/arthur-de-choulot-nomme-directeur-general-du-groupe-lexpress' },
      { n: 'Alexandre Yazdi', c: 'Yazdi', k: 'a', d: 'jeux mobiles (Voodoo)', m: [['Konbini', 'w'], ['Le Gorafi', 'w']], le: 'mai 2026', s: 'https://www.france24.com/fr/info-en-continu/20260512-le-patron-de-voodoo-jeux-mobiles-prend-le-contr%C3%B4le-de-konbini-et-du-gorafi' },
    ],
    fin: ['Base : ', ['« Médias français : qui possède quoi ? »', 'https://www.monde-diplomatique.fr/cartes/PPA'], ', Le Monde diplomatique et Acrimed, décembre 2024, ', ['licence ODC-By', 'https://opendatacommons.org/licenses/by/1.0/'], ', mise à jour avec la presse jusqu\'au 1er janvier 2027. « Milliardaire » veut dire présent dans les classements Forbes ou Challenges de 2026. Posséder un média ne dit pas à lui seul ce que publie sa rédaction.'],
  },
  Monde: {
    mot: 'État au 1er janvier 2027, pour les plus grands groupes et plateformes. Beaucoup de pays manquent.',
    qui: [
      { n: 'Famille Ellison', c: 'Ellison', k: 'm', d: 'logiciels (Oracle)', m: [['CNN', 't'], ['CBS', 't'], ['HBO', 't'], ['Paramount+', 'w'], ['TikTok États-Unis', 'w', 'Oracle a 15 %']], p: 'Skydance, le groupe de David Ellison, a racheté Warner Bros. Discovery le 6 octobre 2026. La famille a la majorité des voix.', le: 'octobre 2026', s: 'https://www.pbs.org/newshour/economy/after-tumultuous-fight-paramount-completes-takeover-of-warner-bros-to-become-hollywood-giant-skydance' },
      { n: 'Elon Musk', c: 'Musk', k: 'm', d: 'voitures, fusées (Tesla, SpaceX)', m: [['X', 'w', 'ex-Twitter'], ['Grok', 'w']], p: 'X et Grok appartiennent à SpaceX depuis février 2026. Il y a environ 84 % des voix.', le: 'juin 2026', s: 'https://www.cnbc.com/2026/02/02/elon-musk-spacex-xai-ipo.html' },
      { n: 'Mark Zuckerberg', c: 'Zucker- berg', k: 'm', d: 'réseaux sociaux (Meta)', m: [['Facebook', 'w'], ['Instagram', 'w'], ['WhatsApp', 'w'], ['Threads', 'w']], p: '60,6 % des voix de Meta.', le: 'octobre 2026', s: 'https://www.sec.gov/Archives/edgar/data/0001326801/000162828026068935/meta-20261102.htm' },
      { n: 'Larry Page et Sergey Brin', c: 'Page et Brin', k: 'm', d: 'internet (Google)', m: [['Google', 'w'], ['YouTube', 'w']], p: '52,7 % des voix à eux deux.', le: 'avril 2026', s: 'https://www.sec.gov/Archives/edgar/data/0001652044/000119312526252439/d150348d424b5.htm' },
      { n: 'Jeff Bezos', c: 'Bezos', k: 'm', d: 'commerce en ligne (Amazon)', m: [['The Washington Post', 'p'], ['Twitch', 'w', 'par Amazon, minoritaire']], p: "Le journal est à lui personnellement. Il n'a plus qu'environ 8 ou 9 % d'Amazon.", le: 'décembre 2026', s: 'https://uk.finance.yahoo.com/news/washington-post-ceo-touts-600-230637381.html' },
      { n: 'Famille Murdoch', c: 'Murdoch', k: 'm', d: 'médias', m: [['Fox News', 't'], ['Fox', 't'], ['Roku', 'w'], ['The Wall Street Journal', 'p'], ['New York Post', 'p'], ['The Times', 'p'], ['The Sun', 'p']], p: 'Premier bloc de voix, sans majorité absolue : 38,8 % chez Fox, environ 34,5 % chez News Corp. Lachlan Murdoch dirige.', le: 'novembre 2026', s: 'https://www.sec.gov/Archives/edgar/data/0001754301/000162828026053960/fox-20260630.htm' },
      { n: 'Michael Bloomberg', c: 'Bloom- berg', k: 'm', d: 'information financière', m: [['Bloomberg', 'p'], ['Bloomberg TV', 't']], le: 'octobre 2026', s: 'https://www.forbes.com/profile/michael-bloomberg/' },
      { n: 'Patrick Soon-Shiong', c: 'Soon- Shiong', k: 'm', d: 'médicaments', m: [['Los Angeles Times', 'p']], le: 'mars 2026', s: 'https://www.thewrap.com/media-platforms/journalism/la-times-break-even-2026-patrick-soon-shiong/' },
      { n: 'Laurene Powell Jobs', c: 'Powell Jobs', k: 'm', d: 'héritage de Steve Jobs (Apple)', m: [['The Atlantic', 'p']], p: 'Majoritaire depuis 2017 ; aucune vente trouvée depuis.', le: '2017', s: 'https://techcrunch.com/2017/07/28/laurene-powell-jobs-buys-the-atlantic' },
      { n: 'Marc et Lynne Benioff', c: 'Benioff', k: 'm', d: 'logiciels (Salesforce)', m: [['Time', 'p']], p: 'Acheté en 2018 ; aucune vente trouvée depuis.', le: '2018', s: 'https://www.forbes.com/sites/maddieberg/2018/09/16/salesforce-billionaire-marc-benioff-to-buy-time-magazine/' },
      { n: 'John Henry', c: 'Henry', k: 'm', d: 'finance, sport (Liverpool FC)', m: [['The Boston Globe', 'p']], le: 'janvier 2027', s: 'https://www.forbes.com/profile/john-henry/' },
      { n: 'Mathias Döpfner et Friede Springer', c: 'Springer', k: 'm', d: 'presse (Axel Springer)', m: [['Bild', 'p'], ['Die Welt', 'p'], ['Politico', 'w'], ['Business Insider', 'w'], ['The Telegraph', 'p']], p: '95 % du groupe à eux deux. The Telegraph a été acheté en juin 2026.', le: 'juin 2026', s: 'https://pressgazette.co.uk/news/axel-springer-promises-ai-powered-transformation-as-it-completes-telegraph-deal/' },
      { n: 'Famille Berlusconi', c: 'Berlus- coni', k: 'm', d: 'télévision (Mediaset)', m: [['Canale 5', 't', 'Italie'], ['Italia 1', 't', 'Italie'], ['ProSieben', 't', 'Allemagne']], p: 'Premier actionnaire du groupe MFE, qui a 75,6 % de ProSiebenSat.1.', le: 'octobre 2026', s: 'https://www.mfemediaforeurope.com/en/governance/share-capital-structure/' },
      { n: 'Mukesh Ambani', c: 'Ambani', k: 'm', d: 'pétrole, télécoms (Reliance)', m: [['Network18', 't', 'Inde'], ['JioStar', 't', 'Inde, avec Disney']], le: 'décembre 2026', s: 'https://www.indianbroadcastingworld.com/reliance-ind-acquires-50-94-in-net/' },
      { n: 'Gautam Adani', c: 'Adani', k: 'm', d: 'ports, énergie', m: [['NDTV', 't', 'Inde']], p: 'Environ 69 %.', le: 'septembre 2026', s: 'https://www.valueresearchonline.com/stocks/43513/new-delhi-television-ltd/shareholding/' },
      { n: 'Famille Marinho', c: 'Marinho', k: 'm', d: 'médias', m: [['TV Globo', 't', 'Brésil'], ['O Globo', 'p', 'Brésil']], le: 'octobre 2026', s: 'https://forbes.com.br/forbes-money/2026/10/joao-roberto-marinho-fortuna/' },
      { n: 'Ricardo Salinas', c: 'Salinas', k: 'm', d: 'magasins, banque', m: [['TV Azteca', 't', 'Mexique']], p: 'La chaîne est en procédure d\'insolvabilité depuis juillet 2026.', le: 'septembre 2026', s: 'https://www.proceso.com.mx/economia/2026/9/17/tv-azteca-lleva-a-eu-su-concurso-mercantil-para-proteger-activos-y-contener-a-acreedores-380095.html' },
      { n: 'Kerry Stokes', c: 'Stokes', k: 'm', d: 'engins de chantier', m: [['Seven', 't', 'Australie'], ['The West Australian', 'p', 'Australie']], p: 'Premier actionnaire, avec environ 23 %.', le: 'août 2026', s: 'https://mumbrella.com.au/kerry-stokes-increases-his-stake-in-southern-cross-media-to-23-933460' },
      { n: 'Zhang Yiming', c: 'Zhang Yiming', k: 'm', d: 'internet (ByteDance)', m: [['TikTok', 'w', 'hors États-Unis'], ['Douyin', 'w', 'Chine']], p: 'Plus de la moitié des voix de ByteDance, selon des chiffres anciens (2021 à 2024).', le: '2024', s: 'https://en.wikipedia.org/wiki/Zhang_Yiming' },
      { n: 'Lord Rothermere', c: 'Rother- mere', k: 'a', d: 'presse (DMGT)', m: [['Daily Mail', 'p'], ['Metro', 'p'], ['The i Paper', 'p']], p: 'Fortune estimée autour du milliard, sans certitude pour 2026.', le: '2023', s: 'https://pressgazette.co.uk/publishers/nationals/who-owns-daily-mail/' },
      { n: 'Famille Sulzberger', c: 'Sulz- berger', k: 'a', d: 'presse', m: [['The New York Times', 'p']], p: 'Ses actions spéciales élisent 9 administrateurs sur 13.', le: 'mars 2026', s: 'https://www.sec.gov/Archives/edgar/data/71691/000007169126000016/nyt-20260313.htm' },
      { n: 'Famille Kyriakou', c: 'Kyriakou', k: 'a', d: 'télévision (Antenna, Grèce)', m: [['La Repubblica', 'p', 'Italie']], p: 'Achetée à la famille Agnelli en mars 2026.', le: 'mars 2026', s: 'https://www.ilpost.it/2026/03/23/gedi-cessione-antenna-la-stampa-gruppo-sae/' },
      { n: 'Alibaba', c: 'Alibaba', k: 'a', d: 'commerce en ligne, Chine', m: [['South China Morning Post', 'p', 'Hongkong']], le: 'décembre 2026', s: 'https://www.scmp.com/topics/alibaba' },
    ],
    fin: ['Données réunies le 1er janvier 2027 à partir des documents boursiers et de la presse, avec un lien sous chaque nom. « Milliardaire » veut dire présent dans les classements de Forbes ou de Bloomberg.'],
  },
};
// Affichage, commun à la page du fil et à l'appli du PC. « h » est la fabrique d'éléments de la page qui appelle.
(() => {
  const GENRES = { t: 'Télé', r: 'Radio', p: 'Presse', w: 'Web' }, NOMS = { m: 'Milliardaire', e: 'Public', a: 'Autre propriétaire' };
  let pays = 'France', genre = '';
  const svg = (n, at, ...c) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in at) e.setAttribute(k, at[k]); e.append(...c); return e; };
  // Les plus gros au centre, les autres tout autour, sans jamais se toucher.
  function placer(L, W) {
    const gros = Math.max(...L.map((x) => x.nb)), R = L.map((x) => Math.max(W * .064, W * .155 * Math.sqrt(x.nb / gros))), P = [];
    L.forEach((x, n) => {
      for (let d = 0; ; d += 2) for (let k = 0; k < 48; k++) {
        const a = k * Math.PI / 24 + n, px = W / 2 + d * Math.cos(a), py = d * 1.12 * Math.sin(a), r = R[n];
        if (px - r < 2 || px + r > W - 2 || P.some((q) => Math.hypot(q.x - px, q.y - py) < q.r + r + 4)) { if (d > 4000) return; continue; }
        P.push({ x: px, y: py, r, de: x }); return;
      }
    });
    const haut = Math.min(...P.map((q) => q.y - q.r)) - 4, bas = Math.max(...P.map((q) => q.y + q.r)) + 4;
    return { P, haut, H: bas - haut };
  }
  window.carteMedias = (h) => {
    const zone = h('div', { class: 'medias' });
    const bouton = (nom, actif, clic) => h('button', { 'aria-pressed': String(actif), onclick: clic }, nom);
    function dessiner() {
      const D = window.MEDIAS[pays], garde = (m) => !genre || m[1] === genre;
      const L = D.qui.map((x) => ({ ...x, vus: x.m.filter(garde) })).map((x) => ({ ...x, nb: x.vus.length })).filter((x) => x.nb).sort((a, b) => b.nb - a.nb);
      const total = L.reduce((s, x) => s + x.nb, 0), riches = L.filter((x) => x.k === 'm'), part = riches.reduce((s, x) => s + x.nb, 0);
      const W = Math.min(608, (zone.clientWidth || Math.min(640, innerWidth)) - 32), { P, haut, H } = placer(L, W);
      const fiches = new Map(L.map((x) => [x, h('article', { class: 'proprio k-' + x.k, tabindex: -1 }, h('h2', {}, x.n, h('small', {}, x.nb)), h('p', { class: 'note' }, h('b', {}, NOMS[x.k]), ' · ' + x.d),
        h('ul', {}, x.vus.map(([n, g, note]) => h('li', {}, n, note && h('small', {}, note)))), x.p && h('p', {}, x.p), h('p', { class: 'note' }, 'Vérifié : ' + x.le + ' · ', h('a', { class: 'souligne', href: x.s, target: '_blank', rel: 'noopener noreferrer' }, 'source')))]));
      const dessin = svg('svg', { viewBox: `0 ${haut} ${W} ${H}`, width: W, height: H, role: 'group', 'aria-label': 'Propriétaires de médias, un cercle par propriétaire' });
      for (const q of P) {
        const c = q.de.c || q.de.n, mots = c.length > 7 && c.includes(' ') ? [c.slice(0, c.indexOf(' ')), c.slice(c.indexOf(' ') + 1)] : [c], t = Math.max(8.5, Math.min(17, q.r * (mots.length > 1 ? .46 : .62), q.r * 3.1 / Math.max(...mots.map((m) => m.length + .6), 4)));
        const g = svg('g', { class: 'bulle k-' + q.de.k, role: 'button', tabindex: 0, 'aria-label': `${q.de.n}, ${q.nb || q.de.nb} médias` }, svg('circle', { cx: q.x, cy: q.y, r: q.r }),
          ...mots.map((m, i) => svg('text', { x: q.x, y: q.y + t * (i - mots.length / 2 + .55), 'font-size': t }, m)), svg('text', { class: 'nb', x: q.x, y: q.y + t * (mots.length / 2 + .75), 'font-size': Math.max(9, t * .86) }, q.de.nb));
        const voir = () => { const f = fiches.get(q.de); f.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); f.focus({ preventScroll: true }); };
        g.addEventListener('click', voir); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); voir(); } });
        dessin.append(g);
      }
      const presents = new Set(D.qui.flatMap((x) => x.m.map((m) => m[1])));
      zone.replaceChildren(h('div', { class: 'choix' }, h('div', { class: 'segments', role: 'group', 'aria-label': 'Région' }, Object.keys(window.MEDIAS).map((p) => bouton(p, p === pays, () => { pays = p; genre = ''; dessiner(); }))),
        h('div', { class: 'segments', role: 'group', 'aria-label': 'Sorte de média' }, [['', 'Tout'], ...Object.entries(GENRES).filter(([k]) => presents.has(k))].map(([k, n]) => bouton(n, k === genre, () => { genre = k; dessiner(); })))),
        h('p', { class: 'bilan' }, h('b', {}, `${riches.length} milliardaires ou familles milliardaires`), ` ont la main sur ${part} des ${total} médias de cette carte.`), h('p', { class: 'note' }, D.mot),
        dessin, h('p', { class: 'legende' }, h('span', { class: 'k-m' }, 'Milliardaire'), presentsK(L, 'e') && h('span', { class: 'k-e' }, 'Public'), presentsK(L, 'a') && h('span', { class: 'k-a' }, 'Autre'), h('small', {}, 'Touche un cercle pour voir ses médias.')),
        ...fiches.values(), h('p', { class: 'note fin' }, D.fin.map((x) => typeof x === 'string' ? x : h('a', { class: 'souligne', href: x[1], target: '_blank', rel: 'noopener noreferrer' }, x[0]))));
    }
    const presentsK = (L, k) => L.some((x) => x.k === k);
    requestAnimationFrame(dessiner);
    return [zone];
  };
})();
