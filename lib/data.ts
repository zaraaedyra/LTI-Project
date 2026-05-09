import type { Place } from "./types"

// Helper function to extract image URL from HTML or direct URL
function extractImageUrl(rawUrl: string): string {
  if (!rawUrl || rawUrl.trim() === "") {
    return "/placeholder-image.jpg"
  }
  
  // Check if it contains ibb.co image link
  const ibbMatch = rawUrl.match(/https:\/\/i\.ibb\.co\.com\/[^\s"'<>]+/)
  if (ibbMatch) {
    return ibbMatch[0]
  }
  
  // If it's a direct URL
  if (rawUrl.startsWith("https://")) {
    return rawUrl.trim()
  }
  
  return "/placeholder-image.jpg"
}

// Helper function to parse coordinates
function parseCoordinates(coordString: string): { lat: number; lng: number } | null {
  if (!coordString || coordString.trim() === "") {
    return null
  }
  
  const cleaned = coordString.replace(/["\s]/g, "")
  const parts = cleaned.split(",")
  
  if (parts.length >= 2) {
    const lat = parseFloat(parts[0])
    const lng = parseFloat(parts[1])
    
    if (!isNaN(lat) && !isNaN(lng)) {
      return { lat, lng }
    }
  }
  
  return null
}

// Helper function to format contact number
function formatContact(contact: string): string {
  if (!contact || contact.trim() === "") {
    return ""
  }
  
  let cleaned = contact.replace(/\D/g, "")
  
  // Add Indonesian country code if not present
  if (cleaned.startsWith("8")) {
    cleaned = "62" + cleaned
  } else if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.substring(1)
  }
  
  return cleaned
}

export const placesData: Place[] = [
  // KOST DATA
  {
    id: 1,
    category: "KOST",
    name: "Kost Putri Qolbun Salim",
    link_gmaps: "https://www.google.com/maps/search/Kost+Putri+Qolbun+Salim+1",
    contact: formatContact("87820495666"),
    coordinates: { lat: -7.3823379820509665, lng: 108.25068083068575 },
    image_url: extractImageUrl("https://i.ibb.co.com/MDpXn1br/qolbun-salim.jpg"),
  },
  {
    id: 2,
    category: "KOST",
    name: "Kost 3 Saudara",
    link_gmaps: "https://www.google.com/maps/search/kost+3+saudara",
    contact: formatContact("85223453004"),
    coordinates: { lat: -7.382310124489606, lng: 108.25040869570175 },
    image_url: extractImageUrl("https://i.ibb.co.com/ZRfdNpF3/Screenshot-2026-04-28-004257.png"),
  },
  {
    id: 3,
    category: "KOST",
    name: "Pondok Akhdana",
    link_gmaps: "https://www.google.com/maps/search/Pondok+Akhdana+2.0",
    contact: formatContact("81234323512"),
    coordinates: { lat: -7.381688586207659, lng: 108.25027398716092 },
    image_url: extractImageUrl("https://i.ibb.co.com/rKCtfN6b/pondok-akhdana.png"),
  },
  {
    id: 4,
    category: "KOST",
    name: "Kost And",
    link_gmaps: "https://www.google.com/maps/search/Kosst+And",
    contact: formatContact("82214795716"),
    coordinates: { lat: -7.381557275926386, lng: 108.25027555647516 },
    image_url: extractImageUrl("https://i.ibb.co.com/4RTsxbF6/kost-and.png"),
  },
  {
    id: 5,
    category: "KOST",
    name: "Kost Putri Nadia",
    link_gmaps: "https://www.google.com/maps/search/Kost+putri+nadia+2",
    contact: formatContact("85861026882"),
    coordinates: { lat: -7.381524026170896, lng: 108.25042039575739 },
    image_url: extractImageUrl("https://i.ibb.co.com/k60qFDwM/kost-putri-nadia.png"),
  },
  {
    id: 6,
    category: "KOST",
    name: "Kost Putra Safian",
    link_gmaps: "https://www.google.com/maps/search/Kost+Putra+Safian",
    contact: "",
    coordinates: { lat: -7.381555165093499, lng: 108.2495242454027 },
    image_url: extractImageUrl("https://i.ibb.co.com/PZYMV1w5/kost-saffiaan.png"),
  },
  {
    id: 7,
    category: "KOST",
    name: "Kost Marhamah",
    link_gmaps: "https://www.google.com/maps/search/Kost+Marhamah",
    contact: "",
    coordinates: { lat: -7.3819531447093585, lng: 108.24936353558213 },
    image_url: extractImageUrl("https://i.ibb.co.com/hJ6nLwWw/Screenshot-2026-04-28-080846.png"),
  },
  {
    id: 8,
    category: "KOST",
    name: "Wisma Khalika",
    link_gmaps: "https://www.google.com/maps/search/Wisma+Khalika",
    contact: formatContact("85223668983"),
    coordinates: { lat: -7.382771605155298, lng: 108.24986764173042 },
    image_url: extractImageUrl("https://i.ibb.co.com/0RyfJs7B/whisma-khalika.png"),
  },
  {
    id: 9,
    category: "KOST",
    name: "Sabila Kost",
    link_gmaps: "https://www.google.com/maps/search/Sabila+kost",
    contact: formatContact("85222566665"),
    coordinates: { lat: -7.383026344907471, lng: 108.24987189817774 },
    image_url: extractImageUrl("https://i.ibb.co.com/07hncQX/sabila-kost.png"),
  },
  {
    id: 10,
    category: "KOST",
    name: "Aldera Kost 2",
    link_gmaps: "https://www.google.com/maps/search/Aldera+kost+2+Tamansari+Mugarsari",
    contact: formatContact("8112129955"),
    coordinates: { lat: -7.383263171635326, lng: 108.24986890429824 },
    image_url: extractImageUrl("https://i.ibb.co.com/B5FVrn9B/Screenshot-2026-04-28-081327.png"),
  },
  {
    id: 11,
    category: "KOST",
    name: "Kosan Andputri",
    link_gmaps: "https://www.google.com/maps/search/KOSAN+ANDPUTRI",
    contact: formatContact("82127530939"),
    coordinates: { lat: -7.383721864018714, lng: 108.24960099450549 },
    image_url: extractImageUrl("https://i.ibb.co.com/v6Rg1J8t/Screenshot-2026-04-28-081659.png"),
  },
  {
    id: 12,
    category: "KOST",
    name: "Kost Putri Lavender",
    link_gmaps: "https://www.google.com/maps/search/Kost+Putri+Lavender",
    contact: "",
    coordinates: { lat: -7.383685712926754, lng: 108.24936279317039 },
    image_url: extractImageUrl("https://i.ibb.co.com/8L9fTb5W/Screenshot-2026-04-28-081854.png"),
  },
  {
    id: 13,
    category: "KOST",
    name: "Oemah Kost Putri Bunda",
    link_gmaps: "https://www.google.com/maps/search/Oemah+Kost+Putri+Bunda+Mugarsari+Tamansari",
    contact: formatContact("8125432069"),
    coordinates: { lat: -7.383379174732691, lng: 108.24891897119207 },
    image_url: extractImageUrl("https://i.ibb.co.com/DgS1WPzT/Screenshot-2026-04-28-082133.png"),
  },
  {
    id: 14,
    category: "KOST",
    name: "Kost Surya UNSIL",
    link_gmaps: "https://www.google.com/maps/search/Kost+Surya+UNSIL",
    contact: formatContact("85183156083"),
    coordinates: { lat: -7.380258350209796, lng: 108.25037788232015 },
    image_url: extractImageUrl("https://i.ibb.co.com/jvV7rkXP/Screenshot-2026-04-28-082323.png"),
  },
  {
    id: 15,
    category: "KOST",
    name: "Kost Ibu Mimin",
    link_gmaps: "https://www.google.com/maps/search/Kost+Ibu+Mimin",
    contact: formatContact("87764218008"),
    coordinates: { lat: -7.3798562304354896, lng: 108.24978488226454 },
    image_url: extractImageUrl("https://i.ibb.co.com/Kx8frssR/Screenshot-2026-04-28-082446.png"),
  },
  {
    id: 16,
    category: "KOST",
    name: "Kos Devia",
    link_gmaps: "https://www.google.com/maps/search/Kos+Devia",
    contact: formatContact("81802224424"),
    coordinates: { lat: -7.379954650075615, lng: 108.24936377546251 },
    image_url: extractImageUrl("https://i.ibb.co.com/DH2gzLK8/Screenshot-2026-04-28-082601.png"),
  },
  {
    id: 17,
    category: "KOST",
    name: "Nays House",
    link_gmaps: "https://www.google.com/maps/search/Nays+House",
    contact: "",
    coordinates: { lat: -7.3803951752080135, lng: 108.25082600310195 },
    image_url: extractImageUrl("https://i.ibb.co.com/s9g99v90/Screenshot-2026-04-28-082738.png"),
  },
  {
    id: 18,
    category: "KOST",
    name: "Az-Zahra Kost",
    link_gmaps: "https://www.google.com/maps/search/Az-Zahra+Kost",
    contact: formatContact("85257572985"),
    coordinates: { lat: -7.382756652981445, lng: 108.2491567957018 },
    image_url: extractImageUrl("https://i.ibb.co.com/PzzvWfBY/1777301943932.jpg"),
  },
  {
    id: 19,
    category: "KOST",
    name: "Kost Putri Griya Aini",
    link_gmaps: "https://www.google.com/maps/search/Kost+Putri+Griya+Aini",
    contact: "",
    coordinates: { lat: -7.382016771503085, lng: 108.25231639874812 },
    image_url: extractImageUrl("https://i.ibb.co.com/ksHnJMfY/kost-griya-aini.png"),
  },
  {
    id: 20,
    category: "KOST",
    name: "Sunrise Kosan",
    link_gmaps: "https://www.google.com/maps/search/Sunrise+kosan",
    contact: "",
    coordinates: { lat: -7.381965925417531, lng: 108.25242400429822 },
    image_url: extractImageUrl("https://i.ibb.co.com/G40fPKhj/Screenshot-2026-04-28-082918.png"),
  },
  
  // UMKM DATA
  {
    id: 21,
    category: "UMKM",
    name: "Kedai Seblak Mariceu",
    link_gmaps: "https://www.google.com/maps/search/Kedai+seblak+mariceu",
    contact: "",
    coordinates: { lat: -7.3818736124184126, lng: 108.25004575900151 },
    image_url: extractImageUrl("https://i.ibb.co.com/6cgC0pyF/seblak.jpg"),
  },
  {
    id: 22,
    category: "UMKM",
    name: "Mie Baso Mang Ade",
    link_gmaps: "https://www.google.com/maps/search/Mr.+Ade+Noodle+Meatball",
    contact: "",
    coordinates: { lat: -7.38315660975168, lng: 108.2501061221449 },
    image_url: extractImageUrl("https://i.ibb.co.com/93HKs4vz/unnamed-4.jpg"),
  },
  {
    id: 23,
    category: "UMKM",
    name: "Bubur Ayam Kembar Rasa",
    link_gmaps: "https://www.google.com/maps/search/Bubur+Ayam+Kembar+Rasa",
    contact: "",
    coordinates: { lat: -7.3832252670600855, lng: 108.24986689264155 },
    image_url: extractImageUrl("https://i.ibb.co.com/SwftySdT/bubur.jpg"),
  },
  {
    id: 24,
    category: "UMKM",
    name: "Naspad Restu Bunda",
    link_gmaps: "https://www.google.com/maps/search/RESTU+BUNDAA",
    contact: "",
    coordinates: { lat: -7.383475927161637, lng: 108.24970732638754 },
    image_url: extractImageUrl("https://i.ibb.co.com/vxN77bB8/padang.jpg"),
  },
  {
    id: 25,
    category: "UMKM",
    name: "Seblak BDR",
    link_gmaps: "https://www.google.com/maps/search/SEBLAK+BDR",
    contact: formatContact("82115730544"),
    coordinates: { lat: -7.375554998889382, lng: 108.25314448226455 },
    image_url: extractImageUrl("https://i.ibb.co.com/qLM7tHdT/unnamed.jpg"),
  },
  {
    id: 26,
    category: "UMKM",
    name: "Toko Feris",
    link_gmaps: "https://www.google.com/maps/search/Toko+feris",
    contact: "",
    coordinates: { lat: -7.381073140787347, lng: 108.25749114602864 },
    image_url: extractImageUrl("https://i.ibb.co.com/4Z9fxLk9/feris.jpg"),
  },
  {
    id: 27,
    category: "UMKM",
    name: "Lumpisang Cokelat dan Seblak Sasera",
    link_gmaps: "https://www.google.com/maps/search/Lumpisang+Cokelat+dan+Seblak+Parasmanan+Sasera",
    contact: formatContact("81903865973"),
    coordinates: { lat: -7.376052659297841, lng: 108.26153216322156 },
    image_url: extractImageUrl("https://i.ibb.co.com/V7Ys7Sr/lumpisang.jpg"),
  },
  {
    id: 28,
    category: "UMKM",
    name: "Toko Salsabila",
    link_gmaps: "https://www.google.com/maps/search/Toko+Salsabila",
    contact: formatContact("85223018434"),
    coordinates: { lat: -7.382004162171391, lng: 108.25414325952148 },
    image_url: extractImageUrl("https://i.ibb.co.com/4qNRPLH/toko-sal.jpg"),
  },
  {
    id: 29,
    category: "UMKM",
    name: "Armey JM Mart",
    link_gmaps: "https://www.google.com/maps/search/Armey+jm+mart",
    contact: formatContact("85315696900"),
    coordinates: { lat: -7.381978601592792, lng: 108.25495445342881 },
    image_url: extractImageUrl("https://i.ibb.co.com/rKLPSwTr/armey.jpg"),
  },
  {
    id: 30,
    category: "UMKM",
    name: "ChillUp Coffee & More",
    link_gmaps: "https://www.google.com/maps/search/ChillUp+Cofee+More",
    contact: formatContact("85777773218"),
    coordinates: { lat: -7.38307009141367, lng: 108.25134247247179 },
    image_url: extractImageUrl("https://i.ibb.co.com/zWXhz49Q/cofee.jpg"),
  },
  {
    id: 31,
    category: "UMKM",
    name: "Warung Ibu Imas",
    link_gmaps: "https://www.google.com/maps/search/Warung+Ibu+Imas",
    contact: "",
    coordinates: { lat: -7.383067579770554, lng: 108.2514835257837 },
    image_url: extractImageUrl("https://i.ibb.co.com/7tbHHh6x/ibu-mas.jpg"),
  },
  {
    id: 32,
    category: "UMKM",
    name: "Toko SRC Srianti",
    link_gmaps: "https://www.google.com/maps/search/Jl.+Tamansari+No.49-33",
    contact: "",
    coordinates: { lat: -7.385929548105199, lng: 108.23326296085827 },
    image_url: extractImageUrl("https://i.ibb.co.com/yBpZBPBq/Screenshot-46.png"),
  },
  {
    id: 33,
    category: "UMKM",
    name: "Warung Nasi Kuning",
    link_gmaps: "https://www.google.com/maps/search/Warung+makan+Nasi+Kuning",
    contact: "",
    coordinates: { lat: -7.383039354241331, lng: 108.25055231412 },
    image_url: extractImageUrl("https://i.ibb.co.com/M5Jq7wJM/naskun.jpg"),
  },
  {
    id: 34,
    category: "UMKM",
    name: "Warung Dua Putra",
    link_gmaps: "https://www.google.com/maps/search/Warung+Dua+Putra",
    contact: formatContact("82321733145"),
    coordinates: { lat: -7.382137038112079, lng: 108.25050857618629 },
    image_url: extractImageUrl("https://i.ibb.co.com/13XJjQG/dua-pu.jpg"),
  },
  {
    id: 35,
    category: "UMKM",
    name: "Warung AND Putra",
    link_gmaps: "https://www.google.com/maps/search/Warung+AND+PUTRA",
    contact: formatContact("87841056380"),
    coordinates: { lat: -7.381544641019599, lng: 108.25015351597148 },
    image_url: extractImageUrl("https://i.ibb.co.com/t07vcx7/unnamed-1.jpg"),
  },
  {
    id: 36,
    category: "UMKM",
    name: "Warung Putri",
    link_gmaps: "https://www.google.com/maps/search/WARUNG+PUTRI",
    contact: "",
    coordinates: { lat: -7.381665371795004, lng: 108.25003506137473 },
    image_url: extractImageUrl("https://i.ibb.co.com/dJHct1qr/warput.jpg"),
  },
  {
    id: 37,
    category: "UMKM",
    name: "Dapoer Denita",
    link_gmaps: "https://www.google.com/maps/search/DAPOER+DENITA",
    contact: "",
    coordinates: { lat: -7.379911220128242, lng: 108.24957246137473 },
    image_url: extractImageUrl("https://i.ibb.co.com/7tbHHh6x/ibu-mas.jpg"),
  },
  {
    id: 38,
    category: "UMKM",
    name: "Kedai Denara",
    link_gmaps: "https://www.google.com/maps/search/Kedai+Denara",
    contact: formatContact("89627011577"),
    coordinates: { lat: -7.3765987592036, lng: 108.25663843439025 },
    image_url: extractImageUrl("https://i.ibb.co.com/7Jwd4mJk/www.jpg"),
  },
  {
    id: 39,
    category: "UMKM",
    name: "Nasi T.O Mang Ade",
    link_gmaps: "https://www.google.com/maps/search/Nasi+T.O+Mang+Ade",
    contact: formatContact("81323104747"),
    coordinates: { lat: -7.383080514920801, lng: 108.25139832638858 },
    image_url: extractImageUrl("https://i.ibb.co.com/MxD6cg4s/T-O-Mang-Ade.jpg"),
  },
  {
    id: 40,
    category: "UMKM",
    name: "Warung Nasi T.O Si Jangot",
    link_gmaps: "https://www.google.com/maps/search/WARUNG+NASI+T.O+SI+JANGOT",
    contact: formatContact("87771009763"),
    coordinates: { lat: -7.382958821222682, lng: 108.2515981509576 },
    image_url: extractImageUrl("https://i.ibb.co.com/7NdScfCy/Screenshot-47.png"),
  },
  {
    id: 41,
    category: "UMKM",
    name: "Toko Shindy",
    link_gmaps: "https://www.google.com/maps/search/Toko+Shindy",
    contact: "",
    coordinates: { lat: -7.383516980378522, lng: 108.24907879203022 },
    image_url: extractImageUrl("https://i.ibb.co.com/yFqjsDqS/Screenshot-48.png"),
  },
  {
    id: 42,
    category: "UMKM",
    name: "Seblak Teh Sarah",
    link_gmaps: "https://www.google.com/maps/search/Seblak+Teh+Sarah",
    contact: formatContact("82332965527"),
    coordinates: { lat: -7.382247646008113, lng: 108.25336119386571 },
    image_url: extractImageUrl("https://i.ibb.co.com/NnpDDRgK/Screenshot-2026-04-27-21-39-03-001-com-google-android-apps-maps-edit.jpg"),
  },
  {
    id: 43,
    category: "UMKM",
    name: "Dapur Bunda",
    link_gmaps: "https://www.google.com/maps/search/dapur+bunda",
    contact: formatContact("811025535768"),
    coordinates: { lat: -7.381891508153108, lng: 108.25232103177464 },
    image_url: extractImageUrl("https://i.ibb.co.com/213JdRQN/Screenshot-2026-04-28-083153.png"),
  },
  {
    id: 44,
    category: "UMKM",
    name: "Nasgor YNY",
    link_gmaps: "https://www.google.com/maps/search/Nasgor+YNY",
    contact: formatContact("82319040957"),
    coordinates: { lat: -7.38240758850662, lng: 108.25335475284093 },
    image_url: extractImageUrl("https://i.ibb.co.com/fYG9qzt4/nasgor.jpg"),
  },
  {
    id: 45,
    category: "UMKM",
    name: "Warung Geprek KIMAGA",
    link_gmaps: "https://www.google.com/maps/search/Warung+Geprek+KIMAGA",
    contact: "",
    coordinates: { lat: -7.382635862805899, lng: 108.251971320898 },
    image_url: extractImageUrl("https://i.ibb.co.com/23TKqL38/kimaga.jpg"),
  },
  {
    id: 46,
    category: "UMKM",
    name: "Saha Coffee and Eatery",
    link_gmaps: "https://www.google.com/maps/search/saha+coffee+and+eatery",
    contact: formatContact("81324586199"),
    coordinates: { lat: -7.3844308834668055, lng: 108.2478937687805 },
    image_url: extractImageUrl("https://i.ibb.co.com/Kp06wnQZ/Screenshot-2026-04-28-083349.png"),
  },
  {
    id: 47,
    category: "UMKM",
    name: "Warung Lina",
    link_gmaps: "https://www.google.com/maps/search/warung+lina",
    contact: formatContact("8975991806"),
    coordinates: { lat: -7.3847616386854, lng: 108.247602710449 },
    image_url: extractImageUrl("https://i.ibb.co.com/Q7LLqx5s/Screenshot-2026-04-28-083555.png"),
  },
  {
    id: 48,
    category: "UMKM",
    name: "Mie Ayam Uyeng Putra",
    link_gmaps: "https://www.google.com/maps/search/Mie+Ayam+Uyeng+Putra",
    contact: "",
    coordinates: { lat: -7.384730609093791, lng: 108.24778719450944 },
    image_url: extractImageUrl("https://i.ibb.co.com/fGz0CpZk/Screenshot-2026-04-28-083719.png"),
  },
  {
    id: 49,
    category: "UMKM",
    name: "Al Fayyadh",
    link_gmaps: "https://www.google.com/maps/search/Al+Fayyadh",
    contact: "",
    coordinates: { lat: -7.384548336528504, lng: 108.24785776321022 },
    image_url: extractImageUrl("https://i.ibb.co.com/4wYFfbW1/Screenshot-2026-04-28-083812.png"),
  },
  {
    id: 50,
    category: "UMKM",
    name: "Warung Karedok Ibu Sri",
    link_gmaps: "https://www.google.com/maps/search/Warung+karedok+ibu+sri",
    contact: "",
    coordinates: { lat: -7.382434522847191, lng: 108.25361650875966 },
    image_url: extractImageUrl("https://i.ibb.co.com/wr6P8Rn2/Screenshot-2026-04-27-213334.png"),
  },
]
