/* The Inked Dollar — Meet Buck 37-Emotion Interactive Explorer + Error-153-Safe YouTube Facade */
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

  // 1) Error-153-Safe Click-to-Play YouTube Facade
  function initVideoFacades() {
    const facades = document.querySelectorAll(".yt-facade[data-video-id]");
    facades.forEach((box) => {
      const btn = box.querySelector(".yt-play-trigger");
      if (!btn) return;
      btn.addEventListener("click", () => {
        const vid = box.getAttribute("data-video-id");
        const title = box.getAttribute("data-title") || "The Inked Dollar Episode";
        // Local file:// previews lack an HTTP Referer header, which triggers YouTube Error 153.
        // On http/https (GitHub Pages / live web), swap seamlessly to the embedded player.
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

  // 2) Meet Buck 37-Emotion Interactive Explorer
  function initBuckGallery() {
    const grid = document.getElementById("buck-grid");
    if (!grid) return;

    const spotImg = document.getElementById("buck-spot-img");
    const spotName = document.getElementById("buck-spot-name");
    const spotMood = document.getElementById("buck-spot-mood");
    const spotDesc = document.getElementById("buck-spot-desc");
    const spotId = document.getElementById("buck-spot-id");
    const countEl = document.getElementById("buck-count");
    const filterBtns = document.querySelectorAll(".buck-filter[data-cat]");
    const randomBtn = document.getElementById("buck-random-btn");

    let activeCat = "all";
    let selectedId = "cool_milkshake";

    function selectPose(pose) {
      selectedId = pose.id;
      if (spotImg) {
        spotImg.src = "assets/mascot/" + pose.id + ".png";
        spotImg.alt = "Buck mascot — " + pose.name;
      }
      if (spotName) spotName.textContent = pose.name;
      if (spotMood) spotMood.textContent = pose.mood;
      if (spotDesc) spotDesc.textContent = pose.desc;
      if (spotId) spotId.textContent = "#" + pose.id;

      grid.querySelectorAll(".buck-tile").forEach((el) => {
        el.classList.toggle("is-active", el.getAttribute("data-pose") === pose.id);
      });
    }

    function renderGrid() {
      const list = activeCat === "all" ? BUCK_POSES : BUCK_POSES.filter((p) => p.cat === activeCat);
      if (countEl) countEl.textContent = list.length + " of " + BUCK_POSES.length + " emotions";
      grid.innerHTML = list
        .map(
          (p) =>
            '<button type="button" class="buck-tile' +
            (p.id === selectedId ? " is-active" : "") +
            '" data-pose="' +
            p.id +
            '">' +
            '<img src="assets/mascot/' +
            p.id +
            '.png" alt="Buck ' +
            p.name +
            '" loading="lazy" />' +
            '<span class="buck-tile-name">' +
            p.name +
            "</span>" +
            "</button>"
        )
        .join("");

      grid.querySelectorAll(".buck-tile").forEach((btn) => {
        btn.addEventListener("click", () => {
          const found = BUCK_POSES.find((p) => p.id === btn.getAttribute("data-pose"));
          if (found) selectPose(found);
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-cat") || "all";
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        renderGrid();
      });
    });

    if (randomBtn) {
      randomBtn.addEventListener("click", () => {
        const pool = BUCK_POSES.filter((p) => p.id !== selectedId);
        const pick = pool[Math.floor(Math.random() * pool.length)];
        if (pick) {
          if (activeCat !== "all" && pick.cat !== activeCat) {
            activeCat = "all";
            filterBtns.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-cat") === "all"));
            renderGrid();
          }
          selectPose(pick);
        }
      });
    }

    renderGrid();
    const initial = BUCK_POSES.find((p) => p.id === selectedId) || BUCK_POSES[0];
    selectPose(initial);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initVideoFacades();
    initBuckGallery();
  });
})();
