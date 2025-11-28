interface Recommendation {
  artist: string;
  song: string;
  mood: string;
  avatarDataUri: string;
}

function svgDataUriFor(name: string, bgColor = "#EEE2FF", fg = "#4C1D95"): string {
  const initials = name
    .split(" ")
    .map((s) => s[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'>
    <rect width='100%' height='100%' fill='${bgColor}' rx='24' ry='24'/>
    <text x='50%' y='52%' dominant-baseline='middle' text-anchor='middle' font-family='system-ui, -apple-system, "Segoe UI", Roboto' font-size='64' fill='${fg}'>${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const recommendations: Recommendation[] = [
  { artist: "Gabzy", song: "Stay", mood: "Soft & calm vibes", avatarDataUri: svgDataUriFor("Gabzy", "#FFF1F2", "#BE185D") },
  { artist: "Chris Brown", song: "Under the Influence", mood: "Smooth & moody", avatarDataUri: svgDataUriFor("Chris Brown", "#ECFEFF", "#0E7490") },
  { artist: "Rihanna", song: "Needed Me", mood: "Confident & cool", avatarDataUri: svgDataUriFor("Rihanna", "#FFF7ED", "#92400E") },
];

const songEl = document.getElementById("song") as HTMLDivElement;
const artistEl = document.getElementById("artist") as HTMLDivElement;
const moodEl = document.getElementById("mood") as HTMLDivElement;
const avatarEl = document.getElementById("avatar") as HTMLDivElement;
const recommendBtn = document.getElementById("recommendBtn") as HTMLButtonElement;
const shuffleBtn = document.getElementById("shuffleBtn") as HTMLButtonElement;
const songInput = document.getElementById("songInput") as HTMLInputElement;
const artistInput = document.getElementById("artistInput") as HTMLInputElement;
const moodInput = document.getElementById("moodInput") as HTMLInputElement;
const addSongBtn = document.getElementById("addSongBtn") as HTMLButtonElement;

let lastIndex: number | null = null;

function pickRandomIndexExcluding(n: number, exclude: number | null): number {
  if (n <= 1) return 0;
  let idx: number;
  do { idx = Math.floor(Math.random() * n); } while (idx === exclude);
  return idx;
}

function showRecommendation(rec: Recommendation) {
  songEl.textContent = rec.song;
  artistEl.textContent = `— ${rec.artist}`;
  moodEl.textContent = rec.mood;
  avatarEl.style.backgroundImage = `url("${rec.avatarDataUri}")`;
  avatarEl.style.backgroundSize = "cover";
  avatarEl.style.backgroundPosition = "center";
}

function recommend() {
  const idx = pickRandomIndexExcluding(recommendations.length, lastIndex);
  lastIndex = idx;
  showRecommendation(recommendations[idx]);
}

function shuffle() {
  for (let i = recommendations.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [recommendations[i], recommendations[j]] = [recommendations[j], recommendations[i]];
  }
  lastIndex = 0;
  showRecommendation(recommendations[0]);
}

recommendBtn.addEventListener("click", () => {
  recommendBtn.disabled = true;
  recommendBtn.textContent = "Loading...";
  setTimeout(() => {
    recommend();
    recommendBtn.disabled = false;
    recommendBtn.textContent = "Get Recommendation";
  }, 250);
});

shuffleBtn.addEventListener("click", () => shuffle());

addSongBtn.addEventListener("click", () => {
  const song = songInput.value.trim();
  const artist = artistInput.value.trim();
  const mood = moodInput.value.trim();

  if (song && artist && mood) {
    // Generate a random color for the avatar
    const colors = ["#FFF1F2", "#ECFEFF", "#FFF7ED", "#F0FDF4", "#FEF3C7"];
    const fgColors = ["#BE185D", "#0E7490", "#92400E", "#15803D", "#D97706"];
    const bgColor = colors[Math.floor(Math.random() * colors.length)];
    const fgColor = fgColors[Math.floor(Math.random() * fgColors.length)];

    recommendations.push({
      artist,
      song,
      mood,
      avatarDataUri: svgDataUriFor(artist, bgColor, fgColor),
    });

    // Clear inputs
    songInput.value = "";
    artistInput.value = "";
    moodInput.value = "";

    // Show the newly added song
    showRecommendation(recommendations[recommendations.length - 1]);
    lastIndex = recommendations.length - 1;
  } else {
    alert("Please fill in all fields!");
  }
});
