'use strict';

// Static Russian text in index.html is the no-script fallback.
const strings = {
  skip: ['Skip to content', 'Мазмұнға өту', 'Siirry sisältöön'],
  navLabel: ['Sections', 'Бөлімдер', 'Osat'],
  navLanguage: ['Language', 'Тіл', 'Kieli'],
  navTask: ['Work order', 'Тапсырма', 'Tehtävä'],
  navTest: ['Assessment', 'Сынақ', 'Arviointi'],
  navFaq: ['Questions', 'Сұрақтар', 'Kysymykset'],
  heroKicker: ['Practical welder assessment · Kazakhstan', 'Дәнекерлеушілерді практикалық бағалау · Қазақстан', 'Hitsaajien käytännön arviointi · Kazakstan'],
  heroTitle: ['Choose your welding task.', 'Дәнекерлеу тапсырмасын таңдаңыз.', 'Valitse hitsaustehtävä.'],
  heroIntro: [
    'Build a sample task by selecting a process and joint type. Review the drawing and its symbols, then get in touch about the assessment.',
    'Әдіс пен қосылыс түрін таңдап, тапсырма үлгісін құрастырыңыз. Сызба мен белгілерді қарап, сынаққа қатысуды талқылаңыз.',
    'Kokoa esimerkkitehtävä valitsemalla prosessi ja liitostyyppi. Tutustu piirustukseen ja merkintöihin, ota sitten yhteyttä arvioinnista.',
  ],
  heroAction: ['Build a work order', 'Тапсырманы құрастыру', 'Kokoa tehtävä'],
  heroSecondary: ['How the assessment works', 'Сынақ қалай өтеді', 'Miten arviointi etenee'],
  heroSketch: ['Training diagram of the joint', 'Қосылыстың оқу сызбасы', 'Liitoksen harjoituspiirros'],
  heroStrip: ['Welding designations', 'Дәнекерлеу белгілері', 'Hitsausmerkinnät'],
  stripMethod: ['Welding processes', 'Дәнекерлеу әдістері', 'Hitsausprosessit'],
  stripJoint: ['Weld types', 'Жік түрлері', 'Hitsityypit'],
  stripPosition: ['Vertical upward', 'Тігінен төменнен жоғары', 'Pystysuunnassa ylöspäin'],
  taskKicker: ['Assessment work order', 'Сынақ картасы', 'Arvioinnin tehtäväkortti'],
  taskTitle: ['Configure your task', 'Тапсырманы баптаңыз', 'Määritä tehtäväsi'],
  controlsLabel: ['Work order configuration', 'Тапсырма параметрлері', 'Tehtävän valinnat'],
  methodLegend: ['Welding process', 'Дәнекерлеу әдісі', 'Hitsausprosessi'],
  method135Short: ['Solid wire', 'Тұтас сым', 'Umpilanka'],
  method136Short: ['Flux-cored wire', 'Ұнтақты сым', 'Täytelanka'],
  jointLegend: ['Weld type', 'Жік түрі', 'Hitsityyppi'],
  jointBw: ['Butt weld', 'Түйіспелі жік', 'Päittäishitsi'],
  jointFw: ['Fillet weld', 'Бұрыштық жік', 'Pienahitsi'],
  taskAction: ['Discuss this option', 'Осы нұсқаны талқылау', 'Keskustele tästä vaihtoehdosta'],
  shareAction: ['Copy work order link', 'Тапсырма сілтемесін көшіру', 'Kopioi tehtävälinkki'],
  shareFallback: ['Link to copy', 'Көшірілетін сілтеме', 'Kopioitava linkki'],
  viewLabel: ['Work order view', 'Картаны көрсету түрі', 'Tehtäväkortin näkymä'],
  viewDiagram: ['Diagram', 'Сызба', 'Piirros'],
  viewLabels: ['Symbols', 'Белгілер', 'Merkinnät'],
  imageCaption: ['Training illustration of the welding position', 'Дәнекерлеу қалпының оқу сызбасы', 'Hitsausasennon harjoituskuva'],
  detailMethod: ['Process', 'Әдіс', 'Prosessi'],
  detailPosition: ['Position', 'Қалып', 'Asento'],
  detailWire: ['Wire', 'Сым', 'Lanka'],
  diagramError: ['The drawing could not be loaded. The work order still shows its designations.', 'Сызба жүктелмеді. Белгілер тапсырма картасында қолжетімді.', 'Piirrosta ei voitu ladata. Merkinnät löytyvät tehtäväkortista.'],
  assessmentKicker: ['From application to feedback', 'Өтінімнен нәтижені талдауға дейін', 'Yhteydenotosta palautteeseen'],
  assessmentTitle: ['How the assessment works', 'Сынақ қалай өтеді', 'Miten arviointi etenee'],
  step1Title: ['Discuss your profile', 'Тәжірибені талқылау', 'Keskustele kokemuksestasi'],
  step1Text: ['Share your experience and usual processes so we can agree on the assessment format.', 'Сынақ форматын келісу үшін тәжірибеңіз бен қолданатын әдістеріңізді жазыңыз.', 'Kerro kokemuksestasi ja käyttämistäsi prosesseista, jotta arvioinnin toteutuksesta voidaan sopia.'],
  step2Title: ['Receive a task', 'Тапсырманы алу', 'Vastaanota tehtävä'],
  step2Text: ['You will receive requirements for the joint, position and the work itself.', 'Қосылысқа, қалыпқа және жұмысты орындауға қойылатын талаптарды аласыз.', 'Saat liitosta, asentoa ja työn toteutusta koskevat vaatimukset.'],
  step3Title: ['Weld the sample', 'Үлгіні дәнекерлеу', 'Hitsaa koekappale'],
  step3Text: ['Weld a sample at the station according to the agreed task.', 'Келісілген тапсырма бойынша жұмыс орнында үлгі дәнекерлеңіз.', 'Hitsaa koekappale työpisteellä sovitun tehtävän mukaan.'],
  step4Title: ['Review the result', 'Нәтижені талдау', 'Käy tulos läpi'],
  step4Text: ['Discuss the assessor’s observations and next steps after the sample has been checked.', 'Үлгіні тексергеннен кейін маманның байқағанын және келесі қадамдарды талқылаңыз.', 'Keskustele arvioijan havainnoista ja jatkosta koekappaleen tarkastuksen jälkeen.'],
  workshopCaption: ['Welding a joint', 'Қосылысты дәнекерлеу', 'Liitoksen hitsaus'],
  checksTitle: ['Possible inspection methods', 'Қолданылуы мүмкін бақылау әдістері', 'Mahdolliset tarkastusmenetelmät'],
  checkVt: ['Visual testing', 'Визуалды бақылау', 'Silmämääräinen tarkastus'],
  checkUt: ['Ultrasonic testing', 'Ультрадыбыстық бақылау', 'Ultraäänitarkastus'],
  checkPt: ['Penetrant testing', 'Капиллярлық бақылау', 'Tunkeumanestetarkastus'],
  checksNote: ['Inspection methods and assessment conditions are confirmed for your specific task.', 'Бақылау әдістері мен сынақ шарттары тапсырмаңызға қарай нақтыланады.', 'Tarkastusmenetelmät ja arvioinnin ehdot vahvistetaan tehtäväkohtaisesti.'],
  faqTitle: ['Before the assessment', 'Сынақ алдында', 'Ennen arviointia'],
  question1: ['How do I choose between 135 and 136?', '135 пен 136 әдісін қалай таңдауға болады?', 'Miten valitsen prosessin 135 tai 136?'],
  answer1: ['135 uses solid wire and 136 uses flux-cored wire. Choose the process you have used or want to demonstrate.', '135 әдісінде тұтас сым, 136 әдісінде ұнтақты сым қолданылады. Қолданып жүрген немесе бағалаудан өткіңіз келетін әдісті таңдаңыз.', 'Prosessi 135 käyttää umpilankaa ja 136 täytelankaa. Valitse prosessi, jota olet käyttänyt tai jossa haluat osoittaa osaamisesi.'],
  question2: ['What does PF mean?', 'PF нені білдіреді?', 'Mitä PF tarkoittaa?'],
  answer2: ['It is a vertical position in which welding progresses upward.', 'Бұл дәнекерлеу төменнен жоғары орындалатын тік қалып.', 'PF on pystyasento, jossa hitsaus etenee alhaalta ylöspäin.'],
  question3: ['What should I prepare before applying?', 'Өтінім үшін не дайындау керек?', 'Mitä tarvitsen yhteydenottoa varten?'],
  answer3: ['Give your name, city and welding experience. You can attach a short CV.', 'Атыңызды, қалаңызды және дәнекерлеу тәжірибеңізді көрсетіңіз. Қысқаша түйіндеме тіркеуге болады.', 'Kerro nimesi, asuinpaikkasi ja hitsauskokemuksesi. Voit liittää lyhyen ansioluettelon.'],
  question4: ['What happens after I send a message?', 'Хабарлама жібергеннен кейін не болады?', 'Mitä tapahtuu viestin lähettämisen jälkeen?'],
  answer4: ['FINDAR will clarify your experience and assessment conditions. The date and work order are agreed separately.', 'FINDAR тәжірибеңіз бен сынақ шарттарын нақтылайды. Күні мен тапсырма параметрлері бөлек келісіледі.', 'FINDAR tarkentaa kokemustasi ja arvioinnin ehtoja. Päivästä ja tehtävästä sovitaan erikseen.'],
  contactKicker: ['Register your interest in the assessment', 'Практикалық бағалауға жазылу', 'Ilmoittaudu käytännön arviointiin'],
  contactTitle: ['Discuss your assessment', 'Сынақты талқылау', 'Keskustele arvioinnista'],
  contactIntro: ['Message FINDAR about your experience.', 'FINDAR-ға жазып, тәжірибеңізді сипаттаңыз.', 'Kerro FINDARille kokemuksestasi.'],
  contactDynamic: ['Your chosen task and participant code will appear in the message.', 'Таңдаған тапсырмаңыз бен қатысушы коды хабарламада көрсетіледі.', 'Valitsemasi tehtävä ja osallistujakoodi lisätään viestiin.'],
  contactAction: ['Message us on WhatsApp', 'WhatsApp арқылы жазу', 'Kirjoita WhatsAppissa'],
  contactSelection: ['Current selection', 'Ағымдағы таңдау', 'Nykyinen valinta'],
  contactCode: ['Participant code', 'Қатысушы коды', 'Osallistujakoodi'],
  copyCode: ['Copy code', 'Кодты көшіру', 'Kopioi koodi'],
  footerIntro: ['Practical welder assessment', 'Дәнекерлеушілерді практикалық бағалау', 'Hitsaajien käytännön arviointi'],
  backTop: ['Back to top ↑', 'Жоғары ↑', 'Ylös ↑'],
};

