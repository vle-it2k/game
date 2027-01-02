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

    // ---- Bảng thông tin: lực chiến, cấp, hệ, phe, vị trí, kỹ năng ----
    const infoCss = document.createElement("style");
    infoCss.textContent = `
    ${S} .hc{display:flex;flex-direction:column;gap:8px}
    ${S} .hc-top{display:flex;align-items:center;gap:8px;padding:4px 8px;background:linear-gradient(90deg,#1c2b4a,#2b3a5c88);border-bottom:2px solid #ffd23f;font-style:italic;font-weight:900}
    ${S} .hc-lc{color:#ffd23f;font-size:24px;text-shadow:2px 2px 0 #7a3d00}
    ${S} .hc-power{color:#ffe14d;font-size:26px;letter-spacing:1px;text-shadow:2px 2px 0 #000}
    ${S} .hc-cap{margin-left:auto;font-size:13px}
    ${S} .hc-lv{min-width:44px;padding:1px 10px;text-align:center;background:#05070c;border-radius:10px}
    ${S} .hc-row{display:grid;grid-template-columns:58px 34px minmax(0,1fr);align-items:center;gap:8px;font-weight:700}
    ${S} .hc-tag{padding:3px 0;text-align:center;font-size:12px;color:#1a1300;background:linear-gradient(#ffe56b,#f2b817);clip-path:polygon(0 0,100% 0,90% 100%,0 100%)}
    ${S} .hc-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#121826;border:2px solid var(--c);box-shadow:inset 0 0 10px var(--c)}
    ${S} .hc-role{grid-column:2/4;line-height:1.35}
    ${S} .hc-role small{display:block;font-weight:400;color:#9fb0cc}
    ${S} .hc-title{margin-top:6px;font-size:13px;font-weight:700;border-bottom:1px solid #ffffff26;padding-bottom:3px}
    ${S} .hc-skills{display:flex;gap:12px}
    ${S} .hc-skill{width:54px;height:54px;padding:0;border-radius:50%;font-size:24px;background:radial-gradient(circle,color-mix(in srgb,var(--elem) 55%,#000),#0a0e17);border:2px solid #cfd8ea}
    ${S} .hc-skill[aria-pressed="true"]{border-color:#ffd23f;box-shadow:0 0 10px #ffd23f}
    ${S} .hc-desc{font-size:12px;line-height:1.5;color:#cfd8ea;min-height:54px}
    ${S} .hc-desc b{display:block;color:#ffd23f}`;
    document.head.appendChild(infoCss);

    // mô tả cơ chế (dòng "Vị trí") và biểu tượng tuyệt kỹ của từng tướng
    const MECHANIC = {
        kairo: ["Xạ thủ, bắn tỉa hàng sau", "🎯"],
        mina: ["Trị thương, cứu đồng đội nguy cấp", "💚"],
        rik: ["Kiên cường, tự tạo khiên", "🛡️"],
        sora: ["Khống chế, làm yếu đòn địch", "⚡"],
        vex: ["Hút máu, kết liễu lan hàng sau", "🩸"],
        lyra: ["Trị thương toàn đội", "💞"],
        bram: ["Hộ vệ, tạo khiên cho hàng trước", "🏰"],
        nox: ["Hành quyết mục tiêu ít máu", "💀"],
        zeph: ["Sát thương diện rộng, thiêu đốt", "🔥"],
        kor: ["Đổi máu lấy sát thương, xuyên giáp", "🔱"],
        sylva: ["Đột kích hàng sau, chém hai nhịp", "🗡️"],
        pyra: ["Kiên cường, khiên dung nham và thiêu đốt", "🌋"],
        fern: ["Quét hàng trước, tự hồi máu", "🌿"],
        tide: ["Xuyên hàng sau, mạnh hơn khi địch dính hiệu ứng", "❄️"],
        crag: ["Phá giáp, làm yếu hàng trước", "💥"],
        terra: ["Hỗ trợ, tạo khiên và hồi máu", "⛰️"],
    };

    function buildCard(hero) {
        const [mechanic, ultIcon] = MECHANIC[hero.id] || ["Chưa có mô tả", "✦"];
        const card = document.createElement("div");
        card.className = "hc";
        const row = (tag, color, icon, name) =>
            `<div class="hc-row"><span class="hc-tag">${tag}</span><span class="hc-icon" style="--c:${color}">${icon}</span><span>${name}</span></div>`;
        card.innerHTML =
            `<div class="hc-top"><span class="hc-lc" title="Lực chiến">Lc</span><span class="hc-power">${power(hero.id)}</span>` +
            `<span class="hc-cap">/ Cấp</span><span class="hc-lv">${hero.lv || 1}</span></div>` +
            row("Hệ", ELEM_COLOR[hero.elem], ELEM_ICON[hero.elem], ELEM_LABEL[hero.elem]) +
            row("Phe", FACTION_COLOR[hero.faction], FACTION_ICON[hero.faction], FACTION_LABEL[hero.faction]) +
            `<div class="hc-row"><span class="hc-tag">Vị trí</span><span class="hc-role">${mechanic}<small>Đứng ${hero.front ? "hàng trước" : "hàng sau"}</small></span></div>` +
            `<div class="hc-title">Kỹ năng</div><div class="hc-skills"></div><div class="hc-desc" aria-live="polite"></div>`;

        const desc = card.querySelector(".hc-desc");
        const skills = [
            ["⚔️", "Đòn thường", "Gây sát thương bằng 1.00×ATK."],
            [ultIcon, "Tuyệt kỹ", (SKILL_LABEL[hero.skill] || hero.skill).replace(/^ULT:\s*/, "")],
        ];
        const buttons = skills.map(([icon, name, text]) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "hc-skill";
            b.textContent = icon;
            b.title = name;
            b.setAttribute("aria-label", name);
            b.onclick = () => {
                buttons.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
                desc.replaceChildren(Object.assign(document.createElement("b"), { textContent: name }), text);
            };
            card.querySelector(".hc-skills").appendChild(b);
            return b;
        });
        buttons[1].click(); // mặc định mở tuyệt kỹ
        return card;
    }

    // ---- Bảng Character: tab Level (sách EXP) và Awaken (nâng sao) ----
    const cpCss = document.createElement("style");
    cpCss.textContent = `
    ${S} .hx-info{grid-area:1/1}
    ${S} #heroDetailPreviewSlot{grid-area:1/2;position:relative}
    ${S} .cp-open{position:absolute;top:12px;right:12px;z-index:1;min-width:150px;padding:14px 22px;border:2px solid #dff2ff;border-radius:0;background:linear-gradient(135deg,#4fc3ff,#1d5fb8);transform:skewX(-10deg);font:italic 900 19px "Segoe UI",sans-serif;text-shadow:0 2px 3px #000}
    ${S} .cp-dot::after{content:"";position:absolute;top:-6px;right:-6px;width:13px;height:13px;border-radius:50%;background:#ef4444;border:2px solid #fff}
    ${S} .cp{grid-area:1/2;justify-self:end;z-index:2;display:flex;width:min(450px,100%);height:100%;min-height:0;text-align:left}
    ${S} .cp[hidden]{display:none}
    ${S} .cp-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px;padding:10px;overflow-y:auto;background:#f4f1e8;color:#232936;border:3px solid #ffd23f}
    ${S} .cp-main>*{flex-shrink:0}
    ${S} .cp-head{display:flex;align-items:center;gap:8px;font:italic 900 22px "Segoe UI",sans-serif;color:#d9480f}
    ${S} .cp-head span{margin-left:auto;font-size:15px;color:#232936}
    ${S} .cp-stars{text-align:center;font-size:28px;letter-spacing:4px;color:#f2a900}
    ${S} .cp-list{margin:0;padding:0;list-style:none;font-size:13px;font-weight:700}
    ${S} .cp-list li{padding:6px 8px;color:#8b8f99;border-bottom:1px solid #d9d4c6}
    ${S} .cp-list li.on{color:#232936;background:#fff3c4}
    ${S} .cp-cost{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:700}
    ${S} .cp-cost figure{margin:0;width:68px;text-align:center;background:#5b3d7a;color:#fff;border-radius:6px;padding:4px}
    ${S} .cp-cost img{display:block;width:100%;height:52px;object-fit:contain;image-rendering:pixelated}
    ${S} .cp-cost .lack{color:#ff8a80}
    ${S} .cp .hero-star-upgrade{margin:auto 0 0;align-self:flex-end;min-width:150px;background:linear-gradient(#ffe56b,#f2b817);color:#1a1300;border-color:#a87400;font-size:15px}
    ${S} .cp .hero-star-upgrade:disabled{filter:grayscale(.8);opacity:.6;cursor:default}
    ${S} .cp .hero-skill-box{display:grid;gap:8px}
    ${S} .cp-tabs{display:flex;flex-direction:column;gap:4px;width:98px;padding:8px 8px 8px 4px;background:#171c27}
    ${S} .cp-tabs button{position:relative;min-height:52px;padding:4px;border-radius:0;font-style:italic}
    ${S} .cp-tabs button[aria-pressed="true"]{background:linear-gradient(#ffb52e,#e8820c);color:#1a1300;border-color:#ffe08a}
    ${S} .cp-tabs .cp-close{margin-top:auto}
    @media (max-width:760px){
        ${S} .cp{position:fixed;left:0;right:0;bottom:0;width:100%;height:75vh;z-index:20}
    }`;
    document.head.appendChild(cpCss);

    let charOpen = false, charTab = "level";

    function buildCharacter(hero, slot, books, upgrade) {
        const owned = ownedHeroIds.has(hero.id);
        const lv = hero.lv || 1, stars = hero.stars || 0;
        const ready = {
            level: !!books?.querySelector("button:not(:disabled)"),
            awaken: !!upgrade && !upgrade.disabled,
        };
        const make = (tag, cls, html) => Object.assign(document.createElement(tag), { className: cls || "", innerHTML: html || "" });

        const panel = make("div", "cp");
        const main = make("div", "cp-main",
            `<div class="cp-head">BP ${power(hero.id)}<span>Lv. ${lv}</span></div>` +
            `<div class="cp-stars">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</div>`);
        const tabs = make("div", "cp-tabs");
        const pages = { level: make("div"), awaken: make("div") };
        for (const page of Object.values(pages)) {
            page.style.cssText = "display:flex;flex-direction:column;gap:8px;flex:1 0 auto";
            main.appendChild(page);
        }

        // tab Level
        pages.level.appendChild(make("div", "", "<b>Mỗi cấp: +8% HP, ATK, DEF gốc</b>"));
        pages.level.appendChild(books || make("div", "", "Mở khóa tướng này để tăng cấp."));
        if (owned && !ready.level) pages.level.appendChild(make("div", "", "Thắng ải vô hạn để nhận thêm sách EXP."));

        // tab Awaken: mốc sao lấy theo HERO_STAR_STAT_MULTIPLIERS
        const list = make("ul", "cp-list");
        for (let n = 1; n <= 5; n++) {
            const bonus = Math.round((HERO_STAR_STAT_MULTIPLIERS[n] - 1) * 100);
            list.appendChild(make("li", n <= stars ? "on" : "", `${n <= stars ? "★" : "☆"} ${n} sao: tổng chỉ số +${bonus}%`));
        }
        pages.awaken.appendChild(list);
        if (stars < 5) {
            const need = stars + 1, have = heroCopies[hero.id] || 0;
            pages.awaken.appendChild(make("div", "cp-cost",
                `<figure><img src="${HERO_FACES[hero.id]}" alt="Bản sao ${hero.name}"><span class="${have < need ? "lack" : ""}">${have}/${need}</span></figure>` +
                `<span>Chi phí lên ${need} sao:<br>${need} bản sao của ${hero.name}</span>`));
        }
        if (upgrade) {
            upgrade.textContent = stars >= 5 ? "Đã tối đa 5★" : "Nâng sao";
            pages.awaken.appendChild(upgrade);
        } else {
            pages.awaken.appendChild(make("div", "", "Mở khóa tướng này để nâng sao."));
        }

        const open = make("button", "cp-open" + (ready.level || ready.awaken ? " cp-dot" : ""), "👤 Character");
        open.type = "button";
        const tabButtons = {};
        const show = () => {
            panel.hidden = !charOpen;
            open.hidden = charOpen;
            for (const key in pages) {
                pages[key].style.display = key === charTab ? "flex" : "none";
                tabButtons[key].setAttribute("aria-pressed", String(key === charTab));
            }
        };
        for (const [key, label] of [["level", "Level"], ["awaken", "Awaken"]]) {
            const b = make("button", ready[key] ? "cp-dot" : "", label);
            b.type = "button";
            b.onclick = () => { charTab = key; show(); };
            tabs.appendChild(tabButtons[key] = b);
        }
        const close = make("button", "cp-close", "Đóng");
        close.type = "button";
        close.onclick = () => { charOpen = false; show(); };
        tabs.appendChild(close);
        open.onclick = () => { charOpen = true; show(); };

        panel.append(main, tabs);
        slot.appendChild(open);
        heroDetailPanel.appendChild(panel);
        show();
    }

    // ---- Nút Thuộc tính: bảng chỉ số trên tranh nhân vật ----
    const atCss = document.createElement("style");
    atCss.textContent = `
    ${S} .at-open{position:absolute;left:12px;bottom:12px;z-index:1;display:grid;justify-items:center;gap:2px;padding:4px;border:0;background:none;text-shadow:0 1px 3px #000}
    ${S} .at-open i{display:grid;place-items:center;width:44px;height:44px;font-style:normal;font-size:22px;border-radius:50%;background:#171c27;border:2px solid #fff}
    ${S} .at-open[aria-expanded="true"] i{background:#f2b817;border-color:#ffe08a}
    ${S} .at{position:absolute;left:12px;bottom:90px;z-index:1;width:min(290px,calc(100% - 24px));max-height:calc(100% - 102px);overflow-y:auto;padding:8px;text-align:left;background:#f4f1e8;color:#3a3f4b;border:2px solid #ffd23f;border-radius:6px;font-size:13px}
    ${S} .at[hidden],${S} .at [hidden]{display:none}
    ${S} .at-head{display:flex;justify-content:space-between;align-items:center;font-weight:800}
    ${S} .at-head button{min-height:28px;padding:0 10px}
    ${S} .at dl{margin:6px 0}
    ${S} .at dl div{display:flex;justify-content:space-between;gap:10px;padding:5px 8px;border-bottom:1px solid #d9d4c6}
    ${S} .at dd{margin:0;font-weight:700}
    ${S} .at p{margin:6px 8px;line-height:1.5}
    ${S} .at-actions{position:sticky;bottom:-8px;display:flex;gap:6px;padding:6px 0;background:#f4f1e8}
    ${S} .at-actions button{flex:1;padding:4px;font-size:11px;background:linear-gradient(#ffe56b,#f2b817);color:#1a1300;border-color:#a87400}
    @media (max-width:760px){
        ${S} .at{position:fixed;left:8px;right:8px;bottom:8px;width:auto;max-height:70vh;z-index:19}
    }`;
    document.head.appendChild(atCss);

    let attrOpen = false, attrMore = false, attrGuide = false;

    function buildAttributes(hero, slot, statsGrid) {
        // lấy số từ các ô chỉ số gốc (đã tính cấp và sao)
        const [hp, atk, def, spd] = [...statsGrid.querySelectorAll("strong")].map(n => n.textContent);
        const pct = v => `${Math.round(v * 100)}%`;
        const ultDamage = hero.id === "kor" ? `${pct(hero.mult)} + 100%`
            : hero.id === "sylva" ? `${pct(hero.mult)} × 2` : pct(hero.mult);
        const main = [
            ["Tấn công", atk], ["Phòng thủ", def], ["HP", hp], ["Tốc độ", spd],
            hero.heal > 0 ? ["Hồi phục tuyệt kỹ", `${pct(hero.heal)} công`] : ["Sát thương tuyệt kỹ", ultDamage],
        ];
        const strong = ADV[hero.elem];
        const weak = Object.keys(ADV).find(k => ADV[k] === hero.elem);
        const extra = [
            ["Hút máu tuyệt kỹ", pct(hero.leach)],
            ["Khiên tuyệt kỹ (theo HP tối đa)", pct(hero.shieldPct)],
        ];
        if (strong) extra.push([`Đánh hệ ${ELEM_LABEL[strong]}`, "125%"]);
        if (weak) extra.push([`Đánh hệ ${ELEM_LABEL[weak]}`, "85%"]);
        const rows = list => list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");

        const open = document.createElement("button");
        open.type = "button";
        open.className = "at-open";
        open.innerHTML = "<i>📋</i>Thuộc tính";
        const box = document.createElement("div");
        box.className = "at";
        box.innerHTML =
            `<div class="at-head">Thuộc tính<button type="button" data-act="close" aria-label="Đóng">✕</button></div>` +
            `<dl>${rows(main)}</dl><dl class="at-more">${rows(extra)}</dl>` +
            `<div class="at-guide"><p><b>Phòng thủ</b> giảm sát thương nhận vào, càng cao giảm càng nhiều.</p>` +
            `<p><b>Tốc độ</b> cao được đánh trước.</p>` +
            `<p><b>Tuyệt kỹ</b> tự tung khi đủ 100 năng lượng, mỗi lượt nhận 35.</p></div>` +
            `<div class="at-actions"><button type="button" data-act="more"></button><button type="button" data-act="guide"></button></div>`;

        const show = () => {
            box.hidden = !attrOpen;
            open.setAttribute("aria-expanded", String(attrOpen));
            box.querySelector(".at-more").hidden = !attrMore;
            box.querySelector(".at-guide").hidden = !attrGuide;
            box.querySelector('[data-act="more"]').textContent = attrMore ? "Ít thuộc tính hơn" : "Nhiều thuộc tính hơn";
            box.querySelector('[data-act="guide"]').textContent = attrGuide ? "Ẩn chỉ dẫn" : "Chỉ dẫn thuộc tính";
        };
        open.onclick = () => { attrOpen = !attrOpen; show(); };
        box.onclick = e => {
            const act = e.target.dataset.act;
            if (act === "close") attrOpen = false;
            if (act === "more") attrMore = !attrMore;
            if (act === "guide") attrGuide = !attrGuide;
            show();
        };
        slot.append(open, box);
        show();
    }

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

        // thay phần tên, huy hiệu và ô kỹ năng cũ bằng bảng mới
        info.querySelector(".hero-detail-name").parentElement.remove();
        info.querySelector(".hero-skill-box").remove(); // ô đầu tiên là kỹ năng; ô EXP/sách giữ nguyên
        info.prepend(buildCard(hero));

        // tăng cấp và tăng sao chuyển sang bảng Character
        const books = info.querySelector(".hero-skill-box");
        const upgrade = info.querySelector(".hero-star-upgrade");
        books?.remove();
        upgrade?.remove();
        buildCharacter(hero, slot, books, upgrade);

        // bỏ nút thêm/bỏ khỏi đội; chỉ số chuyển vào nút Thuộc tính
        info.querySelector(":scope > button.filter-chip")?.remove();
        const statsGrid = info.querySelector(".hero-detail-stats");
        statsGrid.remove();
        buildAttributes(hero, slot, statsGrid);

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
    ${S}.arena-lineup-mode .hero-gallery-header,${S}.arena-lineup-mode .hero-gallery-filters{display:none!important}
    ${S}.arena-lineup-mode .hero-gallery-body{position:fixed;inset:0;z-index:1300;display:block;padding:0;overflow:hidden;background:#0c1018}
    ${S}.arena-lineup-mode .hero-gallery-body>:not(.ln){display:none!important}
    ${S}.arena-lineup-mode .ln{position:absolute;inset:0}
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
        bar.append(use, sound, button("Đóng", () => {
            view.hidden = true;
            teams.classList.remove("active");
            renderHeroGallery();
            window.returnToArenaFromLineup?.();
        }, "filter-chip end"));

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
    window.openTeamFormation = openLineup;
})();
