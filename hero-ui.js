// Màn Nhân vật: thông tin bên trái, tranh lớn ở giữa, bộ lọc bên phải, dải tướng bên dưới. Nạp SAU v1.js.
(() => {
    const S = "#heroGalleryScreen";
    const style = document.createElement("style");
    style.textContent = `
    ${S} .hero-gallery-body{display:grid;grid-template-columns:minmax(0,1fr) 170px;grid-template-rows:minmax(0,1fr) auto;gap:10px;padding:10px 16px;overflow:hidden;min-height:0}
    ${S} #heroDetailPanel{grid-area:1/1;display:grid;grid-template-columns:minmax(230px,340px) minmax(0,1fr);grid-template-rows:minmax(0,1fr);padding:0;gap:0;overflow:hidden;min-height:0;
        background:radial-gradient(ellipse at 68% 65%,color-mix(in srgb,var(--elem,#4da6ff) 42%,transparent),transparent 58%),#111724}
    ${S} .hx-info{display:flex;flex-direction:column;gap:10px;padding:14px;overflow-y:auto;background:#0a0e17d9;border-right:2px solid var(--elem,#2a344b)}
    ${S} .hx-info>*{flex-shrink:0}
    ${S} #heroDetailPreviewSlot{min-height:0;border:0;background:none;padding:8px}
    ${S} #heroDetailPreviewSlot img,${S} #heroDetailPreviewSlot canvas{flex:1;width:100%;height:100%;min-height:0;object-fit:contain}
    ${S} .hx-locked img{filter:grayscale(1) brightness(.55)}
    ${S} .hx-plate{text-align:center;font:700 26px "Alegreya SC",serif;text-shadow:0 2px 4px #000}
    ${S} .hx-plate b{display:block;color:#ffd23f;letter-spacing:4px}
    ${S} .hx-side{grid-area:1/2;display:flex;flex-direction:column;flex-wrap:nowrap;gap:12px;padding:0;overflow-y:auto;background:none;border:0}
    ${S} .hx-side .filter-group{flex-direction:column;align-items:stretch}
    ${S} .hx-side>*,${S} .hx-side button{flex-shrink:0}
    ${S} #heroGalleryGrid{grid-area:2/1/3/3;display:flex;gap:6px;overflow:auto hidden;padding:6px;background:#0a0e17;border-top:2px solid #ffd23f}
    ${S} .gallery-card{flex:0 0 96px;padding:5px;gap:2px;border-radius:4px}
    ${S} .gallery-card.selected{border:2px solid #ffd23f;background:#2a2718}
    ${S} .gallery-card-meta{display:none}
    ${S} .team-bar{display:none;grid-area:1/1;z-index:3;align-content:start;overflow-y:auto;padding:10px;background:#0c1018f5;min-height:0}
    ${S} .hx-teams .team-bar{display:grid}
    @media (max-width:760px){
        ${S} .hero-gallery-body{display:flex;flex-direction:column;overflow-y:auto}
        ${S} .hx-side{order:-1;flex:none}
        ${S} .hx-side .filter-group{flex-direction:row}
        ${S} #heroDetailPanel{display:flex;flex-direction:column;flex:none;overflow:visible}
        ${S} #heroDetailPreviewSlot{order:-1;height:300px}
        ${S} .hx-info{overflow:visible}
        ${S} #heroGalleryGrid,${S} .team-bar{flex:none}
    }`;
    document.head.appendChild(style);

    const body = heroGalleryScreen.querySelector(".hero-gallery-body");
    const side = heroGalleryScreen.querySelector(".hero-gallery-filters");
    side.classList.add("hx-side");
    body.append(side, teamBar);

    const teams = document.createElement("button");
    teams.type = "button";
    teams.className = "filter-chip";
    teams.textContent = "👥 Đội hình";
    side.prepend(teams);

    // tranh lớn lấy từ nv.png trong thư mục của từng tướng
    const detail = renderHeroDetail;
    renderHeroDetail = function (hero) {
        detail(hero);
        const slot = heroDetailPanel.querySelector("#heroDetailPreviewSlot");
        if (!hero || !slot) return;
        heroDetailPanel.style.setProperty("--elem", ELEM_COLOR[hero.elem]);

        const info = document.createElement("div");
        info.className = "hx-info";
        info.append(...[...heroDetailPanel.children].filter(el => el !== slot));
        heroDetailPanel.append(info, slot);

        const img = slot.querySelector("img");
        const base = HERO_PORTRAITS[hero.id];
        if (img && base) {
            const file = hero.id === "terra" ? "nv_f8b5bd.png" : "nv.png";
            img.onerror = () => { img.onerror = null; img.src = base; };
            img.src = base.slice(0, base.lastIndexOf("/") + 1) + file;
        }
        slot.classList.toggle("hx-locked", !ownedHeroIds.has(hero.id));

        const plate = document.createElement("div");
        plate.className = "hx-plate";
        const stars = document.createElement("b");
        stars.textContent = "★".repeat(hero.stars || 0) + "☆".repeat(5 - (hero.stars || 0));
        plate.append(stars, hero.name);
        slot.appendChild(plate);
    };

    // giữ vị trí cuộn của dải tướng khi chọn, và cho cuộn bằng con lăn
    const gallery = renderHeroGallery;
    renderHeroGallery = function () {
        const x = heroGalleryGrid.scrollLeft;
        gallery();
        heroGalleryGrid.scrollLeft = x;
    };
    heroGalleryGrid.addEventListener("wheel", e => {
        if (innerWidth > 760 && e.deltaY) { e.preventDefault(); heroGalleryGrid.scrollLeft += e.deltaY; }
    }, { passive: false });

    // ---- Màn đội hình ----
    const css = document.createElement("style");
    css.textContent = `
    ${S} .hero-gallery-body{position:relative}
    ${S} .ln{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;overflow:auto;background:#0c1018}
    ${S} .ln[hidden]{display:none}
    .ln-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 12px}
    .ln-bar .end{margin-left:auto}
    .ln-stage{position:relative;flex:1;min-height:360px;background:linear-gradient(#1b2740 0 22%,#2b3d5e 22%,#131c2e)}
    .ln-slot{position:absolute;width:160px;height:28%;transform:translateX(-50%);cursor:pointer}
    .ln-slot::before{content:"";position:absolute;left:15%;right:15%;bottom:0;height:28px;border-radius:50%;border:3px solid var(--c,#7c89a8);background:color-mix(in srgb,var(--c,#7c89a8) 35%,transparent);box-shadow:0 0 14px var(--c,#7c89a8)}
    .ln-slot.sel::before{border-color:#ffd23f;background:#ffd23f55;box-shadow:0 0 18px #ffd23f}
    .ln-slot img{position:absolute;max-width:none;image-rendering:pixelated;pointer-events:none}
    .ln-name{position:absolute;top:-4px;width:100%;z-index:2;text-align:center;font-weight:700;text-shadow:0 1px 3px #000,0 0 3px #000}
    .ln-name b{color:#ffd23f}
    .ln-x{position:absolute;right:8px;bottom:0;z-index:3;padding:0 7px;min-height:24px}
    .ln-side{position:absolute;left:10px;top:10px;line-height:1.9;padding:6px 10px;background:#0a0e17cc;border-radius:6px}
    .ln-strip{display:flex;flex-shrink:0;gap:6px;overflow-x:auto;padding:6px;border-top:2px solid #ffd23f}
    .ln-strip button{flex:0 0 78px;display:grid;justify-items:center;padding:4px;font-size:11px;background:#151b28;border:2px solid #2a344b;color:#fff}
    .ln-strip button.in{border-color:#ffd23f;background:#2a2718}
    .ln-strip img{width:56px;height:56px;object-fit:contain;image-rendering:pixelated}`;
    document.head.appendChild(css);

    const view = document.createElement("div");
    view.className = "ln";
    view.hidden = true;
    body.appendChild(view);

    const CELLS = { 6: [28, 5], 7: [24, 36], 8: [20, 67], 1: [66, 20], 2: [62, 52] };
    const stats = id => makeTeamA([id])[0];
    const power = id => { const u = stats(id); return Math.round(u.hp / 10 + u.atk + u.def + u.spd); };
    let picked = null;

    // gán ô cho từng tướng: giữ ô đã lưu, còn lại xếp theo hàng sở trường
    function layout(list) {
        const used = new Set();
        const out = list.map(m => {
            const ok = CELLS[m.position] && !used.has(m.position);
            if (ok) used.add(m.position);
            return { id: m.id, position: ok ? m.position : null };
        });
        out.forEach(m => {
            if (m.position) return;
            const order = ROSTER.find(h => h.id === m.id).front ? [1, 2, 6, 7, 8] : [7, 6, 8, 1, 2];
            m.position = order.find(p => !used.has(p));
            used.add(m.position);
        });
        return out;
    }

    // âm thanh tự tạo bằng Web Audio, không cần file
    let ac, muted = false;
    try { muted = localStorage.getItem("sfxOff") === "1"; } catch {}
    const audio = () => {
        ac ||= new AudioContext();
        if (ac.state === "suspended") ac.resume();
        return ac;
    };
    function sfx(from, to, time, type = "triangle") {
        if (muted) return;
        const a = audio(), osc = a.createOscillator(), gain = a.createGain(), t = a.currentTime;
        osc.type = type;
        osc.frequency.setValueAtTime(from, t);
        osc.frequency.exponentialRampToValueAtTime(to, t + time);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + time);
        osc.connect(gain).connect(a.destination);
        osc.start(t);
        osc.stop(t + time);
    }
    const pickSound = () => sfx(420, 840, 0.09);
    const dropSound = () => sfx(260, 90, 0.16, "sine");

    function commit(list) {
        dropSound();
        savedTeams[activeSlot] = list;
        persistTeams();
        if (activeSlot === useSlot) {
            endlessCarry = null;
            if (!running) { loadActiveTeam(); draw(); }
        }
        render();
    }

    const el = (tag, cls, text) => Object.assign(document.createElement(tag), { className: cls || "", textContent: text || "" });
    const button = (text, fn, cls = "filter-chip") => {
        const b = el("button", cls, text);
        b.type = "button";
        b.onclick = fn;
        return b;
    };
    const toggle = id => {
        const list = layout(savedTeams[activeSlot]);
        const inTeam = list.some(m => m.id === id);
        if (inTeam ? list.length === 1 && activeSlot === useSlot : list.length >= 5) return;
        picked = null;
        commit(inTeam ? list.filter(m => m.id !== id) : layout([...list, { id }]));
    };

    function render() {
        const list = layout(savedTeams[activeSlot]);
        const bar = el("div", "ln-bar");
        ["A", "B", "C", "D"].forEach(k => bar.appendChild(button(`Đội ${k}${k === useSlot ? " ✓" : ""}`,
            () => { activeSlot = k; picked = null; persistTeams(); render(); },
            "filter-chip" + (k === activeSlot ? " active" : ""))));
        const use = button("Dùng đội này", () => { useSlot = activeSlot; commit(list); });
        use.disabled = !list.length || useSlot === activeSlot;
        const sound = button(muted ? "🔇 Tắt tiếng" : "🔊 Âm thanh", () => {
            muted = !muted;
            try { localStorage.setItem("sfxOff", muted ? "1" : "0"); } catch {}
            render();
        });
        bar.append(use, sound, button("Đóng", () => { view.hidden = true; teams.classList.remove("active"); renderHeroGallery(); }, "filter-chip end"));

        const stage = el("div", "ln-stage");
        const bySpeed = [...list].sort((a, b) => stats(b.id).spd - stats(a.id).spd);
        const sprites = [];
        for (const [key, [x, y]] of Object.entries(CELLS)) {
            const pos = Number(key);
            const member = list.find(m => m.position === pos);
            const slot = el("div", "ln-slot" + (picked === pos ? " sel" : ""));
            Object.assign(slot.style, { left: x + "%", top: y + "%", zIndex: y });
            slot.tabIndex = 0;
            slot.dataset.pos = pos;
            if (member) slot.dataset.id = member.id;
            slot.setAttribute("role", "button");
            slot.setAttribute("aria-label", `${pos < 5 ? "Hàng trước" : "Hàng sau"}: ${member ? member.id : "trống"}`);
            slot.onclick = () => {
                if (picked === null) { if (member) { picked = pos; pickSound(); render(); } return; }
                const from = picked;
                picked = null;
                commit(list.map(m => m.position === from ? { ...m, position: pos }
                    : m.position === pos ? { ...m, position: from } : m));
            };
            slot.onkeydown = e => { if (e.key === "Enter") slot.click(); };
            if (member) {
                slot.style.setProperty("--c", ELEM_COLOR[ROSTER.find(h => h.id === member.id).elem]);
                const img = el("img");
                img.alt = "";
                img.onerror = () => { img.onerror = null; img.src = HERO_PORTRAITS[member.id]; };
                img.src = HERO_FACES[member.id].replace("_face.png", "_idle.gif");
                const name = el("div", "ln-name", ROSTER.find(h => h.id === member.id).name + " ");
                name.appendChild(el("b", "", "Tốc #" + (bySpeed.indexOf(member) + 1)));
                slot.append(img, name, button("✕", e => { e.stopPropagation(); toggle(member.id); }, "ln-x"));
                sprites.push([slot, img]);
            }
            stage.appendChild(slot);
        }
        const count = (labels, icons, field) => Object.keys(labels)
            .map(k => `${icons[k]} ${list.filter(m => ROSTER.find(h => h.id === m.id)[field] === k).length}`).join("   ");
        const side = el("div", "ln-side");
        side.append(el("div", "", count(ELEM_LABEL, ELEM_ICON, "elem")), el("div", "", count(FACTION_LABEL, FACTION_ICON, "faction")));
        stage.appendChild(side);

        const foot = el("div", "ln-bar");
        foot.append(
            el("strong", "", `Lực chiến ${list.reduce((s, m) => s + power(m.id), 0).toLocaleString("vi-VN")}`),
            el("span", "", `Trong đội ${list.length}/5`),
            button("Xếp nhanh", () => {
                picked = null;
                commit(layout([...ownedHeroIds].sort((a, b) => power(b) - power(a)).slice(0, 5).map(id => ({ id }))));
            }, "filter-chip end"));

        const strip = el("div", "ln-strip");
        [...ownedHeroIds].sort((a, b) => power(b) - power(a)).forEach(id => {
            const hero = ROSTER.find(h => h.id === id);
            const card = button("", () => toggle(id), list.some(m => m.id === id) ? "in" : "");
            const face = el("img");
            face.src = HERO_FACES[id];
            face.alt = hero.name;
            card.dataset.id = id;
            card.append(face, el("span", "", `Lv.${hero.lv || 1} ★${hero.stars || 0}`));
            strip.appendChild(card);
        });

        const x = view.querySelector(".ln-strip")?.scrollLeft || 0;
        view.replaceChildren(bar, stage, foot, strip);
        strip.scrollLeft = x;
        // canh chân nhân vật (điểm 199,365 trong GIF) vào giữa bệ
        sprites.forEach(([slot, img]) => {
            const s = slot.clientHeight / 290;
            const place = () => Object.assign(img.style, {
                width: img.naturalWidth * s + "px",
                left: slot.clientWidth / 2 - 199 * s + "px",
                top: slot.clientHeight - 14 - 365 * s + "px"
            });
            img.onload = place;
            if (img.complete && img.naturalWidth) place();
        });
    }

    // ---- Kéo thả (chuột và cảm ứng) ----
    const dragCss = document.createElement("style");
    dragCss.textContent = `
    .ln{user-select:none;-webkit-user-select:none}
    .ln img{-webkit-user-drag:none}
    .ln-slot[data-id]{touch-action:none;cursor:grab}
    .ln-strip button{touch-action:pan-x;cursor:grab}
    .ln-slot.over::before{border-color:#7dff9b;background:#7dff9b66}
    .ln-ghost{position:fixed;z-index:9999;width:72px;height:72px;transform:translate(-50%,-50%);pointer-events:none;object-fit:contain;image-rendering:pixelated;filter:drop-shadow(0 4px 6px #000)}`;
    document.head.appendChild(dragCss);

    let drag = null, justDragged = false;
    const slotAt = e => document.elementFromPoint(e.clientX, e.clientY)?.closest(".ln-slot");
    const endDrag = () => {
        drag?.ghost?.remove();
        view.querySelectorAll(".over").forEach(n => n.classList.remove("over"));
        drag = null;
    };

    function drop(id, pos) {
        const list = layout(savedTeams[activeSlot]);
        const mine = list.find(m => m.id === id);
        const other = list.find(m => m.position === pos);
        picked = null;
        if (mine) { // đổi chỗ trong đội
            commit(list.map(m => m === mine ? { id, position: pos }
                : m === other ? { id: m.id, position: mine.position } : m));
        } else if (other) { // kéo tướng chờ đè lên: thay người
            commit(list.map(m => m === other ? { id, position: pos } : m));
        } else if (list.length < 5) {
            commit([...list, { id, position: pos }]);
        }
    }

    view.addEventListener("dragstart", e => e.preventDefault());
    view.addEventListener("pointerdown", e => {
        const from = e.target.closest("[data-id]");
        if (e.button !== 0 || !from || e.target.closest(".ln-x")) return;
        if (!muted) audio(); // mở âm thanh ngay khi chạm
        drag = { id: from.dataset.id, x: e.clientX, y: e.clientY, ghost: null };
    });
    window.addEventListener("pointermove", e => {
        if (!drag) return;
        if (!drag.ghost) {
            if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
            drag.ghost = Object.assign(document.createElement("img"), { className: "ln-ghost", src: HERO_FACES[drag.id] });
            document.body.appendChild(drag.ghost);
            pickSound();
        }
        drag.ghost.style.left = e.clientX + "px";
        drag.ghost.style.top = e.clientY + "px";
        const over = slotAt(e);
        view.querySelectorAll(".ln-slot").forEach(n => n.classList.toggle("over", n === over));
    });
    window.addEventListener("pointerup", e => {
        if (!drag?.ghost) { drag = null; return; }
        const id = drag.id, slot = slotAt(e);
        const toStrip = document.elementFromPoint(e.clientX, e.clientY)?.closest(".ln-strip");
        endDrag();
        justDragged = true;
        setTimeout(() => justDragged = false);
        if (slot) drop(id, Number(slot.dataset.pos));
        else if (toStrip && savedTeams[activeSlot].some(m => m.id === id)) toggle(id); // kéo xuống dải: bỏ khỏi đội
    });
    window.addEventListener("pointercancel", endDrag);
    view.addEventListener("click", e => { if (justDragged) e.stopPropagation(); }, true);

    const openLineup = () => { picked = null; view.hidden = false; teams.classList.add("active"); render(); };
    teams.onclick = openLineup;
})();
