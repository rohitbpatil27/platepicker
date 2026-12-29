(() => {
  const SLOT_META = {
    breakfast:      { emoji: "🍳", label: "BREAKFAST",      greeting: "Morning nasta time! Here's today's Breakfast pick:" },
    lunch:          { emoji: "🍛", label: "LUNCH",          greeting: "Afternoon oota! Here's what to cook for Lunch today:" },
    dinner:         { emoji: "🌙", label: "DINNER",         greeting: "Evening oota! Here's a comforting Dinner idea:" }
  };

  const WHEEL_COLORS = ["#111111", "#1B1B1B", "#0B0B0B", "#222222", "#151515", "#262626", "#181818"];
  const recipes = window.NK_RECIPES || [];

  let activeSlot = detectSlotByTime();
  let activeFilter = "all";
  let currentDish = null;
  let wheelRotation = 0;
  let isSpinning = false;
  let dayPlan = {};
  const recentHistory = {};
  const activeTimers = {};

  // DOM refs
  const slotBtns = document.querySelectorAll(".slot-btn");
  const filterBtns = document.querySelectorAll(".filter-chip");
  const contextLine = document.getElementById("contextLine");
  const suggestionCard = document.getElementById("suggestionCard");
  const dishArtSvg = document.getElementById("dishArtSvg");
  const dishTag = document.getElementById("dishTag");
  const dishTime = document.getElementById("dishTime");
  const dishServes = document.getElementById("dishServes");
  const todayLabel = document.getElementById("todayLabel");
  const dishName = document.getElementById("dishName");
  const dishKannada = document.getElementById("dishKannada");
  const dishTagline = document.getElementById("dishTagline");
  const quickIngredients = document.getElementById("quickIngredients");

  const seeRecipeBtn = document.getElementById("seeRecipeBtn");
  const suggestAnotherBtn = document.getElementById("suggestAnotherBtn");
  const youtubeBtn = document.getElementById("youtubeBtn");
  const shareBtn = document.getElementById("shareBtn");

  // Wheel refs
  const wheelPanel = document.getElementById("wheelPanel");
  const openWheelBtn = document.getElementById("openWheelBtn");
  const closeWheelBtn = document.getElementById("closeWheelBtn");
  const wheelSvg = document.getElementById("wheelSvg");
  const spinNowBtn = document.getElementById("spinNowBtn");

  // Recipe modal refs
  const recipeModal = document.getElementById("recipeModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalKannada = document.getElementById("modalKannada");
  const modalTime = document.getElementById("modalTime");
  const modalServes = document.getElementById("modalServes");
  const modalArtSvg = document.getElementById("modalArtSvg");
  const modalIngredients = document.getElementById("modalIngredients");
  const modalSteps = document.getElementById("modalSteps");
  const modalTipBox = document.getElementById("modalTipBox");
  const modalTip = document.getElementById("modalTip");
  const modalYoutubeBtn = document.getElementById("modalYoutubeBtn");
  const modalShareBtn = document.getElementById("modalShareBtn");

  // Day plan modal refs
  const dayPlanModal = document.getElementById("dayPlanModal");
  const openDayPlanBtn = document.getElementById("openDayPlanBtn");
  const closeDayPlanBtn = document.getElementById("closeDayPlanBtn");
  const dayPlanList = document.getElementById("dayPlanList");
  const shuffleDayBtn = document.getElementById("shuffleDayBtn");
  const shareDayBtn = document.getElementById("shareDayBtn");
  const toastEl = document.getElementById("toast");

  function detectSlotByTime() {
    const hour = new Date().getHours();
    if (hour >= 4 && hour < 11) return "breakfast";
    if (hour >= 11 && hour < 17) return "lunch";
    return "dinner";
  }

  function getFilteredPool(slot) {
    const slotPool = recipes.filter((r) => r.slot === slot);
    if (activeFilter === "all") return slotPool;
    const filtered = slotPool.filter((r) => (r.filters || []).includes(activeFilter));
    return filtered.length ? filtered : slotPool;
  }

  function pickDish(slot) {
    const pool = getFilteredPool(slot);
    if (!pool.length) return null;

    if (!recentHistory[slot]) recentHistory[slot] = [];
    const lastSavedId = localStorage.getItem(`platepicker_last_${slot}`);
    if (recentHistory[slot].length === 0 && lastSavedId) {
      recentHistory[slot].push(lastSavedId);
    }

    let candidates = pool.filter((d) => !recentHistory[slot].includes(d.id));
    if (candidates.length === 0) {
      const lastId = currentDish ? currentDish.id : lastSavedId;
      recentHistory[slot] = lastId ? [lastId] : [];
      candidates = pool.filter((d) => d.id !== lastId);
      if (candidates.length === 0) candidates = pool;
    }

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    recentHistory[slot].push(chosen.id);
    saveTodayPick(slot, chosen.id);
    return chosen;
  }

  function saveTodayPick(slot, dishId) {
    localStorage.setItem(`platepicker_last_${slot}`, dishId);
  }

  function renderSlot(slot, forceNew = false) {
    activeSlot = slot;
    slotBtns.forEach((btn) => {
      const isActive = btn.dataset.slot === slot;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    const meta = SLOT_META[slot];
    contextLine.textContent = meta.greeting;
    todayLabel.textContent = `TODAY'S ${meta.label} PICK`;

    const dish = pickDish(slot, forceNew);
    if (!dish) return;
    currentDish = dish;

    if (!wheelPanel.hidden) buildWheel(getFilteredPool(slot));

    if (forceNew) {
      suggestionCard.classList.add("is-swapping");
      setTimeout(() => {
        applyDishToCard(dish);
        suggestionCard.classList.remove("is-swapping");
      }, 140);
    } else {
      applyDishToCard(dish);
    }
  }

  function getDishYoutubeUrl(dish) {
    if (dish.youtube) return dish.youtube;
    const query = `${dish.name} North Karnataka recipe`;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }

  function renderDishVisual(container, dish) {
    const imgPath = dish.image || `images/${dish.id}.jpg`;
    container.innerHTML = "";
    const img = document.createElement("img");
    img.src = imgPath;
    img.alt = dish.name;
    img.className = "dish-photo";
    img.loading = "lazy";
    img.onerror = () => {
      container.innerHTML = window.renderDishArt(dish.art, dish.name);
    };
    container.appendChild(img);
  }

  function applyDishToCard(dish) {
    renderDishVisual(dishArtSvg, dish);
    dishTag.textContent = dish.slot === "lunch" && dish.tag === "1 Palya Combo"
      ? "Rotti/Chapati + 1 Palya + Salad"
      : dish.tag;
    dishTime.textContent = `⏱ ${dish.time}`;
    dishServes.textContent = `🍽 ${dish.serves}`;
    dishName.textContent = dish.name;
    dishKannada.textContent = dish.kannada;
    dishTagline.textContent = dish.tagline;
    if (youtubeBtn) youtubeBtn.href = getDishYoutubeUrl(dish);

    quickIngredients.innerHTML = "";
    const previewItems = dish.ingredients.slice(0, 3);
    if (dish.slot === "lunch") {
      previewItems.push("Fresh Salad (Cucumber / Onion / Carrot)");
    } else if (dish.ingredients[3]) {
      previewItems.push(dish.ingredients[3]);
    }
    previewItems.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "qi-chip";
      chip.textContent = item.split("(")[0].split(",")[0].trim();
      quickIngredients.appendChild(chip);
    });
    if (dish.ingredients.length > 4) {
      const more = document.createElement("span");
      more.className = "qi-chip";
      more.textContent = `+${dish.ingredients.length - 4} more`;
      quickIngredients.appendChild(more);
    }
  }

  // ==========================================
  // INTERACTIVE ROULETTE WHEEL
  // ==========================================
  function buildWheel(pool) {
    const n = pool.length;
    const cx = 160, cy = 160, r = 152;
    const sliceAngle = (2 * Math.PI) / n;
    let html = "";

    pool.forEach((dish, i) => {
      const start = i * sliceAngle - Math.PI / 2;
      const end = start + sliceAngle;
      const x1 = cx + r * Math.cos(start);
      const y1 = cy + r * Math.sin(start);
      const x2 = cx + r * Math.cos(end);
      const y2 = cy + r * Math.sin(end);
      const largeArc = sliceAngle > Math.PI ? 1 : 0;
      const color = WHEEL_COLORS[i % WHEEL_COLORS.length];

      const midDeg = ((start + sliceAngle / 2) * 180) / Math.PI;
      const shortName = dish.name.split("&")[0].split("(")[0].trim().slice(0, 15);

      html += `
        <path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc},1 ${x2},${y2} Z"
              fill="${color}" stroke="#333333" stroke-width="1.5"/>
        <text x="${cx + r * 0.62}" y="${cy + 4}"
              fill="#FFFFFF" font-size="10.5" font-weight="700" text-anchor="middle"
              transform="rotate(${midDeg} ${cx} ${cy})">${shortName}</text>
      `;
    });

    wheelSvg.innerHTML = html;
  }

  function spinWheel() {
    if (isSpinning) return;
    const pool = getFilteredPool(activeSlot);
    if (!pool.length) return;

    isSpinning = true;
    spinNowBtn.disabled = true;

    const winnerIdx = Math.floor(Math.random() * pool.length);
    const sliceDeg = 360 / pool.length;
    // Pointer is at top (-90deg in SVG, which corresponds to 0deg rotation offset)
    const targetSliceCenter = winnerIdx * sliceDeg + sliceDeg / 2;
    const extraSpins = 360 * 5;
    const finalMod = (360 - targetSliceCenter) % 360;
    wheelRotation = wheelRotation - (wheelRotation % 360) + extraSpins + finalMod;
    wheelSvg.style.transform = `rotate(${wheelRotation}deg)`;

    setTimeout(() => {
      isSpinning = false;
      spinNowBtn.disabled = false;
      const winner = pool[winnerIdx];
      currentDish = winner;
      saveTodayPick(activeSlot, winner.id);
      applyDishToCard(winner);
      launchConfetti();
      showToast(`🎉 Fate picked: ${winner.name}!`);
    }, 3450);
  }

  // Lightweight Spice/Confetti Burst
  function launchConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#FFFFFF", "#AAAAAA", "#666666", "#F5F5F5", "#4ADE80"];
    const pieces = Array.from({ length: 55 }, () => ({
      x: canvas.width / 2,
      y: canvas.height / 2.6,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.8) * 14,
      size: Math.random() * 7 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      pieces.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.life -= 0.018;
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }

  // ==========================================
  // INTERACTIVE RECIPE MODAL (Checklist + Timers)
  // ==========================================
  function openRecipeModal(dishOverride = null) {
    const dish = dishOverride || currentDish;
    if (!dish) return;
    currentDish = dish;

    modalTag.textContent = dish.tag;
    modalTitle.textContent = dish.name;
    modalKannada.textContent = dish.kannada;
    modalTime.textContent = `⏱ ${dish.time}`;
    modalServes.textContent = `🍽 ${dish.serves}`;
    renderDishVisual(modalArtSvg, dish);
    if (modalYoutubeBtn) modalYoutubeBtn.href = getDishYoutubeUrl(dish);

    modalIngredients.innerHTML = "";
    const fullIngredients = dish.slot === "lunch"
      ? [...dish.ingredients, "Fresh Salad (sliced cucumber, onion, carrot & lemon)"]
      : dish.ingredients;
    fullIngredients.forEach((ing) => {
      const li = document.createElement("li");
      li.className = "ing-item";
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      const span = document.createElement("span");
      span.textContent = ing;
      label.append(checkbox, span);
      li.appendChild(label);
      modalIngredients.appendChild(li);
    });

    modalSteps.innerHTML = "";
    dish.steps.forEach((step, idx) => {
      const li = document.createElement("li");
      const textSpan = document.createElement("div");
      textSpan.textContent = step;
      li.appendChild(textSpan);

      // Auto-detect minute durations in step text to offer a live timer!
      const match = step.match(/(\d+)(?:-\d+)?\s*mins?/i);
      if (match) {
        const mins = parseInt(match[1], 10);
        const timerBtn = document.createElement("button");
        timerBtn.type = "button";
        timerBtn.className = "step-timer-btn";
        timerBtn.textContent = `⏱ Start ${mins}m Timer`;
        timerBtn.addEventListener("click", () => toggleStepTimer(timerBtn, idx, mins));
        li.appendChild(timerBtn);
      }

      modalSteps.appendChild(li);
    });

    if (dish.tip) {
      modalTip.textContent = dish.tip;
      modalTipBox.hidden = false;
    } else {
      modalTipBox.hidden = true;
    }

    recipeModal.hidden = false;
    recipeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function toggleStepTimer(btn, idx, mins) {
    if (activeTimers[idx]) {
      clearInterval(activeTimers[idx].id);
      delete activeTimers[idx];
      btn.classList.remove("running");
      btn.textContent = `⏱ Start ${mins}m Timer`;
      return;
    }

    let remaining = mins * 60;
    btn.classList.add("running");
    const updateLabel = () => {
      const m = Math.floor(remaining / 60);
      const s = String(remaining % 60).padStart(2, "0");
      btn.textContent = `⏳ ${m}:${s} (tap to stop)`;
    };
    updateLabel();

    const intervalId = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(intervalId);
        delete activeTimers[idx];
        btn.classList.remove("running");
        btn.textContent = `✅ Done! (${mins}m)`;
        showToast(`⏰ ${mins}-minute cooking timer finished!`);
        return;
      }
      updateLabel();
    }, 1000);

    activeTimers[idx] = { id: intervalId };
  }

  function closeRecipeModal() {
    Object.values(activeTimers).forEach((t) => clearInterval(t.id));
    recipeModal.hidden = true;
    recipeModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // ==========================================
  // FULL DAY PLANNER
  // ==========================================
  function generateFullDayPlan() {
    dayPlanList.innerHTML = "";
    Object.keys(SLOT_META).forEach((slot) => {
      const pool = recipes.filter((r) => r.slot === slot);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      dayPlan[slot] = pick;
      const meta = SLOT_META[slot];

      const row = document.createElement("div");
      row.className = "day-row";
      const info = document.createElement("div");
      const slotEl = document.createElement("div");
      slotEl.className = "day-row-slot";
      slotEl.textContent = `${meta.emoji} ${meta.label}`;
      const nameEl = document.createElement("div");
      nameEl.className = "day-row-name";
      nameEl.textContent = pick.name;
      const metaEl = document.createElement("div");
      metaEl.className = "day-row-meta";
      metaEl.textContent = `⏱ ${pick.time}`;
      info.append(slotEl, nameEl, metaEl);
      row.appendChild(info);
      const viewBtn = document.createElement("button");
      viewBtn.type = "button";
      viewBtn.className = "day-row-view";
      viewBtn.textContent = "Recipe";
      viewBtn.addEventListener("click", () => {
        dayPlanModal.hidden = true;
        openRecipeModal(pick);
      });
      row.appendChild(viewBtn);
      dayPlanList.appendChild(row);
    });
  }

  async function shareText(text, title) {
    if (navigator.share) {
      try {
        await navigator.share({ title, text });
        return;
      } catch (err) {
        if (err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied! Ready to paste in WhatsApp");
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  }

  function shareCurrentDish() {
    if (!currentDish) return;
    const slotLabel = SLOT_META[activeSlot].label.toLowerCase();
    const text =
      `🍽️ *PlatePicker*\n` +
      `Today's ${slotLabel} pick: *${currentDish.name}* (${currentDish.kannada})\n` +
      `⏱ ${currentDish.time}\n` +
      `${currentDish.tagline}\n\n` +
      `Decide yours on platepicker.reach4growth.in`;
    shareText(text, `PlatePicker — ${currentDish.name}`);
  }

  function shareFullDayPlan() {
    const lines = Object.keys(SLOT_META).map((slot) => {
      const m = SLOT_META[slot];
      const d = dayPlan[slot];
      return `${m.emoji} *${m.label}:* ${d.name} (${d.time})`;
    });
    const text = `📅 *Today's North Karnataka Menu (PlatePicker)*\n\n${lines.join("\n")}\n\nMade on reach4growth.in`;
    shareText(text, "PlatePicker — Full Day Menu");
  }

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Event Listeners
  slotBtns.forEach((btn) => btn.addEventListener("click", () => renderSlot(btn.dataset.slot, false)));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      renderSlot(activeSlot, true);
    });
  });

  suggestAnotherBtn.addEventListener("click", () => renderSlot(activeSlot, true));
  seeRecipeBtn.addEventListener("click", () => openRecipeModal());
  closeModalBtn.addEventListener("click", closeRecipeModal);
  shareBtn.addEventListener("click", shareCurrentDish);
  modalShareBtn.addEventListener("click", shareCurrentDish);

  openWheelBtn.addEventListener("click", () => {
    wheelPanel.hidden = false;
    buildWheel(getFilteredPool(activeSlot));
  });
  closeWheelBtn.addEventListener("click", () => { wheelPanel.hidden = true; });
  spinNowBtn.addEventListener("click", spinWheel);

  openDayPlanBtn.addEventListener("click", () => {
    generateFullDayPlan();
    dayPlanModal.hidden = false;
    dayPlanModal.setAttribute("aria-hidden", "false");
  });
  closeDayPlanBtn.addEventListener("click", () => { dayPlanModal.hidden = true; });
  shuffleDayBtn.addEventListener("click", generateFullDayPlan);
  shareDayBtn.addEventListener("click", shareFullDayPlan);

  recipeModal.addEventListener("click", (e) => { if (e.target === recipeModal) closeRecipeModal(); });
  dayPlanModal.addEventListener("click", (e) => { if (e.target === dayPlanModal) dayPlanModal.hidden = true; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!recipeModal.hidden) closeRecipeModal();
      if (!dayPlanModal.hidden) dayPlanModal.hidden = true;
    }
  });

  renderSlot(activeSlot, false);
})();