Object.assign(strings, {
  "aboutKicker": [
    "About the centre",
    "Орталық туралы",
    "Tietoa keskuksesta"
  ],
  "aboutTitle": [
    "Welder assessment and training centre",
    "Дәнекерлеушілерді кәсіби бағалау және даярлау орталығы",
    "Hitsaajien ammattitaidon arviointi- ja koulutuskeskus"
  ],
  "aboutIntro": [
    "We assess the practical skills of welding personnel against applicable standards and technical requirements, evaluate welded joints and help develop professional skills at our training centre.",
    "Дәнекерлеу өндірісі мамандарының практикалық дағдыларын қолданылатын стандарттар мен техникалық талаптарға сай бағалаймыз. Дәнекерленген қосылыстардың сапасын тексеріп, өз оқу орталығымызда кәсіби дағдыларды дамытамыз.",
    "Arvioimme hitsausalan ammattilaisten käytännön osaamista sovellettavien standardien ja teknisten vaatimusten mukaisesti, tarkastamme hitsausliitosten laatua ja kehitämme ammattitaitoa omassa koulutuskeskuksessamme."
  ],
  "aboutCta": [
    "Contact the centre",
    "Орталықпен байланысу",
    "Ota yhteyttä"
  ],
  "aboutMore": [
    "International project",
    "Халықаралық жоба",
    "Kansainvälinen hanke"
  ],
  "aboutCaption": [
    "Practice · Inspection · Training",
    "Тәжірибе · Бақылау · Даярлық",
    "Harjoittelu · Tarkastus · Koulutus"
  ],
  "ndtLabel": [
    "Non-destructive testing / NDT",
    "Бұзбай бақылау әдістері / NDT",
    "Rikkomaton aineenkoetus / NDT"
  ],
  "ndtVT": [
    "Visual",
    "Визуалды",
    "Silmämääräinen"
  ],
  "ndtPT": [
    "Penetrant",
    "Капиллярлық",
    "Tunkeumaneste"
  ],
  "ndtMT": [
    "Magnetic particle",
    "Магниттік ұнтақты",
    "Magneettijauhe"
  ],
  "ndtUT": [
    "Ultrasonic",
    "Ультрадыбыстық",
    "Ultraääni"
  ],
  "ndtRT": [
    "Radiographic",
    "Радиографиялық",
    "Radiografinen"
  ],
  "dtLabel": [
    "Destructive testing / DT",
    "Бұза сынау / DT",
    "Rikkova aineenkoetus / DT"
  ],
  "dtFracture": [
    "Fracture test",
    "Сындыру сынағы",
    "Murtokoe"
  ],
  "dtInfo": [
    "Inspection methods are selected for each task.",
    "Бақылау әдістері нақты тапсырмаға сай таңдалады.",
    "Tarkastusmenetelmät valitaan tehtävän vaatimusten mukaan."
  ],
  "projectKicker": [
    "International project",
    "Халықаралық жоба",
    "Kansainvälinen hanke"
  ],
  "projectIntro": [
    "A joint project between FINDAR and Finnish partner CC MASTERS to select and assess welders against the technical requirements of manufacturers and prospective employers in Finland.",
    "FINDAR мен финляндиялық CC MASTERS серіктесінің Финляндиядағы өндіріс кәсіпорындары мен әлеуетті жұмыс берушілердің техникалық талаптарына сай дәнекерлеушілерді іріктеу және сынау жөніндегі бірлескен жобасы.",
    "FINDARin ja suomalaisen kumppanin CC MASTERSin yhteishanke, jossa hitsaajia valitaan ja arvioidaan Suomessa toimivien valmistajien ja mahdollisten työnantajien teknisten vaatimusten mukaisesti."
  ],
  "routeKz": [
    "Kazakhstan",
    "Қазақстан",
    "Kazakstan"
  ],
  "routeFi": [
    "Finland",
    "Финляндия",
    "Suomi"
  ],
  "path01": [
    "Practical assessment",
    "Практикалық сынақ",
    "Käytännön arviointi"
  ],
  "path02": [
    "Evaluation of results",
    "Нәтижелерді бағалау",
    "Tulosten arviointi"
  ],
  "path03": [
    "Adaptation and training",
    "Бейімделу және даярлық",
    "Perehdytys ja koulutus"
  ],
  "path04": [
    "Potential employment",
    "Жұмысқа орналасу мүмкіндігі",
    "Mahdollisuus työllistyä"
  ],
  "successTitle": [
    "Successfully passed the assessment?",
    "Сынақтан сәтті өттіңіз бе?",
    "Läpäisitkö arvioinnin?"
  ],
  "successText": [
    "Candidates who pass the project assessment gain access to the training centre for orientation to standards, technologies and workplace culture used in Finland, as well as everyday life and work in the country.",
    "Жоба аясындағы сынақтан сәтті өткен үміткерлер оқу орталығына қол жеткізеді: Финляндияда қолданылатын стандарттарға, технологияларға және өндіріс мәдениетіне бейімделіп, елдегі өмір мен жұмыс ерекшеліктерімен танысады.",
    "Hankkeen arvioinnin läpäisseet ehdokkaat pääsevät koulutuskeskukseen perehtymään Suomessa käytettäviin standardeihin, teknologioihin ja työkulttuuriin sekä maassa asumiseen ja työskentelyyn."
  ],
  "projectNote": [
    "Employment depends on employer requirements, selection results and necessary permits; passing the assessment does not guarantee a job.",
    "Жұмысқа орналасу жұмыс берушінің талаптарына, іріктеу нәтижелеріне және қажетті рұқсаттарға байланысты; сынақтан өту жұмысқа кепілдік бермейді.",
    "Työllistyminen riippuu työnantajan vaatimuksista, valinnan tuloksista ja tarvittavista luvista; arvioinnin läpäisy ei takaa työpaikkaa."
  ],
  "projectTraining": [
    "Training programme",
    "Даярлық бағдарламасы",
    "Koulutusohjelma"
  ],
  "trainingKicker": [
    "Practical training",
    "Практикалық даярлық",
    "Käytännön koulutus"
  ],
  "trainingTitle": [
    "Training centre",
    "Оқу орталығы",
    "Koulutuskeskus"
  ],
  "trainingIntro": [
    "We develop skills needed in manufacturing, from understanding technical documentation to completing welding and assembly operations to a work order. Training uses practical exercises and review of mistakes.",
    "Өндірісте қажет дағдыларды дамытамыз: техникалық құжаттаманы түсінуден бастап тапсырма бойынша дәнекерлеу және құрастыру операцияларын орындауға дейін. Оқу практикалық жаттығулар мен қателерді талдауға негізделеді.",
    "Kehitämme tuotannossa tarvittavaa osaamista teknisten asiakirjojen ymmärtämisestä hitsaus- ja kokoonpanotehtävien suorittamiseen. Koulutus perustuu käytännön harjoituksiin ja virheiden käsittelyyn."
  ],
  "weldDrawTitle": [
    "Reading welding drawings",
    "Дәнекерлеу сызбаларын оқу",
    "Hitsauspiirustusten lukeminen"
  ],
  "weldDrawText": [
    "Weld symbols, joint types, welding positions and workmanship and quality requirements. Learn to interpret technical work orders correctly.",
    "Жік белгілері, қосылыс түрлері, дәнекерлеу қалыптары, орындау және сапа талаптары. Техникалық тапсырманы дұрыс түсіндіруді үйренеміз.",
    "Hitsausmerkinnät, liitostyypit, hitsausasennot sekä työn toteutus- ja laatuvaatimukset. Harjoittelemme teknisten tehtävien tulkintaa."
  ],
  "assemblyTitle": [
    "Reading assembly drawings",
    "Құрастыру сызбаларын оқу",
    "Kokoonpanopiirustusten lukeminen"
  ],
  "assemblyText": [
    "Study product components, dimensions and part relationships, assembly sequence, tolerances and geometry checks before welding.",
    "Бұйым құрамын, өлшемдер мен бөлшектердің орналасуын, құрастыру ретін, рұқсаттарды және дәнекерлеуге дейін геометрияны бақылауды үйренеміз.",
    "Tutustumme tuotteen osiin, mittoihin ja osien keskinäiseen sijaintiin, kokoonpanojärjestykseen, toleransseihin ja geometrian tarkastukseen ennen hitsausta."
  ],
  "practiceTitle": [
    "Practice and feedback",
    "Практика және нәтижелерді талдау",
    "Harjoittelu ja palaute"
  ],
  "practiceText": [
    "Practise edge preparation, fit-up, reading work orders and hands-on tasks, then review common mistakes. International project participants receive orientation training after passing the assessment.",
    "Жиектерді дайындау мен құрастыруды, тапсырмаларды оқуды және практикалық жаттығуларды орындаймыз, жиі кездесетін қателерді талдаймыз. Халықаралық жоба қатысушыларына сәтті сынақтан кейін бейімдеу даярлығы қарастырылған.",
    "Harjoittelemme railon valmistelua, sovitusta, tehtävien lukemista ja käytännön työtehtäviä sekä käsittelemme tavallisia virheitä. Kansainvälisen hankkeen osallistujille järjestetään perehdytystä arvioinnin läpäisyn jälkeen."
  ],
  "trainingCta": [
    "Ask about training",
    "Даярлық туралы білу",
    "Kysy koulutuksesta"
  ],
  "newTaskKicker": [
    "Practical assessment",
    "Практикалық сынақ",
    "Käytännön arviointi"
  ],
  "newTaskTitle": [
    "Assessment work order",
    "Сынақ тапсырмасы",
    "Arviointitehtävä"
  ],
  "taskIntroNew": [
    "Assessment covers MAG processes 135 and 136. Candidates complete a practical task and the result is evaluated against agreed requirements. Select a process and weld type to view an example in position PF.",
    "Сынақ 135 және 136 (MAG) әдістері бойынша жүргізіледі. Үміткер практикалық тапсырманы орындайды, нәтижесі келісілген талаптар бойынша бағаланады. PF қалпындағы тапсырма үлгісімен танысу үшін әдіс пен жік түрін таңдаңыз.",
    "Arviointi kattaa MAG-prosessit 135 ja 136. Ehdokas suorittaa käytännön tehtävän, ja tulos arvioidaan sovittujen vaatimusten perusteella. Valitse prosessi ja hitsityyppi nähdäksesi esimerkin PF-asennossa."
  ],
  "taskNoteNew": [
    "The simulator is for familiarisation. Exact parameters and acceptance criteria are provided before the assessment.",
    "Симулятор танысуға арналған. Нақты параметрлер мен қабылдау критерийлері сынақ алдында хабарланады.",
    "Simulaattori on tarkoitettu tutustumiseen. Tarkat parametrit ja hyväksymiskriteerit ilmoitetaan ennen arviointia."
  ],
  "newContactKicker": [
    "Contact and registration",
    "Байланыс және тіркелу",
    "Yhteystiedot ja ilmoittautuminen"
  ],
  "newContactTitle": [
    "Contact us",
    "Бізбен байланысыңыз",
    "Ota yhteyttä"
  ],
  "newContactIntro": [
    "Interested in an assessment, training or cooperation? Contact FINDAR and tell us about your experience and reason for getting in touch.",
    "Сынақтан өткіңіз келе ме, даярлық немесе ынтымақтастық туралы білгіңіз келе ме? FINDAR-ға жазып, тәжірибеңіз бен мақсатыңызды айтыңыз.",
    "Kiinnostaako arviointi, koulutus tai yhteistyö? Ota yhteyttä FINDARiin ja kerro kokemuksestasi ja yhteydenottosi syystä."
  ],
  "contactNoBooking": [
    "Dates and participation conditions are agreed individually.",
    "Қатысу күні мен шарттары жеке келісіледі.",
    "Ajankohdasta ja osallistumisehdoista sovitaan erikseen."
  ],
  "fiveNavabout": [
    "About",
    "Орталық",
    "Keskus"
  ],
  "fiveNavproject": [
    "Project",
    "Жоба",
    "Hanke"
  ],
  "fiveNavtask": [
    "Assessment",
    "Сынақ",
    "Arviointi"
  ],
  "fiveNavtraining": [
    "Training",
    "Даярлық",
    "Koulutus"
  ],
  "fiveNavparticipate": [
    "Contact",
    "Байланыс",
    "Yhteys"
  ]
});

