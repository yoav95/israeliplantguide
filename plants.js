export const filterGroups = [
  { title: { he: "1. בחרו סוג צמח", en: "1. Choose a plant type" }, input: "radio", keys: ["trees", "shrubs", "plants", "flowers", "climbers", "spreading"] },
  { title: { he: "2. בחרו תנאי אור", en: "2. Choose lighting" }, input: "checkbox", keys: ["sun", "partial", "shade", "shaded"] },
];

export const tags = {
  spreading: {
    he: "צמחים משתרעים ונשפכים", en: "Spreading and trailing plants", icon: "leaf",
    description: { he: "צמחים שגדלים לרוחב, מכסים את הקרקע או נשפכים מעבר לשולי עציץ ואדנית.", en: "Plants that grow outward, cover the ground, or trail over the edge of a pot or planter." },
  },
  climbers: {
    he: "מטפסים", en: "Climbing plants", icon: "leaf",
    description: { he: "צמחים שגדלים כלפי מעלה בעזרת תמיכה, סבכה או עמוד. התאימו את התמיכה לשיטת הטיפוס ולגודל הצמח.", en: "Plants that grow upward with support, a trellis, or a pole. Match the support to their climbing habit and mature size." },
  },
  plants: {
    he: "צמחים", en: "Plants", icon: "leaf",
    description: { he: "צמחי עלווה ותבלין שאינם מסווגים כאן כעצים, שיחים או פרחים.", en: "Foliage plants and herbs not listed here as trees, shrubs, or flowers." },
  },
  sun: {
    he: "שמש ישירה", en: "Direct sunlight", icon: "sun",
    description: { he: "כ־6 שעות שמש ישירה ביום או יותר. בקיץ הישראלי חשוב לבדוק התאמה לשמש צהריים.", en: "About 6 or more hours of direct sun daily. Check tolerance to harsh Israeli afternoon sun." },
  },
  partial: {
    he: "חצי צל", en: "Partial shade", icon: "partial",
    description: { he: "כ־3–6 שעות שמש ביום, רצוי בבוקר, וצל בשעות החמות.", en: "About 3–6 hours of sun daily, preferably in the morning, with shade during the hottest hours." },
  },
  shade: {
    he: "צל מואר", en: "Bright shade", icon: "shade",
    description: { he: "הרבה אור טבעי ללא שמש ישירה, למשל ליד חלון מואר. לא פינה חשוכה.", en: "Plenty of natural light without direct sun, such as near a bright window. Not a dark corner." },
  },
  shaded: {
    he: "מוצל", en: "Shaded", icon: "shade",
    description: { he: "מקום מוצל עם מעט אור שמש ישיר או ללא שמש ישירה. גם צמחי צל זקוקים לאור טבעי.", en: "A shaded location with little or no direct sunlight. Shade-tolerant plants still need natural light." },
  },
  balcony: {
    he: "מתאים למרפסת", en: "Balcony friendly", icon: "pot",
    description: { he: "יכול לגדול בעציץ עם ניקוז. התאימו את גודל העציץ וההגנה מרוח לצמח.", en: "Can grow in a container with drainage. Choose a suitable pot size and shelter from wind." },
  },
  garden: {
    he: "מתאים לגינה", en: "Garden friendly", icon: "leaf",
    description: { he: "מתאים לשתילה באדמה בחוץ, עם מרווח לצמיחה ותנאי אור מתאימים.", en: "Suitable for planting outdoors in the ground, with room to grow and the right light." },
  },
  indoor: {
    he: "בתוך הבית", en: "Indoor", icon: "home",
    description: { he: "מתאים לגידול בבית עם אור טבעי מתאים, הרחק מזרם מזגן ישיר.", en: "Suitable for growing inside with appropriate natural light, away from direct air-conditioning." },
  },
  drought: {
    he: "חסכוני במים", en: "Drought tolerant", icon: "water",
    description: { he: "זקוק לפחות מים לאחר התבססות. בעציץ ובחום כבד עדיין נדרשת השקיה.", en: "Needs less water once established. Containers and extreme heat still require watering." },
  },
  flowers: {
    he: "פרחים", en: "Flowers", icon: "flower",
    description: { he: "מוסיף פרחים בעונת הפריחה שלו, לא בהכרח לאורך כל השנה.", en: "Produces flowers in its flowering season, not necessarily throughout the year." },
  },
  trees: {
    he: "עצים", en: "Trees", icon: "tree",
    description: { he: "צמחים בעלי גזע וצמרת. חשוב להשאיר מקום לשורשים ולגודל העץ בבגרותו.", en: "Plants with a woody trunk and canopy. Allow space for roots and the tree's mature size." },
  },
  shrubs: {
    he: "שיחים", en: "Shrubs", icon: "hedge",
    description: { he: "צמחים מעוצים המסתעפים לרוב מבסיסם. הגובה והרוחב תלויים בזן, בתנאי הגידול ובגיזום.", en: "Woody plants that usually branch from the base. Height and width depend on variety, growing conditions, and pruning." },
  },
  fragrant: {
    he: "צמח ריחני", en: "Fragrant", icon: "leaf",
    description: { he: "בעל פרחים או עלים ריחניים, לעיתים בעיקר במגע או בעונת הפריחה.", en: "Has scented flowers or leaves, sometimes most noticeable when touched or during flowering." },
  },
};

