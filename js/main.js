/**
 * Wlidi (وليدي) — Script Officiel du Site Vitrine
 * Gestion bilingue (Arabe / Français), Simulateur de dictée Massar & FAQ interactive
 * Auteur : Imagin'Art — Laabidi Abdelghani
 */

const DICT = {
  ar: {
    // Navigation
    navDemo: "التجربة الحية",
    navFeatures: "المميزات",
    navSteps: "كيف يعمل",
    navMassar: "التوافق مع مسار",
    langBtn: "Français",

    // Hero
    heroPill: "صدقة جارية لروح والدي العزيز رحمه الله — تطبيق مجاني 100% للأساتذة الكرام",
    heroTitlePrefix: "أسرع وأذكى طريقة",
    heroTitleHighlight: "لمسك نقط مسار بالصوت",
    heroDesc: "قل وداعاً لإدخال النقط اليدوي المرهق رقماً برقم. افتح ملف إكسيل مسار، وانطق أسماء التلاميذ ونقطهم بالدارجة أو العربية الفصحى، ليقوم \"وليدي\" بمطابقة الأسماء وتسجيل النقط فورياً بدقة 100%.",
    btnDownloadHero: "تحميل برنامج وليدي مجاناً (Wlidi.zip)",
    badgeOffline: "يعمل 100% بدون إنترنت",
    badgePortable: "برنامج محمول خفيف (550 Ko)",
    badgeMassar: "متوافق 100% مع إكسيل مسار",
    badgeFree: "مجاني بالكامل مدى الحياة",

    // Massar Strip
    massarTitle: "تكامل رسمي ومطابقة بنسبة 100% مع منظومة مسار",
    massarSub: "وزارة التربية الوطنية والتعليم الأولي والرياضة — المملكة المغربية",
    massarTag1: "صيغة Export_...xlsx الأصلية",
    massarTag2: "حفظ المعرفات وورقة Data",
    massarTag3: "معالجة الغياب (غائب = 0)",

    // Simulateur interactif (#demo)
    demoBadge: "تجربة تفاعلية فورية",
    demoTitle: "شاهد كيف يفهم وليدي الدارجة والنقط قبل التحميل",
    demoSub: "اختر جملة صوتية من الأمثلة أسفله لمعاينة مطابقة الاسم وتسجيل النقطة في جدول القسم.",
    demoBtn1: "« العلمي يوسف 15.25 (خمسطاش وخمسة وعشرين) »",
    demoBtn2: "« سلمى بناني 17.75 (سبعطاش وخمسة وسبعين) »",
    demoBtn3: "« أمين الإدريسي 12.50 (طناش وخمسين / ونص) »",
    demoBtn4: "« حسام التازي غايب »",
    demoPromptLabel: "النص الملتقط صوتياً :",
    demoColCode: "رقم مسار",
    demoColName: "إسم التلميذ",
    demoColNote: "النقطة الحالية (/20)",
    demoColStatus: "الوضعية (الحضور)",
    demoStatusWait: "في انتظار النقط",
    demoStatusPresent: "حاضر • مسجّلة",

    // Steps
    stepsBadge: "بساطة وسرعة فائقة",
    stepsTitle: "كيف يعمل في 3 خطوات بسيطة ؟",
    stepsSub: "بدون أي تعقيد، مجهز خصيصاً ليتماشى مع الروتين اليومي للأستاذ المغربي.",
    step1Title: "1. حمّل ملف إكسيل من مسار",
    step1Desc: "قم بتصدير لائحة النقط (Export_...xlsx) من حسابك في منظومة مسار كالمعتاد بدون أي تغيير.",
    step2Title: "2. انطق الأسماء والنقط بصوتك",
    step2Desc: "افتح وليدي واضغط على المايكروفون. انطق مثلاً: \"العلمي يوسف 16\" أو \"حسام 15.5\" بكل راحة.",
    step3Title: "3. احفظ وارفعه لمسار بنقرة واحدة",
    step3Desc: "اضغط (Ctrl+S) لحفظ النقط مباشرة في نفس الملف، ثم ارفعه مباشرة إلى موقع مسار بنجاح تام.",

    // Features
    featBadge: "مزايا صُممت للأستاذ",
    featTitle: "لماذا يفضل الأساتذة برنامج وليدي ؟",
    featSub: "صُمم البرنامج بحرفية عالية ليوفر ساعات طويلة من الإرهاق والتدقيق اليدوي.",
    feat1Title: "إملاء صوتي مغربي ذكي",
    feat1Desc: "يتعرف بسلاسة على النطق المغربي الدارج والفصيح، ويفهم الأرقام والكسور (نصف، ربع، لاروب).",
    feat2Title: "تطابق جراحي مع إكسيل مسار",
    feat2Desc: "يقرأ ويكتب في ورقة NotesCC دون المساس بورقة Data الخفية أو الرموز البرمجية للوزارة.",
    feat3Title: "حفظ فوري في الملف الأصلي",
    feat3Desc: "احفظ كل تعديلاتك مباشرة في نفس الملف المفتوح بضغطة زر أو باختصار (Ctrl+S) دون تكرار التحميل.",
    feat4Title: "معالجة الغياب الذكية (غائب = 0)",
    feat4Desc: "يسجل نقطة صفر تلقائياً للتلاميذ الغائبين لتفادي أي أخطاء أو رفض في حساب المعدلات العامة.",
    feat5Title: "بنك التقديرات الجاهزة",
    feat5Desc: "قائمة منسدلة فورية تضم أشهر الملاحظات التربوية المعتمدة (حسن جداً، مجتهد، يحتاج لمزيد من الجهد...).",
    feat6Title: "أمان تام وخصوصية 100%",
    feat6Desc: "يعمل محلياً على جهازك دون اتصال بالسيرفرات ودون تسريب لأي معطيات شخصية أو نقط للتلاميذ.",

    // Download CTA
    ctaTitle: "ابدأ مسك النقط بذكاء وراحة الآن",
    ctaDesc: "حمّل البرنامج في ثانية واحدة، بدون تثبيت ولا إعدادات معقدة. افتحه واستمتع بتجربة إدخال سريعة وممتعة.",
    btnDownloadCta: "تحميل وليدي مجاناً (Wlidi.zip)",
    ctaMeta1: "إصدار 1.0 محمول (ZIP)",
    ctaMeta2: "الحجم : 550 Ko فقط",
    ctaMeta3: "متوافق مع Windows 10 و Windows 11",
    ctaMeta4: "خالٍ تماماً من الإعلانات",

    // SmartScreen Reassurance Guide
    smartscreenBadge: "خطوة سريعة وبسيطة عند التشغيل لأول مرة (في ثانيتين)",
    smartscreenTitle: "هل ظهرت لك شاشة الحماية الزرقاء من ويندوز ؟",
    smartscreenDesc: "نظراً لأن برنامج \"وليدي\" جديد وخفيف وبدون تثبيت، قد يعرض نظام ويندوز تنبيهاً أمنياً روتينياً (SmartScreen). هذا أمر طبيعي وآمن 100%، يمكنك تشغيله في خطوتين :",
    smartscreenStep1Title: "الخطوة الأولى :",
    smartscreenStep1Desc: "اضغط على <strong class=\"link-highlight\">« مزيد من المعلومات »</strong> (Informations complémentaires / More info)",
    smartscreenStep2Title: "الخطوة الثانية :",
    smartscreenStep2Desc: "اضغط على الزر الأبيض <strong class=\"btn-highlight\">« تشغيل على أي حال »</strong> (Exécuter quand même / Run anyway)",
    smartscreenG1: "برنامج سليم 100% ومفحوص تماماً ضد الفيروسات",
    smartscreenG2: "يعمل محلياً بدون إنترنت ولا يطلب صلاحيات المدير (Admin)",
    smartscreenImgTag: "شكل رسالة ويندوز عند فتح البرنامج لأول مرة",
    smartscreenImgPill: "اضغط على الزر الأبيض « تشغيل على أي حال » (Run anyway)",

    // FAQ
    faqBadge: "الأسئلة الشائعة",
    faqTitle: "إجابات على أكثر ما يسأل عنه الأساتذة",
    faqQ1: "هل يحتاج البرنامج إلى تثبيت أو اتصال بالإنترنت؟",
    faqA1: "لا إطلاقاً ! البرنامج محمول (Portable) بصيغة .exe داخل ملف مضغوط بحجم 550 Ko فقط. ضعه في أي مكان، على سطح المكتب أو فلاش ديسك، وافتحه بنقرة واحدة بدون تثبيت وبدون إنترنت.",
    faqQ2: "هل يمكن أن يفسد البرنامج ملف إكسيل الخاص بمسار؟",
    faqA2: "مستحيل تماماً بفضل الله. البرنامج مصمم وفق معايير جراحية صارمة تحافظ على بنية الملف الأصلية، وتعدل فقط ورقة النقط دون المساس بورقة Data الخفية أو الرموز التعريفية UUID.",
    faqQ3: "هل سيبقى البرنامج مجانياً دائماً؟",
    faqA3: "نعم، البرنامج مجاني 100% بدون أي رسوم، تم تطويره كصدقة جارية لروح والدي العزيز رحمه الله، ونسأل كل من استفاد منه دعوة صالحة له بالرحمة والمغفرة.",
    faqQ4: "ماذا أفعل إذا ظهرت رسالة 'Windows protected your PC' (SmartScreen) ؟",
    faqA4: "هذا إجراء أمان روتيني من مايكروسوفت لأي تطبيق جديد. اضغط ببساطة على 'مزيد من المعلومات' (More info / Informations complémentaires) ثم 'تشغيل على أي حال' (Run anyway / Exécuter quand même). البرنامج سليم 100%، محمول ولا يتطلب أي تثبيت.",

    // Footer
    footerTribute: "صدقة جارية لروح والدي العزيز رحمه الله — نسألكم الدعاء له بالرحمة والمغفرة والجنة.",
    footerTagline: "مساعد الأساتذة الذكي لمسك نقط منظومة مسار المغربية",
    footerDevName: "Imagin'Art — عبد الغني لعبيدي",
    footerRights: "© 2026 Wlidi (وليدي) — جميع الحقوق محفوظة"
  },

  fr: {
    // Navigation
    navDemo: "Aperçu en direct",
    navFeatures: "Fonctionnalités",
    navSteps: "Comment ça marche",
    navMassar: "Compatibilité Massar",
    langBtn: "العربية",

    // Hero
    heroPill: "En hommage à la mémoire de mon cher père — Outil 100% gratuit pour les enseignants",
    heroTitlePrefix: "La méthode la plus rapide",
    heroTitleHighlight: "pour saisir vos notes Massar à la voix",
    heroDesc: "Dites adieu à la saisie manuelle fastidieuse note par note. Ouvrez votre fichier Excel Massar, dictez les noms et les notes en Darija ou en Français, et laissez Wlidi attribuer les notes en quelques secondes avec une précision chirurgicale.",
    btnDownloadHero: "Télécharger Wlidi Gratuitement (Wlidi.zip)",
    badgeOffline: "100% Hors-ligne",
    badgePortable: "Portable ultra-léger (550 Ko)",
    badgeMassar: "100% Conforme Excel Massar",
    badgeFree: "Entièrement gratuit à vie",

    // Massar Strip
    massarTitle: "Conformité et compatibilité totale avec la plateforme Massar",
    massarSub: "Ministère de l'Éducation Nationale, du Préscolaire et des Sports — Royaume du Maroc",
    massarTag1: "Format Export_...xlsx d'origine",
    massarTag2: "Préserve les UUID et la feuille Data",
    massarTag3: "Gestion de l'absence (Absent = 0)",

    // Simulateur interactif (#demo)
    demoBadge: "Démonstration interactive",
    demoTitle: "Testez comment Wlidi comprend la Darija avant de télécharger",
    demoSub: "Cliquez sur un exemple de dictée ci-dessous pour voir l'attribution instantanée de la note dans le tableau.",
    demoBtn1: "« Alami Youssef 15.25 (khmstach w khamssa w 3achrin) »",
    demoBtn2: "« Salma Bennani 17.75 (sb3tach w khamssa w seb3in) »",
    demoBtn3: "« Amine El Idrissi 12.50 (tnach w noss / khamsin) »",
    demoBtn4: "« Houssam Tazi ghayeb (absent) »",
    demoPromptLabel: "Voix détectée :",
    demoColCode: "Code Massar",
    demoColName: "Nom de l'élève",
    demoColNote: "Note actuelle (/20)",
    demoColStatus: "Statut (Présence)",
    demoStatusWait: "En attente",
    demoStatusPresent: "Présent • Enregistrée",

    // Steps
    stepsBadge: "Simplicité & Rapidité",
    stepsTitle: "Comment ça marche en 3 étapes ?",
    stepsSub: "Conçu pour s'intégrer directement dans le flux de travail habituel de l'enseignant marocain.",
    step1Title: "1. Téléchargez l'Excel depuis Massar",
    step1Desc: "Exportez votre fichier de notes (Export_...xlsx) depuis votre espace Massar comme d'habitude.",
    step2Title: "2. Dictez les noms et les notes à la voix",
    step2Desc: "Lancez Wlidi, cliquez sur le micro et dictez : \"Alami Youssef 16\" ou \"15.5\" en toute liberté.",
    step3Title: "3. Enregistrez et téléversez sur Massar",
    step3Desc: "Appuyez sur (Ctrl+S) pour enregistrer directement dans le fichier, puis réimportez-le sur Massar.",

    // Features
    featBadge: "Conçu pour l'enseignant",
    featTitle: "Pourquoi les professeurs choisissent Wlidi ?",
    featSub: "Développé pour éliminer les longues heures de saisie rébarbative et la fatigue oculaire.",
    feat1Title: "Dictée vocale marocaine intelligente",
    feat1Desc: "Comprend naturellement la Darija marocaine et le français, gère les fractions (noss, rbo3, larob).",
    feat2Title: "Compatibilité chirurgicale avec Excel Massar",
    feat2Desc: "Lit et écrit directement dans NotesCC sans altérer la feuille masquée Data ni les UUID système.",
    feat3Title: "Sauvegarde instantanée en place",
    feat3Desc: "Sauvegardez toutes vos modifications directement dans le fichier d'origine avec Ctrl+S sans doublon.",
    feat4Title: "Gestion intelligente des absences (Absent = 0)",
    feat4Desc: "Attribue directement la note 0 aux élèves absents pour éviter les rejets et erreurs de calcul Massar.",
    feat5Title: "Banque d'appréciations pédagogiques",
    feat5Desc: "Liste déroulante des remarques officielles (Très bien, Élève sérieux, Doit fournir des efforts...).",
    feat6Title: "Sécurité & Confidentialité absolue",
    feat6Desc: "Fonctionne 100% en local sur votre ordinateur sans aucune fuite de données d'élèves sur internet.",

    // Download CTA
    ctaTitle: "Commencez dès aujourd'hui avec Wlidi",
    ctaDesc: "Téléchargez le logiciel en 1 seconde. Sans installation, sans configuration. Décompressez et profitez de la saisie vocale.",
    btnDownloadCta: "Télécharger Wlidi Gratuitement (Wlidi.zip)",
    ctaMeta1: "Version 1.0 Portable (ZIP)",
    ctaMeta2: "Poids : 550 Ko seulement",
    ctaMeta3: "Compatible Windows 10 & Windows 11",
    ctaMeta4: "Garanti sans publicité",

    // SmartScreen Reassurance Guide
    smartscreenBadge: "Étape simple lors de la première ouverture (en 2 secondes)",
    smartscreenTitle: "L'écran bleu de protection Windows apparaît ?",
    smartscreenDesc: "Comme Wlidi est un outil récent et portable sans installation, Windows peut afficher un écran de sécurité standard (SmartScreen). C'est normal et 100% sûr, lancez-le en 2 clics :",
    smartscreenStep1Title: "Étape 1 :",
    smartscreenStep1Desc: "Cliquez sur <strong class=\"link-highlight\">« Informations complémentaires »</strong> (More info)",
    smartscreenStep2Title: "Étape 2 :",
    smartscreenStep2Desc: "Cliquez sur le bouton blanc <strong class=\"btn-highlight\">« Exécuter quand même »</strong> (Run anyway)",
    smartscreenG1: "Application 100% saine, vérifiée et sans aucun virus",
    smartscreenG2: "Fonctionne hors-ligne et ne requiert aucun droit administrateur",
    smartscreenImgTag: "Capture d'écran de l'alerte Windows au 1er lancement",
    smartscreenImgPill: "Cliquez sur le bouton blanc « Exécuter quand même » (Run anyway)",

    // FAQ
    faqBadge: "Foire aux questions",
    faqTitle: "Questions fréquemment posées",
    faqQ1: "Le logiciel nécessite-t-il une installation ou Internet ?",
    faqA1: "Pas du tout ! Wlidi est un exécutable portable fourni dans une archive ZIP légère (550 Ko). Décompressez-le où vous voulez (Bureau, clé USB) et lancez-le en un clic sans connexion Internet.",
    faqQ2: "Wlidi risque-t-il d'endommager mon fichier Excel Massar ?",
    faqA2: "Absolument pas. Le moteur préserve rigoureusement la structure interne officielle de Massar et les identifiants techniques.",
    faqQ3: "Le logiciel restera-t-il toujours gratuit ?",
    faqA3: "Oui, Wlidi est un outil 100% gratuit conçu en hommage à la mémoire de mon cher père (Sadaqa Jaria). Nous demandons seulement une prière sincère pour lui.",
    faqQ4: "Que faire si Windows affiche 'Windows a protégé votre ordinateur' (SmartScreen) ?",
    faqA4: "C'est une protection normale de Microsoft pour tout nouveau logiciel. Cliquez simplement sur 'Informations complémentaires' puis sur 'Exécuter quand même'. Wlidi est 100% propre, garanti sans virus et sans installation.",

    // Footer
    footerTribute: "En hommage à la mémoire de mon cher père — Qu'Allah lui accorde Sa miséricorde et Son vaste paradis.",
    footerTagline: "Assistant vocal intelligent pour la saisie des notes Massar",
    footerDevName: "Imagin'Art — Laabidi Abdelghani",
    footerRights: "© 2026 Wlidi — Tous droits réservés"
  }
};