Object.assign(strings, {
  "aboutTitle": [
    "Centre for welder assessment and professional development",
    "Дәнекерлеушілердің кәсіби құзыреттерін бағалау және дамыту орталығы",
    "Hitsaajien osaamisen arviointi- ja kehittämiskeskus"
  ],
  "aboutIntro": [
    "FINDAR assesses welders’ practical skills and their work against international standards, technical documentation and manufacturers’ requirements. We combine practical assessments, weld quality inspection and professional training.",
    "FINDAR дәнекерлеушілердің практикалық дағдыларын және жұмыс нәтижелерінің халықаралық стандарттарға, техникалық құжаттамаға және өндіріс талаптарына сәйкестігін бағалайды. Практикалық сынақтарды, дәнекерленген қосылыстар сапасын бақылауды және кәсіби даярлықты біріктіреміз.",
    "FINDAR arvioi hitsaajien käytännön osaamista ja työn tulosten vastaavuutta kansainvälisiin standardeihin, teknisiin asiakirjoihin ja valmistajien vaatimuksiin. Yhdistämme käytännön kokeet, hitsien laaduntarkastuksen ja ammatillisen koulutuksen."
  ],
  "projectIntro": [
    "FINDAR and CC MASTERS bring together expertise from Kazakhstan and Finland to assess welders’ readiness for Finnish manufacturing. Selection and assessments reflect manufacturers’ and prospective employers’ requirements. The project links skills assessment to further training and potential employment.",
    "FINDAR мен CC MASTERS Қазақстан мен Финляндия тәжірибесін біріктіріп, дәнекерлеушілердің фин кәсіпорындарында жұмыс істеуге дайындығын бағалайды. Іріктеу мен сынақтар өндірушілер мен әлеуетті жұмыс берушілердің талаптарын ескереді. Жоба дағдыларды бағалауды әрі қарайғы даярлықпен және жұмысқа орналасу мүмкіндігімен байланыстырады.",
    "FINDAR ja CC MASTERS yhdistävät Kazakstanin ja Suomen osaamista arvioidakseen hitsaajien valmiuksia työskennellä suomalaisissa yrityksissä. Valinta ja kokeet perustuvat valmistajien ja mahdollisten työnantajien vaatimuksiin. Hanke yhdistää osaamisen arvioinnin jatkokoulutukseen ja mahdolliseen työllistymiseen."
  ],
  "successTitle": [
    "After passing the assessment",
    "Сынақтан сәтті өткеннен кейін",
    "Arvioinnin läpäisyn jälkeen"
  ],
  "taskIntroNew": [
    "The practical assessment is the first selection stage of the FINDAR / CC MASTERS project. Candidates weld a joint to a work order; sample quality, compliance with technical requirements and practical skills are then evaluated. The project covers MAG processes 135 and 136 in position PF.",
    "Практикалық сынақ — FINDAR / CC MASTERS халықаралық жобасына іріктеудің алғашқы кезеңі. Үміткер тапсырма бойынша қосылыс дәнекерлейді, содан кейін үлгі сапасы, техникалық талаптардың сақталуы және практикалық дағдылар бағаланады. Жоба PF қалпында MAG 135 және 136 әдістерін қамтиды.",
    "Käytännön koe on FINDAR / CC MASTERS -hankkeen valinnan ensimmäinen vaihe. Ehdokas hitsaa liitoksen tehtävän mukaisesti, minkä jälkeen arvioidaan koekappaleen laatu, teknisten vaatimusten noudattaminen ja käytännön osaaminen. Hankkeessa käytetään MAG-prosesseja 135 ja 136 PF-asennossa."
  ],
  "trainingIntro": [
    "The training centre helps welders progress from individual welding skills to understanding the manufacturing process. We work with technical documentation, welding and assembly drawings, operation sequences and self-inspection. Successful international project candidates receive orientation to Finnish manufacturing requirements.",
    "Оқу орталығы жекелеген дәнекерлеу дағдыларынан өндірістік процесті түсінуге көшуге көмектеседі. Техникалық құжаттамамен, дәнекерлеу және құрастыру сызбаларымен жұмыс істеп, операциялар ретін және өзіндік бақылауды меңгереміз. Халықаралық жоба іріктеуінен сәтті өткендер фин кәсіпорындарының талаптарына бейімделеді.",
    "Koulutuskeskus auttaa siirtymään yksittäisistä hitsaustaidoista tuotantoprosessin ymmärtämiseen. Harjoittelemme teknisten asiakirjojen, hitsaus- ja kokoonpanopiirustusten käyttöä, työvaiheita ja omavalvontaa. Kansainvälisen hankkeen valinnan läpäisseet perehdytetään suomalaisten yritysten vaatimuksiin."
  ],
  "standardKicker": [
    "Standards framework",
    "Нормативтік негіз",
    "Standardiperusta"
  ],
  "standardTitle": [
    "Assessment against standards, beyond weld inspection",
    "Тек жікті бақылау емес, стандарттар бойынша бағалау",
    "Standardien mukainen arviointi, ei vain hitsien tarkastus"
  ],
  "standardIntro": [
    "Depending on the work order, qualification, weld quality and inspection requirements apply. Key reference standards:",
    "Тапсырмаға қарай біліктілікке, қосылыс сапасына және бақылау әдістеріне қойылатын талаптар қолданылады. Негізгі стандарттар:",
    "Tehtävän mukaan sovelletaan pätevyyttä, hitsien laatua ja tarkastusta koskevia vaatimuksia. Keskeiset viitestandardit:"
  ],
  "std0": [
    "Qualification testing of steel welders",
    "Болат дәнекерлеушілерінің біліктілік сынағы",
    "Teräshitsaajien pätevyyskokeet"
  ],
  "std1": [
    "Weld quality levels for imperfections",
    "Дәнекерленген қосылыстар ақауларының сапа деңгейлері",
    "Hitsausliitosten virheiden laatutasot"
  ],
  "std2": [
    "General rules for selection of NDT methods",
    "NDT әдістерін таңдаудың жалпы ережелері",
    "NDT-menetelmien valinnan yleiset säännöt"
  ],
  "std3": [
    "Destructive fracture testing",
    "Сындыру арқылы бұза сынау",
    "Rikkovat murtokokeet"
  ],
  "stdNote": [
    "The work order defines the applicable standard, edition, inspection scope and acceptance criteria. FINDAR practical assessment does not automatically confer international certification.",
    "Нақты стандарт, оның редакциясы, бақылау көлемі мен қабылдау критерийлері тапсырмаға сай анықталады. FINDAR практикалық бағалауы халықаралық сертификатты автоматты түрде бермейді.",
    "Sovellettava standardi, painos, tarkastuslaajuus ja hyväksymiskriteerit määritellään tehtävässä. FINDARin käytännön arviointi ei automaattisesti anna kansainvälistä pätevyystodistusta."
  ],
  "galleryHint": [
    "Swipe or scroll horizontally",
    "Фотоларды көлденең сырғытыңыз",
    "Selaa kuvia vaakasuunnassa"
  ],
  "galleryW1": [
    "Fillet weld example",
    "Бұрыштық жік үлгісі",
    "Pienahitsin esimerkki"
  ],
  "galleryW2": [
    "T-joint",
    "Таврлық қосылыс",
    "T-liitos"
  ],
  "galleryW3": [
    "Weld surface",
    "Дәнекерлеу жігінің беті",
    "Hitsin pinta"
  ],
  "galleryW4": [
    "Weld profile and transition",
    "Жік пішіні мен өтуі",
    "Hitsin muoto ja liittymä"
  ],
  "galleryW5": [
    "Joint cross-section",
    "Қосылыстың көлденең қимасы",
    "Liitoksen poikkileikkaus"
  ],
  "galleryTitle": [
    "Examples of welded joints",
    "Дәнекерленген қосылыстар үлгілері",
    "Esimerkkejä hitsausliitoksista"
  ],
  "galleryNote": [
    "Illustrative material for familiarisation; photographs alone do not establish acceptance.",
    "Танысуға арналған иллюстрациялар; фотолар қабылдау критерийлеріне сәйкестікті өздігінен дәлелдемейді.",
    "Havainnollistavaa aineistoa; valokuvat eivät yksin osoita hyväksymiskriteerien täyttymistä."
  ],
  "taskProjectLink": [
    "Assessment within the international project",
    "Халықаралық жоба аясындағы сынақ",
    "Kansainvälisen hankkeen arviointi"
  ],
  "taskProjectBack": [
    "About the project",
    "Жоба туралы",
    "Tietoa hankkeesta"
  ],
  "projectTestCTA": [
    "Choose an assessment task",
    "Тапсырманы таңдау",
    "Valitse arviointitehtävä"
  ],
  "criteriaTitle": [
    "What is assessed",
    "Сынақта не бағаланады",
    "Mitä arvioidaan"
  ],
  "criteria0": [
    "Understanding and following the work order",
    "Құжаттама және тапсырманы орындау",
    "Tehtävän ymmärtäminen ja noudattaminen"
  ],
  "criteria1": [
    "Preparation and welding technique",
    "Дайындау және дәнекерлеу техникасы",
    "Valmistelu ja hitsaustekniikka"
  ],
  "criteria2": [
    "Joint quality and compliance with criteria",
    "Қосылыс сапасы және критерийлерге сәйкестік",
    "Liitoksen laatu ja kriteerien täyttyminen"
  ],
  "trainingSwipe": [
    "On mobile, swipe through training modules",
    "Телефонда оқу модульдерін көлденең сырғытыңыз",
    "Selaa koulutusmoduuleja puhelimella vaakasuunnassa"
  ]
});