export const plants = [
  {
    "id": "catalog-אסטילבה",
    "name": {
      "he": "אסטילבה",
      "en": "Astilbe"
    },
    "botanical": "Astilbe spp.",
    "description": {
      "he": "צמח עשבוני רב שנתי בעל תפרחות גבוהות ומרשימות. מתאים לערוגות מוצלות.",
      "en": ""
    },
    "light": "צל מלא עד חצי צל",
    "flowering": {
      "he": "אביב עד קיץ, בהתאם לזן ולאקלים",
      "en": ""
    },
    "flowerColor": "ורוד, לבן, אדום וסגול",
    "growthType": "עשבוני רב שנתי",
    "care": {
      "he": "זקוק לקרקע עשירה ולחה באופן קבוע. רגיש ליובש ולחום הישראלי.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "shaded",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-כומתן יפני",
    "name": {
      "he": "כומתן יפני",
      "en": "Japanese Leopard Plant"
    },
    "botanical": "Farfugium japonicum",
    "description": {
      "he": "צמח בעל עלים גדולים, עגולים ודקורטיביים. יוצר גוש רחב ומרשים.",
      "en": ""
    },
    "light": "צל מלא",
    "flowering": {
      "he": "סתיו",
      "en": ""
    },
    "flowerColor": "צהוב",
    "growthType": "עשבוני רב שנתי, מתפשט לגוש",
    "care": {
      "he": "פרחים דמויי סביון על גבעולים גבוהים. מתאים במיוחד לאזורים מוצלים.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "shaded"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-מורדניה",
    "name": {
      "he": "מורדניה",
      "en": ""
    },
    "botanical": "",
    "description": {
      "he": "שם הצמח כפי שנמסר ברשימה. נדרש אימות של השם כדי להוסיף תיאור בוטני מדויק.",
      "en": ""
    },
    "light": "צל",
    "flowering": {
      "he": "",
      "en": ""
    },
    "flowerColor": "",
    "growthType": "",
    "care": {
      "he": "מומלץ לאמת את שם הצמח.",
      "en": ""
    },
    "tags": [
      "plants",
      "shaded"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-פלקטרנטוס רוי גולד",
    "name": {
      "he": "פלקטרנטוס רוי גולד",
      "en": "Plectranthus Roy Gold"
    },
    "botanical": "Plectranthus spp. 'Roy Gold'",
    "description": {
      "he": "צמח בעל עלווה בהירה בגווני זהוב וירוק. משמש ליצירת ניגודיות ושבירת גושי צבע בגינה.",
      "en": ""
    },
    "light": "צל מואר עד חצי צל",
    "flowering": {
      "he": "לא משמעותית לצורכי נוי",
      "en": ""
    },
    "flowerColor": "לא משמעותית",
    "growthType": "עשבוני, משתרע",
    "care": {
      "he": "מתאים ליצירת כתמי צבע בהירים בין צמחים בעלי עלווה כהה.",
      "en": ""
    },
    "tags": [
      "plants",
      "shade",
      "partial",
      "spreading"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-פיטוספורום יפני",
    "name": {
      "he": "פיטוספורום יפני",
      "en": "Japanese Pittosporum"
    },
    "botanical": "Pittosporum tobira",
    "description": {
      "he": "שיח ירוק עד בעל עלים מבריקים ומראה מסודר. מתאים גם לשתילה במכלים.",
      "en": ""
    },
    "light": "חצי צל עד שמש מלאה",
    "flowering": {
      "he": "אביב",
      "en": ""
    },
    "flowerColor": "לבן עד קרם",
    "growthType": "שיח",
    "care": {
      "he": "עמיד יחסית ומתאים גם לתנאי שמש.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "partial",
      "sun"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-וינקה מג'ור",
    "name": {
      "he": "וינקה מג'ור",
      "en": "Greater Periwinkle"
    },
    "botanical": "Vinca major",
    "description": {
      "he": "צמח כיסוי משתרע בעל גבעולים נשפכים. מתאים לכיסוי קרקע ולאדניות מוצלות.",
      "en": ""
    },
    "light": "צל עד חצי צל",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "סגול-כחלחל",
    "growthType": "משתרע ונשפך",
    "care": {
      "he": "חשוב להבדיל מווינקה רגילה. מתאים במיוחד לאדניות שבהן רוצים צמח נשפך.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "shaded",
      "partial",
      "spreading"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-דיאנלה",
    "name": {
      "he": "דיאנלה",
      "en": "Flax Lily"
    },
    "botanical": "Dianella spp.",
    "description": {
      "he": "צמח בעל עלים ארוכים וצרים היוצרים מראה דמוי עשב נוי. מתאים למסלעות, ערוגות ומכלים.",
      "en": ""
    },
    "light": "חצי צל עד שמש חלקית, בהתאם למין",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "כחול, סגול או לבן, בהתאם למין",
    "growthType": "עשבוני רב שנתי, יוצר גושים",
    "care": {
      "he": "עשוי להפיק פירות דקורטיביים בגווני כחול.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-קמליה",
    "name": {
      "he": "קמליה",
      "en": "Camellia"
    },
    "botanical": "Camellia japonica",
    "description": {
      "he": "שיח ירוק עד בעל פרחים גדולים ומרשימים. מכונה לעיתים ורד הצל.",
      "en": ""
    },
    "light": "צל מואר עד חצי צל",
    "flowering": {
      "he": "חורף עד אביב",
      "en": ""
    },
    "flowerColor": "לבן, ורוד, אדום וגוונים משולבים",
    "growthType": "שיח",
    "care": {
      "he": "אוהבת קרקע חומצית, עשירה ומנוקזת. רגישה למים ולקרקע גירנית.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "shade",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-בן עוזרר הודי",
    "name": {
      "he": "בן עוזרר הודי",
      "en": "Indian Hawthorn"
    },
    "botanical": "Rhaphiolepis indica",
    "description": {
      "he": "שיח ירוק עד בעל עלים מבריקים ופריחה צפופה. מתאים כצמח רקע, לגדר נמוכה ולמכלים.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב מוקדם",
      "en": ""
    },
    "flowerColor": "לבן או ורוד",
    "growthType": "שיח קומפקטי",
    "care": {
      "he": "עמיד יחסית וחסכוני במים לאחר התבססות.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-בן עוזרר סנו מיידן",
    "name": {
      "he": "בן עוזרר סנו מיידן",
      "en": "Snow Maiden Indian Hawthorn"
    },
    "botanical": "Rhaphiolepis indica 'Snow Maiden'",
    "description": {
      "he": "זן של בן עוזרר הודי בעל פריחה לבנה ומראה קומפקטי.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב מוקדם",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "שיח קומפקטי",
    "care": {
      "he": "מתאים לערוגות ולמכלים.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-דורנטה תאילנדית",
    "name": {
      "he": "דורנטה תאילנדית",
      "en": "Golden Dewdrop"
    },
    "botanical": "Duranta erecta",
    "description": {
      "he": "שיח בעל עלווה דקורטיבית ופריחה עדינה. קיימים זנים בעלי עלים מגוונים או בהירים.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב עד סתיו",
      "en": ""
    },
    "flowerColor": "סגול, כחול או לבן",
    "growthType": "שיח",
    "care": {
      "he": "עשויה להפיק פירות כתומים. הפירות רעילים ואין לאכול אותם.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-אגפנתוס",
    "name": {
      "he": "אגפנתוס",
      "en": "African Lily"
    },
    "botanical": "Agapanthus spp.",
    "description": {
      "he": "צמח בעל עלים ארוכים וגבעולי פריחה גבוהים הנושאים כדורי פרחים.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "כחול, סגול או לבן",
    "growthType": "עשבוני רב שנתי, יוצר גושים",
    "care": {
      "he": "מתאים מאוד למכלים ולערוגות.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "sun",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-ברונפלסיה",
    "name": {
      "he": "ברונפלסיה",
      "en": "Yesterday Today and Tomorrow"
    },
    "botanical": "Brunfelsia spp.",
    "description": {
      "he": "שיח בעל פרחים ריחניים המשנים את צבעם עם הזמן.",
      "en": ""
    },
    "light": "חצי צל עד שמש חלקית",
    "flowering": {
      "he": "אביב עד קיץ, ולעיתים בגלים נוספים",
      "en": ""
    },
    "flowerColor": "סגול, לילך ולבן",
    "growthType": "שיח",
    "care": {
      "he": "הפרחים משנים את צבעם מסגול ללבן. כל חלקי הצמח רעילים.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "partial",
      "fragrant"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-מרווה קטנה",
    "name": {
      "he": "מרווה קטנה",
      "en": "Small-leaved Sage"
    },
    "botanical": "Salvia microphylla",
    "description": {
      "he": "בן שיח בעל עלים קטנים ופריחה צבעונית. מתאים לגינות טבעיות ולערוגות.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב עד סתיו, לעיתים בגלים",
      "en": ""
    },
    "flowerColor": "אדום, ורוד או סגול",
    "growthType": "בן שיח",
    "care": {
      "he": "גיזום לאחר גלי הפריחה עשוי לעודד צימוח ופריחה מחודשת.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-מרווה צחורה",
    "name": {
      "he": "מרווה צחורה",
      "en": "White Sage"
    },
    "botanical": "Salvia apiana",
    "description": {
      "he": "צמח בעל עלווה בהירה ואפורה-לבנה ומראה ארומטי.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "לבן עד לבנדר בהיר",
    "growthType": "בן שיח",
    "care": {
      "he": "זקוקה לקרקע מנוקזת מאוד ואינה אוהבת עודפי מים.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-צסטרום לילי",
    "name": {
      "he": "צסטרום לילי",
      "en": "Night-blooming Jasmine"
    },
    "botanical": "Cestrum nocturnum",
    "description": {
      "he": "שיח בעל פרחים קטנים וריח עוצמתי במיוחד, בעיקר בשעות הערב והלילה.",
      "en": ""
    },
    "light": "שמש חלקית עד מלאה",
    "flowering": {
      "he": "אביב עד סתיו, לעיתים לאורך השנה באזורים חמים",
      "en": ""
    },
    "flowerColor": "לבן-ירקרק",
    "growthType": "שיח",
    "care": {
      "he": "נבחר בעיקר בזכות הריח החזק. הצמח רעיל.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "partial",
      "sun",
      "fragrant"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-אדמום גדול גביע",
    "name": {
      "he": "אדמום גדול גביע",
      "en": "Abutilon"
    },
    "botanical": "",
    "description": {
      "he": "צמח בעל פרחים גדולים ודקורטיביים. מתאים להוספת צבע לגינה בעונה הקרירה.",
      "en": ""
    },
    "light": "שמש חלקית עד מלאה",
    "flowering": {
      "he": "חורף עד אביב, בהתאם למין",
      "en": ""
    },
    "flowerColor": "משתנה בהתאם לזן",
    "growthType": "שיח",
    "care": {
      "he": "מומלץ לאמת את המין המדויק לפני הוספת שם בוטני.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "partial",
      "sun"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-אדננטוס",
    "name": {
      "he": "אדננטוס",
      "en": "Woollybush"
    },
    "botanical": "Adenanthos spp.",
    "description": {
      "he": "שיח אוסטרלי בעל עלווה עדינה ומרקם מיוחד. מתאים כצמח בעל עניין מבני.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל, בהתאם למין",
    "flowering": {
      "he": "חורף עד אביב, בהתאם למין",
      "en": ""
    },
    "flowerColor": "אדום או ורוד, בהתאם למין",
    "growthType": "שיח",
    "care": {
      "he": "חשוב להקפיד על ניקוז מצוין.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-גאורה קיפחת",
    "name": {
      "he": "גאורה קיפחת",
      "en": "Whirling Butterflies"
    },
    "botanical": "Gaura lindheimeri",
    "description": {
      "he": "צמח בעל פריחה עדינה הנעה ברוח ומראה אוורירי. מתאים לערוגות שמש.",
      "en": ""
    },
    "light": "שמש מלאה, רצוי לפחות 6 שעות ביום",
    "flowering": {
      "he": "אביב עד סתיו",
      "en": ""
    },
    "flowerColor": "לבן או ורוד",
    "growthType": "עשבוני רב שנתי",
    "care": {
      "he": "מתאים לגינות טבעיות ולשתילה בקבוצות.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "sun"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-סטרפטוסולן ג'מיסון",
    "name": {
      "he": "סטרפטוסולן ג'מיסון",
      "en": "Marmalade Bush"
    },
    "botanical": "Streptosolen jamesonii",
    "description": {
      "he": "שיח בעל נפח בינוני ופריחה מרובת פרחים בצורת משפך.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל באזורים חמים",
    "flowering": {
      "he": "חורף עד אביב, בהתאם לתנאים",
      "en": ""
    },
    "flowerColor": "כתום, צהוב ואדום",
    "growthType": "שיח",
    "care": {
      "he": "מתאים ליצירת גובה ונפח בינוני בגינה.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-לנטנה ג'ם קומפקט",
    "name": {
      "he": "לנטנה ג'ם קומפקט",
      "en": "Lantana Gem Compact"
    },
    "botanical": "Lantana camara",
    "description": {
      "he": "שיח נמוך וצפוף בעל פריחה שופעת ומתמשכת. מתאים לערוגות ולשולי שבילים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד סתיו",
      "en": ""
    },
    "flowerColor": "משתנה לפי הזן",
    "growthType": "שיח קומפקטי",
    "care": {
      "he": "עמידה לחום וליובש לאחר התבססות. פירותיה רעילים.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-ציפורן הסלעים",
    "name": {
      "he": "ציפורן הסלעים",
      "en": "Rock Pink"
    },
    "botanical": "Dianthus spp.",
    "description": {
      "he": "צמח בעל פרחים צבעוניים ועלווה צרה. מתאים למסלעות, לערוגות ולשולי אדניות.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד קיץ, לעיתים בגלים",
      "en": ""
    },
    "flowerColor": "ורוד, אדום ולבן",
    "growthType": "עשבוני רב שנתי או בן שיח נמוך",
    "care": {
      "he": "מעדיף קרקע מנוקזת.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "sun"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-געדה שיחנית",
    "name": {
      "he": "געדה שיחנית",
      "en": "Bush Germander"
    },
    "botanical": "Teucrium fruticans",
    "description": {
      "he": "שיח ים תיכוני בעל עלווה אפורה-כסופה ופרחים עדינים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "חורף עד אביב ולעיתים בגלים נוספים",
      "en": ""
    },
    "flowerColor": "כחול עד סגול בהיר",
    "growthType": "שיח",
    "care": {
      "he": "עמיד יחסית ליובש ומתאים לגינון חסכוני במים.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "drought"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-חרצית שיחית",
    "name": {
      "he": "חרצית שיחית",
      "en": "Shrub Chrysanthemum"
    },
    "botanical": "Argyranthemum frutescens",
    "description": {
      "he": "שיח פורח היוצר כדור פריחה צפוף ומרשים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב, בעיקר פברואר עד מאי",
      "en": ""
    },
    "flowerColor": "לבן, ורוד או צהוב",
    "growthType": "בן שיח מעוגל",
    "care": {
      "he": "מומלץ לשתול בסתיו, בעיקר בנובמבר-דצמבר, כדי לאפשר התבססות לפני פריחת האביב.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-תפוז סיני",
    "name": {
      "he": "תפוז סיני",
      "en": "Kumquat"
    },
    "botanical": "Citrus japonica",
    "description": {
      "he": "עץ פרי קטן בעל פירות כתומים שאפשר לאכול עם הקליפה.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "עץ קטן",
    "care": {
      "he": "מתאים מאוד לגידול במכלים. הפרי מבשיל בדרך כלל בחורף.",
      "en": ""
    },
    "tags": [
      "trees",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-לימון סיני",
    "name": {
      "he": "לימון סיני",
      "en": "Chinese Lemon"
    },
    "botanical": "",
    "description": {
      "he": "עץ הדר קטן המתאים לגידול במכלים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד קיץ, ולעיתים בגלים נוספים",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "עץ קטן",
    "care": {
      "he": "נדרש אימות של הזן המדויק.",
      "en": ""
    },
    "tags": [
      "trees",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-פינגר ליים",
    "name": {
      "he": "פינגר ליים",
      "en": "Finger Lime"
    },
    "botanical": "Citrus australasica",
    "description": {
      "he": "עץ הדר בעל פירות מאורכים המכילים שלפוחיות מיץ קטנות דמויות קוויאר.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "שיח או עץ קטן",
    "care": {
      "he": "מתאים לגידול במכל גדול. חשוב להקפיד על השקיה וניקוז.",
      "en": ""
    },
    "tags": [
      "trees",
      "shrubs",
      "sun",
      "partial",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-לימון ננסי",
    "name": {
      "he": "לימון ננסי",
      "en": "Dwarf Lemon"
    },
    "botanical": "Citrus limon",
    "description": {
      "he": "עץ לימון קטן המתאים לגידול במרפסות ובמכלים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד סתיו, בגלים",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "עץ קטן",
    "care": {
      "he": "זקוק לשמש, השקיה סדירה ודישון מתאים להדרים.",
      "en": ""
    },
    "tags": [
      "trees",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-גויאבה תותית",
    "name": {
      "he": "גויאבה תותית",
      "en": "Strawberry Guava"
    },
    "botanical": "Psidium cattleianum",
    "description": {
      "he": "עץ פרי קטן בעל פירות אדומים או צהובים בעלי טעם המזכיר תות.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "עץ קטן או שיח גדול",
    "care": {
      "he": "מתאימה למכלים גדולים.",
      "en": ""
    },
    "tags": [
      "trees",
      "shrubs",
      "sun",
      "partial",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-גויאבה ננסית",
    "name": {
      "he": "גויאבה ננסית",
      "en": "Dwarf Guava"
    },
    "botanical": "Psidium guajava",
    "description": {
      "he": "גויאבה בעלת צימוח קטן יחסית המתאימה לגידול במכלים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד סתיו, בהתאם לתנאים",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "עץ קטן",
    "care": {
      "he": "חשוב לבדוק את הזן הננסי המדויק.",
      "en": ""
    },
    "tags": [
      "trees",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-פיטנגו",
    "name": {
      "he": "פיטנגו",
      "en": "Surinam Cherry"
    },
    "botanical": "Eugenia uniflora",
    "description": {
      "he": "שיח או עץ קטן בעל עלווה צפופה ופירות צבעוניים.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "שיח גדול או עץ קטן",
    "care": {
      "he": "מתאים לגידול במכלים. פירותיו אכילים.",
      "en": ""
    },
    "tags": [
      "trees",
      "shrubs",
      "sun",
      "partial",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-פיג'ויה",
    "name": {
      "he": "פיג'ויה",
      "en": "Pineapple Guava"
    },
    "botanical": "Acca sellowiana",
    "description": {
      "he": "שיח או עץ קטן בעל עלים ירוקים עם גוון כסוף בצדם התחתון ופרחים מיוחדים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד תחילת קיץ",
      "en": ""
    },
    "flowerColor": "לבן עם אבקנים אדומים",
    "growthType": "שיח או עץ קטן",
    "care": {
      "he": "פירות אכילים. בגידול במכל מומלץ לבחור מכל גדול.",
      "en": ""
    },
    "tags": [
      "trees",
      "shrubs",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-פלומריה ריחנית",
    "name": {
      "he": "פלומריה ריחנית",
      "en": "Frangipani"
    },
    "botanical": "Plumeria rubra",
    "description": {
      "he": "עץ קטן בעל ענפים בשרניים ופרחים ריחניים ומרשימים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "קיץ עד סתיו",
      "en": ""
    },
    "flowerColor": "לבן, ורוד, צהוב ואדום, בהתאם לזן",
    "growthType": "עץ קטן",
    "care": {
      "he": "צמח נשיר בחורף. זקוק לחום ולניקוז טוב.",
      "en": ""
    },
    "tags": [
      "trees",
      "sun",
      "balcony",
      "fragrant"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-דודוניאה",
    "name": {
      "he": "דודוניאה",
      "en": "Hopbush"
    },
    "botanical": "Dodonaea viscosa",
    "description": {
      "he": "שיח ירוק עד בעל עלווה צפופה ופירות מכונפים דקורטיביים.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב",
      "en": ""
    },
    "flowerColor": "ירקרק ולא בולט",
    "growthType": "שיח",
    "care": {
      "he": "עמידה יחסית ליובש ולרוחות.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-ננדינה תרבותית",
    "name": {
      "he": "ננדינה תרבותית",
      "en": "Heavenly Bamboo"
    },
    "botanical": "Nandina domestica",
    "description": {
      "he": "שיח בעל עלווה עדינה שמשנה צבעים לאורך השנה, לעיתים בגווני אדום וברונזה.",
      "en": ""
    },
    "light": "שמש חלקית עד חצי צל",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "שיח",
    "care": {
      "he": "מייצר פירות אדומים דקורטיביים.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "partial",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-בראיניה לבנה מושלגת",
    "name": {
      "he": "בראיניה לבנה מושלגת",
      "en": "Snowbush"
    },
    "botanical": "Breynia disticha",
    "description": {
      "he": "שיח בעל עלים קטנים ומגוונים בגווני ירוק, לבן ולעיתים ורוד.",
      "en": ""
    },
    "light": "שמש חלקית עד חצי צל",
    "flowering": {
      "he": "הפריחה אינה משמעותית",
      "en": ""
    },
    "flowerColor": "לא בולט",
    "growthType": "שיח",
    "care": {
      "he": "נבחר בעיקר בזכות העלווה הצבעונית. רגיש לקור.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "partial",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-ברזילי הדור מגוון",
    "name": {
      "he": "ברזילי הדור מגוון",
      "en": "New Zealand Christmas Tree"
    },
    "botanical": "Metrosideros excelsa",
    "description": {
      "he": "שיח או עץ בעל עלים עבים וגוון כסוף-ירוק. ידוע בפריחה בולטת.",
      "en": ""
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "סוף החורף עד האביב, בהתאם לאקלים",
      "en": ""
    },
    "flowerColor": "אדום",
    "growthType": "שיח גדול או עץ",
    "care": {
      "he": "מתאים למרפסת גדולה. חשוב לבדוק את הזן המגוון ואת ממדיו הסופיים.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "trees",
      "flowers",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-ליקופילום",
    "name": {
      "he": "ליקופילום",
      "en": "Texas Ranger"
    },
    "botanical": "Leucophyllum frutescens",
    "description": {
      "he": "שיח בעל עלווה אפורה-כסופה ופריחה מרשימה לאחר שינויי לחות או גשם.",
      "en": ""
    },
    "light": "שמש מלאה וחזקה",
    "flowering": {
      "he": "קיץ עד סתיו, ולעיתים בגלים נוספים",
      "en": ""
    },
    "flowerColor": "סגול או ורוד",
    "growthType": "שיח",
    "care": {
      "he": "עמיד מאוד ליובש ודורש קרקע מנוקזת.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "balcony",
      "drought"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-דיאטס",
    "name": {
      "he": "דיאטס",
      "en": "African Iris"
    },
    "botanical": "Dietes spp.",
    "description": {
      "he": "צמח בעל עלים ארוכים וגבעולי פריחה עם פרחים המזכירים אירוסים.",
      "en": ""
    },
    "light": "שמש מלאה עד חצי צל",
    "flowering": {
      "he": "אביב עד סתיו, בהתאם למין",
      "en": ""
    },
    "flowerColor": "לבן או צהוב עם סימונים כהים",
    "growthType": "עשבוני רב שנתי, יוצר גושים",
    "care": {
      "he": "מתאים למכלים ולערוגות.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "sun",
      "partial",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-מורן מבריק",
    "name": {
      "he": "מורן מבריק",
      "en": "Shiny Viburnum"
    },
    "botanical": "Viburnum odoratissimum",
    "description": {
      "he": "שיח ירוק עד בעל עלים גדולים ומבריקים ופריחה לבנה.",
      "en": ""
    },
    "light": "שמש חלקית עד מלאה",
    "flowering": {
      "he": "אביב",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "שיח גדול",
    "care": {
      "he": "מתאים כצמח רקע או כצמח מוקד במכל גדול.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "partial",
      "sun",
      "balcony"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-טברנמונטנה",
    "name": {
      "he": "טברנמונטנה",
      "en": "Crape Jasmine"
    },
    "botanical": "Tabernaemontana divaricata",
    "description": {
      "he": "שיח ירוק עד בעל עלים מבריקים ופרחים לבנים בעלי מראה אלגנטי.",
      "en": ""
    },
    "light": "שמש חלקית עד חצי צל",
    "flowering": {
      "he": "אביב עד סתיו, לעיתים לאורך השנה",
      "en": ""
    },
    "flowerColor": "לבן",
    "growthType": "שיח",
    "care": {
      "he": "הפרחים ריחניים. מתאים למקומות מוגנים ורגישים לקור.",
      "en": ""
    },
    "tags": [
      "shrubs",
      "flowers",
      "partial",
      "balcony",
      "fragrant"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-נמסיה",
    "name": {
      "he": "נמסיה",
      "en": "Nemesia"
    },
    "botanical": "Nemesia spp.",
    "description": {
      "he": "צמח פורח בעל פרחים צבעוניים ושפע פריחה. מתאים לערוגות ולאדניות חורף.",
      "en": ""
    },
    "light": "שמש חלקית, עם מספר שעות שמש ישירה ביום",
    "flowering": {
      "he": "חורף עד אביב ותחילת קיץ",
      "en": ""
    },
    "flowerColor": "מגוון רחב של צבעים",
    "growthType": "עשבוני נמוך",
    "care": {
      "he": "מומלץ לשתול בסתיו. לרוב מתקשה לשרוד את הקיץ הישראלי, אף שיש זנים רב שנתיים.",
      "en": ""
    },
    "tags": [
      "plants",
      "flowers",
      "partial"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-לגרסטרמיה הודית",
    "name": {
      "he": "לגרסטרמיה הודית",
      "en": "Crape Myrtle"
    },
    "botanical": "Lagerstroemia indica",
    "description": {
      "he": "עץ קטן או שיח גדול, נשיר, בעל גזע פיסולי וקליפה חלקה ודקורטיבית. מתכסה באשכולות פריחה גדולים ובולטים בקיץ.",
      "en": "A small deciduous tree or large shrub with a sculptural trunk and attractive smooth bark. Produces large, showy flower clusters in summer."
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "קיץ עד תחילת הסתיו",
      "en": "Summer to early autumn"
    },
    "flowerColor": "ורוד, סגול, אדום ולבן",
    "growthType": "עץ קטן או שיח גדול, נשיר",
    "care": {
      "he": "מתאים לאקלים הישראלי וזקוק לשמש מלאה כדי לפרוח היטב. יש לשתול בקרקע מנוקזת ולהשקות באופן סדיר, במיוחד בתקופת הצמיחה והפריחה. גיזום נכון בסוף החורף יכול לעודד צמיחה ופריחה.",
      "en": "Well suited to the Israeli climate and needs full sun for abundant flowering. Plant in well-drained soil and water regularly, especially during active growth and flowering. Appropriate late-winter pruning can encourage new growth and flowering."
    },
    "tags": [
      "trees",
      "flowers",
      "sun",
      "garden"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-שיח אברהם מצוי",
    "name": {
      "he": "שיח אברהם מצוי",
      "en": "Chaste Tree"
    },
    "botanical": "Vitex agnus-castus",
    "description": {
      "he": "שיח גדול או עץ קטן נשיר, בעל עלים מאוצבעים וריחניים ואשכולות פריחה סגולים ועדינים. מושך דבורים ומאביקים ומתאים במיוחד לגינות ים תיכוניות.",
      "en": "A large deciduous shrub or small tree with aromatic, hand-shaped leaves and delicate clusters of purple flowers. Attracts bees and other pollinators and suits Mediterranean gardens."
    },
    "light": "שמש מלאה",
    "flowering": {
      "he": "אביב עד קיץ",
      "en": "Spring to summer"
    },
    "flowerColor": "סגול, ורוד ולבן",
    "growthType": "שיח גדול או עץ קטן, נשיר",
    "care": {
      "he": "צמח חסון וחסכוני במים לאחר התבססות. מתאים למגוון קרקעות ולתנאי האקלים בארץ. מומלץ לשתול בשמש מלאה ולגזום בסוף החורף לפי הצורך לעיצוב הצמח ולעידוד צימוח חדש.",
      "en": "A tough, drought-tolerant plant once established. Adaptable to various soil types and Israeli growing conditions. Plant in full sun and prune in late winter as needed to shape the plant and encourage new growth."
    },
    "tags": [
      "shrubs",
      "flowers",
      "sun",
      "garden",
      "drought",
      "fragrant"
    ],
    "water": null,
    "image": ""
  },
  {
    "id": "catalog-ליריופה",
    "name": {
      "he": "ליריופה",
      "en": "Lilyturf"
    },
    "botanical": "Liriope muscari",
    "description": {
      "he": "צמח עשבוני רב שנתי ירוק-עד, בעל עלים צרים וארוכים המזכירים דשא. יוצר גושים צפופים ומוציא עמודי פריחה עם פרחים קטנים בגווני סגול.",
      "en": "An evergreen perennial with long, narrow, grass-like leaves. Forms dense clumps and produces upright flower spikes with small purple blossoms."
    },
    "light": "חצי צל עד צל מלא",
    "flowering": {
      "he": "קיץ עד סתיו",
      "en": "Summer to autumn"
    },
    "flowerColor": "סגול ולבנדר",
    "growthType": "עשבוני רב שנתי, יוצר גושים",
    "care": {
      "he": "צמח עמיד ונוח לגידול, מתאים במיוחד לערוגות מוצלות, לשולי שבילים ולכיסוי קרקע. מעדיף קרקע מנוקזת והשקיה סדירה בתקופת ההתבססות. לאחר התבססות מסוגל להתמודד גם עם תקופות יובש. גיזום העלים הישנים בסוף החורף מעודד התחדשות.",
      "en": "A hardy, low-maintenance plant, especially suitable for shaded beds, pathway borders and ground cover. Prefers well-drained soil and regular watering while establishing. Becomes drought tolerant once established. Cutting back old foliage in late winter encourages fresh growth."
    },
    "tags": [
      "plants",
      "flowers",
      "shaded",
      "shade",
      "partial",
      "garden",
      "drought"
    ],
    "water": null,
    "image": ""
  }
];

export function getPlants({ query = "", selected = [], sort = "recommended", language = "he", collection = plants } = {}) {
  const normalize = (text) => text.normalize("NFKC").toLocaleLowerCase().trim();
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const result = collection.filter((plant) => {
    const text = normalize([
      plant.name.he, plant.name.en, plant.botanical,
      plant.description.he, plant.description.en, plant.light || "", plant.flowerColor || "", plant.growthType || "",
      ...plant.tags.flatMap((tag) => [tags[tag].he, tags[tag].en]),
    ].join(" "));
    return selected.every((tag) => plant.tags.includes(tag)) && words.every((word) => text.includes(word));
  });
  if (sort === "name") result.sort((a, b) => a.name[language].localeCompare(b.name[language], language));
  if (sort === "water") result.sort((a, b) => (a.water === null) - (b.water === null) || (a.water ?? 0) - (b.water ?? 0));
  return result;
}
