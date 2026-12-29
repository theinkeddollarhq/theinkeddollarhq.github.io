/* The Inked Dollar — Meet the Cast Interactive Explorer (Buck + 5 Elenco Members, 202 Emotions) + Error-153-Safe YouTube Facade */
(function () {
  "use strict";

  const BUCK_POSES = [
    { id: "neutral", name: "Friendly Buck", cat: "emotions", mood: "Welcoming", desc: "Buck's signature grin — ready to turn intimidating money math into plain English." },
    { id: "explaining", name: "Professor Pointer", cat: "thinking", mood: "Teaching", desc: "Red pointer in hand, walking through interest rates, budgets, and compounding." },
    { id: "skeptical", name: "Skeptical Eyebrow", cat: "thinking", mood: "Questioning", desc: "Arms crossed whenever a dealership or bank pitch sounds too good to be true." },
    { id: "celebrating", name: "Victory Cheer", cat: "emotions", mood: "Celebrating", desc: "Fists raised with sparkles when a smart financial habit finally pays off." },
    { id: "shocked", name: "Sticker Shock", cat: "emotions", mood: "Shocked", desc: "Hands up in disbelief after seeing the real 6-year total on a car loan." },
    { id: "sweating", name: "Debt Sweat", cat: "emotions", mood: "Nervous", desc: "Trembling knees and flying sweat drops when surprise fees stack up." },
    { id: "shrinking", name: "Inflation Shrink", cat: "money", mood: "Losing Value", desc: "What happens to idle cash sitting in a 0.01% account while everyday prices rise." },

    { id: "angry", name: "Steaming Mad", cat: "emotions", mood: "Angry", desc: "Steam shooting out when junk fees or 29% APR traps sneak onto a statement." },
    { id: "cold", name: "Frozen Assets", cat: "emotions", mood: "Freezing", desc: "Scarf and beanie on during an economic chill or surprise winter utility spike." },
    { id: "hot", name: "Overheated Market", cat: "emotions", mood: "Overheated", desc: "Fanning himself when inflation, rents, or summer bills run red-hot." },
    { id: "cool_milkshake", name: "Cool Milkshake", cat: "lifestyle", mood: "Chill", desc: "Shades on, sipping a strawberry milkshake — enjoying life debt-free." },
    { id: "laughing", name: "Belly Laugh", cat: "emotions", mood: "Laughing", desc: "Cracking up at fake 'today-only' countdown timers and gimmicky discounts." },
    { id: "crying", name: "Receipt Tears", cat: "emotions", mood: "Crying", desc: "Dramatic cartoon tears after adding up total interest on an 84-month loan." },

    { id: "detective", name: "Fine-Print Detective", cat: "thinking", mood: "Investigating", desc: "Magnifying glass out to inspect the tiny footnote at the bottom of a contract." },
    { id: "idea", name: "Eureka Lightbulb", cat: "thinking", mood: "Inspired", desc: "The exact moment compound interest or the 20/4/10 car rule clicks." },
    { id: "confused", name: "Jargon Dizzy", cat: "thinking", mood: "Confused", desc: "Spinning eyes whenever finance pros hide simple math behind five acronyms." },
    { id: "reading", name: "Contract Reader", cat: "thinking", mood: "Reading", desc: "Spectacles on, reading the actual Federal Reserve and Experian source reports." },
    { id: "writing", name: "Budget Notebook", cat: "thinking", mood: "Planning", desc: "Pencil and clipboard out, mapping cash flow before signing on the dotted line." },
    { id: "facepalm", name: "Classic Facepalm", cat: "emotions", mood: "Exasperated", desc: "When someone stretches a depreciating purchase over seven years to save $40/mo." },

    { id: "rich_monocle", name: "Top-Hat Tycoon", cat: "money", mood: "Wealthy", desc: "Top hat, monocle, and cane — picturing 30 years of patient compounding." },
    { id: "broke_pockets", name: "Empty Pockets", cat: "money", mood: "Broke", desc: "Turned-out pockets and a tiny cartoon moth three days before payday." },
    { id: "piggy_hug", name: "Piggy Bank Hug", cat: "money", mood: "Saving", desc: "Guarding an emergency fund like a prized family heirloom." },
    { id: "coin_juggle", name: "Cash-Flow Juggler", cat: "money", mood: "Balancing", desc: "Juggling rent, savings, and guilt-free fun money with steady rhythm." },
    { id: "shopping_bags", name: "Impulse Spree", cat: "money", mood: "Overspending", desc: "Loaded down with colorful shopping bags after one too many flash sales." },
    { id: "tax_buried", name: "Receipt Avalanche", cat: "money", mood: "Overwhelmed", desc: "Tangled in an endless scroll of bills, subscriptions, and tax paperwork." },

    { id: "running_late", name: "Deadline Sprint", cat: "action", mood: "Rushing", desc: "Sprinting with a ringing alarm clock before a 0% promo period expires." },
    { id: "sleeping", name: "Peaceful Nap", cat: "lifestyle", mood: "Sleeping", desc: "Sleeping soundly because automatic savings and bills are already covered." },
    { id: "coffee_tired", name: "Monday Coffee", cat: "lifestyle", mood: "Tired", desc: "Clutching a steaming mug while checking where last month's paycheck went." },
    { id: "superhero", name: "Budget Hero", cat: "action", mood: "Heroic", desc: "Cape billowing after walking away from a bad deal with your cash intact." },
    { id: "megaphone", name: "Big Announcement", cat: "action", mood: "Announcing", desc: "Shouting the total-cost number lenders hope you never calculate." },
    { id: "zen_meditating", name: "Financial Zen", cat: "lifestyle", mood: "Calm", desc: "Floating peacefully above market noise with a solid 6-month safety cushion." },

    { id: "scuba_diver", name: "Underwater Diver", cat: "action", mood: "Underwater", desc: "Mask and snorkel on — the visual symbol of owing more than your car is worth." },
    { id: "rain_umbrella", name: "Rainy-Day Fund", cat: "lifestyle", mood: "Prepared", desc: "Covered by a sturdy umbrella when unexpected car repairs or layoffs strike." },
    { id: "graduation", name: "Money Graduate", cat: "action", mood: "Graduating", desc: "Cap and diploma earned — mastering the money math school never taught." },
    { id: "flexing_strong", name: "Strong Balance Sheet", cat: "action", mood: "Confident", desc: "Flexing healthy cash-flow muscles with zero high-interest credit card drag." },
    { id: "thumbs_up", name: "Double Thumbs Up", cat: "emotions", mood: "Approving", desc: "Buck's official seal of approval for clean numbers and smart trade-offs." },
    { id: "chef_budget", name: "Budget Chef", cat: "lifestyle", mood: "Cooking", desc: "Chef hat on, cooking up a simple recipe for saving without feeling deprived." }
  ];

  const SHARED_ELENCO_EMOTIONS = [
    { num: "01", id: "alegria", name: "Joy", cat: "positive", mood: "Positive", desc: "Opens both arms and springs upward in bright cartoon celebration." },
    { num: "02", id: "entusiasmo", name: "Enthusiasm", cat: "positive", mood: "Positive", desc: "Pumps both fists twice with rising momentum." },
    { num: "03", id: "diversion", name: "Amusement", cat: "positive", mood: "Positive", desc: "Laughs with a full-body bounce and a glove over the mouth." },
    { num: "04", id: "orgullo", name: "Pride", cat: "positive", mood: "Positive", desc: "Puffs out chest with hands planted firmly on the hips." },
    { num: "05", id: "alivio", name: "Relief", cat: "positive", mood: "Positive", desc: "Exhales slowly with one hand resting over the heart." },
    { num: "06", id: "ternura", name: "Tenderness", cat: "positive", mood: "Positive", desc: "Draws both gloves to the chest and gently sways side to side." },
    { num: "07", id: "gratitud", name: "Gratitude", cat: "positive", mood: "Positive", desc: "Clasps hands together and offers a warm grateful bow." },
    { num: "08", id: "esperanza", name: "Hope", cat: "positive", mood: "Positive", desc: "Joins hands and looks upward toward better financial days." },

    { num: "09", id: "curiosidad", name: "Curiosity", cat: "thinking", mood: "Thinking", desc: "Tilts the head and points out a subtle clue in the fine print." },
    { num: "10", id: "sorpresa", name: "Surprise", cat: "thinking", mood: "Thinking", desc: "Eyes fly wide open with both palms raised in disbelief." },
    { num: "11", id: "asombro", name: "Awe", cat: "thinking", mood: "Thinking", desc: "Follows a bright sparkle across the scene with an outstretched arm." },
    { num: "12", id: "confusion", name: "Confusion", cat: "thinking", mood: "Thinking", desc: "Shrugs one shoulder after another while puzzling through jargon." },
    { num: "13", id: "duda", name: "Doubt", cat: "thinking", mood: "Thinking", desc: "Taps the chin and glances sideways before trusting any number." },
    { num: "14", id: "escepticismo", name: "Skepticism", cat: "thinking", mood: "Thinking", desc: "Narrows the eyes and holds up a firm palm to slow the sales pitch." },
    { num: "15", id: "concentracion", name: "Focus", cat: "thinking", mood: "Thinking", desc: "Locks gaze on the ledger and traces the key line with an index finger." },
    { num: "16", id: "determinacion", name: "Determination", cat: "thinking", mood: "Thinking", desc: "Plants both feet solidly and raises a resolute fist." },
    { num: "17", id: "confianza", name: "Confidence", cat: "thinking", mood: "Thinking", desc: "Winks, nods calmly, and flashes a reassuring thumbs-up." },

    { num: "18", id: "picardia", name: "Mischief", cat: "temptation", mood: "Temptation", desc: "Hides a sly grin behind a glove and leans sideways." },
    { num: "19", id: "codicia", name: "Greed", cat: "temptation", mood: "Temptation", desc: "Rubs both gloves together eagerly at the sight of extra coins." },
    { num: "20", id: "tentacion", name: "Temptation", cat: "temptation", mood: "Temptation", desc: "Reaches out toward an irresistible short-term offer." },
    { num: "21", id: "envidia", name: "Envy", cat: "temptation", mood: "Temptation", desc: "Clenches a fist and shoots a sharp sideways glance." },

    { num: "22", id: "preocupacion", name: "Worry", cat: "stress", mood: "Stress", desc: "Wrings both hands nervously beneath a falling drop of sweat." },
    { num: "23", id: "ansiedad", name: "Anxiety", cat: "stress", mood: "Stress", desc: "Grabs both cheeks and shivers as due dates close in." },
    { num: "24", id: "miedo", name: "Fear", cat: "stress", mood: "Stress", desc: "Steps backward with hands raised defensively." },
    { num: "25", id: "panico", name: "Panic", cat: "stress", mood: "Stress", desc: "Shakes both hands wildly in a full alarm jump." },
    { num: "26", id: "tristeza", name: "Sadness", cat: "stress", mood: "Stress", desc: "Drops both shoulders as a cartoon tear rolls down." },
    { num: "27", id: "decepcion", name: "Disappointment", cat: "stress", mood: "Stress", desc: "Lets one hand fall limp and lets out a heavy sigh." },
    { num: "28", id: "verguenza", name: "Embarrassment", cat: "stress", mood: "Stress", desc: "Blushes bright red, lowers eyes, and touches a cheek." },
    { num: "29", id: "culpa", name: "Guilt", cat: "stress", mood: "Stress", desc: "Looks aside and shrinks slightly after an impulse purchase." },
    { num: "30", id: "frustracion", name: "Frustration", cat: "stress", mood: "Stress", desc: "Presses both fists to the temples and shakes the head." },
    { num: "31", id: "ira", name: "Anger", cat: "stress", mood: "Stress", desc: "Stomps hard on the floor and shakes a clenched fist." },
    { num: "32", id: "agotamiento", name: "Exhaustion", cat: "stress", mood: "Stress", desc: "Yawns widely, nods off slightly, and lets both arms hang." }
  ];

  const CAST_PROFILES = {
    buck: {
      id: "buck",
      name: "Buck",
      kind: "buck",
      defaultId: "cool_milkshake",
      facts: [
        "Role: Vintage hand-inked $1 bill & main storyteller",
        "Weaknesses: 72-month car loans, 29% APR cards, and quiet inflation",
        "Superpower: Translating official Fed & consumer data into plain English"
      ],
      filters: [
        { cat: "all", label: "All (37)" },
        { cat: "emotions", label: "Emotions" },
        { cat: "thinking", label: "Thinking" },
        { cat: "money", label: "Money States" },
        { cat: "lifestyle", label: "Lifestyle" },
        { cat: "action", label: "Action" }
      ],
      emotions: BUCK_POSES.map((p) => ({
        id: p.id,
        name: p.name,
        cat: p.cat,
        mood: p.mood,
        desc: p.desc,
        exclusive: false,
        thumbSrc: "assets/mascot/" + p.id + ".png",
        spotSrc: "assets/mascot/" + p.id + ".png",
        staticSrc: "assets/mascot/" + p.id + ".png",
        audioSrc: ""
      }))
    },
    mr_interest: {
      id: "mr_interest",
      name: "Mr. Interest",
      kind: "elenco",
      defaultId: "hambre_de_intereses",
      facts: [
        "Role: Top-hatted petrol-steel vault banker who feeds on loan interest",
        "Sound signature: Deep vault metals & six heavy chimes",
        "Favorite line: \"Every extra month gives me another bite.\""
      ],
      exclusive: {
        num: "33",
        id: "hambre_de_intereses",
        name: "Interest Hunger",
        cat: "signature",
        mood: "Signature #33",
        desc: "Sniffs a gleaming gold coin, raises it with delight, and devours it whole."
      }
    },
    inflation: {
      id: "inflation",
      name: "Inflation",
      kind: "elenco",
      defaultId: "presion_creciente",
      facts: [
        "Role: Looming red balloon giant who stretches everyday price tags",
        "Sound signature: Swelling rubber tension & deep air glissando",
        "Favorite line: \"Same grocery list. Bigger price tag.\""
      ],
      exclusive: {
        num: "33",
        id: "presion_creciente",
        name: "Rising Pressure",
        cat: "signature",
        mood: "Signature #33",
        desc: "Puffs up even larger across the frame while hoisting a rising price tag."
      }
    },
    penny: {
      id: "penny",
      name: "Penny",
      kind: "elenco",
      defaultId: "satisfaccion_del_ahorro",
      facts: [
        "Role: Pragmatic copper coin & household savings strategist",
        "Sound signature: Five bright rising copper chimes",
        "Favorite line: \"Let's see what's left after the bills.\""
      ],
      exclusive: {
        num: "33",
        id: "satisfaccion_del_ahorro",
        name: "Savings Satisfaction",
        cat: "signature",
        mood: "Signature #33",
        desc: "Catches a saved coin cleanly in her glove and nods with a crisp thumbs-up."
      }
    },
    mr_credit: {
      id: "mr_credit",
      name: "Mr. Credit",
      kind: "elenco",
      defaultId: "encanto_comercial",
      facts: [
        "Role: Smooth gold-card salesman pitching irresistibly small monthly bills",
        "Sound signature: Crisp contract paper rustle & 5-note reed flourish",
        "Favorite line: \"What monthly payment works for you?\""
      ],
      exclusive: {
        num: "33",
        id: "encanto_comercial",
        name: "Sales Charm",
        cat: "signature",
        mood: "Signature #33",
        desc: "Unrolls a long financing contract and tips his feathered hat with a sly wink."
      }
    },
    compound: {
      id: "compound",
      name: "Compound",
      kind: "elenco",
      defaultId: "euforia_del_crecimiento",
      facts: [
        "Role: Energetic sprouting gold coin who multiplies patient contributions",
        "Sound signature: Six cascading bell chimes with warm echo",
        "Favorite line: \"What happens if the earnings earn money too?\""
      ],
      exclusive: {
        num: "33",
        id: "euforia_del_crecimiento",
        name: "Growth Euphoria",
        cat: "signature",
        mood: "Signature #33",
        desc: "Sprouts six shimmering mini-coins in sequence as the leaf bounces happily."
      }
    }
  };

  // Build standardized 33-emotion lists & filter bars for the 5 Elenco characters
  Object.keys(CAST_PROFILES).forEach((actorId) => {
    const prof = CAST_PROFILES[actorId];
    if (prof.kind !== "elenco") return;
    prof.filters = [
      { cat: "all", label: "All (33)" },
      { cat: "signature", label: "Signature (#33)" },
      { cat: "positive", label: "Positive" },
      { cat: "thinking", label: "Thinking" },
      { cat: "temptation", label: "Temptation" },
      { cat: "stress", label: "Stress" }
    ];
    const allRaw = [prof.exclusive].concat(SHARED_ELENCO_EMOTIONS);
    prof.emotions = allRaw.map((e) => {
      const stem = e.num + "_" + e.id;
      const base = "assets/characters/" + actorId + "/" + stem;
      return {
        id: e.id,
        num: e.num,
        name: e.name,
        cat: e.cat,
        mood: e.mood,
        desc: e.desc,
        exclusive: e.num === "33",
        thumbSrc: base + ".svg",
        spotSrc: base + ".webp",
        staticSrc: base + ".svg",
        audioSrc: base + ".mp3"
      };
    });
  });

  // 1) Error-153-Safe Click-to-Play YouTube Facade
  function initVideoFacades() {
    const facades = document.querySelectorAll(".yt-facade[data-video-id]");
    facades.forEach((box) => {
      const btn = box.querySelector(".yt-play-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const vid = box.getAttribute("data-video-id");
        const title = box.getAttribute("data-title") || "The Inked Dollar Episode";
        if (window.location.protocol === "file:") {
          window.open("https://www.youtube.com/watch?v=" + encodeURIComponent(vid), "_blank", "noopener");
          return;
        }
        const iframe = document.createElement("iframe");
        iframe.src =
          "https://www.youtube-nocookie.com/embed/" +
          encodeURIComponent(vid) +
          "?autoplay=1&rel=0&modestbranding=1";
        iframe.title = title;
        iframe.allow =
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        iframe.allowFullscreen = true;
        box.innerHTML = "";
        box.appendChild(iframe);
      });
    });
  }

  // 2) Meet the Cast Interactive Explorer (6 Character Tabs, 202 Emotions, Live Animated WebP + Audio)
  function initCastGallery() {
    const grid = document.getElementById("buck-grid");
    if (!grid) return;

    const tabBtns = Array.from(document.querySelectorAll(".cast-tab[data-actor]"));
    const filtersWrap = document.getElementById("buck-filters");
    const spotImg = document.getElementById("buck-spot-img");
    const liveBadge = document.getElementById("buck-live-badge");
    const spotName = document.getElementById("buck-spot-name");
    const spotMood = document.getElementById("buck-spot-mood");
    const spotDesc = document.getElementById("buck-spot-desc");
    const spotId = document.getElementById("buck-spot-id");
    const bioList = document.getElementById("buck-bio-facts");
    const countEl = document.getElementById("buck-count");
    const randomBtn = document.getElementById("buck-random-btn");
    const soundBtn = document.getElementById("buck-sound-btn");
    const soundLabel = document.getElementById("buck-sound-label");

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let activeActor = "buck";
    let activeCat = "all";
    let selectedId = CAST_PROFILES.buck.defaultId;
    let activeAudio = null;

    function stopAudio() {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
        activeAudio = null;
      }
      if (soundBtn) soundBtn.classList.remove("is-playing");
      if (soundLabel) soundLabel.textContent = "Play Action Sound";
    }

    function getProfile() {
      return CAST_PROFILES[activeActor] || CAST_PROFILES.buck;
    }

    function selectEmotion(emo) {
      const prof = getProfile();
      selectedId = emo.id;
      stopAudio();

      if (spotImg) {
        const useStatic = prefersReducedMotion && prof.kind === "elenco";
        spotImg.src = useStatic ? emo.staticSrc : emo.spotSrc;
        spotImg.alt = prof.name + " — " + emo.name;
      }
      if (liveBadge) {
        liveBadge.hidden = prof.kind !== "elenco" || prefersReducedMotion;
      }
      if (spotName) spotName.textContent = prof.name + ": " + emo.name;
      if (spotMood) spotMood.textContent = emo.mood;
      if (spotId) spotId.textContent = (emo.num ? "#" + emo.num + " · " : "#") + emo.id;
      if (spotDesc) spotDesc.textContent = emo.desc;

      if (soundBtn) {
        if (emo.audioSrc) {
          soundBtn.hidden = false;
          soundBtn.setAttribute("data-audio", emo.audioSrc);
        } else {
          soundBtn.hidden = true;
          soundBtn.removeAttribute("data-audio");
        }
      }

      grid.querySelectorAll(".buck-tile").forEach((el) => {
        el.classList.toggle("is-active", el.getAttribute("data-pose") === emo.id);
      });
    }

    function renderBio() {
      const prof = getProfile();
      if (!bioList) return;
      bioList.innerHTML = prof.facts.map((f) => "<li>" + f + "</li>").join("");
    }

    function renderFilters() {
      const prof = getProfile();
      if (!filtersWrap) return;
      filtersWrap.innerHTML = prof.filters
        .map(
          (f) =>
            '<button type="button" class="buck-filter' +
            (f.cat === activeCat ? " is-active" : "") +
            '" data-cat="' +
            f.cat +
            '">' +
            f.label +
            "</button>"
        )
        .join("");

      filtersWrap.querySelectorAll(".buck-filter[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat") || "all";
          filtersWrap.querySelectorAll(".buck-filter").forEach((b) => b.classList.toggle("is-active", b === btn));
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const prof = getProfile();
      const list = activeCat === "all" ? prof.emotions : prof.emotions.filter((e) => e.cat === activeCat);
      if (countEl) {
        countEl.textContent = list.length + " of " + prof.emotions.length + " emotions";
      }
      grid.innerHTML = list
        .map(
          (e) =>
            '<button type="button" class="buck-tile' +
            (e.exclusive ? " is-signature" : "") +
            (e.id === selectedId ? " is-active" : "") +
            '" data-pose="' +
            e.id +
            '">' +
            '<img src="' +
            e.thumbSrc +
            '" alt="' +
            prof.name +
            " " +
            e.name +
            '" loading="lazy" />' +
            (e.exclusive ? '<span class="buck-tile-sig">#33 Signature</span>' : "") +
            '<span class="buck-tile-name">' +
            e.name +
            "</span>" +
            "</button>"
        )
        .join("");

      grid.querySelectorAll(".buck-tile").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = prof.emotions.find((e) => e.id === btn.getAttribute("data-pose"));
          if (found) selectEmotion(found);
        });
      });
    }

    function switchActor(actorId) {
      if (!CAST_PROFILES[actorId]) return;
      activeActor = actorId;
      activeCat = "all";
      const prof = getProfile();
      selectedId = prof.defaultId;

      tabBtns.forEach((btn) => {
        const isOn = btn.getAttribute("data-actor") === actorId;
        btn.classList.toggle("is-active", isOn);
        btn.setAttribute("aria-selected", isOn ? "true" : "false");
        btn.setAttribute("tabindex", isOn ? "0" : "-1");
      });

      renderBio();
      renderFilters();
      renderGrid();
      const initial = prof.emotions.find((e) => e.id === selectedId) || prof.emotions[0];
      if (initial) selectEmotion(initial);
    }

    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        switchActor(btn.getAttribute("data-actor") || "buck");
      });
      btn.addEventListener("keydown", (ev) => {
        if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
          ev.preventDefault();
          const delta = ev.key === "ArrowRight" ? 1 : -1;
          const next = tabBtns[(idx + delta + tabBtns.length) % tabBtns.length];
          if (next) {
            next.focus();
            switchActor(next.getAttribute("data-actor") || "buck");
          }
        }
      });
    });

    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        const src = soundBtn.getAttribute("data-audio");
        if (!src) return;
        if (activeAudio && !activeAudio.paused) {
          stopAudio();
          return;
        }
        stopAudio();
        activeAudio = new Audio(src);
        soundBtn.classList.add("is-playing");
        if (soundLabel) soundLabel.textContent = "Playing…";
        activeAudio.addEventListener("ended", stopAudio);
        activeAudio.addEventListener("error", stopAudio);
        activeAudio.play().catch(stopAudio);
      });
    }

    if (randomBtn) {
      randomBtn.addEventListener("click", () => {
        const prof = getProfile();
        const pool = prof.emotions.filter((e) => e.id !== selectedId);
        const pick = pool[Math.floor(Math.random() * pool.length)];
        if (pick) {
          if (activeCat !== "all" && pick.cat !== activeCat) {
            activeCat = "all";
            renderFilters();
            renderGrid();
          }
          selectEmotion(pick);
        }
      });
    }

    const urlCast = new URLSearchParams(window.location.search).get("cast");
    switchActor(urlCast && CAST_PROFILES[urlCast] ? urlCast : "buck");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initVideoFacades();
    initCastGallery();
  });
})();
