export type CategoryId =
  | "newborn"
  | "diapers-hygiene"
  | "clothes"
  | "feeding"
  | "sleep-bath"
  | "bags-shoes"
  | "toys-gear"
  | "mother-care";

export interface Category {
  id: CategoryId;
  name: string;
  shortName: string;
  accent: "blue" | "pink";
}

export interface ProductItem {
  id: number;
  categoryId: CategoryId;
  name: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  searchKeywords: string[];
}

export const WHATSAPP_NUMBER = "94769482011";
export const WHATSAPP_DISPLAY = "+94 76 948 2011";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildItemInquiryMessage(itemName: string): string {
  return `ආයුබෝවන් Baby World! මට මේ භාණ්ඩය පිළිබඳ විස්තර දැනගන්න පුළුවන්ද: ${itemName}`;
}

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1773243086679-20c427d28092?auto=format&fit=crop&w=1200&q=85";

export const PACKAGE_IMAGES = {
  hospitalBag:
    "https://plus.unsplash.com/premium_photo-1671028547420-a541b5a1243e?auto=format&fit=crop&w=1000&q=80",
  giftPack:
    "https://plus.unsplash.com/premium_photo-1770663799138-507b1c5ab41b?auto=format&fit=crop&w=1000&q=80",
};

export const CATEGORIES: Category[] = [
  {
    id: "newborn",
    name: "අලුත උපන් බිළිඳුන් සඳහා (රෝහල් බෑගයට අවශ්‍ය දේවල්)",
    shortName: "අලුත උපන් බිළිඳුන් සඳහා",
    accent: "blue",
  },
  {
    id: "diapers-hygiene",
    name: "ඩයපර්ස් සහ සනීපාරක්ෂක දේවල්",
    shortName: "ඩයපර්ස් සහ සනීපාරක්ෂක",
    accent: "pink",
  },
  {
    id: "clothes",
    name: "බබාලගේ ඇඳුම්",
    shortName: "බබාලගේ ඇඳුම්",
    accent: "blue",
  },
  {
    id: "feeding",
    name: "කිරි දීමට සහ ආහාර ගැනීමට අවශ්‍ය දේවල්",
    shortName: "කිරි දීම සහ ආහාර",
    accent: "pink",
  },
  {
    id: "sleep-bath",
    name: "නිදාගැනීමට සහ නෑවීමට අවශ්‍ය දේවල්",
    shortName: "නිදාගැනීම සහ නෑවීම",
    accent: "blue",
  },
  {
    id: "bags-shoes",
    name: "බෑග් සහ සපත්තු",
    shortName: "බෑග් සහ සපත්තු",
    accent: "pink",
  },
  {
    id: "toys-gear",
    name: "සෙල්ලම් බඩු සහ අනෙකුත් උපකරණ",
    shortName: "සෙල්ලම් බඩු සහ උපකරණ",
    accent: "blue",
  },
  {
    id: "mother-care",
    name: "අම්මලාට අවශ්‍ය දේවල්",
    shortName: "අම්මලාට අවශ්‍ය දේවල්",
    accent: "pink",
  },
];

