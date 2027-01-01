// V1: EXP + sách, lưu tiến trình tháp, tốc độ 1x/2x/3x. Nạp SAU fix.js.
(() => {
    const ENDLESS_BASE = 1.5;               // tốc độ nền của ải vô hạn
    const MAX_LV = 50;
    const need = lv => 100 + 25 * (lv - 1); // EXP để từ lv lên lv+1
    const BOOKS = { s: ["Nhỏ", 100], m: ["Vừa", 500], l: ["Lớn", 2000] };
    const KEY = "v1Progress";

    let save = { books: { s: 0, m: 0, l: 0 }, exp: {}, towers: [] };
    try { Object.assign(save, JSON.parse(localStorage.getItem(KEY)) || {}); } catch {}
    save.towers.forEach(f => clearedTowers.add(f));
    const persist = () => {
        save.towers = [...clearedTowers];
        try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {}
    };

    // ---- Tốc độ ----
    let speed = 1;
    const applySpeed = () => {
        window.GAME_SPEED = speed * (gameMode === "endless" ? ENDLESS_BASE : 1);
        btnSpeed.textContent = `${speed}x`;
        btnSpeed.title = "Đổi tốc độ 1x / 2x / 3x";
        btnSpeed.classList.toggle("active", speed > 1);
        btnSpeed.setAttribute("aria-pressed", String(speed > 1));
    };
    btnSpeed.onclick = () => { speed = speed % 3 + 1; applySpeed(); };
    const oldLabel = updateModeLabel;
    updateModeLabel = function () { oldLabel(); applySpeed(); };
    applySpeed();

    // ---- Rơi sách ----
    const toast = document.createElement("div");
    toast.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;background:#171c27;color:#fff;border:2px solid #ffd23f;border-radius:8px;padding:8px 14px;display:none;pointer-events:none";
    document.body.appendChild(toast);
    let toastTimer;
    const notify = text => {
        toast.textContent = text;
        toast.style.display = "block";
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.style.display = "none", 2200);
    };
    const chance = p => Math.random() < p ? 1 : 0;
    const roll = w => ({
        s: 2 + Math.floor(w / 5),
        m: chance(Math.min(0.9, (w - 2) * 0.1)),
        l: chance(Math.min(0.5, (w - 7) * 0.05)) + (w % 5 === 0 ? 1 : 0)
    });

    const oldResult = showBattleResult;
    showBattleResult = function (outcome, turn) {
        const won = outcome === "A";
        const firstClear = won && gameMode === "tower" && !clearedTowers.has(currentTowerFloor);
        oldResult(outcome, turn);
        if (won && gameMode === "endless") {
            const drop = roll(endlessWave);
            for (const k in drop) save.books[k] += drop[k];
            notify("📘 " + Object.keys(drop).filter(k => drop[k])
                .map(k => `+${drop[k]} sách ${BOOKS[k][0].toLowerCase()}`).join(", "));
        }
        if (firstClear) {
            gachaCrystals += 900;
            saveGachaProgress();
            updateGachaBalance();
            notify("✦ Qua tầng lần đầu: +900 gem");
        }
        if (gameMode === "endless") { // thời gian chờ sang ải cũng theo tốc độ
            clearTimeout(endlessTimer);
            endlessTimer = setTimeout(
                () => startEndlessMode(won ? endlessWave + 1 : 1), 1800 / window.GAME_SPEED);
        }
        persist();
    };

    // ---- Dùng sách trong trang chi tiết tướng ----
    function useBook(hero, k) {
        if (!save.books[k] || hero.lv >= MAX_LV) return;
        save.books[k]--;
        let exp = (save.exp[hero.id] || 0) + BOOKS[k][1];
        while (hero.lv < MAX_LV && exp >= need(hero.lv)) exp -= need(hero.lv++);
        save.exp[hero.id] = hero.lv >= MAX_LV ? 0 : exp;
        persist();
        saveGachaProgress();
        renderHeroGallery();
        if (!running) { teamA = createFreshTeam(teamA, "A"); draw(); }
    }

    const oldDetail = renderHeroDetail;
    renderHeroDetail = function (hero) {
        oldDetail(hero);
        if (!hero || !ownedHeroIds.has(hero.id)) return;
        const lv = hero.lv || 1;
        const box = document.createElement("div");
        box.className = "hero-skill-box";
        box.innerHTML = lv >= MAX_LV
            ? `<strong>Lv.${lv} — đã tối đa</strong>`
            : `<strong>EXP ${save.exp[hero.id] || 0} / ${need(lv)}</strong>
               <progress value="${save.exp[hero.id] || 0}" max="${need(lv)}" style="width:100%"></progress>`;
        for (const [k, [name, value]] of Object.entries(BOOKS)) {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = `Sách ${name} +${value} (×${save.books[k]})`;
            b.disabled = !save.books[k] || lv >= MAX_LV;
            b.onclick = () => { hero.lv = lv; useBook(hero, k); };
            box.appendChild(b);
        }
        heroDetailPanel.appendChild(box);
    };
})();