const DEMO_SAMPLES = [
  {
    row: 0,
    code: "D138492014",
    note: "15.25",
    badgeClass: "demo-badge-ok",
    ar: { prompt: "« العلمي يوسف 15.25 (خمسطاش وخمسة وعشرين) »", status: "حاضر • مسجّلة" },
    fr: { prompt: "« Alami Youssef 15.25 (khmstach w khamssa w 3achrin) »", status: "Présent • Enregistrée" }
  },
  {
    row: 1,
    code: "D138492019",
    note: "17.75",
    badgeClass: "demo-badge-ok",
    ar: { prompt: "« سلمى بناني 17.75 (سبعطاش وخمسة وسبعين) »", status: "حاضر • مسجّلة" },
    fr: { prompt: "« Salma Bennani 17.75 (sb3tach w khamssa w seb3in) »", status: "Présent • Enregistrée" }
  },
  {
    row: 2,
    code: "D138492027",
    note: "12.50",
    badgeClass: "demo-badge-ok",
    ar: { prompt: "« أمين الإدريسي 12.50 (طناش وخمسين / ونص) »", status: "حاضر • مسجّلة" },
    fr: { prompt: "« Amine El Idrissi 12.50 (tnach w noss / khamsin) »", status: "Présent • Enregistrée" }
  },
  {
    row: 3,
    code: "D138492031",
    note: "0",
    badgeClass: "demo-badge-abs",
    ar: { prompt: "« حسام التازي غايب »", status: "غائب (0)" },
    fr: { prompt: "« Houssam Tazi ghayeb (absent) »", status: "Absent (0)" }
  }
];