export const CATALOG_ITEMS: ProductItem[] = [
  // Category 1: අලුත උපන් බිළිඳුන් සඳහා (රෝහල් බෑගයට අවශ්‍ය දේවල්)
  {
    id: 1,
    categoryId: "newborn",
    name: "බේබි ෂර්ට් (කපු රෙද්දෙන් මැසූ ෆ්‍රොන්ට් ඕපන් කමිස)",
    shortDesc: "බිළිඳාගේ සමට හිතකර මෘදු 100% කපු කමිස",
    fullDesc:
      "අලුත උපන් බබාට පහසුවෙන් ඇන්දවිය හැකි ඉදිරිපසින් විවෘත වන මෘදු කපු බේබි ෂර්ට්. සුදු සහ මෘදු පැස්ටල් වර්ණවලින් ලබාගත හැක.",
    image:
      "https://images.unsplash.com/photo-1622290319146-7b63df48a635?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby shirt", "front open", "newborn", "hospital bag", "කමිස"],
  },
  {
    id: 2,
    categoryId: "newborn",
    name: "ලේන්සු / නැපි රෙදි (සුදු සහ පාට කපු නැපි)",
    shortDesc: "ඉතා මෘදු හා හොඳින් තෙතමනය උරාගන්නා කපු නැපි",
    fullDesc:
      "රෝහල් බෑගයට අත්‍යවශ්‍ය උසස් තත්ත්වයේ සුදු සහ ලස්සන මෝස්තර සහිත පාට කපු නැපි රෙදි හා ලේන්සු.",
    image:
      "https://plus.unsplash.com/premium_photo-1679064287065-66207aa15ab7?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["nappy cloth", "napkins", "cotton", "newborn", "ලේන්සු"],
  },
  {
    id: 3,
    categoryId: "newborn",
    name: "නැපි පින්",
    shortDesc: "බබාගේ ආරක්ෂාව තහවුරු කරන ආරක්ෂිත අගුළු සහිත පින්",
    fullDesc:
      "නැපි රෙදි පැළඳවීමේදී ගැලවී නොයන ආරක්ෂිත ප්ලාස්ටික් හිසක් සහිත මල නොබැඳෙන නැපි පින් සෙට්.",
    image:
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["safety pins", "nappy pins", "newborn"],
  },
  {
    id: 4,
    categoryId: "newborn",
    name: "හිස්වැසුම්, අත්වැසුම් සහ මේස් සෙට්",
    shortDesc: "අලුත උපන් බබාගේ උණුසුම හා ආරක්ෂාව සඳහා මෘදු කට්ටල",
    fullDesc:
      "බබාගේ මුහුණ සීරීමෙන් වළක්වන මෘදු කපු අත්වැසුම්, හිස්වැසුම් සහ කුඩා මේස් එක් පැකේජයකින්.",
    image:
      "https://plus.unsplash.com/premium_photo-1675183691244-1fc0359fa1f6?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["mittens", "caps", "socks", "newborn set", "හිස්වැසුම්"],
  },
  {
    id: 5,
    categoryId: "newborn",
    name: "බබාව ඔතන රෙදි",
    shortDesc: "බබාට සුවපහසු නින්දක් ලබාදෙන මෘදු ස්වැඩ්ල් බ්ලැන්කට්",
    fullDesc:
      "අලුත උපන් බිළිඳා සුවපහසුවෙන් ඔතා තැබීමට සුදුසු වාතාශ්‍රය හොඳින් ලැබෙන මෘදු කපු සහ මස්ලින් ස්වැඩ්ල් රෙදි.",
    image:
      "https://images.unsplash.com/photo-1732490522861-8442a5427f5e?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["swaddle wraps", "blankets", "baby wrap", "බ්ලැන්කට්"],
  },
  {
    id: 6,
    categoryId: "newborn",
    name: "බේබි ටවල්",
    shortDesc: "නෑවීමෙන් පසු ඉක්මනින් තෙතමනය උරාගන්නා හුඩ් සහිත ටවල්",
    fullDesc:
      "බබාගේ හිසද ආවරණය වන හුඩ් එකක් සහිත, සංවේදී සමට ඉතා සුමුදු 100% කපු බේබි ටවල්.",
    image:
      "https://images.unsplash.com/photo-1794136278493-ca14daf7dfc8?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["hooded baby towels", "bath towel", "newborn"],
  },
  {
    id: 7,
    categoryId: "newborn",
    name: "මැකින්ටොෂ් රෙදි",
    shortDesc: "මෙට්ටය තෙත්වීමෙන් ආරක්ෂා කරන වතුර නොකාන්දුවන රෙදි",
    fullDesc:
      "පහසුවෙන් සෝදා පිරිසිදු කළ හැකි, බබාගේ සමට සුවපහසු හා තෙතමනය කාන්දු නොවන මැකින්ටොෂ් රෙදි.",
    image:
      "https://images.unsplash.com/photo-1656633702381-939966720da4?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["waterproof sheets", "mackintosh", "changing mat"],
  },
  {
    id: 8,
    categoryId: "newborn",
    name: "පෙකණි කටු / බෙලි බෑන්ඩ්",
    shortDesc: "අලුත උපන් බිළිඳාගේ පෙකණිය හා උදරය ආරක්ෂා කරන බෑන්ඩ්",
    fullDesc:
      "වෛද්‍ය උපදෙස් අනුව භාවිතයට සුදුසු මෘදු කපු බෙලි බෑන්ඩ් සහ පිරිසිදු පෙකණි කටු.",
    image:
      "https://images.unsplash.com/photo-1629570638924-0e26bf28c132?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["belly bands", "umbilical clip", "newborn"],
  },

  // Category 2: ඩයපර්ස් සහ සනීපාරක්ෂක දේවල්
  {
    id: 9,
    categoryId: "diapers-hygiene",
    name: "ඩයපර්ස් (Newborn, S, M, L, XL - පැන්ට් සහ ටේප් වර්ග)",
    shortDesc: "පැය ගණනක් වියළිව තබන මෘදු පැන්ට් සහ ටේප් ඩයපර්ස්",
    fullDesc:
      "අලුත උපන් බබාලාගේ සිට වැඩෙන දරුවන් දක්වා Newborn, S, M, L, XL ප්‍රමාණවලින් පැන්ට් සහ ටේප් වර්ගයේ ඩයපර්ස්.",
    image:
      "https://images.unsplash.com/photo-1661340653712-c0a71c546210?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["diapers", "pampers", "newborn", "pants", "tape"],
  },
  {
    id: 10,
    categoryId: "diapers-hygiene",
    name: "වෙට් වයිප්ස්",
    shortDesc: "මධ්‍යසාර රහිත, සංවේදී සමට සුදුසු පිරිසිදු වෙට් වයිප්ස්",
    fullDesc:
      "බබාගේ සමට හානියක් නොවන පරිදි විශේෂයෙන් නිපදවූ මෘදු සහ තෙතමනය රැඳෙන බේබි වෙට් වයිප්ස්.",
    image:
      "https://plus.unsplash.com/premium_photo-1661403813745-867db5f76ec9?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby wet wipes", "wipes", "hygiene"],
  },
  {
    id: 11,
    categoryId: "diapers-hygiene",
    name: "කපු පුළුන්",
    shortDesc: "සෞඛ්‍යාරක්ෂිත මෘදු කොට්න් බඩ්ස් සහ කපු බෝල",
    fullDesc:
      "බබාගේ කන්, නාසය සහ සම මෘදුව පිරිසිදු කිරීම සඳහා විශේෂිත ආරක්ෂිත කෙළවර සහිත කොට්න් බඩ්ස් සහ කපු පුළුන්.",
    image:
      "https://plus.unsplash.com/premium_photo-1679106764781-1387196b5945?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["cotton buds", "cotton balls", "cotton wool"],
  },
  {
    id: 12,
    categoryId: "diapers-hygiene",
    name: "බේබි සබන්, ෂැම්පු සහ බොඩි වොෂ්",
    shortDesc: "ඇස් නොදැවෙන මෘදු ස්නානය සඳහා සුදුසු සබන් හා ෂැම්පු",
    fullDesc:
      "බබාගේ සියුම් හිසකෙස් සහ සම පිරිසිදු කර පෝෂණය කරන පිළිගත් සන්නාමවල බේබි සබන්, ෂැම්පු සහ බොඩි වොෂ්.",
    image:
      "https://images.unsplash.com/photo-1750085894110-b2e2f11d5e8b?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby soap", "shampoo", "body wash"],
  },
  {
    id: 13,
    categoryId: "diapers-hygiene",
    name: "බේබි ක්‍රීම්, ලෝෂන් සහ ඔයිල්",
    shortDesc: "බබාගේ සමට තෙතමනය හා පෝෂණය ලබාදෙන මෘදු ආලේපන",
    fullDesc:
      "දෛනික සම්බාහනය සහ සමේ සුමුදු බව රැකගැනීම සඳහා සුදුසු බේබි ක්‍රීම්, ලෝෂන් සහ ඔයිල් වර්ග.",
    image:
      "https://images.unsplash.com/photo-1750085036915-6e21c6981586?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby cream", "lotion", "baby oil", "massage"],
  },
  {
    id: 14,
    categoryId: "diapers-hygiene",
    name: "රෑෂ් ක්‍රීම්",
    shortDesc: "ඩයපර් නිසා ඇතිවන රතු වීම් සහ කැසීම් වළක්වන ආලේපන",
    fullDesc:
      "බිළිඳාගේ සංවේදී සමට ඉක්මන් සහනයක් ලබාදෙන, ආරක්ෂිත ස්ථරයක් සාදන නැපි රෑෂ් ක්‍රීම්.",
    image:
      "https://plus.unsplash.com/premium_photo-1726873405579-e5affcbd91a6?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["nappy rash cream", "diaper rash", "skin care"],
  },
  {
    id: 15,
    categoryId: "diapers-hygiene",
    name: "බේබි කොලෝන්",
    shortDesc: "දවස පුරා ප්‍රබෝධමත් මෘදු සුවඳක් ගෙනදෙන බේබි කොලෝන්",
    fullDesc:
      "බබාගේ සමට හිතකර මෘදු සුවඳකින් යුත්, අසාත්මිකතා ඇති නොකරන උසස් තත්ත්වයේ බේබි කොලෝන්.",
    image:
      "https://plus.unsplash.com/premium_photo-1661403722454-fca782d584f8?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby cologne", "fragrance", "perfume"],
  },
  {
    id: 16,
    categoryId: "diapers-hygiene",
    name: "බබාලගේ ඇඳුම් සෝදන දියර",
    shortDesc: "රළු රසායනික ද්‍රව්‍ය රහිත ආරක්ෂිත ඇඳුම් සෝදන දියර",
    fullDesc:
      "බබාලගේ ඇඳුම් පිරිසිදු කර මෘදු බව රැකදෙන, සංවේදී සමට ආරක්ෂිත විශේෂ බේබි ලෝන්ඩ්‍රි වොෂ්.",
    image:
      "https://plus.unsplash.com/premium_photo-1661403635598-300a8f8a9d41?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby laundry wash", "detergent", "liquid wash"],
  },

  // Category 3: බබාලගේ ඇඳුම්
  {
    id: 17,
    categoryId: "clothes",
    name: "රොම්පර්ස් සහ බොඩිසූට්",
    shortDesc: "දෛනික භාවිතයට ඉතා සුවපහසු හා හැඩැති රොම්පර්ස්",
    fullDesc:
      "ඩයපර් මාරු කිරීම පහසු කරන බොත්තම් සහිත, මෘදු කපු රෙද්දෙන් නිමවූ හුරුබුහුටි රොම්පර්ස් සහ බොඩිසූට්.",
    image:
      "https://images.unsplash.com/photo-1616725105067-a645082d6c10?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["rompers", "bodysuits", "onesie", "clothes"],
  },
  {
    id: 18,
    categoryId: "clothes",
    name: "ගවුම් සහ කලිසම් ෂර්ට් සෙට්",
    shortDesc: "ගමනට හා උත්සව අවස්ථාවන්ට සුදුසු ලස්සන ඇඳුම් කට්ටල",
    fullDesc:
      "පුංචි දියණියන්ට හුරුබුහුටි ගවුම් සහ පුංචි පුතාලාට සුවපහසු කලිසම් ෂර්ට් කට්ටල විවිධ මෝස්තරවලින්.",
    image:
      "https://plus.unsplash.com/premium_photo-1676049342411-c118fe1570b2?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["frocks", "dresses", "shirt pant set", "outfits"],
  },
  {
    id: 19,
    categoryId: "clothes",
    name: "නයිට් ඩ්‍රෙස් / පිජාමා",
    shortDesc: "රාත්‍රී නින්දට සුවපහසු සැහැල්ලු පිජාමා සහ නයිට් ඇඳුම්",
    fullDesc:
      "බබාට රාත්‍රිය පුරා සුවපහසු නින්දක් ලබාදෙන මෘදු කපු පිජාමා කට්ටල සහ නයිට් ඩ්‍රෙස්.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["night dress", "pajamas", "sleepwear"],
  },
  {
    id: 20,
    categoryId: "clothes",
    name: "බිබ්ස් (කෑම කවන විට සහ කෙළ වැටෙන විට දාන)",
    shortDesc: "ඇඳුම් අපිරිසිදු වීම වළක්වන සුවපහසු කපු සහ සිලිකන් බිබ්ස්",
    fullDesc:
      "කෑම කැවීමේදී සහ දත් එන කාලයේදී භාවිතයට සුදුසු පහසුවෙන් සේදිය හැකි බිබ්ස් විවිධ මෝස්තරවලින්.",
    image:
      "https://images.unsplash.com/photo-1589612600772-af70a4d06a63?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["bibs", "drool bibs", "feeding bib"],
  },
  {
    id: 21,
    categoryId: "clothes",
    name: "වූල් ඇඳුම් / ස්වෙටර් සහ මේස්",
    shortDesc: "සීතල කාලගුණයේදී බබාට උණුසුම රකින මෘදු වූල් ඇඳුම්",
    fullDesc:
      "නුවරඑළිය වැනි සීතල ප්‍රදේශවලට සහ සීතල රාත්‍රීන් සඳහා ඉතා සුදුසු මෘදු වූල් ස්වෙටර්, තොප්පි සහ මේස්.",
    image:
      "https://plus.unsplash.com/premium_photo-1755164641094-3b00ad813362?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["wool clothes", "sweaters", "socks", "winter"],
  },

  // Category 4: කිරි දීමට සහ ආහාර ගැනීමට අවශ්‍ය දේවල්
  {
    id: 22,
    categoryId: "feeding",
    name: "කිරි බෝතල් (BPA Free ප්ලාස්ටික් සහ වීදුරු)",
    shortDesc: "බිළිඳුන්ට ආරක්ෂිත BPA Free ප්ලාස්ටික් සහ වීදුරු කිරි බෝතල්",
    fullDesc:
      "වාතය ඇතුළුවීම සහ ගෑස් ඇතිවීම අවම කරන මෘදු නිපල් සහිත විවිධ ප්‍රමාණයේ ආරක්ෂිත කිරි බෝතල්.",
    image:
      "https://images.unsplash.com/flagged/photo-1570560558077-45ad028193e5?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["milk bottles", "feeding bottles", "bpa free", "glass"],
  },
  {
    id: 23,
    categoryId: "feeding",
    name: "බෝතල් සෝදන බ්‍රෂ්",
    shortDesc: "කිරි බෝතල් සහ නිපල් ඇතුළතින් හොඳින් පිරිසිදු කරන බ්‍රෂ්",
    fullDesc:
      "බෝතල් සීරීමකින් තොරව සියලුම අහුමුළු පිරිසිදු කිරීමට සුදුසු ස්පොන්ජ් සහ සිලිකන් බෝතල් බ්‍රෂ් කට්ටල.",
    image:
      "https://plus.unsplash.com/premium_photo-1663090443582-d93a6cf7f320?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["bottle brush", "cleaning brush", "feeding"],
  },
  {
    id: 24,
    categoryId: "feeding",
    name: "කිරි බෝතල් තම්බන / ස්ටෙරිලයිසර්",
    shortDesc: "විෂබීජ 99.9% ක් නසන හුමාල සහ විදුලි ස්ටෙරිලයිසර්",
    fullDesc:
      "කිරි බෝතල්, සූප්පු සහ පොඩි උපකරණ ඉක්මනින් හා සෞඛ්‍යාරක්ෂිතව ජීවාණුහරණය කරන ස්ටෙරිලයිසර්.",
    image:
      "https://plus.unsplash.com/premium_photo-1665203534867-50c1e1c2dd16?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["bottle sterilizer", "steam sterilizer", "hygiene"],
  },
  {
    id: 25,
    categoryId: "feeding",
    name: "සිපර් කප් / වතුර බෝතල්",
    shortDesc: "වතුර නොහැලෙන පහසුවෙන් අල්ලාගත හැකි පුහුණු කෝප්ප",
    fullDesc:
      "වැඩෙන බබාලාට තනිවම වතුර හා පාන වර්ග බීමට හුරුකරවන හැන්ඩ්ල් සහිත සිපර් කප් සහ වතුර බෝතල්.",
    image:
      "https://images.unsplash.com/photo-1559835321-1cbc1160f476?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["sippy cup", "water bottle", "training cup"],
  },
  {
    id: 26,
    categoryId: "feeding",
    name: "කෑම කවන පිඟන් සහ හැඳි සෙට්",
    shortDesc: "මේසයේ ඇලෙන (Suction) සිලිකන් පිඟන් සහ මෘදු හැඳි කට්ටල",
    fullDesc:
      "ඝන ආහාර ආරම්භ කරන බබාලාට ආරක්ෂිත, ආහාර සඳහා සුදුසු සිලිකන් පිඟන්, බෝල් සහ විදුරුමසට මෘදු හැඳි.",
    image:
      "https://plus.unsplash.com/premium_photo-1773936350794-c4bc5c69d8ba?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["silicone feeding sets", "baby bowls", "spoons", "plates"],
  },
  {
    id: 27,
    categoryId: "feeding",
    name: "සූප්පු සහ ටීතර්ස්",
    shortDesc: "දත් එන කාලයේදී සහනය දෙන මෘදු සිලිකන් සූප්පු හා ටීතර්ස්",
    fullDesc:
      "බබාගේ මුඛ සෞඛ්‍යයට හිතකර මෘදු සූප්පු සහ විදුරුමස් කැසීමට සහනය දෙන සිලිකන් ටීතර්ස්.",
    image:
      "https://images.unsplash.com/photo-1578671235073-d95b281c15a7?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["pacifiers", "teethers", "soother", "dummy"],
  },

  // Category 5: නිදාගැනීමට සහ නෑවීමට අවශ්‍ය දේවල්
  {
    id: 28,
    categoryId: "sleep-bath",
    name: "මදුරු දැල් සහිත මෙට්ට සෙට්",
    shortDesc: "මදුරුවන්ගෙන් ආරක්ෂා කරන සුවපහසු නැමිය හැකි මෙට්ට සෙට්",
    fullDesc:
      "බබාට සුවපහසු නින්දක් සහ මදුරුවන්ගෙන් පූර්ණ ආරක්ෂාවක් සපයන හිසට කොට්ට සහිත මෙට්ට කට්ටල.",
    image:
      "https://images.unsplash.com/photo-1705042086793-e89c28b2e2f6?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["mosquito net mattress", "baby bed", "crib set"],
  },
  {
    id: 29,
    categoryId: "sleep-bath",
    name: "අබ කොට්ට සහ හිසට හැඩය එන කොට්ට",
    shortDesc: "බිළිඳාගේ හිසේ හැඩය ලස්සනට පවත්වා ගන්නා විශේෂ කොට්ට",
    fullDesc:
      "සම්ප්‍රදායික අබ කොට්ට සහ හිස පැතලි වීම වළක්වන විශේෂ හැඩැති මෘදු කපු හිස කොට්ට.",
    image:
      "https://images.unsplash.com/photo-1734965158032-f9e37769a41c?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["mustard pillow", "head shaping pillow", "baby pillow"],
  },
  {
    id: 30,
    categoryId: "sleep-bath",
    name: "බබාව නාවන බේසම්",
    shortDesc: "ලිස්සා නොයන ආරක්ෂිත නිමාවකින් යුත් බේබි බාත් ටබ්",
    fullDesc:
      "අලුත උපන් බිළිඳුන්ගේ සිට සුවපහසුවෙන් නෑවීමට සුදුසු ජලය ඉවත් කරන ප්ලග් සහිත ශක්තිමත් බාත් ටබ්.",
    image:
      "https://plus.unsplash.com/premium_photo-1664279047366-9d6be1d5a5f5?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby bath tubs", "bathtub", "basin"],
  },
  {
    id: 31,
    categoryId: "sleep-bath",
    name: "බාත් නෙට් සහ මෘදු ස්පොන්ජ්",
    shortDesc: "බබාව නාවන විට ආරක්ෂිතව තබාගැනීමට බාත් නෙට් හා ස්පොන්ජ්",
    fullDesc:
      "බාත් ටබ් එකට පහසුවෙන් සවිකළ හැකි බාත් නෙට් එක සහ බබාගේ සමට ඉතා සුමුදු ස්නාන ස්පොන්ජ්.",
    image:
      "https://images.unsplash.com/photo-1554380411-7ba696bc0f2f?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["bath net", "bath sponge", "baby bath"],
  },
  {
    id: 32,
    categoryId: "sleep-bath",
    name: "නියපොතු කපන සෙට්",
    shortDesc: "කුඩා ඇඟිලිවලට ආරක්ෂිතව නියපොතු කැපීමට විශේෂ කට්ටල",
    fullDesc:
      "බබාගේ කුඩා නියපොතු ආරක්ෂිතව කපා ගැනීමට නේල් කටර්, රවුම් කෙළවර සහිත කතුර සහ නේල් ෆයිල් සෙට්.",
    image:
      "https://images.unsplash.com/photo-1780329927263-b544c4c415fc?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby grooming kit", "nail clipper", "scissors"],
  },
  {
    id: 33,
    categoryId: "sleep-bath",
    name: "මෘදු පනා සහ හෙයාර් බ්‍රෂ් සෙට්",
    shortDesc: "බිළිඳාගේ මෘදු හිස්කබලට හානි නොවන සුමුදු කෙඳි සහිත බ්‍රෂ්",
    fullDesc:
      "මෘදු හිසකෙස් පීරීමට විශේෂයෙන් සැකසූ රවුම් දැති සහිත පනාව සහ ඉතා සුමුදු හෙයාර් බ්‍රෂ් කට්ටලය.",
    image:
      "https://plus.unsplash.com/premium_photo-1661391604440-b2f2a725ddb8?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby hair brush", "comb set", "grooming"],
  },

  // Category 6: බෑග් සහ සපත්තු
  {
    id: 34,
    categoryId: "bags-shoes",
    name: "මදර්ස් බෑග් / ඩයපර් බෑග් (පිටේ එල්ලන බෑග්)",
    shortDesc: "කිරි බෝතල් හා ඇඳුම් පිළිවෙලට තබාගත හැකි බහු-සාක්කු බෑග්",
    fullDesc:
      "උණුසුම රඳවන බෝතල් සාක්කු, ජලයට ඔරොත්තු දෙන රෙදි සහ පිටේ එල්ලාගෙන යාමට පහසු නවීන මදර්ස් බෑග්.",
    image:
      "https://plus.unsplash.com/premium_photo-1667480556784-a8f27e62104c?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["mothers bag", "diaper bag", "backpack", "travel bag"],
  },
  {
    id: 35,
    categoryId: "bags-shoes",
    name: "මෘදු සපත්තු",
    shortDesc: "ඇවිදීමට පෙර බබාලාගේ කුඩා පාද ආරක්ෂා කරන මෘදු සපත්තු",
    fullDesc:
      "බිළිඳු පාදවලට සුවපහසුව හා අලංකාරය ගෙනදෙන, ඇවිදීමට පෙර බබාලා සඳහා මෘදු පතුල් සහිත සපත්තු විවිධ වර්ණවලින්.",
    image:
      "https://images.unsplash.com/photo-1776741147478-fff76fe1f41a?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["soft pre-walker shoes", "baby booties", "shoes"],
  },
  {
    id: 36,
    categoryId: "bags-shoes",
    name: "බබාලගේ සෙරෙප්පු සහ සැන්ඩල්ස්",
    shortDesc: "පියවර තබන බබාලාට ලිස්සා නොයන සැහැල්ලු සැන්ඩල්ස්",
    fullDesc:
      "ඇවිදීමට පටන් ගන්නා කුඩා දරුවන් සඳහා ලිස්සා නොයන ආරක්ෂිත පතුල් සහිත ලස්සන සෙරෙප්පු සහ සැන්ඩල්ස්.",
    image:
      "https://images.unsplash.com/photo-1727703215357-3522297d66e0?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby sandals", "slippers", "footwear"],
  },

  // Category 7: සෙල්ලම් බඩු සහ අනෙකුත් උපකරණ
  {
    id: 37,
    categoryId: "toys-gear",
    name: "රැට්ල්ස් / කිංකිණි සෙල්ලම් බඩු",
    shortDesc: "බබාගේ ඇස හා කන උත්තේජනය කරන වර්ණවත් රැට්ල්ස් සෙට්",
    fullDesc:
      "විෂ රහිත ආරක්ෂිත ද්‍රව්‍යවලින් නිපදවූ, මෘදු නාද නගන කුඩා අත්වලට පහසුවෙන් ඇල්ලිය හැකි රැට්ල්ස්.",
    image:
      "https://plus.unsplash.com/premium_photo-1684795780266-ecd819f04f96?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["rattles", "baby toys", "sensory toys"],
  },
  {
    id: 38,
    categoryId: "toys-gear",
    name: "ප්ලෂ් ටෝයිස් / ටෙඩි බෙයාර්ස්",
    shortDesc: "බබාට තුරුල් කරගැනීමට ඉතා මෘදු හුරුබුහුටි ටෙඩි බෙයාර්ස්",
    fullDesc:
      "සෝදා පිරිසිදු කළ හැකි, ලොම් නොගැලවෙන ඉතා මෘදු ප්ලෂ් ටෝයිස් සහ ටෙඩි බෙයාර්ස්.",
    image:
      "https://images.unsplash.com/photo-1562040551-9a7242202cc2?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["plush toys", "teddy bears", "soft toys"],
  },
  {
    id: 39,
    categoryId: "toys-gear",
    name: "ප්ලේ මැට්",
    shortDesc: "බඩගාන හා සෙල්ලම් කරන බබාලාට ආරක්ෂිත පැඩ් කළ ප්ලේ මැට්",
    fullDesc:
      "ජලයට ඔරොත්තු දෙන, පහසුවෙන් පිසදා පිරිසිදු කළ හැකි දෙපැත්තම භාවිතා කළ හැකි වර්ණවත් ප්ලේ මැට්.",
    image:
      "https://images.unsplash.com/photo-1508882747552-5bd783c3f581?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby play mats", "crawling mat", "playmat"],
  },
  {
    id: 40,
    categoryId: "toys-gear",
    name: "බේබි කැරියර්",
    shortDesc: "අම්මාගේ හා තාත්තාගේ කොන්දට පහසු සුවපහසු බේබි කැරියර්",
    fullDesc:
      "බබාව ආරක්ෂිතව ලයට හෝ පිටට සවිකරගෙන යා හැකි වාතාශ්‍රය ලැබෙන සුවපහසු බේබි කැරියර්.",
    image:
      "https://plus.unsplash.com/premium_photo-1722945741650-fc3ceeee5c42?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby carriers", "baby sling", "wrap"],
  },
  {
    id: 41,
    categoryId: "toys-gear",
    name: "වෝකර්ස් සහ ස්ට්‍රෝලර්ස්",
    shortDesc: "බබාගේ ගමන් පහසු කරන ශක්තිමත් වෝකර්ස් සහ ස්ට්‍රෝලර්ස්",
    fullDesc:
      "සංගීතමය ට්‍රේ සහිත බේබි වෝකර්ස් සහ පහසුවෙන් නවා රැගෙන යා හැකි සුවපහසු බේබි ස්ට්‍රෝලර්ස්.",
    image:
      "https://images.unsplash.com/photo-1704708800202-5a60716d3475?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["walkers", "strollers", "pram", "pushchair"],
  },
  {
    id: 42,
    categoryId: "toys-gear",
    name: "බේබි ට්‍රයිසිකල් / ඩක් පොටි",
    shortDesc: "කුඩා දරුවන්ට ට්‍රයිසිකල් සහ පුහුණු පොටි ආසන",
    fullDesc:
      "ආරක්ෂිත හැන්ඩ්ල් සහිත බේබි ට්‍රයිසිකල් සහ වැසිකිළි පුහුණුව සඳහා පහසුවෙන් පිරිසිදු කළ හැකි ඩක් පොටි.",
    image:
      "https://plus.unsplash.com/premium_photo-1773816002900-a0daa3a78b70?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["baby tricycle", "duck potty", "potty seats", "toilet training"],
  },

  // Category 8: අම්මලාට අවශ්‍ය දේවල් (Mother Care)
  {
    id: 43,
    categoryId: "mother-care",
    name: "නර්සින් බ්‍රා සහ බ්‍රෙස්ට් පෑඩ්ස්",
    shortDesc: "මව්කිරි දෙන අම්මලාට ඉතා සුවපහසු කපු නර්සින් බ්‍රා සහ පෑඩ්ස්",
    fullDesc:
      "එක් අතකින් පහසුවෙන් විවෘත කළ හැකි මෘදු නර්සින් බ්‍රා සහ කිරි කාන්දුවීම් වළක්වන සුමුදු බ්‍රෙස්ට් පෑඩ්ස්.",
    image:
      "https://images.unsplash.com/photo-1567073931033-07972e6081bd?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["nursing bra", "breast pads", "mother care", "breastfeeding"],
  },
  {
    id: 44,
    categoryId: "mother-care",
    name: "බ්‍රෙස්ට් පම්ප් (අතින් සහ විදුලියෙන් ක්‍රියාත්මක)",
    shortDesc: "පහසුවෙන් හා වේදනාවකින් තොරව මව්කිරි දොවා ගැනීමේ උපකරණ",
    fullDesc:
      "BPA Free සිලිකන් කප් සහිත අතින් සහ විදුලියෙන් ක්‍රියාත්මක බ්‍රෙස්ට් පම්ප් මාදිලි රැකියාවට යන අම්මලාටත් ඉතා සුදුසුයි.",
    image:
      "https://plus.unsplash.com/premium_photo-1682090496470-6eec9f5bcc89?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["breast pump", "manual", "electric", "mother care"],
  },
  {
    id: 45,
    categoryId: "mother-care",
    name: "මැටර්නිටි පෑඩ්ස්",
    shortDesc: "ප්‍රසූතියෙන් පසු භාවිතය සඳහා ඉහළ උරාගැනීමේ හැකියාව ඇති පෑඩ්ස්",
    fullDesc:
      "රෝහල් බෑගයට අත්‍යවශ්‍ය අතිශය මෘදු, සෞඛ්‍යාරක්ෂිත සහ දිගු ආරක්ෂාවක් සපයන මැටර්නිටි පෑඩ්ස්.",
    image:
      "https://images.unsplash.com/photo-1759802147227-d9b32bd34996?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["maternity pads", "postpartum", "hospital bag", "mother care"],
  },
  {
    id: 46,
    categoryId: "mother-care",
    name: "බෙලි බෙල්ට්",
    shortDesc: "ප්‍රසූතියෙන් පසු උදරය හා කොන්දට සහාය දෙන පෝස්ට්පාටම් බෙල්ට්",
    fullDesc:
      "වාතාශ්‍රය හොඳින් ලැබෙන, ප්‍රමාණය සකසා ගත හැකි ප්‍රසූතියෙන් පසු අම්මලාගේ පහසුව සඳහා නිමවූ බෙලි බෙල්ට්.",
    image:
      "https://images.unsplash.com/photo-1516316738887-4a44ea67ef7e?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["postpartum belly belts", "belly wrap", "mother care"],
  },
  {
    id: 47,
    categoryId: "mother-care",
    name: "කිරි දෙන ගවුම්",
    shortDesc: "සැඟවුණු සිපර් සහිත සුවපහසු කපු කිරි දෙන ගවුම් සහ නයිටි",
    fullDesc:
      "රෝහලේදීත් නිවසේදීත් ඉතා පහසුවෙන් මව්කිරි ලබාදිය හැකි මෘදු කපු රෙද්දෙන් මැසූ ලස්සන කිරි දෙන ගවුම් සහ නයිටි.",
    image:
      "https://plus.unsplash.com/premium_photo-1663133424072-f178345b5b6f?auto=format&fit=crop&w=800&q=80",
    searchKeywords: ["feeding frocks", "nighties", "maternity dress", "mother care"],
  },
];
