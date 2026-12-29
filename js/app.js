const app = document.getElementById("app");
let Q, i, ans, view = "intro";
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const chatChoiceText = choice => [
  choice.text,
  choice.reply,
  ...(choice.followup ? [
    choice.followup.question,
    ...choice.followup.choices.flatMap(chatChoiceText)
  ] : [])
];
const START_CHAT_TEXT = START_CHAT.flatMap(conversation => [
  conversation.question,
  ...conversation.choices.flatMap(chatChoiceText),
  conversation.followup,
  ...conversation.followupChoices.flatMap(chatChoiceText),
  conversation.ending
]);
const STR = [...UI, ...S.map(x => x[0]), ...D, ...OV.flat(2), ...UI2, ...DICT.flat(), ...UI3, ...START_CHAT_TEXT.map(([en]) => en), ...MENU_NAR.map(([en]) => en), MENU_CLOSE[0]],
  PL = [...PLUI, ...PLS, ...PLD, ...Array(OV.flat(2).length), ...PLUI2, ...PLDICT.flat(), ...PLUI3, ...START_CHAT_TEXT.map(([, pl]) => pl), ...MENU_NAR.map(([, pl]) => pl), MENU_CLOSE[1]];
const FR = [...FRUI, ...FRS, ...FRD, ...FROV, ...FRUI2, ...FRDICT.flat(), ...FRUI3, ...FRSC, ...FRMN, "Va te faire foutre"];
const main = document.querySelector("main"),
  KEY = "tfy-lang",
  LGS = [
    ["en", "English"],
    ["pl", "Polski"],
    ["de", "Deutsch"],
    ["es", "Español"],
    ["fr", "Français"],
    ["it", "Italiano"],
    ["pt", "Português"],
    ["cs", "Čeština"],
    ["ru", "Русский"],
    ["uk", "Українська"],
    ["tr", "Türkçe"],
    ["ja", "日本語"],
    ["ko", "한국어"],
    ["zh", "中文"]
  ];
let LANG = "en",
  TR = [],
  dict = new Map(),
  pats = [],
  busy = 0;
const T = s => dict.get(s) || s,
  lget = k => {
    try {
      return JSON.parse(localStorage.getItem(k))
    } catch (e) {
      return null
    }
  },
  lset = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v))
    } catch (e) {}
  };
