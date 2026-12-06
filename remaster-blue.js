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
    "The practical assessment is the first selection stage of the FINDAR × CC MASTERS project. Candidates weld a joint to a work order; sample quality, compliance with technical requirements and practical skills are then evaluated. The project covers MAG processes 135 and 136 in position PF.",
    "Практикалық сынақ — FINDAR × CC MASTERS халықаралық жобасына іріктеудің алғашқы кезеңі. Үміткер тапсырма бойынша қосылыс дәнекерлейді, содан кейін үлгі сапасы, техникалық талаптардың сақталуы және практикалық дағдылар бағаланады. Жоба PF қалпында MAG 135 және 136 әдістерін қамтиды.",
    "Käytännön koe on FINDAR × CC MASTERS -hankkeen valinnan ensimmäinen vaihe. Ehdokas hitsaa liitoksen tehtävän mukaisesti, minkä jälkeen arvioidaan koekappaleen laatu, teknisten vaatimusten noudattaminen ja käytännön osaaminen. Hankkeessa käytetään MAG-prosesseja 135 ja 136 PF-asennossa."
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
  "previewMissing": [
    "The selected image package is not yet on the server. Load the preview package below to view it locally.",
    "Таңдалған суреттер жинағы серверде әлі жоқ. Жергілікті көру үшін төмендегі жинақты жүктеңіз.",
    "Valittu kuvapaketti ei ole vielä palvelimella. Lataa alla oleva esikatselupaketti paikallista tarkastelua varten."
  ],
  "previewLoad": [
    "Load preview images (ZIP)",
    "Алдын ала қарау суреттерін жүктеу (ZIP)",
    "Lataa esikatselukuvat (ZIP)"
  ],
  "previewError": [
    "Could not read the image package. Select the supplied FINDAR gallery ZIP.",
    "Суреттер жинағын оқу мүмкін болмады. Берілген FINDAR ZIP жинағын таңдаңыз.",
    "Kuvapakettia ei voitu lukea. Valitse toimitettu FINDAR ZIP -paketti."
  ],
  "galleryNote": [
    "Illustrative materials, including generated images and external references. Visual appearance alone does not establish acceptance or confirm the welding process.",
    "Танысуға арналған материалдар, оның ішінде жасанды түрде жасалған суреттер мен сыртқы үлгілер. Сыртқы көрініс қабылдау критерийлеріне сәйкестікті немесе дәнекерлеу әдісін өздігінен растамайды.",
    "Havainnollistavaa aineistoa, mukaan lukien generoidut kuvat ja ulkoiset esimerkit. Ulkonäkö yksin ei osoita hyväksymiskriteerien täyttymistä eikä vahvista hitsausprosessia."
  ]
});

const dynamic = {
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

const languages = ['ru', 'en', 'kk', 'fi'];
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
  const joint = query.get('joint')?.toLowerCase() === 'fw' ? 'fw' : 'bw';
  return {method: query.get('method') === '136' ? '136' : '135', joint};
}

function taskUrl(includeAnchor = false) {
  const url = new URL(location.href);
  url.searchParams.set('method', state.method);
  url.searchParams.set('joint', state.joint);
  if (includeAnchor) url.hash = 'task';
  return url;
}

function text(key) {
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
  document.querySelectorAll('.copy-status').forEach(status => { status.textContent = ''; });
}

function codeLabel() {
  return state.method + ' · ' + state.joint.toUpperCase() + ' · PF';
}

function updateBrief() {
  const values = {
    'task-code': codeLabel(),
    'method-code': state.method,
    'method-description': text('process' + state.method),
    'joint-code': state.joint.toUpperCase(),
    'joint-description': text(state.joint === 'bw' ? 'jointBw' : 'jointFw'),
  };
  Object.entries(values).forEach(([key, value]) => {
    document.querySelectorAll('[data-' + key + ']').forEach(element => { element.textContent = value; });
  });
  form.elements.method.value = state.method;
  form.elements.joint.value = state.joint;
  document.querySelector('#whatsapp').href = 'https://wa.me/77017170111?text=' + encodeURIComponent(
    text('message') + '\n' + text('contactSelection') + ': ' + codeLabel() + '\n' + text('contactCode') + ': ' + code
  );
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

document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
  language = button.dataset.language;
  savePreference('findarLang', language, 'localStorage');
  updateCopy();
  updateBrief();
}));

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

