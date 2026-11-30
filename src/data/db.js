import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'store.json');

// Initial seed data with high-quality football records for Seme FC
const initialData = {
  users: [
    {
      id: "admin-1",
      email: "admin@semefc.co.ke",
      passwordHash: "$2a$10$wT5f2rN7v8z2aMh5DqyqceNqYy9aFv7mJbKk4NqT1/n9bE5S7H1Ce", // Admin@2026
      name: "Club Administrator",
      phone: "+254712345678",
      role: "ADMIN",
      createdAt: "2026-01-01T08:00:00Z"
    },
    {
      id: "fan-1",
      email: "fan@semefc.co.ke",
      passwordHash: "$2a$10$wT5f2rN7v8z2aMh5DqyqceNqYy9aFv7mJbKk4NqT1/n9bE5S7H1Ce",
      name: "Otieno Omondi",
      phone: "+254798765432",
      role: "SUPPORTER",
      createdAt: "2026-01-15T09:00:00Z"
    }
  ],
  players: [
    {
      id: "ply-1",
      name: "Brian 'Kadenge' Odhiambo",
      jerseyNumber: 10,
      position: "FORWARD",
      nationality: "Kenyan",
      birthDate: "2000-05-14",
      biography: "Prolific striker born and raised in Seme, known for blistering pace, clinical finishing, and leadership inside the box.",
      photoUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80",
      appearances: 18,
      goals: 14,
      assists: 7,
      yellowCards: 2,
      redCards: 0,
      isActive: true
    },
    {
      id: "ply-2",
      name: "Kevin Onyango",
      jerseyNumber: 1,
      position: "GOALKEEPER",
      nationality: "Kenyan",
      birthDate: "1998-11-20",
      biography: "Agile shot-stopper and team vice-captain with 9 clean sheets this season. Commanded the defense flawlessly.",
      photoUrl: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=600&q=80",
      appearances: 18,
      goals: 0,
      assists: 1,
      yellowCards: 1,
      redCards: 0,
      isActive: true
    },
    {
      id: "ply-3",
      name: "Collins 'Rock' Otieno",
      jerseyNumber: 4,
      position: "DEFENDER",
      nationality: "Kenyan",
      birthDate: "1999-03-08",
      biography: "Commanding central defender, aerial powerhouse, and set-piece threat in the opponent box.",
      photoUrl: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=600&q=80",
      appearances: 17,
      goals: 3,
      assists: 2,
      yellowCards: 4,
      redCards: 0,
      isActive: true
    },
    {
      id: "ply-4",
      name: "Dan 'Maestro' Wanyama",
      jerseyNumber: 8,
      position: "MIDFIELDER",
      nationality: "Kenyan",
      birthDate: "2001-08-22",
      biography: "Creative playmaker with vision, pinpoint passing range, and venomous free-kick delivery.",
      photoUrl: "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=600&q=80",
      appearances: 16,
      goals: 5,
      assists: 10,
      yellowCards: 3,
      redCards: 0,
      isActive: true
    },
    {
      id: "ply-5",
      name: "Meshack Aloo",
      jerseyNumber: 7,
      position: "FORWARD",
      nationality: "Kenyan",
      birthDate: "2002-01-19",
      biography: "Dynamic winger who tears down the flanks with direct dribbling and pinpoint cutbacks.",
      photoUrl: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=600&q=80",
      appearances: 15,
      goals: 8,
      assists: 6,
      yellowCards: 1,
      redCards: 0,
      isActive: true
    },
    {
      id: "ply-6",
      name: "Victor Okoth",
      jerseyNumber: 5,
      position: "DEFENDER",
      nationality: "Kenyan",
      birthDate: "1999-12-04",
      biography: "Rock-solid full back, relentless work rate up and down the touchline.",
      photoUrl: "https://images.unsplash.com/photo-1543326727-cf6c39e8f84c?auto=format&fit=crop&w=600&q=80",
      appearances: 16,
      goals: 1,
      assists: 4,
      yellowCards: 3,
      redCards: 0,
      isActive: true
    }
  ],
  fixtures: [
    {
      id: "fix-1",
      homeTeam: "Seme FC",
      awayTeam: "Kisumu All Stars II",
      homeLogo: "https://placehold.co/100x100/10b981/ffffff?text=SEME",
      awayLogo: "https://placehold.co/100x100/3b82f6/ffffff?text=KAS",
      kickoffTime: "2026-12-05T15:00:00Z",
      venue: "Seme Sports Ground, Kisumu",
      competition: "Western Regional League",
      status: "UPCOMING",
      homeScore: null,
      awayScore: null,
      season: "2026/2027"
    },
    {
      id: "fix-2",
      homeTeam: "Bondo United",
      awayTeam: "Seme FC",
      homeLogo: "https://placehold.co/100x100/ef4444/ffffff?text=BND",
      awayLogo: "https://placehold.co/100x100/10b981/ffffff?text=SEME",
      kickoffTime: "2026-12-12T15:00:00Z",
      venue: "Bondo Technical Arena",
      competition: "Western Regional League",
      status: "UPCOMING",
      homeScore: null,
      awayScore: null,
      season: "2026/2027"
    },
    {
      id: "fix-3",
      homeTeam: "Seme FC",
      awayTeam: "Muhoroni Youth Academy",
      homeLogo: "https://placehold.co/100x100/10b981/ffffff?text=SEME",
      awayLogo: "https://placehold.co/100x100/f59e0b/ffffff?text=MYA",
      kickoffTime: "2026-11-23T15:00:00Z",
      venue: "Seme Sports Ground, Kisumu",
      competition: "Western Regional League",
      status: "COMPLETED",
      homeScore: 3,
      awayScore: 1,
      report: "Dominant display from Seme FC with Brian Odhiambo netting a double in the 14th and 62nd minutes. Meshack Aloo sealed victory with a screamer.",
      manOfTheMatch: "Brian Odhiambo",
      season: "2026/2027"
    },
    {
      id: "fix-4",
      homeTeam: "Luanda Villa B",
      awayTeam: "Seme FC",
      homeLogo: "https://placehold.co/100x100/6366f1/ffffff?text=LVB",
      awayLogo: "https://placehold.co/100x100/10b981/ffffff?text=SEME",
      kickoffTime: "2026-11-16T15:00:00Z",
      venue: "Luanda Stadium",
      competition: "Western Regional League",
      status: "COMPLETED",
      homeScore: 0,
      awayScore: 2,
      report: "Clean sheet and 3 points on the road. Dan Wanyama orchestrated the midfield with masterclass delivery.",
      manOfTheMatch: "Dan Wanyama",
      season: "2026/2027"
    }
  ],
  standings: [
    { id: "std-1", position: 1, teamName: "Seme FC", played: 18, won: 13, drawn: 3, lost: 2, goalsFor: 38, goalsAgainst: 14, goalDiff: 24, points: 42, form: "W,W,W,D,W", isCurrentClub: true },
    { id: "std-2", position: 2, teamName: "Kisumu All Stars II", played: 18, won: 12, drawn: 3, lost: 3, goalsFor: 32, goalsAgainst: 16, goalDiff: 16, points: 39, form: "W,D,W,W,L", isCurrentClub: false },
    { id: "std-3", position: 3, teamName: "Bondo United", played: 18, won: 11, drawn: 4, lost: 3, goalsFor: 29, goalsAgainst: 15, goalDiff: 14, points: 37, form: "L,W,W,W,D", isCurrentClub: false },
    { id: "std-4", position: 4, teamName: "Muhoroni Youth Academy", played: 18, won: 9, drawn: 5, lost: 4, goalsFor: 27, goalsAgainst: 20, goalDiff: 7, points: 32, form: "W,L,D,L,W", isCurrentClub: false },
    { id: "std-5", position: 5, teamName: "Luanda Villa B", played: 18, won: 8, drawn: 4, lost: 6, goalsFor: 24, goalsAgainst: 22, goalDiff: 2, points: 28, form: "D,W,L,L,W", isCurrentClub: false },
    { id: "std-6", position: 6, teamName: "Siaya Warriors", played: 18, won: 6, drawn: 6, lost: 6, goalsFor: 21, goalsAgainst: 23, goalDiff: -2, points: 24, form: "D,D,L,W,D", isCurrentClub: false }
  ],
  news: [
    {
      id: "nws-1",
      title: "Seme FC Clinches Crucial 3-1 Victory to Retain League Summit",
      slug: "seme-fc-clinches-crucial-3-1-victory",
      summary: "A masterclass attacking display at Seme Sports Ground keeps the Green Wave on top of the Western Regional League table.",
      content: "Seme FC put on an exhilarating display on Saturday afternoon as they defeated Muhoroni Youth Academy 3-1 before an electric home crowd. Brian Odhiambo struck early in the 14th minute before doubling the lead in the second half. Coach and technical bench commended the team's relentless pressing and tactical discipline.",
      coverImage: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
      category: "Match Report",
      author: "Media Office",
      publishedAt: "2026-11-24T10:00:00Z",
      isPublished: true
    },
    {
      id: "nws-2",
      title: "Official Seme FC 2026/27 Home & Away Kits Released with Online Store",
      slug: "official-kits-released-online-store",
      summary: "Supporters can now purchase authentic club jerseys and merchandise directly via M-Pesa with doorstep delivery across Kenya.",
      content: "The club has officially unveiled its brand new kit collection featuring the signature emerald green and modern white patterns. In a major milestone, fans can now order jerseys, caps, scarves, and hoodies online through the club portal with seamless M-Pesa payments.",
      coverImage: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=80",
      category: "Club Announcement",
      author: "Commercial Director",
      publishedAt: "2026-11-20T08:30:00Z",
      isPublished: true
    },
    {
      id: "nws-3",
      title: "Youth Talent Development Trials Open for Under-17 & Under-20 Squads",
      slug: "youth-talent-development-trials-open",
      summary: "Seme FC continues its commitment to grassroots talent identification with open trials scheduled for this December.",
      content: "Talented young footballers from Seme and neighbouring sub-counties are invited to participate in the annual Seme FC Academy trials. Technical director emphasized the club's philosophy of nurturing local talent into national football champions.",
      coverImage: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1200&q=80",
      category: "Academy",
      author: "Technical Team",
      publishedAt: "2026-11-15T12:00:00Z",
      isPublished: true
    }
  ],
  gallery: [
    { id: "gal-1", title: "Goal Celebration vs Muhoroni", category: "Match Day", imageUrl: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80" },
    { id: "gal-2", title: "Morning Tactical Training Session", category: "Training", imageUrl: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80" },
    { id: "gal-3", title: "Passionate Seme FC Supporters Section", category: "Fans", imageUrl: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=800&q=80" },
    { id: "gal-4", title: "Pre-Match Warmup & Drills", category: "Training", imageUrl: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=800&q=80" },
    { id: "gal-5", title: "Trophy Presentation & Honors", category: "Celebrations", imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80" },
    { id: "gal-6", title: "Youth Academy Scrimmage Match", category: "Academy", imageUrl: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80" }
  ],
  products: [
    {
      id: "prd-1",
      name: "Seme FC Official Home Jersey 2026/27",
      description: "Authentic emerald green match kit engineered with breathable moisture-wicking fabric and embroidered club crest.",
      priceKES: 2500,
      category: "Jerseys",
      imageUrl: "https://images.unsplash.com/photo-1580087433295-ab2600c1030e?auto=format&fit=crop&w=600&q=80",
      sizes: ["S", "M", "L", "XL", "XXL"],
      stock: 65,
      isFeatured: true
    },
    {
      id: "prd-2",
      name: "Seme FC Official Away Jersey 2026/27",
      description: "Sleek crisp white away kit with emerald green and gold accents. Premium athletic fit for match day and streetwear.",
      priceKES: 2500,
      category: "Jerseys",
      imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      sizes: ["S", "M", "L", "XL", "XXL"],
      stock: 40,
      isFeatured: true
    },
    {
      id: "prd-3",
      name: "Seme FC Pro Training Tracksuit",
      description: "Heavyweight weather-resistant training jacket and slim-fit pants designed for pre-game travel and all-season training.",
      priceKES: 3800,
      category: "Training wear",
      imageUrl: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=600&q=80",
      sizes: ["M", "L", "XL"],
      stock: 25,
      isFeatured: true
    },
    {
      id: "prd-4",
      name: "Seme FC Supporters Snapback Cap",
      description: "Structured high-profile cap with 3D raised embroidery of the Seme FC crest and adjustable snap closure.",
      priceKES: 1200,
      category: "Accessories",
      imageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
      sizes: ["One Size"],
      stock: 80,
      isFeatured: false
    },
    {
      id: "prd-5",
      name: "Official Club Jacquard Supporter Scarf",
      description: "Double-knit soft acrylic football scarf featuring 'THE GREEN WAVE - SEME FC' slogan with fringed edges.",
      priceKES: 1500,
      category: "Accessories",
      imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=600&q=80",
      sizes: ["Standard"],
      stock: 50,
      isFeatured: true
    },
    {
      id: "prd-6",
      name: "Seme FC 'Green Wave' Graphic Hoodie",
      description: "Ultra-comfy fleece hoodie featuring custom graphic print celebrating Seme pride and Lake Victoria roots.",
      priceKES: 3200,
      category: "Fan merchandise",
      imageUrl: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
      sizes: ["S", "M", "L", "XL"],
      stock: 35,
      isFeatured: false
    }
  ],
  orders: [
    {
      id: "ord-1",
      orderNumber: "SFC-ORD-1001",
      customerName: "Achieng Sharon",
      customerEmail: "achieng@example.com",
      customerPhone: "0711223344",
      deliveryAddress: "Kombewa Market, Seme",
      deliveryCounty: "Kisumu",
      totalAmountKES: 4000,
      paymentMethod: "MPESA",
      paymentStatus: "PAID",
      mpesaCheckoutId: "WS-77889900",
      status: "SHIPPED",
      createdAt: "2026-11-25T14:20:00Z",
      items: [
        { productId: "prd-1", name: "Seme FC Official Home Jersey 2026/27", size: "M", quantity: 1, unitPrice: 2500 },
        { productId: "prd-5", name: "Official Club Jacquard Supporter Scarf", size: "Standard", quantity: 1, unitPrice: 1500 }
      ]
    }
  ],
  supporters: [
    { id: "sup-1", membershipNumber: "SFC-2026-0001", name: "Erick Ouma", email: "erick.ouma@example.com", phone: "+254701234567", county: "Kisumu", joinedDate: "2026-01-10T10:00:00Z" },
    { id: "sup-2", membershipNumber: "SFC-2026-0002", name: "Grace Atieno", email: "grace.atieno@example.com", phone: "+254712345098", county: "Siaya", joinedDate: "2026-01-12T11:00:00Z" },
    { id: "sup-3", membershipNumber: "SFC-2026-0003", name: "Kennedy Otieno", email: "kennedy@example.com", phone: "+254722889900", county: "Nairobi", joinedDate: "2026-02-01T15:30:00Z" }
  ],
  contacts: [
    { id: "cnt-1", name: "David Mwangi", email: "david@sponsorcorp.ke", subject: "Sponsorship & Kit Branding Inquiry", message: "We are interested in discussing jersey sleeve partnership for the upcoming tournament.", type: "Sponsorship", createdAt: "2026-11-26T09:15:00Z" }
  ],
  votes: [
    { id: "vt-1", playerId: "ply-1", category: "Player of the Month", createdAt: "2026-11-25T10:00:00Z" },
    { id: "vt-2", playerId: "ply-1", category: "Player of the Month", createdAt: "2026-11-25T11:30:00Z" },
    { id: "vt-3", playerId: "ply-4", category: "Player of the Month", createdAt: "2026-11-26T14:10:00Z" }
  ]
};

// Safe File Read/Write Operations
export function getStore() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), 'utf-8');
    return initialData;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    return initialData;
  }
}

export function saveStore(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}
