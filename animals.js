/* The Inked Dollar — Interactive "What's Your Money Animal?" Financial Health Calculator
   100% client-side, respectful, encouraging across all 6 1930s Cuphead-illustrated animal tiers. */

(function () {
  const ANIMALS = [
    {
      id: 'hatchling',
      min: 0,
      max: 29,
      name: 'The Curious Hatchling',
      subtitle: 'Taking Your First Bold Step',
      color: '#B45309',
      bg: '#FEF5D4',
      img: 'assets/animals/hatchling.webp',
      story:
        'Every strong financial journey starts right here: opening the shell, looking honestly at your numbers, and deciding to take charge. You are already ahead of millions of people who never check the math.',
    },
    {
      id: 'squirrel',
      min: 30,
      max: 49,
      name: 'The Busy Squirrel',
      subtitle: 'Gathering Steady Acorns',
      color: '#AD3020',
      bg: '#FDE8E5',
      img: 'assets/animals/squirrel.webp',
      story:
        'You have real momentum and clear habits forming. Right now your paycheck is working hard to cover monthly bills—building a starter emergency stash and trimming one recurring payment will unlock huge breathing room.',
    },
    {
      id: 'fox',
      min: 50,
      max: 64,
      name: 'The Clever Fox',
      subtitle: 'Dodging Everyday Money Traps',
      color: '#085846',
      bg: '#E0F3F6',
      img: 'assets/animals/fox.webp',
      story:
        'You have solid instincts and real awareness of how money works. Focusing next on capping monthly debt payments and automating savings right after payday will push you rapidly into the strong-buffer zone.',
    },
    {
      id: 'beaver',
      min: 65,
      max: 79,
      name: 'The Resilient Beaver',
      subtitle: 'Building a Solid Financial Dam',
      color: '#075540',
      bg: '#E1F7EA',
      img: 'assets/animals/beaver.webp',
      story:
        'Great discipline! You have built dependable structure around your monthly cash flow. Strengthening your emergency fund to 6 months and nudging your long-term investing rate higher will let compounding do the heavy lifting.',
    },
    {
      id: 'owl',
      min: 80,
      max: 91,
      name: 'The Wise Owl',
      subtitle: 'Compounding With Clear Vision',
      color: '#085846',
      bg: '#E0F3F6',
      img: 'assets/animals/owl.webp',
      story:
        'You see past shiny payment traps and keep your money working quietly in the background. Low debt, healthy savings, and real reserves put you in a rare position of calm control.',
    },
    {
      id: 'eagle',
      min: 92,
      max: 100,
      name: 'The Golden Eagle',
      subtitle: 'Soaring Toward True Freedom',
      color: '#075540',
      bg: '#FEF5D4',
      img: 'assets/animals/eagle.webp',
      story:
        'Outstanding financial footing! Your savings rate, emergency cushion, and low debt give you genuine freedom to choose how you spend your time and money without stress.',
    },
  ];

  const ANIMAL_BY_ID = Object.fromEntries(ANIMALS.map((a) => [a.id, a]));

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function evaluate(state) {
    const income = Math.max(100, Number(state.income) || 0);
    const essentials = Math.max(0, Number(state.essentials) || 0);
    const debt = Math.max(0, Number(state.debt) || 0);
    const savings = Math.max(0, Number(state.savings) || 0);
    const efMonths = clamp(Number(state.efMonths) || 0, 0, 12);
    const ccHabit = state.ccHabit || 'paid';

    const savingsRate = clamp((savings / income) * 100, 0, 100);
    const debtRatio = clamp((debt / income) * 100, 0, 100);
    const marginRate = clamp(((income - essentials - debt) / income) * 100, -50, 100);

    // 4 transparent, balanced pillars totaling 100 points:
    const ptsSavings = Math.round(clamp(savingsRate / 22, 0, 1) * 30);
    const ptsEmergency = Math.round(clamp(efMonths / 6, 0, 1) * 25);
    const ptsDebt = Math.round(clamp(1 - Math.max(0, debtRatio - 5) / 30, 0, 1) * 25);
    const ptsMargin = Math.round(clamp(marginRate / 35, 0, 1) * 12);
    const ptsCard = ccHabit === 'paid' ? 8 : ccHabit === 'small' ? 4 : 0;

    const score = clamp(ptsSavings + ptsEmergency + ptsDebt + ptsMargin + ptsCard, 5, 100);
    const animal = ANIMALS.find((a) => score >= a.min && score <= a.max) || ANIMALS[0];

    // Generate 3 kind, specific, actionable next steps
    const tips = [];
    if (efMonths < 3) {
      tips.push(
        `Build a starter emergency cushion toward 3 months of essentials (${Math.max(1, Math.round(essentials * 3)).toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })}) in a high-yield account so surprises never force high-interest debt.`
      );
    } else if (efMonths < 6) {
      tips.push(
        `Your ${efMonths}-month safety cushion is off to a great start—gradually nudging it to 6 months gives you rock-solid peace of mind.`
      );
    } else {
      tips.push(
        `Strong ${efMonths}-month emergency reserve! Avoid letting excess cash sit idle once your 6-month cushion is full.`
      );
    }

    if (debtRatio > 15) {
      tips.push(
        `Non-housing debt takes ${debtRatio.toFixed(0)}% of your take-home pay. Following the 20/4/10 car rule or paying down your highest-APR balance first frees up cash fast.`
      );
    } else if (ccHabit !== 'paid') {
      tips.push(
        `Focus extra monthly cash on wiping out high-APR credit card balances—paying off a 20%+ card gives you a guaranteed return no market can match.`
      );
    } else {
      tips.push(
        `Keeping non-housing debt low (${debtRatio.toFixed(0)}% of pay) is a superpower—stay allergic to 72-month loans and sneaky monthly subscriptions.`
      );
    }

    if (savingsRate < 15) {
      const addAmt = Math.max(50, Math.round((income * 0.15 - savings) / 10) * 10);
      tips.push(
        `You currently save ${savingsRate.toFixed(0)}% of take-home pay. Automating even $${Math.min(addAmt, 200).toLocaleString()} more per month right after payday starts compounding effortlessly.`
      );
    } else {
      tips.push(
        `Saving ${savingsRate.toFixed(0)}% of take-home pay puts you well ahead of the U.S. average—keep investments simple, low-fee, and automated.`
      );
    }

    return { score, animal, savingsRate, debtRatio, efMonths, marginRate, tips };
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  function initMoneyAnimalApp() {
    const form = document.getElementById('animal-calc-form');
    if (!form) return;

    const els = {
      income: document.getElementById('in-income'),
      essentials: document.getElementById('in-essentials'),
      debt: document.getElementById('in-debt'),
      savings: document.getElementById('in-savings'),
      efMonths: document.getElementById('in-ef'),
      efLabel: document.getElementById('ef-val'),
      ccHabit: document.getElementById('in-cc'),
      medallion: document.getElementById('res-medallion'),
      name: document.getElementById('res-name'),
      sub: document.getElementById('res-sub'),
      score: document.getElementById('res-score'),
      story: document.getElementById('res-story'),
      gSaveVal: document.getElementById('g-save-val'),
      gSaveBar: document.getElementById('g-save-bar'),
      gDebtVal: document.getElementById('g-debt-val'),
      gDebtBar: document.getElementById('g-debt-bar'),
      gEfVal: document.getElementById('g-ef-val'),
      gEfBar: document.getElementById('g-ef-bar'),
      gMarginVal: document.getElementById('g-margin-val'),
      gMarginBar: document.getElementById('g-margin-bar'),
      tips: document.getElementById('res-tips'),
      downloadBtn: document.getElementById('btn-download-card'),
      copyBtn: document.getElementById('btn-copy-result'),
    };

    // Enrich the 6 tier chips with matching 1930s Cuphead mini-portraits
    document.querySelectorAll('.tier-chip').forEach((chip) => {
      const a = ANIMAL_BY_ID[chip.dataset.animal];
      if (!a || chip.querySelector('.tier-chip-art')) return;
      const img = document.createElement('img');
      img.className = 'tier-chip-art';
      img.src = a.img;
      img.alt = '';
      img.width = 48;
      img.height = 48;
      img.loading = 'lazy';
      img.decoding = 'async';
      chip.prepend(img);
    });

    let lastResult = null;

    function barColor(pct, goodHigh) {
      if (goodHigh) return pct >= 66 ? '#075540' : pct >= 35 ? '#FFCA4C' : '#AD3020';
      return pct <= 35 ? '#075540' : pct <= 65 ? '#FFCA4C' : '#AD3020';
    }

    function update() {
      els.efLabel.textContent = `${els.efMonths.value} mo`;
      const res = evaluate({
        income: els.income.value,
        essentials: els.essentials.value,
        debt: els.debt.value,
        savings: els.savings.value,
        efMonths: els.efMonths.value,
        ccHabit: els.ccHabit.value,
      });
      lastResult = res;

      els.medallion.innerHTML = `<img src="${res.animal.img}" alt="${res.animal.name} illustration" width="152" height="152" decoding="async" />`;
      els.medallion.style.backgroundColor = res.animal.bg;
      els.name.textContent = res.animal.name;
      els.sub.textContent = res.animal.subtitle;
      els.score.textContent = `${res.score} / 100`;
      els.story.textContent = res.animal.story;

      const savePct = clamp((res.savingsRate / 25) * 100, 4, 100);
      els.gSaveVal.textContent = `${res.savingsRate.toFixed(0)}%`;
      els.gSaveBar.style.width = `${savePct}%`;
      els.gSaveBar.style.backgroundColor = barColor(savePct, true);

      const debtPct = clamp((res.debtRatio / 35) * 100, 4, 100);
      els.gDebtVal.textContent = `${res.debtRatio.toFixed(0)}%`;
      els.gDebtBar.style.width = `${debtPct}%`;
      els.gDebtBar.style.backgroundColor = barColor(debtPct, false);

      const efPct = clamp((res.efMonths / 6) * 100, 4, 100);
      els.gEfVal.textContent = `${res.efMonths} mos`;
      els.gEfBar.style.width = `${efPct}%`;
      els.gEfBar.style.backgroundColor = barColor(efPct, true);

      const marginPct = clamp((res.marginRate / 40) * 100, 4, 100);
      els.gMarginVal.textContent = `${Math.round(res.marginRate)}%`;
      els.gMarginBar.style.width = `${marginPct}%`;
      els.gMarginBar.style.backgroundColor = barColor(marginPct, true);

      els.tips.innerHTML = res.tips
        .map((t, i) => `<li><span class="tip-dot">${i + 1}</span><span>${t}</span></li>`)
        .join('');

      document.querySelectorAll('.tier-chip').forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.animal === res.animal.id);
      });
    }

    ['input', 'change'].forEach((ev) => form.addEventListener(ev, update));

    // Presets tied to Episode 1 (Alex vs. Jordan)
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'alex') {
          els.income.value = 4800;
          els.essentials.value = 2850;
          els.debt.value = 1050;
          els.savings.value = 200;
          els.efMonths.value = 1;
          els.ccHabit.value = 'working';
        } else if (p === 'jordan') {
          els.income.value = 4800;
          els.essentials.value = 2500;
          els.debt.value = 464;
          els.savings.value = 950;
          els.efMonths.value = 6;
          els.ccHabit.value = 'paid';
        } else {
          els.income.value = 4500;
          els.essentials.value = 2500;
          els.debt.value = 450;
          els.savings.value = 650;
          els.efMonths.value = 3;
          els.ccHabit.value = 'paid';
        }
        update();
      });
    });

    if (els.copyBtn) {
      els.copyBtn.addEventListener('click', async () => {
        if (!lastResult) return;
        const txt = `My Money Animal is ${lastResult.animal.name} (${lastResult.score}/100) — "${lastResult.animal.subtitle}"! Find yours free on The Inked Dollar.`;
        try {
          await navigator.clipboard.writeText(txt);
          const orig = els.copyBtn.textContent;
          els.copyBtn.textContent = 'Copied to Clipboard!';
          setTimeout(() => (els.copyBtn.textContent = orig), 2200);
        } catch {
          window.prompt('Copy your result:', txt);
        }
      });
    }

    if (els.downloadBtn) {
      els.downloadBtn.addEventListener('click', async () => {
        if (!lastResult) return;
        const animalImg = await loadImage(lastResult.animal.img);
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1080;
        const ctx = canvas.getContext('2d');

        // v2 Editorial parchment backdrop + bottle-green header band
        ctx.fillStyle = '#FAF0D9';
        ctx.fillRect(0, 0, 1080, 1080);
        ctx.fillStyle = '#083E35';
        ctx.fillRect(36, 36, 1008, 128);

        // Inkwell double border
        ctx.strokeStyle = '#211B16';
        ctx.lineWidth = 12;
        ctx.strokeRect(36, 36, 1008, 1008);
        ctx.strokeStyle = '#FFCA4C';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(42, 164);
        ctx.lineTo(1038, 164);
        ctx.stroke();

        // Header title & score pill
        ctx.fillStyle = '#FFF9E9';
        ctx.font = '900 38px Fraunces, Georgia, serif';
        ctx.textAlign = 'left';
        ctx.fillText('THE INKED DOLLAR', 76, 114);

        ctx.fillStyle = '#FFCA4C';
        ctx.strokeStyle = '#211B16';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(740, 66, 260, 68, 14);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#211B16';
        ctx.font = '900 36px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${lastResult.score} / 100`, 870, 112);

        // Centered 1930s Cuphead Animal Medallion
        ctx.fillStyle = lastResult.animal.bg;
        ctx.strokeStyle = '#211B16';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(540, 344, 142, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        if (animalImg) {
          const pad = 250;
          ctx.drawImage(animalImg, 540 - pad / 2, 344 - pad / 2, pad, pad);
        }

        // Animal Name & Subtitle
        ctx.font = '900 60px Fraunces, Georgia, serif';
        ctx.fillStyle = '#083E35';
        ctx.textAlign = 'center';
        ctx.fillText(lastResult.animal.name, 540, 560);

        ctx.font = '800 32px Lato, sans-serif';
        ctx.fillStyle = '#AD3020';
        ctx.fillText(lastResult.animal.subtitle, 540, 614);

        // Metrics strip
        const metrics = [
          ['SAVINGS', `${lastResult.savingsRate.toFixed(0)}%`],
          ['DEBT LOAD', `${lastResult.debtRatio.toFixed(0)}%`],
          ['RESERVE', `${lastResult.efMonths} mos`],
        ];
        metrics.forEach(([lbl, val], idx) => {
          const x = 105 + idx * 300;
          ctx.fillStyle = '#FFF9E9';
          ctx.strokeStyle = '#211B16';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.roundRect(x, 675, 270, 152, 18);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#525866';
          ctx.font = '800 22px Lato, sans-serif';
          ctx.fillText(lbl, x + 135, 728);
          ctx.fillStyle = '#211B16';
          ctx.font = '900 46px Consolas, monospace';
          ctx.fillText(val, x + 135, 795);
        });

        // Footer callout
        ctx.fillStyle = '#4A4238';
        ctx.font = '700 26px Lato, sans-serif';
        ctx.fillText('Educational financial checkup — zero data stored.', 540, 912);
        ctx.fillStyle = '#083E35';
        ctx.font = '800 30px Consolas, monospace';
        ctx.fillText('theinkeddollarhq.github.io  ·  @TheInkedDollarHQ', 540, 968);

        const link = document.createElement('a');
        link.download = `my-money-animal-${lastResult.animal.id}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }

    update();
  }

  function initCarLoanCalc() {
    const elPrice = document.getElementById('car-price');
    if (!elPrice) return;
    const elDown = document.getElementById('car-down');
    const elApr = document.getElementById('car-apr');
    const out48 = document.getElementById('out-48');
    const out72 = document.getElementById('out-72');
    const outExtra = document.getElementById('out-extra');
    const outTotal72 = document.getElementById('out-total-72');

    function amort(P, apr, n) {
      const r = apr / 100 / 12;
      if (r <= 0) return { pmt: P / n, interest: 0, total: P };
      const pmt = (P * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
      const total = pmt * n;
      return { pmt, interest: total - P, total };
    }

    function recalc() {
      const price = Math.max(5000, Number(elPrice.value) || 40000);
      const down = clamp(Number(elDown.value) || 0, 0, price - 1000);
      const apr = clamp(elApr.value === '' ? 7.5 : Number(elApr.value), 0, 29);
      const fees = Math.round(price * 0.09);
      const financed = Math.max(1000, price + fees - down);
      const r48 = amort(financed, apr, 48);
      const r72 = amort(financed, apr, 72);
      const fmt = (n) => '$' + Math.round(n).toLocaleString('en-US');

      out48.textContent = `${fmt(r48.pmt)}/mo (${fmt(r48.interest)} interest)`;
      out72.textContent = `${fmt(r72.pmt)}/mo (${fmt(r72.interest)} interest)`;
      outExtra.textContent = `+${fmt(Math.max(0, r72.interest - r48.interest))}`;
      outTotal72.textContent = fmt(r72.total + down);
    }

    [elPrice, elDown, elApr].forEach((el) => el.addEventListener('input', recalc));
    recalc();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMoneyAnimalApp();
    initCarLoanCalc();
  });
})();