async function copyParticipantCode() {
  const status = document.querySelector('#code-status');
  try {
    await navigator.clipboard.writeText(code);
    status.textContent = text('codeDone');
  } catch {
    status.textContent = text('codeManual');
  }
}

document.querySelector('#copy-link').addEventListener('click', copyLink);
document.querySelector('#copy-code').addEventListener('click', copyParticipantCode);
document.querySelector('#participant-code').textContent = code;
document.querySelector('#participant').hidden = false;
document.querySelector('#contact-dynamic').hidden = false;

if ('IntersectionObserver' in window) {
  const marks = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-current', entry.isIntersecting));
  }, {threshold: .32});
  document.querySelectorAll('.steps li, .handoff').forEach(element => marks.observe(element));
}

updateCopy();
updateBrief();
updateIllustration();

// Native scrolling, with a local ZIP preview fallback only until gallery assets are published.
const selectedGalleries = [...document.querySelectorAll('[data-gallery]')];
const imageNodes = selectedGalleries.flatMap(g => [...g.querySelectorAll('[data-gallery-src]')]);
const previewImport = document.querySelector('#gallery-preview-import');
const previewFile = document.querySelector('#gallery-preview-file');
const previewStatus = document.querySelector('#gallery-preview-status');
let localUrls = [];
function initGallery(gallery) {
  const track = gallery.querySelector('.five-gallery-track');
  const controls = gallery.querySelector('.five-gallery-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const sync = () => {
    controls.hidden = track.hidden;
    buttons[0].disabled = track.scrollLeft <= 2;
    buttons[1].disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    const card = track.querySelector('figure');
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({left:Number(button.dataset.galleryStep)*(card.getBoundingClientRect().width+gap),behavior:reducedMotion.matches?'auto':'smooth'});
  }));
  track.addEventListener('scroll',sync,{passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(sync).observe(track);
  gallery.refreshGallery = sync;
}
selectedGalleries.forEach(initGallery);
function showGalleryAssets(urls) {
  imageNodes.forEach(img => { img.src = urls.get(img.dataset.gallerySrc) || img.dataset.gallerySrc; });
  selectedGalleries.forEach(g => {g.querySelector('.five-gallery-track').hidden=false; g.refreshGallery();});
  previewImport.hidden = true;
}
async function checkPublishedGallery() {
  const probe = new Image();
  probe.src = imageNodes[0].dataset.gallerySrc;
  try { await probe.decode(); showGalleryAssets(new Map()); }
  catch { previewImport.hidden = false; }
}
function readStoredZip(buffer) {
  const view = new DataView(buffer), bytes = new Uint8Array(buffer), decoder = new TextDecoder(), entries = new Map();
  let p=0;
  while (p+30<=view.byteLength && view.getUint32(p,true)===0x04034b50) {
    const flags=view.getUint16(p+6,true), compression=view.getUint16(p+8,true), size=view.getUint32(p+18,true);
    const nameLen=view.getUint16(p+26,true), extraLen=view.getUint16(p+28,true);
    if ((flags&8)||compression!==0) throw new Error('Unsupported ZIP format');
    const start=p+30+nameLen+extraLen,end=start+size;
    if (end>view.byteLength) throw new Error('Invalid ZIP');
    const name=decoder.decode(bytes.slice(p+30,p+30+nameLen));
    if (/^assets\/gallery\/(?:weld|practice)-\d{2}\.webp$/.test(name)) entries.set(name,bytes.slice(start,end));
    p=end;
  }
  return entries;
}
previewFile.addEventListener('change', async () => {
  const file=previewFile.files[0]; if(!file)return;
  previewStatus.textContent='';
  try {
    if(file.size>20*1024*1024) throw new Error('Package too large');
    const entries=readStoredZip(await file.arrayBuffer());
    if(imageNodes.some(img=>!entries.has(img.dataset.gallerySrc))) throw new Error('Missing images');
    const urls=new Map(); localUrls.forEach(URL.revokeObjectURL); localUrls=[];
    entries.forEach((bytes,name)=>{const url=URL.createObjectURL(new Blob([bytes],{type:'image/webp'}));urls.set(name,url);localUrls.push(url);});
    showGalleryAssets(urls);
  }catch{previewStatus.textContent=text('previewError');previewFile.value='';}
});
checkPublishedGallery();
