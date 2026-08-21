const scene = document.getElementById("birthdayScene");
const gift = document.getElementById("gift");

const universe = document.getElementById("universe");
const stars = document.getElementById("stars");
const universeStar = document.getElementById("universeStar");
const storyLine = document.getElementById("storyLine");

const ourUniverse = document.getElementById("ourUniverse");
const constellationLines = document.getElementById("constellationLines");

const memoryIntro = document.getElementById("memoryIntro");

const memoryEyebrow = document.getElementById("memoryEyebrow");

const memoryTitle = document.getElementById("memoryTitle");

const memoryScene = document.getElementById("memoryScene");

const memoryGallery = document.getElementById("memoryGallery");

const memoryGalleryTrack = document.getElementById("memoryGalleryTrack");

const memoryGalleryCounter = document.getElementById("memoryGalleryCounter");

const memoryGalleryHint = document.getElementById("memoryGalleryHint");

const littleThings = document.getElementById("littleThings");

const littleThingsStars = document.getElementById("littleThingsStars");

const littleThingsEyebrow = document.getElementById("littleThingsEyebrow");

const littleThingsHeading = document.getElementById("littleThingsHeading");

const littleThingsMessage = document.getElementById("littleThingsMessage");

const ourMoments = document.getElementById("ourMoments");

const ourMomentsEyebrow = document.getElementById("ourMomentsEyebrow");

const ourMomentsHeading = document.getElementById("ourMomentsHeading");

const momentsTimeline = document.getElementById("momentsTimeline");

const ourMomentsFinal = document.getElementById("ourMomentsFinal");

const wishesScene = document.getElementById("wishesScene");

const wishStar = document.getElementById("wishStar");

const wishCounter = document.getElementById("wishCounter");

const wishNumber = document.getElementById("wishNumber");

const wishText = document.getElementById("wishText");

const wishesReturn = document.getElementById("wishesReturn");

const heartConstellation = document.getElementById("heartConstellation");

const heartConstellationLines = document.getElementById(
  "heartConstellationLines",
);

const sceneEyebrow = document.getElementById("sceneEyebrow");

const sceneHeading = document.getElementById("sceneHeading");

const sceneMessage = document.getElementById("memoryMessage");
const memorySignature = document.getElementById("memorySignatureText");
const memoryReturn = document.getElementById("memoryReturn");

const heartPositions = [
  // 1 — TOP NOTCH
  { x: 50, y: 35 },

  // 2–5 — LEFT SIDE
  { x: 40, y: 29 },
  { x: 25, y: 32 },
  { x: 18, y: 41 },
  { x: 24, y: 52 },

  // 6 — LOWER LEFT
  { x: 36, y: 62 },

  // 7 — BOTTOM POINT
  { x: 50, y: 70 },

  // 8 — LOWER RIGHT
  { x: 64, y: 62 },

  // 9–12 — RIGHT SIDE
  { x: 76, y: 52 },
  { x: 82, y: 41 },
  { x: 75, y: 32 },
  { x: 60, y: 29 },
];
let opened = false;

/* =========================================================
   OPEN GIFT
========================================================= */

function openGift() {
  if (opened) return;

  opened = true;

  console.log("🎁 Gift clicked!");

  scene.classList.add("opened");

  setTimeout(() => {
    startUniverse();
  }, 5000);
}

/* =========================================================
   START UNIVERSE
========================================================= */

function startUniverse() {
  console.log("⭐ Starting universe...");

  universe.classList.add("active");

  createStars();

  playUniverseSequence();
}

/* =========================================================
   CREATE BACKGROUND STARS
========================================================= */

function createStars() {
  stars.innerHTML = "";

  const starCount = window.innerWidth <= 600 ? 170 : 260;

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");

    star.className = "background-star";

    // Final position
    const finalX = Math.random() * 100;

    const finalY = Math.random() * 100;

    // Starting position
    const startX = 48 + (Math.random() - 0.5) * 5;

    const startY = 48 + (Math.random() - 0.5) * 5;

    // Appearance
    const size = Math.random() * 2.2 + 0.4;

    const opacity = Math.random() * 0.65 + 0.2;

    const glow = Math.random() * 5 + 1;

    const duration = Math.random() * 3 + 2;

    const delay = Math.random() * 4;

    // CSS variables
    star.style.setProperty("--final-x", `${finalX}%`);

    star.style.setProperty("--final-y", `${finalY}%`);

    star.style.setProperty("--start-x", `${startX}%`);

    star.style.setProperty("--start-y", `${startY}%`);

    star.style.setProperty("--size", `${size}px`);

    star.style.setProperty("--opacity", opacity);

    star.style.setProperty("--glow", `${glow}px`);

    star.style.setProperty("--duration", `${duration}s`);

    star.style.setProperty("--delay", `${delay}s`);

    stars.appendChild(star);
  }
}

/* =========================================================
   MAIN CINEMATIC SEQUENCE
========================================================= */

