(function () {
  const STORAGE_KEY = "game_player_profile_v1";
  const DEFAULT_PROFILE = {
    name: "KhangDev",
    id: "14543253",
    level: 25,
    exp: 450,
    expMax: 1000,
    rank: 7,
    club: "Pixel Legends",
    manifesto: "Gió thổi qua sân đấu, 5v5 bất bại...",
    avatar: "img/Lua_Kairo/Kairo_face.png",
  };
  const AVATAR_CHOICES = [
    { id: "kairo", name: "Kairo", face: "img/Lua_Kairo/Kairo_face.png", sprite: "img/Lua_Kairo/Kairo_still.png" },
    { id: "mina", name: "Mina", face: "img/La_Mina/Mina_face.png", sprite: "img/La_Mina/Mina_idle.gif" },
    { id: "rik", name: "Rik", face: "img/Dat_Rik/Rik_face.png", sprite: "img/Dat_Rik/Rik_idle.gif" },
    { id: "sora", name: "Sora", face: "img/Nuoc_Sora/Sora_face.png", sprite: "img/Nuoc_Sora/Sora_idle.gif" },
    { id: "vex", name: "Vex", face: "img/Lua_Vex/Vex_face.png", sprite: "img/Lua_Vex/Vex_idle.gif" },
    { id: "lyra", name: "Lyra", face: "img/Nuoc_Lyra/Lyra_face.png", sprite: "img/Nuoc_Lyra/Lyra_idle.gif" },
    { id: "bram", name: "Bram", face: "img/La_Bram/Bram_face.png", sprite: "img/La_Bram/Bram_idle.gif" },
    { id: "nox", name: "Nox", face: "img/Dat_Nox/Nox_face.png", sprite: "img/Dat_Nox/Nox_idle.gif" },
    { id: "zeph", name: "Zeph", face: "img/Lua_Zeph/Zeph_face.png", sprite: "img/Lua_Zeph/Zeph_idle.gif" },
    { id: "kor", name: "Kor", face: "img/Nuoc_Kor/Kor_face.png", sprite: "img/Nuoc_Kor/Kor_idle.gif" },
    { id: "sylva", name: "Sylva", face: "img/La_Sylva/Sylva_face.png", sprite: "img/La_Sylva/nv.png" },
    { id: "pyra", name: "Pyra", face: "img/Lua_Pyra/Pyra_face.png", sprite: "img/Lua_Pyra/Pyra_idle.gif" },
    { id: "fern", name: "Fern", face: "img/La_Fern/Fern_face.png", sprite: "img/La_Fern/Fern_idle.gif" },
    { id: "tide", name: "Tide", face: "img/Nuoc_Tide/Tide_face.png", sprite: "img/Nuoc_Tide/Tide_idle.gif" },
    { id: "crag", name: "Crag", face: "img/Dat_Crag/Crag_face.png", sprite: "img/Dat_Crag/Crag_idle.gif" },
    { id: "terra", name: "Terra", face: "img/Dat_Terra/Terra_face.png", sprite: "img/Dat_Terra/Terra_idle.gif" },
  ];
  const LEGACY_AVATARS = {
    "img/Lua_Kairo/Kairo_still.png": "img/Lua_Kairo/Kairo_face.png",
    "img/Cay_Mina/Mina_still.png": "img/La_Mina/Mina_face.png",
    "img/Dat_Rik/Rik_still.png": "img/Dat_Rik/Rik_face.png",
  };

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const loaded = raw ? { ...DEFAULT_PROFILE, ...JSON.parse(raw) } : { ...DEFAULT_PROFILE };
      loaded.avatar = LEGACY_AVATARS[loaded.avatar] || loaded.avatar;
      return loaded;
    } catch (_) {
      return { ...DEFAULT_PROFILE };
    }
  }

  function getHeroSprite(avatar) {
    return AVATAR_CHOICES.find((choice) => choice.face === avatar)?.sprite || avatar;
  }

  function saveProfile(p) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch (_) {}
  }

  function injectStyles() {
    if (document.getElementById("profileModalStyles")) return;
    const style = document.createElement("style");
    style.id = "profileModalStyles";
    style.textContent = `
      .home-logo, .home-player .home-avatar { cursor: pointer; }
      .pf-backdrop {
        position: fixed; inset: 0; z-index: 1200;
        background: rgba(6, 9, 16, 0.72);
        backdrop-filter: blur(3px);
        display: flex; align-items: center; justify-content: center;
        padding: 16px;
      }
      .pf-backdrop[hidden] { display: none !important; }
      .pf-book {
        position: relative;
        width: min(760px, 100%);
        max-height: 92vh;
        overflow: auto;
        background: #faf3e0;
        color: #2b241d;
        border: 5px solid #9c7a48;
        border-radius: 10px;
        box-shadow: 0 22px 60px rgba(0,0,0,0.6), inset 0 0 0 2px #e6d5b2;
        display: grid;
        grid-template-columns: 76px 230px 1fr;
        font-family: "Segoe UI", Inter, sans-serif;
      }
      .pf-close {
        position: absolute; top: 8px; right: 8px; z-index: 5;
        width: 34px; height: 34px; min-height: 34px; padding: 0;
        border: 2px solid #59110d; border-radius: 6px;
        background: #b52b27; color: #fff; font-weight: 900; font-size: 18px;
        cursor: pointer; line-height: 1;
      }
      .pf-close:hover { background: #d43833; }
      .pf-tabs {
        background: #e9d9b4;
        border-right: 2px solid #cbb182;
        display: flex; flex-direction: column; gap: 6px;
        padding: 14px 6px;
      }
      .pf-tab {
        min-height: 60px; padding: 6px 4px;
        border: 2px solid #c5aa78; border-radius: 6px;
        background: #f2e4c2; color: #5f4b2b;
        font-size: 11px; font-weight: 700;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
        cursor: pointer;
      }
      .pf-tab.active {
        background: #fff8e6; color: #2b241d; border-color: #9c7a48;
        box-shadow: 0 2px 6px rgba(0,0,0,0.12);
      }
      .pf-tab .pf-ico { font-size: 18px; line-height: 1; }
      .pf-card-col {
        padding: 14px 10px 14px 12px;
        display: flex; flex-direction: column; align-items: center;
      }
      .pf-hero-card {
        width: 100%;
        border: 4px solid #d4a64a;
        border-radius: 10px;
        background: linear-gradient(160deg, #e05252 0%, #8f1f2b 58%, #3c1421 100%);
        color: #fff;
        padding: 10px 10px 12px;
        box-shadow: 0 8px 18px rgba(0,0,0,0.28);
        display: flex; flex-direction: column; align-items: center; gap: 8px;
      }
      .pf-bp-banner {
        width: 100%;
        background: rgba(15, 18, 25, 0.72);
        border: 1px solid #f6c453;
        border-radius: 6px;
        padding: 4px 8px;
        text-align: center;
        font-weight: 900; font-size: 14px; color: #ffd23f;
        letter-spacing: 0.04em;
      }
      .pf-hero-sprite {
        width: 180px; height: 210px;
        object-fit: contain; image-rendering: pixelated;
        filter: drop-shadow(0 8px 10px rgba(0,0,0,0.45));
      }
      .pf-card-name {
        width: 100%;
        background: rgba(0,0,0,0.45);
        border-radius: 6px;
        padding: 5px 8px;
        display: flex; align-items: center; justify-content: center; gap: 6px;
        font-weight: 800; font-size: 14px;
      }
      .pf-info-col {
        padding: 18px 20px 16px 14px;
        display: flex; flex-direction: column; gap: 14px;
      }
      .pf-header {
        display: flex; align-items: center; gap: 14px;
        padding-right: 36px;
      }
      .pf-avatar-box {
        display: flex; flex-direction: column; align-items: center; gap: 6px;
      }
      .pf-avatar-img {
        width: 68px; height: 68px;
        border: 3px solid #9c7a48; border-radius: 8px;
        background: #232a3a; object-fit: contain; image-rendering: pixelated;
      }
      .pf-avatar-choices {
        display: grid; grid-template-columns: repeat(4, 40px); gap: 5px;
        max-height: 190px; overflow-y: auto; padding: 6px;
        border: 1px solid #c5aa78; border-radius: 6px; background: #e9d9b4;
      }
      .pf-avatar-choices[hidden] { display: none !important; }
      .pf-avatar-choice {
        width: 40px; height: 40px; min-height: 40px; padding: 2px;
        border: 2px solid #9c7a48; border-radius: 6px;
        background: #232a3a; cursor: pointer;
      }
      .pf-avatar-choice.selected {
        border-color: #1685ee; box-shadow: 0 0 8px #1685ee;
      }
      .pf-avatar-choice img {
        display: block; width: 100%; height: 100%;
        object-fit: contain; image-rendering: pixelated;
      }
      .pf-meta {
        flex: 1; display: flex; flex-direction: column; gap: 6px;
        font-size: 13px;
      }
      .pf-meta-row {
        display: flex; flex-wrap: wrap; gap: 14px; align-items: center;
      }
      .pf-exp-wrap {
        display: flex; align-items: center; gap: 8px;
      }
      .pf-exp-bar {
        flex: 1; max-width: 210px; height: 14px;
        background: #3d352d; border-radius: 7px; overflow: hidden;
        position: relative; border: 1px solid #2b241d;
      }
      .pf-exp-fill {
        height: 100%; background: linear-gradient(90deg, #52c41a, #95de64);
      }
      .pf-exp-text {
        position: absolute; inset: 0;
        display: flex; align-items: center; justify-content: center;
        font-size: 10px; font-weight: 800; color: #fff;
        text-shadow: 0 1px 2px #000;
      }
      .pf-manifesto {
        background: #fffdf6;
        border: 2px solid #d5c199;
        border-radius: 8px;
        padding: 10px 12px;
      }
      .pf-manifesto-head {
        display: flex; align-items: center; justify-content: space-between;
        font-weight: 800; font-size: 13px; color: #5f4b2b; margin-bottom: 6px;
      }
      .pf-manifesto-text {
        font-size: 13px; color: #4f463c; min-height: 44px;
        line-height: 1.45; white-space: pre-wrap;
      }
      .pf-btn-gold {
        min-height: 34px; padding: 6px 14px;
        border: 2px solid #8a641b; border-radius: 6px;
        background: linear-gradient(180deg, #ffe066, #f0b429);
        color: #2b1d07; font-weight: 800; font-size: 12px; cursor: pointer;
      }
      .pf-btn-gold:hover { filter: brightness(1.06); }
      .pf-actions {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px;
        margin-top: auto;
      }
      .pf-panel-simple {
        grid-column: 2 / -1;
        padding: 20px 24px;
        display: flex; flex-direction: column; gap: 12px;
      }
      .pf-setting-row {
        display: flex; align-items: center; justify-content: space-between;
        background: #fffdf6; border: 2px solid #d5c199; border-radius: 8px;
        padding: 10px 14px; font-weight: 700; font-size: 13px;
      }
      @media (max-width: 680px) {
        .pf-book { grid-template-columns: 1fr; }
        .pf-tabs { flex-direction: row; border-right: 0; border-bottom: 2px solid #cbb182; }
        .pf-tab { flex: 1; min-height: 46px; }
        .pf-card-col { padding: 12px; }
        .pf-hero-sprite { width: 150px; height: 180px; }
        .pf-panel-simple { grid-column: auto; }
      }
    `;
    document.head.appendChild(style);
  }

  let modal = null;
  let activeTab = "profile";
  let profile = loadProfile();

  function getPowerText() {
    const bpEl = document.getElementById("teamPowerValue") || document.querySelector(".power-value");
    return bpEl ? bpEl.textContent.trim().replace(/^BP\s*/, "") : "0";
  }

  function refreshHomePlayerPower() {
    const powerEl = document.getElementById("teamPowerValue");
    if (!powerEl || typeof window.getActiveTeamPower !== "function") return;
    powerEl.textContent = `BP ${window.getActiveTeamPower().toLocaleString("vi-VN")}`;
  }

  function syncHomeProfile() {
    const homeStrong = document.querySelector(".home-profile-text strong");
    if (homeStrong) homeStrong.textContent = profile.name;
    const homeAvatar = document.getElementById("homePlayerAvatar");
    if (homeAvatar) {
      homeAvatar.src = profile.avatar;
      homeAvatar.alt = `Avatar của ${profile.name}`;
    }
    const selectedHero = AVATAR_CHOICES.find((choice) => choice.face === profile.avatar);
    const homeCharacter = document.getElementById("homeCharacterSprite");
    if (homeCharacter) {
      homeCharacter.src = selectedHero ? selectedHero.sprite : getHeroSprite(profile.avatar);
      homeCharacter.alt = selectedHero ? `Nhân vật ${selectedHero.name}` : `Nhân vật của ${profile.name}`;
    }
    const isKairoSelected = selectedHero?.id === "kairo";
    document.querySelectorAll(".home-eye, .home-fireball").forEach((effect) => {
      effect.hidden = !isKairoSelected;
    });
  }

  function render() {
    if (!modal) return;
    const book = modal.querySelector(".pf-book");
    const pct = Math.min(100, Math.round((profile.exp / profile.expMax) * 100));

    let contentHtml = "";
    if (activeTab === "profile") {
      contentHtml = `
        <div class="pf-card-col">
          <div class="pf-hero-card">
            <div class="pf-bp-banner">BP ${getPowerText()}</div>
            <img class="pf-hero-sprite" src="${getHeroSprite(profile.avatar)}" alt="${profile.name}" />
            <div class="pf-card-name">
              <span>⚔ ${profile.name}</span>
              <button id="pfEditName" type="button" style="min-height:22px;padding:1px 6px;font-size:11px;">✎</button>
            </div>
          </div>
        </div>
        <div class="pf-info-col">
          <div class="pf-header">
            <div class="pf-avatar-box">
              <img class="pf-avatar-img" src="${profile.avatar}" alt="Avatar" />
              <button id="pfChangeAvatar" class="pf-btn-gold" type="button" aria-expanded="false" style="min-height:26px;padding:3px 10px;font-size:11px;">Đổi ảnh</button>
              <div id="pfAvatarChoices" class="pf-avatar-choices" aria-label="Chọn avatar nhân vật" hidden>
                ${AVATAR_CHOICES.map((choice) => `
                  <button class="pf-avatar-choice${choice.face === profile.avatar ? " selected" : ""}" type="button" data-avatar="${choice.face}" aria-label="Chọn avatar ${choice.name}" aria-pressed="${choice.face === profile.avatar}" title="${choice.name}">
                    <img src="${choice.face}" alt="" />
                  </button>
                `).join("")}
              </div>
            </div>
            <div class="pf-meta">
              <div class="pf-meta-row">
                <span><strong>Level:</strong> ${profile.level}</span>
                <span><strong>ID:</strong> ${profile.id}</span>
              </div>
              <div class="pf-exp-wrap">
                <strong>EXP:</strong>
                <div class="pf-exp-bar">
                  <div class="pf-exp-fill" style="width:${pct}%"></div>
                  <div class="pf-exp-text">${profile.exp}/${profile.expMax}</div>
                </div>
              </div>
              <div><strong>Hạng Đấu trường:</strong> #${profile.rank}</div>
              <div><strong>Bang hội:</strong> ${profile.club}</div>
            </div>
          </div>
          <div class="pf-manifesto">
            <div class="pf-manifesto-head">
              <span>📣 Chữ ký cá nhân</span>
              <button id="pfEditManifesto" type="button" style="min-height:24px;padding:2px 8px;font-size:11px;">✎ Sửa</button>
            </div>
            <div class="pf-manifesto-text">${profile.manifesto}</div>
          </div>
          <div class="pf-actions">
            <button id="pfGiftCode" class="pf-btn-gold" type="button">Gift Code</button>
            <button id="pfAccount" class="pf-btn-gold" type="button">Tài khoản</button>
            <button id="pfSupport" class="pf-btn-gold" type="button">Hỗ trợ</button>
          </div>
        </div>
      `;
    } else if (activeTab === "settings") {
      const soundOn = window.GameSound ? window.GameSound.isEnabled() : true;
      contentHtml = `
        <div class="pf-panel-simple">
          <h3 style="margin:0;">⚙ Cài đặt</h3>
          <div class="pf-setting-row">
            <span>Âm thanh game (Nhạc nền & SFX)</span>
            <button id="pfToggleSound" class="pf-btn-gold" type="button">${soundOn ? "Đang BẬT" : "Đang TẮT"}</button>
          </div>
          <div class="pf-setting-row">
            <span>Tài khoản hiện tại</span>
            <span>${profile.name} (ID: ${profile.id})</span>
          </div>
        </div>
      `;
    } else {
      contentHtml = `
        <div class="pf-panel-simple">
          <h3 style="margin:0;">🏆 Thành tích</h3>
          <div class="pf-setting-row"><span>Cấp độ hiện tại</span><span>Lv.${profile.level}</span></div>
          <div class="pf-setting-row"><span>Hạng Đấu trường</span><span>#${profile.rank}</span></div>
          <div class="pf-setting-row"><span>Lực chiến đội hình</span><span>${getPowerText()}</span></div>
        </div>
      `;
    }

    book.innerHTML = `
      <button class="pf-close" type="button" aria-label="Đóng">✕</button>
      <div class="pf-tabs">
        <button class="pf-tab ${activeTab === "profile" ? "active" : ""}" data-tab="profile" type="button">
          <span class="pf-ico">👤</span><span>Hồ sơ</span>
        </button>
        <button class="pf-tab ${activeTab === "settings" ? "active" : ""}" data-tab="settings" type="button">
          <span class="pf-ico">⚙</span><span>Cài đặt</span>
        </button>
        <button class="pf-tab ${activeTab === "stats" ? "active" : ""}" data-tab="stats" type="button">
          <span class="pf-ico">🏆</span><span>Thành tích</span>
        </button>
      </div>
      ${contentHtml}
    `;

    book.querySelector(".pf-close").onclick = closeProfile;
    book.querySelectorAll(".pf-tab").forEach((btn) => {
      btn.onclick = () => {
        activeTab = btn.dataset.tab;
        render();
      };
    });

    const editName = book.querySelector("#pfEditName");
    if (editName) {
      editName.onclick = () => {
        const next = prompt("Nhập tên người chơi mới:", profile.name);
        if (next && next.trim()) {
          profile.name = next.trim().slice(0, 20);
          saveProfile(profile);
          syncHomeProfile();
          render();
        }
      };
    }

    const editManifesto = book.querySelector("#pfEditManifesto");
    if (editManifesto) {
      editManifesto.onclick = () => {
        const next = prompt("Nhập chữ ký cá nhân:", profile.manifesto);
        if (next !== null) {
          profile.manifesto = next.trim().slice(0, 120) || "...";
          saveProfile(profile);
          render();
        }
      };
    }

    const changeAvatar = book.querySelector("#pfChangeAvatar");
    if (changeAvatar) {
      changeAvatar.onclick = () => {
        const choices = book.querySelector("#pfAvatarChoices");
        choices.hidden = !choices.hidden;
        changeAvatar.setAttribute("aria-expanded", String(!choices.hidden));
      };
    }
    book.querySelectorAll(".pf-avatar-choice").forEach((button) => {
      button.onclick = () => {
        profile.avatar = button.dataset.avatar;
        saveProfile(profile);
        syncHomeProfile();
        render();
      };
    });

    const giftBtn = book.querySelector("#pfGiftCode");
    if (giftBtn) giftBtn.onclick = () => alert("Tính năng Gift Code sẽ mở khi kết nối server online!");
    const accBtn = book.querySelector("#pfAccount");
    if (accBtn) accBtn.onclick = () => alert(`Tài khoản: ${profile.name}\nID: ${profile.id}`);
    const supBtn = book.querySelector("#pfSupport");
    if (supBtn) supBtn.onclick = () => alert("Liên hệ hỗ trợ: Pixel Auto-Battle Support.");

    const toggleSound = book.querySelector("#pfToggleSound");
    if (toggleSound) {
      toggleSound.onclick = () => {
        if (window.GameSound) window.GameSound.toggle();
        render();
      };
    }
  }

  function openProfile() {
    injectStyles();
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "pf-backdrop";
      modal.hidden = true;
      modal.innerHTML = `<div class="pf-book" role="dialog" aria-modal="true" aria-label="Thông tin người chơi"></div>`;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProfile();
      });
      document.body.appendChild(modal);
    }
    activeTab = "profile";
    render();
    modal.hidden = false;
  }

  function closeProfile() {
    if (modal) modal.hidden = true;
  }

  function bindTriggers() {
    document.querySelectorAll(".home-logo, .home-player .home-avatar").forEach((el) => {
      el.addEventListener("click", openProfile);
    });
    syncHomeProfile();
    refreshHomePlayerPower();
    window.addEventListener("player-team-updated", refreshHomePlayerPower);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) closeProfile();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindTriggers);
  } else {
    bindTriggers();
  }

  window.PlayerProfileUI = { open: openProfile, close: closeProfile };
})();
