/**
 * BANGKOK OUTLAW · 1/11–1/14 曼谷十虎行動手冊
 * V1.3 Dual-Surface Engine:
 *  - ADMIN Mode: 10-Brother Roster, Flight Info, Alco 1/13 Noon Rule, THB/HKD Rate, Brother Link Generator
 *  - BROTHER Mode: Identity Claim Gate, Dynamic 9/10 Voting, Local-Only Private Locker (Notes, Packing, THB/HKD Expenses)
 * BUILD v1.3 · BKK OUTLAW
 */

(function () {
  "use strict";

  const STORAGE_KEY = "bkk_outlaw_v13_state";
  const CLAIM_KEY = "bkk_outlaw_v13_claimed_member";
  const PRIVATE_PREFIX = "bkk_outlaw_v13_private_";
  const PHOTO_STORAGE_KEY = "bkk_outlaw_v1_palazzo_photos";
  const DATA = window.TRIP_DATA;

  const JOIN_DAY_OPTIONS = [
    { day: 1, label: "全程（1/11 起）", short: "" },
    { day: 2, label: "1/12（Day 2 加入）", short: "1/12 加入" },
    { day: 3, label: "1/13 中午加入（Day 3 起）", short: "1/13 中午加入" },
    { day: 4, label: "1/14（僅 Day 4）", short: "1/14 加入" }
  ];

  // =========================================================================
  // 1. ENGRAVED WESTERN LINE-ART SVG MICRO-ICONS (stroke="#C89B54", 1.6px)
  // =========================================================================
  const ICONS = {
    stetson: `
      <svg class="w-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 15.5c2.2 1.8 6 2.5 10 2.5s7.8-.7 10-2.5" />
        <path d="M5.5 15.6L7.4 7.8c.3-1 1.4-1.5 2.4-1l2.2 1.1 2.2-1.1c1-.5 2.1 0 2.4 1l1.9 7.8" />
        <path d="M6.4 13.2h11.2" />
        <path d="M10.8 12.2v2M13.2 12.2v2" />
      </svg>
    `,
    saloon: `
      <svg class="w-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 3v18M21 3v18" />
        <path d="M3 6.5l7.5 1.2v10.1L3 16.6z" />
        <path d="M21 6.5l-7.5 1.2v10.1l7.5-1.2z" />
        <path d="M5 10.2l3.8.6M5 13l3.8.6" />
        <path d="M19 10.2l-3.8.6M19 13l-3.8.6" />
      </svg>
    `,
    saddle: `
      <svg class="w-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 7.5h3.2l1.1 2.5c1.8.8 4.4.8 6.4-.8L18 7l1.8 1.4-2.2 4.1c-1.5 1.4-4 2-6.6 1.7L6.5 13.5 5 10.2z" />
        <path d="M6.2 7.5V5.6h2.2v1.9" />
        <path d="M8.5 13.8l-1.5 4.8h4.5l1.1-4.3" />
        <path d="M15.2 13.8l1.6 4.8h-2.6" />
        <path d="M9.6 18.6v2.2h2.4v-2.2" />
      </svg>
    `,
    horseshoe: `
      <svg class="w-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.5 4.5v8.2a5.5 5.5 0 0 0 11 0V4.5" />
        <path d="M4.5 4.5h3.5M16 4.5h3.5" />
        <path d="M9 6.5v6a3 3 0 0 0 6 0v-6" />
        <path d="M7.7 8.5h.1M7.7 11.5h.1M16.2 8.5h.1M16.2 11.5h.1M12 16.8h.1" />
      </svg>
    `
  };

  function iconSvg(name, extraClass) {
    const raw = ICONS[name] || ICONS.horseshoe;
    return extraClass ? raw.replace('class="w-icon"', `class="w-icon ${extraClass}"`) : raw;
  }

  function revolverSvg(isActive) {
    return `
      <svg class="revolver-svg ${isActive ? "is-active" : ""}" viewBox="0 0 28 18" aria-hidden="true">
        <path d="M25 5.5H13.5V9.5H19.5" />
        <path d="M13.5 5.2H9.2L7.5 6.8V10.2H13.5Z" />
        <path d="M7.5 7.2C5.2 7.5 3.6 9.8 2.8 14.5L6.2 15.2C6.8 12.6 7.8 11.2 9.4 10.6" />
        <path d="M10.2 10.2C10.2 12.4 11.6 13.4 13.4 12.8C14.6 12.4 15.1 11.2 14.8 9.8" />
        <path d="M12.2 10.4L11.6 12" />
        <path d="M24 4.2V5.5" />
      </svg>
    `;
  }

  // =========================================================================
  // 2. MODE RESOLUTION & STATE MANAGEMENT (10 BROTHERS + ALCO RULE)
  // =========================================================================
  const urlParams = new URLSearchParams(window.location.search);
  const bodyDefaultMode = document.body.dataset.defaultMode || "admin";
  const isModeLocked =
    document.body.dataset.lockMode === "true" || urlParams.get("lock") === "1";
  let appMode = urlParams.get("mode") === "brother" || bodyDefaultMode === "brother" ? "brother" : "admin";

  function cloneDefaultMembers() {
    return DATA.meta.defaultMembers.map((m) => ({ ...m }));
  }

  function createDefaultState() {
    return {
      activeMember: 0,
      activeTab: "day1",
      thbPerHkd: DATA.meta.defaultThbPerHkd || 4.35,
      members: cloneDefaultMembers(),
      votes: {},
      customNotes: {},
      hqAddress: DATA.hq.address
    };
  }

  let state = loadState();
  let palazzoPhotos = loadPhotos();

  function isAlcoName(name) {
    return String(name || "").trim().toLowerCase() === "alco";
  }

  function sanitizeMember(raw, idx) {
    const def = DATA.meta.defaultMembers[idx] || {
      name: `兄弟 ${idx + 1}`,
      joinDay: 1,
      joinNote: "",
      arriveDate: "",
      arriveFlight: "",
      departDate: "",
      departFlight: "",
      note: ""
    };
    if (typeof raw === "string") {
      const n = raw.trim().slice(0, 16) || def.name;
      const alco = isAlcoName(n);
      return {
        ...def,
        name: n,
        joinDay: alco ? 3 : 1,
        joinNote: alco ? "1/13 中午加入" : ""
      };
    }
    const obj = raw && typeof raw === "object" ? raw : {};
    const name = String(obj.name || "").trim().slice(0, 16) || def.name;
    let joinDay = Number(obj.joinDay);
    if (![1, 2, 3, 4].includes(joinDay)) {
      joinDay = isAlcoName(name) ? 3 : 1;
    }
    // Enforce Alco 1/13 noon rule if named Alco and not explicitly set later
    if (isAlcoName(name) && joinDay < 3) {
      joinDay = 3;
    }
    const opt = JOIN_DAY_OPTIONS.find((o) => o.day === joinDay);
    const joinNote = String(obj.joinNote || "").trim() || (opt ? opt.short : "");

    return {
      name,
      joinDay,
      joinNote,
      arriveDate: String(obj.arriveDate || "").trim().slice(0, 20),
      arriveFlight: String(obj.arriveFlight || "").trim().slice(0, 40),
      departDate: String(obj.departDate || "").trim().slice(0, 20),
      departFlight: String(obj.departFlight || "").trim().slice(0, 40),
      note: String(obj.note || "").trim().slice(0, 80)
    };
  }

  function sanitizeState(raw) {
    const base = createDefaultState();
    if (!raw || typeof raw !== "object") return base;
    const count = DATA.meta.memberCount;

    if (Array.isArray(raw.members) && raw.members.length > 0) {
      const next = [];
      for (let i = 0; i < count; i++) {
        next.push(sanitizeMember(raw.members[i], i));
      }
      base.members = next;
    }

    if (typeof raw.activeMember === "number" && raw.activeMember >= 0 && raw.activeMember < count) {
      base.activeMember = raw.activeMember;
    }

    const rate = Number(raw.thbPerHkd);
    if (Number.isFinite(rate) && rate >= 1 && rate <= 20) {
      base.thbPerHkd = Math.round(rate * 100) / 100;
    }

    if (typeof raw.activeTab === "string") {
      base.activeTab = raw.activeTab;
    }

    if (raw.votes && typeof raw.votes === "object") {
      Object.keys(raw.votes).forEach((bId) => {
        const bv = raw.votes[bId];
        if (bv && typeof bv === "object") {
          base.votes[bId] = {};
          Object.keys(bv).forEach((oId) => {
            if (Array.isArray(bv[oId])) {
              const u = [...new Set(bv[oId].filter((n) => Number.isInteger(n) && n >= 0 && n < count))].sort((a, b) => a - b);
              if (u.length) base.votes[bId][oId] = u;
            }
          });
        }
      });
    }

    if (raw.customNotes && typeof raw.customNotes === "object") {
      base.customNotes = raw.customNotes;
    }
    if (typeof raw.hqAddress === "string" && raw.hqAddress.trim()) {
      base.hqAddress = raw.hqAddress.trim();
    }

    pruneIneligibleVotes(base);
    return base;
  }

  function pruneIneligibleVotes(st) {
    getAllBlocks().forEach((block) => {
      if (!st.votes[block.id]) return;
      Object.keys(st.votes[block.id]).forEach((optId) => {
        st.votes[block.id][optId] = (st.votes[block.id][optId] || []).filter((mIdx) => {
          const m = st.members[mIdx];
          return m && m.joinDay <= block.dayNum;
        });
      });
    });
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return sanitizeState(JSON.parse(saved));
    } catch (_) {}
    return createDefaultState();
  }

  function saveState() {
    pruneIneligibleVotes(state);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    FirebaseSyncAdapter.push(state);
  }

  // =========================================================================
  // 3. PRIVATE LOCKER STORAGE (LOCAL-ONLY PER BROTHER — NEVER SHARED IN URL!)
  // =========================================================================
  function getDefaultPrivateLocker() {
    return {
      pnrNote: "",
      memo: "",
      packing: DATA.defaultPackingList.map((text) => ({ text, done: false })),
      expenses: [] // { id, title, thb }
    };
  }

  function loadPrivateLocker(memberIdx) {
    try {
      const raw = localStorage.getItem(PRIVATE_PREFIX + memberIdx);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          pnrNote: String(parsed.pnrNote || ""),
          memo: String(parsed.memo || ""),
          packing: Array.isArray(parsed.packing) && parsed.packing.length
            ? parsed.packing
            : getDefaultPrivateLocker().packing,
          expenses: Array.isArray(parsed.expenses) ? parsed.expenses : []
        };
      }
    } catch (_) {}
    return getDefaultPrivateLocker();
  }

  function savePrivateLocker(memberIdx, locker) {
    try {
      localStorage.setItem(PRIVATE_PREFIX + memberIdx, JSON.stringify(locker));
    } catch (_) {}
  }

  function getClaimedMember() {
    try {
      const val = localStorage.getItem(CLAIM_KEY);
      if (val !== null && val !== "") {
        const idx = Number(val);
        if (Number.isInteger(idx) && idx >= 0 && idx < DATA.meta.memberCount) return idx;
      }
    } catch (_) {}
    return null;
  }

  function setClaimedMember(idx) {
    try {
      localStorage.setItem(CLAIM_KEY, String(idx));
    } catch (_) {}
    state.activeMember = idx;
    saveState();
  }

  function loadPhotos() {
    try {
      const raw = localStorage.getItem(PHOTO_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function savePhotos() {
    try {
      localStorage.setItem(PHOTO_STORAGE_KEY, JSON.stringify(palazzoPhotos));
    } catch (_) {
      showToast("相片檔案過大，僅於本次瀏覽顯示");
    }
  }

  // =========================================================================
  // 4. URL HASH CODEC & SMART MERGE (NEVER INCLUDES PRIVATE LOCKER!)
  // =========================================================================
  function encodeStateToHash(st) {
    const compact = {
      r: st.thbPerHkd,
      m: st.members.map((x) => [
        x.name,
        x.joinDay,
        x.joinNote,
        x.arriveDate,
        x.arriveFlight,
        x.departDate,
        x.departFlight,
        x.note
      ]),
      v: st.votes,
      c: st.customNotes
    };
    const bytes = new TextEncoder().encode(JSON.stringify(compact));
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeHashToPayload(hashStr) {
    try {
      let b64 = hashStr.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const p = JSON.parse(new TextDecoder().decode(bytes));
      const members = Array.isArray(p.m)
        ? p.m.map((item, idx) => {
            if (Array.isArray(item)) {
              return {
                name: item[0],
                joinDay: item[1],
                joinNote: item[2],
                arriveDate: item[3],
                arriveFlight: item[4],
                departDate: item[5],
                departFlight: item[6],
                note: item[7]
              };
            }
            return sanitizeMember(item, idx);
          })
        : undefined;
      return {
        thbPerHkd: p.r,
        members,
        votes: p.v || {},
        customNotes: p.c || {}
      };
    } catch (_) {
      return null;
    }
  }

  function mergeIncomingPayload(incoming) {
    if (!incoming) return 0;
    const clean = sanitizeState(incoming);
    const mergedBrothers = new Set();

    if (clean.thbPerHkd) state.thbPerHkd = clean.thbPerHkd;

    clean.members.forEach((incM, idx) => {
      const curM = state.members[idx];
      const defName = DATA.meta.defaultMembers[idx].name;
      if (incM.name !== defName) curM.name = incM.name;
      if (incM.joinDay !== 1 || isAlcoName(curM.name)) {
        curM.joinDay = incM.joinDay;
        curM.joinNote = incM.joinNote;
      }
      if (incM.arriveDate) curM.arriveDate = incM.arriveDate;
      if (incM.arriveFlight) curM.arriveFlight = incM.arriveFlight;
      if (incM.departDate) curM.departDate = incM.departDate;
      if (incM.departFlight) curM.departFlight = incM.departFlight;
      if (incM.note) curM.note = incM.note;
    });

    const incActive = new Set();
    Object.values(clean.votes).forEach((bm) =>
      Object.values(bm).forEach((arr) => arr.forEach((m) => incActive.add(m)))
    );

    getAllBlocks().forEach((block) => {
      const incBlock = clean.votes[block.id];
      if (!incBlock) return;
      if (!state.votes[block.id]) state.votes[block.id] = {};
      const bv = new Set();
      Object.values(incBlock).forEach((arr) => arr.forEach((m) => bv.add(m)));

      if (block.mode === "single") {
        Object.keys(state.votes[block.id]).forEach((oid) => {
          state.votes[block.id][oid] = (state.votes[block.id][oid] || []).filter((m) => !bv.has(m));
        });
      }
      Object.keys(incBlock).forEach((oid) => {
        const set = new Set(state.votes[block.id][oid] || []);
        incBlock[oid].forEach((m) => {
          set.add(m);
          mergedBrothers.add(m);
        });
        state.votes[block.id][oid] = [...set].sort((a, b) => a - b);
      });
    });

    Object.keys(clean.customNotes || {}).forEach((bId) => {
      if (!state.customNotes[bId]) state.customNotes[bId] = {};
      Object.entries(clean.customNotes[bId]).forEach(([mIdx, txt]) => {
        if (txt && String(txt).trim()) {
          state.customNotes[bId][mIdx] = String(txt).trim();
          mergedBrothers.add(Number(mIdx));
        }
      });
    });

    saveState();
    return mergedBrothers.size || incActive.size;
  }

  function checkUrlHashOnBoot() {
    const match = (window.location.hash || "").match(/bkk=([A-Za-z0-9_-]+)/);
    if (!match) return;
    const payload = decodeHashToPayload(match[1]);
    if (!payload) return;
    const count = mergeIncomingPayload(payload);
    const banner = document.getElementById("syncBanner");
    const bannerText = document.getElementById("syncBannerText");
    if (banner && bannerText) {
      bannerText.innerHTML =
        count > 0
          ? `已同步最新名單、航班與 <strong>${count} 位兄弟</strong> 嘅投票紀錄！`
          : `已讀取最新行程與兄弟名單！揀返你自己個名即可投票。`;
      banner.classList.add("is-visible");
    }
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_) {}
  }

  const FirebaseSyncAdapter = {
    isConnected: false,
    init() {
      const cfg = window.FIREBASE_CONFIG;
      if (!cfg || !cfg.enabled || !cfg.databaseURL) {
        this.isConnected = false;
        return;
      }
      if (window.firebase && window.firebase.database) {
        try {
          if (!window.firebase.apps.length) window.firebase.initializeApp(cfg);
          const ref = window.firebase.database().ref(cfg.roomPath || "trips/bkk-outlaw");
          ref.on("value", (snap) => {
            const val = snap.val();
            if (val) {
              const active = state.activeMember;
              const tab = state.activeTab;
              state = sanitizeState(val);
              state.activeMember = active;
              state.activeTab = tab;
              renderAll();
            }
          });
          this.ref = ref;
          this.isConnected = true;
        } catch (_) {}
      }
    },
    push(st) {
      if (!this.isConnected || !this.ref) return;
      this.ref.set({
        thbPerHkd: st.thbPerHkd,
        members: st.members,
        votes: st.votes,
        customNotes: st.customNotes,
        updatedAt: Date.now()
      });
    }
  };

  // =========================================================================
  // 5. HELPERS: DUAL CURRENCY (THB / HKD) & DYNAMIC 9/10 ELIGIBILITY
  // =========================================================================
  function thbToHkd(thb) {
    return Math.round(Number(thb || 0) / (state.thbPerHkd || 4.35));
  }

  function formatNum(n) {
    return Number(n || 0).toLocaleString("en-US");
  }

  function formatThbHkd(minThb, maxThb) {
    if (minThb === 0 && maxThb === 0) {
      return "THB 0 / HK$0（免費）";
    }
    if (maxThb === undefined || maxThb === minThb) {
      return `THB ${formatNum(minThb)} / 約 HK$${formatNum(thbToHkd(minThb))}`;
    }
    return `THB ${formatNum(minThb)}–${formatNum(maxThb)} / 約 HK$${formatNum(thbToHkd(minThb))}–${formatNum(thbToHkd(maxThb))}`;
  }

  function renderBudgetPill(item) {
    if (!Array.isArray(item.budgetThb)) return "";
    const [min, max] = item.budgetThb;
    const unit = item.budgetUnit ? `<span class="budget-pill-unit">${escapeHtml(item.budgetUnit)}</span>` : "";
    return `<div class="budget-pill">${unit}<span>${formatThbHkd(min, max)}</span></div>`;
  }

  function getTabSpecs() {
    const base = [
      { id: "day1", code: "DAY 1", sub: "1/11 抵達", num: "01" },
      { id: "day2", code: "DAY 2", sub: "1/12 派對", num: "02" },
      { id: "day3", code: "DAY 3", sub: "1/13 走廊", num: "03" },
      { id: "day4", code: "DAY 4", sub: "1/14 返港", num: "04" },
      { id: "overview", code: "總覽", sub: "走勢·避雷", num: "HQ", isIntel: true }
    ];
    if (appMode === "admin") {
      base.push({ id: "admin", code: "ADMIN", sub: "名單·航班", num: "ADM", isSpecial: true });
    } else {
      base.push({ id: "locker", code: "我的", sub: "私人版面", num: "ME", isSpecial: true });
    }
    return base;
  }

  function getAllBlocks() {
    const list = [];
    DATA.days.forEach((d) => d.blocks.forEach((b) => list.push(b)));
    return list;
  }

  // Dynamic eligible voter pool per day (excludes Alco or any brother with joinDay > dayNum!)
  function getEligibleMembersForDay(dayNum) {
    const eligible = [];
    state.members.forEach((m, idx) => {
      if (m.joinDay <= dayNum) eligible.push(idx);
    });
    return eligible;
  }

  function getLateJoinersForDay(dayNum) {
    return state.members.filter((m) => m.joinDay > dayNum);
  }

  function isMemberEligibleForBlock(memberIdx, block) {
    const m = state.members[memberIdx];
    return Boolean(m && m.joinDay <= block.dayNum);
  }

  function getOptionVoters(blockId, optId) {
    const block = getAllBlocks().find((b) => b.id === blockId);
    const raw = (state.votes[blockId] && state.votes[blockId][optId]) || [];
    if (!block) return raw;
    return raw.filter((mIdx) => isMemberEligibleForBlock(mIdx, block));
  }

  function getBlockLeadingInfo(block) {
    if (!block || !block.options || !block.options.length) return { max: 0, winners: [], eligibleCount: DATA.meta.memberCount };
    const eligibleCount = getEligibleMembersForDay(block.dayNum).length;
    let max = 0;
    block.options.forEach((opt) => {
      const c = getOptionVoters(block.id, opt.id).length;
      if (c > max) max = c;
    });
    if (max === 0) return { max: 0, winners: [], eligibleCount };
    return {
      max,
      eligibleCount,
      winners: block.options.filter((opt) => getOptionVoters(block.id, opt.id).length === max)
    };
  }

  function countMemberTotalVotes(memberIdx) {
    let total = 0;
    getAllBlocks().forEach((b) => {
      if (!b.options || !isMemberEligibleForBlock(memberIdx, b)) return;
      b.options.forEach((o) => {
        if (getOptionVoters(b.id, o.id).includes(memberIdx)) total += 1;
      });
    });
    return total;
  }

  function getDayVoteProgress(day, memberIdx) {
    const votable = day.blocks.filter((b) => Array.isArray(b.options));
    const eligible = state.members[memberIdx] && state.members[memberIdx].joinDay <= day.dayNum;
    if (!eligible) return { voted: 0, total: votable.length, eligible: false };
    let voted = 0;
    votable.forEach((b) => {
      if (b.options.some((o) => getOptionVoters(b.id, o.id).includes(memberIdx))) voted += 1;
    });
    return { voted, total: votable.length, eligible: true };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPhoneHref(phone) {
    const digits = String(phone || "").replace(/[^\d+]/g, "");
    return digits.length >= 7 ? `tel:${digits}` : "";
  }

  // =========================================================================
  // 6. ACTIONS: MODE SWITCH, TAB SWITCH, VOTING, ADMIN PROFILE EDIT
  // =========================================================================
  function setMode(nextMode) {
    if (isModeLocked) return;
    appMode = nextMode === "brother" ? "brother" : "admin";
    if (appMode === "admin" && state.activeTab === "locker") state.activeTab = "admin";
    if (appMode === "brother" && state.activeTab === "admin") state.activeTab = "locker";
    if (appMode === "brother") {
      const claimed = getClaimedMember();
      if (claimed !== null) {
        state.activeMember = claimed;
      } else {
        openClaimModal();
      }
    }
    saveState();
    renderAll();
    showToast(appMode === "admin" ? "已切換至 ADMIN 總指揮版" : "已切換至 兄弟投票與私人版面");
  }

  function switchTab(tabId, shouldScrollTop) {
    const specs = getTabSpecs();
    if (!specs.some((t) => t.id === tabId)) return;
    state.activeTab = tabId;
    saveState();
    renderTabs();
    renderStage(true);
    if (shouldScrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleVote(blockId, optId, mode) {
    const block = getAllBlocks().find((b) => b.id === blockId);
    const memberIdx = state.activeMember;
    if (block && !isMemberEligibleForBlock(memberIdx, block)) {
      const m = state.members[memberIdx];
      showToast(`${m.name} 將於 Day ${m.joinDay}（${m.joinNote || "稍後"}）會合，本日行程無須投票`);
      return;
    }

    if (!state.votes[blockId]) state.votes[blockId] = {};
    const cur = new Set(state.votes[blockId][optId] || []);

    if (cur.has(memberIdx)) {
      cur.delete(memberIdx);
      state.votes[blockId][optId] = [...cur].sort((a, b) => a - b);
    } else {
      if (mode === "single") {
        Object.keys(state.votes[blockId]).forEach((oid) => {
          state.votes[blockId][oid] = (state.votes[blockId][oid] || []).filter((m) => m !== memberIdx);
        });
      }
      cur.add(memberIdx);
      state.votes[blockId][optId] = [...cur].sort((a, b) => a - b);
    }
    saveState();
    renderAll();
  }

  function updateCustomNote(blockId, value) {
    const block = getAllBlocks().find((b) => b.id === blockId);
    const memberIdx = state.activeMember;
    if (block && !isMemberEligibleForBlock(memberIdx, block)) return;

    if (!state.customNotes[blockId]) state.customNotes[blockId] = {};
    state.customNotes[blockId][memberIdx] = value;

    const customOpt = block && block.options && block.options.find((o) => o.isCustom);
    if (customOpt && value.trim()) {
      const voters = getOptionVoters(blockId, customOpt.id);
      if (!voters.includes(memberIdx)) {
        if (!state.votes[blockId]) state.votes[blockId] = {};
        if (block.mode === "single") {
          Object.keys(state.votes[blockId]).forEach((oid) => {
            state.votes[blockId][oid] = (state.votes[blockId][oid] || []).filter((m) => m !== memberIdx);
          });
        }
        state.votes[blockId][customOpt.id] = [...voters, memberIdx].sort((a, b) => a - b);
      }
    }
    saveState();
    renderHeader();
    renderTabs();
  }

  // =========================================================================
  // 7. RENDERING ENGINE
  // =========================================================================
  function renderAll() {
    renderHeader();
    renderTabs();
    renderStage(false);
  }

  function renderHeader() {
    const curIdx = state.activeMember;
    const curMember = state.members[curIdx];
    const modeSwitcher = document.getElementById("modeSwitcher");
    const brotherRail = document.getElementById("brotherRail");
    const brotherStrip = document.getElementById("brotherHeaderStrip");
    const dockLinkLabel = document.getElementById("dockLinkLabel");

    document.getElementById("activeBrotherName").textContent = curMember.name;
    document.getElementById("activeBrotherCount").textContent = `已投 ${countMemberTotalVotes(curIdx)} 項`;

    if (modeSwitcher) {
      modeSwitcher.style.display = isModeLocked ? "none" : "inline-flex";
      modeSwitcher.querySelectorAll("[data-set-mode]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.setMode === appMode);
      });
    }

    if (dockLinkLabel) {
      dockLinkLabel.textContent = appMode === "admin" ? "複製兄弟邀請連結" : "複製我的投票連結";
    }

    if (appMode === "admin") {
      if (brotherRail) {
        brotherRail.style.display = "flex";
        brotherRail.innerHTML = state.members
          .map((m, idx) => {
            const count = countMemberTotalVotes(idx);
            const isActive = idx === curIdx;
            const lateTag = m.joinDay > 1 ? `·D${m.joinDay}` : "";
            return `
              <button type="button" class="brother-chip ${isActive ? "is-active" : ""}" data-member-idx="${idx}" aria-pressed="${isActive}">
                <span>${escapeHtml(m.name)}${lateTag}</span>
                <span class="chip-dot">${count}</span>
              </button>
            `;
          })
          .join("");
      }
      if (brotherStrip) brotherStrip.style.display = "none";
    } else {
      if (brotherRail) brotherRail.style.display = "none";
      if (brotherStrip) {
        brotherStrip.style.display = "flex";
        const lateChip = curMember.joinDay > 1
          ? `<span class="brother-join-chip">${escapeHtml(curMember.joinNote || `Day ${curMember.joinDay} 加入`)}</span>`
          : `<span class="opt-tag opt-tag--brass">全程 1/11–1/14</span>`;
        document.getElementById("brotherIdBadge").innerHTML = `
          <span>目前身份：<strong>${escapeHtml(curMember.name)}</strong></span>
          ${lateChip}
        `;
      }
    }
  }

  function renderTabs() {
    const specs = getTabSpecs();
    if (!specs.some((t) => t.id === state.activeTab)) {
      state.activeTab = "day1";
    }
    document.getElementById("dayTabs").innerHTML = specs
      .map((t) => {
        const isActive = state.activeTab === t.id;
        const dayObj = DATA.days.find((d) => d.id === t.id);
        const prog = dayObj ? getDayVoteProgress(dayObj, state.activeMember) : null;
        const hasVotes = prog ? prog.voted > 0 : false;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="day-tab ${isActive ? "is-active" : ""} ${t.isIntel ? "day-tab--intel" : ""} ${hasVotes ? "has-my-votes" : ""}"
            data-tab-id="${t.id}"
          >
            <span class="day-tab-dot"></span>
            <span class="day-tab-code">${t.code}</span>
            <span class="day-tab-sub">${t.sub}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderRevolverCard(v) {
    if (!Array.isArray(v.revolverScores) || !v.revolverScores.length) return "";
    const sum = v.revolverScores.reduce((acc, item) => acc + Number(item.score || 0), 0);
    const avg = (sum / v.revolverScores.length).toFixed(1);

    const rowsHtml = v.revolverScores
      .map((item) => {
        const s = Math.max(0, Math.min(5, Number(item.score || 0)));
        let guns = "";
        for (let i = 1; i <= 5; i++) guns += revolverSvg(i <= s);
        return `
          <div class="revolver-row">
            <span class="revolver-label">${escapeHtml(item.label)}</span>
            <span class="revolver-meter" aria-label="${escapeHtml(item.label)} ${s} 分">
              ${guns}
              <span class="revolver-num">${s}/5</span>
            </span>
          </div>
        `;
      })
      .join("");

    const summaryHtml = v.reviewSummary
      ? `<div class="review-summary"><span class="review-summary-tag">真人實測</span>${escapeHtml(v.reviewSummary)}</div>`
      : "";

    return `
      <div class="revolver-card">
        <div class="revolver-head">
          <span class="revolver-title">${revolverSvg(true)} REVOLVER SCORE · 實測槍分</span>
          <span class="revolver-avg">${avg} / 5.0</span>
        </div>
        <div class="revolver-rows">${rowsHtml}</div>
        ${summaryHtml}
      </div>
    `;
  }

  function renderPalazzoGallery(slots) {
    const framesHtml = slots
      .map((slot) => {
        const photoData = palazzoPhotos[slot.id];
        return `
          <div class="gallery-frame ${photoData ? "has-photo" : ""}" data-gallery-slot="${slot.id}" title="點擊上載相片預覽">
            ${photoData ? `<img src="${photoData}" alt="${escapeHtml(slot.label)}" />` : iconSvg("saloon", "w-icon--sm")}
            <span class="gallery-frame-caption">${escapeHtml(slot.label)}</span>
          </div>
        `;
      })
      .join("");

    return `
      <div class="gallery-slot-box">
        <div class="gallery-slot-head">
          <span class="gallery-slot-title">VIP 包廂相簿位 · GALLERY SLOT</span>
          <button type="button" class="gallery-upload-btn" data-gallery-trigger="palazzo_1">+ 放場地相</button>
        </div>
        <div class="gallery-grid">${framesHtml}</div>
      </div>
    `;
  }

  function renderVenueBody(v) {
    const phoneHref = formatPhoneHref(v.phone);
    const phoneHtml = phoneHref
      ? `<a class="btn-venue-phone" href="${phoneHref}">TEL ${escapeHtml(v.phone)}</a>`
      : `<span class="btn-venue-phone">${escapeHtml(v.phone || "待確認")}</span>`;
    const addressHtml = v.address
      ? `<div class="venue-address-line">ADDR · ${escapeHtml(v.address)}</div>`
      : "";
    const galleryHtml = v.hasGallerySlot ? renderPalazzoGallery(v.gallerySlots) : "";
    const revolverHtml = renderRevolverCard(v);

    return `
      <div class="venue-body">
        ${addressHtml}
        <div class="venue-tactical-pair">
          <div class="tactical-item">
            <span class="tactical-label">最佳到訪時段</span>
            <span class="tactical-text">${escapeHtml(v.bestTime)}</span>
          </div>
          <div class="tactical-item">
            <span class="tactical-label">${iconSvg("horseshoe", "w-icon--sm")}順路避塞貼士</span>
            <span class="tactical-text">${escapeHtml(v.trafficTip)}</span>
          </div>
        </div>

        <div class="venue-editorial-notes">
          <div class="editorial-block">
            <span class="editorial-kicker">場地特色</span>${escapeHtml(v.features)}
          </div>
          <div class="editorial-block editorial-block--highlight">
            <span class="editorial-kicker">必點推介</span>${escapeHtml(v.mustTry)}
          </div>
        </div>

        ${revolverHtml}
        ${galleryHtml}

        <div class="venue-actions">
          <a class="btn-venue-map" href="${escapeHtml(v.mapUrl)}" target="_blank" rel="noopener noreferrer">
            Google Maps 直達 ↗
          </a>
          ${phoneHtml}
        </div>
      </div>
    `;
  }

  function renderOptionCard(block, opt, maxVotes, eligibleCount) {
    const voters = getOptionVoters(block.id, opt.id);
    const count = voters.length;
    const denom = Math.max(1, eligibleCount);
    const pct = Math.round((count / denom) * 100);
    const isEligible = isMemberEligibleForBlock(state.activeMember, block);
    const isVoted = isEligible && voters.includes(state.activeMember);
    const isLeading = count > 0 && count === maxVotes;

    const voterBadges = voters
      .map((mIdx) => `<span class="voter-badge ${mIdx === state.activeMember ? "voter-badge--me" : ""}">${escapeHtml(state.members[mIdx].name)}</span>`)
      .join("");

    const hasVenueDetails = Boolean(opt.bestTime && opt.trafficTip && opt.features && opt.mustTry && opt.mapUrl);

    let customInputHtml = "";
    if (opt.isCustom) {
      const myNote = (state.customNotes[block.id] && state.customNotes[block.id][state.activeMember]) || "";
      const allNotes = Object.entries(state.customNotes[block.id] || {})
        .filter(([mIdx, txt]) => txt && String(txt).trim() && isMemberEligibleForBlock(Number(mIdx), block))
        .map(([mIdx, txt]) => `<div class="custom-note-item"><strong>${escapeHtml(state.members[Number(mIdx)].name)}：</strong>${escapeHtml(txt)}</div>`)
        .join("");

      customInputHtml = `
        <div class="custom-input-wrap">
          <input
            type="text"
            class="custom-input"
            data-custom-block="${block.id}"
            value="${escapeHtml(myNote)}"
            placeholder="${isEligible ? escapeHtml(opt.placeholder || "輸入自訂建議...") : "你將於稍後日子會合，本日只供瀏覽"}"
            ${isEligible ? "" : "disabled"}
          />
          ${allNotes ? `<div class="custom-notes-list">${allNotes}</div>` : ""}
        </div>
      `;
    }

    return `
      <div class="option-card ${isVoted ? "is-voted" : ""} ${isLeading ? "is-leading" : ""} ${!isEligible ? "is-ineligible" : ""}">
        <div
          class="option-tap-row"
          role="button"
          tabindex="${isEligible ? "0" : "-1"}"
          data-vote-block="${block.id}"
          data-vote-opt="${opt.id}"
          data-vote-mode="${block.mode}"
          aria-pressed="${isVoted}"
          aria-disabled="${!isEligible}"
        >
          <div class="option-left">
            <div class="vote-box">${isVoted ? "✓" : ""}</div>
            <div class="option-heading-col">
              <div class="option-name">${escapeHtml(opt.name)}</div>
              <div class="option-tags-row">
                ${opt.tag ? `<span class="opt-tag ${opt.isRecommended ? "opt-tag--brass" : ""}">${escapeHtml(opt.tag)}</span>` : ""}
                ${opt.rating ? `<span class="opt-tag opt-tag--rating">★ ${escapeHtml(opt.rating)}</span>` : ""}
                ${opt.hours ? `<span class="opt-tag opt-tag--hours">${escapeHtml(opt.hours)}</span>` : ""}
              </div>
              ${renderBudgetPill(opt)}
              ${opt.desc ? `<div class="option-short-desc">${escapeHtml(opt.desc)}</div>` : ""}
            </div>
          </div>

          <div class="option-right">
            ${isLeading ? `<div class="leading-stamp">${iconSvg("horseshoe", "w-icon--sm w-icon--bone")}🏆 LEADING</div>` : ""}
            <div class="vote-ratio">${count}<span>/${denom} 票</span></div>
            <div class="vote-bar-track"><div class="vote-bar-fill" style="width:${pct}%"></div></div>
            ${voterBadges ? `<div class="voter-initials">${voterBadges}</div>` : ""}
          </div>
        </div>
        ${customInputHtml}
        ${hasVenueDetails ? renderVenueBody(opt) : ""}
      </div>
    `;
  }

  function renderBlockSection(block) {
    const eligibleCount = getEligibleMembersForDay(block.dayNum).length;
    const modeLabel =
      block.type === "info"
        ? "固定行程"
        : `${block.mode === "multi" ? "可多選" : "單選"} · ${eligibleCount}人局`;
    const timeClass = block.type === "transport" ? "time-pill time-pill--transport" : "time-pill";

    let bodyHtml = "";
    if (block.type === "info" && block.venue) {
      const v = block.venue;
      bodyHtml = `
        <div class="venue-card-standalone">
          <div class="venue-standalone-head">
            <div class="venue-standalone-name">${escapeHtml(v.name)}</div>
            <div class="option-tags-row">
              ${v.rating ? `<span class="opt-tag opt-tag--rating">★ ${escapeHtml(v.rating)}</span>` : ""}
              ${v.hours ? `<span class="opt-tag opt-tag--hours">${escapeHtml(v.hours)}</span>` : ""}
            </div>
            ${renderBudgetPill(v)}
          </div>
          ${renderVenueBody(v)}
        </div>
      `;
    } else if (block.options) {
      const { max } = getBlockLeadingInfo(block);
      const isCompact = block.type === "transport" || block.mode === "multi";
      const alertHtml = block.complianceAlert
        ? `<div class="compliance-box"><strong>⚠ 大本營守則：</strong>${escapeHtml(block.complianceAlert)}</div>`
        : "";
      bodyHtml = `
        ${alertHtml}
        <div class="option-stack ${isCompact ? "option-stack--compact" : ""}">
          ${block.options.map((opt) => renderOptionCard(block, opt, max, eligibleCount)).join("")}
        </div>
      `;
    }

    return `
      <section class="block-section" id="block-${block.id}">
        <div class="block-heading">
          <div class="block-heading-left">
            <span class="${timeClass}">${escapeHtml(block.time)}</span>
            <div>
              <h3 class="block-title">${escapeHtml(block.title)}</h3>
              ${block.subtitle ? `<p class="block-subtitle">${escapeHtml(block.subtitle)}</p>` : ""}
            </div>
          </div>
          <span class="mode-pill ${block.mode === "multi" ? "mode-pill--multi" : ""}">${modeLabel}</span>
        </div>
        ${bodyHtml}
      </section>
    `;
  }

  function renderDayChapter(dayId) {
    const specs = getTabSpecs();
    const dayIdx = DATA.days.findIndex((d) => d.id === dayId);
    const day = DATA.days[dayIdx];
    const spec = specs[dayIdx];
    const prog = getDayVoteProgress(day, state.activeMember);
    const eligibleCount = getEligibleMembersForDay(day.dayNum).length;
    const lateJoiners = getLateJoinersForDay(day.dayNum);
    const activeMemberObj = state.members[state.activeMember];

    const ribbonHtml =
      dayId === "day1"
        ? `
          <div class="dossier-ribbon">
            <div class="ribbon-left">
              ${iconSvg("stetson", "w-icon--md")}
              <div style="min-width:0">
                <div class="ribbon-title-en">BANGKOK OUTLAW</div>
                <div class="ribbon-title-zh">1/11–1/14 曼谷十虎行動手冊 · 1 HKD ≈ ${state.thbPerHkd} THB</div>
              </div>
            </div>
            <a class="ribbon-hq-btn" href="${escapeHtml(DATA.hq.mapUrl)}" target="_blank" rel="noopener noreferrer">大本營 ↗</a>
          </div>
        `
        : "";

    // Late joiner notice (e.g., Alco viewing Day 1 or Day 2, OR showing 9-person pool notice)
    let lateBannerHtml = "";
    if (!prog.eligible) {
      lateBannerHtml = `
        <div class="alco-notice">
          <strong>⏳ ${escapeHtml(activeMemberObj.name)} 專屬提示：</strong>
          你設定為 <strong>${escapeHtml(activeMemberObj.joinNote || `Day ${activeMemberObj.joinDay} 加入`)}</strong>，本日所有投票已自動排除你（以 <strong>${eligibleCount} 人</strong> 為滿票）。本日只供瀏覽，請由 <strong>DAY ${activeMemberObj.joinDay}</strong> 起參與投票！
        </div>
      `;
    } else if (lateJoiners.length > 0) {
      const names = lateJoiners.map((m) => `${m.name}（${m.joinNote || `Day ${m.joinDay} 加入`}）`).join("、");
      lateBannerHtml = `
        <div class="alco-notice">
          <strong>🎯 本日動態人數：${eligibleCount} 人局</strong>（已自動減去未到步兄弟：${escapeHtml(names)}）
        </div>
      `;
    }

    const prevSpec = dayIdx > 0 ? specs[dayIdx - 1] : null;
    const nextSpec = specs[dayIdx + 1];

    const pagerHtml = `
      <div class="chapter-pager">
        ${
          prevSpec
            ? `<button type="button" class="pager-btn" data-goto-tab="${prevSpec.id}">
                 <span class="pager-dir">← 上一日</span>
                 <span class="pager-label">${prevSpec.code} · ${prevSpec.sub}</span>
               </button>`
            : ""
        }
        ${
          nextSpec
            ? `<button type="button" class="pager-btn pager-btn--next ${!prevSpec ? "pager-btn--full" : ""}" data-goto-tab="${nextSpec.id}">
                 <span class="pager-dir">${nextSpec.id === "overview" ? "總覽與避雷 →" : "下一日 →"}</span>
                 <span class="pager-label">${nextSpec.code} · ${nextSpec.sub}</span>
               </button>`
            : ""
        }
      </div>
    `;

    return `
      ${ribbonHtml}
      <header class="chapter-hero chapter-hero--${day.id}">
        <span class="chapter-watermark">${spec.num}</span>
        <div class="chapter-top-row">
          <div class="chapter-medallion">${iconSvg(day.icon, "w-icon--md")}</div>
          <div>
            <div class="chapter-kicker">
              <span class="chapter-code">${escapeHtml(day.code)}</span>
              <span class="chapter-date">${escapeHtml(day.date)}</span>
              <span class="eligible-badge">${eligibleCount}人投票</span>
            </div>
          </div>
        </div>
        <h1 class="chapter-theme">${escapeHtml(day.theme)}</h1>
        <div class="chapter-meta-bar">
          <span class="chapter-route-pill">${iconSvg("horseshoe", "w-icon--sm")}${escapeHtml(day.summaryTag)}</span>
          <span class="chapter-progress-pill">${prog.eligible ? `你已投 ${prog.voted}/${prog.total} 項` : "只供瀏覽"}</span>
        </div>
      </header>
      ${lateBannerHtml}
      ${day.blocks.map(renderBlockSection).join("")}
      ${pagerHtml}
    `;
  }

  function renderOverviewStage() {
    const blocksById = {};
    getAllBlocks().forEach((b) => (blocksById[b.id] = b));

    const summarySpecs = [
      { label: "D1 晚餐", blockId: "d1_dinner", tab: "day1" },
      { label: "D1 夜場", blockId: "d1_night", tab: "day1" },
      { label: "D1 交通", blockId: "d1_transport", tab: "day1" },
      { label: "D2 派對", blockId: "d2_party", tab: "day2" },
      { label: "D2 交通", blockId: "d2_transport", tab: "day2" },
      { label: "D3 晚餐", blockId: "d3_dinner", tab: "day3" },
      { label: "D3 夜場", blockId: "d3_corridor", tab: "day3" },
      { label: "D3 交通", blockId: "d3_transport", tab: "day3" },
      { label: "D4 機場車", blockId: "d4_transport", tab: "day4" }
    ];

    const consensusRows = summarySpecs
      .map((spec) => {
        const block = blocksById[spec.blockId];
        const { max, winners, eligibleCount } = getBlockLeadingInfo(block);
        let pickHtml = `<span class="consensus-pick is-empty">尚未有投票（點擊前往）</span>`;
        let scoreHtml = `<span class="consensus-score">0/${eligibleCount}</span>`;

        if (max > 0 && winners.length > 0) {
          const names = winners.map((w) => w.name.split("（")[0].split("：")[0]).join(" / ");
          pickHtml = `<span class="consensus-pick">${escapeHtml((winners.length > 1 ? "[平手] " : "") + names)}</span>`;
          scoreHtml = `<span class="consensus-score">${max}/${eligibleCount} 票</span>`;
        }
        return `
          <div class="consensus-row" data-goto-tab="${spec.tab}" title="點擊跳轉投票">
            <span class="consensus-slot">${spec.label}</span>
            ${pickHtml}
            ${scoreHtml}
          </div>
        `;
      })
      .join("");

    // 10-Brother Flight Roster Summary
    const rosterRows = state.members
      .map((m, i) => {
        const arr = [m.arriveDate, m.arriveFlight].filter(Boolean).join(" ") || "去程待填";
        const dep = [m.departDate, m.departFlight].filter(Boolean).join(" ") || "回程待填";
        const late = m.joinDay > 1 ? ` · ${m.joinNote || `Day ${m.joinDay}加入`}` : "";
        return `
          <div class="roster-row">
            <div>
              <div class="roster-name">${String(i + 1).padStart(2, "0")}. ${escapeHtml(m.name)}</div>
              <div style="font-size:0.68rem;color:var(--brass)">${m.joinDay > 1 ? escapeHtml(late.slice(3)) : "全程 1/11–1/14"}</div>
            </div>
            <div class="roster-flights">
              <div>去：${escapeHtml(arr)}</div>
              <div>返：${escapeHtml(dep)}</div>
            </div>
          </div>
        `;
      })
      .join("");

    const intel = DATA.intelAlerts;
    const closedHtml = intel.closedVenues
      .map(
        (v) => `
        <div class="intel-row">
          <div>
            <div class="intel-name">${escapeHtml(v.name)}</div>
            <div class="intel-note">${escapeHtml(v.note)}</div>
          </div>
          <span class="intel-status">${escapeHtml(v.status)}</span>
        </div>
      `
      )
      .join("");

    const restDayHtml = intel.closedDays
      .map(
        (v) => `
        <div class="intel-row">
          <div>
            <div class="intel-name">${escapeHtml(v.name)}</div>
            <div class="intel-note">${escapeHtml(v.note)}</div>
          </div>
          <span class="intel-status intel-status--warn">${escapeHtml(v.status)}</span>
        </div>
      `
      )
      .join("");

    const lastTabId = appMode === "admin" ? "admin" : "locker";
    const lastTabLabel = appMode === "admin" ? "ADMIN · 名單與航班" : "我的 · 私人版面";

    return `
      <header class="chapter-hero chapter-hero--overview">
        <div class="overview-emblem">
          <span class="overview-rule"></span>
          ${iconSvg("stetson", "w-icon--lg")}
          <span class="overview-rule"></span>
        </div>
        <h1 class="overview-title-en">BANGKOK OUTLAW</h1>
        <p class="overview-title-zh">1/11–1/14 曼谷十虎行動手冊 · 全程總覽</p>
      </header>

      <section class="hq-card">
        <div class="hq-label">${iconSvg("saddle", "w-icon--sm")} BASECAMP · 大本營住宿</div>
        <div class="hq-name">${escapeHtml(DATA.hq.name)}</div>
        <div class="hq-address">地址：${escapeHtml(state.hqAddress)} · ${escapeHtml(DATA.hq.note)}</div>
        <a class="btn-venue-map" href="${escapeHtml(DATA.hq.mapUrl)}" target="_blank" rel="noopener noreferrer">
          Google Maps 大本營定位 ↗
        </a>
      </section>

      <section class="consensus-card">
        <div class="consensus-head">
          <span class="consensus-title">${iconSvg("horseshoe", "w-icon--sm")} LIVE CONSENSUS · 十虎投票總表</span>
          <span class="consensus-sync-pill ${FirebaseSyncAdapter.isConnected ? "consensus-sync-pill--live" : ""}" data-open-report="1">
            ${FirebaseSyncAdapter.isConnected ? "FIREBASE LIVE" : "LOCAL + HASH"}
          </span>
        </div>
        <div class="consensus-grid">${consensusRows}</div>
      </section>

      <section class="consensus-card">
        <div class="consensus-head">
          <span class="consensus-title">${iconSvg("stetson", "w-icon--sm")} SQUAD ROSTER · 10 人航班與會合總表</span>
          ${appMode === "admin" ? `<button type="button" class="btn-rename" data-goto-tab="admin">去 Admin 編輯</button>` : ""}
        </div>
        <div class="roster-list">${rosterRows}</div>
      </section>

      <section class="intel-card">
        <div class="intel-head">
          <h2 class="intel-title">${iconSvg("saloon", "w-icon--rust")} 避雷情報卡 · BLACKLIST</h2>
          <span class="intel-date">${escapeHtml(intel.verifiedDate)}</span>
        </div>
        <div class="intel-subhead">已結業切勿前往（免白行）</div>
        <div class="intel-list">${closedHtml}</div>
        <div class="intel-subhead">公休提醒</div>
        <div class="intel-list">${restDayHtml}</div>
      </section>

      <div class="chapter-pager">
        <button type="button" class="pager-btn" data-goto-tab="day4">
          <span class="pager-dir">← 返回</span>
          <span class="pager-label">DAY 4 · 1/14 返港</span>
        </button>
        <button type="button" class="pager-btn pager-btn--next" data-goto-tab="${lastTabId}">
          <span class="pager-dir">前往 →</span>
          <span class="pager-label">${lastTabLabel}</span>
        </button>
      </div>
    `;
  }

  // =========================================================================
  // 8. ADMIN CONSOLE TAB (10-BROTHER NAMES, ALCO JOIN RULE, FLIGHTS & LINK)
  // =========================================================================
  function renderAdminStage() {
    const memberCards = state.members
      .map((m, idx) => {
        const optsHtml = JOIN_DAY_OPTIONS.map(
          (o) => `<option value="${o.day}" ${m.joinDay === o.day ? "selected" : ""}>${o.label}</option>`
        ).join("");
        return `
          <div class="admin-member-card ${m.joinDay > 1 ? "is-late" : ""}" data-admin-card="${idx}">
            <div class="admin-member-head">
              <span class="admin-slot-tag">MEMBER ${String(idx + 1).padStart(2, "0")}${isAlcoName(m.name) ? " · ALCO 自動 1/13 中午制" : ""}</span>
              <span class="opt-tag ${m.joinDay > 1 ? "opt-tag--brass" : ""}">
                ${m.joinDay > 1 ? `Day ${m.joinDay} 起投票` : "全程投票"}
              </span>
            </div>

            <div class="admin-field-grid">
              <div class="admin-field">
                <label>兄弟花名</label>
                <input type="text" class="admin-input" data-admin-idx="${idx}" data-admin-field="name" maxlength="16" value="${escapeHtml(m.name)}" placeholder="輸入花名" />
              </div>
              <div class="admin-field">
                <label>會合日子（自動調整投票分母）</label>
                <select class="admin-select" data-admin-idx="${idx}" data-admin-field="joinDay">
                  ${optsHtml}
                </select>
              </div>
              <div class="admin-field">
                <label>去程抵達日期</label>
                <input type="text" class="admin-input" data-admin-idx="${idx}" data-admin-field="arriveDate" value="${escapeHtml(m.arriveDate)}" placeholder="留空待填（如 1/11）" />
              </div>
              <div class="admin-field">
                <label>去程航班與時間</label>
                <input type="text" class="admin-input" data-admin-idx="${idx}" data-admin-field="arriveFlight" value="${escapeHtml(m.arriveFlight)}" placeholder="留空待填（如 CX751 13:20）" />
              </div>
              <div class="admin-field">
                <label>回程返港日期</label>
                <input type="text" class="admin-input" data-admin-idx="${idx}" data-admin-field="departDate" value="${escapeHtml(m.departDate)}" placeholder="留空待填（如 1/14）" />
              </div>
              <div class="admin-field">
                <label>回程航班與時間</label>
                <input type="text" class="admin-input" data-admin-idx="${idx}" data-admin-field="departFlight" value="${escapeHtml(m.departFlight)}" placeholder="留空待填（如 CX702 18:45）" />
              </div>
              <div class="admin-field admin-field--full">
                <label>備註（分房／特別安排）</label>
                <input type="text" class="admin-input" data-admin-idx="${idx}" data-admin-field="note" value="${escapeHtml(m.note)}" placeholder="留空待填..." />
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <header class="chapter-hero chapter-hero--day1">
        <span class="chapter-watermark">ADM</span>
        <div class="chapter-top-row">
          <div class="chapter-medallion">${iconSvg("stetson", "w-icon--md")}</div>
          <div>
            <div class="chapter-kicker">
              <span class="chapter-code">ADMIN COMMAND</span>
              <span class="chapter-date">10 人團長控制台</span>
            </div>
          </div>
        </div>
        <h1 class="chapter-theme">十虎花名、航班資訊與兄弟邀請發佈</h1>
        <div class="chapter-meta-bar">
          <span class="chapter-route-pill">${iconSvg("horseshoe", "w-icon--sm")}凡名為 Alco（無論擺邊格）自動設 1/13 中午會合</span>
        </div>
      </header>

      <section class="admin-toolbar">
        <div class="admin-rate-row">
          <span class="admin-rate-label">泰銖 ⇄ 港幣顯示匯率（全站即時套用）</span>
          <span class="admin-rate-input-wrap">
            1 HKD =
            <input type="number" step="0.05" min="1" max="20" class="admin-rate-input" id="adminRateInput" value="${state.thbPerHkd}" />
            THB
          </span>
        </div>
        <div class="admin-invite-row">
          <button type="button" class="btn-primary-brass" id="btnCopyBrotherInvite">複製兄弟版邀請連結</button>
          <button type="button" class="btn-secondary-oak" data-set-mode="brother">即時預覽兄弟版 →</button>
        </div>
      </section>

      <div class="admin-member-list">${memberCards}</div>
    `;
  }

  // =========================================================================
  // 9. BROTHER PRIVATE LOCKER TAB (我的固定私人版面 — LOCAL-ONLY)
  // =========================================================================
  function renderLockerStage() {
    const idx = state.activeMember;
    const member = state.members[idx];
    const locker = loadPrivateLocker(idx);

    const arrStr = [member.arriveDate, member.arriveFlight].filter(Boolean).join(" · ");
    const depStr = [member.departDate, member.departFlight].filter(Boolean).join(" · ");

    const packHtml = locker.packing
      .map(
        (item, pIdx) => `
        <div class="pack-row ${item.done ? "is-done" : ""}" data-pack-idx="${pIdx}">
          <span class="pack-check">${item.done ? "✓" : ""}</span>
          <span>${escapeHtml(item.text)}</span>
        </div>
      `
      )
      .join("");

    const totalThb = locker.expenses.reduce((s, e) => s + Number(e.thb || 0), 0);
    const expenseItemsHtml = locker.expenses.length
      ? locker.expenses
          .map(
            (e) => `
            <div class="expense-item">
              <div>
                <div style="font-weight:600;color:var(--bone)">${escapeHtml(e.title)}</div>
                <div style="font-family:var(--font-mono);font-size:0.7rem;color:var(--brass-bright)">
                  THB ${formatNum(e.thb)} / 約 HK$${formatNum(thbToHkd(e.thb))}
                </div>
              </div>
              <button type="button" class="expense-del" data-exp-del="${e.id}">刪除</button>
            </div>
          `
          )
          .join("")
      : `<div style="font-size:0.75rem;color:var(--gunmetal);padding:4px 2px">未有個人開支紀錄，可隨時輸入泰銖自動折算港幣。</div>`;

    return `
      <header class="chapter-hero chapter-hero--day2">
        <span class="chapter-watermark">ME</span>
        <div class="chapter-top-row">
          <div class="chapter-medallion">${iconSvg("saddle", "w-icon--md")}</div>
          <div>
            <div class="chapter-kicker">
              <span class="chapter-code">MY PRIVATE LOCKER</span>
              <span class="chapter-date">${escapeHtml(member.name)} 專屬</span>
            </div>
          </div>
        </div>
        <h1 class="chapter-theme">${escapeHtml(member.name)} 嘅固定私人版面</h1>
        <div class="chapter-meta-bar">
          <span class="chapter-route-pill">${iconSvg("horseshoe", "w-icon--sm")}${member.joinDay > 1 ? escapeHtml(member.joinNote || `Day ${member.joinDay} 加入`) : "全程 1/11–1/14 參與"}</span>
          <span class="chapter-progress-pill">已投 ${countMemberTotalVotes(idx)} 項</span>
        </div>
      </header>

      <div class="privacy-shield">
        <span>🔒</span>
        <span><strong>本機私密儲存：</strong>以下所有私人備忘、打包清單及個人記帳只儲存於你呢部手機，分享投票連結去 WhatsApp 群組時<strong>絕對唔會外洩</strong>。</span>
      </div>

      <section class="locker-card">
        <h2 class="locker-title"><span>✈ 我的航班與行程資料</span></h2>
        <div class="flight-summary-grid">
          <div class="flight-box">
            <div class="flight-box-k">去程抵達 BKK</div>
            <div class="flight-box-v ${arrStr ? "" : "is-empty"}">${escapeHtml(arrStr || "團長待更新")}</div>
          </div>
          <div class="flight-box">
            <div class="flight-box-k">回程返港 HKG</div>
            <div class="flight-box-v ${depStr ? "" : "is-empty"}">${escapeHtml(depStr || "團長待更新")}</div>
          </div>
        </div>
        <div class="admin-field">
          <label>我的私人機票確認碼 / 座位 / 保險編號</label>
          <input type="text" class="admin-input" id="lockerPnrInput" value="${escapeHtml(locker.pnrNote)}" placeholder="例如：PNR ABC123 · 座位 42A · 保險單號..." />
        </div>
      </section>

      <section class="locker-card">
        <h2 class="locker-title"><span>📝 我的私人隨手記</span><span style="font-family:var(--font-mono);font-size:0.66rem;color:var(--gunmetal)">自動儲存</span></h2>
        <textarea class="locker-textarea" id="lockerMemoInput" placeholder="寫低你嘅私人行程備註、想買嘅手信清單、預算上限或聯絡人資料...">${escapeHtml(locker.memo)}</textarea>
      </section>

      <section class="locker-card">
        <h2 class="locker-title"><span>💰 我的私人開支記帳（THB / HKD）</span></h2>
        <div class="expense-totals">
          <span>個人總計</span>
          <span style="color:var(--brass-bright)">THB ${formatNum(totalThb)} / 約 HK$${formatNum(thbToHkd(totalThb))}</span>
        </div>
        <div class="expense-form">
          <input type="text" class="admin-input" id="expTitleInput" placeholder="項目（如開瓶／手信）" />
          <input type="number" class="admin-input" id="expThbInput" placeholder="THB 金額" min="0" />
          <button type="button" class="btn-primary-brass" style="padding:7px 8px;font-size:0.75rem" id="btnAddExpense">記帳</button>
        </div>
        <div class="expense-list">${expenseItemsHtml}</div>
      </section>

      <section class="locker-card">
        <h2 class="locker-title"><span>🎒 我的個人出發打包清單</span></h2>
        <div class="pack-list">${packHtml}</div>
        <div style="display:grid;grid-template-columns:1fr auto;gap:6px">
          <input type="text" class="admin-input" id="packAddInput" placeholder="新增自訂物品（如相機／藥品）..." />
          <button type="button" class="btn-secondary-oak" style="padding:7px 12px;font-size:0.76rem" id="btnAddPack">新增</button>
        </div>
      </section>
    `;
  }

  function renderStage(animate) {
    const stage = document.getElementById("stageRoot");
    if (animate) {
      stage.classList.remove("stage-view");
      void stage.offsetWidth;
      stage.classList.add("stage-view");
    }
    if (state.activeTab === "overview") {
      stage.innerHTML = renderOverviewStage();
    } else if (state.activeTab === "admin" && appMode === "admin") {
      stage.innerHTML = renderAdminStage();
    } else if (state.activeTab === "locker" && appMode === "brother") {
      stage.innerHTML = renderLockerStage();
    } else {
      const validDay = DATA.days.some((d) => d.id === state.activeTab) ? state.activeTab : "day1";
      stage.innerHTML = renderDayChapter(validDay);
    }
  }

  function renderYoutuberDrawer() {
    const root = document.getElementById("ytDrawerRoot");
    if (!root || !Array.isArray(DATA.youtuberRefs)) return;

    const itemsHtml = DATA.youtuberRefs
      .map(
        (ref) => `
        <div class="yt-item">
          <div class="yt-item-top">
            <span class="yt-creator">${escapeHtml(ref.creator)}</span>
            <span class="yt-tag">${escapeHtml(ref.tag)}</span>
          </div>
          <div class="yt-desc">${escapeHtml(ref.desc)}</div>
          <div class="yt-links">
            <a class="btn-yt-watch" href="${escapeHtml(ref.url)}" target="_blank" rel="noopener noreferrer">▶ 睇實測片 ↗</a>
            ${ref.channelUrl ? `<a class="btn-yt-channel" href="${escapeHtml(ref.channelUrl)}" target="_blank" rel="noopener noreferrer">頻道主頁 ↗</a>` : ""}
          </div>
        </div>
      `
      )
      .join("");

    root.innerHTML = `
      <div class="yt-drawer" id="ytDrawer">
        <button type="button" class="yt-drawer-toggle" id="ytDrawerToggle" aria-expanded="false" aria-controls="ytDrawerBody">
          <div class="yt-drawer-left">
            ${iconSvg("saloon", "w-icon--md")}
            <div>
              <div class="yt-drawer-title">YouTuber 實測片參考庫</div>
              <div class="yt-drawer-sub">桑尼・S教練・小黃・高哥・SaWaDiKa・THE PIMP 官方</div>
            </div>
          </div>
          <div class="yt-drawer-right">
            <span class="yt-count-pill">${DATA.youtuberRefs.length} 頻道</span>
            <span class="yt-chevron">▾</span>
          </div>
        </button>
        <div class="yt-drawer-body" id="ytDrawerBody">
          <div class="yt-list">${itemsHtml}</div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 10. SHARE URLS & WHATSAPP BATTLE REPORT (WITH THB/HKD + 9/10 DENOMINATOR)
  // =========================================================================
  function buildShareUrl(forceBrotherMode) {
    const encoded = encodeStateToHash(state);
    const loc = window.location;
    if (loc.protocol === "http:" || loc.protocol === "https:") {
      const dir = loc.pathname.endsWith("/")
        ? loc.pathname
        : loc.pathname.substring(0, loc.pathname.lastIndexOf("/") + 1);
      return `${loc.origin}${dir}brother.html#bkk=${encoded}`;
    }
    const baseNoHash = window.location.href.split("#")[0];
    const baseUrl = baseNoHash.split("?")[0];
    return `${baseUrl}?mode=brother&lock=1#bkk=${encoded}`;
  }

  function buildWhatsAppReport() {
    const curName = state.members[state.activeMember].name;
    const lines = [
      "🥃 *BANGKOK OUTLAW · 1/11–1/14 曼谷十虎投票戰報*",
      `📍 大本營：${DATA.hq.name}`,
      `🙋 更新成員：${curName}｜匯率 1 HKD ≈ ${state.thbPerHkd} THB`,
      "━━━━━━━━━━━━━━━━━━"
    ];

    DATA.days.forEach((day) => {
      const denom = getEligibleMembersForDay(day.dayNum).length;
      lines.push(`\n*【${day.code}｜${day.date} · ${denom}人局】*`);
      day.blocks.forEach((block) => {
        if (!block.options) return;
        const { max, winners, eligibleCount } = getBlockLeadingInfo(block);
        if (max === 0) {
          lines.push(`• ${block.title}：未有投票`);
          return;
        }
        if (block.mode === "multi") {
          const ranked = block.options
            .map((o) => ({ o, c: getOptionVoters(block.id, o.id).length }))
            .filter((x) => x.c > 0)
            .sort((a, b) => b.c - a.c)
            .slice(0, 4);
          lines.push(`• ${block.title}：`);
          ranked.forEach((r) => {
            const p = Array.isArray(r.o.budgetThb) ? ` [${formatThbHkd(r.o.budgetThb[0], r.o.budgetThb[1])}]` : "";
            lines.push(`   - ${r.o.name}（${r.c}/${eligibleCount} 票）${p}`);
          });
        } else {
          const topStr = winners
            .map((w) => {
              const p = Array.isArray(w.budgetThb) ? ` [${formatThbHkd(w.budgetThb[0], w.budgetThb[1])}]` : "";
              return `${w.name}${p}`;
            })
            .join(" / ");
          lines.push(`• ${block.title}：🏆 ${topStr}（${max}/${eligibleCount} 票）`);
        }
        const notes = state.customNotes[block.id];
        if (notes) {
          Object.entries(notes).forEach(([mIdx, txt]) => {
            if (txt && txt.trim() && isMemberEligibleForBlock(Number(mIdx), block)) {
              lines.push(`   ↳ ${state.members[Number(mIdx)].name} 備註：${txt.trim()}`);
            }
          });
        }
      });
    });

    lines.push(
      "\n━━━━━━━━━━━━━━━━━━",
      "👇 兄弟請撳連結打開【兄弟版】，揀返你自己個名即可投票＋用自己嘅私人版面：",
      buildShareUrl(true)
    );
    return lines.join("\n");
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
    return ok;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-shown"), 2500);
  }

  // =========================================================================
  // 11. MODALS & EVENT DELEGATION
  // =========================================================================
  function openClaimModal() {
    const grid = document.getElementById("claimGrid");
    if (!grid) return;
    grid.innerHTML = state.members
      .map((m, idx) => {
        const meta = m.joinDay > 1 ? (m.joinNote || `Day ${m.joinDay} 加入`) : "全程 1/11–1/14";
        return `
          <button type="button" class="claim-btn" data-claim-idx="${idx}">
            <span class="claim-name">${escapeHtml(m.name)}</span>
            <span class="claim-meta">${escapeHtml(meta)}</span>
          </button>
        `;
      })
      .join("");
    document.getElementById("claimModal").classList.add("is-open");
  }

  function openReportModal() {
    const text = buildWhatsAppReport();
    document.getElementById("reportTextarea").value = text;
    document.getElementById("btnLaunchWa").href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    document.getElementById("reportModal").classList.add("is-open");
  }

  let pendingGallerySlotId = null;

  function bindEvents() {
    // Top Admin/Brother Mode Switcher
    const modeSwitcher = document.getElementById("modeSwitcher");
    if (modeSwitcher) {
      modeSwitcher.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-set-mode]");
        if (btn) setMode(btn.dataset.setMode);
      });
    }

    // Admin 10-Brother Quick Rail
    const rail = document.getElementById("brotherRail");
    if (rail) {
      rail.addEventListener("click", (e) => {
        const chip = e.target.closest("[data-member-idx]");
        if (!chip) return;
        state.activeMember = Number(chip.dataset.memberIdx);
        saveState();
        renderAll();
        showToast(`已切換身份：${state.members[state.activeMember].name}`);
      });
    }

    // Brother Mode Switch Claim button
    document.querySelectorAll("#btnSwitchClaim").forEach((btn) => {
      btn.addEventListener("click", openClaimModal);
    });

    // Claim Modal Selection
    const claimGrid = document.getElementById("claimGrid");
    if (claimGrid) {
      claimGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-claim-idx]");
        if (!btn) return;
        const idx = Number(btn.dataset.claimIdx);
        setClaimedMember(idx);
        document.getElementById("claimModal").classList.remove("is-open");
        renderAll();
        showToast(`已鎖定兄弟身份：${state.members[idx].name}`);
      });
    }

    const closeClaim = document.getElementById("btnCloseClaim");
    if (closeClaim) {
      closeClaim.addEventListener("click", () => {
        document.getElementById("claimModal").classList.remove("is-open");
      });
    }

    // 6-Tab Day Bar
    document.getElementById("dayTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab-id]");
      if (btn) switchTab(btn.dataset.tabId, true);
    });

    // Main Stage Delegated Clicks (Voting, Pager, Gallery, Admin Buttons, Locker Actions)
    const stageRoot = document.getElementById("stageRoot");
    stageRoot.addEventListener("click", async (e) => {
      if (e.target.closest("a") || e.target.closest("input") || e.target.closest("select") || e.target.closest("textarea")) return;

      const modeBtn = e.target.closest("[data-set-mode]");
      if (modeBtn) {
        setMode(modeBtn.dataset.setMode);
        return;
      }

      if (e.target.closest("#btnCopyBrotherInvite")) {
        const ok = await copyToClipboard(buildShareUrl(true));
        showToast(ok ? "已複製兄弟版邀請連結（含最新名單與航班）！" : "請於 WhatsApp 戰報複製連結");
        return;
      }

      // Private Locker: Packing checklist toggle
      const packRow = e.target.closest("[data-pack-idx]");
      if (packRow) {
        const pIdx = Number(packRow.dataset.packIdx);
        const locker = loadPrivateLocker(state.activeMember);
        if (locker.packing[pIdx]) {
          locker.packing[pIdx].done = !locker.packing[pIdx].done;
          savePrivateLocker(state.activeMember, locker);
          renderStage(false);
        }
        return;
      }

      // Private Locker: Add custom packing item
      if (e.target.closest("#btnAddPack")) {
        const inp = document.getElementById("packAddInput");
        const text = inp && inp.value.trim();
        if (!text) return;
        const locker = loadPrivateLocker(state.activeMember);
        locker.packing.push({ text, done: false });
        savePrivateLocker(state.activeMember, locker);
        renderStage(false);
        showToast("已加入個人打包清單");
        return;
      }

      // Private Locker: Add expense (THB -> HKD auto)
      if (e.target.closest("#btnAddExpense")) {
        const tInp = document.getElementById("expTitleInput");
        const aInp = document.getElementById("expThbInput");
        const title = tInp && tInp.value.trim();
        const thb = Number(aInp && aInp.value);
        if (!title || !Number.isFinite(thb) || thb <= 0) {
          showToast("請輸入項目名稱及泰銖金額");
          return;
        }
        const locker = loadPrivateLocker(state.activeMember);
        locker.expenses.unshift({ id: String(Date.now()), title, thb: Math.round(thb) });
        savePrivateLocker(state.activeMember, locker);
        renderStage(false);
        showToast(`已記帳 THB ${formatNum(thb)}（約 HK$${formatNum(thbToHkd(thb))}）`);
        return;
      }

      // Private Locker: Delete expense
      const delBtn = e.target.closest("[data-exp-del]");
      if (delBtn) {
        const locker = loadPrivateLocker(state.activeMember);
        locker.expenses = locker.expenses.filter((x) => x.id !== delBtn.dataset.expDel);
        savePrivateLocker(state.activeMember, locker);
        renderStage(false);
        return;
      }

      const gotoEl = e.target.closest("[data-goto-tab]");
      if (gotoEl) {
        switchTab(gotoEl.dataset.gotoTab, true);
        return;
      }

      if (e.target.closest("[data-open-report]")) {
        openReportModal();
        return;
      }

      const gal = e.target.closest("[data-gallery-slot], [data-gallery-trigger]");
      if (gal) {
        pendingGallerySlotId = gal.dataset.gallerySlot || gal.dataset.galleryTrigger;
        document.getElementById("galleryFileInput").click();
        return;
      }

      const tapRow = e.target.closest("[data-vote-block]");
      if (tapRow) {
        toggleVote(tapRow.dataset.voteBlock, tapRow.dataset.voteOpt, tapRow.dataset.voteMode);
      }
    });

    stageRoot.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const tapRow = e.target.closest("[data-vote-block]");
      if (!tapRow) return;
      e.preventDefault();
      toggleVote(tapRow.dataset.voteBlock, tapRow.dataset.voteOpt, tapRow.dataset.voteMode);
    });

    // Stage Inputs (Custom transport notes, Admin roster/flights, Private Locker memo/PNR)
    stageRoot.addEventListener("input", (e) => {
      const target = e.target;

      // Custom transport note
      const customInp = target.closest("[data-custom-block]");
      if (customInp) {
        updateCustomNote(customInp.dataset.customBlock, customInp.value);
        return;
      }

      // Admin THB/HKD rate
      if (target.id === "adminRateInput") {
        const r = Number(target.value);
        if (Number.isFinite(r) && r >= 1 && r <= 20) {
          state.thbPerHkd = Math.round(r * 100) / 100;
          saveState();
        }
        return;
      }

      // Admin Member Profile Inputs
      if (target.dataset && target.dataset.adminField) {
        const idx = Number(target.dataset.adminIdx);
        const field = target.dataset.adminField;
        const m = state.members[idx];
        if (!m) return;
        if (field === "name") {
          m.name = target.value.trim().slice(0, 16) || `兄弟 ${idx + 1}`;
          // Auto-apply 1/13 noon rule whenever a brother is named Alco!
          if (isAlcoName(m.name) && m.joinDay < 3) {
            m.joinDay = 3;
            m.joinNote = "1/13 中午加入";
          }
          saveState();
          renderHeader();
          renderTabs();
        } else if (field !== "joinDay") {
          m[field] = target.value.trim();
          saveState();
        }
        return;
      }

      // Private Locker PNR & Memo autosave
      if (target.id === "lockerPnrInput" || target.id === "lockerMemoInput") {
        const locker = loadPrivateLocker(state.activeMember);
        if (target.id === "lockerPnrInput") locker.pnrNote = target.value;
        if (target.id === "lockerMemoInput") locker.memo = target.value;
        savePrivateLocker(state.activeMember, locker);
      }
    });

    stageRoot.addEventListener("change", (e) => {
      const target = e.target;
      const customInp = target.closest("[data-custom-block]");
      if (customInp) {
        updateCustomNote(customInp.dataset.customBlock, customInp.value);
        renderStage(false);
        return;
      }

      if (target.dataset && target.dataset.adminField === "joinDay") {
        const idx = Number(target.dataset.adminIdx);
        const day = Number(target.value);
        const opt = JOIN_DAY_OPTIONS.find((o) => o.day === day);
        state.members[idx].joinDay = day;
        state.members[idx].joinNote = opt ? opt.short : "";
        saveState();
        renderAll();
        showToast(`已更新 ${state.members[idx].name} 會合設定（投票人數已自動重算）`);
        return;
      }

      if (target.dataset && target.dataset.adminField === "name" && isAlcoName(target.value)) {
        renderStage(false);
        showToast("已偵測到 Alco：自動套用 1/13 中午會合規則（Day 1–2 自動扣減 1 人）");
      }
    });

    window.addEventListener("hashchange", () => {
      checkUrlHashOnBoot();
      renderAll();
    });

    document.getElementById("galleryFileInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !pendingGallerySlotId) return;
      const r = new FileReader();
      r.onload = (ev) => {
        palazzoPhotos[pendingGallerySlotId] = ev.target.result;
        savePhotos();
        renderStage(false);
        showToast("已更新 Palazzo VIP 相簿預覽");
      };
      r.readAsDataURL(file);
      e.target.value = "";
    });

    document.getElementById("btnCopyLink").addEventListener("click", async () => {
      const ok = await copyToClipboard(buildShareUrl(true));
      showToast(
        ok
          ? appMode === "admin"
            ? "已複製兄弟版邀請連結（附帶最新名單與航班）！"
            : "已複製我嘅投票連結（私人版面資料不會傳出）！"
          : "請於 WhatsApp 戰報手動複製連結"
      );
    });

    document.getElementById("btnOpenReport").addEventListener("click", openReportModal);
    document.getElementById("btnCloseReport").addEventListener("click", () => {
      document.getElementById("reportModal").classList.remove("is-open");
    });
    document.getElementById("btnCopyReport").addEventListener("click", async () => {
      const ok = await copyToClipboard(document.getElementById("reportTextarea").value);
      showToast(ok ? "已複製 WhatsApp 戰報！" : "請長按文字手動複製");
    });

    document.getElementById("btnResetVotes").addEventListener("click", () => {
      if (!window.confirm("確定清空本機所有投票紀錄？（兄弟私人版面備忘不會被清空）")) return;
      const keepMembers = state.members;
      const keepRate = state.thbPerHkd;
      const keepTab = state.activeTab;
      state = createDefaultState();
      state.members = keepMembers;
      state.thbPerHkd = keepRate;
      state.activeTab = keepTab;
      saveState();
      renderAll();
      document.getElementById("reportModal").classList.remove("is-open");
      showToast("已重設投票紀錄");
    });

    document.getElementById("syncBannerClose").addEventListener("click", () => {
      document.getElementById("syncBanner").classList.remove("is-visible");
    });

    document.querySelectorAll(".modal-backdrop").forEach((bd) => {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) bd.classList.remove("is-open");
      });
    });

    const ytRoot = document.getElementById("ytDrawerRoot");
    if (ytRoot) {
      ytRoot.addEventListener("click", (e) => {
        const btn = e.target.closest("#ytDrawerToggle");
        if (!btn) return;
        const drawer = document.getElementById("ytDrawer");
        const isOpen = drawer.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function initStaticShell() {
    document.getElementById("brandStetsonIcon").innerHTML = iconSvg("stetson", "w-icon--sm");
    document.getElementById("dockLinkIcon").innerHTML = iconSvg("horseshoe", "w-icon--sm");
    document.getElementById("dockWaIcon").innerHTML = iconSvg("saloon", "w-icon--sm w-icon--bone");
    document.getElementById("footerVersion").textContent = DATA.meta.version;
    renderYoutuberDrawer();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initStaticShell();
    FirebaseSyncAdapter.init();
    checkUrlHashOnBoot();

    if (appMode === "brother") {
      const claimed = getClaimedMember();
      if (claimed !== null) {
        state.activeMember = claimed;
      } else {
        openClaimModal();
      }
    }

    renderAll();
    bindEvents();
  });
})();
