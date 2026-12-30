// Bản nâng cấp hiển thị, animation có hồn, kỹ năng Pixel Art & tốc độ 1x/2x cho cả 5 nhân vật.
// Nạp SAU thẻ <script> chính trong index.html.
(() => {
    const style = document.createElement("style");
    style.textContent = `
        .kairo-ult-overlay canvas,
        .pixel-ult-stage { background: transparent; border: 0; }
        .pixel-ult-stage[hidden],
        #minaUltStage[hidden] { display: none; }
        .kairo-idle-overlay,
        .character-image-overlay { object-fit: fill; max-width: none; }`;
    document.head.appendChild(style);

    const SCALE = 1 / 4.8;
    const FOOT_Y_OFFSET = 55;
    const PIVOT = {
        kairo: [199, 365],
        mina:  [197, 365],
        rik:   [199, 365],
        sora:  [199, 365],
        vex:   [199, 365],
        lyra:  [199, 365],
        bram:  [199, 365],
        nox:   [199, 365],
        zeph:  [199, 365],
        kor:   [199, 365],
        sylva: [199, 365],
        crag:  [199, 365],
        fern:  [199, 365],
        pyra:  [199, 365],
        tide:  [199, 365],
        terra: [199, 365]
    };

    const CHAR_IMAGES = {
        kairo: {
            A: kairoIdleA, B: kairoIdleB,
            idle: "img/Lua_Kairo/Kairo_idle.gif",
            atk:  "img/Lua_Kairo/Kairo_attack.gif",
            ult:  "img/Lua_Kairo/Kairo_ult.gif",
            atkSheet: "img/Lua_Kairo/Kairo_attack_spritesheet_560x400.png",
            sheet:    "img/Lua_Kairo/Kairo_ult_spritesheet_560x400.png"
        },
        mina: {
            A: minaImageA, B: minaImageB,
            idle: "img/La_Mina/Mina_idle.gif",
            atk:  "img/La_Mina/Mina_attack.gif",
            ult:  "img/La_Mina/Mina_ult.gif",
            atkSheet: "img/La_Mina/Mina_attack_spritesheet_560x400.png",
            sheet:    "img/La_Mina/Mina_ult_spritesheet_560x400.png"
        },
        rik: {
            A: document.getElementById("rikImageA"), B: document.getElementById("rikImageB"),
            idle: "img/Dat_Rik/Rik_idle.gif",
            atk:  "img/Dat_Rik/Rik_attack.gif",
            ult:  "img/Dat_Rik/Rik_ult.gif",
            atkSheet: "img/Dat_Rik/Rik_attack_spritesheet_560x400.png",
            sheet:    "img/Dat_Rik/Rik_ult_spritesheet_560x400.png"
        },
        sora: {
            A: document.getElementById("soraImageA"), B: document.getElementById("soraImageB"),
            idle: "img/Nuoc_Sora/Sora_idle.gif",
            atk:  "img/Nuoc_Sora/Sora_attack.gif",
            ult:  "img/Nuoc_Sora/Sora_ult.gif",
            atkSheet: "img/Nuoc_Sora/Sora_attack_spritesheet_560x400.png",
            sheet:    "img/Nuoc_Sora/Sora_ult_spritesheet_560x400.png"
        },
        vex: {
            A: document.getElementById("vexImageA"), B: document.getElementById("vexImageB"),
            idle: "img/Lua_Vex/Vex_idle.gif",
            atk:  "img/Lua_Vex/Vex_attack.gif",
            ult:  "img/Lua_Vex/Vex_ult.gif",
            atkSheet: "img/Lua_Vex/Vex_attack_spritesheet_560x400.png",
            sheet:    "img/Lua_Vex/Vex_ult_spritesheet_560x400.png"
        },
        lyra: {
            A: document.getElementById("lyraImageA"), B: document.getElementById("lyraImageB"),
            idle: "img/Nuoc_Lyra/Lyra_idle.gif",
            atk:  "img/Nuoc_Lyra/Lyra_attack.gif",
            ult:  "img/Nuoc_Lyra/Lyra_ult.gif",
            atkSheet: "img/Nuoc_Lyra/Lyra_attack_spritesheet_560x400.png",
            sheet:    "img/Nuoc_Lyra/Lyra_ult_spritesheet_560x400.png"
        },
        bram: {
            A: document.getElementById("bramImageA"), B: document.getElementById("bramImageB"),
            idle: "img/La_Bram/Bram_idle.gif",
            atk:  "img/La_Bram/Bram_attack.gif",
            ult:  "img/La_Bram/Bram_ult.gif",
            atkSheet: "img/La_Bram/Bram_attack_spritesheet_560x400.png",
            sheet:    "img/La_Bram/Bram_ult_spritesheet_560x400.png"
        },
        nox: {
            A: document.getElementById("noxImageA"), B: document.getElementById("noxImageB"),
            idle: "img/Dat_Nox/Nox_idle.gif",
            atk:  "img/Dat_Nox/Nox_attack.gif",
            ult:  "img/Dat_Nox/Nox_ult.gif",
            atkSheet: "img/Dat_Nox/Nox_attack_spritesheet_560x400.png",
            sheet:    "img/Dat_Nox/Nox_ult_spritesheet_560x400.png"
        },
        zeph: {
            A: document.getElementById("zephImageA"), B: document.getElementById("zephImageB"),
            idle: "img/Lua_Zeph/Zeph_idle.gif",
            atk:  "img/Lua_Zeph/Zeph_attack.gif",
            ult:  "img/Lua_Zeph/Zeph_ult.gif",
            atkSheet: "img/Lua_Zeph/Zeph_attack_spritesheet_560x400.png",
            sheet:    "img/Lua_Zeph/Zeph_ult_spritesheet_560x400.png"
        },
        kor: {
            A: document.getElementById("korImageA"), B: document.getElementById("korImageB"),
            idle: "img/Nuoc_Kor/Kor_idle.gif",
            atk:  "img/Nuoc_Kor/Kor_attack.gif",
            ult:  "img/Nuoc_Kor/Kor_ult.gif",
            atkSheet: "img/Nuoc_Kor/Kor_attack_spritesheet_560x400.png",
            sheet:    "img/Nuoc_Kor/Kor_ult_spritesheet_560x400.png"
        },
        sylva: {
            A: document.getElementById("sylvaImageA"), B: document.getElementById("sylvaImageB"),
            idle: "img/La_Sylva/Sylva_idle.gif",
            atk:  "img/La_Sylva/Sylva_attack.gif",
            ult:  "img/La_Sylva/Sylva_ult.gif",
            atkSheet: "img/La_Sylva/Sylva_attack_spritesheet_560x400.png",
            sheet:    "img/La_Sylva/Sylva_ult_spritesheet_560x400.png"
        },
        crag: {
            A: document.getElementById("cragImageA"), B: document.getElementById("cragImageB"),
            idle: "img/Dat_Crag/Crag_idle.gif",
            atk:  "img/Dat_Crag/Crag_idle.gif",
            ult:  "img/Dat_Crag/Crag_idle.gif",
            atkSheet: null,
            sheet:    null
        },
        fern: {
            A: document.getElementById("fernImageA"), B: document.getElementById("fernImageB"),
            idle: "img/La_Fern/Fern_idle.gif",
            atk:  "img/La_Fern/Fern_idle.gif",
            ult:  "img/La_Fern/Fern_idle.gif",
            atkSheet: null,
            sheet:    null
        },
        pyra: {
            A: document.getElementById("pyraImageA"), B: document.getElementById("pyraImageB"),
            idle: "img/Lua_Pyra/Pyra_idle.gif",
            atk:  "img/Lua_Pyra/Pyra_attack.gif",
            ult:  "img/Lua_Pyra/Pyra_ult.gif",
            atkSheet: "img/Lua_Pyra/Pyra_attack_spritesheet_560x400.png",
            sheet:    "img/Lua_Pyra/Pyra_ult_spritesheet_560x400.png"
        },
        tide: {
            A: document.getElementById("tideImageA"), B: document.getElementById("tideImageB"),
            idle: "img/Nuoc_Tide/Tide_idle.gif",
            atk:  "img/Nuoc_Tide/Tide_attack.gif",
            ult:  "img/Nuoc_Tide/Tide_ult.gif",
            atkSheet: "img/Nuoc_Tide/Tide_attack_spritesheet_560x400.png",
            sheet:    "img/Nuoc_Tide/Tide_ult_spritesheet_560x400.png"
        },
        terra: {
            A: document.getElementById("terraImageA"), B: document.getElementById("terraImageB"),
            idle: "img/Dat_Terra/Terra_idle.gif",
            atk:  "img/Dat_Terra/Terra_attack.gif",
            ult:  "img/Dat_Terra/Terra_ult.gif",
            atkSheet: "img/Dat_Terra/Terra_attack_spritesheet_560x400.png",
            sheet:    "img/Dat_Terra/Terra_ult_spritesheet_560x400.png"
        }
    };

    const ATK_FRAME_MS = [60, 65, 85, 50, 55, 70, 65, 65, 60, 60, 55, 55]; // tổng = 745ms
    const ATK_TOTAL_MS = ATK_FRAME_MS.reduce((a, b) => a + b, 0);
    const ULT_FRAME_MS = [75, 80, 95, 85, 85, 95, 110, 115, 105, 95, 80, 80]; // tổng = 1100ms
    const ULT_CAST_END = ULT_FRAME_MS.reduce((a, b) => a + b, 0);

    const ELEM_AURA = {
        kairo: { outer: "#dc280a", mid: "#ffa01e", core: "#fff6aa" },
        mina:  { outer: "#14501e", mid: "#5ad23c", core: "#f0ffc8" },
        rik:   { outer: "#78350f", mid: "#d4a359", core: "#fef08a" },
        sora:  { outer: "#1e3a8a", mid: "#4da6ff", core: "#c084fc" },
        vex:   { outer: "#7f1d1d", mid: "#ff5a4f", core: "#fde047" },
        lyra:  { outer: "#1e3a8a", mid: "#4da6ff", core: "#e0f2fe" },
        bram:  { outer: "#14501e", mid: "#4cd97b", core: "#fef08a" },
        nox:   { outer: "#78350f", mid: "#d4a359", core: "#c084fc" },
        zeph:  { outer: "#991b1b", mid: "#ff5a4f", core: "#fde047" },
        kor:   { outer: "#1e3a8a", mid: "#2563eb", core: "#e0f2fe" },
        sylva: { outer: "#14501e", mid: "#4cd97b", core: "#bbf7d0" },
        pyra:  { outer: "#7c2d12", mid: "#ea580c", core: "#fde047" },
        fern:  { outer: "#14532d", mid: "#22c55e", core: "#fef08a" },
        tide:  { outer: "#0c4a6e", mid: "#38bdf8", core: "#e0f2fe" },
        crag:  { outer: "#451a03", mid: "#b45309", core: "#fde68a" },
        terra: { outer: "#713f12", mid: "#d4a359", core: "#bbf7d0" }
    };

    const allCharIds = Object.keys(CHAR_IMAGES);
    allCharIds.forEach(id => {
        ["A", "B"].forEach(side => {
            const img = CHAR_IMAGES[id][side];
            if (!img) return;
            img.onload = () => { img.dataset.ready = "1"; draw(); };
            img.onerror = () => { delete img.dataset.ready; console.error("Không tải được", img.src); draw(); };
            if (img.complete && img.naturalWidth) img.dataset.ready = "1";
        });
    });

    // Tải trước & decode cả attack spritesheet lẫn ult spritesheet cho 5 nhân vật
    const sheets = {};
    const atkSheets = {};
    allCharIds.forEach(id => {
        if (CHAR_IMAGES[id].sheet) {
            const uImg = new Image();
            uImg.src = CHAR_IMAGES[id].sheet;
            uImg.onload = () => { uImg.decode?.().catch(() => {}); };
            uImg.onerror = () => console.error("Thiếu ult spritesheet:", uImg.src);
            sheets[id] = uImg;
        }

        if (CHAR_IMAGES[id].atkSheet) {
            const aImg = new Image();
            aImg.src = CHAR_IMAGES[id].atkSheet;
            aImg.onload = () => { aImg.decode?.().catch(() => {}); };
            aImg.onerror = () => console.error("Thiếu attack spritesheet:", aImg.src);
            atkSheets[id] = aImg;
        }
    });

    const originalDrawSprite = drawSprite;
    drawSprite = (unit, x, y) => {
        const entry = CHAR_IMAGES[unit.id];
        const img = entry ? entry[unit.side] : null;
        if (img && unit.alive && img.dataset.ready) return;
        if (unit._hideImg) return;
        originalDrawSprite(unit, x + (unit._dashX || 0), y + (unit._dashY || 0));
    };

    positionCharacterImages = () => {
        const rect = canvas.getBoundingClientRect();
        const kx = rect.width / canvas.width;
        const ky = rect.height / canvas.height;
        allCharIds.forEach(id => {
            const entry = CHAR_IMAGES[id];
            const [px, py] = PIVOT[id];
            [[teamA, entry.A], [teamB, entry.B]].forEach(([team, img]) => {
                if (!img) return;
                const unit = team.find(m => m.id === id);
                img.hidden = !unit || !unit.alive || !img.dataset.ready || !!unit._hideImg;
                if (img.hidden) return;
                const dx = unit._dashX || 0;
                const dy = unit._dashY || 0;
                img.style.left = `${(unitX(unit) + dx + 28 - px * SCALE) * kx}px`;
                img.style.top = `${(unitY(unit) + dy + FOOT_Y_OFFSET - py * SCALE) * ky}px`;
                img.style.width = `${img.naturalWidth * SCALE * kx}px`;
                img.style.height = `${img.naturalHeight * SCALE * ky}px`;
                img.style.transformOrigin = `${px * SCALE * kx}px 50%`;
                img.classList.toggle("kairo-reversed", unit.side === "B");
            });
        });
    };

    // ===== Lớp vẽ hiệu ứng & đồng hồ thời gian ảo (hỗ trợ bật/tắt x2 mượt ngay giữa trận!) =====
    const battleStage = document.querySelector(".battle-stage");
    const fxLayer = Object.assign(document.createElement("canvas"), {
        width: canvas.width,
        height: canvas.height
    });
    fxLayer.style.cssText = "position:absolute;inset:0;width:100%;height:100%;background:transparent;border:0;pointer-events:none;z-index:2";
    battleStage.appendChild(fxLayer);
    const fx = fxLayer.getContext("2d");

    const ultStage = Object.assign(document.createElement("canvas"), {
        id: "pixelUltStage",
        className: "pixel-ult-stage",
        width: canvas.width,
        height: canvas.height
    });
    ultStage.style.cssText = "position:absolute;inset:0;width:100%;height:100%;background:transparent;border:0;pointer-events:none;z-index:10";
    ultStage.hidden = true;
    battleStage.appendChild(ultStage);
    const big = ultStage.getContext("2d");

    let generation = 0;
    let activeUltId = 0;
    let effects = [];
    const activeAttackSprites = new Map();
    const hitAnimations = new WeakMap();
    let lastTickTime = 0;
    let tickRunning = false;

    const gameSpeed = () => window.GAME_SPEED || 1;
    const wait = ms => new Promise(resolve => {
        const run = generation;
        let elapsed = 0;
        let prev = performance.now();
        const step = now => {
            if (run !== generation) { resolve(); return; }
            elapsed += Math.min(80, Math.max(0, now - prev)) * gameSpeed();
            prev = now;
            if (elapsed >= ms) { resolve(); return; }
            requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });

    const center = unit => ({ x: unitX(unit) + 28, y: unitY(unit) + 28 });
    const square = (x, y, size, color) => {
        fx.fillStyle = color;
        fx.fillRect(Math.round(x - size / 2), Math.round(y - size / 2), size, size);
    };
    const pixel = (x, y, size, color) => {
        big.fillStyle = color;
        big.fillRect(Math.round((x - size / 2) / 6) * 6, Math.round((y - size / 2) / 6) * 6, size, size);
    };
    const disc = (x, y, r, color) => {
        for (let dy = -r; dy <= r; dy += 6) {
            const half = Math.round(Math.sqrt(Math.max(0, r * r - dy * dy)) / 6) * 6;
            big.fillStyle = color;
            big.fillRect(Math.round((x - half) / 6) * 6, Math.round((y + dy) / 6) * 6, half * 2, 6);
        }
    };
    const drawRing = (ctxTarget, cx, cy, rx, ry, thickness, color, grid = 6, steps = 28, rot = 0) => {
        ctxTarget.fillStyle = color;
        for (let i = 0; i < steps; i++) {
            const a = (i / steps) * Math.PI * 2 + rot;
            const px = Math.round((cx + Math.cos(a) * rx) / grid) * grid;
            const py = Math.round((cy + Math.sin(a) * ry) / grid) * grid;
            ctxTarget.fillRect(px - Math.round(thickness / 2), py - Math.round(thickness / 2), thickness, thickness);
        }
    };
    const drawSpeedLines = (ctxTarget, W, H, p, color, count = 18, grid = 6) => {
        ctxTarget.save();
        ctxTarget.fillStyle = color;
        for (let i = 0; i < count; i++) {
            const y = Math.round((((i * 47 + p * 120) % H)) / grid) * grid;
            const len = 48 + ((i * 53) % 160);
            const x = ((i * 197 + Math.round(p * 1800)) % (W + len)) - len;
            ctxTarget.globalAlpha = 0.14 + (i % 3) * 0.08;
            ctxTarget.fillRect(Math.round(x / grid) * grid, y, len, grid);
        }
        ctxTarget.restore();
    };
    const drawLightning = (ctxTarget, x1, y1, x2, y2, segs, spread, color, coreColor, width = 8, grid = 4) => {
        const pts = [{ x: x1, y: y1 }];
        for (let i = 1; i < segs; i++) {
            const t = i / segs;
            const jx = Math.sin(i * 12.9898 + performance.now() * 0.03) * spread;
            const jy = Math.cos(i * 78.233 + performance.now() * 0.02) * (spread * 0.35);
            pts.push({
                x: Math.round((x1 + (x2 - x1) * t + jx) / grid) * grid,
                y: Math.round((y1 + (y2 - y1) * t + jy) / grid) * grid
            });
        }
        pts.push({ x: x2, y: y2 });
        ctxTarget.save();
        ctxTarget.lineCap = "square";
        ctxTarget.lineJoin = "miter";
        ctxTarget.strokeStyle = color;
        ctxTarget.lineWidth = width;
        ctxTarget.beginPath();
        pts.forEach((pt, idx) => idx ? ctxTarget.lineTo(pt.x, pt.y) : ctxTarget.moveTo(pt.x, pt.y));
        ctxTarget.stroke();
        ctxTarget.strokeStyle = coreColor;
        ctxTarget.lineWidth = Math.max(2, Math.floor(width / 2.2));
        ctxTarget.stroke();
        ctxTarget.restore();
    };
    const drawSlashArc = (ctxTarget, cx, cy, angle, radius, p, outerColor, midColor, coreColor, thick = 14) => {
        const sweep = Math.PI * (0.55 + Math.min(1, p * 2.2) * 0.65);
        const fade = p < 0.55 ? 1 : Math.max(0, 1 - (p - 0.55) / 0.45);
        ctxTarget.save();
        ctxTarget.translate(cx, cy);
        ctxTarget.rotate(angle);
        ctxTarget.globalAlpha = fade;
        ctxTarget.lineCap = "square";
        const start = -sweep / 2;
        const end = start + sweep * Math.min(1, p * 2.6);
        ctxTarget.strokeStyle = outerColor;
        ctxTarget.lineWidth = thick;
        ctxTarget.beginPath();
        ctxTarget.arc(0, 0, radius, start, end);
        ctxTarget.stroke();
        ctxTarget.strokeStyle = midColor;
        ctxTarget.lineWidth = Math.max(4, thick * 0.6);
        ctxTarget.stroke();
        ctxTarget.strokeStyle = coreColor;
        ctxTarget.lineWidth = Math.max(2, thick * 0.28);
        ctxTarget.stroke();
        ctxTarget.restore();
    };
    const drawCrosshair = (ctxTarget, cx, cy, r, color, rot = 0, grid = 4) => {
        ctxTarget.save();
        ctxTarget.strokeStyle = color;
        ctxTarget.lineWidth = 3;
        drawRing(ctxTarget, cx, cy, r, r, 4, color, grid, 16, rot);
        for (let i = 0; i < 4; i++) {
            const a = rot + i * Math.PI / 2;
            const x1 = cx + Math.cos(a) * (r * 0.45);
            const y1 = cy + Math.sin(a) * (r * 0.45);
            const x2 = cx + Math.cos(a) * (r * 1.45);
            const y2 = cy + Math.sin(a) * (r * 1.45);
            ctxTarget.beginPath();
            ctxTarget.moveTo(x1, y1);
            ctxTarget.lineTo(x2, y2);
            ctxTarget.stroke();
        }
        ctxTarget.restore();
    };
    const triggerImpactFlash = (color = "#fff", duration = 120, maxAlpha = 0.42) => {
        addEffect(duration, p => {
            fx.save();
            fx.globalAlpha = maxAlpha * (1 - p);
            fx.fillStyle = color;
            fx.fillRect(0, 0, fxLayer.width, fxLayer.height);
            fx.restore();
        });
    };

    function ensureTick() {
        if (!tickRunning) {
            tickRunning = true;
            lastTickTime = performance.now();
            requestAnimationFrame(tick);
        }
    }

    function tick(now) {
        const dt = lastTickTime ? Math.min(80, Math.max(0, now - lastTickTime)) : 16;
        lastTickTime = now;
        const scaledDt = dt * gameSpeed();

        fx.clearRect(0, 0, fxLayer.width, fxLayer.height);
        effects = effects.filter(effect => {
            effect.elapsed += scaledDt;
            const p = effect.elapsed / effect.duration;
            if (p >= 1) return false;
            if (p >= 0) effect.paint(p);
            return true;
        });
        activeAttackSprites.forEach((info, unit) => {
            drawUnitSheetFrame(info.id, unit, info.frame);
        });
        if (effects.length || activeAttackSprites.size) {
            requestAnimationFrame(tick);
        } else {
            tickRunning = false;
            lastTickTime = 0;
        }
    }

    function addEffect(duration, paint) {
        effects.push({ elapsed: 0, duration, paint });
        ensureTick();
    }

    window.playHitReaction = unit => {
        const img = CHAR_IMAGES[unit.id]?.[unit.side];
        if (img && typeof img.animate === "function") {
            hitAnimations.get(img)?.cancel();
            const animation = img.animate([
                { offset: 0, translate: "0 0", filter: "none" },
                { offset: 0.16, translate: "0 -8px", filter: "brightness(0) invert(1)" },
                { offset: 0.44, translate: "0 -8px", filter: "brightness(0) invert(1)" },
                { offset: 1, translate: "0 0", filter: "none" }
            ], { duration: 230, easing: "ease-out" });
            hitAnimations.set(img, animation);
            animation.onfinish = () => {
                if (hitAnimations.get(img) === animation) hitAnimations.delete(img);
            };
        }

        const c = center(unit);
        addEffect(220, p => {
            for (let i = 0; i < 8; i++) {
                const angle = i * Math.PI / 4;
                const distance = 9 + p * 25;
                square(c.x + Math.cos(angle) * distance, c.y + Math.sin(angle) * distance, 5 - p * 2, "#fff");
            }
        });
    };

    function frameAtTime(t, durs) {
        let idx = 0, sum = durs[0];
        while (t >= sum && idx < durs.length - 1) sum += durs[++idx];
        return idx;
    }

    // Vẽ frame tấn công trực tiếp từ spritesheet 12 khung -> khớp chính xác tốc độ 1x/2x, không bao giờ cụt GIF!
    function drawUnitSheetFrame(id, unit, frameIndex) {
        const sheet = atkSheets[id];
        if (!sheet || !sheet.complete || !sheet.naturalWidth) return;
        const [px, py] = PIVOT[id];
        const drawW = 560 * SCALE;
        const drawH = 400 * SCALE;
        const dx = unit._dashX || 0;
        const dy = unit._dashY || 0;
        const left = unitX(unit) + dx + 28 - px * SCALE;
        const top = unitY(unit) + dy + FOOT_Y_OFFSET - py * SCALE;

        fx.save();
        fx.imageSmoothingEnabled = false;
        if (unit.side === "B") {
            const pivotWorldX = left + px * SCALE;
            fx.translate(pivotWorldX * 2, 0);
            fx.scale(-1, 1);
        }
        fx.drawImage(
            sheet,
            (frameIndex % 4) * 560, Math.floor(frameIndex / 4) * 400, 560, 400,
            left, top, drawW, drawH
        );
        fx.restore();
    }

    // Chạy đòn đánh 12 khung từ spritesheet (có thể kết hợp chạy vào cận chiến hoặc bắn xa)
    function playSpritesheetAttack(id, unit, strikeAtMs, onStrike) {
        return new Promise(resolve => {
            const run = generation;
            const sheet = atkSheets[id];
            const useSheet = sheet && sheet.complete && sheet.naturalWidth > 0;
            if (useSheet) {
                unit._hideImg = true;
                positionCharacterImages();
            }
            let elapsed = 0;
            let prev = performance.now();
            let struck = false;

            const step = now => {
                if (run !== generation) {
                    activeAttackSprites.delete(unit);
                    unit._hideImg = false;
                    positionCharacterImages();
                    resolve();
                    return;
                }
                elapsed += Math.min(80, Math.max(0, now - prev)) * gameSpeed();
                prev = now;

                if (!struck && elapsed >= strikeAtMs) {
                    struck = true;
                    if (onStrike) onStrike();
                }

                if (useSheet) {
                    const frame = frameAtTime(elapsed, ATK_FRAME_MS);
                    activeAttackSprites.set(unit, { id, frame });
                    ensureTick();
                }

                if (elapsed >= ATK_TOTAL_MS) {
                    activeAttackSprites.delete(unit);
                    unit._hideImg = false;
                    positionCharacterImages();
                    resolve();
                    return;
                }
                requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    // Chạy hoạt ảnh ULT dạng promise theo đồng hồ ảo dt * gameSpeed()
    function runUltTimeline(totalMs, onFrame) {
        return new Promise(resolve => {
            const run = generation;
            const ultId = ++activeUltId;
            let elapsed = 0;
            let prev = performance.now();
            ultStage.hidden = false;

            const step = now => {
                if (run !== generation || ultId !== activeUltId) {
                    resolve(false);
                    return;
                }
                elapsed += Math.min(80, Math.max(0, now - prev)) * gameSpeed();
                prev = now;

                if (elapsed >= totalMs) {
                    ultStage.hidden = true;
                    big.clearRect(0, 0, ultStage.width, ultStage.height);
                    resolve(true);
                    return;
                }
                onFrame(elapsed);
                requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    // Vòng hào quang ma thuật pixel dưới chân nhân vật
    function drawFootAura(targetCtx, cx, cy, rx, ry, progress, colors, grid = 6, withPillars = true) {
        const snap = v => Math.round(v / grid) * grid;
        const pulse = 0.92 + 0.14 * Math.sin(progress * Math.PI * 6);
        const arx = rx * pulse;
        const ary = ry * pulse;

        targetCtx.save();
        const steps = 28;
        for (let i = 0; i < steps; i++) {
            const a = (i / steps) * Math.PI * 2 + progress * 3.5;
            const px = snap(cx + Math.cos(a) * arx);
            const py = snap(cy + Math.sin(a) * ary);
            targetCtx.fillStyle = i % 2 === 0 ? colors.outer : colors.mid;
            targetCtx.fillRect(px - grid, py - grid / 2, grid * 2, grid);
        }
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2 - progress * 5.0;
            const px = snap(cx + Math.cos(a) * arx * 0.68);
            const py = snap(cy + Math.sin(a) * ary * 0.68);
            targetCtx.fillStyle = i % 2 === 0 ? colors.mid : colors.core;
            targetCtx.fillRect(px - grid / 2, py - grid / 2, grid, grid);
        }
        if (progress > 0.6) {
            const q = (progress - 0.6) / 0.4;
            const sr = 1 + q * 0.55;
            targetCtx.globalAlpha = Math.max(0, 1 - q);
            for (let i = 0; i < 20; i++) {
                const a = (i / 20) * Math.PI * 2;
                const px = snap(cx + Math.cos(a) * rx * sr);
                const py = snap(cy + Math.sin(a) * ry * sr);
                targetCtx.fillStyle = colors.core;
                targetCtx.fillRect(px - grid / 2, py - grid / 2, grid, grid);
            }
            targetCtx.globalAlpha = 1;
        }
        if (withPillars) {
            for (let i = 0; i < 10; i++) {
                const phase = (progress * 1.9 + i / 10) % 1;
                const a = i * (Math.PI * 2 / 10) + progress * 2.2;
                const px = snap(cx + Math.cos(a) * arx * 0.82);
                const py = snap(cy + Math.sin(a) * ary * 0.6 - phase * (rx * 1.65));
                const sz = i % 3 === 0 ? grid * 2 : grid;
                targetCtx.globalAlpha = Math.max(0, 1 - phase);
                targetCtx.fillStyle = i % 2 === 0 ? colors.core : colors.mid;
                targetCtx.fillRect(px - sz / 2, py - sz / 2, sz, sz);
            }
            targetCtx.globalAlpha = 1;
        }
        targetCtx.restore();
    }

    function triggerUnitAura(id, unit, duration = 2000) {
        const colors = ELEM_AURA[id] || ELEM_AURA.kairo;
        addEffect(duration, p => {
            drawFootAura(fx, unitX(unit) + 28, unitY(unit) + FOOT_Y_OFFSET, 30, 9, p, colors, 3, true);
        });
    }

    function drawCastFrame(id, side, frameIndex, progress = 0, alpha = 1) {
        const W = ultStage.width, H = ultStage.height;
        const sheet = sheets[id];
        const [px, py] = PIVOT[id];
        const colors = ELEM_AURA[id] || ELEM_AURA.kairo;
        const shakeX = progress > 0.68 ? Math.round(Math.sin(progress * 95) * 6) : 0;
        const footY = Math.round(H * 0.88);
        const destY = Math.round(footY - py * 1.2);

        drawSpeedLines(big, W, H, progress, colors.mid, 20, 6);
        if (progress > 0.72) {
            const q = (progress - 0.72) / 0.28;
            drawRing(big, W / 2, H * 0.56, 70 + q * 220, 42 + q * 95, 10, colors.core, 6, 24, progress * 3);
        }
        drawFootAura(big, W / 2 + shakeX, footY, 175, 42, progress, colors, 6, true);

        big.save();
        big.globalAlpha = alpha;
        big.imageSmoothingEnabled = false;
        if (side === "B") { big.translate(W, 0); big.scale(-1, 1); }
        const drawX = W / 2 - px * 1.2 + (side === "B" ? -shakeX : shakeX);
        if (sheet && sheet.complete && sheet.naturalWidth) {
            big.drawImage(
                sheet,
                (frameIndex % 4) * 560, Math.floor(frameIndex / 4) * 400, 560, 400,
                drawX, destY, 672, 480
            );
        } else {
            const fallback = CHAR_IMAGES[id] && CHAR_IMAGES[id][side];
            if (fallback && fallback.complete && fallback.naturalWidth) {
                big.drawImage(fallback, drawX, destY, fallback.naturalWidth * 1.2, fallback.naturalHeight * 1.2);
            }
        }
        big.restore();

        for (let i = 0; i < 8; i++) {
            const a = i * (Math.PI / 4) + 0.2 + progress * 3.0;
            if (Math.sin(a) <= 0.05) continue;
            pixel(W / 2 + Math.cos(a) * 162, footY + Math.sin(a) * 36, i % 2 === 0 ? 12 : 6, colors.core);
        }
    }

    // Nhào tới sát mục tiêu (Rik & Vex cận chiến) kết hợp spritesheet 12 khung khớp từng nhịp 1x/2x!
    function dashMeleeAttack(id, unit, target, duration, onStrike) {
        return new Promise(resolve => {
            const run = generation;
            const sheet = atkSheets[id];
            const useSheet = sheet && sheet.complete && sheet.naturalWidth > 0;
            if (useSheet) {
                unit._hideImg = true;
                positionCharacterImages();
            }
            const dir = unit.side === "A" ? 1 : -1;
            const destX = unitX(target) - dir * 38;
            const destY = unitY(target);
            const deltaX = destX - unitX(unit);
            const deltaY = destY - unitY(unit);
            const colors = ELEM_AURA[id] || ELEM_AURA.rik;
            let elapsed = 0;
            let prev = performance.now();
            let struck = false;

            const step = now => {
                if (run !== generation) {
                    activeAttackSprites.delete(unit);
                    unit._dashX = 0;
                    unit._dashY = 0;
                    unit._hideImg = false;
                    positionCharacterImages();
                    resolve();
                    return;
                }
                elapsed += Math.min(80, Math.max(0, now - prev)) * gameSpeed();
                prev = now;
                const p = Math.min(1, elapsed / duration);

                let move = 0;
                let hop = 0;
                let frame = 0;
                if (p < 0.34) {
                    const q = p / 0.34;
                    move = 1 - Math.pow(1 - q, 3);
                    hop = -Math.sin(q * Math.PI) * 16;
                    frame = Math.min(3, Math.floor(q * 4));
                } else if (p < 0.64) {
                    const q = (p - 0.34) / 0.30;
                    move = 1;
                    frame = 4 + Math.min(3, Math.floor(q * 4));
                    if (!struck && q >= 0.2) {
                        struck = true;
                        if (onStrike) onStrike();
                    }
                } else {
                    const q = (p - 0.64) / 0.36;
                    move = 1 - q * q;
                    hop = -Math.sin(q * Math.PI) * 12;
                    frame = 8 + Math.min(3, Math.floor(q * 4));
                }

                unit._dashX = deltaX * move;
                unit._dashY = deltaY * move + hop;
                positionCharacterImages();
                if (!useSheet) draw();

                if (useSheet) {
                    activeAttackSprites.set(unit, { id, frame });
                    ensureTick();
                }
                if (p < 0.34 || p > 0.64) {
                    const ux = unitX(unit) + unit._dashX + 28;
                    const uy = unitY(unit) + unit._dashY + 46;
                    addEffect(120, dp => {
                        square(ux - dir * 10, uy - dp * 6, 5, dp < 0.5 ? colors.mid : colors.outer);
                    });
                }

                if (p >= 1) {
                    activeAttackSprites.delete(unit);
                    unit._dashX = 0;
                    unit._dashY = 0;
                    unit._hideImg = false;
                    positionCharacterImages();
                    if (!useSheet) draw();
                    resolve();
                    return;
                }
                requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    // ===== 1. KAIRO (Lửa • Học viện • Hàng sau): Đánh thường + ULT BẮN XUYÊN HÀNG SAU =====
    animateKairoBasicAttack = async (unit, target) => {
        const run = generation;
        await playSpritesheetAttack("kairo", unit, 280);
        if (!target || run !== generation) return;
        const from = center(unit), to = center(target);
        from.x += unit.side === "A" ? 20 : -20;
        addEffect(260, p => {
            for (let i = 6; i >= 0; i--) {
                const q = Math.max(0, p - i * 0.05);
                const x = from.x + (to.x - from.x) * q;
                const y = from.y + (to.y - from.y) * q + Math.sin(q * 20 + i * 2) * i;
                square(x, y, 18 - i * 2, "#dc280a");
                square(x, y, Math.max(2, 12 - i * 2), "#ffa01e");
                if (i < 2) square(x, y, 6 - i * 2, "#fff6aa");
            }
        });
        await wait(260);
        if (run !== generation) return;
        addEffect(260, p => {
            for (let i = 0; i < 12; i++) {
                const a = i * Math.PI / 6, r = 5 + p * (i % 2 ? 30 : 20);
                square(to.x + Math.cos(a) * r, to.y + Math.sin(a) * r - p * 6, p < 0.5 ? 6 : 3, ["#fff6aa", "#ffa01e", "#dc280a"][i % 3]);
            }
        });
    };

    playKairoUltimate = async (unit, targets, onImpact, explicitTarget) => {
        const CAST_END = ULT_CAST_END, FLY_END = CAST_END + 520, BOOM_END = FLY_END + 960;
        const targetUnit = explicitTarget || targets.find(t => t.alive && !t.front) || targets.find(t => t.alive) || unit;
        const targetCenter = center(targetUnit);
        let impacted = false;

        kairoUltOverlay.hidden = true;
        kairoUltOverlay.classList.remove("impact");
        triggerUnitAura("kairo", unit, BOOM_END);

        const completed = await runUltTimeline(BOOM_END, t => {
            const W = ultStage.width, H = ultStage.height, dir = unit.side === "A" ? 1 : -1;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            const bgAlpha = t < FLY_END ? 0.66 : 0.66 * Math.max(0, 1 - (t - FLY_END) / 420);
            big.fillStyle = `rgba(28, 6, 4, ${bgAlpha})`;
            big.fillRect(0, 0, W, H);

            if (t < CAST_END) {
                const p = t / CAST_END;
                for (let i = 0; i < 24; i++) {
                    const q = (p * 1.8 + i / 24) % 1;
                    pixel(W / 2 + ((i * 73) % 320) - 160, H - q * H * 0.95, i % 3 === 0 ? 12 : 6, i % 2 === 0 ? "#ffa01e" : "#dc280a");
                }
                drawCastFrame("kairo", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
                drawCrosshair(big, targetCenter.x, targetCenter.y, 44 - p * 18, "#fde047", p * 4, 6);
            } else if (t < FLY_END) {
                const p = (t - CAST_END) / (FLY_END - CAST_END);
                const x = W / 2 + dir * (p - 0.5) * W * 1.12, y = H / 2;
                drawSpeedLines(big, W, H, p * 2, "#ffa01e", 22, 6);
                for (let i = 0; i < 56; i++) {
                    const back = (i * 29 % 380) + 16;
                    const py = y + Math.sin(i * 2.5 + p * 28) * (10 + back * 0.16);
                    pixel(x - dir * back, py, i % 4 === 0 ? 18 : (i % 2 === 0 ? 12 : 6),
                        i % 3 === 0 ? "#fff6aa" : (i % 2 === 0 ? "#ffa01e" : "#dc280a"));
                }
                disc(x, y, 84, "#7f1d1d");
                disc(x, y, 70, "#dc280a");
                disc(x, y, 52, "#ffa01e");
                disc(x, y, 30, "#fff6aa");
                drawRing(big, x, y, 98, 98, 8, "#fde047", 6, 16, p * 10);
                drawCrosshair(big, targetCenter.x, targetCenter.y, 26, "#ff5a4f", p * 8, 4);
            } else {
                if (!impacted) {
                    impacted = true;
                    onImpact();
                    triggerImpactFlash("#fde047", 150, 0.45);
                }
                const p = (t - FLY_END) / (BOOM_END - FLY_END);
                const c = targetCenter;
                const sx = Math.round(Math.sin(p * 65) * 10 * (1 - p));
                const sy = Math.round(Math.cos(p * 55) * 6 * (1 - p));
                big.save();
                big.translate(sx, sy);
                big.globalAlpha = Math.max(0, 1 - p * p);
                const pillarHalf = Math.round((54 * (1 - p * 0.62)) / 6) * 6;
                for (let py = c.y - 310; py <= c.y + 64; py += 6) {
                    big.fillStyle = "#991b1b";
                    big.fillRect(Math.round((c.x - pillarHalf - 18) / 6) * 6, Math.round(py / 6) * 6, (pillarHalf + 18) * 2, 6);
                    big.fillStyle = "#dc280a";
                    big.fillRect(Math.round((c.x - pillarHalf - 6) / 6) * 6, Math.round(py / 6) * 6, (pillarHalf + 6) * 2, 6);
                    big.fillStyle = "#ffa01e";
                    big.fillRect(Math.round((c.x - pillarHalf + 6) / 6) * 6, Math.round(py / 6) * 6, Math.max(6, (pillarHalf - 6) * 2), 6);
                    if (pillarHalf > 18) {
                        big.fillStyle = "#fff6aa";
                        big.fillRect(Math.round((c.x - pillarHalf + 18) / 6) * 6, Math.round(py / 6) * 6, (pillarHalf - 18) * 2, 6);
                    }
                }
                const r = Math.round(28 + p * 105);
                disc(c.x, c.y, r, "#dc280a");
                disc(c.x, c.y, Math.max(6, Math.round(r * 0.72)), "#ffa01e");
                disc(c.x, c.y, Math.max(6, Math.round(r * 0.44)), "#fff6aa");
                drawRing(big, c.x, c.y + 24, 30 + p * 130, 12 + p * 38, 10, "#fde047", 6, 26, p * 2);
                drawRing(big, c.x, c.y + 24, 18 + p * 95, 8 + p * 24, 6, "#fff6aa", 6, 18, -p * 3);
                for (let i = 0; i < 28; i++) {
                    const a = i * (Math.PI * 2 / 28) + p * 1.6;
                    const d = 18 + p * (85 + (i % 3) * 34);
                    pixel(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d - p * 28, i % 2 ? 12 : 6,
                        ["#fff6aa", "#ffa01e", "#dc280a"][i % 3]);
                }
                big.restore();
            }
        });
        if (completed && !impacted) onImpact();
    };

    // ===== 2. MINA (Lá • Học viện • Hàng sau): Đánh thường + ULT HỒI MÁU =====
    window.playMinaAttack = async (unit, target) => {
        const run = generation;
        await playSpritesheetAttack("mina", unit, 280);
        if (!target || run !== generation) return;
        const from = center(unit), to = center(target);
        from.x += unit.side === "A" ? 20 : -20;
        addEffect(260, p => {
            for (let i = 4; i >= 0; i--) {
                const q = Math.max(0, p - i * 0.06);
                const x = from.x + (to.x - from.x) * q;
                const y = from.y + (to.y - from.y) * q + Math.sin(q * 12 + i) * 3;
                square(x, y, 10 - i, "#14501e");
                square(x, y, Math.max(2, 7 - i), i ? "#5ad23c" : "#c8fa64");
            }
        });
        await wait(260);
        if (run !== generation) return;
        addEffect(220, p => {
            for (let i = 0; i < 8; i++) {
                const a = i * Math.PI / 4, r = 6 + p * 22;
                square(to.x + Math.cos(a) * r, to.y + Math.sin(a) * r, p < 0.6 ? 5 : 3, i % 2 ? "#5ad23c" : "#c8fa64");
            }
        });
    };

    window.playMinaUlt = async (unit, ally) => {
        const CAST_END = ULT_CAST_END, FLY_END = CAST_END + 480, BLOOM_END = FLY_END + 960;
        triggerUnitAura("mina", unit, BLOOM_END);
        await runUltTimeline(BLOOM_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const uc = center(unit), ac = center(ally);
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = `rgba(6, 22, 14, ${t < FLY_END ? 0.58 : 0.58 * Math.max(0, 1 - (t - FLY_END) / 360)})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                const p = t / CAST_END;
                drawCastFrame("mina", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
                for (let i = 0; i < 16; i++) {
                    const a = i * (Math.PI * 2 / 16) + p * 5;
                    const rx = 110 + Math.sin(p * Math.PI) * 35;
                    pixel(W / 2 + Math.cos(a) * rx, H * 0.62 - p * 90 + Math.sin(a) * 36, i % 2 ? 10 : 6, i % 3 === 0 ? "#f0ffc8" : "#5ad23c");
                }
            } else if (t < FLY_END) {
                const p = (t - CAST_END) / (FLY_END - CAST_END);
                const x = uc.x + (ac.x - uc.x) * p;
                const y = uc.y + (ac.y - uc.y) * p - Math.sin(p * Math.PI) * 95;
                for (let i = 0; i < 16; i++) {
                    const q = Math.max(0, p - i * 0.045);
                    const tx = uc.x + (ac.x - uc.x) * q;
                    const ty = uc.y + (ac.y - uc.y) * q - Math.sin(q * Math.PI) * 95;
                    pixel(tx, ty + Math.sin(i + p * 16) * 6, i < 5 ? 12 : 6, i % 2 ? "#c8fa64" : "#3caa46");
                }
                disc(x, y, 30, "#14501e");
                disc(x, y, 22, "#5ad23c");
                disc(x, y, 12, "#f0ffc8");
            } else {
                const p = (t - FLY_END) / (BLOOM_END - FLY_END);
                const c = ac;
                big.globalAlpha = Math.max(0, 1 - p * p);
                // Cột ánh sáng sinh mệnh từ trời rọi xuống đồng đội
                const beamW = Math.round((36 * (1 - p * 0.5)) / 6) * 6;
                big.fillStyle = "rgba(90, 210, 60, 0.35)";
                big.fillRect(Math.round((c.x - beamW) / 6) * 6, 0, beamW * 2, c.y + 40);
                big.fillStyle = "rgba(240, 255, 200, 0.55)";
                big.fillRect(Math.round((c.x - beamW * 0.45) / 6) * 6, 0, Math.round(beamW * 0.9), c.y + 40);
                // Đài hoa sen pixel nở rộ
                for (let i = 0; i < 8; i++) {
                    const a = i * (Math.PI / 4) + p * 1.4, r = 18 + p * 68;
                    disc(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * 0.55, 16, "#3caa46");
                    disc(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r * 0.55, 8, "#c8fa64");
                }
                drawRing(big, c.x, c.y + 24, 24 + p * 82, 10 + p * 26, 8, "#f0ffc8", 6, 20, p * 2);
                // Chữ thập hồi máu bay lên
                for (let i = 0; i < 14; i++) {
                    const q = (p * 1.35 + i / 14) % 1;
                    const x = c.x + ((i * 53) % 116) - 58, y = c.y + 44 - q * 130;
                    pixel(x, y, 6, "#f0ffc8");
                    if (i % 2 === 0) {
                        pixel(x - 6, y, 6, "#8ce650");
                        pixel(x + 6, y, 6, "#8ce650");
                        pixel(x, y - 6, 6, "#8ce650");
                        pixel(x, y + 6, 6, "#8ce650");
                    }
                }
                big.globalAlpha = 1;
            }
        });
    };

    // ===== 3. RIK (Đất • Dị thể • Cận chiến & Đỡ đòn): Nhào vào húc khiên + ULT KHIÊN ĐẤT & DẬM MẠNH =====
    window.playRikAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("rik", unit, target, 720, () => {
            const tc = center(target);
            addEffect(260, p => {
                for (let i = 0; i < 12; i++) {
                    const a = i * (Math.PI * 2 / 12), r = 8 + p * 34;
                    square(tc.x + Math.cos(a) * r, tc.y + Math.sin(a) * r + p * 6, p < 0.6 ? 7 : 4, i % 2 ? "#d4a359" : "#fef08a");
                }
            });
        });
    };

    window.playRikUlt = async (unit, target) => {
        const CAST_END = ULT_CAST_END;
        triggerUnitAura("rik", unit, CAST_END + 1000);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(26, 16, 6, 0.62)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("rik", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            drawRing(big, W / 2, H * 0.58, 120 + Math.sin(p * Math.PI) * 35, 58, 10, "#7dd3fc", 6, 12, p * 3);
            for (let i = 0; i < 8; i++) {
                const a = i * Math.PI / 4 + p * 4;
                pixel(W / 2 + Math.cos(a) * 150, H / 2 + Math.sin(a) * 68, 18, i % 2 ? "#fef08a" : "#d4a359");
            }
        });
        if (!completed) return;

        await dashMeleeAttack("rik", unit, target, 760, () => {
            const tc = center(target);
            triggerImpactFlash("#fef08a", 120, 0.32);
            // Vòng khiên pháo đài quay quanh Rik
            addEffect(950, p => {
                drawRing(fx, unitX(unit) + 28, unitY(unit) + 30, 36 + Math.sin(p * Math.PI) * 6, 36, 5, "#7dd3fc", 4, 8, p * 4);
                for (let i = 0; i < 6; i++) {
                    const a = i * Math.PI / 3 + p * 3.5;
                    square(unitX(unit) + 28 + Math.cos(a) * 38, unitY(unit) + 30 + Math.sin(a) * 38, 7, i % 2 ? "#fef08a" : "#7dd3fc");
                }
            });
            // Cọc đá địa chấn trồi lên + sóng xung kích mặt đất
            addEffect(480, p => {
                const fade = p < 0.65 ? 1 : (1 - p) / 0.35;
                fx.save();
                fx.globalAlpha = fade;
                drawRing(fx, tc.x, tc.y + 24, 18 + p * 90, 8 + p * 26, 6, "#d4a359", 4, 22, p);
                for (let i = -2; i <= 2; i++) {
                    const h = Math.round((44 - Math.abs(i) * 8) * Math.min(1, p * 3.2));
                    const sx = tc.x + i * 18;
                    fx.fillStyle = "#78350f";
                    fx.fillRect(sx - 7, tc.y + 28 - h, 14, h);
                    fx.fillStyle = "#d4a359";
                    fx.fillRect(sx - 5, tc.y + 28 - h, 10, Math.max(4, h - 6));
                    fx.fillStyle = "#fef08a";
                    fx.fillRect(sx - 2, tc.y + 28 - h, 4, 6);
                }
                fx.restore();
            });
        });
    };

    // ===== 4. SORA (Nước • Hội ngầm • Hàng sau): Đánh thường + ULT AOE 2 MỤC TIÊU & GIẢM ATK =====
    window.playSoraAttack = async (unit, target) => {
        const run = generation;
        await playSpritesheetAttack("sora", unit, 280);
        if (!target || run !== generation) return;
        const from = center(unit), to = center(target);
        from.x += unit.side === "A" ? 20 : -20;
        addEffect(250, p => {
            for (let i = 4; i >= 0; i--) {
                const q = Math.max(0, p - i * 0.06);
                const x = from.x + (to.x - from.x) * q;
                const y = from.y + (to.y - from.y) * q + Math.cos(q * 16 + i) * 4;
                square(x, y, 12 - i, "#1e3a8a");
                square(x, y, Math.max(3, 8 - i), i ? "#4da6ff" : "#e0f2fe");
            }
        });
        await wait(250);
        if (run !== generation) return;
        addEffect(220, p => {
            for (let i = 0; i < 10; i++) {
                const a = i * Math.PI / 5, r = 6 + p * 26;
                square(to.x + Math.cos(a) * r, to.y + Math.sin(a) * r, p < 0.6 ? 5 : 3, i % 2 ? "#4da6ff" : "#c084fc");
            }
        });
    };

    window.playSoraUlt = async (unit, targets) => {
        const CAST_END = ULT_CAST_END, FLY_END = CAST_END + 420, HIT_END = FLY_END + 860;
        const uc = center(unit);
        triggerUnitAura("sora", unit, HIT_END);
        await runUltTimeline(HIT_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            const alpha = t < FLY_END ? 0.62 : 0.62 * Math.max(0, 1 - (t - FLY_END) / 400);
            big.fillStyle = `rgba(8, 12, 36, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                const p = t / CAST_END;
                drawCastFrame("sora", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
                for (let i = 0; i < 18; i++) {
                    const a = i * (Math.PI * 2 / 18) + p * 6;
                    pixel(W / 2 + Math.cos(a) * 155, H / 2 + Math.sin(a) * 72, 12, i % 2 ? "#4da6ff" : "#c084fc");
                }
            } else if (t < FLY_END) {
                const p = (t - CAST_END) / (FLY_END - CAST_END);
                targets.forEach((tgt, idx) => {
                    const tc = center(tgt);
                    const curve = (idx === 0 ? -1 : 1) * Math.sin(p * Math.PI) * 70;
                    const x = uc.x + (tc.x - uc.x) * p;
                    const y = uc.y + (tc.y - uc.y) * p + curve;
                    drawLightning(big, uc.x, uc.y, x, y, 7, 16, "#4da6ff", "#e0f2fe", 10, 6);
                    disc(x, y, 22, "#c084fc");
                    disc(x, y, 12, "#e0f2fe");
                });
            } else {
                const p = (t - FLY_END) / (HIT_END - FLY_END);
                if (p < 0.08) triggerImpactFlash("#c084fc", 110, 0.3);
                big.globalAlpha = Math.max(0, 1 - p * p);
                targets.forEach(tgt => {
                    const c = center(tgt);
                    drawLightning(big, c.x, 0, c.x, c.y + 30, 9, 22, "#4da6ff", "#e0f2fe", 14, 6);
                    drawLightning(big, c.x - 16, 0, c.x + 8, c.y + 20, 7, 18, "#c084fc", "#f5d0fe", 8, 6);
                    drawRing(big, c.x, c.y + 24, 18 + p * 74, 8 + p * 22, 8, "#4da6ff", 6, 20, p * 4);
                    // Ký hiệu giảm ATK rơi xuống
                    const ay = c.y - 54 + p * 34;
                    pixel(c.x, ay, 12, "#c084fc");
                    pixel(c.x, ay + 12, 12, "#c084fc");
                    pixel(c.x - 12, ay + 6, 6, "#e9d5ff");
                    pixel(c.x + 12, ay + 6, 6, "#e9d5ff");
                });
                big.globalAlpha = 1;
            }
        });
    };

    // ===== 5. VEX (Lửa • Hội ngầm • Cận chiến sát thủ): Nhào vào chém + ULT TRẢM HÚT MÁU + TRÀN HÀNG SAU =====
    window.playVexAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("vex", unit, target, 660, () => {
            const tc = center(target);
            addEffect(240, p => {
                for (let i = -4; i <= 4; i++) {
                    const s = i * 6 * Math.min(1, p * 2.2);
                    square(tc.x + s, tc.y + s, Math.abs(i) < 2 ? 9 : 6, Math.abs(i) < 2 ? "#fff6aa" : "#ff5a4f");
                }
            });
        });
    };

    window.playVexUlt = async (unit, target, onImpact) => {
        const CAST_END = ULT_CAST_END;
        triggerUnitAura("vex", unit, CAST_END + 900);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(30, 6, 12, 0.62)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("vex", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            for (let i = 0; i < 16; i++) {
                const a = i * (Math.PI * 2 / 16) - p * 6;
                pixel(W / 2 + Math.cos(a) * 140, H / 2 + Math.sin(a) * 80, 12, i % 2 ? "#ff5a4f" : "#fde047");
            }
        });
        if (!completed) return;

        let impacted = false;
        await dashMeleeAttack("vex", unit, target, 740, () => {
            if (!impacted) { impacted = true; onImpact(); }
            triggerImpactFlash("#ff5a4f", 140, 0.42);
            const uc = center(unit), tc = center(target);
            // Chém chữ X hình lưỡi liềm khổng lồ
            addEffect(380, p => {
                drawSlashArc(fx, tc.x, tc.y, -Math.PI / 4, 52, p, "#7f1d1d", "#ff5a4f", "#fff6aa", 18);
                drawSlashArc(fx, tc.x, tc.y, Math.PI * 0.75, 52, p, "#581c87", "#c084fc", "#fff6aa", 16);
                drawRing(fx, tc.x, tc.y + 20, 14 + p * 68, 6 + p * 20, 5, "#fde047", 4, 18, p * 2);
            });
            // Hút máu: 10 quả cầu huyết khí bay vòng về Vex
            addEffect(520, p => {
                for (let i = 0; i < 10; i++) {
                    const r = Math.min(1, Math.max(0, p * 1.35 - i * 0.05));
                    const arc = (i % 2 ? 1 : -1) * Math.sin(r * Math.PI) * (24 + i * 3);
                    const ox = tc.x + (uc.x - tc.x) * r;
                    const oy = tc.y + (uc.y - tc.y) * r + arc;
                    square(ox, oy, i % 3 === 0 ? 10 : 7, i % 2 ? "#4cd97b" : "#ff5a4f");
                }
            });
        });
        if (!impacted) onImpact();
    };

    window.playVexExecute = async (deadFront, backTarget) => {
        const run = generation;
        const from = center(deadFront), to = center(backTarget);
        addEffect(280, p => {
            for (let i = 5; i >= 0; i--) {
                const q = Math.max(0, p - i * 0.06);
                const x = from.x + (to.x - from.x) * q;
                const y = from.y + (to.y - from.y) * q;
                square(x, y, 16 - i * 2, "#991b1b");
                square(x, y, Math.max(4, 10 - i * 2), i < 2 ? "#fde047" : "#ff5a4f");
            }
        });
        await wait(280);
        if (run !== generation) return;
        addEffect(240, p => {
            for (let i = 0; i < 12; i++) {
                const a = i * Math.PI / 6, r = 8 + p * 30;
                square(to.x + Math.cos(a) * r, to.y + Math.sin(a) * r, p < 0.6 ? 6 : 3, i % 2 ? "#ff5a4f" : "#fde047");
            }
        });
    };

    // ===== 6. LYRA (Nước • Học viện • Healer): Đánh thường xa + ULT HỒI MÁU CẢ ĐỘI =====
    window.playLyraAttack = async (unit, target) => {
        const run = generation;
        await playSpritesheetAttack("lyra", unit, 280);
        if (!target || run !== generation) return;
        const from = center(unit), to = center(target);
        from.x += unit.side === "A" ? 20 : -20;
        addEffect(250, p => {
            for (let i = 4; i >= 0; i--) {
                const q = Math.max(0, p - i * 0.06);
                const x = from.x + (to.x - from.x) * q;
                const y = from.y + (to.y - from.y) * q + Math.sin(q * 14 + i) * 3;
                square(x, y, 10 - i, "#1e3a8a");
                square(x, y, Math.max(3, 7 - i), i ? "#4da6ff" : "#e0f2fe");
            }
        });
        await wait(250);
    };

    window.playLyraUlt = async (unit, allies) => {
        const CAST_END = ULT_CAST_END, BLOOM_END = CAST_END + 960;
        triggerUnitAura("lyra", unit, BLOOM_END);
        await runUltTimeline(BLOOM_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            const alpha = t < CAST_END ? 0.54 : 0.54 * Math.max(0, 1 - (t - CAST_END) / 480);
            big.fillStyle = `rgba(4, 18, 38, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                const p = t / CAST_END;
                drawCastFrame("lyra", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
                for (let i = 0; i < 16; i++) {
                    const a = i * (Math.PI * 2 / 16) + p * 4;
                    pixel(W / 2 + Math.cos(a) * (115 + p * 35), H * 0.6 + Math.sin(a) * 44, 10, i % 2 ? "#4da6ff" : "#e0f2fe");
                }
            } else {
                const p = (t - CAST_END) / (BLOOM_END - CAST_END);
                big.globalAlpha = Math.max(0, 1 - p * p);
                // Làn sóng thủy triều thánh khiết quét qua toàn đội
                const waveX = unit.side === "A" ? W * 0.42 * (1 - p * 0.25) : W * (0.58 + p * 0.25);
                drawRing(big, waveX, H * 0.52, 40 + p * 260, 30 + p * 180, 10, "#4da6ff", 6, 32, p);
                allies.forEach(a => {
                    const c = center(a);
                    drawRing(big, c.x, c.y + 24, 18 + p * 54, 8 + p * 18, 6, "#e0f2fe", 6, 16, p * 2);
                    // Mưa ánh sao hồi phục rơi xuống từng đồng đội
                    for (let i = 0; i < 8; i++) {
                        const q = (p * 1.6 + i / 8) % 1;
                        const px = c.x + ((i * 23) % 44) - 22;
                        const py = c.y - 68 + q * 95;
                        pixel(px, py, i % 3 === 0 ? 8 : 6, i % 2 ? "#e0f2fe" : "#4cd97b");
                    }
                    // Chữ thập hồi máu nhỏ bay lên
                    pixel(c.x, c.y - p * 28, 6, "#bbf7d0");
                    pixel(c.x - 6, c.y - p * 28, 6, "#4cd97b");
                    pixel(c.x + 6, c.y - p * 28, 6, "#4cd97b");
                });
                big.globalAlpha = 1;
            }
        });
    };

    // ===== 7. BRAM (Lá • Dị thể • Tank cận chiến): Nhào vào đánh + ULT KHIÊN HÀNG TRƯỚC =====
    window.playBramAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("bram", unit, target, 720, () => {
            const tc = center(target);
            addEffect(260, p => {
                for (let i = 0; i < 12; i++) {
                    const a = i * (Math.PI * 2 / 12), r = 8 + p * 34;
                    square(tc.x + Math.cos(a) * r, tc.y + Math.sin(a) * r, p < 0.6 ? 7 : 4, i % 2 ? "#4cd97b" : "#fef08a");
                }
            });
        });
    };

    window.playBramUlt = async (unit, target, frontAllies) => {
        const CAST_END = ULT_CAST_END;
        triggerUnitAura("bram", unit, CAST_END + 850);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(8, 22, 12, 0.56)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("bram", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            for (let i = 0; i < 10; i++) {
                const a = i * (Math.PI * 2 / 10) + p * 4;
                pixel(W / 2 + Math.cos(a) * 145, H / 2 + Math.sin(a) * 65, 16, i % 2 ? "#4cd97b" : "#fef08a");
            }
        });
        if (!completed) return;

        await dashMeleeAttack("bram", unit, target, 760, () => {
            triggerImpactFlash("#4cd97b", 120, 0.3);
            const shields = frontAllies && frontAllies.length ? frontAllies : [unit];
            // Mạng dây leo kết nối khiên cho cả hàng trước
            if (shields.length >= 2) {
                const c0 = center(shields[0]), c1 = center(shields[shields.length - 1]);
                addEffect(900, p => {
                    drawLightning(fx, c0.x, c0.y, c1.x, c1.y, 7, 10, "#4cd97b", "#fef08a", 6, 4);
                });
            }
            shields.forEach(a => {
                addEffect(950, p => {
                    drawRing(fx, unitX(a) + 28, unitY(a) + 28, 34 + Math.sin(p * Math.PI) * 5, 34, 5, "#4cd97b", 4, 12, p * 3);
                    for (let i = 0; i < 6; i++) {
                        const ang = i * (Math.PI / 3) + p * 2.5;
                        square(unitX(a) + 28 + Math.cos(ang) * 35, unitY(a) + 28 + Math.sin(ang) * 35, 7, i % 2 ? "#bbf7d0" : "#fef08a");
                    }
                });
            });
            const tc = center(target);
            addEffect(380, p => {
                drawRing(fx, tc.x, tc.y + 22, 16 + p * 68, 8 + p * 20, 6, "#4cd97b", 4, 18, p * 2);
                for (let i = 0; i < 18; i++) {
                    const ang = i * (Math.PI * 2 / 18), d = 10 + p * 54;
                    square(tc.x + Math.cos(ang) * d, tc.y + Math.sin(ang) * d, p < 0.6 ? 8 : 4, i % 2 ? "#4cd97b" : "#d4a359");
                }
            });
        });
    };

    // ===== 8. NOX (Đất • Hội ngầm • Carry cận chiến): Nhào vào chém + ULT KHÓA MÁU THẤP =====
    window.playNoxAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("nox", unit, target, 660, () => {
            const tc = center(target);
            addEffect(240, p => {
                for (let i = -4; i <= 4; i++) {
                    const s = i * 6 * Math.min(1, p * 2.2);
                    square(tc.x + s, tc.y - s, Math.abs(i) < 2 ? 9 : 6, Math.abs(i) < 2 ? "#fef08a" : "#c084fc");
                }
            });
        });
    };

    window.playNoxUlt = async (unit, target, onImpact) => {
        const CAST_END = ULT_CAST_END;
        const tc0 = center(target);
        triggerUnitAura("nox", unit, CAST_END + 900);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(18, 8, 28, 0.68)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("nox", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            // Dấu ấn hành quyết xoay quanh mục tiêu máu thấp nhất
            drawCrosshair(big, tc0.x, tc0.y, 46 - p * 16, "#c084fc", -p * 5, 6);
            for (let i = 0; i < 16; i++) {
                const a = i * (Math.PI * 2 / 16) - p * 6;
                pixel(W / 2 + Math.cos(a) * 145, H / 2 + Math.sin(a) * 72, 12, i % 2 ? "#c084fc" : "#d4a359");
            }
        });
        if (!completed) return;
        let impacted = false;
        await dashMeleeAttack("nox", unit, target, 720, () => {
            if (!impacted) { impacted = true; if (onImpact) onImpact(); }
            triggerImpactFlash("#c084fc", 150, 0.45);
            const tc = center(target);
            addEffect(420, p => {
                drawSlashArc(fx, tc.x, tc.y, -Math.PI / 3, 56, p, "#4c1d95", "#c084fc", "#fef08a", 20);
                drawSlashArc(fx, tc.x, tc.y, Math.PI * 0.65, 56, p, "#78350f", "#d4a359", "#fef08a", 18);
                drawRing(fx, tc.x, tc.y + 18, 18 + p * 84, 8 + p * 26, 6, "#c084fc", 4, 22, -p * 3);
                for (let i = 0; i < 18; i++) {
                    const a = i * (Math.PI * 2 / 18) + p * 2, d = 10 + p * 56;
                    square(tc.x + Math.cos(a) * d, tc.y + Math.sin(a) * d, Math.max(3, 9 - p * 5), i % 2 ? "#c084fc" : "#fef08a");
                }
            });
        });
        if (!impacted && onImpact) onImpact();
    };

    // ===== 9. ZEPH (Lửa • Học viện • Controller): Đánh thường xa + ULT BÃO LỬA HÀNG SAU =====
    window.playZephAttack = async (unit, target) => {
        const run = generation;
        await playSpritesheetAttack("zeph", unit, 280);
        if (!target || run !== generation) return;
        const from = center(unit), to = center(target);
        from.x += unit.side === "A" ? 20 : -20;
        addEffect(250, p => {
            for (let i = 5; i >= 0; i--) {
                const q = Math.max(0, p - i * 0.05);
                const x = from.x + (to.x - from.x) * q;
                const y = from.y + (to.y - from.y) * q + Math.sin(q * 18 + i) * 3;
                square(x, y, 14 - i * 2, "#991b1b");
                square(x, y, Math.max(3, 10 - i * 2), i ? "#ff5a4f" : "#fde047");
            }
        });
        await wait(250);
    };

    window.playZephUlt = async (unit, targets) => {
        const CAST_END = ULT_CAST_END, RAIN_END = CAST_END + 420, HIT_END = RAIN_END + 680;
        triggerUnitAura("zeph", unit, HIT_END);
        await runUltTimeline(HIT_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const dir = unit.side === "A" ? 1 : -1;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            const alpha = t < RAIN_END ? 0.62 : 0.62 * Math.max(0, 1 - (t - RAIN_END) / 380);
            big.fillStyle = `rgba(34, 8, 4, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                const p = t / CAST_END;
                drawCastFrame("zeph", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
                for (let i = 0; i < 20; i++) {
                    const q = (p * 1.9 + i / 20) % 1;
                    pixel(W / 2 + ((i * 61) % 340) - 170, H - q * H, i % 3 ? 6 : 12, i % 2 ? "#ff5a4f" : "#fde047");
                }
            } else if (t < RAIN_END) {
                const p = (t - CAST_END) / (RAIN_END - CAST_END);
                targets.forEach((tgt, idx) => {
                    const tc = center(tgt);
                    const q = Math.min(1, Math.max(0, p * 1.25 - idx * 0.1));
                    const mx = tc.x - dir * 160 * (1 - q);
                    const my = -60 + (tc.y + 60) * q;
                    for (let i = 0; i < 10; i++) {
                        pixel(mx - dir * i * 14, my - i * 12, Math.max(6, 22 - i * 2), i < 3 ? "#fde047" : (i < 6 ? "#ff5a4f" : "#991b1b"));
                    }
                    disc(mx, my, 26, "#dc280a");
                    disc(mx, my, 14, "#fde047");
                });
            } else {
                const p = (t - RAIN_END) / (HIT_END - RAIN_END);
                if (p < 0.08) triggerImpactFlash("#ff5a4f", 120, 0.36);
                big.globalAlpha = Math.max(0, 1 - p * p);
                targets.forEach(tgt => {
                    const c = center(tgt);
                    disc(c.x, c.y, Math.round(20 + p * 58), "#dc280a");
                    disc(c.x, c.y, Math.round(12 + p * 34), "#ffa01e");
                    drawRing(big, c.x, c.y + 24, 18 + p * 78, 8 + p * 22, 8, "#fde047", 6, 18, p * 3);
                    for (let i = 0; i < 10; i++) {
                        const a = i * (Math.PI * 2 / 10) + p * 2.5;
                        const d = 14 + p * 52;
                        pixel(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d - p * 24, 10, i % 2 ? "#fde047" : "#ff5a4f");
                    }
                });
                big.globalAlpha = 1;
            }
        });
    };

    // ===== 10. KOR (Nước • Dị thể • Bruiser cận chiến): Nhào vào chém + ULT 2 NHỊP XUYÊN GIÁP =====
    window.playKorAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("kor", unit, target, 680, () => {
            const tc = center(target);
            addEffect(240, p => {
                for (let i = -4; i <= 4; i++) {
                    const s = i * 6 * Math.min(1, p * 2.2);
                    square(tc.x + s, tc.y + s, Math.abs(i) < 2 ? 9 : 6, Math.abs(i) < 2 ? "#e0f2fe" : "#2563eb");
                }
            });
        });
    };

    window.playKorUlt = async (unit, target, onStrike) => {
        const CAST_END = ULT_CAST_END;
        triggerUnitAura("kor", unit, CAST_END + 850);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(6, 14, 34, 0.60)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("kor", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            for (let i = 0; i < 14; i++) {
                const a = i * (Math.PI * 2 / 14) + p * 5;
                pixel(W / 2 + Math.cos(a) * 145, H / 2 + Math.sin(a) * 70, 12, i % 2 ? "#4da6ff" : "#e0f2fe");
            }
        });
        if (!completed) return;
        let impacted = false;
        await dashMeleeAttack("kor", unit, target, 760, () => {
            if (!impacted) { impacted = true; if (onStrike) onStrike(); }
            triggerImpactFlash("#4da6ff", 130, 0.36);
            const tc = center(target);
            // Nhịp 1: chém thủy áp xanh thẫm
            addEffect(360, p => {
                drawSlashArc(fx, tc.x, tc.y, -Math.PI / 5, 48, p, "#1e3a8a", "#4da6ff", "#e0f2fe", 16);
                drawRing(fx, tc.x, tc.y + 18, 12 + p * 58, 6 + p * 18, 5, "#4da6ff", 4, 16, p * 2);
            });
            // Nhịp 2: xuyên giáp vỡ mảnh vàng-trắng
            addEffect(480, p => {
                if (p < 0.22) return;
                const q = (p - 0.22) / 0.78;
                drawSlashArc(fx, tc.x, tc.y, Math.PI * 0.72, 54, q, "#2563eb", "#e0f2fe", "#fde047", 18);
                for (let i = 0; i < 12; i++) {
                    const a = i * (Math.PI / 6) + 0.2, d = 10 + q * 58;
                    square(tc.x + Math.cos(a) * d, tc.y + Math.sin(a) * d, Math.max(3, 9 - q * 5), i % 3 === 0 ? "#fde047" : "#e0f2fe");
                }
            });
        });
        if (!impacted && onStrike) onStrike();
    };

    window.playSylvaAttack = async (unit, target, onStrike) => {
        if (!target) return;
        await dashMeleeAttack("sylva", unit, target, 680, () => {
            if (onStrike) onStrike();
            const tc = center(target);
            addEffect(220, p => {
                for (let i = -4; i <= 4; i++) {
                    const offset = i * 7 * Math.min(1, p * 2.4);
                    square(tc.x + offset, tc.y - offset, Math.max(3, 8 - p * 4), i % 2 ? "#4cd97b" : "#f0ffc8");
                }
            });
        });
    };

    window.playSylvaUlt = async (unit, target, onStrike) => {
        const run = generation;
        const CAST_END = ULT_CAST_END;
        triggerUnitAura("sylva", unit, CAST_END + 850);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(8, 24, 12, 0.58)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("sylva", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            const targetCenter = center(target);
            const swirlScale = 1 - p * 0.22;
            for (let i = 0; i < 20; i++) {
                const angle = i * (Math.PI * 2 / 20) + p * 7;
                const radiusX = (36 + (i % 3) * 7) * swirlScale;
                const radiusY = (25 + (i % 4) * 4) * swirlScale;
                const x = targetCenter.x + Math.cos(angle) * radiusX;
                const y = targetCenter.y + Math.sin(angle) * radiusY;
                pixel(x, y, i % 4 === 0 ? 12 : 8, i % 2 ? "#4cd97b" : "#bbf7d0");
                pixel(x + Math.cos(angle + 0.8) * 6, y + Math.sin(angle + 0.8) * 5, 4, "#f0ffc8");
            }
            for (let i = 0; i < 12; i++) {
                const a = i * (Math.PI * 2 / 12) + p * 4;
                pixel(W / 2 + Math.cos(a) * 140, H / 2 + Math.sin(a) * 70, 10, i % 2 ? "#4cd97b" : "#bbf7d0");
            }
        });
        if (!completed || run !== generation || !target?.alive) return;

        for (let hit = 0; hit < 2 && target.alive; hit++) {
            await dashMeleeAttack("sylva", unit, target, 560, () => {
                if (run !== generation || !target.alive) return;
                if (onStrike) onStrike();
                triggerImpactFlash(hit === 0 ? "#4cd97b" : "#f0ffc8", 100, 0.28);
                const tc = center(target);
                const angle = hit === 0 ? -Math.PI / 5 : Math.PI * 0.72;
                addEffect(340, p => {
                    drawSlashArc(fx, tc.x, tc.y, angle, 50 + hit * 6, p, "#14501e", "#4cd97b", "#f0ffc8", 16);
                    drawRing(fx, tc.x, tc.y + 18, 12 + p * 60, 6 + p * 18, 5, "#bbf7d0", 4, 16, hit ? -p * 3 : p * 3);
                    for (let i = 0; i < 12; i++) {
                        const a = i * (Math.PI * 2 / 12) + 0.3;
                        const distance = 16 + p * 48;
                        square(
                            tc.x + Math.cos(a) * distance,
                            tc.y + Math.sin(a) * distance - p * 8,
                            Math.max(3, 9 - p * 5),
                            i % 2 ? "#4cd97b" : "#f0ffc8"
                        );
                    }
                });
            });
            if (run !== generation) return;
            if (hit === 0 && target.alive) {
                await wait(90);
                if (run !== generation) return;
            }
        }
    };

    // Vẽ cut-in ULT bằng pixel SPRITES cho các tướng mới chưa có spritesheet riêng
    function drawSpriteCastFrame(id, side, elem, progress = 0) {
        const W = ultStage.width, H = ultStage.height;
        const colors = ELEM_AURA[id] || ELEM_AURA.kairo;
        const footY = Math.round(H * 0.84);
        const shakeX = progress > 0.68 ? Math.round(Math.sin(progress * 95) * 6) : 0;
        drawSpeedLines(big, W, H, progress, colors.mid, 20, 6);
        if (progress > 0.72) {
            const q = (progress - 0.72) / 0.28;
            drawRing(big, W / 2, H * 0.56, 70 + q * 220, 42 + q * 95, 10, colors.core, 6, 24, progress * 3);
        }
        drawFootAura(big, W / 2 + shakeX, footY, 165, 38, progress, colors, 6, true);

        const loadedImg = CHAR_IMAGES[id]?.[side];
        if (loadedImg && loadedImg.complete && loadedImg.naturalWidth > 0) {
            const drawH = 380;
            const drawW = Math.round(loadedImg.naturalWidth * (drawH / loadedImg.naturalHeight));
            const bob = Math.round(Math.sin(progress * Math.PI * 3) * 8);
            const ox = Math.round(W / 2 - drawW / 2) + shakeX;
            const oy = Math.round(footY - drawH + 14) + bob;
            big.save();
            big.imageSmoothingEnabled = false;
            if (side === "B") {
                big.translate(W, 0);
                big.scale(-1, 1);
            }
            big.drawImage(loadedImg, ox, oy, drawW, drawH);
            big.restore();
            return;
        }

        const grid = SPRITES[id] || SPRITES.kairo;
        const scale = 18;
        const drawW = grid[0].length * scale;
        const drawH = grid.length * scale;
        const bob = Math.round(Math.sin(progress * Math.PI * 3) * 8);
        const ox = Math.round(W / 2 - drawW / 2) + shakeX;
        const oy = Math.round(footY - drawH + 18) + bob;
        const mainColor = ELEM_COLOR[elem] || colors.mid;
        const accentColor = ACCENT_COLOR[elem] || colors.core;

        big.save();
        if (side === "B") {
            big.translate(W, 0);
            big.scale(-1, 1);
        }
        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[r].length; c++) {
                const ch = grid[r][c];
                if (ch === ".") continue;
                big.fillStyle = ch === "A" ? accentColor : (ch === "E" ? "#0b0e14" : mainColor);
                big.fillRect(ox + c * scale, oy + r * scale, scale, scale);
            }
        }
        big.restore();
    }

    // ===== 12. PYRA (Lửa • Dị thể • Tank): Húc dung nham + ULT KHIÊN DUNG NHAM & THIÊU ĐỐT =====
    window.playPyraAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("pyra", unit, target, 620, () => {
            const tc = center(target);
            addEffect(260, p => {
                for (let i = 0; i < 12; i++) {
                    const a = i * (Math.PI / 6), r = 8 + p * 34;
                    square(tc.x + Math.cos(a) * r, tc.y + Math.sin(a) * r, p < 0.6 ? 7 : 4, i % 2 ? "#ea580c" : "#fde047");
                }
            });
        });
    };

    window.playPyraUlt = async (unit, target) => {
        const CAST_END = 900;
        triggerUnitAura("pyra", unit, CAST_END + 900);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.fillStyle = "rgba(38, 10, 4, 0.62)";
            big.fillRect(0, 0, W, H);
            drawSpriteCastFrame("pyra", unit.side, "Fire", p);
            for (let i = 0; i < 12; i++) {
                const a = i * (Math.PI / 6) + p * 4;
                pixel(W / 2 + Math.cos(a) * 145, H * 0.56 + Math.sin(a) * 68, 14, i % 2 ? "#ea580c" : "#fde047");
            }
        });
        if (!completed) return;
        await dashMeleeAttack("pyra", unit, target, 680, () => {
            triggerImpactFlash("#ea580c", 120, 0.35);
            const tc = center(target);
            addEffect(900, p => {
                drawRing(fx, unitX(unit) + 28, unitY(unit) + 28, 34 + Math.sin(p * Math.PI) * 6, 34, 5, "#ea580c", 4, 10, p * 4);
                for (let i = 0; i < 6; i++) {
                    const a = i * (Math.PI / 3) - p * 3.5;
                    square(unitX(unit) + 28 + Math.cos(a) * 36, unitY(unit) + 28 + Math.sin(a) * 36, 7, i % 2 ? "#fde047" : "#ff5a4f");
                }
            });
            addEffect(440, p => {
                drawRing(fx, tc.x, tc.y + 22, 16 + p * 76, 8 + p * 22, 6, "#ea580c", 4, 20, p * 2);
                for (let i = 0; i < 16; i++) {
                    const a = i * (Math.PI / 8) + p, d = 10 + p * 54;
                    square(tc.x + Math.cos(a) * d, tc.y + Math.sin(a) * d - p * 18, Math.max(3, 9 - p * 5), i % 2 ? "#fde047" : "#dc280a");
                }
            });
        });
    };

    // ===== 13. FERN (Lá • Học viện • Bruiser): Quét gai + ULT ĐÁNH 2 HÀNG TRƯỚC & HỒI HP =====
    window.playFernAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("fern", unit, target, 620, () => {
            const tc = center(target);
            addEffect(240, p => {
                drawSlashArc(fx, tc.x, tc.y, -Math.PI / 4, 40, p, "#14532d", "#22c55e", "#fef08a", 12);
            });
        });
    };

    window.playFernUlt = async (unit, targets) => {
        const CAST_END = 900, HIT_END = CAST_END + 620;
        triggerUnitAura("fern", unit, HIT_END);
        await runUltTimeline(HIT_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            const alpha = t < CAST_END ? 0.56 : 0.56 * Math.max(0, 1 - (t - CAST_END) / 380);
            big.fillStyle = `rgba(6, 26, 12, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                drawSpriteCastFrame("fern", unit.side, "Leaf", t / CAST_END);
            } else {
                const p = (t - CAST_END) / (HIT_END - CAST_END);
                if (p < 0.08) triggerImpactFlash("#22c55e", 110, 0.28);
                big.globalAlpha = Math.max(0, 1 - p * p);
                targets.forEach(tgt => {
                    const c = center(tgt);
                    drawSlashArc(big, c.x, c.y, -Math.PI / 5, 50, p, "#14532d", "#22c55e", "#fef08a", 16);
                    drawRing(big, c.x, c.y + 20, 14 + p * 66, 8 + p * 20, 6, "#4cd97b", 6, 16, p * 2);
                });
                const uc = center(unit);
                for (let i = 0; i < 8; i++) {
                    const q = (p * 1.4 + i / 8) % 1;
                    pixel(uc.x + ((i * 23) % 42) - 21, uc.y + 28 - q * 70, 6, i % 2 ? "#bbf7d0" : "#4cd97b");
                }
                big.globalAlpha = 1;
            }
        });
    };

    // ===== 14. TIDE (Nước • Hội ngầm • Carry): Bắn băng + ULT LAO BĂNG XUYÊN HÀNG SAU =====
    window.playTideAttack = async (unit, target) => {
        const run = generation;
        await playSpritesheetAttack("tide", unit, 280);
        if (!target || run !== generation) return;
        const from = center(unit), to = center(target);
        from.x += unit.side === "A" ? 20 : -20;
        addEffect(240, p => {
            for (let i = 4; i >= 0; i--) {
                const q = Math.max(0, p - i * 0.06);
                const x = from.x + (to.x - from.x) * q;
                const y = from.y + (to.y - from.y) * q;
                square(x, y, 12 - i * 2, i < 2 ? "#e0f2fe" : "#38bdf8");
            }
        });
        await wait(240);
        if (run !== generation) return;
        addEffect(220, p => {
            for (let i = 0; i < 10; i++) {
                const a = i * (Math.PI / 5), r = 6 + p * 26;
                square(to.x + Math.cos(a) * r, to.y + Math.sin(a) * r, p < 0.6 ? 6 : 3, i % 2 ? "#38bdf8" : "#e0f2fe");
            }
        });
    };

    window.playTideUlt = async (unit, target, onImpact) => {
        const CAST_END = 900, FLY_END = CAST_END + 360, HIT_END = FLY_END + 640;
        const uc = center(unit), tc = center(target);
        let impacted = false;
        triggerUnitAura("tide", unit, HIT_END);
        const completed = await runUltTimeline(HIT_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            const alpha = t < FLY_END ? 0.6 : 0.6 * Math.max(0, 1 - (t - FLY_END) / 380);
            big.fillStyle = `rgba(4, 18, 34, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                const p = t / CAST_END;
                drawSpriteCastFrame("tide", unit.side, "Water", p);
                drawCrosshair(big, tc.x, tc.y, 42 - p * 16, "#38bdf8", p * 5, 6);
            } else if (t < FLY_END) {
                const p = (t - CAST_END) / (FLY_END - CAST_END);
                const x = uc.x + (tc.x - uc.x) * p;
                const y = uc.y + (tc.y - uc.y) * p;
                drawLightning(big, uc.x, uc.y, x, y, 8, 12, "#0284c7", "#e0f2fe", 12, 6);
                disc(x, y, 22, "#38bdf8");
                disc(x, y, 12, "#e0f2fe");
            } else {
                if (!impacted) {
                    impacted = true;
                    if (onImpact) onImpact();
                    triggerImpactFlash("#38bdf8", 130, 0.36);
                }
                const p = (t - FLY_END) / (HIT_END - FLY_END);
                big.globalAlpha = Math.max(0, 1 - p * p);
                drawSlashArc(big, tc.x, tc.y, -Math.PI / 6, 56, p, "#0c4a6e", "#38bdf8", "#e0f2fe", 18);
                drawRing(big, tc.x, tc.y + 18, 18 + p * 82, 8 + p * 26, 6, "#e0f2fe", 6, 20, -p * 3);
                for (let i = 0; i < 14; i++) {
                    const a = i * (Math.PI * 2 / 14) + 0.2, d = 12 + p * 60;
                    pixel(tc.x + Math.cos(a) * d, tc.y + Math.sin(a) * d, i % 2 ? 10 : 6, i % 3 === 0 ? "#e0f2fe" : "#38bdf8");
                }
                big.globalAlpha = 1;
            }
        });
        if (completed && !impacted && onImpact) onImpact();
    };

    // ===== 15. CRAG (Đất • Học viện • Bruiser): Nện đá + ULT ĐỊA CHẤN XUYÊN GIÁP HÀNG TRƯỚC =====
    window.playCragAttack = async (unit, target) => {
        if (!target) return;
        await dashMeleeAttack("crag", unit, target, 660, () => {
            const tc = center(target);
            addEffect(260, p => {
                drawRing(fx, tc.x, tc.y + 18, 10 + p * 46, 6 + p * 16, 5, "#b45309", 4, 14, p);
            });
        });
    };

    window.playCragUlt = async (unit, targets) => {
        const CAST_END = 900, HIT_END = CAST_END + 680;
        triggerUnitAura("crag", unit, HIT_END);
        await runUltTimeline(HIT_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            const alpha = t < CAST_END ? 0.6 : 0.6 * Math.max(0, 1 - (t - CAST_END) / 380);
            big.fillStyle = `rgba(28, 16, 6, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                drawSpriteCastFrame("crag", unit.side, "Earth", t / CAST_END);
            } else {
                const p = (t - CAST_END) / (HIT_END - CAST_END);
                if (p < 0.08) triggerImpactFlash("#fde68a", 130, 0.34);
                big.globalAlpha = Math.max(0, 1 - p * p);
                targets.forEach(tgt => {
                    const c = center(tgt);
                    drawRing(big, c.x, c.y + 24, 20 + p * 84, 10 + p * 26, 8, "#d4a359", 6, 22, p * 2);
                    for (let i = -2; i <= 2; i++) {
                        const h = Math.round((54 - Math.abs(i) * 10) * Math.min(1, p * 3.0));
                        const sx = c.x + i * 18;
                        big.fillStyle = "#451a03";
                        big.fillRect(sx - 6, c.y + 28 - h, 12, h);
                        big.fillStyle = "#d4a359";
                        big.fillRect(sx - 4, c.y + 28 - h, 8, Math.max(4, h - 6));
                        big.fillStyle = "#fde68a";
                        big.fillRect(sx - 2, c.y + 28 - h, 4, 6);
                    }
                });
                big.globalAlpha = 1;
            }
        });
    };

    // ===== 16. TERRA (Đất • Dị thể • Healer/Support): Ném sỏi + ULT KHIÊN & HỒI 2 ĐỒNG ĐỘI =====
    window.playTerraAttack = async (unit, target) => {
        const run = generation;
        await playSpritesheetAttack("terra", unit, 280);
        if (!target || run !== generation) return;
        const from = center(unit), to = center(target);
        from.x += unit.side === "A" ? 18 : -18;
        addEffect(240, p => {
            const x = from.x + (to.x - from.x) * p;
            const y = from.y + (to.y - from.y) * p - Math.sin(p * Math.PI) * 32;
            square(x, y, 10, "#d4a359");
            square(x, y, 5, "#fef08a");
        });
        await wait(240);
    };

    window.playTerraUlt = async (unit, allies) => {
        const CAST_END = 900, BLOOM_END = CAST_END + 780;
        triggerUnitAura("terra", unit, BLOOM_END);
        await runUltTimeline(BLOOM_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            const alpha = t < CAST_END ? 0.54 : 0.54 * Math.max(0, 1 - (t - CAST_END) / 420);
            big.fillStyle = `rgba(22, 18, 8, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                drawSpriteCastFrame("terra", unit.side, "Earth", t / CAST_END);
            } else {
                const p = (t - CAST_END) / (BLOOM_END - CAST_END);
                big.globalAlpha = Math.max(0, 1 - p * p);
                allies.forEach(a => {
                    const c = center(a);
                    drawRing(big, c.x, c.y, 26 + p * 26, 26 + p * 26, 8, "#d4a359", 6, 14, p * 3);
                    drawRing(big, c.x, c.y + 24, 18 + p * 60, 8 + p * 20, 6, "#4cd97b", 6, 18, -p * 2);
                    for (let i = 0; i < 8; i++) {
                        const q = (p * 1.4 + i / 8) % 1;
                        pixel(c.x + ((i * 25) % 48) - 24, c.y + 28 - q * 76, 6, i % 2 ? "#bbf7d0" : "#fef08a");
                    }
                });
                big.globalAlpha = 1;
            }
        });
    };

    // ===== Reset toàn bộ hoạt ảnh & lớp vẽ =====
    const resetButton = document.getElementById("btnReset");
    const originalReset = resetButton.onclick;
    resetButton.onclick = () => {
        generation++;
        activeUltId++;
        effects = [];
        activeAttackSprites.clear();
        tickRunning = false;
        lastTickTime = 0;
        ultStage.hidden = true;
        kairoUltOverlay.hidden = true;
        kairoUltOverlay.classList.remove("impact");
        big.clearRect(0, 0, ultStage.width, ultStage.height);
        fx.clearRect(0, 0, fxLayer.width, fxLayer.height);
        [...teamA, ...teamB].forEach(u => { u._dashX = 0; u._dashY = 0; u._hideImg = false; });
        allCharIds.forEach(id => {
            if (CHAR_IMAGES[id].A) CHAR_IMAGES[id].A.src = CHAR_IMAGES[id].idle;
            if (CHAR_IMAGES[id].B) CHAR_IMAGES[id].B.src = CHAR_IMAGES[id].idle;
        });
        originalReset();
    };

    draw();
})();