async function playUniverseSequence() {
  console.log("🌌 Cinematic sequence started");

  /* =====================================================
       PHASE 1
       Tiny single star
    ===================================================== */

  await wait(500);

  universeStar.classList.add("appear");

  console.log("⭐ Tiny star appeared");

  /*
   * Give her a moment to notice it.
   */

  await wait(1800);

  /* =====================================================
       PHASE 2
       HIDE MAIN STAR
    ===================================================== */

  universeStar.classList.remove("appear");

  universeStar.classList.add("hidden");

  console.log("🌑 Main star hidden");

  await wait(800);

  /* =====================================================
       PHASE 3
       BILLIONS OF STARS
    ===================================================== */

  showStory("There are billions of stars in the universe.", 4000);

  /*
   * The main star remains completely hidden.
   *
   * Only the background stars spread.
   */

  setTimeout(() => {
    stars.classList.add("spread");

    console.log("✨ Stars spreading");
  }, 500);

  await wait(5500);

  /* =====================================================
       PHASE 4
       BILLIONS OF LITTLE LIGHTS
    ===================================================== */

  showStory("Billions of little lights...", 3200);

  setTimeout(() => {
    stars.classList.add("twinkle");

    console.log("✨ Stars are blinking");
  }, 400);

  await wait(4700);

  /* =====================================================
       PHASE 5
       BILLIONS OF STORIES
    ===================================================== */

  showStory("Billions of stories...", 3200);

  /*
   * Start the camera zoom.
   *
   * Main star is STILL hidden.
   */

  setTimeout(() => {
    universe.classList.add("camera-zoom");

    console.log("🔭 Camera zoom started");
  }, 700);

  await wait(3500);

  /* =====================================================
       PHASE 6
       AND SOMEHOW...
       
       THIS IS WHERE THE STAR RETURNS.
    ===================================================== */

  showStory("And somehow...", 4000);

  /*
   * Bring the original star back.
   *
   * It starts very small and dim.
   */

  setTimeout(() => {
    universeStar.classList.remove("hidden");

    universeStar.classList.add("reveal");

    console.log("⭐ Main star revealed");
  }, 700);

  /*
   * Let the star slowly grow.
   */

  await wait(2200);

  /* =====================================================
       PHASE 7
       STAR GETS BIGGER
    ===================================================== */

  universeStar.classList.add("highlight");

  console.log("⭐ Main star growing");

  await wait(2300);

  /* =====================================================
       PHASE 8
       I FOUND YOU
    ===================================================== */

  showStory("I found you.", 3500, true);

  /*
   * Final burst of light.
   */

  universeStar.classList.add("final-glow");

  console.log("✨ Main star fully revealed");

  await wait(5000);

  /* =====================================================
       PHASE 9
       AND THAT CHANGED MY UNIVERSE
    ===================================================== */

  showStory("And that changed my universe.", 4500, true);

  await wait(6000);

  /* =====================================================
       PHASE 10
       TRANSITION
    ===================================================== */

  console.log("🌌 Cinematic finished — transitioning...");

  transitionToOurUniverse();
}

/* =========================================================
   TRANSITION TO OUR UNIVERSE
========================================================= */

function transitionToOurUniverse() {
  console.log("✨ Starting transition to Our Universe...");

  if (!ourUniverse) {
    console.error("❌ #ourUniverse was not found!");

    return;
  }

  /*
   * -----------------------------------------------
   * STEP 1
   *
   * Remove the final text.
   * -----------------------------------------------
   */

  storyLine.classList.remove("visible");

  storyLine.classList.add("fade-out");

  /*
   * -----------------------------------------------
   * STEP 2
   *
   * Pull the universe camera back.
   * -----------------------------------------------
   */

  universe.classList.add("constellation-mode");

  /*
   * -----------------------------------------------
   * STEP 3
   *
   * Prepare the constellation lines.
   * -----------------------------------------------
   */

  /*
   * -----------------------------------------------
   * STEP 4
   *
   * Give the viewer a moment of darkness
   * before the constellation appears.
   * -----------------------------------------------
   */

  setTimeout(() => {
    ourUniverse.classList.add("active");

    console.log("🌟 Our Universe appearing...");
  }, 1400);
}

function createConstellation() {
  return;

  console.log("🌟 Creating FINAL constellation...");

  constellationLines.innerHTML = "";

  /*
   * Get ONLY the five memory stars.
   */

  const stars = Array.from(
    document.querySelectorAll(".our-universe .memory-star"),
  ).filter((star) => !star.classList.contains("memory-star-6"));

  console.log("⭐ Memory stars found:", stars.length);

  if (stars.length !== 5) {
    console.warn("⚠️ Expected 5 memory stars, found:", stars.length);

    return;
  }

  /*
   * IMPORTANT:
   *
   * Sort them according to their
   * memory-star number.
   *
   * 1 → Beginning
   * 2 → Moments
   * 3 → Little Things
   * 4 → Wishes
   * 5 → Final memory
   */

  stars.sort((a, b) => {
    const aNumber = Number(a.className.match(/memory-star-(\d+)/)?.[1]);

    const bNumber = Number(b.className.match(/memory-star-(\d+)/)?.[1]);

    return aNumber - bNumber;
  });

  /*
   * SVG dimensions.
   */

  const svgRect = constellationLines.getBoundingClientRect();

  /*
   * Convert each REAL star position
   * into SVG coordinates.
   */

  const positions = stars.map((star) => {
    const rect = star.getBoundingClientRect();

    return {
      x: ((rect.left + rect.width / 2 - svgRect.left) / svgRect.width) * 100,

      y: ((rect.top + rect.height / 2 - svgRect.top) / svgRect.height) * 100,
    };
  });

  /*
   * Connect:
   *
   * 1 → 2
   * 2 → 3
   * 3 → 4
   * 4 → 5
   */

  for (let i = 0; i < positions.length - 1; i++) {
    const current = positions[i];

    const next = positions[i + 1];

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

    line.classList.add("constellation-line");

    line.setAttribute("x1", current.x);

    line.setAttribute("y1", current.y);

    line.setAttribute("x2", next.x);

    line.setAttribute("y2", next.y);

    /*
     * Give every line an identifier
     * so we can debug it.
     */

    line.dataset.connection = `${i + 1}-${i + 2}`;

    line.dataset.line = i;

    const dx = next.x - current.x;
    const dy = next.y - current.y;
    const length = Math.sqrt(dx * dx + dy * dy);

    line.style.setProperty("--line-length", length);

    constellationLines.appendChild(line);
  }

  console.log(`✨ Created ${positions.length - 1} constellation lines`);
}