Object.assign(strings, {
  "practiceText": [
    "In the training centre, we examine the formation of discontinuities in welded joints. We use air carbon arc gouging to expose and remove defective areas, then prepare the surface for liquid penetrant testing (PT). We study the indications and likely causes of defects and discuss how to prevent them in subsequent welding.",
    "Оқу орталығында дәнекерленген қосылыстардағы тұтастық бұзылыстарының пайда болуын зерттейміз. Ақаулы учаскелерді ашу және жою үшін ауа-доғалық жону әдісін (gouging) қолданамыз, одан кейін бетті капиллярлық бақылауға (PT) дайындаймыз. Ақау белгілері мен ықтимал себептерін талдап, олардың алдын алу жолдарын қарастырамыз.",
    "Koulutuskeskuksessa tarkastelemme hitsausliitosten epäjatkuvuuksien syntymistä. Käytämme hiilikaaritalttausta virhealueiden avaamiseen ja poistamiseen, minkä jälkeen pinta valmistellaan tunkeumanestetarkastusta (PT) varten. Tutkimme näyttämiä ja virheiden mahdollisia syitä sekä niiden ehkäisemistä myöhemmässä hitsauksessa."
  ],
  "practiceGallery": [
    "Gouging and penetrant testing",
    "Ауа-доғалық жону және капиллярлық бақылау",
    "Hiilikaaritalttaus ja tunkeumanestetarkastus"
  ],
  "practiceStages": [
    "Gouging → surface preparation → penetrant testing (PT) → review of indications and causes",
    "Ауа-доғалық жону → бетті дайындау → капиллярлық бақылау (PT) → белгілер мен себептерді талдау",
    "Hiilikaaritalttaus → pinnan valmistelu → tunkeumanestetarkastus (PT) → näyttämien ja syiden arviointi"
  ],
  "galleryNote": [
    "Illustrative materials, including generated images and external references. Visual appearance alone does not establish acceptance or confirm the welding process.",
    "Танысуға арналған материалдар, оның ішінде жасанды түрде жасалған суреттер мен сыртқы үлгілер. Сыртқы көрініс қабылдау критерийлеріне сәйкестікті немесе дәнекерлеу әдісін өздігінен растамайды.",
    "Havainnollistavaa aineistoa, mukaan lukien generoidut kuvat ja ulkoiset esimerkit. Ulkonäkö yksin ei osoita hyväksymiskriteerien täyttymistä eikä vahvista hitsausprosessia."
  ]
});

