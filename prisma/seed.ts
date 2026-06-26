import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const MOODS = [
  "HAPPY", "CHILL", "ENERGETIC", "SAD", "CREATIVE",
  "ANGRY", "ROMANTIC", "ADVENTUROUS", "GRATEFUL",
  "ANXIOUS", "INSPIRED", "NOSTALGIC",
] as const;

type Mood = typeof MOODS[number];

const MOOD_EMOJIS: Record<Mood, string[]> = {
  HAPPY: ["😊", "😄", "🥳", "✨", "🌟"],
  CHILL: ["😌", "🧘", "☁️", "🌊", "🎧"],
  ENERGETIC: ["⚡", "🔥", "💪", "🚀", "🤩"],
  SAD: ["😢", "😔", "🌧️", "💙", "🥺"],
  CREATIVE: ["🎨", "✏️", "💡", "🎭", "💫"],
  ANGRY: ["😤", "🔥", "💢", "😠", "👊"],
  ROMANTIC: ["💕", "❤️", "🥰", "💘", "🌹"],
  ADVENTUROUS: ["🌍", "🏔️", "🧭", "✈️", "🌅"],
  GRATEFUL: ["🙏", "💛", "🌻", "😇", "🌟"],
  ANXIOUS: ["😰", "😟", "🌀", "💜", "🫠"],
  INSPIRED: ["💡", "🌟", "🚀", "📚", "🎯"],
  NOSTALGIC: ["🕰️", "📷", "🎞️", "🌅", "💭"],
};

const MOOD_COLORS: Record<Mood, string> = {
  HAPPY: "#FFD93D",
  CHILL: "#6C63FF",
  ENERGETIC: "#FF6B6B",
  SAD: "#4A90D9",
  CREATIVE: "#A855F7",
  ANGRY: "#EF4444",
  ROMANTIC: "#F472B6",
  ADVENTUROUS: "#10B981",
  GRATEFUL: "#F59E0B",
  ANXIOUS: "#8B5CF6",
  INSPIRED: "#14B8A6",
  NOSTALGIC: "#D4A76A",
};

interface UserData {
  name: string;
  username: string;
  email: string;
  location: string;
  latitude: number;
  longitude: number;
}

const USERS: UserData[] = [
  { name: "Sakura Tanaka", username: "sakura_vibes", email: "sakura@demo.com", location: "Tokyo, Japan", latitude: 35.6762, longitude: 139.6503 },
  { name: "Marcus Chen", username: "marcusc", email: "marcus@demo.com", location: "San Francisco, USA", latitude: 37.7749, longitude: -122.4194 },
  { name: "Priya Sharma", username: "priya_s", email: "priya@demo.com", location: "Mumbai, India", latitude: 19.076, longitude: 72.8777 },
  { name: "Lena Müller", username: "lena_m", email: "lena@demo.com", location: "Berlin, Germany", latitude: 52.52, longitude: 13.405 },
  { name: "Carlos Rivera", username: "carlos_r", email: "carlos@demo.com", location: "Mexico City, Mexico", latitude: 19.4326, longitude: -99.1332 },
  { name: "Aisha Okafor", username: "aisha_o", email: "aisha@demo.com", location: "Lagos, Nigeria", latitude: 6.5244, longitude: 3.3792 },
  { name: "James Wilson", username: "jwilson", email: "james@demo.com", location: "London, UK", latitude: 51.5074, longitude: -0.1278 },
  { name: "Yuki Sato", username: "yuki_sato", email: "yuki@demo.com", location: "Osaka, Japan", latitude: 34.6937, longitude: 135.5023 },
  { name: "Emma Johansson", username: "emma_j", email: "emma@demo.com", location: "Stockholm, Sweden", latitude: 59.3293, longitude: 18.0686 },
  { name: "Ahmed Hassan", username: "ahmed_h", email: "ahmed@demo.com", location: "Cairo, Egypt", latitude: 30.0444, longitude: 31.2357 },
  { name: "Sofia Costa", username: "sofia_c", email: "sofia@demo.com", location: "São Paulo, Brazil", latitude: -23.5505, longitude: -46.6333 },
  { name: "Min-jun Kim", username: "minjun_k", email: "minjun@demo.com", location: "Seoul, South Korea", latitude: 37.5665, longitude: 126.978 },
  { name: "Olivia Taylor", username: "olivia_t", email: "olivia@demo.com", location: "Sydney, Australia", latitude: -33.8688, longitude: 151.2093 },
  { name: "Ravi Patel", username: "ravi_p", email: "ravi@demo.com", location: "Bangalore, India", latitude: 12.9716, longitude: 77.5946 },
  { name: "Isabella Rossi", username: "isabella_r", email: "isabella@demo.com", location: "Rome, Italy", latitude: 41.9028, longitude: 12.4964 },
  { name: "Noah Anderson", username: "noah_a", email: "noah@demo.com", location: "Toronto, Canada", latitude: 43.6532, longitude: -79.3832 },
  { name: "Fatima Al-Rashid", username: "fatima_ar", email: "fatima@demo.com", location: "Dubai, UAE", latitude: 25.2048, longitude: 55.2708 },
  { name: "Lucas Martin", username: "lucas_m", email: "lucas@demo.com", location: "Paris, France", latitude: 48.8566, longitude: 2.3522 },
  { name: "Zara Thompson", username: "zara_t", email: "zara@demo.com", location: "Cape Town, South Africa", latitude: -33.9249, longitude: 18.4241 },
  { name: "Wei Zhang", username: "wei_z", email: "wei@demo.com", location: "Shanghai, China", latitude: 31.2304, longitude: 121.4737 },
];