/* =========================================================
   STORY TEXT
========================================================= */

function showStory(text, duration = 3000, highlight = false) {
  return new Promise((resolve) => {
    storyLine.classList.remove("visible", "fade-out", "highlight", "lower");

    void storyLine.offsetWidth;

    storyLine.textContent = text;

    if (highlight) {
      storyLine.classList.add("highlight");
    }

    if (
      text === "And somehow..." ||
      text === "I found you." ||
      text === "And that changed my universe."
    ) {
      storyLine.classList.add("lower");
    }

    storyLine.classList.add("visible");

    setTimeout(() => {
      storyLine.classList.remove("visible");

      storyLine.classList.add("fade-out");

      setTimeout(() => {
        resolve();
      }, 1500);
    }, duration);
  });
}

/* =========================================================
   WAIT
========================================================= */

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/* =========================================================
   MEMORY DESTINATIONS
========================================================= */

const memoryData = {
  beginning: {
    eyebrow: "Every universe has a beginning.",

    heading: "And ours began with...",

    message:
      "I didn't know it at the time, but this was the beginning of something beautiful that would change my life forever.",

    signature: "And somehow, I knew I wanted more moments like this.",
  },

  memories: {
    eyebrow: "My Favorite memories with you.",

    heading: "Some of my best memories with you...",

    message: "Some moments become memories. Some memories become home.",

    signature: "And I would choose every one of them again.",

    gallery: [
      {
        image: "assets/memories/memory-1.jpg",

        caption: "one of my favorite memories",
      },

      {
        image: "assets/memories/memory-2.jpg",

        caption: "another little piece of us",
      },

      {
        image: "assets/memories/memory-3.jpg",

        caption: "a moment I never want to forget",
      },
    ],
  },

  "little-things": {
    eyebrow: "The little things.",

    heading: "The things I love about you...",

    message: "It's the little things that made me fall for you.",

    signature: "The things you probably don't even realize I notice.",

    littleThings: [
      "your laugh",

      "the way you smile",

      "the way you say my name",

      "your random stories",

      "your OA reactions",

      "the way you care",

      "your mala in ambot moments",

      "the way you make my ordinary days special",
    ],
  },

  "our-moments": {
    eyebrow: "OUR JOURNEY",

    heading: "Malayo pa, Pero Malayo na.",

    final: "And if I could go back and live them all again, I would.",

    moments: [
      {
        date: "The Beginning: High School Days",

        title: "When we first met",

        story: "Read",

        fullStory:
          'The first time i saw you, i immediately thought "Kunta ka-klase ko ikaw", and fortunately we were in the same class. I was happy to have you as my classmate, but i never thought that we would be more than that, labi na never ko pa ikaw nakilala or naimdan throughout my high school life.',
      },

      {
        date: "What made me really fall for you",

        title: "Your Laugh",

        // story: "Somehow, the conversations never felt long enough.",
        story: "Read",

        fullStory:
          "I remember the first time I heard your laugh. It was so genuine and infectious that it immediately brightened my day. Over time, I realized that your laugh wasn't just a sound; it was a reflection of your joy, your kindness, and your unique personality. Every time I hear it, I feel a warmth in my heart and a sense of comfort that only you can provide. Hearing your laugh has become my motivation to love you even more, i wanted to be the one who makes you laugh, and i wanted to be the reason behind that beautiful sound.",
      },

      {
        date: "The Challenges",

        title: "We were the only ones who know how much we've been through.",

        // story:
        //   "Without even noticing, you started becoming part of my everyday thoughts.",
        story: "Read",
        fullStory:
          "Throughout our early years, daramo at gin agian nga challenges nga nag testing san aton patience, understanding, ngan commitment sa isa't isa. From misunderstandings to long-distance struggles, we navigated through it all with resilience and love. Each challenge we overcame strengthened our bond and deepened our appreciation for one another. We're starting to learn to communicate better, support each other unconditionally, and cherish the moments we shared. Diri ini naging masayon, pero I'm glad to have you by my side, and I promise to be by yours.",
      },

      // {
      //   date: "One of Those Days",

      //   title: "A moment I'll always remember",

      //   // story:
      //   //   "One ordinary moment that somehow became extraordinary because it was with you.",
      //   story: "Read",
      //   fullStory:
      //     "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      // },

      {
        date: "And here we are",

        title: "The Present",

        // story: "Still creating little moments together.",
        story: "Read",
        fullStory:
          "Looking back on our journey, We have achieve so many things together, Overcome so many challenges, and Created countless memories. The present is the proof of our journey, a reflection san aton love, patience, sacrifices, ngan effort nga nag dara saat kun hain kit niyan.",
      },
    ],
  },

  wishes: {
    eyebrow: "My wishes for you...",
    wishes: [
      "I wish you more days that make you genuinely happy.",

      "I wish you laughter on even the ordinary days.",

      "I wish you find happiness in the smallest things.",

      "I wish you little moments that turn into your favorite memories.",

      "I wish you always remember how beautiful you are and how incredibly loved you are.",

      "I wish you courage whenever life feels uncertain.",

      "I wish you achieve your dreams and become everything you hope to be.",

      "I wish every new chapter brings you something beautiful.",

      "I wish you never feel alone, especially on the days when life feels heavy.",

      "I wish I can keep making you smile for many birthdays to come.",

      "I wish we keep finding our way back to each other, no matter where life takes us.",

      "My last wish is simply this: that I get to keep making memories with you.",
    ],
  },

  future: {
    eyebrow: "There's still so much ahead of us.",

    heading: "Our future...",

    message:
      "Harayo na at gin agian, pero daramo pa at aagian, daramo pa at ma didiscover, daramo pa at ig eexplore, daramo pa at ma aachieve, daramo pa at ig cecelebrate nga mga wins, daramo pa at ig eenjoy nga mga moments, daramo pa at igsishare nga mga chika, daramo pa at mahibabaruan, daramo pa at hihimuon, daramo pa at kakadtuan nga mga lugar. I want to do all of these things with you. I want to be with you for the rest of my life. Happy Birthday Janneth! 🎂🎉, I love you so much and I hope you enjoy this little gift I made for you, and I hope it reminded you of how much I love you and how much you mean to me. I love you again and always. Enjoy your day. :)",

    signature:
      "And I hope there are still a billion more moments waiting for us.",
  },
};