Object.assign(strings, {
  "regYes": [
    "Yes",
    "Иә",
    "Kyllä"
  ],
  "regNo": [
    "No",
    "Жоқ",
    "Ei"
  ],
  "regGroupContact": [
    "Contact details",
    "Жеке деректер",
    "Yhteystiedot"
  ],
  "regName": [
    "Full name",
    "Т.А.Ә.",
    "Koko nimi"
  ],
  "regEmail": [
    "Email",
    "Электрондық пошта",
    "Sähköposti"
  ],
  "regGroupSkills": [
    "Professional skills",
    "Кәсіби дағдылар",
    "Ammattitaito"
  ],
  "regMethods": [
    "MIG/MAG welding processes",
    "MIG/MAG дәнекерлеу әдістері",
    "MIG/MAG-hitsausprosessit"
  ],
  "regSolid": [
    "Solid wire",
    "Тұтас сым",
    "Umpilanka"
  ],
  "regFlux": [
    "Flux-cored wire",
    "Ұнтақты сым",
    "Täytelanka"
  ],
  "regMulti": [
    "Select one or both processes.",
    "Екі әдісті де таңдауға болады.",
    "Voit valita molemmat prosessit."
  ],
  "regGouging": [
    "Gouging experience",
    "Доғалық жону тәжірибесі",
    "Talttauskokemus"
  ],
  "regYears": [
    "Welding experience, years",
    "Дәнекерлеуші тәжірибесі, жыл",
    "Hitsauskokemus, vuotta"
  ],
  "regEmployer": [
    "Most recent employer",
    "Соңғы жұмыс орны",
    "Viimeisin työnantaja"
  ],
  "regGroupExtra": [
    "Additional details",
    "Қосымша мәліметтер",
    "Lisätiedot"
  ],
  "regLicense": [
    "Driving licence",
    "Жүргізуші куәлігі",
    "Ajokortti"
  ],
  "regPrivate": [
    "Family details are for discussing relocation support only, not selection. Optional in this mock-up.",
    "Отбасы туралы мәліметтер тек бейімделуді талқылауға арналған, іріктеуге емес. Макетте міндетті емес.",
    "Perhetiedot ovat vain muuttoon liittyvän tuen keskustelua varten, eivät valintaa. Luonnoksessa vapaaehtoisia."
  ],
  "regMarital": [
    "Marital status",
    "Отбасы жағдайы",
    "Siviilisääty"
  ],
  "regSingle": [
    "Single",
    "Некеде емес",
    "Naimaton"
  ],
  "regMarried": [
    "Married",
    "Некеде",
    "Naimisissa"
  ],
  "regChildren": [
    "Children",
    "Балалары бар",
    "Lapsia"
  ],
  "regPreviewTitle": [
    "Choose a registration layout",
    "Тіркелу дизайнын таңдаңыз",
    "Valitse ilmoittautumislomakkeen asettelu"
  ],
  "regPreviewHint": [
    "Five layouts of the same form. No data is stored or sent. Use fictional details.",
    "Бір пішіннің бес нұсқасы. Деректер сақталмайды және жіберілмейді. Ойдан шығарылған деректерді қолданыңыз.",
    "Viisi saman lomakkeen asettelua. Tietoja ei tallenneta eikä lähetetä. Käytä kuvitteellisia tietoja."
  ],
  "regLayouta": [
    "Classic",
    "Классикалық",
    "Klassinen"
  ],
  "regLayoutb": [
    "Cards",
    "Карточкалар",
    "Kortit"
  ],
  "regLayoutc": [
    "Step by step",
    "Қадам бойынша",
    "Vaiheittain"
  ],
  "regLayoutd": [
    "Technical sheet",
    "Техкарта",
    "Tekninen lomake"
  ],
  "regLayoute": [
    "Dark",
    "Қараңғы",
    "Tumma"
  ],
  "regTitle": [
    "Assessment registration",
    "Сынаққа тіркелу",
    "Ilmoittautuminen arviointiin"
  ],
  "regIntro": [
    "Complete the international project participant form.",
    "Халықаралық жоба қатысушысының сауалнамасын толтырыңыз.",
    "Täytä kansainvälisen hankkeen osallistujalomake."
  ],
  "regRequired": [
    "Required fields",
    "Міндетті өрістер",
    "Pakolliset kentät"
  ],
  "regDemoOnly": [
    "Demo, no submission",
    "Демо, жіберілмейді",
    "Demo, ei lähetystä"
  ],
  "regBack": [
    "Back",
    "Артқа",
    "Takaisin"
  ],
  "regNext": [
    "Next",
    "Келесі",
    "Seuraava"
  ],
  "regSubmit": [
    "Register",
    "Тіркелу",
    "Ilmoittaudu"
  ]
});
Object.assign(strings, {
  "regStepWord": [
    "Step",
    "Қадам",
    "Vaihe"
  ],
  "regProgress": [
    "Registration progress",
    "Тіркелу барысы",
    "Ilmoittautumisen eteneminen"
  ],
  "regFamilyLater": [
    "Marital status and children are discussed separately during relocation support after successful selection. These details are not part of the application.",
    "Отбасы жағдайы мен балалар туралы мәліметтер іріктеуден сәтті өткеннен кейін бейімделу кезеңінде бөлек талқыланады. Бұл деректер өтінімге кірмейді.",
    "Siviilisääty ja lapset käsitellään erikseen muuttoon liittyvässä perehdytyksessä valinnan jälkeen. Tiedot eivät kuulu hakemukseen."
  ],
  "regReviewTitle": [
    "Review your application",
    "Өтінімді тексеріңіз",
    "Tarkista hakemus"
  ],
  "regPrivacy": [
    "The site does not store the entered details. The button opens WhatsApp with a prepared message. It is sent only after you confirm in WhatsApp.",
    "Сайт енгізілген деректерді сақтамайды. Батырма дайын хабарламасы бар WhatsApp-ты ашады. Хабарлама WhatsApp-та растағаннан кейін ғана жіберіледі.",
    "Sivusto ei tallenna syötettyjä tietoja. Painike avaa WhatsAppin valmiilla viestillä. Viesti lähetetään vasta, kun vahvistat sen WhatsAppissa."
  ],
  "regMethods": [
    "MAG welding processes",
    "MAG дәнекерлеу әдістері",
    "MAG-hitsausprosessit"
  ],
  "regIntro": [
    "Complete the participant form for the FINDAR and CC MASTERS international project.",
    "FINDAR және CC MASTERS халықаралық жобасының қатысушы сауалнамасын толтырыңыз.",
    "Täytä FINDARin ja CC MASTERSin kansainvälisen hankkeen osallistujalomake."
  ],
  "regGroupExtra": [
    "Additional details",
    "Қосымша мәліметтер",
    "Lisätiedot"
  ],
  "regSubmit": [
    "Open application in WhatsApp",
    "Өтінімді WhatsApp-та ашу",
    "Avaa hakemus WhatsAppissa"
  ],
  "regNoScript": [
    "Enable JavaScript for step-by-step registration. You can also contact the centre using WhatsApp above.",
    "Қадамдық тіркелу үшін JavaScript-ті қосыңыз. Жоғарыдағы WhatsApp арқылы орталықпен байланысуға болады.",
    "Ota JavaScript käyttöön vaiheittaista ilmoittautumista varten. Voit myös ottaa yhteyttä yllä olevan WhatsApp-linkin kautta."
  ],
  "regStart": [
    "Register for assessment",
    "Сынаққа жазылу",
    "Ilmoittaudu arviointiin"
  ]
});
Object.assign(strings, {
  "newContactTitle": [
    "Register for assessment",
    "Сынаққа жазылу",
    "Ilmoittaudu arviointiin"
  ],
  "newContactIntro": [
    "Complete the form in three steps. Your participant code and selected task will automatically be included in the prepared message to FINDAR.",
    "Сауалнаманы үш қадамда толтырыңыз. Қатысушы коды мен таңдалған тапсырма FINDAR-ға арналған дайын хабарламаға автоматты түрде қосылады.",
    "Täytä lomake kolmessa vaiheessa. Osallistujakoodi ja valittu tehtävä lisätään automaattisesti FINDARille osoitettuun viestiin."
  ],
  "regGeneralContact": [
    "Other questions — contact FINDAR",
    "Басқа сұрақтар — FINDAR-мен байланысу",
    "Muut kysymykset — ota yhteyttä FINDARiin"
  ],
  "regSubmit": [
    "Continue to WhatsApp",
    "WhatsApp-қа өту",
    "Siirry WhatsAppiin"
  ],
  "regReviewTitle": [
    "Your WhatsApp application",
    "WhatsApp-тағы өтініміңіз",
    "Hakemuksesi WhatsAppissa"
  ],
  "regIntro": [
    "Complete your application for the FINDAR and CC MASTERS international project.",
    "FINDAR және CC MASTERS халықаралық жобасының қатысушы сауалнамасын толтырыңыз.",
    "Täytä FINDARin ja CC MASTERSin kansainvälisen hankkeen hakemus."
  ],
  "regPrivacy": [
    "Review the message. After opening WhatsApp, tap Send. The site does not store your application or send the message automatically.",
    "Хабарламаны тексеріңіз. WhatsApp ашылған соң «Жіберу» батырмасын басыңыз. Сайт өтінімді сақтамайды және хабарламаны өзі жібермейді.",
    "Tarkista viesti. Avaa WhatsApp ja paina Lähetä. Sivusto ei tallenna hakemusta eikä lähetä viestiä automaattisesti."
  ],
  "regNoScript": [
    "Enable JavaScript to register. For other questions, use the WhatsApp link above.",
    "Тіркелу үшін JavaScript-ті қосыңыз. Басқа сұрақтар үшін жоғарыдағы WhatsApp сілтемесін пайдаланыңыз.",
    "Ota JavaScript käyttöön ilmoittautumista varten. Muissa kysymyksissä käytä yllä olevaa WhatsApp-linkkiä."
  ],
  "taskAction": [
    "Register with this task",
    "Осы тапсырмамен тіркелу",
    "Ilmoittaudu tällä tehtävällä"
  ]
});
Object.assign(strings, {
  "taskEmptyTitle": [
    "Choose a welding process and weld type",
    "Дәнекерлеу әдісі мен жік түрін таңдаңыз",
    "Valitse hitsausprosessi ja hitsityyppi"
  ],
  "taskEmptyHint": [
    "The diagram appears after both options are selected.",
    "Екі параметр таңдалғаннан кейін сызба көрсетіледі.",
    "Piirros tulee näkyviin, kun molemmat valinnat on tehty."
  ],
  "regChooseTask": [
    "Choose a task (optional)",
    "Тапсырманы таңдау (міндетті емес)",
    "Valitse tehtävä (valinnainen)"
  ],
  "newContactIntro": [
    "Complete the form in three steps. The participant code and, if selected, the task will be included in the prepared message to FINDAR.",
    "Сауалнаманы үш қадамда толтырыңыз. Қатысушы коды және таңдалған болса, тапсырма FINDAR-ға арналған дайын хабарламаға қосылады.",
    "Täytä lomake kolmessa vaiheessa. Osallistujakoodi ja mahdollisesti valittu tehtävä lisätään FINDARille osoitettuun viestiin."
  ]
});
Object.assign(strings, {"heroRegisterGold":["Register for assessment","Сынаққа жазылу","Ilmoittaudu arviointiin"],"practiceNav":["Practice","Практика","Harjoittelu"]});
Object.assign(strings, {"commandMenu":["Menu","Мәзір","Valikko"],"commandHeroIntro":["Practical assessment and professional training of welders against international standards.","Халықаралық стандарттар бойынша дәнекерлеушілерді практикалық сынау және кәсіби даярлау.","Hitsaajien käytännön arviointi ja ammatillinen koulutus kansainvälisten standardien mukaisesti."],"commandHeroTitle":["Assessment and training","Бағалау және даярлау","Arviointi ja koulutus"],"commandHeroWelders":["of welders","дәнекерлеушілерді","hitsaajille"],"commandWhatsApp":["Contact on WhatsApp","WhatsApp-қа жазу","Ota yhteyttä WhatsAppissa"],"commandQuick":["Choose an assessment task","Сынақ тапсырмасын таңдаңыз","Valitse arviointitehtävä"],"commandOptional":["Optional","Қалауыңызша","Valinnainen"],"commandViewTask":["Open simulator","Симуляторды ашу","Avaa simulaattori"],"commandCopy":["Copy code","Кодты көшіру","Kopioi koodi"]});
Object.assign(strings, {"regIntro":["Complete the participant form for the international project.","Халықаралық жоба қатысушысының сауалнамасын толтырыңыз.","Täytä kansainvälisen hankkeen osallistujalomake."],"taskIntroNew":["The practical assessment is the first selection stage of the international project. Candidates weld a joint to a work order; sample quality, compliance with technical requirements and practical skills are then evaluated. The project covers MAG processes 135 and 136 in position PF.","Практикалық сынақ — халықаралық жобаның іріктеу кезеңі. Үміткер тапсырмаға сәйкес қосылысты дәнекерлейді; үлгінің сапасы, техникалық талаптарға сәйкестігі және практикалық дағдылары бағаланады. Жоба PF қалпындағы MAG 135 және 136 әдістерін қамтиды.","Käytännön koe on kansainvälisen hankkeen ensimmäinen valintavaihe. Hakija hitsaa liitoksen tehtävän mukaan; koekappaleen laatu, teknisten vaatimusten täyttyminen ja käytännön osaaminen arvioidaan. Hankkeessa käytetään MAG-prosesseja 135 ja 136 PF-asennossa."],"newContactIntro":["Complete the form in three steps. Your participant code and, if selected, the task will be included in the prepared message.","Сауалнаманы үш қадамда толтырыңыз. Қатысушы коды және таңдалған болса, тапсырма дайын хабарламаға қосылады.","Täytä lomake kolmessa vaiheessa. Osallistujakoodi ja mahdollisesti valittu tehtävä lisätään valmiiseen viestiin."],"regGeneralContact":["Other questions — contact us","Басқа сұрақтар — бізбен байланысу","Muut kysymykset — ota yhteyttä"]});
Object.assign(strings, {"consentTitle":["Consent to personal data processing","Дербес деректерді өңдеуге келісім","Suostumus henkilötietojen käsittelyyn"],"consentPreview":["Test version: use fictional details. Operator identification and final consent terms will be confirmed before launch.","Сынақ нұсқасы: ойдан шығарылған деректерді пайдаланыңыз. Оператор деректемелері мен келісімнің соңғы шарттары іске қосылғанға дейін бекітіледі.","Testiversio: käytä kuvitteellisia tietoja. Rekisterinpitäjän tiedot ja lopulliset ehdot vahvistetaan ennen julkaisua."],"consentDetails":["Consent terms (draft)","Келісім шарттары (жоба)","Suostumusehdot (luonnos)"],"consentText":["Proposed operator: FINDAR sole proprietor. Purpose: reviewing the application, contacting the candidate and arranging the assessment. Data: name, email, welding processes, gouging experience, years of experience, most recent employer, driving licence status, participant code and selected task (if any). Consent lasts until the stated purpose is achieved. Opening WhatsApp transfers the data to WhatsApp to prepare the message; cross-border processing may occur. No public disclosure is intended. Further transfer to the Finnish partner for selection requires separate arrangements. Consent may be withdrawn by notifying the operator; after sending the application, reply in the chat. The website does not store applications on a server.","Болжамды оператор — FINDAR ЖК. Мақсаты: өтінімді қарау, үміткермен байланысу және сынақты ұйымдастыру. Деректер: аты-жөні, email, дәнекерлеу әдістері, доғалық жону тәжірибесі, еңбек өтілі, соңғы жұмыс орны, жүргізуші куәлігінің болуы, қатысушы коды және таңдалған тапсырма (бар болса). Келісім көрсетілген мақсатқа жеткенге дейін қолданылады. WhatsApp ашылғанда хабарламаны қалыптастыру үшін деректер WhatsApp сервисіне беріледі; трансшекаралық өңдеу мүмкін. Жария тарату көзделмеген. Финляндиядағы серіктеске кейінгі іріктеу үшін беру бөлек келісуді қажет етеді. Операторға хабарлап келісімді қайтарып алуға болады; өтінім жіберілгеннен кейін чатта жауап беріңіз. Сайт өтінімді серверде сақтамайды.","Suunniteltu rekisterinpitäjä: FINDAR-yksityisyrittäjä. Tarkoitus: hakemuksen käsittely, yhteydenotto ja arvioinnin järjestäminen. Tiedot: nimi, sähköposti, hitsausprosessit, talttauskokemus, työkokemus vuosina, viimeisin työnantaja, ajokorttitieto, osallistujakoodi ja valittu tehtävä (jos valittu). Suostumus on voimassa tarkoituksen täyttymiseen asti. WhatsAppin avaaminen siirtää tiedot palveluun viestin muodostamista varten; rajat ylittävä käsittely on mahdollista. Julkista levittämistä ei ole tarkoitus tehdä. Siirto suomalaiselle kumppanille jatkovalintaa varten edellyttää erillistä sopimista. Suostumus voidaan peruuttaa ilmoittamalla rekisterinpitäjälle; hakemuksen lähettämisen jälkeen vastaamalla keskusteluun. Sivusto ei tallenna hakemusta palvelimelle."],"consentCheck":["I have read the terms and consent to collecting, processing and transmitting the stated data through WhatsApp to review my application.","Шарттармен таныстым және өтінімді қарау үшін көрсетілген деректерді жинауға, өңдеуге және WhatsApp арқылы беруге келісемін.","Olen lukenut ehdot ja suostun tietojen keräämiseen, käsittelyyn ja siirtämiseen WhatsAppin kautta hakemuksen käsittelyä varten."],"consentMessage":["Data processing consent","Деректерді өңдеуге келісім","Suostumus tietojen käsittelyyn"],"consentConfirmed":["Confirmed","Расталды","Vahvistettu"],"consentRequired":["Confirm consent to continue.","Жалғастыру үшін келісімді растаңыз.","Vahvista suostumus jatkaaksesi."],"regNoScript":["Enable JavaScript to register.","Тіркелу үшін JavaScript-ті қосыңыз.","Ota JavaScript käyttöön ilmoittautumista varten."]});
const dynamic = {
  taskNotSelected: ['Не выбрано','Not selected','Таңдалмаған','Ei valittu'],
  taskGenericCTA: ['Записаться на тестирование','Register for assessment','Сынаққа жазылу','Ilmoittaudu arviointiin'],
  title: ['FINDAR — Центр оценки и подготовки сварщиков', 'FINDAR — Welder assessment and training centre', 'FINDAR — Дәнекерлеушілерді бағалау және даярлау орталығы', 'FINDAR — Hitsaajien arviointi- ja koulutuskeskus'],
  process135: ['MAG, сплошная проволока', 'MAG, solid wire', 'MAG, тұтас сым', 'MAG, umpilanka'],
  process136: ['MAG, порошковая проволока', 'MAG, flux-cored wire', 'MAG, ұнтақты сым', 'MAG, täytelanka'],
  millimetres: ['мм', 'mm', 'мм', 'mm'],
  diagramAlt: ['Учебная схема', 'Training diagram', 'Оқу сызбасы', 'Harjoituspiirros'],
  shareDone: ['Ссылка скопирована', 'Work order link copied', 'Сілтеме көшірілді', 'Tehtävälinkki kopioitu'],
  shareManual: ['Скопируйте ссылку из поля.', 'Copy the link from the field.', 'Сілтемені өрістен көшіріңіз.', 'Kopioi linkki kentästä.'],
  codeDone: ['Код скопирован', 'Code copied', 'Код көшірілді', 'Koodi kopioitu'],
  codeManual: ['Выделите и скопируйте код.', 'Select and copy the code.', 'Кодты белгілеп, көшіріңіз.', 'Valitse ja kopioi koodi.'],
  message: [
    'Здравствуйте! Хочу обсудить практическое испытание FINDAR.',
    'Hello! I would like to discuss the FINDAR practical assessment.',
    'Сәлеметсіз бе! FINDAR практикалық сынағын талқылағым келеді.',
    'Hei! Haluaisin keskustella FINDARin käytännön arvioinnista.',
  ],
};