const VIBE_TEXTS: Record<Mood, string[]> = {
  HAPPY: [
    "The sun is shining and life feels perfect right now ✨",
    "Just got amazing news! Can't stop smiling 😊",
    "Coffee is hitting different today ☕",
    "Sometimes you just gotta dance in the kitchen",
    "That feeling when everything falls into place",
  ],
  CHILL: [
    "Rain sounds + lo-fi + hot tea = perfection",
    "Nothing beats a lazy Sunday afternoon",
    "Watching clouds drift by... no thoughts",
    "Found my peace today. Grateful for the quiet.",
    "The world can wait. I'm here with my thoughts.",
  ],
  ENERGETIC: [
    "6AM workout done! Let's conquer this day 💪",
    "The playlist is FIRE today. Can't sit still!",
    "Feel like I could run a marathon right now",
    "That pre-concert energy is REAL ⚡",
    "Let's gooooo! Best day of the year!",
  ],
  SAD: [
    "Some days are just heavy. And that's okay.",
    "Missing someone who used to be everything",
    "The rain matches my mood today 🌧️",
    "Trying to find the light. It's dim today.",
    "Not every day is sunshine. Being honest about it.",
  ],
  CREATIVE: [
    "Ideas flowing faster than I can write them down",
    "Just made something I'm actually proud of 🎨",
    "3AM creative sessions hit different",
    "When the muse visits, you don't say no",
    "Started a project at midnight. No regrets.",
  ],
  ANGRY: [
    "Some people really test your patience",
    "Not today. Absolutely not today.",
    "Channeling this energy into something productive",
    "Deep breaths. This too shall pass.",
    "Working out the frustration at the gym 👊",
  ],
  ROMANTIC: [
    "Thinking about that person again... 💕",
    "Love letters > text messages",
    "The sunset reminded me of you",
    "That butterflies-in-your-stomach feeling 🦋",
    "Found my person. Heart is full. ❤️",
  ],
  ADVENTUROUS: [
    "Booked a one-way ticket. Let's see where this goes ✈️",
    "Found a hidden trail today. Best discovery ever!",
    "New city, new food, new memories 🌍",
    "Life begins at the edge of your comfort zone",
    "The mountains are calling and I must go 🏔️",
  ],
  GRATEFUL: [
    "Grateful for the small things today 🙏",
    "Good friends, good food, good life",
    "Thank you, universe. I see the blessings.",
    "My cup is overflowing with gratitude",
    "Sometimes you gotta pause and appreciate what you have",
  ],
  ANXIOUS: [
    "Big presentation tomorrow. Breathing through it.",
    "The overthinking is loud today 😰",
    "Trying to ground myself. One step at a time.",
    "Anxiety is a liar. I know this. Still hard though.",
    "Tomorrow me will handle tomorrow's problems.",
  ],
  INSPIRED: [
    "Just watched something that changed my perspective 💡",
    "Had a conversation that lit a fire in me",
    "Reading about people who changed the world. Why not us?",
    "The possibilities are endless if you just start",
    "Motivation is perishable. Acting NOW. 🚀",
  ],
  NOSTALGIC: [
    "Found old photos from college. Where did time go? 📷",
    "This song took me back 10 years in 3 seconds",
    "Missing the simpler times when we had no worries",
    "The smell of rain always brings me back to childhood",
    "Some memories are worth revisiting 🕰️",
  ],
};

const SONGS = [
  { title: "Blinding Lights", artist: "The Weeknd" },
  { title: "Starboy", artist: "The Weeknd" },
  { title: "Sunflower", artist: "Post Malone" },
  { title: "Bohemian Rhapsody", artist: "Queen" },
  { title: "Lofi Hip Hop", artist: "ChilledCow" },
  { title: "Electric Feel", artist: "MGMT" },
  { title: "Someone Like You", artist: "Adele" },
  { title: "Here Comes The Sun", artist: "The Beatles" },
  { title: "Redbone", artist: "Childish Gambino" },
  { title: "Let It Be", artist: "The Beatles" },
  { title: "Circles", artist: "Post Malone" },
  { title: "Levitating", artist: "Dua Lipa" },
];

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(daysBack: number): Date {
  const now = new Date();
  const past = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);
  return new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()));
}