/* =========================================================
   MEMORY STAR INTERACTION
========================================================= */

const memoryStars = document.querySelectorAll(".memory-star");

let selectedMemory = null;

let visitedMemories = new Set();

let actuallyVisitedMemories = new Set();

function markMemoryActuallyVisited(memory) {
  actuallyVisitedMemories.add(memory);

  const star = document.querySelector(`.memory-star[data-memory="${memory}"]`);

  if (star) {
    star.classList.add("visited");
  }

  checkAllMemoriesActuallyVisited();
}

function checkAllMemoriesActuallyVisited() {
  if (actuallyVisitedMemories.size !== 5) {
    return;
  }

  console.log("All five memories were actually opened.");

  setTimeout(() => {
    completeOurUniverse();
  }, 1200);
}

memoryStars.forEach((star) => {
  star.addEventListener("click", () => {
    const memory = star.dataset.memory;

    /*
     * -----------------------------------------
     * FIRST TAP
     * -----------------------------------------
     */

    if (selectedMemory !== memory) {
      selectMemory(star, memory);

      return;
    }

    /*
     * -----------------------------------------
     * SECOND TAP
     * -----------------------------------------
     */

    enterMemory(memory);
  });
});

function selectMemory(star, memory) {
  const data = memoryData[memory];

  if (!data) {
    console.warn("Unknown memory:", memory);

    return;
  }

  /*
   * Remove previous selection.
   */

  memoryStars.forEach((otherStar) => {
    otherStar.classList.remove("selected");
  });

  /*
   * Select this star.
   */

  star.classList.add("selected");

  ourUniverse.classList.add("has-selection");

  /*
   * Update the text.
   */

  memoryEyebrow.textContent = data.eyebrow;

  memoryTitle.textContent = data.title;

  /*
   * Show the destination.
   */

  memoryIntro.classList.add("active");

  selectedMemory = memory;

  console.log("⭐ Selected:", data.title);
}

function revealConstellationLine(memory) {
  return;

  const star = document.querySelector(`.memory-star[data-memory="${memory}"]`);

  if (!star) {
    return;
  }

  const starNumber = parseInt(
    Array.from(star.classList)
      .find((className) => className.startsWith("memory-star-"))
      ?.replace("memory-star-", ""),
  );

  /*
   * The line index is:
   *
   * Star 1 → line 0
   * Star 2 → line 1
   * Star 3 → line 2
   * ...
   */

  // const lineIndex = starNumber - 1;
  const lineIndex = starNumber - 2;
  if (lineIndex < 0) return;

  const line = constellationLines.querySelector(
    `.constellation-line[data-line="${lineIndex}"]`,
  );

  if (!line) {
    return;
  }

  line.classList.add("visible");

  console.log(`✨ Path revealed after ${memory}`);
}

function enterMemory(memory) {
  const data = memoryData[memory];

  if (!data) return;

  console.log("🚀 Entering:", data.title);

  markMemoryActuallyVisited(memory);
  /*
   * Hide the destination text.
   */

  memoryIntro.classList.remove("active");

  /*
   * Dim the constellation.
   */

  ourUniverse.classList.add("entering-memory");

  /*
   * Find the selected star.
   */

  const selectedStar = document.querySelector(
    `.memory-star[data-memory="${memory}"]`,
  );

  if (selectedStar) {
    selectedStar.classList.add("zooming");
  }

  /*
   * Give the zoom animation time
   * before opening the actual memory.
   */

  setTimeout(() => {
    openMemory(memory);
  }, 1800);
}

