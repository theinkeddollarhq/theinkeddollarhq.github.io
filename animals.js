/* The Inked Dollar — Interactive "What's Your Money Animal?" Financial Health Calculator
   100% client-side, respectful, encouraging across all 6 Cuphead-inspired animal tiers. */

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
      story:
        'Every strong financial journey starts right here: opening the shell, looking honestly at your numbers, and deciding to take charge. You are already ahead of millions of people who never check the math.',
      svg: `
        <svg viewBox="0 0 140 140" role="img" aria-label="Curious Hatchling illustration">
          <circle cx="70" cy="70" r="62" fill="#FEF5D4"/>
          <ellipse cx="70" cy="60" rx="34" ry="30" fill="#F4C430" stroke="#1C1917" stroke-width="5"/>
          <path d="M 60 32 Q 70 18 76 32 Q 84 22 82 35" fill="#F4C430" stroke="#1C1917" stroke-width="4" stroke-linejoin="round"/>
          <ellipse cx="58" cy="58" rx="7" ry="10" fill="#FFF9EC" stroke="#1C1917" stroke-width="3.5"/>
          <ellipse cx="82" cy="58" rx="7" ry="10" fill="#FFF9EC" stroke="#1C1917" stroke-width="3.5"/>
          <circle cx="60" cy="59" r="3.5" fill="#1C1917"/>
          <circle cx="84" cy="59" r="3.5" fill="#1C1917"/>
          <polygon points="64,67 76,67 70,76" fill="#E07A22" stroke="#1C1917" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M 32 82 L 45 92 L 58 80 L 70 93 L 84 80 L 96 92 L 108 82 Q 108 118 70 118 Q 32 118 32 82 Z" fill="#FFF9EC" stroke="#1C1917" stroke-width="5" stroke-linejoin="round"/>
        </svg>`,
    },
    {
      id: 'squirrel',
      min: 30,
      max: 49,
      name: 'The Busy Squirrel',
      subtitle: 'Gathering Steady Acorns',
      color: '#C82829',
      bg: '#FDE8E5',
      story:
        'You have real momentum and clear habits forming. Right now your paycheck is working hard to cover monthly bills—building a starter emergency stash and trimming one recurring payment will unlock huge breathing room.',
      svg: `
        <svg viewBox="0 0 140 140" role="img" aria-label="Busy Squirrel illustration">
          <circle cx="70" cy="70" r="62" fill="#FDE8E5"/>
          <path d="M 96 96 Q 126 76 112 46 Q 100 30 88 46" fill="#D97736" stroke="#1C1917" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="64" cy="86" rx="28" ry="26" fill="#D97736" stroke="#1C1917" stroke-width="5"/>
          <circle cx="64" cy="54" r="24" fill="#D97736" stroke="#1C1917" stroke-width="5"/>
          <ellipse cx="48" cy="34" rx="7" ry="12" fill="#D97736" stroke="#1C1917" stroke-width="4"/>
          <ellipse cx="80" cy="34" rx="7" ry="12" fill="#D97736" stroke="#1C1917" stroke-width="4"/>
          <ellipse cx="56" cy="52" rx="6" ry="8.5" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <ellipse cx="72" cy="52" rx="6" ry="8.5" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <circle cx="57" cy="53" r="3" fill="#1C1917"/>
          <circle cx="73" cy="53" r="3" fill="#1C1917"/>
          <path d="M 56 64 Q 64 70 72 64" fill="none" stroke="#1C1917" stroke-width="3.5" stroke-linecap="round"/>
          <circle cx="64" cy="92" r="14" fill="#F4C430" stroke="#1C1917" stroke-width="4"/>
          <text x="64" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800" fill="#1C1917">$</text>
        </svg>`,
    },
    {
      id: 'fox',
      min: 50,
      max: 64,
      name: 'The Clever Fox',
      subtitle: 'Dodging Everyday Money Traps',
      color: '#1E6B7B',
      bg: '#E0F3F6',
      story:
        'You have solid instincts and real awareness of how money works. Focusing next on capping monthly debt payments and automating savings right after payday will push you rapidly into the strong-buffer zone.',
      svg: `
        <svg viewBox="0 0 140 140" role="img" aria-label="Clever Fox illustration">
          <circle cx="70" cy="70" r="62" fill="#E0F3F6"/>
          <polygon points="38,56 44,24 64,46" fill="#E05A36" stroke="#1C1917" stroke-width="5" stroke-linejoin="round"/>
          <polygon points="102,56 96,24 76,46" fill="#E05A36" stroke="#1C1917" stroke-width="5" stroke-linejoin="round"/>
          <path d="M 34 68 Q 36 42 70 42 Q 104 42 106 68 Q 104 102 70 112 Q 36 102 34 68 Z" fill="#E05A36" stroke="#1C1917" stroke-width="5"/>
          <path d="M 38 76 Q 54 78 70 112 Q 86 78 102 76 Q 98 102 70 112 Q 42 102 38 76 Z" fill="#FFF9EC" stroke="#1C1917" stroke-width="4"/>
          <ellipse cx="56" cy="68" rx="6.5" ry="9" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <ellipse cx="84" cy="68" rx="6.5" ry="9" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <circle cx="58" cy="69" r="3.2" fill="#1C1917"/>
          <circle cx="86" cy="69" r="3.2" fill="#1C1917"/>
          <circle cx="70" cy="88" r="6" fill="#1C1917"/>
        </svg>`,
    },
    {
      id: 'beaver',
      min: 65,
      max: 79,
      name: 'The Resilient Beaver',
      subtitle: 'Building a Solid Financial Dam',
      color: '#127A46',
      bg: '#E1F7EA',
      story:
        'Great discipline! You have built dependable structure around your monthly cash flow. Strengthening your emergency fund to 6 months and nudging your long-term investing rate higher will let compounding do the heavy lifting.',
      svg: `
        <svg viewBox="0 0 140 140" role="img" aria-label="Resilient Beaver illustration">
          <circle cx="70" cy="70" r="62" fill="#E1F7EA"/>
          <circle cx="44" cy="44" r="11" fill="#8B5A3C" stroke="#1C1917" stroke-width="4.5"/>
          <circle cx="96" cy="44" r="11" fill="#8B5A3C" stroke="#1C1917" stroke-width="4.5"/>
          <ellipse cx="70" cy="74" rx="38" ry="34" fill="#8B5A3C" stroke="#1C1917" stroke-width="5"/>
          <ellipse cx="70" cy="82" rx="22" ry="16" fill="#E7C8A6" stroke="#1C1917" stroke-width="4"/>
          <rect x="61" y="92" width="8.5" height="13" rx="2" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <rect x="70.5" y="92" width="8.5" height="13" rx="2" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <ellipse cx="56" cy="64" rx="6.5" ry="9" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <ellipse cx="84" cy="64" rx="6.5" ry="9" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <circle cx="57" cy="65" r="3.2" fill="#1C1917"/>
          <circle cx="85" cy="65" r="3.2" fill="#1C1917"/>
          <ellipse cx="70" cy="78" rx="9" ry="6" fill="#1C1917"/>
        </svg>`,
    },
    {
      id: 'owl',
      min: 80,
      max: 91,
      name: 'The Wise Owl',
      subtitle: 'Compounding With Clear Vision',
      color: '#1E6B7B',
      bg: '#E0F3F6',
      story:
        'You see past shiny payment traps and keep your money working quietly in the background. Low debt, healthy savings, and real reserves put you in a rare position of calm control.',
      svg: `
        <svg viewBox="0 0 140 140" role="img" aria-label="Wise Owl illustration">
          <circle cx="70" cy="70" r="62" fill="#E0F3F6"/>
          <ellipse cx="70" cy="76" rx="36" ry="40" fill="#2F6F7E" stroke="#1C1917" stroke-width="5"/>
          <polygon points="40,46 34,26 54,38" fill="#2F6F7E" stroke="#1C1917" stroke-width="4.5" stroke-linejoin="round"/>
          <polygon points="100,46 106,26 86,38" fill="#2F6F7E" stroke="#1C1917" stroke-width="4.5" stroke-linejoin="round"/>
          <ellipse cx="70" cy="94" rx="22" ry="18" fill="#FFF9EC" stroke="#1C1917" stroke-width="4"/>
          <circle cx="54" cy="62" r="15" fill="#FFF9EC" stroke="#1C1917" stroke-width="4.5"/>
          <circle cx="86" cy="62" r="15" fill="#FFF9EC" stroke="#1C1917" stroke-width="4.5"/>
          <line x1="69" y1="62" x2="71" y2="62" stroke="#1C1917" stroke-width="4"/>
          <circle cx="56" cy="62" r="5" fill="#1C1917"/>
          <circle cx="88" cy="62" r="5" fill="#1C1917"/>
          <polygon points="65,71 75,71 70,81" fill="#F4C430" stroke="#1C1917" stroke-width="3.5" stroke-linejoin="round"/>
        </svg>`,
    },
    {
      id: 'eagle',
      min: 92,
      max: 100,
      name: 'The Golden Eagle',
      subtitle: 'Soaring Toward True Freedom',
      color: '#127A46',
      bg: '#E1F7EA',
      story:
        'Outstanding financial footing! Your savings rate, emergency cushion, and low debt give you genuine freedom to choose how you spend your time and money without stress.',
      svg: `
        <svg viewBox="0 0 140 140" role="img" aria-label="Golden Eagle illustration">
          <circle cx="70" cy="70" r="62" fill="#FEF5D4"/>
          <path d="M 18 76 Q 38 48 64 74 L 54 96 Q 32 96 18 76 Z" fill="#8B5A3C" stroke="#1C1917" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M 122 76 Q 102 48 76 74 L 86 96 Q 108 96 122 76 Z" fill="#8B5A3C" stroke="#1C1917" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="70" cy="64" r="28" fill="#FFF9EC" stroke="#1C1917" stroke-width="5"/>
          <path d="M 54 38 L 62 24 L 70 36 L 78 24 L 86 38 Z" fill="#F4C430" stroke="#1C1917" stroke-width="4" stroke-linejoin="round"/>
          <ellipse cx="59" cy="60" rx="6" ry="8.5" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <ellipse cx="81" cy="60" rx="6" ry="8.5" fill="#FFF9EC" stroke="#1C1917" stroke-width="3"/>
          <circle cx="60" cy="60" r="3.2" fill="#1C1917"/>
          <circle cx="82" cy="60" r="3.2" fill="#1C1917"/>
          <path d="M 62 72 Q 70 67 78 72 L 70 86 Z" fill="#F4C430" stroke="#1C1917" stroke-width="4" stroke-linejoin="round"/>
        </svg>`,
    },
  ];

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

    let lastResult = null;

    function barColor(pct, goodHigh) {
      if (goodHigh) return pct >= 66 ? '#127A46' : pct >= 35 ? '#F4C430' : '#C82829';
      return pct <= 35 ? '#127A46' : pct <= 65 ? '#F4C430' : '#C82829';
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

      els.medallion.innerHTML = res.animal.svg;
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
      els.downloadBtn.addEventListener('click', () => {
        if (!lastResult) return;
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1080;
        const ctx = canvas.getContext('2d');

        // Vintage Cuphead parchment backdrop
        ctx.fillStyle = '#F6EEDB';
        ctx.fillRect(0, 0, 1080, 1080);

        // Inkwell double border
        ctx.strokeStyle = '#1C1917';
        ctx.lineWidth = 14;
        ctx.strokeRect(36, 36, 1008, 1008);
        ctx.strokeStyle = lastResult.animal.color;
        ctx.lineWidth = 5;
        ctx.setLineDash([14, 10]);
        ctx.strokeRect(58, 58, 964, 964);
        ctx.setLineDash([]);

        // Header brand pill
        ctx.fillStyle = '#FFF9EC';
        ctx.strokeStyle = '#1C1917';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(330, 96, 420, 64, 32);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1C1917';
        ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('THE INKED DOLLAR', 540, 138);

        // Score badge
        ctx.fillStyle = '#F4C430';
        ctx.beginPath();
        ctx.roundRect(390, 210, 300, 96, 22);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1C1917';
        ctx.font = '900 54px Consolas, monospace';
        ctx.fillText(`${lastResult.score} / 100`, 540, 276);

        // Animal Name
        ctx.font = '900 66px Georgia, serif';
        ctx.fillStyle = '#1C1917';
        ctx.fillText(lastResult.animal.name, 540, 415);

        ctx.font = '800 34px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = lastResult.animal.color;
        ctx.fillText(lastResult.animal.subtitle, 540, 475);

        // Metrics strip
        const metrics = [
          ['SAVINGS', `${lastResult.savingsRate.toFixed(0)}%`],
          ['DEBT LOAD', `${lastResult.debtRatio.toFixed(0)}%`],
          ['RESERVE', `${lastResult.efMonths} mos`],
        ];
        metrics.forEach(([lbl, val], idx) => {
          const x = 120 + idx * 290;
          ctx.fillStyle = '#FFF9EC';
          ctx.beginPath();
          ctx.roundRect(x, 555, 250, 150, 22);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#4A4238';
          ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(lbl, x + 125, 610);
          ctx.fillStyle = '#1C1917';
          ctx.font = '900 46px Consolas, monospace';
          ctx.fillText(val, x + 125, 675);
        });

        // Footer callout
        ctx.fillStyle = '#4A4238';
        ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Educational financial checkup — zero data stored.', 540, 840);
        ctx.fillStyle = '#1C1917';
        ctx.font = '800 32px Consolas, monospace';
        ctx.fillText('YouTube: @TheInkedDollarHQ', 540, 915);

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
      const apr = clamp(elApr.value === "" ? 7.5 : Number(elApr.value), 0, 29);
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

