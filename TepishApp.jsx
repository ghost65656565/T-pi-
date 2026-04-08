import { useState, useRef, useEffect } from "react";

// ── helpers ──────────────────────────────────────────────────────
const nowT = () => {
  const d = new Date();
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
};
const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);

// ── static data ───────────────────────────────────────────────────
const USERS = [
  { id:1, name:"Aytən Məmmədova",  gender:"f", age:22, bio:"Musiqi ilə yaşayıram 🎵", online:true,  vip:true,  em:"👩",    followers:142, following:89  },
  { id:2, name:"Murad Əliyev",     gender:"m", age:25, bio:"Futbol fanı ⚽",            online:true,  vip:false, em:"👨",    followers:56,  following:34  },
  { id:3, name:"Günel Hüseyinova", gender:"f", age:20, bio:"Sənət & dizayn 🎨",         online:false, vip:true,  em:"👩",   followers:310, following:120 },
  { id:4, name:"Tural Qasımov",    gender:"m", age:28, bio:"Proqramçı 💻",              online:true,  vip:false, em:"🧑",    followers:28,  following:67  },
  { id:5, name:"Leyla Rəsulova",   gender:"f", age:24, bio:"Kitab & qəhvə ☕📚",        online:true,  vip:true,  em:"👱‍♀️", followers:489, following:201 },
  { id:6, name:"Anar Babayev",     gender:"m", age:23, bio:"Hiking & azadlıq 🏔️",     online:false, vip:false, em:"🧔",    followers:44,  following:55  },
  { id:7, name:"Sevinc İsmayılova",gender:"f", age:21, bio:"Bişirmək sevərəm 🍳",      online:true,  vip:false, em:"👩",   followers:97,  following:43  },
  { id:8, name:"Kamran Nəsirov",   gender:"m", age:27, bio:"Mühəndis 🔧",              online:true,  vip:true,  em:"👨",   followers:203, following:88  },
];

const GIFTS = [
  {id:1,  em:"🌹", name:"Qızılgül",   coin:10 }, {id:2,  em:"🌸", name:"Çiçək",      coin:15 },
  {id:3,  em:"🍭", name:"Şirin",       coin:8  }, {id:4,  em:"🍫", name:"Şokolad",    coin:20 },
  {id:5,  em:"🍓", name:"Çiyələk",    coin:12 }, {id:6,  em:"🌺", name:"Ləçək",      coin:18 },
  {id:7,  em:"🌻", name:"Günəbaxan",  coin:28 }, {id:8,  em:"🍀", name:"Yonca",      coin:22 },
  {id:9,  em:"🦋", name:"Kəpənək",   coin:25 }, {id:10, em:"🎵", name:"Musiqi",     coin:35 },
  {id:11, em:"🎂", name:"Tort",       coin:50 }, {id:12, em:"🎁", name:"Hədiyyə",    coin:30 },
  {id:13, em:"🌙", name:"Ay",         coin:60 }, {id:14, em:"⭐", name:"Ulduz",      coin:40 },
  {id:15, em:"🎯", name:"Hədəf",      coin:65 }, {id:16, em:"🎪", name:"Sirk",       coin:70 },
  {id:17, em:"💐", name:"Buket",      coin:80 }, {id:18, em:"🌈", name:"Göy qurşağı",coin:90 },
  {id:19, em:"🌊", name:"Dalğa",      coin:55 }, {id:20, em:"🧸", name:"Ayıcıq",     coin:100},
  {id:21, em:"🚀", name:"Raket",      coin:150}, {id:22, em:"🦄", name:"Unicorn",    coin:250},
  {id:23, em:"🏆", name:"Kubok",      coin:200}, {id:24, em:"👑", name:"Tac",        coin:300},
  {id:25, em:"💎", name:"Brilliant",  coin:500}, {id:26, em:"💫", name:"Sehirli",    coin:400},
  {id:27, em:"🎆", name:"Fireworks",  coin:110}, {id:28, em:"🎠", name:"Atlıkarınca",coin:120},
  {id:29, em:"🦚", name:"Tovuzquşu", coin:180}, {id:30, em:"🎭", name:"Teatr",      coin:45 },
];

const COIN_PACKS = [
  {id:1, em:"🪙", name:"100 Coin",  coin:100,  azn:"0.99",  badge:null},
  {id:2, em:"💰", name:"500 Coin",  coin:500,  azn:"3.99",  badge:"Populyar"},
  {id:3, em:"💎", name:"1200 Coin", coin:1200, azn:"7.99",  badge:"Sərfəli"},
  {id:4, em:"🏆", name:"3000 Coin", coin:3000, azn:"17.99", badge:"Ən yaxşı"},
];

const VIP_PLANS = [
  {id:1, em:"✨", name:"VIP 1 Ay", azn:"4.99",  coin:499,  badge:null},
  {id:2, em:"👑", name:"VIP 3 Ay", azn:"11.99", coin:1199, badge:"Tövsiyə"},
  {id:3, em:"💫", name:"VIP 1 İl", azn:"39.99", coin:3999, badge:"Ən Sərfəli"},
];

const QUIZ = [
  {q:"Azərbaycanın paytaxtı?",        opts:["Gəncə","Bakı","Sumqayıt","Lənkəran"], ans:1},
  {q:"2 + 2 × 2 = ?",                 opts:["8","6","4","5"],                       ans:1},
  {q:"Ən böyük okean?",               opts:["Atlantik","Hind","Sakit","Arktik"],    ans:2},
  {q:"HTML nəyin qısaltması?",         opts:["HyperText Markup Lang.","High Tech ML","Hyper Transfer","None"], ans:0},
  {q:"Günəş sisteminin ən böyük planeti?", opts:["Saturn","Yupiter","Uran","Neptun"], ans:1},
  {q:"Su neçə dərəcədə qaynayır?",    opts:["90°C","95°C","100°C","105°C"],         ans:2},
];

const STORY_BG = ["#1e3a5f","#2d1b4e","#1a3d2b","#3d1a1a","#2d2d1a","#1a2d3d","#3d1a3d"];
const STORY_EM = ["😊","🌟","🔥","❤️","🎉","😎","🌈","✨","💫","🎯"];
const MEM_VALS = ["🌹","🎵","⭐","🦋","🍓","🏆","🌙","💎"];