function openMemory(memory) {
  /* Reset special memory modes */

  memoryScene.classList.remove(
    "gallery-mode",
    "little-things-mode",
    "our-moments-mode",
    "wishes-mode",
  );

  littleThingsStars.innerHTML = "";
  const data = memoryData[memory];

  if (!data) return;

  console.log("💫 Opening memory:", data.title);

  /*
   * Make sure we're starting
   * from the beginning of the scene.
   */

  memoryScene.classList.remove("active");

  /*
   * Update the content.
   */

  sceneEyebrow.textContent = data.eyebrow;

  sceneHeading.textContent = data.heading;

  sceneMessage.textContent = data.message;

  memorySignature.textContent = data.signature;

  /*
   * Handle gallery memories.
   */

  if (data.gallery && data.gallery.length) {
    createMemoryGallery(data.gallery);

    memoryScene.classList.add("gallery-mode");
  } else {
    memoryScene.classList.remove("gallery-mode");
  }

  /*
   * Little Things
   */

  if (data.littleThings && data.littleThings.length) {
    littleThingsEyebrow.textContent = data.eyebrow;

    littleThingsHeading.textContent = data.heading;

    littleThingsMessage.textContent = data.message;

    createLittleThings(data.littleThings);

    memoryScene.classList.add("little-things-mode");
  } else {
    memoryScene.classList.remove("little-things-mode");
  }

  /*
   * Handle Little Things
   */

  if (data.littleThings && data.littleThings.length) {
    littleThingsEyebrow.textContent = data.eyebrow;

    littleThingsHeading.textContent = data.heading;

    littleThingsMessage.textContent = data.message;

    createLittleThings(data.littleThings);

    /*
     * Hide normal memory content.
     */

    memoryScene.classList.add("little-things-mode");
  }

  /*
   * Show the memory scene.
   */

  /*
   * Handle Our Moments.
   */

  if (data.moments && data.moments.length) {
    ourMomentsEyebrow.textContent = data.eyebrow;

    ourMomentsHeading.textContent = data.heading;

    ourMomentsFinal.textContent = data.final;

    createMomentsTimeline(data.moments);

    memoryScene.classList.add("our-moments-mode");
  }

  if (data.wishes && data.wishes.length) {
    openWishes(data);

    memoryScene.classList.add("wishes-mode");
  }

  setTimeout(() => {
    memoryScene.classList.add("active");
  }, 150);
}
function resetMemoryScene() {
  ourUniverse.classList.remove("entering-memory", "has-selection");

  memoryIntro.classList.remove("active");

  memoryScene.classList.remove(
    "gallery-mode",
    "little-things-mode",
    "our-moments-mode",
  );

  littleThingsStars.innerHTML = "";

  momentsTimeline.innerHTML = "";

  memoryStars.forEach((star) => {
    star.classList.remove("selected", "zooming");
  });

  ourMomentsFinal.classList.remove("visible");

  selectedMemory = null;
}

function returnToUniverse() {
  console.log("🌌 Returning to Our Universe...");

  /*
   * Fade out memory scene
   */

  memoryScene.classList.remove("active");

  /*
   * Wait for fade-out
   */

  setTimeout(() => {
    resetMemoryScene();

    console.log("🌟 Our Universe restored");
  }, 900);
}

/* =========================================================
   GIFT CLICK
========================================================= */

gift.addEventListener("click", openGift);

/* =========================================================
   KEYBOARD
========================================================= */

function createMemoryGallery(gallery) {
  memoryGalleryTrack.innerHTML = "";

  gallery.forEach((memory, index) => {
    const item = document.createElement("div");

    item.className = "memory-gallery-item";

    item.innerHTML = `

                <img
                    src="${memory.image}"
                    alt="${memory.caption}"
                    draggable="false"
                >

                <div
                    class="memory-gallery-caption"
                >
                    ${memory.caption}
                </div>

            `;

    memoryGalleryTrack.appendChild(item);
  });

  /*
   * Reset to first photo.
   */

  memoryGalleryTrack.scrollLeft = 0;

  memoryGalleryCounter.textContent = `1 / ${gallery.length}`;

  /*
   * Show swipe hint only initially.
   */

  memoryGalleryHint.style.display = gallery.length > 1 ? "block" : "none";
}

function createLittleThings(things) {
  littleThingsStars.innerHTML = "";

  const positions = [
    { x: 50, y: 23 },

    { x: 17, y: 28 },

    { x: 83, y: 28 },

    { x: 12, y: 46 },

    { x: 88, y: 46 },

    { x: 18, y: 66 },

    { x: 82, y: 66 },

    { x: 50, y: 72 },
  ];

  things.forEach((thing, index) => {
    const element = document.createElement("div");

    element.className = "little-thing";

    element.textContent = thing;

    const position = positions[index % positions.length];

    element.style.left = `${position.x}%`;

    element.style.top = `${position.y}%`;

    /*
     * Explicit initial state.
     */

    element.style.opacity = "0";

    element.style.transform = "translate(-50%, -50%) scale(0.7)";

    littleThingsStars.appendChild(element);

    /*
     * Reveal one at a time.
     */

    setTimeout(
      () => {
        element.style.transition =
          "opacity 0.9s ease, transform 0.9s cubic-bezier(.22,1,.36,1)";

        element.style.opacity = "1";

        element.style.transform = "translate(-50%, -50%) scale(1)";
      },
      1500 + index * 650,
    );
  });
}