const DEMO_NAMES = [
  { ar: "العلمي يوسف", fr: "Alami Youssef" },
  { ar: "سلمى بناني", fr: "Salma Bennani" },
  { ar: "أمين الإدريسي", fr: "Amine El Idrissi" },
  { ar: "حسام التازي", fr: "Houssam Tazi" }
];

let currentLang = "ar";
let activeDemoIndex = 0;

function renderDemoState() {
  const chips = document.querySelectorAll(".demo-chip");
  const transcriptEl = document.getElementById("demoTranscriptText");
  const rows = document.querySelectorAll("#demoTableBody tr");
  const sample = DEMO_SAMPLES[activeDemoIndex];
  const waitText = DICT[currentLang].demoStatusWait;

  chips.forEach((chip, idx) => {
    const selected = idx === activeDemoIndex;
    chip.classList.toggle("is-active", selected);
    chip.setAttribute("aria-pressed", selected ? "true" : "false");
  });

  if (transcriptEl && sample) {
    transcriptEl.textContent = sample[currentLang].prompt;
  }

  rows.forEach((tr, idx) => {
    const cells = tr.querySelectorAll("td");
    if (cells.length < 4) return;
    cells[1].textContent = DEMO_NAMES[idx][currentLang];
    const isActiveRow = idx === activeDemoIndex;
    tr.classList.toggle("is-highlighted", isActiveRow);

    if (isActiveRow) {
      cells[2].textContent = sample.note;
      cells[3].innerHTML = `<span class="${sample.badgeClass}">${sample[currentLang].status}</span>`;
    } else {
      cells[2].textContent = "—";
      cells[3].innerHTML = `<span class="demo-badge-idle">${waitText}</span>`;
    }
  });
}

