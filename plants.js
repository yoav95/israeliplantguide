export const filterGroups = [
  { title: { he: "1. בחרו סוג צמח", en: "1. Choose a plant type" }, input: "radio", keys: ["trees", "shrubs", "plants", "flowers", "climbers"] },
  { title: { he: "2. בחרו תנאי אור", en: "2. Choose lighting" }, input: "checkbox", keys: ["sun", "partial", "shade", "shaded"] },
];

export const tags = {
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
    id: "lavender", name: { he: "לבנדר", en: "Lavender" }, botanical: "Lavandula dentata",
    flowering: { he: "בעיקר אביב–סתיו; עשוי לפרוח גם בחורף מתון", en: "Mainly spring–autumn; may also bloom in mild winters" },
    description: { he: "ניחוח ים־תיכוני ופריחה סגולה שמכניסים רוגע לכל פינה.", en: "Mediterranean fragrance and soft purple flowers for a calmer corner." },
    care: { he: "גדלו בשמש ובמצע מנוקז היטב. השקו לאחר שהשכבה העליונה מתייבשת, והימנעו ממים עומדים. עמידות ליובש מתפתחת לאחר התבססות.", en: "Grow in sun and well-drained soil. Water after the upper soil dries; avoid standing water. Drought tolerance develops once established." },
    tags: ["sun", "balcony", "garden", "drought", "flowers", "fragrant"], water: 1,
    image: "photo-1499002238440-d264edd596ec", position: "center",
  },
  {
    id: "monstera", name: { he: "מונסטרה", en: "Monstera" }, botanical: "Monstera deliciosa",
    flowering: { he: "נדירה בבית; בצמח בוגר בחוץ בעיקר בעונה החמה", en: "Rare indoors; mature outdoor plants may bloom in the warm season" },
    description: { he: "עלים גדולים ואופי טרופי. קצת ג׳ונגל בפינה המוארת שלכם.", en: "Big, sculptural leaves. A little piece of the jungle in your light-filled home." },
    care: { he: "העדיפו אור רב ללא שמש צהריים ישירה ומקום מוגן מרוח וקור. השקו כשהסנטימטרים העליונים במצע מתייבשים. אינה מתאימה למאכל; הרחיקו מילדים וחיות מחמד.", en: "Provide bright indirect light and shelter from wind and cold. Water when the top few centimetres of soil dry. Not edible; keep away from children and pets." },
    tags: ["shade", "indoor", "balcony", "plants", "climbers"], water: 2,
    image: "photo-1501004318641-b39e6451bec6", position: "center",
  },
  {
    id: "rosemary", name: { he: "רוזמרין", en: "Rosemary" }, botanical: "Salvia rosmarinus",
    flowering: { he: "בעיקר בחורף ובאביב; תלוי בזן ובתנאים", en: "Mainly winter and spring; varies with variety and conditions" },
    description: { he: "ירוק, ריחני ומקומי באופי. מהגינה ישר אל המטבח.", en: "Evergreen, aromatic, and right at home here. From your garden to your kitchen." },
    care: { he: "אוהב שמש, אוורור וניקוז טוב. תנו למצע להתייבש חלקית בין השקיות. בעציץ ובגלי חום נדרשת בדיקת לחות תכופה יותר.", en: "Loves sun, airflow, and good drainage. Let soil partly dry between waterings. Check container moisture more often during hot spells." },
    tags: ["sun", "balcony", "garden", "drought", "fragrant", "shrubs"], water: 1,
    image: "photo-1515586000433-45406d8e6662", position: "center",
  },
  {
    id: "geranium", name: { he: "פלרגוניום", en: "Geranium" }, botanical: "Pelargonium × hortorum",
    flowering: { he: "בעיקר אביב–סתיו; פחות בחום קיצוני", en: "Mainly spring–autumn; slows in extreme heat" },
    description: { he: "כתם של צבע ושמחה. קלאסיקה של מרפסות ישראליות.", en: "A cheerful splash of colour. An Israeli balcony classic for good reason." },
    care: { he: "מתאים לשמש בוקר או לחצי צל מואר, במיוחד בקיץ החם. השקו כשהשכבה העליונה מתייבשת והסירו פרחים נבולים לעידוד פריחה.", en: "Give morning sun or bright partial shade, especially in hot summers. Water when the upper soil dries and remove faded blooms." },
    tags: ["sun", "partial", "balcony", "garden", "flowers"], water: 2,
    image: "photo-1593691509543-c55fb32d8de5", position: "center",
  },
  {
    id: "snake-plant", name: { he: "סנסיווריה", en: "Snake plant" }, botanical: "Dracaena trifasciata",
    flowering: { he: "נדירה בבית; לעיתים באביב או בקיץ", en: "Rare indoors; occasionally in spring or summer" },
    description: { he: "קווים נקיים, מעט השקיה. חבר ירוק גם למגדלים מתחילים.", en: "Clean lines and easy-going needs. A green companion for first-time growers." },
    care: { he: "מעדיפה אור עקיף בהיר, אך סובלת גם פחות אור. השקו רק לאחר שהמצע מתייבש היטב והגנו מקור. אינה מתאימה למאכל; הרחיקו מילדים וחיות מחמד.", en: "Prefers bright indirect light but tolerates lower light. Let soil dry thoroughly before watering and protect from cold. Not edible; keep away from children and pets." },
    tags: ["shade", "indoor", "drought", "plants"], water: 1,
    image: "photo-1593482892290-f54927ae1b7a", position: "center",
  },
  {
    id: "bougainvillea", name: { he: "בוגנוויליה", en: "Bougainvillea" }, botanical: "Bougainvillea spp.",
    flowering: { he: "בגלים מאביב עד סתיו; לעיתים מעבר לכך באקלים מתון", en: "In flushes from spring to autumn; sometimes longer in mild climates" },
    description: { he: "צבע ים־תיכוני שאי אפשר לפספס, למקום עם הרבה שמש.", en: "Unmistakable Mediterranean colour for a space with plenty of sunshine." },
    care: { he: "דורשת שמש ישירה וניקוז מצוין. מטפס נמרץ שזקוק למרחב ולתמיכה. לאחר התבססות חסכונית במים; ענפיה קוצניים.", en: "Needs direct sun and excellent drainage. A vigorous climber requiring space and support. Drought tolerant once established; stems have thorns." },
    tags: ["sun", "garden", "drought", "flowers", "climbers"], water: 1,
    image: "photo-1444021465936-c6ca81d39b84", position: "center",
  },
  {
    id: "basil", name: { he: "בזיליקום", en: "Basil" }, botanical: "Ocimum basilicum",
    flowering: { he: "קיץ–סתיו, אם לא קוטמים את ניצני הפריחה", en: "Summer–autumn, if flower buds are not pinched off" },
    description: { he: "הניחוח של הקיץ, במרחק קטיפה מהצלחת.", en: "The scent of summer, just a few fresh leaves away from your plate." },
    care: { he: "אוהב שמש בוקר והגנה משמש צהריים חזקה. שמרו על לחות מתונה בלי הצפה וקטמו קצוות לצמיחה מסועפת. רגיש לקור.", en: "Likes morning sun and protection from harsh afternoon heat. Keep moderately moist, not waterlogged, and pinch tips for bushier growth. Sensitive to cold." },
    tags: ["sun", "partial", "balcony", "garden", "fragrant", "plants"], water: 3,
    image: "photo-1618164436241-4473940d1f5c", position: "center",
  },
  {
    id: "pothos", name: { he: "פוטוס", en: "Golden pothos" }, botanical: "Epipremnum aureum",
    flowering: { he: "כמעט שאינו פורח בגידול ביתי; אין עונה צפויה", en: "Almost never flowers in cultivation; no predictable season" },
    description: { he: "עלים משתפלים ונגיעה של ירוק, גם על מדף קטן.", en: "Trailing green leaves that make even a small shelf feel alive." },
    care: { he: "מקמו באור עקיף וללא שמש חזקה. השקו כשהשכבה העליונה במצע מתייבשת. הגנו מקור. אינו מתאים למאכל; הרחיקו מילדים וחיות מחמד.", en: "Place in indirect light, away from harsh sun. Water when the upper soil dries and protect from cold. Not edible; keep away from children and pets." },
    tags: ["shade", "indoor", "balcony", "plants", "climbers"], water: 2,
    image: "photo-1614594975525-e45190c55d0b", position: "center",
  },
  {
    id: "jasmine", name: { he: "יסמין רפואי", en: "Common jasmine" }, botanical: "Jasminum officinale",
    flowering: { he: "סוף האביב–קיץ; לעיתים עד תחילת הסתיו", en: "Late spring–summer; sometimes into early autumn" },
    description: { he: "פרחים לבנים וריח עדין שממלא את פינת הישיבה.", en: "Delicate white flowers with a fragrance that drifts across the garden." },
    care: { he: "שתלו בשמש או בחצי צל עם תמיכה לטיפוס. השקו באופן סדיר בעונת הצמיחה, במיוחד בעציצים, תוך שמירה על ניקוז.", en: "Plant in sun or partial shade with climbing support. Water regularly during growth, especially in containers, while maintaining good drainage." },
    tags: ["sun", "partial", "balcony", "garden", "flowers", "fragrant", "climbers"], water: 2,
    image: "photo-1468327768560-75b778cbb551", position: "center",
  },
  {
    id: "olive", name: { he: "זית", en: "Olive tree" }, botanical: "Olea europaea",
    flowering: { he: "בעיקר באביב", en: "Mainly in spring" },
    description: { he: "עץ ים־תיכוני ירוק־עד בעל עלים כסופים וגזע מרשים.", en: "An evergreen Mediterranean tree with silvery leaves and a sculptural trunk." },
    care: { he: "שתלו בשמש מלאה ובקרקע מנוקזת היטב. השקו עצים צעירים באופן סדיר; לאחר התבססות העץ עמיד יותר ליובש. השאירו מקום לצמיחה.", en: "Plant in full sun and well-drained soil. Water young trees regularly; established trees are more drought tolerant. Allow room to grow." },
    tags: ["trees", "sun", "garden", "drought"], water: 1,
    image: "photo-1441974231531-c6227db76b6e", position: "center",
  },
  {
    id: "lemon", name: { he: "לימון", en: "Lemon tree" }, botanical: "Citrus limon",
    flowering: { he: "בעיקר באביב; ייתכנו גלי פריחה נוספים", en: "Mainly spring, with possible additional flushes" },
    description: { he: "עץ הדר ירוק־עד עם פריחה ריחנית ופירות צבעוניים.", en: "An evergreen citrus tree with fragrant flowers and colourful fruit." },
    care: { he: "גדלו בשמש ובקרקע מנוקזת. השקו באופן סדיר, במיוחד בעונה החמה, והימנעו מהצפה. הגנו על עצים צעירים מקור קיצוני.", en: "Grow in sun and well-drained soil. Water regularly, especially in hot weather, without waterlogging. Protect young trees from extreme cold." },
    tags: ["trees", "sun", "garden", "fragrant"], water: 2,
    image: "photo-1473448912268-2022ce9509d8", position: "center",
  },
  {
    id: "carob", name: { he: "חרוב", en: "Carob tree" }, botanical: "Ceratonia siliqua",
    flowering: { he: "בעיקר בסתיו", en: "Mainly in autumn" },
    description: { he: "עץ ים־תיכוני ירוק־עד עם צמרת רחבה ותרמילים.", en: "An evergreen Mediterranean tree with a broad canopy and long pods." },
    care: { he: "בחרו מקום שמשי עם ניקוז טוב ומרחב לצמרת ולשורשים. השקו באופן סדיר עד להתבססות; לאחר מכן העץ עמיד יחסית ליובש.", en: "Choose a sunny, well-drained site with room for the canopy and roots. Water regularly until established; afterward it is relatively drought tolerant." },
    tags: ["trees", "sun", "garden", "drought"], water: 1,
    image: "photo-1500530855697-b586d89ba3ee", position: "center",
  },
  {
    id: "mint", name: { he: "נענע", en: "Mint" }, botanical: "Mentha spicata",
    flowering: { he: "בעיקר בקיץ", en: "Mainly in summer" },
    description: { he: "צמח תבלין רענן וריחני למרפסת או לגינה.", en: "A fresh, fragrant herb for a balcony or garden." },
    care: { he: "גדלו בחצי צל מואר והשקו לשמירה על לחות מתונה. נענע מתפשטת במהירות; אפשר לגדל בעציץ כדי להגביל אותה.", en: "Grow in bright partial shade and water to keep the soil moderately moist. Mint spreads quickly; use a container to keep it in check." },
    tags: ["plants", "partial", "balcony", "garden", "fragrant"], water: 3,
    image: "photo-1618164436241-4473940d1f5c", position: "center",
  },
  {
    id: "cast-iron-plant", name: { he: "אספידיסטרה", en: "Cast iron plant" }, botanical: "Aspidistra elatior",
    flowering: { he: "נדירה בגידול ביתי; פרחים קטנים סמוך לקרקע", en: "Rare indoors; small flowers appear close to the soil" },
    description: { he: "צמח עלווה ירוק־עד המתאים גם למקומות מוצלים.", en: "An evergreen foliage plant that also tolerates shaded spaces." },
    care: { he: "מקמו בצל או באור עקיף והגנו משמש ישירה. השקו כשהשכבה העליונה של המצע מתייבשת, והימנעו מעודפי מים.", en: "Place in shade or indirect light, away from direct sun. Water when the top of the soil dries and avoid overwatering." },
    tags: ["plants", "shade", "shaded", "indoor"], water: 2,
    image: "photo-1501004318641-b39e6451bec6", position: "center",
  },
];

export function getPlants({ query = "", selected = [], sort = "recommended", language = "he", collection = plants } = {}) {
  const normalize = (text) => text.normalize("NFKC").toLocaleLowerCase().trim();
  const words = normalize(query).split(/\s+/).filter(Boolean);
  const result = collection.filter((plant) => {
    const text = normalize([
      plant.name.he, plant.name.en, plant.botanical,
      plant.description.he, plant.description.en,
      ...plant.tags.flatMap((tag) => [tags[tag].he, tags[tag].en]),
    ].join(" "));
    return selected.every((tag) => plant.tags.includes(tag)) && words.every((word) => text.includes(word));
  });
  if (sort === "name") result.sort((a, b) => a.name[language].localeCompare(b.name[language], language));
  if (sort === "water") result.sort((a, b) => (a.water === null) - (b.water === null) || (a.water ?? 0) - (b.water ?? 0));
  return result;
}