function createMomentsTimeline(moments) {
  momentsTimeline.innerHTML = "";

  moments.forEach((moment, index) => {
    const item = document.createElement("div");

    item.className = "moment";

    item.innerHTML = `

                <div class="moment-dot"></div>

                <div class="moment-card">

                    <div class="moment-date">
                        ${moment.date}
                    </div>

                    <div class="moment-title">
                        ${moment.title}
                    </div>

                   <div class="moment-story">
    ${
      moment.fullStory
        ? `<button class="moment-read" type="button" data-moment-index="${index}">
             ${moment.story}
           </button>`
        : moment.story
    }
</div>

                </div>

            `;

    momentsTimeline.appendChild(item);
  });

  /*
   * Reveal moments as they enter
   * the phone viewport.
   */

  setupMomentObserver();

  momentsTimeline.querySelectorAll(".moment-read").forEach((button) => {
    button.addEventListener("click", () => {
      const moment = moments[Number(button.dataset.momentIndex)];

      openMomentModal(moment);
    });
  });
}

function openMomentModal(moment) {
  let modal = document.getElementById("momentModal");

  if (!modal) {
    modal = document.createElement("div");

    modal.id = "momentModal";

    modal.className = "moment-modal";

    modal.innerHTML = `
      <div class="moment-modal-backdrop" data-close-moment-modal></div>

      <div class="moment-modal-panel">
        <button
          class="moment-modal-close"
          type="button"
          data-close-moment-modal
          aria-label="Close"
        >
          ×
        </button>

        <div class="moment-modal-date" id="momentModalDate"></div>

        <div class="moment-modal-title" id="momentModalTitle"></div>

        <div class="moment-modal-text" id="momentModalText"></div>
      </div>
    `;

    document.body.appendChild(modal);

    modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-moment-modal]")) {
        closeMomentModal();
      }
    });
  }

  document.getElementById("momentModalDate").textContent = moment.date;
  document.getElementById("momentModalTitle").textContent = moment.title;
  document.getElementById("momentModalText").textContent = moment.fullStory;

  modal.classList.add("visible");
}

function closeMomentModal() {
  const modal = document.getElementById("momentModal");

  if (modal) {
    modal.classList.remove("visible");
  }
}

function setupMomentObserver() {
  const items = momentsTimeline.querySelectorAll(".moment");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    {
      root: ourMoments,

      threshold: 0.25,
    },
  );

  items.forEach((item) => {
    observer.observe(item);
  });
}

let currentWish = 0;
let wishesList = [];

function resetWishes() {
  currentWish = 0;

  wishesList = [];

  wishCounter.textContent = "0 / 12";

  wishNumber.textContent = "";

  wishText.textContent = "";

  wishNumber.classList.remove("show");

  wishText.classList.remove("show");

  wishesScene.classList.remove("final-wish");
}

function openWishes(data) {
  resetWishes();

  wishesList = data.wishes || [];

  wishCounter.textContent = "0 / " + wishesList.length;
}

function createShootingStar() {
  const star = document.createElement("div");

  star.className = "shooting-star";

  star.style.left = 40 + Math.random() * 20 + "%";

  star.style.top = 40 + Math.random() * 20 + "%";

  wishesScene.appendChild(star);

  setTimeout(() => {
    star.remove();
  }, 1100);
}

gift.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();

    openGift();
  }
});

wishesReturn.addEventListener("click", () => {
  resetWishes();

  memoryScene.classList.remove("wishes-mode");

  /*
   * Use your existing function
   * that returns to Our Universe.
   */

  transitionToOurUniverse();
});

memoryScene.addEventListener("click", function (event) {
  const returnButton = event.target.closest("#memoryReturn");

  if (!returnButton) {
    return;
  }

  console.log("🔙 RETURN BUTTON CLICKED!");

  returnToUniverse();
});

memoryScene.addEventListener(
  "touchend",
  function (event) {
    const returnButton = event.target.closest("#memoryReturn");

    if (!returnButton) {
      return;
    }

    event.preventDefault();

    console.log("📱 RETURN BUTTON TOUCHED!");

    returnToUniverse();
  },
  {
    passive: false,
  },
);

memoryGalleryTrack.addEventListener("scroll", () => {
  const items = memoryGalleryTrack.querySelectorAll(".memory-gallery-item");

  if (!items.length) return;

  const scrollLeft = memoryGalleryTrack.scrollLeft;

  const itemWidth = memoryGalleryTrack.clientWidth + 20;

  const index = Math.round(scrollLeft / itemWidth);

  memoryGalleryCounter.textContent = `${index + 1} / ${items.length}`;

  /*
   * Hide hint after first swipe.
   */

  if (index > 0) {
    memoryGalleryHint.style.display = "none";
  }
});

wishStar.addEventListener("click", revealNextWish);