// ── ROOT ─────────────────────────────────────────────────────────
export default function App() {
  const [screen,   setScreen]   = useState("reg");
  const [me,       setMe]       = useState(null);
  const [tab,      setTab]      = useState(0);
  const [coins,    setCoins]    = useState(600);
  const [isVip,    setIsVip]    = useState(false);
  const [isGhost,  setIsGhost]  = useState(false);
  const [myAv,     setMyAv]     = useState(null);
  const [myBio,    setMyBio]    = useState("");
  const [friends,  setFriends]  = useState([]);
  const [following,setFollowing]= useState([]);
  const [sentReq,  setSentReq]  = useState([]);
  const [notifs,   setNotifs]   = useState([]);
  const [convos,   setConvos]   = useState({});
  const [photoLog, setPhotoLog] = useState({});
  const [stories,  setStories]  = useState([]);
  const [myStories,setMyStories]= useState([]);
  const [overlay,  setOverlay]  = useState(null); // {type, data}
  const [toast,    setToast]    = useState(null);
  const [matchFilter,setMatchFilter] = useState(null);
  const [matched,  setMatched]  = useState(null);
  const [searchQ,  setSearchQ]  = useState("");
  const [depositOpen,setDepositOpen] = useState(false);

  const T = (msg, type = "info") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  };

  const pushNotif = (text, type) =>
    setNotifs(p => [...p, { id: Date.now() + Math.random(), text, type, time: nowT() }]);

  // register
  const doReg = (name, gender, age) => {
    setMe({ name: name.trim(), gender, age: parseInt(age) || 18, em: gender === "m" ? "👨" : "👩" });
    setScreen("main");
    T(`Xoş gəldin, ${name.trim()}! 🎉 600 AZT Coin hədiyyə!`, "success");
    setStories(
      USERS.slice(0, 5).map((u, i) => ({
        id: i + 1, uid: u.id, uname: u.name, uem: u.em, vip: u.vip,
        text: ["Günüm gözəl keçdi ☀️","Yeni şey öyrəndim 📚","Salam hər kəsə! 👋","Məşqə getdim 💪","Hava gözəldir 🌤️"][i],
        em: STORY_EM[i], bg: STORY_BG[i], time: nowT(), views: Math.floor(Math.random() * 50) + 5,
      }))
    );
  };

  // friend request
  const sendReq = (uid) => {
    if (sentReq.includes(uid) || friends.includes(uid)) return;
    setSentReq(p => [...p, uid]);
    const u = USERS.find(x => x.id === uid);
    T(`${u.name}-ə istək göndərildi 📨`, "success");
    setTimeout(() => {
      setFriends(p => [...p, uid]);
      setFollowing(p => [...p, uid]);
      pushNotif(`${u.name} dostluq istəyini qəbul etdi! 🎉`, "accept");
      T(`${u.name} qəbul etdi! 🎉`, "success");
    }, 2000 + Math.random() * 2000);
  };

  // open chat
  const openChat = (user) => {
    if (!convos[user.id]) {
      setConvos(p => ({
        ...p,
        [user.id]: [{ from: user.id, text: `Salam! Mən ${user.name} 👋 Necəsən?`, time: nowT(), type: "text" }],
      }));
    }
    setOverlay({ type: "chat", data: user });
  };

  // send message
  const sendMsg = (uid, text) => {
    const msg = { from: 0, text, time: nowT(), type: "text" };
    setConvos(p => ({ ...p, [uid]: [...(p[uid] || []), msg] }));
    const reps = ["Maraqlıdır! 😊","Haha 😄","Razıyam 👍","Davam et...","Bəs sən? 🙂","Gözəl fikir ✨"];
    setTimeout(() => {
      const rep = { from: uid, text: reps[Math.floor(Math.random() * reps.length)], time: nowT(), type: "text" };
      setConvos(p => ({ ...p, [uid]: [...(p[uid] || []), rep] }));
    }, 800 + Math.random() * 600);
  };

  // send photo
  const sendPhoto = (uid) => {
    const key = `${uid}_${new Date().toDateString()}`;
    const cnt = photoLog[key] || 0;
    if (cnt >= 3 && !isVip) {
      if (coins < 50) { T("Coin kifayət deyil! Depozit et.", "error"); setDepositOpen(true); return; }
      setCoins(c => c - 50);
      T("Əlavə foto: -50 coin", "info");
    }
    setPhotoLog(p => ({ ...p, [key]: (p[key] || 0) + 1 }));
    const icons = ["🖼️", "🌄", "🌃", "🎨", "🏞️"];
    const msg = { from: 0, text: icons[Math.floor(Math.random() * icons.length)] + " [Foto]", time: nowT(), type: "photo" };
    setConvos(p => ({ ...p, [uid]: [...(p[uid] || []), msg] }));
    T(`Foto göndərildi (${Math.min(cnt + 1, 3)}/3 pulsuz)`, "success");
  };

  // send gift
  const sendGift = (toUser, gift) => {
    if (coins < gift.coin) { T("Coin kifayət deyil!", "error"); setDepositOpen(true); return; }
    setCoins(c => c - gift.coin);
    const msg = { from: 0, text: `${gift.em} ${gift.name} hədiyyə etdim!`, time: nowT(), type: "gift", gift };
    setConvos(p => ({ ...p, [toUser.id]: [...(p[toUser.id] || []), msg] }));
    pushNotif(`${toUser.name}-ə ${gift.em} göndərdin (-${gift.coin} coin)`, "gift");
    T(`${gift.em} Göndərildi! -${gift.coin} coin`, "success");
  };

  // random match
  const doRandom = () => {
    if (coins < 25) { T("Coin kifayət deyil!", "error"); setDepositOpen(true); return; }
    const pool = USERS.filter(u => matchFilter ? u.gender === matchFilter : true);
    setMatched(pool[Math.floor(Math.random() * pool.length)]);
    setCoins(c => c - 25);
    T("Tapıldı! -25 coin", "info");
  };

  const doSkip = () => {
    if (coins < 25) { T("Coin lazımdır!", "error"); return; }
    const pool = USERS.filter(u => matchFilter ? u.gender === matchFilter : true).filter(u => u.id !== matched?.id);
    if (!pool.length) { setMatched(null); return; }
    setMatched(pool[Math.floor(Math.random() * pool.length)]);
    setCoins(c => c - 25);
    T("Yeni tanış! -25 coin", "info");
  };

  const addStory = (text, em, bg) => {
    const s = { id: Date.now(), uid: 0, uname: me?.name, uem: me?.em, vip: isVip, text, em, bg, time: nowT(), views: 0, mine: true };
    setMyStories(p => [s, ...p]);
    setStories(p => [s, ...p]);
    T("Story paylaşıldı! 📖", "success");
  };

  const photoCnt = (uid) => photoLog[`${uid}_${new Date().toDateString()}`] || 0;
  const filtSearch = searchQ.length > 0 ? USERS.filter(u => u.name.toLowerCase().startsWith(searchQ.toLowerCase())) : [];
  const toastBg = toast?.type === "error" ? "#ef4444" : toast?.type === "success" ? "#10b981" : "#f59e0b";

  // ── overlays ──
  if (depositOpen) {
    return (
      <DepositScreen
        coins={coins}
        onClose={() => setDepositOpen(false)}
        onBuy={(amt) => { setCoins(c => c + amt); T(`+${amt} coin əlavə edildi! 🎉`, "success"); setDepositOpen(false); }}
      />
    );
  }

  if (screen === "reg") return <RegScreen onDone={doReg} />;

  if (overlay?.type === "story") {
    const idx = stories.findIndex(s => s.id === overlay.data.id);
    return (
      <StoryViewer
        story={overlay.data}
        onClose={() => setOverlay(null)}
        onNext={() => {
          if (idx < stories.length - 1) setOverlay({ type: "story", data: stories[idx + 1] });
          else setOverlay(null);
        }}
        onPrev={() => {
          if (idx > 0) setOverlay({ type: "story", data: stories[idx - 1] });
        }}
      />
    );
  }

  if (overlay?.type === "profile") {
    const user = overlay.data;
    return (
      <ProfileView
        user={user} friends={friends} sentReq={sentReq} coins={coins}
        onBack={() => setOverlay(null)}
        onReq={sendReq}
        onMsg={(u) => { openChat(u); setOverlay(null); }}
        onGift={(u, g) => sendGift(u, g)}
        showT={T} setDep={setDepositOpen}
      />
    );
  }

  if (overlay?.type === "chat") {
    const user = overlay.data;
    return (
      <ChatView
        user={user}
        messages={convos[user.id] || []}
        photoSent={photoCnt(user.id)}
        coins={coins} isVip={isVip}
        onBack={() => setOverlay(null)}
        onSend={(txt) => sendMsg(user.id, txt)}
        onPhoto={() => sendPhoto(user.id)}
        onGift={(g) => sendGift(user, g)}
        setDep={setDepositOpen}
      />
    );
  }

  const TABS = [
    { em: "🏠", label: "Kəşf" },
    { em: "▶",  label: "Stori" },
    { em: "🎮", label: "Oyunlar" },
    { em: "🛍", label: "Mağaza" },
    { em: "💬", label: "Mesaj" },
    { em: "👤", label: "Profil" },
  ];

  return (
    <div style={s.app}>
      {toast && <div style={{ ...s.toast, background: toastBg }}>{toast.msg}</div>}

      <div style={s.scroller}>
        {tab === 0 && (
          <HomeTab
            me={me} coins={coins} isGhost={isGhost}
            matchFilter={matchFilter} setMatchFilter={setMatchFilter}
            matched={matched} setMatched={setMatched}
            onRandom={doRandom} onSkip={doSkip}
            searchQ={searchQ} setSearchQ={setSearchQ}
            filtSearch={filtSearch} friends={friends} sentReq={sentReq}
            notifs={notifs} stories={stories}
            onStory={(st) => setOverlay({ type: "story", data: st })}
            onProfile={(u) => setOverlay({ type: "profile", data: u })}
            onReq={sendReq}
          />
        )}
        {tab === 1 && (
          <StoriesTab
            me={me} isVip={isVip} stories={stories} myStories={myStories}
            onStory={(st) => setOverlay({ type: "story", data: st })}
            onAdd={addStory}
          />
        )}
        {tab === 2 && <GamesTab coins={coins} setCoins={setCoins} showT={T} />}
        {tab === 3 && (
          <StoreTab
            coins={coins} isVip={isVip} setCoins={setCoins} setIsVip={setIsVip}
            isGhost={isGhost} setIsGhost={setIsGhost}
            showT={T} setDep={setDepositOpen} me={me}
          />
        )}
        {tab === 4 && (
          <MsgTab
            convos={convos}
            onOpen={(u) => setOverlay({ type: "chat", data: u })}
          />
        )}
        {tab === 5 && (
          <ProfileTab
            me={me} coins={coins} isVip={isVip} isGhost={isGhost}
            myAv={myAv} setMyAv={setMyAv}
            myBio={myBio} setMyBio={setMyBio}
            friends={friends} following={following}
            onProfile={(u) => setOverlay({ type: "profile", data: u })}
            showT={T}
          />
        )}
      </div>

      <nav style={s.nav}>
        {TABS.map((t, i) => (
          <button key={i} onClick={() => setTab(i)} style={{ ...s.navBtn, color: tab === i ? "#e2c27d" : "#444" }}>
            <span style={{ fontSize: tab === i ? 20 : 16 }}>{t.em}</span>
            <span style={{ fontSize: 8, opacity: tab === i ? 1 : 0.35, fontWeight: tab === i ? 700 : 400 }}>{t.label}</span>
            {i === 0 && notifs.length > 0 && <span style={s.dot} />}
          </button>
        ))}
      </nav>
    </div>
  );
}

