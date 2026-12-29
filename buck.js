/* The Inked Dollar — Meet the Cast Interactive Explorer (Buck + 5 Elenco Members, 198 actions and 37 poses) + Error-153-Safe YouTube Facade */
(function () {
  "use strict";

  const BUCK_POSES = [
    { id: "neutral", name: "Friendly Buck", cat: "emotions", mood: "Welcoming", desc: "Buck's signature grin — ready to turn intimidating money math into plain English." },
    { id: "explaining", name: "Professor Pointer", cat: "thinking", mood: "Teaching", desc: "Red fountain pen in hand, walking through interest rates, budgets, and compounding." },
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

  const shared = [
 {
  "num": "01",
  "id": "alegria",
  "name": "Joy",
  "cat": "positive",
  "mood": "Positive",
  "desc": "A little room in the budget is worth celebrating."
 },
 {
  "num": "02",
  "id": "entusiasmo",
  "name": "Enthusiasm",
  "cat": "positive",
  "mood": "Positive",
  "desc": "Time to put a good plan into motion."
 },
 {
  "num": "03",
  "id": "diversion",
  "name": "Amusement",
  "cat": "positive",
  "mood": "Positive",
  "desc": "That promotional price looked different in the fine print."
 },
 {
  "num": "04",
  "id": "orgullo",
  "name": "Pride",
  "cat": "positive",
  "mood": "Positive",
  "desc": "One small goal reached. What comes next?"
 },
 {
  "num": "05",
  "id": "alivio",
  "name": "Relief",
  "cat": "positive",
  "mood": "Positive",
  "desc": "The last payment finally cleared."
 },
 {
  "num": "06",
  "id": "ternura",
  "name": "Tenderness",
  "cat": "positive",
  "mood": "Positive",
  "desc": "A bit of care for tomorrow’s plans."
 },
 {
  "num": "07",
  "id": "gratitud",
  "name": "Gratitude",
  "cat": "positive",
  "mood": "Positive",
  "desc": "A small thank you goes a long way."
 },
 {
  "num": "08",
  "id": "esperanza",
  "name": "Hope",
  "cat": "positive",
  "mood": "Positive",
  "desc": "A new goal begins with a first step."
 },
 {
  "num": "09",
  "id": "curiosidad",
  "name": "Curiosity",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "What is hiding in the details?"
 },
 {
  "num": "10",
  "id": "sorpresa",
  "name": "Surprise",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "That fee came out of nowhere."
 },
 {
  "num": "11",
  "id": "asombro",
  "name": "Awe",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "The numbers finally make sense."
 },
 {
  "num": "12",
  "id": "confusion",
  "name": "Confusion",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "Too many terms at once? Start with one."
 },
 {
  "num": "13",
  "id": "duda",
  "name": "Doubt",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "Which option really costs less?"
 },
 {
  "num": "14",
  "id": "escepticismo",
  "name": "Skepticism",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "A low monthly price deserves a closer look."
 },
 {
  "num": "15",
  "id": "concentracion",
  "name": "Focus",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "Time to check each line."
 },
 {
  "num": "16",
  "id": "determinacion",
  "name": "Determination",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "One step closer to the goal."
 },
 {
  "num": "17",
  "id": "confianza",
  "name": "Confidence",
  "cat": "thinking",
  "mood": "Thinking",
  "desc": "The numbers check out."
 },
 {
  "num": "18",
  "id": "picardia",
  "name": "Mischief",
  "cat": "temptation",
  "mood": "Temptation",
  "desc": "Someone knows a little secret."
 },
 {
  "num": "19",
  "id": "codicia",
  "name": "Greed",
  "cat": "temptation",
  "mood": "Temptation",
  "desc": "It is getting hard to let go of that money."
 },
 {
  "num": "20",
  "id": "tentacion",
  "name": "Temptation",
  "cat": "temptation",
  "mood": "Temptation",
  "desc": "That purchase looks irresistible."
 },
 {
  "num": "21",
  "id": "envidia",
  "name": "Envy",
  "cat": "temptation",
  "mood": "Temptation",
  "desc": "Someone else’s pile always looks bigger."
 },
 {
  "num": "22",
  "id": "preocupacion",
  "name": "Worry",
  "cat": "stress",
  "mood": "Stress",
  "desc": "The bills have started to pile up."
 },
 {
  "num": "23",
  "id": "ansiedad",
  "name": "Anxiety",
  "cat": "stress",
  "mood": "Stress",
  "desc": "A deadline is getting close."
 },
 {
  "num": "24",
  "id": "miedo",
  "name": "Fear",
  "cat": "stress",
  "mood": "Stress",
  "desc": "An unexpected expense calls for cover."
 },
 {
  "num": "25",
  "id": "panico",
  "name": "Panic",
  "cat": "stress",
  "mood": "Stress",
  "desc": "There is almost no time left."
 },
 {
  "num": "26",
  "id": "tristeza",
  "name": "Sadness",
  "cat": "stress",
  "mood": "Stress",
  "desc": "That loss hurts."
 },
 {
  "num": "27",
  "id": "decepcion",
  "name": "Disappointment",
  "cat": "stress",
  "mood": "Stress",
  "desc": "There is less left than expected."
 },
 {
  "num": "28",
  "id": "verguenza",
  "name": "Embarrassment",
  "cat": "stress",
  "mood": "Stress",
  "desc": "An awkward mistake comes to light."
 },
 {
  "num": "29",
  "id": "culpa",
  "name": "Guilt",
  "cat": "stress",
  "mood": "Stress",
  "desc": "A decision did some damage."
 },
 {
  "num": "30",
  "id": "frustracion",
  "name": "Frustration",
  "cat": "stress",
  "mood": "Stress",
  "desc": "That plan came apart."
 },
 {
  "num": "31",
  "id": "ira",
  "name": "Anger",
  "cat": "stress",
  "mood": "Stress",
  "desc": "Another surprise fee? Enough!"
 },
 {
  "num": "32",
  "id": "agotamiento",
  "name": "Exhaustion",
  "cat": "stress",
  "mood": "Stress",
  "desc": "Time to put the numbers away and rest."
 }
];
const CAST_PROFILES = Object.create(null);
for(const profile of [
 {
  "id": "buck",
  "name": "Buck",
  "facts": [
   "Host of The Inked Dollar",
   "Look for his folded corner and red fountain pen.",
   "“Let’s follow the money!”"
  ],
  "signature": "The ink check",
  "signatureDesc": "Buck draws a check mark in ink and seals the answer with a wink.",
  "signatureId": "cuentas_claras",
  "ms": [
   2083,
   2333,
   2417,
   2583,
   2667,
   2750,
   2250,
   3000,
   2500,
   1917,
   2667,
   2417,
   2500,
   2083,
   3000,
   2000,
   2417,
   2167,
   2583,
   2333,
   2583,
   2750,
   2417,
   2500,
   2083,
   2917,
   2583,
   2250,
   2917,
   2417,
   2083,
   3417,
   2667
  ]
 },
 {
  "id": "mr_interest",
  "name": "Mr. Interest",
  "facts": [
   "A banker who eats interest payments.",
   "“Every extra month gives me another bite.”"
  ],
  "signature": "Interest hunger",
  "signatureDesc": "The banker flips a coin into his mouth and savors the interest.",
  "signatureId": "hambre_de_intereses",
  "ms": [
   2083,
   2333,
   2417,
   2583,
   2667,
   2750,
   2250,
   3000,
   2500,
   1917,
   2667,
   2417,
   2500,
   2083,
   3000,
   2000,
   2417,
   2167,
   2583,
   2333,
   2583,
   2750,
   2417,
   2500,
   2083,
   2917,
   2583,
   2250,
   2917,
   2417,
   2083,
   3417,
   2500
  ]
 },
 {
  "id": "inflation",
  "name": "Inflation",
  "facts": [
   "His cheeks grow with the price tag.",
   "“Same grocery list. Bigger price tag.”"
  ],
  "signature": "Rising pressure",
  "signatureDesc": "Inflation puffs up his cheeks and raises the price tag.",
  "signatureId": "presion_creciente",
  "ms": [
   2250,
   2500,
   2583,
   2750,
   2833,
   2917,
   2417,
   3167,
   2667,
   2083,
   2833,
   2583,
   2667,
   2250,
   3167,
   2167,
   2583,
   2333,
   2750,
   2500,
   2750,
   2917,
   2583,
   2667,
   2250,
   3083,
   2750,
   2417,
   3083,
   2583,
   2250,
   3583,
   2667
  ]
 },
 {
  "id": "penny",
  "name": "Penny",
  "facts": [
   "She keeps an eye on everyday savings.",
   "“Let’s see what’s left after the bills.”"
  ],
  "signature": "Savings satisfaction",
  "signatureDesc": "Penny drops a coin into her piggy bank.",
  "signatureId": "satisfaccion_del_ahorro",
  "ms": [
   2000,
   2250,
   2333,
   2500,
   2583,
   2667,
   2167,
   2917,
   2417,
   1833,
   2583,
   2333,
   2417,
   2000,
   2917,
   1917,
   2333,
   2083,
   2500,
   2250,
   2500,
   2667,
   2333,
   2417,
   2000,
   2833,
   2500,
   2167,
   2833,
   2333,
   2000,
   3333,
   2500
  ]
 },
 {
  "id": "mr_credit",
  "name": "Mr. Credit",
  "facts": [
   "He can sell a loan with a smile.",
   "“What monthly payment works for you?”"
  ],
  "signature": "Sales charm",
  "signatureDesc": "Mr. Credit opens the contract and offers a pen.",
  "signatureId": "encanto_comercial",
  "ms": [
   2167,
   2417,
   2500,
   2667,
   2750,
   2833,
   2333,
   3083,
   2583,
   2000,
   2750,
   2500,
   2583,
   2167,
   3083,
   2083,
   2500,
   2250,
   2667,
   2417,
   2667,
   2833,
   2500,
   2583,
   2167,
   3000,
   2667,
   2333,
   3000,
   2500,
   2167,
   3500,
   2667
  ]
 },
 {
  "id": "compound",
  "name": "Compound",
  "facts": [
   "A little coin who puts his earnings to work.",
   "“What happens if the earnings earn money too?”"
  ],
  "signature": "Growth euphoria",
  "signatureDesc": "A single coin becomes a shower of gold.",
  "signatureId": "euforia_del_crecimiento",
  "ms": [
   1917,
   2167,
   2250,
   2417,
   2500,
   2583,
   2083,
   2833,
   2333,
   1750,
   2500,
   2250,
   2333,
   1917,
   2833,
   1833,
   2250,
   2000,
   2417,
   2167,
   2417,
   2583,
   2250,
   2333,
   1917,
   2750,
   2417,
   2083,
   2750,
   2250,
   1917,
   3250,
   2333
  ]
 }
]){
 const {id,name,signature,signatureDesc,signatureId,facts,ms}=profile;
 const poses=id==='buck'?BUCK_POSES.map(p=>({...p,cat:'classic',group:p.cat,thumbSrc:'assets/mascot/'+p.id+'.png',staticSrc:'assets/mascot/'+p.id+'.png',spotSrc:'assets/mascot/'+p.id+'.png',audioSrc:''})):[];
 const emotions=[...shared,{id:signatureId,num:'33',cat:'signature',mood:'Signature',name:signature,desc:signatureDesc}].map((e,j)=>{
 const stem='assets/characters/'+id+'/'+e.num+'_'+e.id;
 return {...e,exclusive:j===32,thumbSrc:stem+'.png',staticSrc:stem+'.png',spotSrc:stem+'.webp',audioSrc:stem+'.wav',duration:ms[j]}
 });
 const filters=[{cat:'all',label:'All ('+(emotions.length+poses.length)+')'},{cat:'signature',label:'Signature'},{cat:'positive',label:'Positive'},{cat:'thinking',label:'Thinking'},{cat:'temptation',label:'Temptation'},{cat:'stress',label:'Stress'}]
 if(poses.length)filters.push({cat:'classic',label:'Classic poses (37)'},...['emotions','thinking','money','lifestyle','action'].map(key=>({cat:'art-'+key,label:'Classic · '+key})))
 CAST_PROFILES[id]={name,id,defaultId:signatureId,facts,filters,emotions:[emotions.pop(),...emotions,...poses]};
}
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

  // 2) Meet the Cast Interactive Explorer (6 Character Tabs, 198 animated actions, Live Animated WebP + Audio)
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
    let activeAudio = null, playId = 0, timer;
    function showAction(emo){
      clearTimeout(timer);
      if(!spotImg)return;
      spotImg.onload=null; if(prefersReducedMotion || !emo.audioSrc){spotImg.src=emo.staticSrc;return}
      const run=++playId;
      spotImg.onload=()=>{spotImg.onload=null;
        if(run===playId)timer=setTimeout(()=>{spotImg.src=emo.staticSrc},emo.duration)};
      spotImg.src=emo.spotSrc+'?play='+run;
    }

    function stopAudio() {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio.currentTime = 0;
        activeAudio = null;
      }
      if (soundBtn) soundBtn.classList.remove("is-playing");
      if (soundLabel) soundLabel.textContent = prefersReducedMotion ? "Play sound" : "Play with sound";
    }

    function getProfile() {
      return CAST_PROFILES[activeActor] || CAST_PROFILES.buck;
    }

    function selectEmotion(emo) {
      const prof = getProfile();
      selectedId = emo.id;
      stopAudio();

      if (spotImg) {
        showAction(emo);
        spotImg.alt = prof.name + " — " + emo.name;
      }
      if (liveBadge) {
        liveBadge.hidden = !emo.audioSrc || prefersReducedMotion;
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
      const list = activeCat === "all" ? prof.emotions : prof.emotions.filter((e) => e.cat === activeCat || (e.group && "art-"+e.group === activeCat));
      if (countEl) {
        countEl.textContent = list.length + " of " + prof.emotions.length + " scenes";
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
          if (found) {
            selectEmotion(found);
            if (window.matchMedia('(max-width: 920px)').matches) spotImg.closest('aside').scrollIntoView({block:'start',behavior:'instant'});
          }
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
        const selected=getProfile().emotions.find(a=>a.id===selectedId);
        activeAudio = new Audio(src);
        const track=activeAudio;
        track.addEventListener('playing',()=>{if(track===activeAudio)showAction(selected)},{once:true});
        soundBtn.classList.add("is-playing");
        if (soundLabel) soundLabel.textContent = "Playing…";
        activeAudio.addEventListener("ended", ()=>{if(track===activeAudio)stopAudio()});
        activeAudio.addEventListener("error", ()=>{if(track===activeAudio)stopAudio()});
        activeAudio.play().catch(()=>{if(track===activeAudio)stopAudio()});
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