function applyLanguage(lang) {
  currentLang = lang === "fr" ? "fr" : "ar";
  const isAr = currentLang === "ar";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = isAr ? "rtl" : "ltr";

  const t = DICT[currentLang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.innerHTML = t[key];
    }
  });

  const langBtn = document.getElementById("btnLangToggle");
  if (langBtn) {
    const labelSpan = langBtn.querySelector("span");
    if (labelSpan) {
      labelSpan.textContent = t.langBtn;
    }
  }

  try {
    localStorage.setItem("wlidi_lang", currentLang);
  } catch (e) {
    // Stockage local indisponible
  }

  renderDemoState();
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Bouton de bascule de langue
  const langBtn = document.getElementById("btnLangToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "fr" : "ar");
    });
  }

  // 2. Exemples interactifs du simulateur de dictée
  document.querySelectorAll(".demo-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      const idx = parseInt(chip.getAttribute("data-demo-index"), 10);
      if (!Number.isNaN(idx) && DEMO_SAMPLES[idx]) {
        activeDemoIndex = idx;
        renderDemoState();
      }
    });
  });

  // 3. Accordéon FAQ (<details> accessible clavier)
  const faqItems = document.querySelectorAll("details.faq-item");
  faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach(other => {
          if (other !== item && other.open) {
            other.open = false;
          }
        });
      }
    });
  });

  // 4. Effet Header Sticky au défilement
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    const syncScrollState = () => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", syncScrollState, { passive: true });
    syncScrollState();
  }

  // 5. Menu Burger Mobile
  const btnBurger = document.getElementById("btnBurger");
  const navLinks = document.getElementById("navLinks");

  if (btnBurger && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("is-open");
      btnBurger.classList.remove("is-open");
      btnBurger.setAttribute("aria-expanded", "false");
    };

    btnBurger.addEventListener("click", e => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("is-open");
      btnBurger.classList.toggle("is-open", isOpen);
      btnBurger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navLinks.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", e => {
      if (!navLinks.contains(e.target) && !btnBurger.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // Appliquer la langue mémorisée ou Arabe par défaut
  let savedLang = "ar";
  try {
    const stored = localStorage.getItem("wlidi_lang");
    if (stored === "fr" || stored === "ar") {
      savedLang = stored;
    }
  } catch (e) {
    savedLang = "ar";
  }
  applyLanguage(savedLang);
});
