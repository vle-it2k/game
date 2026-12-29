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

    const SCALE = 1 / 6;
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
        sylva: [199, 365]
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
        sylva: { outer: "#14501e", mid: "#4cd97b", core: "#bbf7d0" }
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
        const uImg = new Image();
        uImg.src = CHAR_IMAGES[id].sheet;
        uImg.onload = () => { uImg.decode?.().catch(() => {}); };
        uImg.onerror = () => console.error("Thiếu ult spritesheet:", uImg.src);
        sheets[id] = uImg;

        const aImg = new Image();
        aImg.src = CHAR_IMAGES[id].atkSheet;
        aImg.onload = () => { aImg.decode?.().catch(() => {}); };
        aImg.onerror = () => console.error("Thiếu attack spritesheet:", aImg.src);
        atkSheets[id] = aImg;
    });

    const originalDrawSprite = drawSprite;
    drawSprite = (unit, x, y) => {
        const entry = CHAR_IMAGES[unit.id];
        const img = entry ? entry[unit.side] : null;
        if (img && unit.alive && img.dataset.ready) return;
        originalDrawSprite(unit, x, y);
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
        const shakeX = progress > 0.68 ? Math.round(Math.sin(progress * 90) * 5) : 0;
        const footY = Math.round(H * 0.88);
        const destY = Math.round(footY - py * 1.2);

        drawFootAura(big, W / 2 + shakeX, footY, 165, 40, progress, colors, 6, true);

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

        for (let i = 0; i < 6; i++) {
            const a = i * (Math.PI / 5) + 0.25 + progress * 2.5;
            if (Math.sin(a) <= 0.15) continue;
            pixel(W / 2 + Math.cos(a) * 155, footY + Math.sin(a) * 34, i % 2 === 0 ? 12 : 6, colors.core);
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
        const CAST_END = ULT_CAST_END, FLY_END = CAST_END + 500, BOOM_END = FLY_END + 880;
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
            const bgAlpha = t < FLY_END ? 0.62 : 0.62 * Math.max(0, 1 - (t - FLY_END) / 360);
            big.fillStyle = `rgba(26, 8, 6, ${bgAlpha})`;
            big.fillRect(0, 0, W, H);

            if (t < CAST_END) {
                const p = t / CAST_END;
                for (let i = 0; i < 18; i++) {
                    const q = (p * 1.6 + i / 18) % 1;
                    pixel(W / 2 + ((i * 73) % 280) - 140, H - q * H * 0.9, i % 3 === 0 ? 12 : 6, i % 2 === 0 ? "#ffa01e" : "#dc280a");
                }
                drawCastFrame("kairo", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            } else if (t < FLY_END) {
                const p = (t - CAST_END) / (FLY_END - CAST_END);
                const x = W / 2 + dir * (p - 0.5) * W * 1.05, y = H / 2;
                for (let i = 0; i < 48; i++) {
                    const back = (i * 31 % 320) + 18;
                    const py = y + Math.sin(i * 2.7 + p * 24) * (12 + back * 0.16);
                    pixel(x - dir * back, py, i % 4 === 0 ? 18 : (i % 2 === 0 ? 12 : 6),
                        i % 3 === 0 ? "#fff6aa" : (i % 2 === 0 ? "#ffa01e" : "#dc280a"));
                }
                disc(x, y, 78, "#991b1b");
                disc(x, y, 66, "#dc280a");
                disc(x, y, 48, "#ffa01e");
                disc(x, y, 28, "#fff6aa");
                for (let i = 0; i < 10; i++) {
                    const a = i * Math.PI / 5 + p * 12;
                    pixel(x + Math.cos(a) * 96, y + Math.sin(a) * 96, 18, i % 2 ? "#fde047" : "#ff5a4f");
                }
            } else {
                if (!impacted) { impacted = true; onImpact(); }
                const p = (t - FLY_END) / (BOOM_END - FLY_END);
                const c = targetCenter;
                big.globalAlpha = Math.max(0, 1 - p * p);
                const pillarHalf = Math.round((42 * (1 - p * 0.65)) / 6) * 6;
                for (let py = c.y - 260; py <= c.y + 60; py += 6) {
                    big.fillStyle = "#dc280a";
                    big.fillRect(Math.round((c.x - pillarHalf - 12) / 6) * 6, Math.round(py / 6) * 6, (pillarHalf + 12) * 2, 6);
                    big.fillStyle = "#ffa01e";
                    big.fillRect(Math.round((c.x - pillarHalf) / 6) * 6, Math.round(py / 6) * 6, pillarHalf * 2, 6);
                    if (pillarHalf > 12) {
                        big.fillStyle = "#fff6aa";
                        big.fillRect(Math.round((c.x - pillarHalf + 12) / 6) * 6, Math.round(py / 6) * 6, (pillarHalf - 12) * 2, 6);
                    }
                }
                const r = Math.round(24 + p * 90);
                disc(c.x, c.y, r, "#dc280a");
                disc(c.x, c.y, Math.max(6, Math.round(r * 0.72)), "#ffa01e");
                disc(c.x, c.y, Math.max(6, Math.round(r * 0.44)), "#fff6aa");
                for (let i = 0; i < 20; i++) {
                    const a = i * (Math.PI * 2 / 20) + p * 1.4;
                    const d = 18 + p * (75 + (i % 3) * 28);
                    pixel(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d - p * 20, i % 2 ? 12 : 6,
                        ["#fff6aa", "#ffa01e", "#dc280a"][i % 3]);
                }
                big.globalAlpha = 1;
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
        const CAST_END = ULT_CAST_END, FLY_END = CAST_END + 520, BLOOM_END = FLY_END + 880;
        triggerUnitAura("mina", unit, BLOOM_END);
        await runUltTimeline(BLOOM_END, t => {
            const W = ultStage.width, H = ultStage.height, dir = unit.side === "A" ? 1 : -1;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = `rgba(6, 20, 14, ${t < FLY_END ? 0.6 : 0.6 * Math.max(0, 1 - (t - FLY_END) / 300)})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                drawCastFrame("mina", unit.side, frameAtTime(t, ULT_FRAME_MS), t / CAST_END);
            } else if (t < FLY_END) {
                const p = (t - CAST_END) / (FLY_END - CAST_END);
                const x = W / 2 + dir * (p - 0.5) * W * 0.9, y = H / 2;
                for (let i = 0; i < 40; i++) {
                    const back = (i * 37 % 260) + 30;
                    pixel(x - dir * back, y + Math.sin(i * 2.4 + p * 18) * (20 + back * 0.2), i % 3 ? 6 : 12, i % 2 ? "#5ad23c" : "#c8fa64");
                }
                disc(x, y, 78, "#14501e");
                disc(x, y, 66, "#3caa46");
                disc(x, y, 48, "#8ce650");
                disc(x, y, 27, "#f0ffc8");
                for (let i = 0; i < 10; i++) {
                    const a = i * Math.PI / 5 + p * 9;
                    pixel(x + Math.cos(a) * 96, y + Math.sin(a) * 96, 18, "#c8fa64");
                }
            } else {
                const p = (t - FLY_END) / (BLOOM_END - FLY_END);
                const c = center(ally);
                big.globalAlpha = 1 - p * p;
                for (let i = 0; i < 6; i++) {
                    const a = i * Math.PI / 3 + p * 1.5, r = 20 + p * 70;
                    disc(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r, 18, "#3caa46");
                    disc(c.x + Math.cos(a) * r, c.y + Math.sin(a) * r, 9, "#c8fa64");
                }
                for (let i = 0; i < 24; i++) {
                    const q = (p * 1.3 + i / 24) % 1;
                    const x = c.x + ((i * 53) % 121) - 60, y = c.y + 50 - q * 130;
                    pixel(x, y, 6, "#f0ffc8");
                    if (i % 3 === 0) { pixel(x - 6, y, 6, "#8ce650"); pixel(x + 6, y, 6, "#8ce650"); pixel(x, y - 6, 6, "#8ce650"); pixel(x, y + 6, 6, "#8ce650"); }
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
        triggerUnitAura("rik", unit, CAST_END + 900);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(24, 16, 8, 0.58)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("rik", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            for (let i = 0; i < 8; i++) {
                const a = i * Math.PI / 4 + p * 4;
                pixel(W / 2 + Math.cos(a) * 145, H / 2 + Math.sin(a) * 65, 18, i % 2 ? "#fef08a" : "#7dd3fc");
            }
        });
        if (!completed) return;

        await dashMeleeAttack("rik", unit, target, 760, () => {
            const tc = center(target);
            addEffect(900, p => {
                for (let i = 0; i < 12; i++) {
                    const a = i * Math.PI / 6, r = 34 + Math.sin(p * Math.PI) * 8;
                    square(unitX(unit) + 28 + Math.cos(a) * r, unitY(unit) + 28 + Math.sin(a) * r, 6, i % 2 ? "#7dd3fc" : "#fef08a");
                }
            });
            addEffect(360, p => {
                for (let i = 0; i < 18; i++) {
                    const a = i * (Math.PI * 2 / 18), d = 10 + p * 54;
                    square(tc.x + Math.cos(a) * d, tc.y + Math.sin(a) * d, p < 0.6 ? 9 : 5, i % 3 === 0 ? "#451a03" : (i % 2 ? "#d4a359" : "#fef08a"));
                }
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
        const CAST_END = ULT_CAST_END, FLY_END = CAST_END + 480, HIT_END = FLY_END + 780;
        triggerUnitAura("sora", unit, HIT_END);
        await runUltTimeline(HIT_END, t => {
            const W = ultStage.width, H = ultStage.height, dir = unit.side === "A" ? 1 : -1;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            const alpha = t < FLY_END ? 0.6 : 0.6 * Math.max(0, 1 - (t - FLY_END) / 360);
            big.fillStyle = `rgba(8, 14, 34, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                const p = t / CAST_END;
                drawCastFrame("sora", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
                for (let i = 0; i < 14; i++) {
                    const a = i * (Math.PI * 2 / 14) + p * 5;
                    pixel(W / 2 + Math.cos(a) * 150, H / 2 + Math.sin(a) * 70, 12, i % 2 ? "#4da6ff" : "#c084fc");
                }
            } else if (t < FLY_END) {
                const p = (t - CAST_END) / (FLY_END - CAST_END);
                const x = W / 2 + dir * (p - 0.5) * W * 0.95, y = H / 2;
                for (let i = 0; i < 36; i++) {
                    const back = (i * 29 % 260) + 20;
                    pixel(x - dir * back, y + Math.sin(i * 2.1 + p * 18) * 32, i % 3 ? 6 : 12, i % 2 ? "#4da6ff" : "#c084fc");
                }
                disc(x, y, 72, "#1e3a8a");
                disc(x, y, 56, "#4da6ff");
                disc(x, y, 36, "#c084fc");
                disc(x, y, 18, "#e0f2fe");
            } else {
                const p = (t - FLY_END) / (HIT_END - FLY_END);
                big.globalAlpha = Math.max(0, 1 - p * p);
                targets.forEach(tgt => {
                    const c = center(tgt);
                    const h = Math.round(p * 140);
                    for (let dy = 0; dy <= h; dy += 6) {
                        const hw = Math.round((24 * (1 - p * 0.5)) / 6) * 6;
                        big.fillStyle = "#4da6ff";
                        big.fillRect(Math.round((c.x - hw) / 6) * 6, Math.round((c.y + 36 - dy) / 6) * 6, hw * 2, 6);
                        if (hw > 6) {
                            big.fillStyle = "#e0f2fe";
                            big.fillRect(Math.round((c.x - hw + 6) / 6) * 6, Math.round((c.y + 36 - dy) / 6) * 6, (hw - 6) * 2, 6);
                        }
                    }
                    const ay = c.y - 42 + p * 26;
                    pixel(c.x, ay, 12, "#c084fc");
                    pixel(c.x - 12, ay - 12, 6, "#c084fc");
                    pixel(c.x + 12, ay - 12, 6, "#c084fc");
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
        await dashMeleeAttack("vex", unit, target, 720, () => {
            if (!impacted) { impacted = true; onImpact(); }
            const uc = center(unit), tc = center(target);
            addEffect(340, p => {
                for (let i = -7; i <= 7; i++) {
                    const s = i * 8 * Math.min(1, p * 2.4);
                    square(tc.x + s, tc.y + s, Math.abs(i) < 2 ? 12 : 8, Math.abs(i) < 2 ? "#fff6aa" : "#ff5a4f");
                    square(tc.x + s, tc.y - s, Math.abs(i) < 2 ? 12 : 8, Math.abs(i) < 2 ? "#fff6aa" : "#c084fc");
                }
            });
            addEffect(420, p => {
                for (let i = 0; i < 6; i++) {
                    const r = Math.min(1, Math.max(0, p * 1.4 - i * 0.08));
                    const ox = tc.x + (uc.x - tc.x) * r;
                    const oy = tc.y + (uc.y - tc.y) * r - Math.sin(r * Math.PI) * 28;
                    square(ox, oy, 8, i % 2 ? "#4cd97b" : "#ff5a4f");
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
        const CAST_END = ULT_CAST_END, BLOOM_END = CAST_END + 760;
        triggerUnitAura("lyra", unit, BLOOM_END);
        await runUltTimeline(BLOOM_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            const alpha = t < CAST_END ? 0.52 : 0.52 * Math.max(0, 1 - (t - CAST_END) / 400);
            big.fillStyle = `rgba(6, 18, 34, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                drawCastFrame("lyra", unit.side, frameAtTime(t, ULT_FRAME_MS), t / CAST_END);
            } else {
                const p = (t - CAST_END) / (BLOOM_END - CAST_END);
                big.globalAlpha = Math.max(0, 1 - p * p);
                allies.forEach(a => {
                    const c = center(a);
                    disc(c.x, c.y, Math.round(14 + p * 36), "#4da6ff");
                    for (let i = 0; i < 6; i++) {
                        const q = (p * 1.4 + i / 6) % 1;
                        pixel(c.x + ((i * 29) % 48) - 24, c.y + 26 - q * 70, 6, i % 2 ? "#e0f2fe" : "#4cd97b");
                    }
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

        await dashMeleeAttack("bram", unit, target, 740, () => {
            (frontAllies || [unit]).forEach(a => {
                addEffect(850, p => {
                    for (let i = 0; i < 10; i++) {
                        const ang = i * (Math.PI * 2 / 10) + p * 2;
                        const r = 32 + Math.sin(p * Math.PI) * 6;
                        square(unitX(a) + 28 + Math.cos(ang) * r, unitY(a) + 28 + Math.sin(ang) * r, 6, i % 2 ? "#4cd97b" : "#fef08a");
                    }
                });
            });
            const tc = center(target);
            addEffect(320, p => {
                for (let i = 0; i < 16; i++) {
                    const ang = i * (Math.PI * 2 / 16), d = 10 + p * 48;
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
        triggerUnitAura("nox", unit, CAST_END + 850);
        const completed = await runUltTimeline(CAST_END, t => {
            const W = ultStage.width, H = ultStage.height;
            const p = t / CAST_END;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            big.fillStyle = "rgba(18, 12, 24, 0.62)";
            big.fillRect(0, 0, W, H);
            drawCastFrame("nox", unit.side, frameAtTime(t, ULT_FRAME_MS), p);
            for (let i = 0; i < 14; i++) {
                const a = i * (Math.PI * 2 / 14) - p * 6;
                pixel(W / 2 + Math.cos(a) * 140, H / 2 + Math.sin(a) * 70, 12, i % 2 ? "#c084fc" : "#d4a359");
            }
        });
        if (!completed) return;
        let impacted = false;
        await dashMeleeAttack("nox", unit, target, 700, () => {
            if (!impacted) { impacted = true; if (onImpact) onImpact(); }
            const tc = center(target);
            addEffect(340, p => {
                for (let i = -6; i <= 6; i++) {
                    const s = i * 8 * Math.min(1, p * 2.4);
                    square(tc.x + s, tc.y + s, Math.abs(i) < 2 ? 12 : 7, i % 2 ? "#c084fc" : "#fef08a");
                    square(tc.x + s, tc.y - s, Math.abs(i) < 2 ? 12 : 7, i % 2 ? "#d4a359" : "#fef08a");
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
        const CAST_END = ULT_CAST_END, HIT_END = CAST_END + 760;
        triggerUnitAura("zeph", unit, HIT_END);
        await runUltTimeline(HIT_END, t => {
            const W = ultStage.width, H = ultStage.height;
            big.clearRect(0, 0, W, H);
            big.imageSmoothingEnabled = false;
            const alpha = t < CAST_END ? 0.58 : 0.58 * Math.max(0, 1 - (t - CAST_END) / 380);
            big.fillStyle = `rgba(30, 8, 6, ${alpha})`;
            big.fillRect(0, 0, W, H);
            if (t < CAST_END) {
                drawCastFrame("zeph", unit.side, frameAtTime(t, ULT_FRAME_MS), t / CAST_END);
            } else {
                const p = (t - CAST_END) / (HIT_END - CAST_END);
                big.globalAlpha = Math.max(0, 1 - p * p);
                targets.forEach(tgt => {
                    const c = center(tgt);
                    disc(c.x, c.y, Math.round(18 + p * 54), "#dc280a");
                    disc(c.x, c.y, Math.round(10 + p * 30), "#ffa01e");
                    for (let i = 0; i < 8; i++) {
                        const a = i * (Math.PI / 4) + p * 2;
                        const d = 14 + p * 44;
                        pixel(c.x + Math.cos(a) * d, c.y + Math.sin(a) * d - p * 16, 10, i % 2 ? "#fde047" : "#ff5a4f");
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
        await dashMeleeAttack("kor", unit, target, 720, () => {
            if (!impacted) { impacted = true; if (onStrike) onStrike(); }
            const tc = center(target);
            addEffect(340, p => {
                for (let i = -6; i <= 6; i++) {
                    const s = i * 8 * Math.min(1, p * 2.4);
                    square(tc.x + s, tc.y + s, Math.abs(i) < 2 ? 11 : 7, i % 2 ? "#4da6ff" : "#e0f2fe");
                    square(tc.x + s, tc.y - s, Math.abs(i) < 2 ? 11 : 7, i % 2 ? "#2563eb" : "#fde047");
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
                const tc = center(target);
                addEffect(300, p => {
                    const fade = p < 0.68 ? 1 : (1 - p) / 0.32;
                    fx.save();
                    fx.globalAlpha = fade;
                    fx.lineCap = "square";
                    fx.lineWidth = 12;
                    fx.strokeStyle = "#14501e";
                    fx.beginPath();
                    fx.moveTo(tc.x - 38, tc.y + 28);
                    fx.lineTo(tc.x + 38, tc.y - 28);
                    fx.stroke();
                    fx.lineWidth = 6;
                    fx.strokeStyle = "#f0ffc8";
                    fx.beginPath();
                    fx.moveTo(tc.x - 35, tc.y + 24);
                    fx.lineTo(tc.x + 35, tc.y - 24);
                    fx.stroke();
                    fx.lineWidth = 4;
                    fx.strokeStyle = "#4cd97b";
                    fx.beginPath();
                    fx.moveTo(tc.x - 26, tc.y + 34);
                    fx.lineTo(tc.x + 32, tc.y - 14);
                    fx.stroke();
                    fx.restore();

                    for (let i = 0; i < 10; i++) {
                        const angle = i * (Math.PI * 2 / 10) + 0.3;
                        const distance = 16 + p * 42;
                        square(
                            tc.x + Math.cos(angle) * distance,
                            tc.y + Math.sin(angle) * distance,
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