const languages = ['ru', 'en', 'kk', 'fi', ...Object.keys(window.FINDAR_LOCALES || {})];
const sheets = new Map([
  ['135-bw', 'welding-position-bw-pf.png'],
  ['135-fw', 'welding-position-fw-pf.png'],
  ['136-bw', 'welding-position-bw-pf-bs.png'],
  ['136-fw', 'welding-position-fw-pf-ml.png'],
]);
const form = document.querySelector('#task-controls');
const figure = document.querySelector('#diagram');
const imageFrame = figure.querySelector('.task-image');
const imageStatus = document.querySelector('#diagram-status');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const originalStrings = new Map();
let language = readPreference('findarLang', 'localStorage');
if (!languages.includes(language)) language = 'ru';
let state = stateFromUrl();
let renderedSheet = '135-bw';
let imageRevision = 0;
let pendingImage = null;
const code = window.getFindarParticipantCode();

document.querySelectorAll('[data-copy], [data-aria]').forEach(element => {
  const key = element.dataset.copy || element.dataset.aria;
  originalStrings.set(key, element.dataset.copy ? element.textContent : element.getAttribute('aria-label'));
});

function readPreference(key, storage) {
  try { return window[storage].getItem(key); } catch { return null; }
}

function savePreference(key, value, storage) {
  try { window[storage].setItem(key, value); } catch { /* Preferences remain usable in this tab. */ }
}