async function main() {
  console.log("🌱 Seeding database...\n");

  // Clean existing data
  await prisma.reaction.deleteMany();
  await prisma.match.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.vibe.deleteMany();
  await prisma.trendingMood.deleteMany();
  await prisma.user.deleteMany();

  console.log("🧹 Cleaned existing data\n");

  // Create users
  const passwordHash = await bcrypt.hash("demo123", 12);
  const createdUsers = [];

  for (const userData of USERS) {
    const user = await prisma.user.create({
      data: {
        ...userData,
        passwordHash,
        currentStreak: Math.floor(Math.random() * 14) + 1,
        longestStreak: Math.floor(Math.random() * 30) + 5,
        lastVibeDate: randomDate(1),
      },
    });
    createdUsers.push(user);
    console.log(`  👤 Created user: ${user.name} (@${user.username})`);
  }

  // Create a demo user for easy login
  const demoUser = await prisma.user.create({
    data: {
      name: "Demo User",
      username: "demo",
      email: "demo@vibe.app",
      passwordHash,
      location: "New York, USA",
      latitude: 40.7128,
      longitude: -74.006,
      currentStreak: 7,
      longestStreak: 21,
      lastVibeDate: new Date(),
    },
  });
  createdUsers.push(demoUser);
  console.log(`  ⭐ Created demo user: demo@vibe.app (password: demo123)\n`);

  // Create vibes
  console.log("✨ Creating vibes...\n");
  const createdVibes = [];

  for (let i = 0; i < 120; i++) {
    const user = randomItem(createdUsers);
    const mood = randomItem([...MOODS]) as Mood;
    const emojis = MOOD_EMOJIS[mood];
    const texts = VIBE_TEXTS[mood];
    const hasSong = Math.random() > 0.6;
    const song = hasSong ? randomItem(SONGS) : null;

    const vibe = await prisma.vibe.create({
      data: {
        mood,
        emoji: randomItem(emojis),
        color: MOOD_COLORS[mood],
        text: Math.random() > 0.2 ? randomItem(texts) : null,
        songTitle: song?.title || null,
        songArtist: song?.artist || null,
        latitude: user.latitude ? user.latitude + (Math.random() - 0.5) * 2 : null,
        longitude: user.longitude ? user.longitude + (Math.random() - 0.5) * 2 : null,
        city: user.location?.split(", ")[0] || null,
        country: user.location?.split(", ")[1] || null,
        userId: user.id,
        vibeScore: Math.floor(Math.random() * 20),
        createdAt: randomDate(7),
      },
    });
    createdVibes.push(vibe);
  }
  console.log(`  📝 Created ${createdVibes.length} vibes\n`);

  // Create reactions
  console.log("💜 Creating reactions...\n");
  const reactionTypes = ["RESONATE", "HUG", "ENERGY", "FIRE"] as const;
  let reactionCount = 0;

  for (const vibe of createdVibes) {
    const numReactions = Math.floor(Math.random() * 5);
    const reactors = createdUsers
      .filter((u) => u.id !== vibe.userId)
      .sort(() => Math.random() - 0.5)
      .slice(0, numReactions);

    for (const reactor of reactors) {
      try {
        await prisma.reaction.create({
          data: {
            type: randomItem([...reactionTypes]),
            vibeId: vibe.id,
            userId: reactor.id,
          },
        });
        reactionCount++;
      } catch {
        // Skip duplicate reactions
      }
    }
  }
  console.log(`  ❤️ Created ${reactionCount} reactions\n`);

  // Create follows
  console.log("👥 Creating follows...\n");
  let followCount = 0;
  for (const user of createdUsers) {
    const toFollow = createdUsers
      .filter((u) => u.id !== user.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 8) + 2);

    for (const target of toFollow) {
      try {
        await prisma.follow.create({
          data: {
            followerId: user.id,
            followingId: target.id,
          },
        });
        followCount++;
      } catch {
        // Skip duplicates
      }
    }
  }
  console.log(`  🤝 Created ${followCount} follows\n`);

  // Create matches
  console.log("🔮 Creating matches...\n");
  let matchCount = 0;
  for (let i = 0; i < 15; i++) {
    const user1 = randomItem(createdUsers);
    const user2 = randomItem(createdUsers.filter((u) => u.id !== user1.id));
    const mood = randomItem([...MOODS]);

    try {
      await prisma.match.create({
        data: {
          user1Id: user1.id,
          user2Id: user2.id,
          mood,
          score: Math.random() * 0.4 + 0.6,
        },
      });
      matchCount++;
    } catch {
      // Skip errors
    }
  }
  console.log(`  💫 Created ${matchCount} matches\n`);

  console.log("✅ Seeding complete!\n");
  console.log("  📧 Demo login: demo@vibe.app");
  console.log("  🔑 Password: demo123");
  console.log("  🌐 All demo users also use password: demo123\n");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
