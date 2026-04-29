const translations = {
  "ar": {
    "title": "منصة النجوم للأبطال ✨",
    "admin": { "placeholder": "اسم بطل جديد...", "add": "➕ إضافة", "remove": "🗑️ حذف" },
    "card": { "hero": "البطل", "remains": "بقي {{count}} نجوم للحصول على المفاجأة! 🎁", "encouragement": "أنت رائع! ✨" },
    "controls": { "add": "أحسنتَ!", "sub": "حاول ثانية", "reset": "🔄 ابدأ من جديد" },
    "surprise": { "title": "هدية لبطلنا! 🎁", "thanks": "شكراً يا معلمي! ❤️" },
    "empty": "لا يوجد أبطال حالياً.. أضف بطلاً جديداً للبدء! 🚀",
    "alerts": { "exists": "هذا الاسم موجود بالفعل!", "confirm_del": "هل أنت متأكد من حذف البطل ({{name}})؟", "confirm_reset": "تصفير نقاط {{name}}؟" },
    "ranks": [
      { "min": 0, "title": "بذرة الخير 🌱", "avatar": "🌱" },
      { "min": 10, "title": "رتّل وارتقِ 📖", "avatar": "📖" },
      { "min": 30, "title": "نور الهدى ✨", "avatar": "✨" },
      { "min": 60, "title": "فارس الأخلاق 🛡️", "avatar": "🕌" },
      { "min": 100, "title": "الحافظ الصغير 👑", "avatar": "👑" }
    ],
    "messages": [
      "بارك الله فيك! ✨", 
      "ما شاء الله! استمر 🌟", 
      "زادك الله علماً وفهماً 📚", 
      "يا بطل الحلقات! 🕌", 
      "جزاك الله خيراً ❤️",
      "أنت فخر لنا! ⭐",
      "ممتاز يا بطل! 🚀",
      "إلى الأمام دائماً 🌈",
      "حفظك الله ورعاك 🙏",
      "أداء رائع ومميز 💎"
    ],
    "rewards": ["5 دقائق لعب إضافية 🎈", "قيادة الحلقة اليوم 🕌", "اختيار القصة القادمة 📖", "ملصق ذهبي مميز ⭐", "هدية عينية من المعلم 🎁", "دعاء خاص من المعلم ❤️"],
    "themes": { 
      "standard": "السمة الافتراضية 🌿", 
      "garden": "بستان الإيمان 🌸", 
      "space": "سماء الحفاظ 🌌",
      "ocean": "أعماق المعرفة 🌊",
      "desert": "واحة العطاء 🏝️"
    },
    "timer": { "start": "ابدأ التحدي ⏱️", "stop": "إيقاف", "finish": "انتهى الوقت!", "lightning": "نجمة البرق! ⚡" },
    "log": { "title": "📜 سجل الأبطال", "add": "حصل {{name}} على +{{val}} نقاط", "sub": "فقد {{name}} -{{val}} نقاط", "reset": "تم تصفير نقاط {{name}}", "empty": "السجل فارغ حالياً" }
  },
  "en": {
    "title": "Heroes Star Platform ✨",
    "admin": { "placeholder": "New hero name...", "add": "➕ Add", "remove": "🗑️ Remove" },
    "card": { "hero": "Hero", "remains": "{{count}} stars left for the surprise! 🎁", "encouragement": "You are amazing! ✨" },
    "controls": { "add": "Well done!", "sub": "Try again", "reset": "🔄 Start Over" },
    "surprise": { "title": "A gift for our hero! 🎁", "thanks": "Thank you, Teacher! ❤️" },
    "empty": "No heroes yet.. Add a new hero to start! 🚀",
    "alerts": { "exists": "This name already exists!", "confirm_del": "Delete hero ({{name}})?", "confirm_reset": "Reset points for {{name}}?" },
    "ranks": [
      { "min": 0, "title": "Seed of Goodness 🌱", "avatar": "🌱" },
      { "min": 10, "title": "Read & Rise 📖", "avatar": "📖" },
      { "min": 30, "title": "Light of Guidance ✨", "avatar": "✨" },
      { "min": 60, "title": "Knight of Morals 🛡️", "avatar": "🕌" },
      { "min": 100, "title": "The Little Hafiz 👑", "avatar": "👑" }
    ],
    "messages": [
      "Barakallahu Feek! ✨", 
      "MashaAllah! Keep going 🌟", 
      "May Allah increase you 📚", 
      "Hero of the session! 🕌", 
      "Jazakallahu Khairan ❤️",
      "We are proud of you! ⭐",
      "Excellent, Hero! 🚀",
      "Always forward 🌈",
      "May Allah protect you 🙏",
      "Great performance! 💎"
    ],
    "rewards": ["5 extra mins of play 🎈", "Lead the session 🕌", "Choose next story 📖", "Special sticker ⭐", "Gift from teacher 🎁", "Special Dua ❤️"],
    "themes": { 
      "standard": "Standard Theme 🌿", 
      "garden": "Faith Garden 🌸", 
      "space": "Hafiz Sky 🌌",
      "ocean": "Depths of Knowledge 🌊",
      "desert": "Oasis of Giving 🏝️"
    },
    "timer": { "start": "Start Challenge ⏱️", "stop": "Stop", "finish": "Time's Up!", "lightning": "Lightning Star! ⚡" },
    "log": { "title": "📜 Heroes Log", "add": "{{name}} got +{{val}} points", "sub": "{{name}} lost -{{val}} points", "reset": "{{name}} points reset", "empty": "Log is empty" }
  },
  "de": {
    "title": "Helden-Sterne-Plattform ✨",
    "admin": { "placeholder": "Neuer Heldenname...", "add": "➕ Hinzufügen", "remove": "🗑️ Entfernen" },
    "card": { "hero": "Held", "remains": "Noch {{count}} Sterne bis zur Überraschung! 🎁", "encouragement": "Du bist großartig! ✨" },
    "controls": { "add": "Gut gemacht!", "sub": "Versuch es nochmal", "reset": "🔄 Neustart" },
    "surprise": { "title": "Ein Geschenk für unseren Helden! 🎁", "thanks": "Danke, Lehrer! ❤️" },
    "empty": "Noch keine Helden.. Füge einen Helden hinzu! 🚀",
    "alerts": { "exists": "Dieser Name existiert bereits!", "confirm_del": "Helden ({{name}}) löschen?", "confirm_reset": "Punkte für {{name}} zurücksetzen?" },

    "ranks": [
      { "min": 0, "title": "Keimling des Guten 🌱", "avatar": "🌱" },
      { "min": 10, "title": "Lies und steige auf 📖", "avatar": "📖" },
      { "min": 30, "title": "Licht der Leitung ✨", "avatar": "✨" },
      { "min": 60, "title": "Ritter der Moral 🛡️", "avatar": "🕌" },
      { "min": 100, "title": "Der kleine Hafiz 👑", "avatar": "👑" }
    ],
    "messages": [
      "Barakallahu Feek! ✨", 
      "MashaAllah! Weiter so 🌟", 
      "Möge Allah dein Wissen mehren 📚", 
      "Held der Sitzung! 🕌", 
      "Jazakallahu Khairan ❤️",
      "Wir sind stolz auf dich! ⭐",
      "Exzellent, Held! 🚀",
      "Immer vorwärts 🌈",
      "Möge Allah dich schützen 🙏",
      "Tolle Leistung! 💎"
    ],
    "rewards": ["5 Min. Spielzeit 🎈", "Sitzungsleiter heute 🕌", "Wähle Geschichte 📖", "Goldener Aufkleber ⭐", "Geschenk vom Lehrer 🎁", "Besonderes Dua ❤️"],
    "themes": { 
      "standard": "Standard-Design 🌿", 
      "garden": "Garten des Glaubens 🌸", 
      "space": "Hafiz-Himmel 🌌",
      "ocean": "Tiefen des Wissens 🌊",
      "desert": "Oase des Gebens 🏝️"
    },
    "timer": { "start": "Challenge starten ⏱️", "stop": "Stopp", "finish": "Zeit um!", "lightning": "Blitzstern! ⚡" },
    "log": { "title": "📜 Helden-Logbuch", "add": "{{name}} erhielt +{{val}} Punkte", "sub": "{{name}} verlor -{{val}} Punkte", "reset": "Punkte von {{name}} zurückgesetzt", "empty": "Logbuch ist leer" }
  }
};

let currentLang = localStorage.getItem("app_lang") || "ar";
let i18n = translations[currentLang];