function revealNextWish() {
  if (currentWish >= wishesList.length) {
    return;
  }

  const isFirstWish = currentWish === 0;

  currentWish++;

  /*
   * Every wish after the first:
   * launch the current star.
   */

  if (!isFirstWish) {
    launchWishStar();
  }

  /*
   * Shooting star trail.
   */

  createShootingStar();

  /*
   * Star pulse.
   */

  wishStar.classList.remove("revealing");

  void wishStar.offsetWidth;

  wishStar.classList.add("revealing");

  /*
   * Hide previous wish.
   */

  wishNumber.classList.remove("show");

  wishText.classList.remove("show");

  setTimeout(
    () => {
      wishNumber.textContent = "WISH " + currentWish;

      wishText.textContent = wishesList[currentWish - 1];

      wishCounter.textContent = currentWish + " / " + wishesList.length;

      wishNumber.classList.add("show");

      wishText.classList.add("show");

      if (currentWish === 1) {
        setTimeout(() => {
          createWishTrailStar(0);
        }, 500);
      }
      /*
       * Final wish.
       */

      if (currentWish === wishesList.length) {
        wishesScene.classList.add("final-wish");

        /*
         * Give the final star time to
         * reach its heart position.
         */

        setTimeout(() => {
          revealHeartConstellation();
        }, 1000);

        return;
      }
      /*
       * After the old star finishes
       * flying away, create a new one.
       */

      if (!isFirstWish) {
        setTimeout(createNextWishStar, 700);
      }
    },
    isFirstWish ? 250 : 900,
  );
}

function launchWishStar() {
  /*
   * The current wish becomes a permanent
   * point in the heart constellation.
   */

  createWishTrailStar(currentWish - 1);

  /*
   * Launch the active star upward.
   */

  wishStar.classList.remove("new-star", "revealing");

  void wishStar.offsetWidth;

  wishStar.classList.add("launching");
}

function createNextWishStar() {
  wishStar.classList.remove("launching", "new-star", "revealing");

  wishStar.style.transform = "translate(-50%, -50%) scale(0)";

  wishStar.style.opacity = "0";

  void wishStar.offsetWidth;

  wishStar.style.transform = "";

  wishStar.style.opacity = "";

  wishStar.classList.add("new-star");

  wishStar.style.pointerEvents = "auto";
}

function createWishTrailStar(starIndex) {
  const position = heartPositions[starIndex];

  if (!position) {
    return;
  }

  const star = document.createElement("div");

  star.className = "wish-trail-star";

  /*
   * Start from the active star.
   */

  star.style.left = "50%";

  star.style.top = "47%";

  wishesScene.appendChild(star);

  /*
   * Let the browser render
   * the starting position first.
   */

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      star.style.left = position.x + "%";

      star.style.top = position.y + "%";

      star.style.setProperty("--twinkle-delay", Math.random() * 2.5 + "s");

      star.style.setProperty(
        "--twinkle-duration",
        1.8 + Math.random() * 1.8 + "s",
      );

      star.classList.add("visible");

      // star.style.setProperty("--twinkle-delay", Math.random() * 2.5 + "s");

      // star.style.setProperty(
      //   "--twinkle-duration",
      //   1.8 + Math.random() * 1.8 + "s",
      // );
    });
  });
}
function createHeartConstellationLines() {
  heartConstellationLines.innerHTML = "";

  for (let i = 0; i < heartPositions.length; i++) {
    const current = heartPositions[i];

    /*
     * Connect this star to the next one.
     *
     * The final star connects back
     * to the first star.
     */

    const next = heartPositions[(i + 1) % heartPositions.length];

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");

    line.classList.add("heart-constellation-line");

    line.setAttribute("x1", current.x);

    line.setAttribute("y1", current.y);

    line.setAttribute("x2", next.x);

    line.setAttribute("y2", next.y);

    heartConstellationLines.appendChild(line);
  }
}

function revealHeartConstellation() {
  createHeartConstellationLines();

  const lines = heartConstellationLines.querySelectorAll(
    ".heart-constellation-line",
  );

  lines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add("visible");
    }, index * 140);
  });

  /*
   * Start the overall heart glow
   * after the lines have appeared.
   */

  setTimeout(
    () => {
      wishesScene.classList.add("heart-complete");
    },
    lines.length * 140 + 500,
  );
}

function createFinaleFlash() {
  let flash = document.getElementById("finaleFlash");

  if (flash) {
    return flash;
  }

  flash = document.createElement("div");

  flash.id = "finaleFlash";

  document.getElementById("birthdayScene").appendChild(flash);

  return flash;
}

async function completeOurUniverse() {
  console.log("🌌 All memories visited.");
  console.log("🌟 Completing constellation...");

  // Show all constellation lines
  ourUniverse.classList.add("final-constellation");

  // Let her see the completed constellation
  await wait(3500);

  console.log("🌌 Transitioning to the future...");

  // Start fading the entire universe away
  ourUniverse.classList.add("universe-fade-out");

  // Give the fade time to complete
  await wait(3000);

  // Hide Our Universe
  ourUniverse.classList.remove("active");

  ourUniverse.classList.remove("final-constellation");

  ourUniverse.classList.remove("universe-fade-out");

  // Show the Future finale
  showFutureFinale();
}