function stateFromUrl() {
  const query = new URL(location.href).searchParams;
  const method = query.get('method');
  const joint = query.get('joint')?.toLowerCase();
  return {method: ['135','136'].includes(method) ? method : '', joint: ['bw','fw'].includes(joint) ? joint : ''};
}

function taskUrl(includeAnchor = false) {
  const url = new URL(location.href);
  if (state.method) url.searchParams.set('method', state.method); else url.searchParams.delete('method');
  if (state.joint) url.searchParams.set('joint', state.joint); else url.searchParams.delete('joint');
  if (includeAnchor) url.hash = 'task';
  return url;
}

function text(key) {
  const extra = window.FINDAR_LOCALES?.[language];
  if (extra) return extra[key] ?? dynamic[key]?.[1] ?? strings[key]?.[0] ?? originalStrings.get(key);
  const index = languages.indexOf(language);
  if (dynamic[key]) return dynamic[key][index];
  return index === 0 ? originalStrings.get(key) : strings[key]?.[index - 1] || originalStrings.get(key);
}

function updateCopy() {
  document.documentElement.lang = language;
  document.title = text('title');
  document.querySelectorAll('[data-copy]').forEach(element => { element.textContent = text(element.dataset.copy); });
  document.querySelectorAll('[data-aria]').forEach(element => element.setAttribute('aria-label', text(element.dataset.aria)));
  document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  const select = document.querySelector('#site-language');
  if (select) select.value = language;
  document.querySelectorAll('.copy-status').forEach(status => { status.textContent = ''; });
}

function hasTask() { return sheets.has(state.method + '-' + state.joint); }
function codeLabel() {
  return hasTask() ? state.method + ' · ' + state.joint.toUpperCase() + ' · PF' : text('taskNotSelected');
}

function updateBrief() {
  const values = {
    'task-code': codeLabel(),
    'method-code': state.method || '-',
    'method-description': state.method ? text('process' + state.method) : '-',
    'joint-code': state.joint ? state.joint.toUpperCase() : '-',
    'joint-description': state.joint ? text(state.joint === 'bw' ? 'jointBw' : 'jointFw') : '-',
  };
  Object.entries(values).forEach(([key, value]) => {
    document.querySelectorAll('[data-' + key + ']').forEach(element => { element.textContent = value; });
  });
  form.querySelectorAll('input[name=method],input[name=joint]').forEach(input => { input.checked = input.value === state[input.name]; });
  const complete = hasTask();
  document.querySelector('#task-empty').hidden = complete;
  figure.hidden = !complete;
  document.querySelector('.sheet-details').hidden = !complete;
  document.querySelector('.view-switch').hidden = !complete;
  document.querySelector('#copy-link').hidden = !complete;
  document.querySelector('[data-copy=taskAction]').textContent = text(complete ? 'taskAction' : 'taskGenericCTA');
  const current = document.querySelector('#task-picture');
  if (renderedSheet === state.method + '-' + state.joint) {
    current.alt = text('diagramAlt') + ' ' + codeLabel();
  }
}

async function updateIllustration() {
  const key = state.method + '-' + state.joint;
  const revision = ++imageRevision;
  const current = document.querySelector('#task-picture');
  pendingImage?.remove();
  pendingImage = null;
  imageStatus.hidden = true;
  if (!hasTask()) {
    current.hidden = true;
    imageFrame.removeAttribute('aria-busy');
    return;
  }
  if (key === renderedSheet) {
    current.hidden = false;
    imageFrame.removeAttribute('aria-busy');
    return;
  }
  imageFrame.setAttribute('aria-busy', 'true');
  const image = new Image();
  image.width = 1302;
  image.height = 868;
  image.decoding = 'async';
  image.src = 'assets/' + sheets.get(key);
  try {
    await image.decode();
  } catch {
    if (revision !== imageRevision) return;
    current.hidden = true;
    imageStatus.hidden = false;
    imageFrame.removeAttribute('aria-busy');
    return;
  }
  if (revision !== imageRevision) return;

  image.alt = '';
  image.className = 'incoming';
  imageFrame.append(image);
  pendingImage = image;
  if (!reducedMotion.matches && image.animate && !current.hidden) {
    const transition = image.animate([{opacity: 0}, {opacity: 1}], {duration: 220, easing: 'ease-out'});
    await transition.finished.catch(() => {});
  }
  if (revision !== imageRevision) return;
  current.replaceWith(image);
  image.id = 'task-picture';
  image.className = '';
  image.alt = text('diagramAlt') + ' ' + codeLabel();
  pendingImage = null;
  renderedSheet = key;
  imageFrame.removeAttribute('aria-busy');
}

function highlightDetails(previous) {
  if (reducedMotion.matches) return;
  const changed = previous.method !== state.method ? '[data-method-description], [data-task-code]' : '[data-task-code]';
  document.querySelectorAll('.task-sheet ' + changed.replaceAll(', ', ', .task-sheet ')).forEach(element => {
    element.getAnimations?.().forEach(animation => animation.cancel());
    element.animate?.([{opacity: .55}, {opacity: 1}], {duration: 210, easing: 'ease-out'});
  });
}

form.addEventListener('change', () => {
  const previous = state;
  state = {method: form.elements.method.value, joint: form.elements.joint.value};
  history.replaceState(null, '', taskUrl());
  document.querySelector('#share-fallback').hidden = true;
  document.querySelector('#share-status').textContent = '';
  updateBrief();
  updateIllustration();
  highlightDetails(previous);
});

addEventListener('popstate', () => {
  state = stateFromUrl();
  document.querySelector('#share-fallback').hidden = true;
  document.querySelector('#share-status').textContent = '';
  updateBrief();
  updateIllustration();
});

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
  figure.dataset.mode = button.dataset.view;
  document.querySelector('#diagram-notes').hidden = button.dataset.view !== 'labels';
  document.querySelectorAll('[data-view]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
}));

function changeLanguage(value) {
  if (!languages.includes(value)) return;
  language = value;
  savePreference('findarLang', language, 'localStorage');
  updateCopy();
  updateBrief();
  document.dispatchEvent(new CustomEvent('findar:languagechange', { detail: language }));
}
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => changeLanguage(button.dataset.language)));
document.querySelector('#site-language')?.addEventListener('change', event => changeLanguage(event.target.value));

async function copyLink() {
  const status = document.querySelector('#share-status');
  const input = document.querySelector('#share-fallback');
  const value = taskUrl(true).href;
  input.hidden = true;
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = text('shareDone');
  } catch {
    input.value = value;
    input.hidden = false;
    status.textContent = text('shareManual');
  }
}

document.querySelector('#copy-link').addEventListener('click', copyLink);

if ('IntersectionObserver' in window) {
  const marks = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-current', entry.isIntersecting));
  }, {threshold: .32});
  document.querySelectorAll('.steps li, .handoff').forEach(element => marks.observe(element));
}

updateCopy();
updateBrief();
updateIllustration();