const obs = new MutationObserver(() => xl(main));
function build(tr) {
  dict = new Map();
  pats = [];
  STR.forEach((s, i) => {
    const t = tr[i];
    if (!t || t === s) return;
    if (s.includes("{")) pats.push([new RegExp("^" + s.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{\d\}/g, "(.*?)") + "$"), t]);
    else dict.set(s, t)
  })
}
function xl(root) {
  obs.disconnect();
  if (LANG !== "en") {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n;
    while (n = w.nextNode()) {
      const raw = n.nodeValue,
        k = raw.trim();
      if (!k) continue;
      let r = dict.get(k);
      if (r == null)
        for (const [re, t] of pats) {
          const m = k.match(re);
          if (m) {
            r = t.replace(/\{(\d)\}/g, (_, d) => m[+d]);
            break
          }
        }
      if (r != null && r !== k) n.nodeValue = raw.replace(k, () => r)
    }
  }
  obs.observe(app, {
    childList: true,
    subtree: true
  });
}
function rerender() {
  ({
    intro: intro,
    quiz: ask,
    result: done,
    hist: showHist,
    nar: () => narrate(CN[0], CN[1])
  } [view] || intro)()
}
function st(m, b) {
  const e = document.getElementById("ls");
  e.textContent = m || "";
  if (b) {
    const x = document.createElement("button");
    x.className = "x";
    x.textContent = T("Translate the rest");
    x.onclick = () => fill(LANG);
    e.append(" ", x)
  }
}
async function fill(code) {
  const miss = STR.map((_, i) => i).filter(i => TR[i] == null),
    my = ++busy;
  if (!miss.length) return st("");
  let sm = null;
  try {
    sm = await claude.use("sample")
  } catch (e) {}
  if (!sm) {
    st(T("Translations unavailable here. Showing English for the rest."));
    return
  }
  let nm = code;
  try {
    nm = new Intl.DisplayNames(["en"], {
      type: "language"
    }).of(code)
  } catch (e) {}
  for (let c = 0; c < miss.length; c += 22) {
    if (my !== busy || LANG !== code) return;
    const ids = miss.slice(c, c + 22);
    st(T("Translating…") + " " + Math.round(c / miss.length * 100) + "%");
    try {
      const out = await sm.json("Translate each string in this JSON array from English into " + nm + ". Keep the casual, crude, humorous tone. Keep placeholders like {1} and the names Andy, Andrew, Ashley, Leyley, Renee, Douglas and Julia unchanged. Return ONLY a JSON array of exactly " + ids.length + " strings in the same order.\n" + JSON.stringify(ids.map(i => STR[i])));
      if (my !== busy) return;
      if (Array.isArray(out) && out.length === ids.length) {
        ids.forEach((id, j) => TR[id] = String(out[j]));
        build(TR);
        xl(main);
        lset(KEY + "-" + code, TR)
      }
    } catch (e) {
      if (e && (e.code === "not_granted" || e.code === "rate_limited")) {
        st("");
        return
      }
    }
  }
  st("");
}
async function setLang(code, user) {
  busy++;
  LANG = code;
  lset(KEY, code);
  document.documentElement.lang = code;
  document.getElementById("lang").value = code;
  if (code === "en") {
    dict = new Map();
    pats = [];
    TR = [];
    st("");
    rerender();
    return
  }
  const c = lget(KEY + "-" + code);
  TR = Array.isArray(c) ? c : [];
  if (code === "pl") PL.forEach((t, i) => {
    if (t != null) TR[i] = t
  });
  if (code === "fr") FR.forEach((t, i) => {
    if (t != null) TR[i] = t
  });
  build(TR);
  rerender();
  xl(main);
  if (!STR.some((_, i) => TR[i] == null)) return st("");
  if (user) fill(code);
  else st("", 1);
}
function initLang() {
  const sel = document.getElementById("lang");
  sel.innerHTML = LGS.map(l => '<option value="' + l[0] + '">' + l[1] + '</option>').join("");
  sel.onchange = () => setLang(sel.value, true);
  const sv = lget(KEY),
    nav = (navigator.language || "en").slice(0, 2).toLowerCase(),
    c = LGS.some(l => l[0] === sv) ? sv : (nav === "pl" ? "pl" : (nav === "fr" ? "fr" : "en"));
  sel.value = c;
  if (c !== "en") setLang(c, false);
}
let dictOpen = false;
function dictHtml() {
  return '<button class="dictbtn" id="dk" aria-expanded="' + dictOpen + '">' + BOOK + '<span>Dictionary for dumbasses</span></button>' + (dictOpen ? '<div class="dictbox"><input id="dq" type="search" placeholder="' + T("Search a word…") + '" aria-label="' + T("Search a word…") + '"><div id="dl">' + DICT.map(d => '<div class="de"><b>' + d[0] + '</b><div>' + d[1] + '</div></div>').join("") + '</div><p class="note" id="dn" hidden>Nothing found. Try another word.</p></div>' : '')
}
function wireDict() {
  document.getElementById("dk").onclick = () => {
    dictOpen = !dictOpen;
    ask()
  };
  const q = document.getElementById("dq");
  if (!q) return;
  q.oninput = () => {
    const v = q.value.trim().toLowerCase();
    let n = 0;
    document.querySelectorAll("#dl .de").forEach(e => {
      const m = !v || e.textContent.toLowerCase().includes(v);
      e.hidden = !m;
      if (m) n++
    });
    document.getElementById("dn").hidden = n > 0
  };
}
function radarImg(x, cx, cy, R, v, F) {
  const ang = k => -Math.PI / 2 + k * 2 * Math.PI / 7,
    pt = (k, r) => [cx + r * Math.cos(ang(k)), cy + r * Math.sin(ang(k))];
  x.lineWidth = 2;
  x.strokeStyle = "#3b1c20";
  x.textAlign = "center";
  x.fillStyle = "#9a9486";
  x.font = "34px " + F;
  x.fillText(T("intensity").toUpperCase() + " · 0–100%", cx, cy - R - 90);
  [25, 50, 75, 100].forEach(l => {
    x.beginPath();
    N.forEach((_, k) => {
      const [a, b] = pt(k, R * l / 100);
      k ? x.lineTo(a, b) : x.moveTo(a, b)
    });
    x.closePath();
    x.stroke()
  });
  N.forEach((_, k) => {
    x.beginPath();
    x.moveTo(cx, cy);
    x.lineTo(...pt(k, R));
    x.stroke()
  });
  x.beginPath();
  N.forEach((_, k) => {
    const [a, b] = pt(k, R * Math.max(v[k], 2) / 100);
    k ? x.lineTo(a, b) : x.moveTo(a, b)
  });
  x.closePath();
  x.fillStyle = "rgba(180,24,30,.45)";
  x.fill();
  x.strokeStyle = "#e0454d";
  x.lineWidth = 4;
  x.stroke();
  x.font = "32px " + F;
  N.forEach((n, k) => {
    const [a, b] = pt(k, R * Math.max(v[k], 2) / 100), [lx, ly] = pt(k, R + 36), c = Math.cos(ang(k));
    x.fillStyle = C[k];
    x.beginPath();
    x.arc(a, b, 9, 0, 7);
    x.fill();
    x.fillStyle = "#d3d0c0";
    x.textAlign = c > .3 ? "left" : c < -.3 ? "right" : "center";
    x.fillText(n.toUpperCase() + " " + v[k] + "%", lx, ly + 10)
  });
  x.textAlign = "center";
}
let SET = Object.assign({
    sty: "classic",
    snd: false,
    nar: true
  }, lget("tfy-set") || {}),
  lock = 0,
  AC = null,
  TYT = null,
  SKIP = null,
  NEXT = null,
  CN = null,
  narSeen = {},
  MENU_POP_TIMER = null,
  MENU_SPAM_TIMER = null,
  MENU_SPAM_ACTIVE = false;
