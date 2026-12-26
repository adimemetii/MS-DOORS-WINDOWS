'use strict';

(function () {
  const languages = ['sq', 'en', 'fr', 'de'];
  const languageLabels = { sq: 'SQ', en: 'EN', fr: 'FR', de: 'DE' };
  const languageNames = { sq: 'Shqip', en: 'English', fr: 'Français', de: 'Deutsch' };
  const text = {
    'Kalo te përmbajtja': { en: 'Skip to content', fr: 'Aller au contenu', de: 'Zum Inhalt' },
    'Kryefaqja': { en: 'Home', fr: 'Accueil', de: 'Startseite' },
    'Rreth nesh': { en: 'About us', fr: 'À propos', de: 'Über uns' },
    'Shërbimet': { en: 'Services', fr: 'Services', de: 'Leistungen' },
    'Koleksionet': { en: 'Collections', fr: 'Collections', de: 'Kollektionen' },
    'Projektet': { en: 'Projects', fr: 'Projets', de: 'Projekte' },
    'Kontakti': { en: 'Contact', fr: 'Contact', de: 'Kontakt' },
    'Katalogu': { en: 'Catalog', fr: 'Catalogue', de: 'Katalog' },
    'Zhvillimet': { en: 'Developments', fr: 'Développements', de: 'Entwicklung' },
    'Partnerët': { en: 'Partners', fr: 'Partenaires', de: 'Partner' },
    'Partnerët tanë': { en: 'Our partners', fr: 'Nos partenaires', de: 'Unsere Partner' },
    'Dritaret': { en: 'Windows', fr: 'Fenêtres', de: 'Fenster' },
    'Dyer': { en: 'Doors', fr: 'Portes', de: 'Türen' },
    'Sisteme rrëshqitëse': { en: 'Sliding systems', fr: 'Systèmes coulissants', de: 'Schiebesysteme' },
    'Sistemet': { en: 'Systems', fr: 'Systèmes', de: 'Systeme' },
    'Kërko ofertë': { en: 'Request a quote', fr: 'Demander un devis', de: 'Angebot anfordern' },
    'Kërko Ofertë': { en: 'Request a quote', fr: 'Demander un devis', de: 'Angebot anfordern' },
    'Hap menunë': { en: 'Open menu', fr: 'Ouvrir le menu', de: 'Menü öffnen' },
    'Mbyll menunë': { en: 'Close menu', fr: 'Fermer le menu', de: 'Menü schließen' },
    'Shiko sistemet': { en: 'See systems', fr: 'Voir les systèmes', de: 'Systeme ansehen' },
    'Flisni me ekipin': { en: 'Talk to the team', fr: 'Parler à l’équipe', de: 'Mit dem Team sprechen' },
    'Shiko koleksionet': { en: 'See collections', fr: 'Voir les collections', de: 'Kollektionen ansehen' },
    'Kërko konsultim': { en: 'Request a consultation', fr: 'Demander une consultation', de: 'Beratung anfordern' },
    'Shiko katalogun': { en: 'View catalog', fr: 'Voir le catalogue', de: 'Katalog ansehen' },
    'Hap katalogun': { en: 'Open catalog', fr: 'Ouvrir le catalogue', de: 'Katalog öffnen' },
    'Eksploro koleksionet': { en: 'Explore collections', fr: 'Explorer les collections', de: 'Kollektionen entdecken' },
    'Shfaq Më Shumë': { en: 'Show more', fr: 'Afficher plus', de: 'Mehr anzeigen' },
    'Mbyll projektet': { en: 'Hide projects', fr: 'Masquer les projets', de: 'Projekte ausblenden' },
    'Shfaq të gjitha projektet': { en: 'Show all projects', fr: 'Afficher tous les projets', de: 'Alle Projekte anzeigen' },
    'Më parë': { en: 'Previous', fr: 'Précédent', de: 'Zurück' },
    'Tjetri': { en: 'Next', fr: 'Suivant', de: 'Weiter' },
    'Zgjidhni': { en: 'Choose', fr: 'Choisissez', de: 'Auswählen' },
    'Dërgo kërkesën': { en: 'Send request', fr: 'Envoyer la demande', de: 'Anfrage senden' },
    'Merr rekomandimin': { en: 'Get recommendation', fr: 'Obtenir une recommandation', de: 'Empfehlung erhalten' },
    'Hyrje me': { en: 'Entrances with', fr: 'Des entrées avec', de: 'Eingänge mit' },
    'karakter.': { en: 'character.', fr: 'du caractère.', de: 'Charakter.' },
    'Detaje që': { en: 'Details you can', fr: 'Des détails qui se', de: 'Details, die man' },
    'ndihen.': { en: 'feel.', fr: 'ressentent.', de: 'spürt.' },
    'Një hyrje': { en: 'An entrance', fr: 'Une entrée', de: 'Ein Eingang' },
    'e jotja.': { en: 'that is yours.', fr: 'qui vous ressemble.', de: 'ganz nach Ihrem Stil.' },
    'Punë që': { en: 'Work that', fr: 'Un travail qui', de: 'Arbeit, die' },
    'qëndron.': { en: 'lasts.', fr: 'dure.', de: 'bleibt.' },
    'Rritje me': { en: 'Growth with', fr: 'Une croissance avec', de: 'Wachstum mit' },
    'masë.': { en: 'measure.', fr: 'mesure.', de: 'Maß.' },
    'Një zinxhir': { en: 'A selected', fr: 'Une chaîne', de: 'Eine ausgewählte' },
    'i zgjedhur.': { en: 'chain.', fr: 'sélectionnée.', de: 'Kette.' },
    'Ta nisim': { en: 'Let’s start the', fr: 'Commençons la', de: 'Beginnen wir das' },
    'bisedën.': { en: 'conversation.', fr: 'conversation.', de: 'Gespräch.' },
    '01 / Shërbimet': { en: '01 / Services', fr: '01 / Services', de: '01 / Leistungen' },
    '02 / Koleksionet': { en: '02 / Collections', fr: '02 / Collections', de: '02 / Kollektionen' },
    '03 / Projektet': { en: '03 / Projects', fr: '03 / Projets', de: '03 / Projekte' },
    '04 / Zhvillimet': { en: '04 / Developments', fr: '04 / Développements', de: '04 / Entwicklung' },
    '05 / Partnerët tanë': { en: '05 / Our partners', fr: '05 / Nos partenaires', de: '05 / Unsere Partner' },
    '06 / Kontakti': { en: '06 / Contact', fr: '06 / Contact', de: '06 / Kontakt' },
    'Dyer të Personalizuara': { en: 'Custom doors', fr: 'Portes sur mesure', de: 'Individuelle Türen' },
    'Sisteme Dritaresh': { en: 'Window systems', fr: 'Systèmes de fenêtres', de: 'Fenstersysteme' },
    'Instalim Profesional': { en: 'Professional installation', fr: 'Installation professionnelle', de: 'Professionelle Montage' },
    'Dizajne unike të krijuara sipas nevojave specifike dhe preferencave të stilit.': { en: 'Unique designs made for your needs and style preferences.', fr: 'Des designs uniques adaptés à vos besoins et à votre style.', de: 'Einzigartige Designs nach Ihren Anforderungen und Stilvorlieben.' },
    'Zgjidhje të avancuara për dritare me efikasitet të lartë energjetik.': { en: 'Advanced, high-energy-efficiency window solutions.', fr: 'Des solutions de fenêtres avancées et très performantes sur le plan énergétique.', de: 'Moderne Fensterlösungen mit hoher Energieeffizienz.' },
    'Instalim i përsosur nga teknikët tanë, me kujdes për çdo detaj të projektit.': { en: 'Precise installation by our technicians, with care for every project detail.', fr: 'Une installation précise par nos techniciens, avec soin pour chaque détail.', de: 'Präzise Montage durch unsere Techniker mit Liebe zum Detail.' },
    'Aurora': { en: 'Aurora', fr: 'Aurora', de: 'Aurora' },
    'Elegance': { en: 'Elegance', fr: 'Élégance', de: 'Elegance' },
    'Privata': { en: 'Privata', fr: 'Privata', de: 'Privata' },
    'Polaris': { en: 'Polaris', fr: 'Polaris', de: 'Polaris' },
    'Verticalis': { en: 'Verticalis', fr: 'Verticalis', de: 'Verticalis' },
    'Architectura': { en: 'Architectura', fr: 'Architectura', de: 'Architectura' },
    'Dritare': { en: 'Windows', fr: 'Fenêtres', de: 'Fenster' },
    'Dyer Hyrëse': { en: 'Entrance doors', fr: 'Portes d’entrée', de: 'Haustüren' },
    'Sisteme Rrëshqitëse': { en: 'Sliding systems', fr: 'Systèmes coulissants', de: 'Schiebesysteme' },
    'Grila Rulo të Jashtme': { en: 'External roller shutters', fr: 'Volets roulants extérieurs', de: 'Außenrollläden' },
    'Emri': { en: 'Name', fr: 'Nom', de: 'Name' },
    'Numri i telefonit': { en: 'Phone number', fr: 'Téléphone', de: 'Telefonnummer' },
    'Detajet': { en: 'Details', fr: 'Détails', de: 'Details' },
    'Detajet e projektit': { en: 'Project details', fr: 'Détails du projet', de: 'Projektdetails' },
    'Telefon': { en: 'Phone', fr: 'Téléphone', de: 'Telefon' },
    'Adresa': { en: 'Address', fr: 'Adresse', de: 'Adresse' },
    'Formular konsultimi': { en: 'Consultation form', fr: 'Formulaire de consultation', de: 'Beratungsformular' },
    'KATEGORITË': { en: 'CATEGORIES', fr: 'CATÉGORIES', de: 'KATEGORIEN' },
    'Këshilltari AI': { en: 'AI advisor', fr: 'Conseiller IA', de: 'KI-Berater' },
    'Gjeni sistemin': { en: 'Find the', fr: 'Trouvez le', de: 'Finden Sie das' },
    'e duhur.': { en: 'right system.', fr: 'bon système.', de: 'passende System.' },
    'Projekti': { en: 'Project', fr: 'Projet', de: 'Projekt' },
    'Prioriteti': { en: 'Priority', fr: 'Priorité', de: 'Priorität' },
    'Hapja': { en: 'Opening', fr: 'Ouverture', de: 'Öffnung' },
    'Niveli i buxhetit': { en: 'Budget level', fr: 'Budget', de: 'Budgetniveau' },
    'Nevoja juaj, me fjalët tuaja': { en: 'Your needs, in your words', fr: 'Votre besoin, avec vos mots', de: 'Ihr Bedarf, in Ihren Worten' },
    'Ndërtim i ri': { en: 'New build', fr: 'Construction neuve', de: 'Neubau' },
    'Rinovim': { en: 'Renovation', fr: 'Rénovation', de: 'Renovierung' },
    'Izolim termik': { en: 'Thermal insulation', fr: 'Isolation thermique', de: 'Wärmedämmung' },
    'Siguri': { en: 'Security', fr: 'Sécurité', de: 'Sicherheit' },
    'Dritë': { en: 'Light', fr: 'Lumière', de: 'Licht' },
    'Kursim hapësire': { en: 'Space saving', fr: 'Gain de place', de: 'Platzsparend' },
    'Kërkesa po dërgohet…': { en: 'Sending request…', fr: 'Envoi de la demande…', de: 'Anfrage wird gesendet…' },
    'Faleminderit! Kërkesa u dërgua. Ekipi ynë do t’ju kontaktojë së shpejti.': { en: 'Thank you! Your request was sent. Our team will contact you soon.', fr: 'Merci ! Votre demande a été envoyée. Notre équipe vous contactera bientôt.', de: 'Vielen Dank! Ihre Anfrage wurde gesendet. Unser Team meldet sich bald.' },
    'Nuk mundëm ta dërgojmë formularin. Ju lutemi na shkruani në WhatsApp ose telefononi +377 44 877 682.': { en: 'We could not send the form. Please message us on WhatsApp or call +377 44 877 682.', fr: 'Le formulaire n’a pas pu être envoyé. Écrivez-nous sur WhatsApp ou appelez le +377 44 877 682.', de: 'Das Formular konnte nicht gesendet werden. Schreiben Sie uns per WhatsApp oder rufen Sie +377 44 877 682 an.' },
    'Foto ilustruese': { en: 'Illustrative image', fr: 'Image illustrative', de: 'Beispielbild' },
    'Imazhi i katalogut nuk është shtuar ende.': { en: 'The catalog image has not been added yet.', fr: 'L’image du catalogue n’a pas encore été ajoutée.', de: 'Das Katalogbild wurde noch nicht hinzugefügt.' },
    'Veçoritë e përbashkëta': { en: 'Shared features', fr: 'Caractéristiques communes', de: 'Gemeinsame Merkmale' },
    'Produkti nuk u gjet. Kthehuni te katalogu.': { en: 'Product not found. Return to the catalog.', fr: 'Produit introuvable. Retournez au catalogue.', de: 'Produkt nicht gefunden. Zurück zum Katalog.' },
    'Kërko ofertë në WhatsApp': { en: 'Request a quote on WhatsApp', fr: 'Demander un devis sur WhatsApp', de: 'Angebot über WhatsApp anfordern' },
    'Hap formularin': { en: 'Open the form', fr: 'Ouvrir le formulaire', de: 'Formular öffnen' },
    'Shënim teknik': { en: 'Technical note', fr: 'Note technique', de: 'Technischer Hinweis' },
    'Ky përshkrim përfshin vetëm informacionin e disponueshëm në katalog.': { en: 'This description includes only the information currently available in the catalog.', fr: 'Cette description comprend uniquement les informations disponibles dans le catalogue.', de: 'Diese Beschreibung enthält nur die derzeit im Katalog verfügbaren Informationen.' },
    'Përputhet me prioritetin tuaj:': { en: 'Matches your priority:', fr: 'Correspond à votre priorité :', de: 'Passt zu Ihrer Priorität:' },
    'Një pikënisje e arsyeshme nga katalogu.': { en: 'A sensible starting point from the catalog.', fr: 'Un bon point de départ dans le catalogue.', de: 'Ein sinnvoller Ausgangspunkt aus dem Katalog.' },
    'Sisteme dritaresh': { en: 'Window systems', fr: 'Systèmes de fenêtres', de: 'Fenstersysteme' },
    'Sisteme dyersh hyrëse': { en: 'Entrance door systems', fr: 'Systèmes de portes d’entrée', de: 'Haustürsysteme' },
    'Sisteme rrëshqitëse': { en: 'Sliding systems', fr: 'Systèmes coulissants', de: 'Schiebesysteme' },
    'Grila rulo të jashtme': { en: 'External roller shutters', fr: 'Volets roulants extérieurs', de: 'Außenrollläden' },
    'Zgjidhni sistemin e dritares sipas projektit, prioritetit dhe nivelit të kërkuar të performancës.': { en: 'Choose the window system according to your project, priorities and required performance.', fr: 'Choisissez le système de fenêtres selon votre projet, vos priorités et le niveau de performance recherché.', de: 'Wählen Sie das Fenstersystem nach Projekt, Prioritäten und gewünschter Leistung.' },
    'Sistemet tona të dyerve hyrëse PVC-U kombinojnë sigurinë, performancën termike dhe fleksibilitetin në dizajn.': { en: 'Our PVC-U entrance door systems combine security, thermal performance and design flexibility.', fr: 'Nos systèmes de portes d’entrée PVC-U combinent sécurité, performance thermique et liberté de design.', de: 'Unsere PVC-U-Haustürsysteme verbinden Sicherheit, Wärmedämmung und Designfreiheit.' },
    'Zgjidhje rrëshqitëse për hapje që sjellin më shumë dritë, qarkullim dhe fleksibilitet në hapësirë.': { en: 'Sliding solutions that bring more light, flow and flexibility to a space.', fr: 'Des solutions coulissantes qui apportent plus de lumière, de circulation et de flexibilité.', de: 'Schiebelösungen für mehr Licht, Weite und Flexibilität im Raum.' },
    'Sisteme ruloje të jashtme për zgjidhje të integruara në projektin e dritares.': { en: 'External roller systems for solutions integrated into the window project.', fr: 'Des systèmes roulants extérieurs intégrés au projet de fenêtres.', de: 'Außenrollsysteme für integrierte Fensterlösungen.' },
    'Me krahë': { en: 'Hinged', fr: 'À battant', de: 'Drehflügel' },
    'Rrëshqitëse': { en: 'Sliding', fr: 'Coulissante', de: 'Schiebend' },
    'I kontrolluar': { en: 'Controlled', fr: 'Maîtrisé', de: 'Kontrolliert' },
    'I mesëm': { en: 'Balanced', fr: 'Équilibré', de: 'Ausgewogen' },
    'Premium': { en: 'Premium', fr: 'Premium', de: 'Premium' },
    'Më shumë se një profil': { en: 'More than a profile', fr: 'Plus qu’un profil', de: 'Mehr als ein Profil' },
    'Një sistem i mirë bëhet pjesë e arkitekturës.': { en: 'A good system becomes part of the architecture.', fr: 'Un bon système devient une partie de l’architecture.', de: 'Ein gutes System wird Teil der Architektur.' },
    'Arkitekturë që hap': { en: 'Architecture that opens', fr: 'Une architecture qui ouvre', de: 'Architektur, die Räume öffnet' },
    'hapësirën.': { en: 'the space.', fr: 'l’espace.', de: 'den Raum.' },
    'Tre sisteme.': { en: 'Three systems.', fr: 'Trois systèmes.', de: 'Drei Systeme.' },
    'Një gjuhë arkitekturore.': { en: 'One architectural language.', fr: 'Un langage architectural.', de: 'Eine architektonische Sprache.' },
    'Gjeni hyrjen': { en: 'Find your entrance', fr: 'Trouvez votre entrée', de: 'Finden Sie Ihren Eingang' },
    'tuaj.': { en: 'your own.', fr: 'à vous.', de: 'Ihren.' },
    'Projektet tona,': { en: 'Our projects,', fr: 'Nos projets,', de: 'Unsere Projekte,' },
    'në dritën e tyre.': { en: 'in their own light.', fr: 'dans leur propre lumière.', de: 'in ihrem eigenen Licht.' },
    'Një hapësirë e mirë': { en: 'A good space', fr: 'Un bel espace', de: 'Ein guter Raum' },
    'fillon me një pyetje.': { en: 'starts with a question.', fr: 'commence par une question.', de: 'beginnt mit einer Frage.' },
    'Qartësi në çdo hap.': { en: 'Clarity at every step.', fr: 'De la clarté à chaque étape.', de: 'Klarheit bei jedem Schritt.' },
    'Çdo projekt nis me një bisedë të qartë dhe përfundon me një zgjidhje që përputhet me arkitekturën, përdorimin dhe ritmin e jetës suaj.': { en: 'Every project starts with a clear conversation and ends with a solution that fits your architecture, use and rhythm of life.', fr: 'Chaque projet commence par une conversation claire et se termine par une solution adaptée à votre architecture, votre usage et votre rythme de vie.', de: 'Jedes Projekt beginnt mit einem klaren Gespräch und endet mit einer Lösung, die zu Architektur, Nutzung und Lebensrhythmus passt.' },
    'Forma të qarta, materiale të sakta dhe dritë e kontrolluar për hapësira që kërkojnë më shumë se funksion.': { en: 'Clear forms, precise materials and controlled light for spaces that demand more than function.', fr: 'Des formes claires, des matériaux précis et une lumière maîtrisée pour des espaces qui exigent plus que la fonction.', de: 'Klare Formen, präzise Materialien und kontrolliertes Licht für Räume, die mehr als Funktion verlangen.' },
    'Gjashtë modele të kuruara për hyrje me karakter, saktësi dhe material që qëndron.': { en: 'Six curated models for entrances with character, precision and lasting material.', fr: 'Six modèles choisis pour des entrées au caractère affirmé, précises et durables.', de: 'Sechs kuratierte Modelle für Eingänge mit Charakter, Präzision und langlebigen Materialien.' },
    'Nga rezidencat private te hapësirat me përdorim të përditshëm — çdo instalim është një pjesë e historisë.': { en: 'From private residences to everyday spaces — every installation is part of the story.', fr: 'Des résidences privées aux espaces du quotidien — chaque installation raconte une histoire.', de: 'Von privaten Residenzen bis zu Alltagsräumen — jede Montage ist Teil der Geschichte.' },
    'Na tregoni çfarë po ndërtoni, rinovoni ose imagjinoni. Ekipi ynë do t’ju udhëheqë drejt sistemit të duhur.': { en: 'Tell us what you are building, renovating or imagining. Our team will guide you to the right system.', fr: 'Dites-nous ce que vous construisez, rénovez ou imaginez. Notre équipe vous guidera vers le bon système.', de: 'Erzählen Sie uns, was Sie bauen, renovieren oder planen. Unser Team führt Sie zum passenden System.' },
    'Pavarësisht nëse po ndërtoni të reja apo po rinovoni, ne ofrojmë zgjidhje të përshtatura për kërkesat tuaja.': { en: 'Whether you are building new or renovating, we offer solutions tailored to your needs.', fr: 'Que vous construisiez du neuf ou rénoviez, nous proposons des solutions adaptées à vos besoins.', de: 'Ob Neubau oder Renovierung – wir bieten Lösungen, die zu Ihren Anforderungen passen.' },
    'Partnerë dhe furnizues të besuar.': { en: 'Trusted partners and suppliers.', fr: 'Partenaires et fournisseurs de confiance.', de: 'Vertrauensvolle Partner und Lieferanten.' },
    'We frame the way you live.': { en: 'We frame the way you live.', fr: 'Nous encadrons votre façon de vivre.', de: 'Wir rahmen Ihre Art zu leben.' }
  };

  const keyed = {
    'chat.title': { sq: 'Pyet ekipin virtual', en: 'Ask the virtual team', fr: 'Parlez à l’équipe virtuelle', de: 'Fragen Sie das virtuelle Team' },
    'chat.open': { sq: 'Hap MS Guide', en: 'Open MS Guide', fr: 'Ouvrir MS Guide', de: 'MS Guide öffnen' },
    'chat.close': { sq: 'Mbyll bisedën', en: 'Close chat', fr: 'Fermer le chat', de: 'Chat schließen' },
    'chat.expand': { sq: 'Zgjero bisedën', en: 'Expand chat', fr: 'Agrandir le chat', de: 'Chat vergrößern' },
    'chat.collapse': { sq: 'Zvogëlo bisedën', en: 'Collapse chat', fr: 'Réduire le chat', de: 'Chat verkleinern' },
    'chat.quickQuestions': { sq: 'Pyetje të shpejta', en: 'Quick questions', fr: 'Questions rapides', de: 'Schnelle Fragen' },
    'chat.services': { sq: 'Shërbimet', en: 'Services', fr: 'Services', de: 'Leistungen' },
    'chat.partners': { sq: 'Partnerët', en: 'Partners', fr: 'Partenaires', de: 'Partner' },
    'chat.contact': { sq: 'Kontakti', en: 'Contact', fr: 'Contact', de: 'Kontakt' },
    'chat.placeholder': { sq: 'Shkruani një pyetje...', en: 'Ask a question...', fr: 'Écrivez une question...', de: 'Frage eingeben...' },
    'chat.send': { sq: 'Dërgo pyetjen', en: 'Send question', fr: 'Envoyer la question', de: 'Frage senden' },
    'chat.note': { sq: 'Përgjigje për faqen dhe kompaninë, me pak shkëlqim.', en: 'Answers about the website and company, with a little sparkle.', fr: 'Des réponses sur le site et l’entreprise, avec une touche d’éclat.', de: 'Antworten zur Website und zum Unternehmen, mit etwas Glanz.' },
    'chat.greeting': { sq: 'Përshëndetje! Unë jam MS Guide — asistent virtual për dyer, dritare, projekte dhe pak magji festive.', en: 'Hi! I’m MS Guide — a virtual assistant for doors, windows, projects and a little festive magic.', fr: 'Bonjour ! Je suis MS Guide — votre assistant virtuel pour les portes, fenêtres, projets et une touche de magie festive.', de: 'Hallo! Ich bin MS Guide — ein virtueller Assistent für Türen, Fenster, Projekte und ein wenig festlichen Zauber.' },
    'chat.realPerson': { sq: 'Jo — jam një asistent virtual. Ekipi real është MS; unë jam ai që s’ka nevojë për kafe.', en: 'No — I’m a virtual assistant. The real team is MS; I’m the one who never needs coffee.', fr: 'Non — je suis un assistant virtuel. La vraie équipe, c’est MS ; moi, je ne bois jamais de café.', de: 'Nein — ich bin ein virtueller Assistent. Das echte Team ist MS; ich brauche nur keinen Kaffee.' },
    'chat.offTopic': { sq: 'Haha, kjo doli pak jashtë kornizës së derës. Jam këtu për MS Doors & Windows — më pyet për produkte, projekte ose kontaktin.', en: 'Haha, that wandered outside the door frame. I’m here for MS Doors & Windows — ask about products, projects or contact details.', fr: 'Haha, cette question est sortie du cadre de la porte. Je suis ici pour MS Doors & Windows — demandez-moi des produits, projets ou contacts.', de: 'Haha, das ist etwas aus dem Türrahmen gerutscht. Ich bin für MS Doors & Windows da — fragen Sie nach Produkten, Projekten oder Kontakt.' },
    'chat.unknown': { sq: 'Ahaha, atë detaj nuk e ka faqja, ndaj nuk do ta shpik. Por mund të të tregoj për atë që bën MS!', en: 'Ahaha, that detail isn’t on the website, so I won’t invent it. I can tell you what MS does, though!', fr: 'Ahaha, ce détail n’est pas sur le site, je ne vais donc pas l’inventer. Je peux vous parler de MS !', de: 'Ahaha, dieses Detail steht nicht auf der Website, also erfinde ich nichts. Ich erzähle Ihnen aber gern, was MS macht!' },
    'chat.partnersIntro': { sq: 'Këta janë partnerët që shfaqen në faqen tonë — logo, emër dhe pa truke magjie.', en: 'Here are the partners shown on our website — names, logos and no magic tricks.', fr: 'Voici les partenaires affichés sur notre site — noms, logos et aucun tour de magie.', de: 'Das sind die Partner auf unserer Website — Namen, Logos und keine Zaubertricks.' },
    'chat.partnersReply': { sq: 'Partnerët e shfaqur në faqen publike janë Profine, Würth dhe KBE.', en: 'The public website shows Profine, Würth and KBE as partners.', fr: 'Le site public présente Profine, Würth et KBE comme partenaires.', de: 'Die öffentliche Website zeigt Profine, Würth und KBE als Partner.' },
    'chat.rateLimited': { sq: 'Më ngadalë pak — dera e serverit ka marrë shumë trokitje. Provo sërish pas pak.', en: 'Easy there — the server door has had many knocks. Try again in a moment.', fr: 'Doucement — la porte du serveur a reçu beaucoup de coups. Réessayez dans un instant.', de: 'Ganz ruhig — an die Servertür wurde oft geklopft. Versuchen Sie es gleich noch einmal.' },
    'chat.notConfigured': { sq: 'Asistenti online po rregullon kravatën e serverit. Për tani, mund të të ndihmoj me katalogun ose kontaktin.', en: 'The online assistant is fixing its server tie. For now, I can help with the catalog or contact page.', fr: 'L’assistant en ligne ajuste sa cravate serveur. Pour l’instant, je peux aider avec le catalogue ou le contact.', de: 'Der Online-Assistent richtet gerade seine Serverkrawatte. Ich helfe inzwischen mit Katalog oder Kontakt.' },
    'chat.error': { sq: 'Ups, përgjigjja ngeci te pragu. Provo sërish ose na shkruaj direkt te kontakti.', en: 'Oops, the answer got stuck at the threshold. Try again or use the contact page.', fr: 'Oups, la réponse est restée sur le seuil. Réessayez ou utilisez la page contact.', de: 'Ups, die Antwort blieb an der Schwelle hängen. Versuchen Sie es erneut oder öffnen Sie den Kontakt.' },
    'chat.tooLong': { sq: 'Kjo pyetje është pak e gjatë. Mbaje nën 1200 karaktere dhe provojmë sërish.', en: 'That question is a little long. Keep it under 1200 characters and try again.', fr: 'Cette question est un peu longue. Gardez-la sous 1200 caractères et réessayez.', de: 'Diese Frage ist etwas lang. Halten Sie sie unter 1200 Zeichen und versuchen Sie es erneut.' },
    'chat.suggestServices': { sq: 'Çfarë shërbimesh ofroni?', en: 'What services do you offer?', fr: 'Quels services proposez-vous ?', de: 'Welche Leistungen bieten Sie an?' },
    'chat.suggestPartners': { sq: 'Cilët janë partnerët?', en: 'Who are your partners?', fr: 'Quels sont vos partenaires ?', de: 'Wer sind Ihre Partner?' },
    'chat.suggestContact': { sq: 'Si mund t’ju kontaktoj?', en: 'How can I contact you?', fr: 'Comment puis-je vous contacter ?', de: 'Wie kann ich Sie kontaktieren?' }
  };

  const textSources = new WeakMap();
  const attributeSources = new WeakMap();
  let current = 'sq';
  try { current = localStorage.getItem('ms-site-language') || document.documentElement.lang || 'sq'; } catch { current = document.documentElement.lang || 'sq'; }
  if (!languages.includes(current)) current = 'sq';

  function translate(key, fallback = key) {
    return keyed[key]?.[current] || text[key]?.[current] || fallback;
  }

  function translateFor(key, language, fallback = key) {
    return keyed[key]?.[language] || text[key]?.[language] || fallback;
  }

  function translateText(value) {
    return text[value]?.[current] || value;
  }

  function pageTitle() {
    const page = document.body?.dataset.page || location.pathname.split('/').pop()?.replace('.html', '') || 'index';
    const titles = {
      index: { sq: 'MS Doors & Windows | Kosovë', en: 'MS Doors & Windows | Kosovo', fr: 'MS Doors & Windows | Kosovo', de: 'MS Doors & Windows | Kosovo' },
      about: { sq: 'Rreth nesh | MS Doors & Windows', en: 'About us | MS Doors & Windows', fr: 'À propos | MS Doors & Windows', de: 'Über uns | MS Doors & Windows' },
      systems: { sq: 'Sistemet | MS Doors & Windows', en: 'Systems | MS Doors & Windows', fr: 'Systèmes | MS Doors & Windows', de: 'Systeme | MS Doors & Windows' },
      collections: { sq: 'Koleksionet | MS Doors & Windows', en: 'Collections | MS Doors & Windows', fr: 'Collections | MS Doors & Windows', de: 'Kollektionen | MS Doors & Windows' },
      projects: { sq: 'Projektet | MS Doors & Windows', en: 'Projects | MS Doors & Windows', fr: 'Projets | MS Doors & Windows', de: 'Projekte | MS Doors & Windows' },
      contact: { sq: 'Kontakti | MS Doors & Windows', en: 'Contact | MS Doors & Windows', fr: 'Contact | MS Doors & Windows', de: 'Kontakt | MS Doors & Windows' },
      catalog: { sq: 'Katalogu | MS Doors & Windows', en: 'Catalog | MS Doors & Windows', fr: 'Catalogue | MS Doors & Windows', de: 'Katalog | MS Doors & Windows' },
      product: { sq: 'Produkt | MS Doors & Windows', en: 'Product | MS Doors & Windows', fr: 'Produit | MS Doors & Windows', de: 'Produkt | MS Doors & Windows' },
      404: { sq: 'Faqja nuk u gjet | MS Doors & Windows', en: 'Page not found | MS Doors & Windows', fr: 'Page introuvable | MS Doors & Windows', de: 'Seite nicht gefunden | MS Doors & Windows' }
    };
    return titles[page]?.[current] || titles.index[current];
  }

  function apply() {
    document.documentElement.lang = current;
    document.title = pageTitle();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement?.closest('script,style')) continue;
      const source = textSources.get(node) || node.nodeValue.trim();
      if (!source) continue;
      textSources.set(node, source);
      const translated = translateText(source);
      const leading = node.nodeValue.match(/^\s*/)?.[0] || '';
      const trailing = node.nodeValue.match(/\s*$/)?.[0] || '';
      node.nodeValue = leading + translated + trailing;
    }
    document.querySelectorAll('[aria-label],[placeholder],[title]').forEach((element) => {
      const stored = attributeSources.get(element) || {};
      ['aria-label', 'placeholder', 'title'].forEach((attribute) => {
        if (!element.hasAttribute(attribute)) return;
        stored[attribute] = stored[attribute] || element.getAttribute(attribute);
        element.setAttribute(attribute, translateText(stored[attribute]));
      });
      attributeSources.set(element, stored);
    });
    const button = document.getElementById('languageToggle');
    if (button) {
      button.textContent = languageLabels[current];
      button.setAttribute('aria-label', `${languageNames[current]} — change language`);
      button.title = `${languageNames[current]} · ${languages[(languages.indexOf(current) + 1) % languages.length].toUpperCase()}`;
    }
    window.dispatchEvent(new CustomEvent('site-language-change', { detail: { language: current } }));
  }

  function setLanguage(language) {
    if (!languages.includes(language)) return;
    current = language;
    try { localStorage.setItem('ms-site-language', current); } catch { /* Storage may be unavailable in private mode. */ }
    apply();
  }

  function initSwitcher() {
    const button = document.getElementById('languageToggle');
    if (!button || button.dataset.i18nReady) return;
    button.dataset.i18nReady = 'true';
    button.addEventListener('click', () => setLanguage(languages[(languages.indexOf(current) + 1) % languages.length]));
  }

  window.siteI18n = { languages, getLanguage: () => current, setLanguage, translate, translateFor, translateText, apply, initSwitcher };
  window.siteTranslate = translate;
  document.addEventListener('DOMContentLoaded', () => { apply(); initSwitcher(); });
})();