// Native horizontal galleries, independent of the task selector.
document.querySelectorAll('[data-gallery]').forEach(gallery => {
  const track = gallery.querySelector('.five-gallery-track');
  const controls = gallery.querySelector('.five-gallery-controls');
  const buttons = [...controls.querySelectorAll('button')];
  controls.hidden = false;
  const sync = () => {
    buttons[0].disabled = track.scrollLeft <= 2;
    buttons[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    const card = track.querySelector('figure');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({left:Number(button.dataset.galleryStep)*(card.getBoundingClientRect().width+gap),behavior:reducedMotion.matches?'auto':'smooth'});
  }));
  track.addEventListener('scroll',sync,{passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(sync).observe(track); else window.addEventListener('resize',sync);
  sync();
});


// Single registration wizard and international WhatsApp template (variant 03).
(() => {
 const panel=document.querySelector('#registration-form');if(!panel)return;
 const groups=[...panel.querySelectorAll('[data-reg-step]')],progress=panel.querySelector('.reg-stepbar'),footer=panel.querySelector('.reg-footer');
 const back=panel.querySelector('.reg-back'),next=panel.querySelector('.reg-next'),submit=panel.querySelector('.reg-submit'),status=panel.querySelector('.reg-status'),summary=panel.querySelector('#registration-summary'),stamp=panel.querySelector('#registration-stamp'),processes=[...panel.querySelectorAll('[name=process]')],stepNumber=panel.querySelector('#registration-step-number');
 let step=0;
 const consent=panel.querySelector('#data-consent');const consentState=panel.querySelector('#reg-consent-state');
 const consentVersion='draft-2026-12-07';let consentAt=null;
 const messages={
  ru:{method:'Выберите хотя бы один метод сварки.',empty:'Заполните это поле.',intro:'Добрый день! Хочу пройти практическое испытание в рамках вашего международного проекта.',person:'О кандидате',skills:'Квалификация и опыт',task:'Выбранное задание',end:'Буду благодарен за информацию о следующих этапах.',sent:'Откроется WhatsApp. Проверьте и отправьте сообщение.',code:'Код участника',name:'ФИО',email:'Email',methods:'Методы сварки',years:'Опыт работы, лет',gouging:'Строжка (Gouging)',license:'Водительское удостоверение',employer:'Последнее место работы',none:'-'},
  en:{method:'Select at least one welding process.',empty:'Complete this field.',intro:'Hello! I would like to take a practical assessment as part of your international project.',person:'About the candidate',skills:'Qualifications and experience',task:'Selected task',end:'I would appreciate information about the next steps.',sent:'WhatsApp will open. Review and send the message.',code:'Participant code',name:'Full name',email:'Email',methods:'Welding processes',years:'Experience, years',gouging:'Gouging',license:'Driving licence',employer:'Most recent employer',none:'-'},
  kk:{method:'Кемінде бір дәнекерлеу әдісін таңдаңыз.',empty:'Бұл өрісті толтырыңыз.',intro:'Сәлеметсіз бе! Халықаралық жобаңыз аясында практикалық сынақтан өткім келеді.',person:'Үміткер туралы',skills:'Біліктілік және тәжірибе',task:'Таңдалған тапсырма',end:'Келесі кезеңдер туралы ақпарат берсеңіз, алғысымды білдіремін.',sent:'WhatsApp ашылады. Хабарламаны тексеріп, жіберіңіз.',code:'Қатысушы коды',name:'Т.А.Ә.',email:'Email',methods:'Дәнекерлеу әдістері',years:'Тәжірибе, жыл',gouging:'Доғалық жону (Gouging)',license:'Жүргізуші куәлігі',employer:'Соңғы жұмыс орны',none:'-'},
  fi:{method:'Valitse vähintään yksi hitsausprosessi.',empty:'Täytä tämä kenttä.',intro:'Hei! Haluaisin osallistua kansainvälisen hankkeenne käytännön arviointiin.',person:'Hakijan tiedot',skills:'Pätevyys ja kokemus',task:'Valittu tehtävä',end:'Olisin kiitollinen tiedosta seuraavista vaiheista.',sent:'WhatsApp avautuu. Tarkista ja lähetä viesti.',code:'Osallistujakoodi',name:'Koko nimi',email:'Email',methods:'Hitsausprosessit',years:'Kokemus, vuotta',gouging:'Talttaus (Gouging)',license:'Ajokortti',employer:'Viimeisin työnantaja',none:'-'}
 };
 const words=()=>{
  const locale=document.documentElement.lang;
  if(messages[locale]) return messages[locale];
  const e=window.FINDAR_LOCALES?.[locale];if(!e)return messages.ru;
  return {method:e.waMethod,empty:e.waEmpty,intro:e.waIntro,person:e.waPerson,skills:e.waSkills,task:e.waTask,end:e.waEnd,sent:e.waSent,code:e.contactCode,name:e.regName,email:e.regEmail,methods:e.regMethods,years:e.regYears,gouging:e.regGouging,license:e.regLicense,employer:e.regEmployer,none:'-'};
 };
 const val=name=>String(panel.elements.namedItem(name)?.value??'').trim().replace(/\s+/g,' ');
 const choice=name=>val(name)==='yes'?text('regYes'):val(name)==='no'?text('regNo'):words().none;
 function lines(){
  const w=words();const field=(label,value)=>[false,'- '+label+': '+(value||w.none)];
  const methods=processes.filter(p=>p.checked).map(p=>p.value).join(', ');
  const result = [[true,'FINDAR - CC MASTERS'],[false,''],[false,w.intro],[false,''],[true,w.code+': '+code],[false,''],[true,w.person],field(w.name,val('fullname')),field(w.email,val('email')),[false,''],[true,w.skills],field(w.methods,methods?'MAG '+methods:''),field(w.years,val('years')),field(w.gouging,choice('gouging')),field(w.license,choice('license')),field(w.employer,val('employer'))];
  if (hasTask()) result.push([false,''],[true,w.task],[true,state.method+' - '+state.joint.toUpperCase()+' - PF'],[false,text(state.joint==='bw'?'jointBw':'jointFw')+' - '+text('stripPosition')]);
  const booking=window.FINDAR_REQUESTED_SLOT;
  if(booking&&/^\d{4}-\d{2}-\d{2}$/.test(booking.date)&&['09:00','11:00','14:00'].includes(booking.time)){
    const labels={ru:'Желаемая дата и время (требует подтверждения)',en:'Requested date and time (subject to confirmation)',kk:'Қалаған күн мен уақыт (растау қажет)',fi:'Toivottu aika (vahvistettava)',de:'Wunschtermin (Bestätigung erforderlich)',uz:'Istalgan sana va vaqt (tasdiqlanishi kerak)',sv:'Önskad tid (kräver bekräftelse)',da:'Ønsket tid (kræver bekræftelse)',nb:'Ønsket tid (krever bekreftelse)',hi:'वांछित तारीख और समय (पुष्टि आवश्यक)'};
    result.push([false,''],field(labels[document.documentElement.lang]||labels.en,booking.date+' '+booking.time+' UTC+5'));
  }
  if(consent?.checked&&consentAt)result.push([false,''],[true,text('consentMessage')+': '+text('consentConfirmed')],[false,'Consent version: '+consentVersion],[false,'UTC: '+consentAt]);
  result.push([false,''],[false,w.end]); return result;
 }
 function message(){return lines().map(([bold,line])=>bold?'*'+line+'*':line).join('\n')}
 function review(){if(consentState)consentState.textContent=consent?.checked&&consentAt?text('consentConfirmed')+' · '+consentVersion:'-';summary.replaceChildren();for(const [bold,line] of lines()){const el=document.createElement(bold?'strong':'span');el.textContent=line||'\u00a0';summary.append(el)}}
 function invalidField(group){
  if(consent&&group.contains(consent))consent.setCustomValidity(consent.checked&&consentAt?'':text('consentRequired'));
  if(group.contains(processes[0]))processes[0].setCustomValidity(processes.some(i=>i.checked)?'':words().method);
  for(const field of group.querySelectorAll('input')){if(field.type==='text')field.setCustomValidity(field.value.trim()?'':words().empty);if(!field.checkValidity())return field}return null;
 }
 function validate(group){const invalid=invalidField(group);if(!invalid)return true;invalid.reportValidity();return false}
 function render(moveFocus=false){
  groups.forEach((g,i)=>g.hidden=i!==step);progress.hidden=false;progress.querySelector('progress').value=step+1;stepNumber.textContent=step+1;
  [...progress.querySelectorAll('div span')].forEach((el,i)=>{el.classList.toggle('current',i===step);if(i===step)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});
  stamp.hidden=step===2;back.hidden=step===0;next.hidden=step===2;submit.hidden=step!==2;submit.disabled=step!==2||!consent?.checked||!consentAt;status.textContent='';
  if(step===2)review();if(moveFocus){groups[step].querySelector('h4')?.focus({preventScroll:true});progress.scrollIntoView({behavior:'auto',block:'nearest'})}
 }
 consent?.addEventListener('change',()=>{consentAt=consent.checked?new Date().toISOString():null;consent.setCustomValidity('');if(step===2){submit.disabled=!consentAt;review()}});
 panel.addEventListener('input',e=>{if(e.target instanceof HTMLInputElement)e.target.setCustomValidity('');if(step===2)review()});
 processes.forEach(p=>p.addEventListener('change',()=>processes[0].setCustomValidity('')));
 panel.addEventListener('change',()=>{if(step===2)review()});
 back.addEventListener('click',()=>{step=Math.max(0,step-1);render(true)});
 const advance=()=>{if(validate(groups[step])){step=Math.min(2,step+1);render(true)}};
 next.addEventListener('click',advance);
 panel.addEventListener('submit',e=>{
  e.preventDefault();if(step<2){advance();return}
  if(!consent||!consent.checked||!consentAt){step=0;render(true);consent?.reportValidity();return}
  for(let i=0;i<groups.length;i++){const invalid=invalidField(groups[i]);if(invalid){step=i;render(true);invalid.reportValidity();return}}
  review();status.textContent=words().sent;window.location.assign('https://wa.me/77017170111?text='+encodeURIComponent(message()));
 });
 document.addEventListener('findar:languagechange',()=>{processes[0].setCustomValidity('');if(step===2)review()});
 document.addEventListener('findar:bookingchange',()=>{if(step===2)review()});
 document.querySelector('#task-controls')?.addEventListener('change',()=>{if(step===2)review()});
 window.addEventListener('popstate',()=>{if(step===2)review()});
 document.querySelector('#registration-code').textContent=code;
 if(consent)consent.checked=false;
 panel.querySelector('.reg-groups').hidden=false;footer.hidden=false;render();
})();