const sset = () => lset("tfy-set", SET),
  MILESTONE_NAR = [
    UI3.slice(11, 15),
    UI3.slice(15, 19),
    UI3.slice(19, 23),
    UI3.slice(23, 27),
    UI3.slice(27, 31)
  ],
  RANDOM_NAR = UI3.slice(31).filter(Boolean),
  LBL = UI3.slice(6, 11);
function blip(p) {
  if (!SET.snd) return;
  try {
    AC = AC || new(window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    const o = AC.createOscillator(),
      g = AC.createGain(),
      t = AC.currentTime;
    o.type = p < 0 ? "sawtooth" : "square";
    o.frequency.value = p < 0 ? 150 + Math.random() * 40 : 240 + Math.random() * 90;
    g.gain.setValueAtTime(.03, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + .06);
    o.connect(g);
    g.connect(AC.destination);
    o.start(t);
    o.stop(t + .07)
  } catch (e) {}
}
function typeIn(el, txt, p, done) {
  clearInterval(TYT);
  el.textContent = "";
  const tn = document.createTextNode("");
  el.appendChild(tn);
  let n = 0,
    fin = false;
  const end = () => {
    if (fin) return;
    fin = true;
    clearInterval(TYT);
    tn.nodeValue = txt;
    if (SKIP === end) SKIP = null;
    if (done) done()
  };
  SKIP = end;
  TYT = setInterval(() => {
    n++;
    tn.nodeValue = txt.slice(0, n);
    if (n % 2 === 0 && txt[n - 1] !== " ") blip(p);
    if (n >= txt.length) end()
  }, 24);
  return end;
}
function askDlg(cur) {
  const q = T(Q[i][0]);
  app.innerHTML = '<div class="card" key="' + i + '"><div class="top"><button class="back" id="bk"' + (i ? '' : ' disabled') + '>← Back</button><span>' + (i + 1) + ' / ' + Q.length + '</span></div><div class="bar"><i style="width:' + (i / Q.length * 100) + '%"></i></div>' + dictHtml() + '<div class="rpg" id="rb" role="status" aria-label="' + esc(q).replace(/"/g, "&quot;") + '"><div class="rpgtxt" id="tx"> </div><span class="arrow" id="ar" hidden>▼</span></div><div class="rpgch" id="ch" hidden>' + LBL.map((a, k) => '<button class="opt' + (cur === k ? ' on' : '') + '" data-k="' + k + '">' + a + '</button>').join("") + '</div></div>';
  document.getElementById("bk").onclick = back;
  wireDict();
  const ar = document.getElementById("ar"),
    ch = document.getElementById("ch");
  typeIn(document.getElementById("tx"), q, 0, () => {
    ar.hidden = true;
    ch.hidden = false
  });
  document.getElementById("rb").onclick = () => {
    if (SKIP) SKIP()
  };
  ch.querySelectorAll(".opt").forEach(b => b.onclick = () => pick(+b.dataset.k));
}
function narrate(line, cb) {
  view = "nar";
  CN = [line, cb];
  app.innerHTML = '<div class="card"><div class="rpg nar" id="rb"><div class="nm">Truth teller</div><div class="rpgtxt" id="tx"> </div><span class="arrow" id="ar" hidden>▼</span></div><button class="btn ghost" id="nx" hidden>Continue</button></div>';
  const ar = document.getElementById("ar"),
    nx = document.getElementById("nx");
  let go = false;
  NEXT = () => {
    if (go) return;
    go = true;
    NEXT = null;
    cb()
  };
  typeIn(document.getElementById("tx"), T(line), -1, () => {
    ar.hidden = false;
    nx.hidden = false
  });
  document.getElementById("rb").onclick = () => {
    if (SKIP) SKIP();
    else if (NEXT) NEXT()
  };
  nx.onclick = () => NEXT && NEXT();
}
function askChatLine(line, choices, onReply) {
  view = "chat";
  app.innerHTML = '<div class="card"><div class="rpg" id="rb"><div class="nm">Truth teller</div><div class="rpgtxt" id="tx"> </div><span class="arrow" id="ar" hidden>▼</span></div><div class="rpgch" id="ch" hidden>' +
    choices.map(({ text }, k) => '<button class="opt" data-k="' + k + '">' + T(text[0]) + '</button>').join("") + '</div></div>';
  const ar = document.getElementById("ar"),
    ch = document.getElementById("ch");
  typeIn(document.getElementById("tx"), T(line[0]), -1, () => {
    ar.hidden = false;
    ch.hidden = false
  });
  document.getElementById("rb").onclick = () => {
    if (SKIP) SKIP()
  };
  ch.querySelectorAll(".opt").forEach(button => button.onclick = () => {
    const choice = choices[+button.dataset.k],
      continueChat = () => {
        if (choice.followup) askChatLine(choice.followup.question, choice.followup.choices, onReply);
        else onReply()
      };
    narrate(choice.reply[0], continueChat)
  });
}
function startChat() {
  const conversation = START_CHAT[Math.floor(Math.random() * START_CHAT.length)];
  askChatLine(conversation.question, conversation.choices, () =>
    askChatLine(conversation.followup, conversation.followupChoices, () =>
      narrate(conversation.ending[0], ask)
    )
  );
}
function nextQ() {
  const n = i,
    k = n === Q.length ? 4 : (n > 0 && n <= 40 && n % 10 === 0 ? n / 10 - 1 : -1);
  if (SET.nar && k >= 0 && !narSeen[k]) {
    narSeen[k] = 1;
    const variant = MILESTONE_NAR[k][Math.floor(Math.random() * MILESTONE_NAR[k].length)];
    narrate(variant, k === 4 ? done : ask)
  } else if (SET.nar && Math.random() < .12) {
    const text = RANDOM_NAR[Math.floor(Math.random() * RANDOM_NAR.length)];
    narrate(text, n === Q.length ? done : ask);
  } else ask();
}
document.addEventListener("keydown", e => {
  if (e.target && ["INPUT", "SELECT", "BUTTON", "TEXTAREA"].includes(e.target.tagName)) return;
  if (e.key !== "Enter" && e.key !== " ") return;
  if (SKIP) {
    e.preventDefault();
    SKIP()
  } else if (view === "nar" && NEXT) {
    e.preventDefault();
    NEXT()
  }
});
function initSet() {
  const a = document.getElementById("sty"),
    b = document.getElementById("snd"),
    c = document.getElementById("nar");
  a.value = SET.sty;
  b.checked = !!SET.snd;
  c.checked = !!SET.nar;
  a.onchange = () => {
    SET.sty = a.value;
    sset();
    if (view === "quiz") ask()
  };
  b.onchange = () => {
    SET.snd = b.checked;
    sset();
    if (SET.snd) blip(0)
  };
  c.onchange = () => {
    SET.nar = c.checked;
    sset();
    if (view === "intro") {
      if (SET.nar) showRandomMenuMessage();
      else stopMenuPopupTimer()
    }
  };
}
let hist = [],
  mode = "local",
  cdb = null,
  armed = false;
const lread = () => {
  try {
    const a = JSON.parse(localStorage.getItem(LK) || "[]");
    return Array.isArray(a) ? a : []
  } catch (e) {
    return []
  }
};
const lwrite = a => {
  try {
    localStorage.setItem(LK, JSON.stringify(a));
    return true
  } catch (e) {
    return false
  }
};
const fmt = t => {
  try {
    return new Date(t).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    })
  } catch (e) {
    return String(t)
  }
};
const nums = e => N.map((_, k) => Math.max(0, Math.min(100, +(e.p && e.p[k]) || 0)));
async function initStore() {
  hist = lread();
  try {
    const db = await claude.use("db"),
      user = await claude.use("user");
    const id = user && await user.id();
    if (db && id) {
      cdb = db.collection("data/users/" + id + "/results");
      const s = await cdb.get();
      hist = s.docs.map(d => ({
        id: d.id,
        ...d.data()
      }));
      mode = "cloud";
      const loc = lread();
      let ok = true;
      for (const e of loc) {
        try {
          const r = await cdb.add(e);
          hist.push({
            id: r.id,
            ...e
          })
        } catch (x) {
          ok = false
        }
      }
      if (loc.length && ok) lwrite([]);
    }
  } catch (e) {}
  hist.sort((a, b) => String(b.t).localeCompare(String(a.t)));
  if (view === "intro") intro();
  else if (view === "hist") showHist();
}
async function save(e) {
  try {
    if (mode === "cloud") {
      const r = await cdb.add(e);
      hist.unshift({
        id: r.id,
        ...e
      })
    } else {
      const n = [e, ...hist];
      if (!lwrite(n)) return false;
      hist = n
    }
    return true;
  } catch (x) {
    return false
  }
}
async function del(i) {
  try {
    if (mode === "cloud") await cdb.doc(hist[i].id).delete();
    hist.splice(i, 1);
    if (mode !== "cloud") lwrite(hist)
  } catch (x) {}
  showHist();
}
async function wipe() {
  try {
    if (mode === "cloud") {
      for (const e of hist) await cdb.doc(e.id).delete()
    }
    hist = [];
    if (mode !== "cloud") lwrite([])
  } catch (x) {}
  showHist();
}
function intro() {
  stopMenuPopupTimer();
  view = "intro";
  app.innerHTML = '<img class="title" alt="Personality test: fuck you edition" src="' + TITLE + '"><div class="warn">Contains: sarcasm, poor life choices, reality, incest, murder and the worst of all... light spoilers</div><div class="card"><div class="eyebrow">Personality test</div><h1 class="sm">Which character are you?</h1><p class="lead">Your time to se if you are fucked up, yay!<br>Rate ' + S.length + ' statements from “what the fuck” to “fuck yes!” and see how closely you match each of seven deadly personalities. It takes about five minutes (much more).</p><button class="btn" id="go">Start the test</button><button class="btn ghost" id="hs">Saved results &amp; average' + (hist.length ? ' (' + hist.length + ')' : '') + '</button></div>' +
    '<div class="card" style="margin-top:18px"><div class="eyebrow">The seven personalities</div><p class="lead" style="margin-top:8px">Tap a character to read their full personality overview before you start.</p>' +
    N.map((n, k) => '<details class="pc" style="--c:' + C[k] + '"><summary><i class="dot"></i><span><b>' + n + '</b><small>' + D[k] + '</small></span></summary>' + ov(k) + '</details>').join("") + '</div>';
  document.getElementById("go").onclick = start;
  document.getElementById("hs").onclick = showHist;
  showRandomMenuMessage();
}
function showRandomMenuMessage() {
  stopMenuPopupTimer();
  if (!SET.nar) return;
  const roll = allowSpam => {
    if (view !== "intro" || !SET.nar) {
      stopMenuPopupTimer();
      return
    }
    if (allowSpam && Math.random() < .004 && !MENU_SPAM_ACTIVE) {
      startMenuSpam();
      return
    }
    if (MENU_SPAM_ACTIVE) return;
    const shouldShow = Math.random() < .20;
    if (shouldShow && !app.querySelector(".menu-pop")) createRandomMenuPopup(false)
  };
  roll(false);
  MENU_POP_TIMER = setInterval(() => roll(true), 1000)
}
function stopMenuPopupTimer() {
  if (MENU_POP_TIMER !== null) {
    clearInterval(MENU_POP_TIMER);
    MENU_POP_TIMER = null
  }
  if (MENU_SPAM_TIMER !== null) {
    clearInterval(MENU_SPAM_TIMER);
    MENU_SPAM_TIMER = null
  }
  MENU_SPAM_ACTIVE = false;
  app.querySelectorAll(".menu-pop").forEach(popup => popup.remove())
}
function startMenuSpam() {
  if (MENU_SPAM_ACTIVE) return;
  MENU_SPAM_ACTIVE = true;
  app.querySelectorAll(".menu-pop").forEach(popup => popup.remove());
  const messages = MENU_NAR.filter(([text]) => text);
  for (let i = messages.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [messages[i], messages[j]] = [messages[j], messages[i]]
  }
  let nextMessage = 0;
  if (!messages.length) {
    MENU_SPAM_ACTIVE = false;
    return
  }
  const spawn = () => {
    if (view !== "intro" || !SET.nar) {
      stopMenuPopupTimer();
      return
    }
    createRandomMenuPopup(true, messages[nextMessage][0]);
    nextMessage++;
    if (nextMessage === messages.length) {
      clearInterval(MENU_SPAM_TIMER);
      MENU_SPAM_TIMER = null;
      MENU_SPAM_ACTIVE = false
    }
  };
  spawn();
  MENU_SPAM_TIMER = setInterval(spawn, 180)
}
function createRandomMenuPopup(isSpam, messageText) {
  const popup = document.createElement("aside"),
    messageBox = document.createElement("div"),
    name = document.createElement("div"),
    message = document.createElement("div"),
    dismiss = document.createElement("button"),
    text = messageText || MENU_NAR[Math.floor(Math.random() * MENU_NAR.length)][0];
  popup.className = "card menu-pop" + (isSpam ? " menu-spam" : "");
  popup.setAttribute("role", "status");
  messageBox.className = "rpg";
  name.className = "nm";
  name.textContent = "Truth teller";
  message.className = "rpgtxt";
  message.textContent = T(text);
  messageBox.append(name, message);
  dismiss.className = "x";
  dismiss.type = "button";
  dismiss.textContent = T(MENU_CLOSE[0]);
  dismiss.onclick = () => popup.remove();
  popup.append(messageBox, dismiss);
  app.append(popup);

  const margin = 12,
    maxLeft = Math.max(0, window.innerWidth - popup.offsetWidth - margin * 2),
    maxTop = Math.max(0, window.innerHeight - popup.offsetHeight - margin * 2),
    existing = [...app.querySelectorAll(".menu-pop")].filter(other => other !== popup)
      .map(other => other.getBoundingClientRect()),
    area = popup.offsetWidth * popup.offsetHeight,
    candidates = Array.from({ length: 40 }, () => ({
      left: Math.random() * maxLeft,
      top: Math.random() * maxTop
    })).map(position => {
      let overlap = 0,
        nearest = Infinity;
      existing.forEach(rect => {
        const overlapWidth = Math.max(0, Math.min(position.left + popup.offsetWidth, rect.right) - Math.max(position.left, rect.left)),
          overlapHeight = Math.max(0, Math.min(position.top + popup.offsetHeight, rect.bottom) - Math.max(position.top, rect.top));
        overlap += overlapWidth * overlapHeight;
        nearest = Math.min(nearest, Math.hypot(
          position.left + popup.offsetWidth / 2 - (rect.left + rect.width / 2),
          position.top + popup.offsetHeight / 2 - (rect.top + rect.height / 2)
        ))
      });
      return { ...position, overlap: area ? overlap / area : 0, nearest }
    }),
    minOverlap = Math.min(...candidates.map(candidate => candidate.overlap)),
    bestDistance = Math.max(...candidates
      .filter(candidate => candidate.overlap <= minOverlap + .05)
      .map(candidate => candidate.nearest)),
    suitable = candidates.filter(candidate =>
      candidate.overlap <= minOverlap + .05 && candidate.nearest >= bestDistance * .8
    ),
    position = suitable[Math.floor(Math.random() * suitable.length)];
  popup.style.left = margin + position.left + "px";
  popup.style.top = margin + position.top + "px";
}
function showHist() {
  stopMenuPopupTimer();
  view = "hist";
  armed = false;
  if (!hist.length) {
    app.innerHTML = '<div class="card"><div class="eyebrow">Saved results</div><h1 style="font-size:1.8rem">Nothing saved yet</h1><p class="lead">Finish the test and tap “Save this result”. Each result is stored with its date, and the average of all your saves is worked out for you blah blah blah blah blahblahbalahabbhhh.</p><button class="btn" id="go">Ok.</button><button class="btn ghost" id="bk">Ok.</button></div>';
    document.getElementById("go").onclick = start;
    document.getElementById("bk").onclick = intro;
    return;
  }
  const n = hist.length,
    rows = hist.map(nums),
    tops = rows.map(r => r.indexOf(Math.max(...r)));
  const avg = N.map((_, k) => rows.reduce((s, r) => s + r[k], 0) / n);
  const ord = N.map((_, k) => k).sort((a, b) => avg[b] - avg[a]),
    w = ord[0];
  const cnt = Array(7).fill(0);
  tops.forEach(t => cnt[t]++);
  const cm = cnt.indexOf(Math.max(...cnt));
  const ar = hist.filter(e => Array.isArray(e.a)).map(e => N.map((_, k) => Math.max(0, Math.min(100, +e.a[k] || 0)))),
    aavg = N.map((_, k) => ar.length ? ar.reduce((s, r) => s + r[k], 0) / ar.length : 0);
  const store = mode === "cloud" ? "Saved privately to your account." : "Saved on this device only.";
  app.innerHTML = '<div class="card" style="--c:' + C[w] + '"><div class="hero"><div class="eyebrow" style="color:var(--c)">Your average personality</div><div class="avatar" style="margin-top:16px">' + N[w][0] + '</div><h1 class="big">' + N[w] + '</h1><div class="pct">' + avg[w].toFixed(1) + '% average match</div><p class="desc">' + D[w] + '</p><p class="note" style="margin-top:10px">Based on ' + n + ' saved result' + (n > 1 ? 's' : '') + ' · most common result: ' + N[cm] + ' (' + cnt[cm] + '×)</p></div>' + ov(w, ord[1]) +
    '<div class="sub">Average breakdown</div>' + ord.map((k, r) => '<div class="row' + (r ? '' : ' first') + '" style="--c:' + C[k] + '"><b><span>' + N[k] + '</span><span>' + avg[k].toFixed(1) + '%</span></b><div class="bar"><i style="width:' + avg[k] + '%"></i></div></div>').join("") +
    (ar.length ? '<div class="sub">Average intensity · each out of 100%</div><p class="note">Based on ' + ar.length + ' saved result' + (ar.length > 1 ? 's' : '') + ' that include intensity scores.</p>' + radar(aavg) + meters(aavg) : '') + '<div class="sub">Your results</div>' + hist.map((e, i) => {
      const r = rows[i],
        t = tops[i];
      return '<div class="entry"><div class="h"><span>' + esc(fmt(e.t)) + '</span><span style="color:' + C[t] + ';font-weight:700">' + N[t] + ' · ' + r[t] + '%</span><button class="x" data-i="' + i + '">Delete</button></div><div class="stack">' + r.map((v, k) => '<i style="width:' + v + '%;background:' + C[k] + '" title="' + N[k] + ' ' + v + '%"></i>').join("") + '</div></div>'
    }).join("") +
    '<p class="note">' + store + '</p><div style="margin-top:14px"><button class="btn" id="go">Take the test again</button><button class="btn ghost" id="bk">Back</button><button class="btn ghost" id="wp">Clear all saved results</button></div></div>';
  document.getElementById("go").onclick = start;
  document.getElementById("bk").onclick = intro;
  app.querySelectorAll(".x").forEach(b => b.onclick = () => del(+b.dataset.i));
  const wp = document.getElementById("wp");
  wp.onclick = () => {
    if (!armed) {
      armed = true;
      wp.textContent = "Tap again to delete all " + n + " results"
    } else wipe()
  };
  window.scrollTo(0, 0);
}
function start() {
  stopMenuPopupTimer();
  Q = S.map(x => x).sort(() => Math.random() - .5);
  i = 0;
  ans = [];
  narSeen = {};
  lock = 0;
  if (SET.nar && Math.random() < .20) startChat();
  else ask()
}
function ask() {
  if (i >= Q.length) return done();
  view = "quiz";
  const cur = ans[i];
  if (SET.sty === "dlg") return askDlg(cur);
  app.innerHTML = '<div class="card" key="' + i + '"><div class="top"><button class="back" id="bk"' + (i ? '' : ' disabled') + '>← Back</button><span>' + (i + 1) + ' / ' + Q.length + '</span></div><div class="bar"><i style="width:' + (i / Q.length * 100) + '%"></i></div>' + dictHtml() + '<div class="q">' + esc(Q[i][0]) + '</div><div class="scale">' + A.map((a, k) => '<button class="pt' + (cur === k ? ' on' : '') + '" data-k="' + k + '" aria-label="' + a + '" title="' + a + '"></button>').join("") + '</div><div class="ends"><span>Disagree</span><span>Agree</span></div><div class="hint">Tip: press 1–5 on your keyboard</div></div>';
  app.querySelectorAll(".pt").forEach(b => b.onclick = () => pick(+b.dataset.k));
  document.getElementById("bk").onclick = back;
  wireDict();
}
function pick(k) {
  if (lock) return;
  lock = 1;
  ans[i] = k;
  app.querySelectorAll(".pt").forEach(b => b.classList.toggle("on", +b.dataset.k === k));
  setTimeout(() => {
    lock = 0;
    i++;
    nextQ()
  }, 160)
}
function back() {
  if (i > 0) {
    i--;
    ask()
  }
}
document.addEventListener("keydown", e => {
  if (view !== "quiz" || (e.target && e.target.tagName === "INPUT")) return;
  if (e.key >= "1" && e.key <= "5") pick(+e.key - 1);
  else if (e.key === "ArrowLeft") back();
});
function ov(w, s) {
  const o = OV[w],
    li = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join("") + '</ul>';
  return '<div class="ov"><h3>Overview</h3><p>' + o[0] + '</p><h3>Core traits</h3><div class="tags">' + o[1].map(t => '<span class="tag">' + t + '</span>').join("") + '</div><div class="cols"><div><h3>Strengths</h3>' + li(o[2]) + '</div><div><h3>Blind spots</h3>' + li(o[3]) + '</div></div><h3>With other people</h3><p>' + o[4] + '</p><h3>Under pressure</h3><p>' + o[5] + '</p><h3>In the game</h3><p>' + o[6] + '</p><p class="note">Light spoilers for the story so far.</p>' + (s == null ? '' : '<div class="blend"><b style="color:' + C[s] + '">Your secondary side: ' + N[s] + '</b><br>' + D[s] + '</div>') + '</div>';
}
function meters(v) {
  return N.map((_, k) => k).sort((a, b) => v[b] - v[a]).map(k => '<div class="row" style="--c:' + C[k] + '"><b><span>' + N[k] + '</span><span>' + Math.round(v[k]) + '%</span></b><div class="bar"><i style="width:' + v[k] + '%"></i></div></div>').join("")
}
function radar(v) {
  const cx = 200,
    cy = 165,
    R = 100,
    ang = k => -Math.PI / 2 + k * 2 * Math.PI / 7,
    pt = (k, r) => [cx + r * Math.cos(ang(k)), cy + r * Math.sin(ang(k))],
    f = a => a.map(n => n.toFixed(1)).join(",");
  let g = [25, 50, 75, 100].map(l => '<polygon points="' + N.map((_, k) => f(pt(k, R * l / 100))).join(" ") + '" fill="none" stroke="var(--bd)"/>').join("");
  g += N.map((_, k) => {
    const [x, y] = pt(k, R);
    return '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="var(--bd)"/>'
  }).join("");
  g += '<polygon points="' + N.map((_, k) => f(pt(k, R * Math.max(v[k], 2) / 100))).join(" ") + '" fill="var(--ac)" fill-opacity=".35" stroke="var(--act)" stroke-width="2"/>';
  g += N.map((n, k) => {
    const [x, y] = pt(k, R * Math.max(v[k], 2) / 100), [lx, ly] = pt(k, R + 22), c = Math.cos(ang(k));
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="' + C[k] + '"/><text x="' + lx.toFixed(1) + '" y="' + (ly + 5).toFixed(1) + '" text-anchor="' + (c > .3 ? "start" : c < -.3 ? "end" : "middle") + '" fill="var(--fg)" font-size="16" style="font-family:inherit">' + n + '</text>'
  }).join("");
  return '<svg viewBox="0 0 400 340" style="width:100%;max-width:440px;display:block;margin:10px auto" role="img" aria-label="Radar chart: each character scored 0 to 100 percent">' + g + '</svg>';
}
async function shareImg(w, p, ab, ord) {
  const box = document.getElementById("shbox");
  box.innerHTML = '<p class="note">Making your image…</p>';
  try {
    try {
      await document.fonts.load('48px "Gochi Hand"')
    } catch (e) {}
    const W = 1080,
      H = 2200,
      c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const x = c.getContext("2d"),
      F = '"Gochi Hand","Patrick Hand","Neucha","Comic Sans MS",cursive';
    x.fillStyle = "#0e0809";
    x.fillRect(0, 0, W, H);
    const g = x.createRadialGradient(W / 2, 0, 50, W / 2, 0, 900);
    g.addColorStop(0, "#2a0e12");
    g.addColorStop(1, "rgba(14,8,9,0)");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    const im = new Image();
    im.src = TITLE;
    await im.decode();
    const iw = 860,
      ih = iw * im.height / im.width;
    x.drawImage(im, (W - iw) / 2, 50, iw, ih);
    let y = 50 + ih + 70;
    x.textAlign = "center";
    x.fillStyle = "#d3d0c0";
    x.font = "42px " + F;
    x.fillText(T("I GOT"), W / 2, y);
    x.fillStyle = C[w];
    x.font = "150px " + F;
    x.fillText(N[w].toUpperCase(), W / 2, y + 140);
    x.fillStyle = "#d3d0c0";
    x.font = "46px " + F;
    x.fillText(p[w] + "% " + T("match") + " · " + ab[w] + "% " + T("intensity"), W / 2, y + 205);
    y += 300;
    radarImg(x, W / 2, y + 320, 260, ab, F);
    y += 730;
    ord.forEach((k, i) => {
      const yy = y + i * 86;
      x.fillStyle = "#d3d0c0";
      x.font = "40px " + F;
      x.textAlign = "left";
      x.fillText(N[k].toUpperCase(), 90, yy);
      x.textAlign = "right";
      x.fillText(p[k] + "% · " + ab[k] + "%", W - 90, yy);
      x.fillStyle = "#2f1a1d";
      x.fillRect(90, yy + 14, W - 180, 16);
      x.fillStyle = C[k];
      x.fillRect(90, yy + 14, (W - 180) * ab[k] / 100, 16)
    });
    x.textAlign = "center";
    x.fillStyle = "#9a9486";
    x.font = "30px " + F;
    x.fillText(T("match % · intensity %   —   fan-made, not official"), W / 2, H - 50);
    box.innerHTML = '<img src="' + c.toDataURL("image/png") + '" alt="Your result as an image" style="width:100%;border-radius:12px;margin-top:16px;border:1px solid var(--bd)"><p class="note">Press and hold (or right-click) the image to save it.</p>';
    try {
      const b = await new Promise(r => c.toBlob(r, "image/png")),
        fl = new File([b], "my-result.png", {
          type: "image/png"
        });
      if (navigator.canShare && navigator.canShare({
          files: [fl]
        })) await navigator.share({
        files: [fl]
      })
    } catch (e) {}
  } catch (e) {
    box.innerHTML = '<p class="note">Couldn’t make the image in this browser.</p>'
  }
}
function done() {
  view = "result";
  const sc = Array(7).fill(0);
  Q.forEach((q, j) => sc[q[1]] += q[2] ? 4 - ans[j] : ans[j]);
  const mx = S.filter(x => x[1] === 0).length * 4;
  const raw = sc.map(v => Math.pow(v / mx, 1.5) + 0.001),
    t = raw.reduce((a, b) => a + b, 0);
  const p = raw.map(v => Math.round(v / t * 100)),
    ab = sc.map(v => Math.round(v / mx * 100));
  const ord = N.map((n, k) => k).sort((a, b) => p[b] - p[a]),
    w = ord[0];
  app.innerHTML = '<div class="card" style="--c:' + C[w] + '"><div class="hero"><div class="eyebrow" style="color:var(--c)">Your closest match</div><div class="quip">Congratulations. Or condolences.</div><div class="avatar" style="margin-top:16px">' + N[w][0] + '</div><h1 class="big">' + N[w] + '</h1><div class="pct">' + p[w] + '% match</div><p class="desc">' + D[w] + '</p></div>' + ov(w, ord[1]) + '<div class="sub">Full breakdown</div>' +
    ord.map((k, r) => '<div class="row' + (r ? '' : ' first') + '" style="--c:' + C[k] + '"><b><span>' + N[k] + '</span><span>' + p[k] + '%</span></b><div class="bar"><i style="width:0%" data-w="' + p[k] + '"></i></div></div>').join("") +
    '<div class="sub">Intensity · each out of 100%</div><p class="note">This scale scores every character on its own, so you can be high on several at once. Reverse-worded statements count against a character.</p>' + radar(ab) + meters(ab) + '<div style="margin-top:26px"><button class="btn" id="sv">Save this result</button><button class="btn ghost" id="sh">Share result image</button><button class="btn ghost" id="cp">Copy my result</button><button class="btn ghost" id="hs">Saved results &amp; average</button><button class="btn ghost" id="rt">Take it again</button></div><div id="shbox"></div></div>';
  requestAnimationFrame(() => requestAnimationFrame(() => app.querySelectorAll("[data-w]").forEach(b => b.style.width = b.dataset.w + "%")));
  const txt = "I got " + N[w] + " (" + p[w] + "%) — " + ord.slice(1, 3).map(k => N[k] + " " + p[k] + "%").join(", ") + " next. Intensity: " + ord.map(k => N[k] + " " + ab[k] + "%").join(", ") + ".";
  const cp = document.getElementById("cp");
  cp.onclick = async () => {
    try {
      await navigator.clipboard.writeText(txt);
      cp.textContent = "Copied!"
    } catch (e) {
      cp.textContent = "Couldn’t copy — select and copy manually"
    }
  };
  document.getElementById("rt").onclick = intro;
  document.getElementById("sh").onclick = () => shareImg(w, p, ab, ord);
  document.getElementById("hs").onclick = showHist;
  const sv = document.getElementById("sv");
  sv.onclick = async () => {
    sv.disabled = true;
    sv.textContent = "Saving…";
    const ok = await save({
      t: new Date().toISOString(),
      p: p,
      a: ab,
      top: w
    });
    sv.textContent = ok ? "Saved ✓" : "Couldn’t save — try again";
    sv.disabled = ok
  };
  window.scrollTo(0, 0);
}
intro();
initStore();
initLang();
initSet();