// ── REGISTER ─────────────────────────────────────────────────────
function RegScreen({ onDone }) {
  const [step,   setStep]   = useState(1);
  const [name,   setName]   = useState("");
  const [gender, setGender] = useState("");
  const [age,    setAge]    = useState("");

  const ageN = parseInt(age);
  const ageOk = age && ageN >= 13 && ageN <= 80;
  const ok = name.trim().length > 1 && gender && ageOk;

  return (
    <div style={s.regBg}>
      <div style={s.regCard}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={s.logoCirc}>T</div>
          <h1 style={s.logoName}>Təpiş</h1>
          <p style={s.logoSub}>Yeni dostlar. Yeni hisslər.</p>
        </div>

        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[["✦","Random tanışlıq"],["▶","Story sistemi"],["🎁","Hədiyyə göndər"],["👑","VIP üstünlüklər"],["🎮","Mini oyunlar"],["👻","Gizli rejim"]].map(([ic, txt]) => (
                <div key={txt} style={s.featItem}>
                  <span style={{ color: "#e2c27d", fontSize: 14 }}>{ic}</span>
                  <span style={{ color: "#d1d5db", fontSize: 12 }}>{txt}</span>
                </div>
              ))}
            </div>
            <div style={s.giftBanner}>
              <span>🎁</span>
              <span style={{ color: "#fbbf24", fontWeight: 700 }}>Qeydiyyat hədiyyəsi: 600 AZT Coin</span>
            </div>
            <button onClick={() => setStep(2)} style={s.btn}>Başla →</button>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <p style={s.lbl}>Adın</p>
              <input autoFocus style={s.inp} placeholder="Adını daxil et..." value={name} onChange={e => setName(e.target.value)} maxLength={22} />
            </div>
            <div>
              <p style={s.lbl}>Yaş</p>
              <input style={s.inp} placeholder="Yaşını daxil et..." type="number" value={age} onChange={e => setAge(e.target.value)} />
              {age && !ageOk && <p style={{ color: "#ef4444", fontSize: 11, marginTop: 4 }}>13–80 arasında olmalıdır</p>}
            </div>
            <div>
              <p style={s.lbl}>Cins</p>
              <div style={{ display: "flex", gap: 10 }}>
                {[{ v: "m", em: "👨", l: "Oğlan" }, { v: "f", em: "👩", l: "Qız" }].map(g => (
                  <button key={g.v} onClick={() => setGender(g.v)}
                    style={{ ...s.gBtn, ...(gender === g.v ? s.gBtnOn : {}) }}>
                    <span style={{ fontSize: 30 }}>{g.em}</span>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{g.l}</span>
                  </button>
                ))}
              </div>
            </div>
            <button onClick={() => { if (ok) onDone(name, gender, age); }} disabled={!ok}
              style={{ ...s.btn, opacity: ok ? 1 : 0.3 }}>
              Qeydiyyatdan keç 🚀
            </button>
            <button onClick={() => setStep(1)} style={s.ghostBtn}>← Geri</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── HOME TAB ─────────────────────────────────────────────────────
function HomeTab({ me, coins, isGhost, matchFilter, setMatchFilter, matched, setMatched,
  onRandom, onSkip, searchQ, setSearchQ, filtSearch, friends, sentReq,
  notifs, stories, onStory, onProfile, onReq }) {

  const [showN, setShowN] = useState(false);

  return (
    <div style={s.page}>
      {/* header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <p style={{ color: "#f9fafb", fontSize: 19, fontWeight: 800, margin: 0 }}>
            Salam, {me?.name?.split(" ")[0]} {isGhost ? "👻" : ""} 👋
          </p>
          <p style={{ color: "#e2c27d", fontSize: 13, margin: "3px 0 0", fontWeight: 600 }}>◈ {coins} AZT</p>
        </div>
        <button onClick={() => setShowN(!showN)} style={s.notifBtn}>
          🔔
          {notifs.length > 0 && <span style={s.badge}>{notifs.length}</span>}
        </button>
      </div>

      {showN && (
        <div style={s.panel}>
          <p style={s.panelTitle}>Bildirişlər</p>
          {notifs.length === 0 && <p style={s.muted}>Yeni bildiriş yoxdur</p>}
          {[...notifs].reverse().slice(0, 8).map(n => (
            <div key={n.id} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
              <span>{n.type === "accept" ? "✅" : n.type === "gift" ? "🎁" : "📨"}</span>
              <span style={{ fontSize: 12, color: "#d1d5db", flex: 1 }}>{n.text}</span>
              <span style={{ fontSize: 10, color: "#6b7280" }}>{n.time}</span>
            </div>
          ))}
        </div>
      )}

      {/* stories strip */}
      {stories.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <p style={s.sLbl}>◉ Storiler</p>
          <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
            {stories.slice(0, 8).map(st => (
              <div key={st.id} onClick={() => onStory(st)}
                style={{ width: 64, minWidth: 64, height: 84, borderRadius: 14, background: st.bg, border: "2px solid rgba(226,194,125,.25)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, position: "relative" }}>
                <span style={{ fontSize: 24 }}>{st.uem}</span>
                {st.vip && <span style={{ position: "absolute", top: 2, right: 3, fontSize: 9, color: "#e2c27d" }}>★</span>}
                <p style={{ color: "#fff", fontSize: 9, margin: "3px 0 0", maxWidth: 56, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textAlign: "center" }}>
                  {st.uname?.split(" ")[0]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* search */}
      <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 13, padding: "10px 13px", marginBottom: 14 }}>
        <span style={{ color: "#4b5563", marginRight: 8 }}>🔍</span>
        <input style={{ background: "none", border: "none", outline: "none", color: "#f9fafb", fontSize: 14, flex: 1, fontFamily: "inherit" }}
          placeholder="Ad axtar..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
        {searchQ && <button onClick={() => setSearchQ("")} style={{ background: "none", border: "none", color: "#4b5563", cursor: "pointer", fontSize: 13 }}>✕</button>}
      </div>

      {searchQ ? (
        <div>
          {filtSearch.length === 0 && <p style={s.muted}>Nəticə yoxdur</p>}
          {filtSearch.map(u => <UCard key={u.id} u={u} friends={friends} sentReq={sentReq} onView={() => onProfile(u)} onReq={() => onReq(u.id)} />)}
        </div>
      ) : (
        <>
          {/* random */}
          <p style={s.sLbl}>✦ Random Tanışlıq</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {[{ v: null, l: "🔀 Hamısı" }, { v: "m", l: "👨 Oğlanlar" }, { v: "f", l: "👩 Qızlar" }].map(f => (
              <button key={String(f.v)} onClick={() => { setMatchFilter(f.v); setMatched(null); }}
                style={{ ...s.filterBtn, ...(matchFilter === f.v ? s.filterOn : {}) }}>
                {f.l}
              </button>
            ))}
          </div>

          {!matched ? (
            <button onClick={onRandom} style={s.randomBtn}>
              <span style={{ fontSize: 22 }}>✦</span>
              <div>
                <p style={{ margin: 0, fontWeight: 700, fontSize: 15 }}>Tanış tap</p>
                <p style={{ margin: 0, fontSize: 11, opacity: .7 }}>-25 AZT Coin</p>
              </div>
            </button>
          ) : (
            <div style={s.matchCard}>
              <span style={{ fontSize: 52 }}>{matched.em}</span>
              {matched.vip && <span style={s.vipTag}>👑 VIP</span>}
              <p style={{ color: "#f9fafb", fontSize: 18, fontWeight: 700, margin: "10px 0 4px" }}>{matched.name}</p>
              <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 8px" }}>{matched.age} yaş · {matched.bio.slice(0, 40)}</p>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "0 0 14px" }}>
                👥 {matched.followers} · {matched.online ? "🟢 Online" : "⚫ Offline"}
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => onProfile(matched)} style={s.matchViewBtn}>Profil gör</button>
                <button onClick={onSkip} style={s.matchSkipBtn}>⏭ Keç (-25)</button>
              </div>
            </div>
          )}

          {/* new users — vertical */}
          <p style={{ ...s.sLbl, marginTop: 18 }}>◉ Yeni Qoşulanlar</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingBottom: 24 }}>
            {USERS.map(u => <UCard key={u.id} u={u} friends={friends} sentReq={sentReq} onView={() => onProfile(u)} onReq={() => onReq(u.id)} />)}
          </div>
        </>
      )}
    </div>
  );
}

function UCard({ u, friends, sentReq, onView, onReq }) {
  const iF = friends.includes(u.id);
  const iS = sentReq.includes(u.id);
  return (
    <div style={s.uCard} onClick={onView}>
      <div style={{ position: "relative", flexShrink: 0 }}>
        <div style={s.uAv}>{u.em}</div>
        {u.online && <span style={s.oDot} />}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{u.name}</p>
          {u.vip && <span style={s.vipMini}>VIP</span>}
        </div>
        <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.bio}</p>
        <p style={{ color: "#374151", fontSize: 11, margin: "2px 0 0" }}>{u.age} yaş · 👥 {u.followers}</p>
      </div>
      <button onClick={e => { e.stopPropagation(); if (!iF && !iS) onReq(); }}
        style={{ ...s.reqBtn, opacity: (iF || iS) ? .45 : 1 }}>
        {iF ? "✓ Dost" : iS ? "Göndərildi" : "+ İstək"}
      </button>
    </div>
  );
}

// ── STORIES TAB ──────────────────────────────────────────────────
function StoriesTab({ me, isVip, stories, myStories, onStory, onAdd }) {
  const [addMode, setAddMode] = useState(false);
  const [txt, setTxt] = useState("");
  const [selEm, setSelEm] = useState("😊");
  const [selBg, setSelBg] = useState(STORY_BG[0]);

  return (
    <div style={s.page}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <p style={s.pageTitle}>▶ Storiler</p>
        <button onClick={() => setAddMode(!addMode)} style={s.addStBtn}>+ Yeni Story</button>
      </div>

      {addMode && (
        <div style={{ background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.15)", borderRadius: 18, padding: 16, marginBottom: 18 }}>
          <p style={s.panelTitle}>Yeni story əlavə et</p>
          <textarea style={{ ...s.inp, minHeight: 70, resize: "none" }} placeholder="Nə hiss edirsən?"
            value={txt} onChange={e => setTxt(e.target.value)} maxLength={120} />
          <p style={{ ...s.lbl, marginTop: 10 }}>Emoji</p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
            {STORY_EM.map(em => (
              <button key={em} onClick={() => setSelEm(em)}
                style={{ background: selEm === em ? "rgba(226,194,125,.15)" : "rgba(255,255,255,.04)", border: selEm === em ? "1px solid #e2c27d" : "1px solid transparent", borderRadius: 9, padding: "5px 7px", cursor: "pointer", fontSize: 18, fontFamily: "inherit" }}>
                {em}
              </button>
            ))}
          </div>
          <p style={s.lbl}>Fon</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {STORY_BG.map(bg => (
              <button key={bg} onClick={() => setSelBg(bg)}
                style={{ width: 26, height: 26, borderRadius: "50%", background: bg, border: selBg === bg ? "2px solid #e2c27d" : "2px solid transparent", cursor: "pointer" }} />
            ))}
          </div>
          {/* preview */}
          <div style={{ borderRadius: 16, background: selBg, padding: "20px 16px", textAlign: "center", minHeight: 90, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 32 }}>{selEm}</span>
            <p style={{ color: "#fff", fontSize: 13, margin: "8px 0 0" }}>{txt || "Mətn..."}</p>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <button onClick={() => { if (txt.trim()) { onAdd(txt, selEm, selBg); setAddMode(false); setTxt(""); } }} style={{ ...s.btn, flex: 1 }}>Paylaş</button>
            <button onClick={() => setAddMode(false)} style={{ ...s.ghostBtn, flex: 1 }}>Ləğv</button>
          </div>
        </div>
      )}

      {myStories.length > 0 && (
        <>
          <p style={s.sLbl}>Mənim Storilərim</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
            {myStories.map(st => (
              <div key={st.id} onClick={() => onStory(st)}
                style={{ width: 80, height: 108, borderRadius: 14, background: st.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 8, border: "1px solid rgba(255,255,255,.1)" }}>
                <span style={{ fontSize: 26 }}>{st.em}</span>
                <p style={{ color: "#fff", fontSize: 11, margin: "5px 0 0", textAlign: "center" }}>{st.text.slice(0, 24)}</p>
                <p style={{ color: "rgba(255,255,255,.5)", fontSize: 10, margin: "3px 0 0" }}>👁 {st.views}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <p style={s.sLbl}>Hamının Storiləri</p>
      {stories.length === 0 && <p style={s.muted}>Hələ story yoxdur</p>}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {stories.filter(st => !st.mine).map(st => (
          <div key={st.id} onClick={() => onStory(st)}
            style={{ width: 80, height: 108, borderRadius: 14, background: st.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: 8, border: "1px solid rgba(255,255,255,.08)", position: "relative" }}>
            <span style={{ fontSize: 22 }}>{st.uem}</span>
            <span style={{ fontSize: 18 }}>{st.em}</span>
            <p style={{ color: "#fff", fontSize: 10, margin: "3px 0 0", textAlign: "center" }}>{st.uname?.split(" ")[0]}</p>
            {st.vip && <span style={{ position: "absolute", top: 4, right: 5, fontSize: 9, color: "#e2c27d" }}>★</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── STORY VIEWER ────────────────────────────────────────────────
function StoryViewer({ story, onClose, onNext, onPrev }) {
  useEffect(() => {
    const t = setTimeout(onNext, 5000);
    return () => clearTimeout(t);
  }, [story.id]);

  return (
    <div style={{ position: "fixed", inset: 0, background: story.bg || "#111", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", zIndex: 999, fontFamily: "'Georgia',serif" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "rgba(255,255,255,.15)" }}>
        <div style={{ height: "100%", background: "rgba(255,255,255,.7)", animation: "sp 5s linear forwards" }} />
      </div>
      <style>{`@keyframes sp{from{width:0}to{width:100%}}`}</style>
      <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "rgba(0,0,0,.4)", border: "none", borderRadius: 10, padding: "7px 12px", color: "#fff", cursor: "pointer", fontSize: 16 }}>✕</button>
      <div style={{ position: "absolute", top: 12, left: 14, display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 26 }}>{story.uem}</span>
        <div>
          <p style={{ color: "#fff", fontWeight: 700, margin: 0, fontSize: 14 }}>{story.uname}</p>
          <p style={{ color: "rgba(255,255,255,.6)", fontSize: 11, margin: 0 }}>{story.time}</p>
        </div>
        {story.vip && <span style={s.vipTag}>👑</span>}
      </div>
      <span style={{ fontSize: 68, marginBottom: 14 }}>{story.em}</span>
      <p style={{ color: "#fff", fontSize: 19, textAlign: "center", fontWeight: 600, padding: "0 28px", textShadow: "0 2px 8px rgba(0,0,0,.5)" }}>{story.text}</p>
      <div style={{ position: "absolute", bottom: 36, display: "flex", gap: 12 }}>
        <button onClick={onPrev} style={{ background: "rgba(255,255,255,.15)", border: "none", borderRadius: 18, padding: "9px 16px", color: "#fff", cursor: "pointer", fontSize: 13 }}>← Əvvəlki</button>
        <button onClick={onNext} style={{ background: "rgba(255,255,255,.15)", border: "none", borderRadius: 18, padding: "9px 16px", color: "#fff", cursor: "pointer", fontSize: 13 }}>Növbəti →</button>
      </div>
    </div>
  );
}

// ── PROFILE VIEW (other user) ────────────────────────────────────
function ProfileView({ user, friends, sentReq, coins, onBack, onReq, onMsg, onGift, showT, setDep }) {
  const [showG, setShowG] = useState(false);
  const iF = friends.includes(user.id);
  const iS = sentReq.includes(user.id);

  return (
    <div style={s.app}>
      <div style={{ overflowY: "auto", flex: 1, paddingBottom: 20 }}>
        <div style={{ height: 180, background: `linear-gradient(180deg,${STORY_BG[user.id % STORY_BG.length]}88 0%,#080812 100%)`, position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 16 }}>
          <button onClick={onBack} style={{ position: "absolute", top: 14, left: 14, background: "rgba(0,0,0,.45)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 9, padding: "7px 12px", color: "#f9fafb", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>←</button>
          <span style={{ fontSize: 70 }}>{user.em}</span>
          {user.vip && <span style={{ ...s.vipTag, position: "absolute", bottom: 14, right: 14 }}>👑 VIP</span>}
        </div>
        <div style={{ padding: "0 16px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginTop: 14, marginBottom: 12 }}>
            <div>
              <h2 style={{ color: "#f9fafb", fontSize: 21, fontWeight: 800, margin: 0 }}>{user.name}</h2>
              <p style={{ color: user.online ? "#10b981" : "#6b7280", fontSize: 12, margin: "3px 0 0" }}>{user.online ? "● Online" : "● Offline"} · {user.age} yaş</p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {iF
                ? <button onClick={() => onMsg(user)} style={s.msgBtn}>💬 Mesaj</button>
                : <button onClick={() => onReq(user.id)} disabled={iS} style={{ ...s.reqBtnLg, opacity: iS ? .4 : 1 }}>{iS ? "✓ Göndərildi" : "+ İstək"}</button>
              }
              <button onClick={() => setShowG(!showG)} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "9px 13px", color: "#f9fafb", cursor: "pointer", fontSize: 18, fontFamily: "inherit" }}>🎁</button>
            </div>
          </div>
          {user.bio && <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.6, margin: "0 0 14px" }}>{user.bio}</p>}
          <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
            {[["İzləyici", user.followers], ["İzlənilən", user.following], ["Yaş", user.age]].map(([l, v]) => (
              <div key={l} style={s.statBox}>
                <p style={{ color: "#e2c27d", fontWeight: 800, fontSize: 17, margin: "0 0 2px" }}>{v}</p>
                <p style={{ color: "#6b7280", fontSize: 10, margin: 0 }}>{l}</p>
              </div>
            ))}
          </div>
          {showG && (
            <div style={{ background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.14)", borderRadius: 16, padding: 13 }}>
              <p style={s.panelTitle}>🎁 Hədiyyə göndər</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 7 }}>
                {GIFTS.map(g => (
                  <button key={g.id} onClick={() => {
                    if (coins < g.coin) { showT("Coin kifayət deyil!", "error"); setDep(true); return; }
                    onGift(user, g); setShowG(false);
                  }} style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 11, padding: "8px 3px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, fontFamily: "inherit" }}>
                    <span style={{ fontSize: 23 }}>{g.em}</span>
                    <span style={{ fontSize: 9, color: "#9ca3af" }}>{g.name}</span>
                    <span style={{ fontSize: 10, color: "#fbbf24", fontWeight: 700 }}>◈{g.coin}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── CHAT VIEW ─────────────────────────────────────────────────────
function ChatView({ user, messages, photoSent, coins, isVip, onBack, onSend, onPhoto, onGift, setDep }) {
  const [inp, setInp] = useState("");
  const [showG, setShowG] = useState(false);
  const endRef = useRef(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [messages]);

  const send = () => { if (!inp.trim()) return; onSend(inp.trim()); setInp(""); };

  return (
    <div style={{ ...s.app, display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* header */}
      <div style={{ display: "flex", alignItems: "center", background: "rgba(8,8,18,.98)", padding: "11px 13px", borderBottom: "1px solid rgba(255,255,255,.05)", gap: 4, flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,.05)", border: "none", borderRadius: 9, padding: "7px 12px", color: "#f9fafb", cursor: "pointer", fontSize: 14, fontFamily: "inherit" }}>←</button>
        <span style={{ fontSize: 24, marginLeft: 4 }}>{user.em}</span>
        <div style={{ flex: 1, marginLeft: 6 }}>
          <p style={{ color: "#f9fafb", fontWeight: 700, margin: 0, fontSize: 14 }}>{user.name}</p>
          <p style={{ color: user.online ? "#10b981" : "#6b7280", fontSize: 11, margin: 0 }}>{user.online ? "● Online" : "● Offline"}</p>
        </div>
        <button onClick={() => setShowG(!showG)} style={{ background: "rgba(255,255,255,.05)", border: "none", borderRadius: 9, padding: "7px 11px", color: "#f9fafb", cursor: "pointer", fontSize: 17, fontFamily: "inherit" }}>🎁</button>
      </div>

      {showG && (
        <div style={{ background: "rgba(12,12,28,.98)", borderBottom: "1px solid rgba(255,255,255,.05)", padding: "10px 12px" }}>
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
            {GIFTS.slice(0, 15).map(g => (
              <button key={g.id} onClick={() => { onGift(g); setShowG(false); }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 10, padding: "7px 9px", cursor: "pointer", flexShrink: 0, fontFamily: "inherit" }}>
                <span style={{ fontSize: 20 }}>{g.em}</span>
                <span style={{ fontSize: 9, color: "#fbbf24" }}>◈{g.coin}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 13px" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === 0 ? "flex-end" : "flex-start", marginBottom: 10 }}>
            <div style={{
              maxWidth: "76%", borderRadius: 17, padding: "10px 13px",
              background: m.from === 0
                ? (m.type === "gift" ? "rgba(226,194,125,.12)" : "linear-gradient(135deg,rgba(226,194,125,.22),rgba(240,160,96,.16))")
                : "rgba(255,255,255,.07)",
              border: m.from === 0 ? "1px solid rgba(226,194,125,.18)" : "1px solid rgba(255,255,255,.08)",
              borderBottomRightRadius: m.from === 0 ? 3 : 17,
              borderBottomLeftRadius: m.from !== 0 ? 3 : 17,
              textAlign: m.type === "gift" ? "center" : "left",
            }}>
              {m.type === "gift" && <span style={{ fontSize: 22, display: "block", marginBottom: 3 }}>{m.gift?.em}</span>}
              {m.type === "photo" && <span style={{ fontSize: 15 }}>📸 </span>}
              <p style={{ margin: 0, fontSize: 14, color: "#fff" }}>{m.text}</p>
              <span style={{ fontSize: 9, color: "rgba(255,255,255,.3)", display: "block", textAlign: "right", marginTop: 2 }}>{m.time}</span>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* input */}
      <div style={{ display: "flex", gap: 7, padding: "9px 13px", background: "rgba(8,8,18,.98)", borderTop: "1px solid rgba(255,255,255,.05)", flexShrink: 0 }}>
        <button onClick={onPhoto} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 11, padding: "0 11px", color: "#9ca3af", cursor: "pointer", fontSize: 15, fontFamily: "inherit" }}>
          📷{!isVip && photoSent >= 3 && <span style={{ fontSize: 8, color: "#f59e0b" }}>⚠</span>}
        </button>
        <input style={s.chatInp} placeholder="Mesaj yaz..." value={inp}
          onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} />
        <button onClick={send} style={s.sendBtn}>➤</button>
      </div>
      <p style={{ textAlign: "center", color: "#374151", fontSize: 10, padding: "3px 0 6px" }}>
        📷 {isVip ? "Sonsuz foto (VIP)" : `${Math.max(0, 3 - photoSent)}/3 pulsuz · Əlavə: 50 coin`}
      </p>
    </div>
  );
}

// ── MESSAGES TAB ─────────────────────────────────────────────────
function MsgTab({ convos, onOpen }) {
  const uids = Object.keys(convos);
  const users = uids.map(id => USERS.find(u => u.id === parseInt(id))).filter(Boolean);
  return (
    <div style={s.page}>
      <p style={s.pageTitle}>💬 Mesajlar</p>
      {users.length === 0 && (
        <div style={{ textAlign: "center", padding: "50px 20px" }}>
          <span style={{ fontSize: 48 }}>💬</span>
          <p style={{ color: "#4b5563", marginTop: 12, fontSize: 14 }}>Kəşf səhifəsindən tanış tap!</p>
        </div>
      )}
      {users.map(u => {
        const msgs = convos[u.id] || [];
        const last = msgs[msgs.length - 1];
        return (
          <div key={u.id} onClick={() => onOpen(u)}
            style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 14, padding: "12px 13px", marginBottom: 8, cursor: "pointer" }}>
            <div style={{ position: "relative" }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(226,194,125,.08)", border: "1px solid rgba(226,194,125,.14)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21 }}>{u.em}</div>
              {u.online && <span style={s.oDot} />}
            </div>
            <div style={{ flex: 1, minWidth: 0, marginLeft: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{u.name} {u.vip && <span style={s.vipMini}>VIP</span>}</p>
                {last && <span style={{ color: "#6b7280", fontSize: 11 }}>{last.time}</span>}
              </div>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {last ? (last.from === 0 ? "Sən: " : "") + last.text.slice(0, 42) : "Mesaj yoxdur"}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── GAMES TAB ────────────────────────────────────────────────────
function GamesTab({ coins, setCoins, showT }) {
  const [active, setActive] = useState(null);
  const GL = [
    { id: "quiz",   em: "🧠", name: "Quiz Savaşı",  desc: "8 sual, hər düzgün 10 coin",  tag: "1 nəfər" },
    { id: "memory", em: "🃏", name: "Yaddaş Oyunu", desc: "Cütləri tap, 50 coin qazan",   tag: "1 nəfər" },
    { id: "ttt",    em: "⭕", name: "X-O Oyunu",    desc: "AI-ə qarşı oyna",              tag: "AI ilə"  },
    { id: "word",   em: "🔤", name: "Söz Tap",      desc: "Hərfləri yığ, 20 coin qazan",  tag: "1 nəfər" },
  ];
  return (
    <div style={s.page}>
      <p style={s.pageTitle}>🎮 Oyunlar</p>
      {!active ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {GL.map(g => (
            <div key={g.id} onClick={() => setActive(g.id)}
              style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 18, padding: "18px 13px", cursor: "pointer", textAlign: "center" }}>
              <span style={{ fontSize: 36 }}>{g.em}</span>
              <p style={{ color: "#f9fafb", fontWeight: 700, fontSize: 13, margin: "9px 0 3px" }}>{g.name}</p>
              <p style={{ color: "#6b7280", fontSize: 11, margin: "0 0 7px" }}>{g.desc}</p>
              <span style={{ background: "rgba(226,194,125,.08)", color: "#e2c27d", borderRadius: 8, padding: "3px 8px", fontSize: 10 }}>{g.tag}</span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <button onClick={() => setActive(null)} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 9, padding: "7px 13px", color: "#9ca3af", cursor: "pointer", fontSize: 12, marginBottom: 14, fontFamily: "inherit" }}>← Geri</button>
          {active === "quiz"   && <QuizGame   coins={coins} setCoins={setCoins} showT={showT} />}
          {active === "memory" && <MemoryGame coins={coins} setCoins={setCoins} showT={showT} />}
          {active === "ttt"    && <TttGame />}
          {active === "word"   && <WordGame   coins={coins} setCoins={setCoins} showT={showT} />}
        </>
      )}
    </div>
  );
}

function QuizGame({ coins, setCoins, showT }) {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState(null);
  const [done, setDone] = useState(false);
  const q = QUIZ[qi];

  const pick = (idx) => {
    if (chosen !== null) return;
    setChosen(idx);
    if (idx === q.ans) setScore(s => s + 1);
    setTimeout(() => {
      if (qi + 1 >= QUIZ.length) setDone(true);
      else { setQi(i => i + 1); setChosen(null); }
    }, 900);
  };

  if (done) {
    const earned = score * 10;
    return (
      <div style={{ textAlign: "center", padding: "26px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <span style={{ fontSize: 50 }}>{score >= 5 ? "🏆" : score >= 3 ? "🌟" : "😅"}</span>
        <p style={{ color: "#f9fafb", fontSize: 19, fontWeight: 700, margin: 0 }}>{score}/{QUIZ.length} düzgün</p>
        <p style={{ color: "#e2c27d", margin: 0 }}>+{earned} coin!</p>
        <button onClick={() => { setCoins(c => c + earned); showT(`+${earned} coin! 🧠`, "success"); setQi(0); setScore(0); setChosen(null); setDone(false); }} style={s.btn}>Al + Yenidən</button>
      </div>
    );
  }

  return (
    <div>
      <div style={{ height: 3, background: "rgba(255,255,255,.06)", borderRadius: 2, marginBottom: 6 }}>
        <div style={{ height: "100%", background: "linear-gradient(90deg,#e2c27d,#f0a060)", borderRadius: 2, width: `${((qi + 1) / QUIZ.length) * 100}%`, transition: "width .4s" }} />
      </div>
      <p style={{ color: "#6b7280", fontSize: 12, textAlign: "center", margin: "0 0 12px" }}>Sual {qi + 1}/{QUIZ.length} · Bal: {score}</p>
      <div style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 18, padding: 16 }}>
        <p style={{ color: "#f9fafb", fontSize: 15, fontWeight: 700, margin: "0 0 14px", lineHeight: 1.5 }}>{q.q}</p>
        {q.opts.map((opt, i) => {
          let bg = "rgba(255,255,255,.03)", border = "1px solid rgba(255,255,255,.08)";
          if (chosen !== null) {
            if (i === q.ans) { bg = "rgba(16,185,129,.18)"; border = "1px solid #10b981"; }
            else if (i === chosen) { bg = "rgba(239,68,68,.18)"; border = "1px solid #ef4444"; }
          }
          return (
            <button key={i} onClick={() => pick(i)}
              style={{ borderRadius: 11, padding: "11px 13px", cursor: "pointer", textAlign: "left", width: "100%", color: "#d1d5db", fontSize: 13, fontFamily: "inherit", marginBottom: 8, background: bg, border }}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MemoryGame({ coins, setCoins, showT }) {
  const mkCards = () => shuffle([...MEM_VALS, ...MEM_VALS]).map((v, i) => ({ id: i, val: v, flipped: false, matched: false }));
  const [cards, setCards] = useState(mkCards);
  const [sel, setSel] = useState([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const flip = (id) => {
    if (sel.length >= 2 || cards.find(c => c.id === id)?.flipped || cards.find(c => c.id === id)?.matched) return;
    const upd = cards.map(c => c.id === id ? { ...c, flipped: true } : c);
    const nS = [...sel, id];
    setCards(upd); setSel(nS); setMoves(m => m + 1);
    if (nS.length === 2) {
      const [a, b] = nS.map(sid => upd.find(c => c.id === sid));
      if (a.val === b.val) {
        setTimeout(() => {
          const m2 = upd.map(c => nS.includes(c.id) ? { ...c, matched: true } : c);
          setCards(m2); setSel([]);
          if (m2.every(c => c.matched)) setWon(true);
        }, 400);
      } else {
        setTimeout(() => { setCards(upd.map(c => nS.includes(c.id) ? { ...c, flipped: false } : c)); setSel([]); }, 800);
      }
    }
  };

  if (won) return (
    <div style={{ textAlign: "center", padding: "26px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <span style={{ fontSize: 50 }}>🏆</span>
      <p style={{ color: "#f9fafb", fontWeight: 700, fontSize: 18, margin: 0 }}>{moves} addımda qazandın!</p>
      <p style={{ color: "#e2c27d", margin: 0 }}>+50 coin!</p>
      <button onClick={() => { setCoins(c => c + 50); showT("+50 coin! 🃏", "success"); setCards(mkCards()); setSel([]); setMoves(0); setWon(false); }} style={s.btn}>Al + Yenidən</button>
    </div>
  );

  return (
    <div>
      <p style={{ color: "#6b7280", textAlign: "center", fontSize: 12, margin: "0 0 12px" }}>Addım: {moves} · Cütləri tap (+50 coin)</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8 }}>
        {cards.map(c => (
          <button key={c.id} onClick={() => flip(c.id)}
            style={{ border: `1px solid ${c.matched ? "rgba(16,185,129,.2)" : c.flipped ? "rgba(226,194,125,.2)" : "rgba(255,255,255,.09)"}`, borderRadius: 11, height: 65, cursor: "pointer", fontSize: 20, display: "flex", alignItems: "center", justifyContent: "center", color: "#6b7280", fontFamily: "inherit", background: c.matched ? "rgba(16,185,129,.1)" : c.flipped ? "rgba(226,194,125,.1)" : "rgba(255,255,255,.04)" }}>
            {(c.flipped || c.matched) ? c.val : "?"}
          </button>
        ))}
      </div>
      <button onClick={() => { setCards(mkCards()); setSel([]); setMoves(0); }} style={{ ...s.ghostBtn, marginTop: 12 }}>Yenidən</button>
    </div>
  );
}

function TttGame() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [winner, setWinner] = useState(null);
  const [aiT, setAiT] = useState(false);

  const chk = (b) => {
    for (const [a, b2, c] of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])
      if (b[a] && b[a] === b[b2] && b[a] === b[c]) return b[a];
    return null;
  };

  const click = (i) => {
    if (board[i] || winner || aiT) return;
    const nb = [...board]; nb[i] = "X";
    const w = chk(nb); setBoard(nb); setWinner(w);
    if (w || nb.every(Boolean)) return;
    setAiT(true);
    setTimeout(() => {
      const emp = nb.map((v, idx) => v ? null : idx).filter(v => v !== null);
      const m = emp[Math.floor(Math.random() * emp.length)];
      const nb2 = [...nb]; nb2[m] = "O";
      setBoard(nb2); setWinner(chk(nb2)); setAiT(false);
    }, 600);
  };

  const reset = () => { setBoard(Array(9).fill(null)); setWinner(null); setAiT(false); };
  const status = winner ? (winner === "X" ? "🏆 Qazandın!" : "🤖 AI qazandı!") : board.every(Boolean) ? "🤝 Bərabər!" : aiT ? "🤖 AI düşünür..." : "Sənin növbən (✕)";

  return (
    <div>
      <p style={{ color: "#9ca3af", textAlign: "center", fontSize: 13, margin: "0 0 12px" }}>{status}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, maxWidth: 256, margin: "0 auto 12px" }}>
        {board.map((cell, i) => (
          <button key={i} onClick={() => click(i)}
            style={{ background: cell ? "rgba(99,102,241,.1)" : "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 13, height: 76, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "inherit" }}>
            <span style={{ color: cell === "X" ? "#f472b6" : "#60a5fa", fontSize: 30, fontWeight: 900 }}>{cell}</span>
          </button>
        ))}
      </div>
      <button onClick={reset} style={s.btn}>🔄 Yenidən</button>
    </div>
  );
}

const WORDS_LIST = [
  { w: "BAKI",  hint: "Azərbaycanın paytaxtı" },
  { w: "NEFT",  hint: "Qara qızıl" },
  { w: "DOST",  hint: "Yaxın insan" },
  { w: "KITAB", hint: "Oxumaq üçün" },
  { w: "GUNES", hint: "Günündüz göydə parlayır" },
];

function WordGame({ coins, setCoins, showT }) {
  const [wi, setWi] = useState(0);
  const [guessed, setGuessed] = useState([]);
  const [wrong, setWrong] = useState([]);
  const [inp, setInp] = useState("");
  const wd = WORDS_LIST[wi].w;
  const won = wd.split("").every(c => guessed.includes(c));
  const lost = wrong.length >= 6;
  const HANG = ["😐","😟","😨","😰","😱","💀"];

  const guess = () => {
    const ch = inp.toUpperCase().trim()[0]; setInp("");
    if (!ch || guessed.includes(ch) || wrong.includes(ch)) return;
    if (wd.includes(ch)) setGuessed(g => [...g, ch]);
    else setWrong(w => [...w, ch]);
  };

  return (
    <div>
      <p style={{ color: "#9ca3af", textAlign: "center", fontSize: 12, margin: "0 0 4px" }}>İpucu: {WORDS_LIST[wi].hint}</p>
      <p style={{ textAlign: "center", fontSize: 34, margin: "0 0 10px" }}>{HANG[Math.min(wrong.length, 5)]}</p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 12 }}>
        {wd.split("").map((ch, i) => (
          <div key={i} style={{ width: 30, height: 38, borderBottom: "2px solid #e2c27d", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#f9fafb", fontSize: 17, fontWeight: 700 }}>{guessed.includes(ch) ? ch : ""}</span>
          </div>
        ))}
      </div>
      {won && <p style={{ color: "#10b981", textAlign: "center", fontWeight: 700, marginBottom: 8 }}>🎉 Qazandın! +20 coin</p>}
      {lost && <p style={{ color: "#ef4444", textAlign: "center", fontWeight: 700, marginBottom: 8 }}>Söz: {wd}</p>}
      {!won && !lost && (
        <div style={{ display: "flex", gap: 8, maxWidth: 260, margin: "0 auto 10px" }}>
          <input style={{ ...s.inp, flex: 1 }} placeholder="Hərf daxil et..." value={inp}
            onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && guess()} maxLength={1} />
          <button onClick={guess} style={{ ...s.btn, width: 50, padding: 0 }}>→</button>
        </div>
      )}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap", justifyContent: "center", marginBottom: 8 }}>
        {wrong.map(ch => <span key={ch} style={{ color: "#ef4444", fontSize: 15, fontWeight: 700 }}>{ch}</span>)}
      </div>
      {(won || lost) && (
        <button onClick={() => { if (won) { setCoins(c => c + 20); showT("+20 coin! 🔤", "success"); } setWi(i => (i + 1) % WORDS_LIST.length); setGuessed([]); setWrong([]); }} style={s.btn}>
          Növbəti →
        </button>
      )}
    </div>
  );
}

// ── STORE TAB ─────────────────────────────────────────────────────
function StoreTab({ coins, isVip, setCoins, setIsVip, isGhost, setIsGhost, showT, setDep, me }) {
  const [refCode, setRefCode] = useState("");
  const [copied, setCopied] = useState(false);
  const myRef = `TEPIS-${me?.name?.split(" ")[0]?.toUpperCase() || "USER"}`;

  const buyCoin = (item) => {
    setCoins(c => c + item.coin);
    showT(`+${item.coin} coin əlavə edildi! ◈`, "success");
  };

  const buyVip = (plan, withCoin) => {
    if (withCoin) {
      if (coins < plan.coin) { showT("Coin kifayət deyil!", "error"); setDep(true); return; }
      setCoins(c => c - plan.coin);
    }
    setIsVip(true);
    showT("👑 VIP aktiv edildi!", "success");
  };

  return (
    <div style={s.page}>
      <p style={s.pageTitle}>🛍 Mağaza</p>

      {/* coin display */}
      <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.15)", borderRadius: 16, padding: "13px 15px", display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}>◈</span>
          <div>
            <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 19, margin: 0 }}>{coins}</p>
            <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>AZT Coin</p>
          </div>
        </div>
        <button onClick={() => setDep(true)} style={{ marginLeft: "auto", background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 9, padding: "7px 14px", color: "#080812", fontWeight: 700, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
          + Depozit et
        </button>
      </div>

      {isVip && (
        <div style={{ background: "rgba(226,194,125,.06)", border: "1px solid rgba(226,194,125,.16)", borderRadius: 14, padding: "12px 15px", display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <span style={{ fontSize: 20 }}>👑</span>
          <div>
            <p style={{ color: "#fbbf24", fontWeight: 700, margin: 0 }}>VIP Üzvsünüz</p>
            <p style={{ color: "#92400e", fontSize: 11, margin: 0 }}>Sonsuz foto · Story VIP · Gizli rejim</p>
          </div>
        </div>
      )}

      {/* ghost mode */}
      {isVip && (
        <div style={{ marginBottom: 16 }}>
          <p style={s.sLbl}>👻 Gizli Rejim (VIP)</p>
          <div style={{ background: isGhost ? "rgba(147,197,253,.04)" : "rgba(255,255,255,.02)", border: `1px solid ${isGhost ? "rgba(147,197,253,.22)" : "rgba(255,255,255,.07)"}`, borderRadius: 13, padding: "12px 15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0 }}>Gizli rejim {isGhost ? "aktivdir" : "deaktivdir"}</p>
              <p style={{ color: "#6b7280", fontSize: 12, margin: "2px 0 0" }}>Siyahılarda görünməzsən</p>
            </div>
            <button onClick={() => { setIsGhost(!isGhost); showT(isGhost ? "Gizli rejim söndürüldü" : "Gizli rejim aktivdir! 👻", "info"); }}
              style={{ background: isGhost ? "rgba(147,197,253,.12)" : "rgba(255,255,255,.07)", border: `1px solid ${isGhost ? "rgba(147,197,253,.28)" : "rgba(255,255,255,.1)"}`, borderRadius: 18, padding: "6px 14px", color: isGhost ? "#93c5fd" : "#9ca3af", cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
              {isGhost ? "Söndür" : "Yandır"}
            </button>
          </div>
        </div>
      )}

      {/* coin packs */}
      <p style={s.sLbl}>◈ Coin Paketlər</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {COIN_PACKS.map(item => (
          <div key={item.id} style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 14, padding: "12px 13px", display: "flex", alignItems: "center", position: "relative" }}>
            {item.badge && <span style={{ position: "absolute", top: -8, right: 8, background: "#ef4444", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{item.badge}</span>}
            <span style={{ fontSize: 24 }}>{item.em}</span>
            <div style={{ flex: 1, marginLeft: 10 }}>
              <p style={{ color: "#f9fafb", fontWeight: 700, margin: 0, fontSize: 14 }}>{item.name}</p>
              <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>◈ {item.coin} AZT Coin</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
              <button onClick={() => buyCoin(item)} style={{ background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 9, padding: "6px 11px", color: "#080812", fontWeight: 700, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>{item.azn} AZN</button>
              <button onClick={() => { if (coins < item.coin) { showT("Coin kifayət deyil!", "error"); setDep(true); return; } buyCoin(item); }} style={{ background: "rgba(226,194,125,.08)", border: "1px solid rgba(226,194,125,.18)", borderRadius: 9, padding: "5px 9px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>◈ coin ilə</button>
            </div>
          </div>
        ))}
      </div>

      {/* vip plans */}
      <p style={s.sLbl}>👑 VIP Paketlər</p>
      <p style={{ color: "#6b7280", fontSize: 12, margin: "0 0 10px", lineHeight: 1.6 }}>Sonsuz foto · Story VIP nişanı · Axtarışda önə çıxma · Gizli rejim</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
        {VIP_PLANS.map(plan => (
          <div key={plan.id} style={{ background: "rgba(226,194,125,.04)", border: "1px solid rgba(226,194,125,.14)", borderRadius: 14, padding: "12px 13px", display: "flex", alignItems: "center", position: "relative" }}>
            {plan.badge && <span style={{ position: "absolute", top: -8, right: 8, background: "#7c3aed", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{plan.badge}</span>}
            <span style={{ fontSize: 22 }}>{plan.em}</span>
            <div style={{ flex: 1, marginLeft: 10 }}>
              <p style={{ color: "#fbbf24", fontWeight: 700, margin: 0, fontSize: 14 }}>{plan.name}</p>
              <p style={{ color: "#92400e", fontSize: 11, margin: 0 }}>Sonsuz foto · Story VIP · Gizli rejim</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-end" }}>
              <button onClick={() => buyVip(plan, false)} style={{ background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 9, padding: "6px 11px", color: "#080812", fontWeight: 700, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>{plan.azn} AZN</button>
              <button onClick={() => buyVip(plan, true)} style={{ background: "rgba(226,194,125,.08)", border: "1px solid rgba(226,194,125,.18)", borderRadius: 9, padding: "5px 9px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>◈ {plan.coin} coin</button>
            </div>
          </div>
        ))}
      </div>

      {/* referral */}
      <p style={s.sLbl}>🔗 Dəvət et, Qazan!</p>
      <div style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 16, padding: 14, marginBottom: 28 }}>
        <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 10px" }}>Hər dəvət üçün <b style={{ color: "#fbbf24" }}>50 coin</b>!</p>
        <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
          <div style={{ flex: 1, background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.15)", borderRadius: 9, padding: "8px 12px", color: "#e2c27d", fontWeight: 700, letterSpacing: .7, fontSize: 13 }}>{myRef}</div>
          <button onClick={() => { setCopied(true); showT("Kod kopyalandı! 🔗", "success"); setTimeout(() => setCopied(false), 2000); }}
            style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 9, padding: "0 12px", color: "#9ca3af", cursor: "pointer", fontSize: 16, fontFamily: "inherit" }}>
            {copied ? "✅" : "📋"}
          </button>
        </div>
        <input style={s.inp} placeholder="Dost kodunu daxil et..." value={refCode} onChange={e => setRefCode(e.target.value)} />
        <button onClick={() => { if (refCode.startsWith("TEPIS-") && refCode.length > 8) { setCoins(c => c + 50); showT("+50 coin! 🎉", "success"); setRefCode(""); } else showT("Yanlış kod!", "error"); }}
          style={{ ...s.btn, marginTop: 8 }}>
          Tətbiq et
        </button>
      </div>
    </div>
  );
}

// ── MY PROFILE TAB ───────────────────────────────────────────────
function ProfileTab({ me, coins, isVip, isGhost, myAv, setMyAv, myBio, setMyBio, friends, following, onProfile, showT }) {
  const [editBio, setEditBio] = useState(false);
  const [sec, setSec] = useState("info");
  const fileRef = useRef(null);

  const handlePhoto = (e) => {
    const f = e.target.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = ev => { setMyAv(ev.target.result); showT("Profil şəkli yeniləndi! 📸", "success"); };
    r.readAsDataURL(f);
  };

  const fUs = USERS.filter(u => friends.includes(u.id));
  const flUs = USERS.filter(u => following.includes(u.id));

  return (
    <div style={s.page}>
      {/* avatar */}
      <div style={{ textAlign: "center", marginBottom: 18 }}>
        <div style={{ width: 90, height: 90, borderRadius: "50%", background: "rgba(226,194,125,.08)", border: "2px solid rgba(226,194,125,.22)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", cursor: "pointer", position: "relative", overflow: "hidden", boxShadow: "0 0 0 4px rgba(226,194,125,.06)" }}
          onClick={() => fileRef.current?.click()}>
          {myAv ? <img src={myAv} alt="av" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "50%" }} /> : <span style={{ fontSize: 42 }}>{me?.em}</span>}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,.52)", textAlign: "center", padding: "4px 0", fontSize: 12 }}>📷</div>
          {isVip && <span style={{ position: "absolute", top: -3, right: -3, fontSize: 20 }}>👑</span>}
          {isGhost && <span style={{ position: "absolute", bottom: -2, left: -2, fontSize: 16 }}>👻</span>}
        </div>
        <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
        <h2 style={{ color: "#f9fafb", fontSize: 21, fontWeight: 800, margin: "0 0 3px" }}>{me?.name}</h2>
        <p style={{ color: "#6b7280", fontSize: 12, margin: 0 }}>{me?.age} yaş · {me?.gender === "m" ? "Oğlan" : "Qız"}</p>
        {isVip && <span style={s.vipTag}>👑 VIP</span>}
        {isGhost && <p style={{ color: "#9ca3af", fontSize: 11, marginTop: 4 }}>👻 Gizli rejimdəsiniz</p>}
        <p style={{ color: "#e2c27d", fontSize: 13, margin: "7px 0 0", fontWeight: 700 }}>◈ {coins} AZT Coin</p>
      </div>

      {/* section tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {[["info","Məlumat"], ["dost",`Dostlar (${friends.length})`], ["izlənilən",`İzlənilən (${following.length})`]].map(([k, l]) => (
          <button key={k} onClick={() => setSec(k)}
            style={{ flex: 1, background: sec === k ? "rgba(226,194,125,.07)" : "rgba(255,255,255,.03)", border: `1px solid ${sec === k ? "rgba(226,194,125,.28)" : "rgba(255,255,255,.07)"}`, borderRadius: 12, padding: "9px 6px", cursor: "pointer", fontFamily: "inherit" }}>
            <p style={{ color: sec === k ? "#e2c27d" : "#6b7280", fontWeight: 700, margin: 0, fontSize: 11 }}>{l}</p>
          </button>
        ))}
      </div>

      {sec === "info" && (
        <>
          <p style={s.lbl}>Bio</p>
          {editBio ? (
            <>
              <textarea style={{ ...s.inp, minHeight: 70, resize: "none", marginBottom: 8 }} value={myBio}
                onChange={e => setMyBio(e.target.value)} placeholder="Özün haqqında yaz..." maxLength={160} />
              <button onClick={() => setEditBio(false)} style={s.btn}>Yadda saxla ✓</button>
            </>
          ) : (
            <div onClick={() => setEditBio(true)} style={{ background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 13, padding: "12px 13px", cursor: "pointer", minHeight: 50, marginBottom: 16 }}>
              <p style={{ color: myBio ? "#d1d5db" : "#4b5563", margin: 0, fontSize: 14 }}>{myBio || "Bio əlavə et... ✏️"}</p>
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginTop: 14 }}>
            {[["💬","Mesaj","∞"],["🎮","Oyun","7"],["👥","Dost",friends.length],["◈","Coin",coins]].map(([ic, lb, vl]) => (
              <div key={lb} style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 13, padding: "13px 8px", textAlign: "center" }}>
                <span style={{ fontSize: 19 }}>{ic}</span>
                <p style={{ color: "#e2c27d", fontWeight: 800, margin: "5px 0 2px", fontSize: 14 }}>{vl}</p>
                <p style={{ color: "#6b7280", fontSize: 9, margin: 0 }}>{lb}</p>
              </div>
            ))}
          </div>
        </>
      )}
      {sec === "dost" && (
        <div>
          {fUs.length === 0 && <p style={s.muted}>Hələ dost yoxdur</p>}
          {fUs.map(u => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 13, padding: "11px 13px", marginBottom: 8, cursor: "pointer", gap: 10 }}
              onClick={() => onProfile(u)}>
              <span style={{ fontSize: 24 }}>{u.em}</span>
              <div style={{ flex: 1 }}>
                <p style={{ color: "#f9fafb", margin: 0, fontWeight: 600, fontSize: 13 }}>{u.name}</p>
                <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{u.online ? "🟢 Online" : "⚫ Offline"}</p>
              </div>
              {u.vip && <span style={s.vipMini}>VIP</span>}
            </div>
          ))}
        </div>
      )}
      {sec === "izlənilən" && (
        <div>
          {flUs.length === 0 && <p style={s.muted}>Hələ heç kimi izləmirsən</p>}
          {flUs.map(u => (
            <div key={u.id} style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 13, padding: "11px 13px", marginBottom: 8, cursor: "pointer", gap: 10 }}
              onClick={() => onProfile(u)}>
              <span style={{ fontSize: 24 }}>{u.em}</span>
              <div style={{ flex: 1 }}>
                <p style={{ color: "#f9fafb", margin: 0, fontWeight: 600, fontSize: 13 }}>{u.name}</p>
                <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{u.age} yaş</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── DEPOSIT SCREEN ───────────────────────────────────────────────
function DepositScreen({ coins, onClose, onBuy }) {
  const [method, setMethod] = useState(null);
  const [amount, setAmount] = useState(null);
  const [step, setStep] = useState(1);

  const VISA = "4169 7388 0012 3456";
  const AZT  = "AZ29NABZ01350100000000001944";
  const CRYPTO = "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE";

  const AMTS = [
    { azn: "1.00",  coin: 100  },
    { azn: "5.00",  coin: 600  },
    { azn: "10.00", coin: 1300 },
    { azn: "20.00", coin: 2800, badge: "Sərfəli" },
  ];

  return (
    <div style={s.app}>
      <div style={{ overflowY: "auto", flex: 1, padding: "18px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 9, padding: "7px 13px", color: "#9ca3af", cursor: "pointer", fontSize: 13, fontFamily: "inherit" }}>←</button>
          <p style={{ color: "#f9fafb", fontSize: 17, fontWeight: 700, margin: 0 }}>◈ Depozit et</p>
        </div>

        <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.15)", borderRadius: 14, padding: "12px 15px", display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
          <span>◈</span>
          <span style={{ color: "#fbbf24", fontWeight: 800, fontSize: 18 }}>{coins} AZT</span>
          <span style={{ color: "#6b7280", fontSize: 12 }}>cari balans</span>
        </div>

        {step === 1 && (
          <>
            <p style={s.sLbl}>Məbləğ seç</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
              {AMTS.map(a => (
                <button key={a.coin} onClick={() => setAmount(a)}
                  style={{ background: amount?.coin === a.coin ? "rgba(226,194,125,.1)" : "rgba(255,255,255,.03)", border: `1px solid ${amount?.coin === a.coin ? "rgba(226,194,125,.3)" : "rgba(255,255,255,.08)"}`, borderRadius: 14, padding: "14px 10px", cursor: "pointer", textAlign: "center", fontFamily: "inherit", display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                  {a.badge && <span style={{ position: "absolute", top: -7, right: 6, background: "#ef4444", color: "#fff", fontSize: 9, borderRadius: 7, padding: "2px 6px", fontWeight: 700 }}>{a.badge}</span>}
                  <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 17, margin: "0 0 2px" }}>{a.azn} AZN</p>
                  <p style={{ color: "#9ca3af", fontSize: 11, margin: 0 }}>◈ {a.coin} Coin</p>
                </button>
              ))}
            </div>

            <p style={s.sLbl}>Ödəniş üsulu</p>
            {[
              { k: "visa",   icon: "💳", title: "Visa / MasterCard",  sub: "Bank kartı ilə ödəniş" },
              { k: "azt",    icon: "🏦", title: "AZT Bank (IBAN)",    sub: "Bank köçürməsi" },
              { k: "crypto", icon: "₿",  title: "Kripto (AZT Coin)",  sub: "TRC-20 USDT · Tron şəbəkəsi" },
            ].map(m => (
              <button key={m.k} onClick={() => { if (!amount) return; setMethod(m.k); setStep(2); }}
                style={{ background: method === m.k ? "rgba(226,194,125,.07)" : "rgba(255,255,255,.03)", border: `1px solid ${method === m.k ? "rgba(226,194,125,.22)" : "rgba(255,255,255,.08)"}`, borderRadius: 14, padding: "13px 15px", cursor: "pointer", display: "flex", alignItems: "center", width: "100%", fontFamily: "inherit", marginBottom: 8 }}>
                <span style={{ fontSize: 22 }}>{m.icon}</span>
                <div style={{ flex: 1, textAlign: "left", marginLeft: 12 }}>
                  <p style={{ color: "#f9fafb", fontWeight: 600, margin: 0, fontSize: 13 }}>{m.title}</p>
                  <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>{m.sub}</p>
                </div>
                <span style={{ color: "#6b7280" }}>→</span>
              </button>
            ))}
            {!amount && <p style={{ color: "#ef4444", textAlign: "center", fontSize: 12, marginTop: 6 }}>Zəhmət olmasa məbləğ seçin</p>}
          </>
        )}

        {step === 2 && method === "visa" && (
          <div>
            <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.18)", borderRadius: 14, padding: "15px 16px", marginBottom: 12 }}>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 5px" }}>Bu karta ödəniş edin:</p>
              <p style={{ color: "#fbbf24", fontWeight: 800, fontSize: 17, letterSpacing: 2, margin: "0 0 4px" }}>{VISA}</p>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: 0 }}>Məbləğ: <b style={{ color: "#f9fafb" }}>{amount?.azn} AZN</b></p>
            </div>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 15px", marginBottom: 14 }}>
              <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
                1. Yuxarıdakı karta <b>{amount?.azn} AZN</b> köçürün<br />
                2. Ödəniş çekini şəkil kimi bizə göndərin<br />
                3. 5–10 dəq. ərzində balansınız artırılacaq ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={s.btn}>✅ Çek göndərildi (simulasiya)</button>
            <button onClick={() => setStep(1)} style={{ ...s.ghostBtn, marginTop: 8 }}>← Geri</button>
          </div>
        )}

        {step === 2 && method === "azt" && (
          <div>
            <div style={{ background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.18)", borderRadius: 14, padding: "15px 16px", marginBottom: 12 }}>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 5px" }}>AZT Bank IBAN:</p>
              <p style={{ color: "#fbbf24", fontWeight: 700, fontSize: 13, letterSpacing: .3, margin: "0 0 4px", wordBreak: "break-all" }}>{AZT}</p>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: 0 }}>Məbləğ: <b style={{ color: "#f9fafb" }}>{amount?.azn} AZN</b></p>
            </div>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 15px", marginBottom: 14 }}>
              <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
                1. IBAN-a <b>{amount?.azn} AZN</b> köçürün<br />
                2. Köçürmə çekini şəkil kimi bizə göndərin<br />
                3. Balansınız qısa müddətdə artırılacaq ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={s.btn}>✅ Köçürüldü (simulasiya)</button>
            <button onClick={() => setStep(1)} style={{ ...s.ghostBtn, marginTop: 8 }}>← Geri</button>
          </div>
        )}

        {step === 2 && method === "crypto" && (
          <div>
            <div style={{ background: "rgba(16,185,129,.06)", border: "1px solid rgba(16,185,129,.18)", borderRadius: 14, padding: "15px 16px", marginBottom: 12 }}>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 4px" }}>🔐 Kripto Cüzdan (TRC-20)</p>
              <p style={{ color: "#10b981", fontWeight: 700, fontSize: 12, letterSpacing: .3, margin: "0 0 5px", wordBreak: "break-all" }}>{CRYPTO}</p>
              <p style={{ color: "#9ca3af", fontSize: 11, margin: 0 }}>Şəbəkə: <b style={{ color: "#f9fafb" }}>TRC-20 (Tron)</b> · Məbləğ: <b style={{ color: "#f9fafb" }}>${amount?.azn} USDT</b></p>
            </div>
            <div style={{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 13, padding: "12px 15px", marginBottom: 14 }}>
              <p style={{ color: "#fbbf24", fontSize: 12, fontWeight: 700, margin: "0 0 6px" }}>⚠️ Vacib:</p>
              <p style={{ color: "#d1d5db", fontSize: 13, lineHeight: 1.7, margin: 0 }}>
                1. Yalnız <b>TRC-20 (Tron)</b> şəbəkəsindən istifadə edin<br />
                2. ERC-20 ilə göndərməyin — coinlər itirilər<br />
                3. Txid (tranzaksiya ID) bizə mesajla göndərin<br />
                4. 1–3 blok təsdiqindən sonra aktivləşir ✅
              </p>
            </div>
            <button onClick={() => onBuy(amount.coin)} style={s.btn}>✅ Ödədim (simulasiya)</button>
            <button onClick={() => setStep(1)} style={{ ...s.ghostBtn, marginTop: 8 }}>← Geri</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── STYLES ───────────────────────────────────────────────────────
const s = {
  app:      { background: "#080812", minHeight: "100vh", maxWidth: 430, margin: "0 auto", display: "flex", flexDirection: "column", fontFamily: "'Georgia',serif", overflowX: "hidden" },
  scroller: { flex: 1, overflowY: "auto", paddingBottom: 74 },
  page:     { padding: "16px 15px 0" },
  pageTitle:{ color: "#f9fafb", fontSize: 21, fontWeight: 800, margin: "0 0 16px", letterSpacing: -.5 },
  toast:    { position: "fixed", top: 14, left: "50%", transform: "translateX(-50%)", borderRadius: 22, padding: "10px 20px", color: "#fff", fontWeight: 700, fontSize: 13, zIndex: 9999, boxShadow: "0 6px 28px rgba(0,0,0,.6)", maxWidth: "90%", textAlign: "center", whiteSpace: "nowrap" },
  nav:      { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(8,8,18,.97)", backdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,.06)", display: "flex", zIndex: 100 },
  navBtn:   { flex: 1, background: "none", border: "none", cursor: "pointer", padding: "10px 2px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, position: "relative", fontFamily: "inherit" },
  dot:      { position: "absolute", top: 8, right: "18%", width: 6, height: 6, background: "#ef4444", borderRadius: "50%" },
  // register
  regBg:    { minHeight: "100vh", background: "radial-gradient(ellipse at 20% 10%,rgba(226,194,125,.12) 0%,transparent 50%),radial-gradient(ellipse at 80% 90%,rgba(240,160,96,.08) 0%,transparent 50%),#080812", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, fontFamily: "'Georgia',serif" },
  regCard:  { width: "100%", maxWidth: 390, background: "rgba(12,12,28,.97)", borderRadius: 26, padding: 28, border: "1px solid rgba(226,194,125,.14)", boxShadow: "0 0 80px rgba(226,194,125,.07),0 40px 80px rgba(0,0,0,.7)" },
  logoCirc: { width: 64, height: 64, borderRadius: "50%", background: "linear-gradient(135deg,#e2c27d,#f0a060)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 900, color: "#080812", margin: "0 auto 10px", boxShadow: "0 0 32px rgba(226,194,125,.3)" },
  logoName: { fontSize: 44, fontWeight: 900, background: "linear-gradient(135deg,#e2c27d,#f9fafb)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", margin: 0, letterSpacing: -2, lineHeight: 1 },
  logoSub:  { color: "#6b7280", fontSize: 13, margin: "5px 0 0" },
  featItem: { display: "flex", alignItems: "center", gap: 10, padding: "9px 11px", background: "rgba(226,194,125,.04)", border: "1px solid rgba(226,194,125,.09)", borderRadius: 11 },
  giftBanner:{ background: "rgba(251,191,36,.07)", border: "1px solid rgba(251,191,36,.17)", borderRadius: 13, padding: "11px 15px", display: "flex", alignItems: "center", gap: 12 },
  btn:      { background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 13, padding: "13px 18px", color: "#080812", fontSize: 14, fontWeight: 800, cursor: "pointer", width: "100%", fontFamily: "inherit" },
  ghostBtn: { background: "none", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "10px", color: "#6b7280", cursor: "pointer", fontSize: 13, width: "100%", fontFamily: "inherit" },
  lbl:      { color: "#6b7280", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, margin: "0 0 6px", textTransform: "uppercase" },
  inp:      { width: "100%", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "11px 13px", color: "#f9fafb", fontSize: 14, outline: "none", boxSizing: "border-box", fontFamily: "inherit" },
  gBtn:     { flex: 1, background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 13, padding: "14px 10px", color: "#9ca3af", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 7, fontFamily: "inherit" },
  gBtnOn:   { background: "rgba(226,194,125,.1)", border: "1px solid rgba(226,194,125,.28)", color: "#e2c27d" },
  // shared
  sLbl:     { color: "#4b5563", fontSize: 10, fontWeight: 700, letterSpacing: 1.4, margin: "0 0 9px", textTransform: "uppercase" },
  muted:    { color: "#374151", fontSize: 13, textAlign: "center", padding: "14px 0" },
  panel:    { background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.12)", borderRadius: 16, padding: 12, marginBottom: 12 },
  panelTitle:{ color: "#e2c27d", fontWeight: 700, margin: "0 0 10px", fontSize: 13 },
  filterBtn:{ background: "rgba(255,255,255,.03)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 18, padding: "7px 12px", color: "#6b7280", cursor: "pointer", fontSize: 12, fontFamily: "inherit" },
  filterOn: { background: "rgba(226,194,125,.1)", border: "1px solid rgba(226,194,125,.28)", color: "#e2c27d" },
  randomBtn:{ width: "100%", background: "linear-gradient(135deg,rgba(226,194,125,.12),rgba(240,160,96,.07))", border: "1px solid rgba(226,194,125,.2)", borderRadius: 18, padding: "16px 18px", color: "#e2c27d", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, marginBottom: 16, fontFamily: "inherit" },
  matchCard:{ background: "rgba(12,12,28,.98)", border: "1px solid rgba(226,194,125,.18)", borderRadius: 22, padding: "22px 16px", textAlign: "center", marginBottom: 16 },
  matchViewBtn:{ background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 11, padding: "10px 18px", color: "#080812", fontWeight: 700, cursor: "pointer", fontSize: 13, fontFamily: "inherit" },
  matchSkipBtn:{ background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 11, padding: "10px 13px", color: "#9ca3af", cursor: "pointer", fontSize: 12, fontFamily: "inherit" },
  uCard:    { background: "rgba(255,255,255,.02)", border: "1px solid rgba(255,255,255,.06)", borderRadius: 14, padding: "12px 13px", display: "flex", alignItems: "center", gap: 11, cursor: "pointer" },
  uAv:      { width: 44, height: 44, borderRadius: "50%", background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 23 },
  oDot:     { position: "absolute", bottom: 0, right: -2, width: 9, height: 9, background: "#10b981", borderRadius: "50%", border: "2px solid #080812" },
  reqBtn:   { background: "rgba(226,194,125,.07)", border: "1px solid rgba(226,194,125,.17)", borderRadius: 18, padding: "5px 10px", color: "#e2c27d", cursor: "pointer", fontSize: 11, whiteSpace: "nowrap", fontFamily: "inherit", flexShrink: 0 },
  vipMini:  { background: "linear-gradient(90deg,#e2c27d,#f0a060)", borderRadius: 5, padding: "1px 5px", fontSize: 9, color: "#080812", fontWeight: 700 },
  vipTag:   { background: "linear-gradient(90deg,#e2c27d,#f0a060)", color: "#080812", borderRadius: 18, padding: "3px 11px", fontSize: 11, fontWeight: 700, display: "inline-block", margin: "5px 0 0" },
  addStBtn: { background: "rgba(226,194,125,.1)", border: "1px solid rgba(226,194,125,.22)", borderRadius: 11, padding: "8px 13px", color: "#e2c27d", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "inherit" },
  notifBtn: { background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.08)", borderRadius: 11, padding: "8px 13px", color: "#9ca3af", cursor: "pointer", fontSize: 15, position: "relative", fontFamily: "inherit" },
  badge:    { position: "absolute", top: -4, right: -4, background: "#ef4444", color: "#fff", borderRadius: 10, fontSize: 9, padding: "2px 5px", fontWeight: 700 },
  statBox:  { flex: 1, background: "rgba(255,255,255,.03)", borderRadius: 13, padding: "12px 7px", textAlign: "center" },
  msgBtn:   { background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 11, padding: "9px 15px", color: "#080812", fontWeight: 700, cursor: "pointer", fontSize: 12, fontFamily: "inherit" },
  reqBtnLg: { background: "rgba(226,194,125,.09)", border: "1px solid rgba(226,194,125,.2)", borderRadius: 11, padding: "9px 13px", color: "#e2c27d", cursor: "pointer", fontSize: 11, fontFamily: "inherit" },
  chatInp:  { flex: 1, background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius: 15, padding: "11px 13px", color: "#f9fafb", fontSize: 14, outline: "none", fontFamily: "inherit" },
  sendBtn:  { background: "linear-gradient(135deg,#e2c27d,#f0a060)", border: "none", borderRadius: 15, padding: "0 16px", color: "#080812", fontSize: 17, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 },
};