function showFutureFinale() {
  console.log("🌌 Future finale started.");

  const data = memoryData.future;

  if (!data) {
    console.error("❌ Future memory is missing.");

    return;
  }

  let finale = document.getElementById("futureFinale");

  if (!finale) {
    finale = document.createElement("section");

    finale.id = "futureFinale";

    finale.className = "future-finale";

    finale.innerHTML = `

      <div
        class="future-finale-stars"
        id="futureFinaleStars"
      ></div>

      <div
        class="future-finale-content"
        id="futureFinaleContent"
      >

        <div
          class="future-finale-eyebrow"
          id="futureFinaleEyebrow"
        ></div>

        <h2
          class="future-finale-heading"
          id="futureFinaleHeading"
        ></h2>

        <p
          class="future-finale-message"
          id="futureFinaleMessage"
        ></p>

        <p
          class="future-finale-signature"
          id="futureFinaleSignature"
        ></p>

        <button
          class="future-return"
          id="futureReturn"
          type="button"
        >
          ✦ Revisit Our Universe
        </button>
 </br>
      <button
  class="future-return"
  id="futureStartOver"
  type="button"
>
  ✦ Start Over
</button>
      </div>

    `;

    scene.appendChild(finale);
  }

  /*
   * Fill Future content
   */

  document.getElementById("futureFinaleEyebrow").textContent = data.eyebrow;

  document.getElementById("futureFinaleHeading").textContent = data.heading;

  document.getElementById("futureFinaleMessage").textContent = data.message;

  document.getElementById("futureFinaleSignature").textContent = data.signature;

  /*
   * Create the Future background stars
   */

  createFutureStars();

  /*
   * Show Future
   */

  requestAnimationFrame(() => {
    finale.classList.add("visible");
  });

  /*
   * Reveal the text slightly after
   * the space appears.
   */

  setTimeout(() => {
    document.getElementById("futureFinaleContent").classList.add("visible");
  }, 5000);

  /*
   * Back button
   */

  const futureReturn = document.getElementById("futureReturn");

  futureReturn.onclick = () => {
    resetOurUniverse();
  };

  const futureStartOver = document.getElementById("futureStartOver");

  futureStartOver.onclick = () => {
    resetToGiftStart();
  };
}

function createFutureStars() {
  const container = document.getElementById("futureFinaleStars");

  if (!container) {
    return;
  }

  container.innerHTML = "";

  for (let i = 0; i < 90; i++) {
    const star = document.createElement("span");

    star.className = "future-finale-star";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.setProperty("--opacity", 0.2 + Math.random() * 0.65);

    star.style.setProperty("--duration", 2 + Math.random() * 4 + "s");

    star.style.setProperty("--delay", Math.random() * 4 + "s");

    const size = 1 + Math.random() * 2.5;

    star.style.width = size + "px";

    star.style.height = size + "px";

    container.appendChild(star);
  }
}

function resetOurUniverse() {
  console.log("🔄 Resetting Our Universe...");

  /*
   * Reset visited memories.
   */

  visitedMemories.clear();

  actuallyVisitedMemories.clear();

  /*
   * Remove visited/selected states
   * from all memory stars.
   */

  memoryStars.forEach((star) => {
    star.classList.remove("visited", "selected");
  });

  /*
   * Remove the final constellation state.
   */

  ourUniverse.classList.remove("final-constellation");

  /*
   * Restore the original center star.
   */

  universe.classList.remove("constellation-mode");

  universe.classList.remove("our-universe-transition");

  universeStar.classList.remove("final-glow", "highlight", "reveal");

  universeStar.classList.remove("hidden");

  /*
   * Reset the story text.
   */

  storyLine.classList.remove("visible", "fade-out", "highlight");

  /*
   * Hide the Future finale.
   */

  const finale = document.getElementById("futureFinale");

  if (finale) {
    finale.classList.remove("visible");

    const content = document.getElementById("futureFinaleContent");

    if (content) {
      content.classList.remove("visible");
    }
  }

  /*
   * Reset the white overlay.
   */

  const flash = document.getElementById("finaleFlash");

  if (flash) {
    flash.classList.remove("active");
  }

  /*
   * Make sure Our Universe
   * remains visible.
   */

  ourUniverse.classList.add("active");

  console.log("🌌 Our Universe reset.");
}

function resetToGiftStart() {
  opened = false;

  scene.classList.remove("opened");

  universe.classList.remove(
    "active",
    "camera-zoom",
    "constellation-mode",
    "our-universe-transition",
  );

  stars.innerHTML = "";
  stars.classList.remove("spread", "twinkle");

  universeStar.classList.remove(
    "appear",
    "hidden",
    "reveal",
    "highlight",
    "final-glow",
  );

  storyLine.textContent = "";
  storyLine.classList.remove("visible", "fade-out", "highlight");

  ourUniverse.classList.remove(
    "active",
    "has-selection",
    "entering-memory",
    "final-constellation",
    "universe-fade-out",
  );

  memoryIntro.classList.remove("active");

  memoryScene.classList.remove(
    "active",
    "gallery-mode",
    "little-things-mode",
    "our-moments-mode",
    "wishes-mode",
  );

  memoryStars.forEach((star) => {
    star.classList.remove("selected", "visited", "zooming");
  });

  visitedMemories.clear();
  actuallyVisitedMemories.clear();

  selectedMemory = null;

  resetWishes();

  const finale = document.getElementById("futureFinale");

  if (finale) {
    finale.classList.remove("visible");

    const content = document.getElementById("futureFinaleContent");

    if (content) {
      content.classList.remove("visible");
    }
  }

  const flash = document.getElementById("finaleFlash");

  if (flash) {
    flash.classList.remove("active");
  }
}
