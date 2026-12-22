// ============================================================
//  ✏️  SAB KUCH YAHAN SE CHANGE KARO — edit everything here
// ============================================================

const config = {
  // Uska naam (her name) and your name
  herName: "Jaan",
  yourName: "Akshay",

  // Optional: your WhatsApp number with country code, digits only (e.g. "919876543210").
  // If set, she gets a button to send all her quiz answers straight to you.
  whatsappNumber: "",

  // Optional background music: put a file at public/music.mp3 (leave as is),
  // or set to "" to hide the music button.
  music: "/music.mp3",

  // ---------- Intro ----------
  introLine: "Someone who adores you made something special…",

  // ---------- Countdown wishes (shown one by one after the gift opens) ----------
  wishes: [
    "Aaj ka din sirf tumhara hai ✨",
    "Duniya ki sabse pyaari ladki ka birthday hai 🎂",
    "Tumhari smile meri favourite cheez hai 😊",
  ],

  // ---------- Quiz ----------
  // type "mcq": options + the "correct" index (any answer gets a cute reply, no one fails 😉)
  // type "text": open question, she types the answer
  quiz: [
    {
      type: "mcq",
      question: "Hum pehli baar kahan mile the?",
      options: ["College mein", "Kisi dost ke through", "Online", "Kismat ne milaya 💫"],
      correct: 3,
      right: "Bilkul sahi! Kismat ne hi milaya tha 💖",
      wrong: "Haha, galat nahi… par sach toh ye hai ki kismat ne milaya tha 💫",
    },
    {
      type: "mcq",
      question: "Mujhe tumhari sabse achhi cheez kya lagti hai?",
      options: ["Tumhari smile", "Tumhari aankhein", "Tumhara gussa 😤", "Sab kuch!"],
      correct: 3,
      right: "Sahi pakde ho! Sab kuch hi toh pasand hai 😍",
      wrong: "Woh bhi pasand hai… par answer tha — SAB KUCH! 😍",
    },
    {
      type: "text",
      question: "Humari sabse yaadgar memory kaunsi hai tumhare liye?",
      placeholder: "Dil se likho… 💭",
    },
    {
      type: "mcq",
      question: "Agar hum kahin ghoomne jaayein, toh kahan?",
      options: ["Pahadon mein 🏔️", "Beach pe 🏖️", "Paris 🗼", "Jahan tum ho, wahi jannat"],
      correct: 3,
      right: "Aww, same pinch! 🥹",
      wrong: "Done! Wahi chalenge — promise ✈️",
    },
    {
      type: "text",
      question: "Is saal birthday pe tumhari ek wish kya hai?",
      placeholder: "Main poori karne ki koshish karunga… 🌟",
    },
    {
      type: "mcq",
      question: "Main tumhe kitna pyaar karta hoon?",
      options: ["Thoda sa", "Bahut zyada", "Chaand tak", "Infinity ♾️"],
      correct: 3,
      right: "Exactly — infinity aur uske baad bhi ♾️❤️",
      wrong: "Usse bhi zyada… INFINITY! ♾️❤️",
    },
  ],

  // ---------- Scratch cards: reasons ----------
  reasons: [
    { emoji: "😊", text: "Tumhari smile meri saari thakaan mita deti hai" },
    { emoji: "🫶", text: "Tum bina kahe meri baat samajh jaati ho" },
    { emoji: "🌙", text: "Tumse baat karke har raat khoobsurat lagti hai" },
    { emoji: "💪", text: "Tumhare saath main better insaan banta hoon" },
    { emoji: "🏡", text: "Tum mein mujhe apna ghar dikhta hai" },
    { emoji: "✨", text: "Tum ho, toh sab kuch possible lagta hai" },
  ],

  // ---------- Love letter ----------
  letter: [
    "Happy Birthday meri jaan,",
    "Pata nahi kab tum meri aadat se meri zaroorat ban gayi. Har din tumhe thoda aur jaanta hoon, aur har din tumse thoda aur pyaar ho jaata hai.",
    "Main chahta hoon ki tumhara har birthday main tumhare saath manaun — har saal, har pal, poori zindagi.",
    "Tum khush raho, hamesha muskurati raho. Baaki sab main sambhal lunga. 🤍",
  ],

  // ---------- Final question ----------
  finalQuestion: "Kya tum meri zindagi bhar ki partner banogi?",
  finalYesMessage: "Tumne meri zindagi ka sabse khoobsurat din bana diya! 💍❤️",
  noButtonTexts: [
    "Nahi",
    "Pakka?",
    "Soch lo 🥺",
    "Ek baar aur?",
    "Dil toot jayega 💔",
    "Please? 🥹",
    "Haan hi bol do na",
  ],
};

export default config;
