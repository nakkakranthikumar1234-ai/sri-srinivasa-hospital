/* Sri Srinivasa Hospital – English / Telugu switcher
   How it works
   - The English text stays in index.html. Each translatable element has data-i18n="key"
     (or data-i18n-attr="attribute:key" for alt, aria-label, title, placeholder).
   - The Telugu text is in the TE object below, under the same key.
   - On load this script remembers the English text, so switching back restores it exactly.
   - The choice is saved in the browser (localStorage). A link ending in ?lang=te opens the Telugu version.
   TO CHANGE A TELUGU LINE: edit it in TE below. TO TRANSLATE NEW CONTENT: add data-i18n="newKey" in index.html and "newKey" here. */
(function () {
  "use strict";

  var TE = {
    /* page head */
    title: "శ్రీ శ్రీనివాస హాస్పిటల్, తాడేపల్లిగూడెం | జనరల్ మెడిసిన్ & డయాబెటిస్ కేర్",
    metaDesc: "తాడేపల్లిగూడెం అంబేద్కర్ నగర్‌లోని శ్రీ శ్రీనివాస హాస్పిటల్. 2000 సంవత్సరం నుండి డా. టి. శ్రీనివాసరావు (MBBS, MD) ద్వారా జనరల్ మెడిసిన్, డయాబెటిస్ మరియు దీర్ఘకాలిక వ్యాధులకు చికిత్స. ఫోన్: +91 88182 20889.",

    /* header */
    brandLabel: "శ్రీ శ్రీనివాస హాస్పిటల్, హోమ్",
    brandAlt: "శ్రీ శ్రీనివాస హాస్పిటల్",
    menu: "మెనూ",
    navLabel: "ప్రధాన మెనూ",
    navAbout: "మా గురించి", navDoctor: "డాక్టర్", navServices: "సేవలు", navFacilities: "సౌకర్యాలు",
    navTimings: "సమయాలు", navGallery: "గ్యాలరీ", navVideos: "వీడియోలు", navFaq: "ప్రశ్నలు", navContact: "సంప్రదించండి",
    callBtn: "కాల్ చేయండి 7013037907",

    /* hero */
    heroName: "శ్రీ శ్రీనివాస హాస్పిటల్<span>అంబేద్కర్ నగర్, తాడేపల్లిగూడెం · 2000 నుండి రోగులకు సేవలో</span>",
    h1: "తాడేపల్లిగూడెంలో జనరల్ మెడిసిన్ మరియు డయాబెటిస్ చికిత్స",
    lead: "కె.ఎన్. రోడ్‌లో బస్టాండ్‌కు ఎదురుగా ఉన్న నమ్మకమైన ఔట్‌పేషెంట్ ఆసుపత్రి. ఆన్‌సైట్ ల్యాబ్ మరియు ఎక్స్-రే సౌకర్యం ఉంది. 2000 నుండి రోగులకు సేవలందిస్తోంది.",
    btnAppt: "అపాయింట్‌మెంట్ కోసం అభ్యర్థించండి",
    btnCallClinic: "క్లినిక్‌కు కాల్ చేయండి",
    btnDirections: "దారి చూపించండి",
    btnVideos: "మా వీడియోలు చూడండి",
    rating: "గూగుల్‌లో 460+ మంది సమీక్షకులు 5కి సుమారు 4.8 రేటింగ్ ఇచ్చారు.",
    slideshowLabel: "డా. టి. శ్రీనివాసరావు మరియు శ్రీ శ్రీనివాస హాస్పిటల్ ఫోటోలు",
    dotsLabel: "ఫోటో ఎంచుకోండి",
    altDoctor: "డా. టి. శ్రీనివాసరావు",
    altOutside: "హాస్పిటల్ వెలుపలి భాగం",
    altHall: "రోగులు కూర్చోవడానికి సీట్లతో ఎయిర్ కండిషన్డ్ హాల్",
    altReception: "రిసెప్షన్",
    altWaiting: "వెయిటింగ్ హాల్",
    altCheckup: "డాక్టర్ పరీక్షా గది",
    altEntrance: "హాస్పిటల్ ప్రవేశ ద్వారం",

    /* about */
    aboutH: "హాస్పిటల్ గురించి",
    aboutP: "శ్రీ శ్రీనివాస హాస్పిటల్ 2000 సంవత్సరం నుండి, అంటే 26 ఏళ్లకు పైగా, తాడేపల్లిగూడెం మరియు చుట్టుపక్కల పట్టణాల ప్రజలకు సేవలందిస్తోంది. ఇది జనరల్ మెడిసిన్ మరియు ఔట్‌పేషెంట్ సేవల ఆసుపత్రి; శ్రద్ధగల కన్సల్టేషన్లకు, సూటిగా ఉండే చికిత్సకు స్థానికంగా పేరుపొందింది.",
    noteH: "దయచేసి గమనించండి",
    noteP: "ఇది క్లినిక్ సమయాల్లో మాత్రమే పనిచేసే ఆసుపత్రి; 24 గంటల అత్యవసర లేదా ట్రామా సెంటర్ కాదు. రద్దీ సమయాల్లో వేచి ఉండాల్సిన సమయం ఎక్కువ కావచ్చు, కాబట్టి ముందుగా కాల్ చేయడం మంచిది.",

    /* doctor */
    docH: "మా డాక్టర్",
    docName: "డా. టి. శ్రీనివాసరావు",
    docQual: "<strong>MBBS, MD (జనరల్ మెడిసిన్)</strong>",
    docP: "జనరల్ మెడిసిన్, ఇంటర్నల్ మెడిసిన్ మరియు డయాబెటాలజీ; జీవనశైలి మరియు దీర్ఘకాలిక వ్యాధుల చికిత్సలో విస్తృత అనుభవం.",
    docNote: "విజిటింగ్ స్పెషలిస్టుల వివరాలు బహిరంగంగా ఇవ్వలేదు. ఏదైనా నిర్దిష్ట కన్సల్టెంట్ అందుబాటులో ఉన్నారో లేదో తెలుసుకోవడానికి ముందుగా కాల్ చేయండి.",

    /* services */
    svcH: "వైద్య సేవలు",
    svc1H: "జనరల్ మరియు ఇంటర్నల్ మెడిసిన్",
    svc1P: "అధిక రక్తపోటు, మధుమేహం మరియు రక్తంలో చక్కెర నియంత్రణ, అన్ని రకాల జ్వరాలు.",
    svc2H: "అవయవ సంబంధిత కన్సల్టేషన్లు",
    svc2P: "గుండె, కాలేయం మరియు జీర్ణ సంబంధిత, మూత్రపిండాలు మరియు ఊపిరితిత్తుల సమస్యలు.",
    svc3H: "చెకప్‌లు మరియు కుటుంబ సంరక్షణ",
    svc3P: "సాధారణ ఆరోగ్య పరీక్షలు, అలాగే పిల్లల వైద్యం మరియు ప్రసూతి సంరక్షణ.",
    svc4H: "డయాగ్నస్టిక్స్ మరియు సహాయ సేవలు",
    svc4P: "ల్యాబ్ పరీక్షలు, ఎక్స్-రే, ప్రాథమిక ఫార్మసీ మరియు నర్సింగ్ సహాయం.",

    /* facilities */
    facH: "సౌకర్యాలు",
    fac1: "ఎక్స్-రే వ్యూయింగ్ బాక్స్ మరియు బీపీ పరీక్ష సౌకర్యంతో ఎయిర్ కండిషన్డ్ కన్సల్టేషన్ గది",
    fac2: "కూర్చునే సౌకర్యంతో ఎయిర్ కండిషన్డ్ వెయిటింగ్ లాంజ్",
    fac3: "ఆన్‌సైట్ ల్యాబ్ మరియు ఎక్స్-రే",
    fac4: "నగదు, డెబిట్ కార్డ్ మరియు UPI లేదా NFC మొబైల్ చెల్లింపులు",
    accH: "అందుబాటు సౌకర్యాలు",
    acc1: "వీల్‌చైర్ వెళ్లగల ప్రవేశ మరియు నిష్క్రమణ మార్గం",
    acc2: "వీల్‌చైర్ వెళ్లగల పార్కింగ్",
    acc3: "వీల్‌చైర్ వినియోగదారులకు అనువైన కూర్చునే ఏర్పాటు",
    acc4: "వీల్‌చైర్ వెళ్లగల రెస్ట్‌రూమ్",

    /* timings */
    timeH: "కన్సల్టేషన్ సమయాలు",
    timeR1H: "సోమవారం నుండి శనివారం",
    timeR1D: "ఉదయం 9:00 – మధ్యాహ్నం 12:00<br>సాయంత్రం 6:00 – రాత్రి 8:00",
    timeR2H: "మధ్యాహ్నం 12:00 – సాయంత్రం 6:00",
    timeR2D: "మూసివేత",
    timeR3H: "ఆదివారం",
    timeR3D: "ఉదయం వేళలు (ఉదయం 9:00 – మధ్యాహ్నం 12:00). నిర్ధారణ కోసం కాల్ చేయండి.",
    timeNote: "క్లినిక్ సమయాల్లో నేరుగా రావచ్చు. ముందుగా కాల్ చేస్తే క్యూ గురించి తెలుసుకోవచ్చు, డాక్టర్ ఉన్నారో లేదో కూడా నిర్ధారించుకోవచ్చు.",

    /* gallery */
    galH: "గ్యాలరీ",
    gal1Alt: "ర్యాంప్ మరియు హ్యాండ్‌రైల్స్‌తో హాస్పిటల్ ప్రవేశ ద్వారం",
    gal1Cap: "ర్యాంప్‌తో ప్రవేశ ద్వారం",
    gal2Cap: "కూర్చునే హాల్",
    gal3Cap: "రిసెప్షన్",
    gal4Cap: "వెయిటింగ్ హాల్",
    gal5Cap: "డాక్టర్ చెకప్ గది",
    gal6Cap: "హాస్పిటల్ ప్రవేశ ద్వారం",
    gal7Cap: "హాస్పిటల్ వెలుపలి భాగం",

    /* videos */
    vidH: "యూట్యూబ్‌లో ఆరోగ్య సలహాలు",
    vidLead: "డా. టి. శ్రీనివాసరావు తన యూట్యూబ్ ఛానెల్‌లో ఆరోగ్య సమాచారాన్ని పంచుకుంటారు. ఇక్కడ కొన్ని వీడియోలు చూడండి, మరిన్నింటి కోసం ఛానెల్‌ను సందర్శించండి.",
    vid1: "వీడియో 1", vid2: "వీడియో 2", vid3: "వీడియో 3",
    vid1Title: "డా. టి. శ్రీనివాసరావు, వీడియో 1",
    vid2Title: "డా. టి. శ్రీనివాసరావు, వీడియో 2",
    vid3Title: "డా. టి. శ్రీనివాసరావు, వీడియో 3",
    vidWatch: "యూట్యూబ్‌లో చూడండి",
    vidChannel: "యూట్యూబ్ ఛానెల్‌ను సందర్శించండి",

    /* faq */
    faqH: "రోగుల సందేహాలు",
    faq1Q: "ఇది 24/7 అత్యవసర ఆసుపత్రా?",
    faq1A: "కాదు. ఇది ఉదయం మరియు సాయంత్రం క్లినిక్ సమయాల్లో పనిచేస్తుంది; 24 గంటల క్రిటికల్ కేర్ సెంటర్ కాదు. అత్యవసర పరిస్థితిలో అంబులెన్స్ కోసం 108కు కాల్ చేయండి లేదా సమీపంలోని అత్యవసర ఆసుపత్రికి వెళ్లండి.",
    faq2Q: "ముందుగా బుక్ చేసుకోవాలా?",
    faq2A: "క్లినిక్ సమయాల్లో నేరుగా రావచ్చు. క్యూ గురించి తెలుసుకోవడానికి మరియు డాక్టర్ ఉన్నారో లేదో నిర్ధారించుకోవడానికి ముందుగా కాల్ చేయడం మంచిది.",
    faq3Q: "వృద్ధులకు లేదా నడవడంలో ఇబ్బంది ఉన్నవారికి భవనం అనువుగా ఉందా?",
    faq3A: "అవును. ప్రవేశ ద్వారం, పార్కింగ్, కూర్చునే ఏర్పాటు మరియు రెస్ట్‌రూమ్ అన్నీ వీల్‌చైర్ వెళ్లేలా ఉన్నాయి.",
    faq4Q: "డిజిటల్ చెల్లింపులు తీసుకుంటారా?",
    faq4A: "అవును. నగదుతో పాటు డెబిట్ కార్డ్‌లు మరియు UPI లేదా NFC మొబైల్ చెల్లింపులు స్వీకరిస్తారు.",

    /* contact form */
    formH: "అపాయింట్‌మెంట్ కోసం అభ్యర్థించండి",
    lblName: "మీ పేరు",
    lblPhone: "మొబైల్ నంబర్",
    phPhone: "10 అంకెల నంబర్",
    lblSlot: "ఇష్టమైన సమయం",
    optMorning: "ఉదయం (9 AM – 12 PM)",
    optEvening: "సాయంత్రం (6 PM – 8 PM)",
    lblReason: "సందర్శన కారణం (ఐచ్ఛికం)",
    btnSend: "WhatsAppలో పంపండి",
    formNote: "ఇది మీ వివరాలతో WhatsApp తెరుస్తుంది. సమయం నిర్ధారించడానికి క్లినిక్ మీకు సమాధానం ఇస్తుంది.",
    emerg: "<strong>అత్యవసర పరిస్థితిలో</strong>, అంబులెన్స్ కోసం 108కు కాల్ చేయండి. ఈ క్లినిక్ 24 గంటలు తెరిచి ఉండదు.",

    /* find us */
    findH: "మమ్మల్ని కనుగొనండి",
    addr: "శ్రీ శ్రీనివాస హాస్పిటల్<br>డోర్ నం. 1-37-15, వార్డ్ 30, అంబేద్కర్ నగర్<br>బస్టాండ్ ఎదురుగా, కె.ఎన్. రోడ్<br>తాడేపల్లిగూడెం, ఆంధ్రప్రదేశ్ 534101",
    phoneLbl: "ఫోన్:",
    emailLbl: "ఇమెయిల్:",
    btnMaps: "గూగుల్ మ్యాప్స్‌లో తెరవండి",
    btnReviews: "గూగుల్ సమీక్షలు చదవండి",

    /* texts produced by main.js */
    stSun: "ఆదివారం: ఉదయం వేళల కోసం కాల్ చేసి నిర్ధారించుకోండి",
    stOpen12: "ఇప్పుడు తెరిచి ఉంది, మధ్యాహ్నం 12 వరకు",
    stOpen8: "ఇప్పుడు తెరిచి ఉంది, రాత్రి 8 వరకు",
    stClosedMorn: "మూసి ఉంది. ఉదయం 9కి తెరుస్తారు",
    stClosedEve: "మూసి ఉంది. సాయంత్రం 6కి తిరిగి తెరుస్తారు",
    stClosedSat: "మూసి ఉంది. ఆదివారం ఉదయం తెరుస్తారు (కాల్ చేసి నిర్ధారించుకోండి)",
    stClosedTom: "మూసి ఉంది. రేపు ఉదయం 9కి తెరుస్తారు",
    errName: "మీ పేరు నమోదు చేయండి.",
    errPhone: "సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
    dotLabel: "ఫోటో {n} చూపించు",
    msgTitle: "అపాయింట్‌మెంట్ అభ్యర్థన",
    msgName: "పేరు",
    msgMobile: "మొబైల్",
    msgTime: "ఇష్టమైన సమయం",
    msgReason: "కారణం",

    /* footer + floating buttons */
    footer: "శ్రీ శ్రీనివాస హాస్పిటల్, తాడేపల్లిగూడెం. ఈ సైట్‌లోని సమాచారం సాధారణ సమాచారం మాత్రమే; ఇది డాక్టర్ సలహాకు ప్రత్యామ్నాయం కాదు.",
    waLabel: "WhatsAppలో చాట్ చేయండి",
    waMsg: "నమస్కారం, నేను అపాయింట్‌మెంట్ గురించి తెలుసుకోవాలనుకుంటున్నాను.",
    langToEn: "భాషను ఇంగ్లీష్‌కు మార్చండి",
    langToTe: "Switch language to Telugu"
  };

  var STORE = "ssh-lang";
  var root = document.documentElement;
  var btn = document.getElementById("langBtn");
  var label = document.getElementById("langLabel");
  var logo = document.getElementById("brandLogo");
  var wa = document.querySelector("[data-wa-msg]");
  var metaDesc = document.querySelector('meta[name="description"]');

  /* 1. remember the English originals */
  var htmlNodes = [].slice.call(document.querySelectorAll("[data-i18n]")).map(function (el) {
    return { el: el, key: el.getAttribute("data-i18n"), en: el.innerHTML };
  });
  var attrNodes = [];
  [].slice.call(document.querySelectorAll("[data-i18n-attr]")).forEach(function (el) {
    el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
      var i = pair.indexOf(":");
      if (i < 1) return;
      var attr = pair.slice(0, i).trim();
      attrNodes.push({ el: el, attr: attr, key: pair.slice(i + 1).trim(), en: el.getAttribute(attr) });
    });
  });
  var EN_TITLE = document.title;
  var EN_META = metaDesc ? metaDesc.getAttribute("content") : "";
  var EN_WA = wa ? wa.getAttribute("href") : "";
  var EN_LOGO = logo ? { src: logo.getAttribute("src"), w: logo.getAttribute("width"), h: logo.getAttribute("height") } : null;

  /* 2. apply a language */
  function apply(lang) {
    var te = lang === "te";
    root.setAttribute("lang", te ? "te" : "en");

    htmlNodes.forEach(function (n) {
      n.el.innerHTML = te && TE[n.key] != null ? TE[n.key] : n.en;
    });
    attrNodes.forEach(function (n) {
      n.el.setAttribute(n.attr, te && TE[n.key] != null ? TE[n.key] : n.en);
    });

    document.title = te ? TE.title : EN_TITLE;
    if (metaDesc) metaDesc.setAttribute("content", te ? TE.metaDesc : EN_META);

    if (wa) wa.setAttribute("href", te ? "https://wa.me/918818220889?text=" + encodeURIComponent(TE.waMsg) : EN_WA);

    if (logo && EN_LOGO) {
      logo.setAttribute("src", te ? logo.getAttribute("data-src-te") : EN_LOGO.src);
      logo.setAttribute("width", te ? logo.getAttribute("data-w-te") : EN_LOGO.w);
      logo.setAttribute("height", te ? logo.getAttribute("data-h-te") : EN_LOGO.h);
    }

    /* the button always names the language you will get when you click it */
    if (label) { label.textContent = te ? "English" : "తెలుగు"; label.setAttribute("lang", te ? "en" : "te"); }
    if (btn) btn.setAttribute("aria-label", te ? TE.langToEn : TE.langToTe);

    try { localStorage.setItem(STORE, te ? "te" : "en"); } catch (e) {}
    try { document.dispatchEvent(new CustomEvent("languagechange-ssh", { detail: { lang: te ? "te" : "en" } })); } catch (e) {}
  }

  /* 3. pick the starting language: ?lang= in the link, else last choice, else English */
  function start() {
    var q = /[?&]lang=(te|en)\b/.exec(window.location.search);
    if (q) return q[1];
    try { if (localStorage.getItem(STORE) === "te") return "te"; } catch (e) {}
    return "en";
  }

  /* small public helper for other scripts (main.js): window.sshLang.get() and window.sshLang.t(key, englishText) */
  window.sshLang = {
    get: function () { return root.getAttribute("lang") === "te" ? "te" : "en"; },
    t: function (key, en) { return root.getAttribute("lang") === "te" && TE[key] != null ? TE[key] : en; }
  };

  if (btn) btn.addEventListener("click", function () {
    apply(window.sshLang.get() === "te" ? "en" : "te");
  });

  if (start() === "te") apply("te"); else if (btn) { btn.setAttribute("aria-label", TE.langToTe); }
})();
