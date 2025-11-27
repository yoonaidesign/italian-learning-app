"use client";
import { useState, useEffect } from "react";
import "./index.css";
import {
  BookOpen,
  BarChart2,
  Brain,
  Settings,
  Volume2,
  Search,
  PenTool,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  Trophy,
  Timer,
  User,
  Bell,
  Moon,
  LogOut,
  Globe,
} from "lucide-react";

// --- 模擬數據 ---
const ARTICLE_TEXT = `
La cucina italiana è conosciuta in tutto il mondo. 
Il piatto più famoso è sicuramente la pizza. 
La pizza nasce a Napoli nel XVIII secolo. 
Oggi, esistono molte varianti, ma la Margherita resta la regina.
Gli ingredienti sono semplici: pomodoro, mozzarella e basilico.
Questi colori rappresentano la bandiera italiana.
`;

const VOCAB_DB = {
  cucina: { lemma: "cucina", pos: "n.f.", def: "廚房；烹飪 (Kitchen/Cuisine)" },
  conosciuta: {
    lemma: "conoscere",
    pos: "v.pp.",
    def: "被認識 (Known)",
    conjugation: "Past Participle",
  },
  mondo: { lemma: "mondo", pos: "n.m.", def: "世界 (World)" },
  nasce: {
    lemma: "nascere",
    pos: "v.pres.",
    def: "出生；起源",
    conjugation: "3rd Sing. Present",
  },
  bandiera: { lemma: "bandiera", pos: "n.f.", def: "旗幟 (Flag)" },
  italiana: { lemma: "italiano", pos: "adj.", def: "義大利的 (Italian)" },
  tutto: { lemma: "tutto", pos: "adj.", def: "所有的；全部 (All/Whole)" },
  piatto: { lemma: "piatto", pos: "n.m.", def: "盤子；菜餚 (Dish/Plate)" },
  più: { lemma: "più", pos: "adv.", def: "更... (More)" },
  famoso: { lemma: "famoso", pos: "adj.", def: "著名的 (Famous)" },
  sicuramente: {
    lemma: "sicuramente",
    pos: "adv.",
    def: "肯定地；無疑地 (Surely)",
  },
  pizza: { lemma: "pizza", pos: "n.f.", def: "披薩 (Pizza)" },
  napoli: { lemma: "Napoli", pos: "n.prop.", def: "拿坡里 (Naples)" },
  xviii: { lemma: "diciottesimo", pos: "num.", def: "第十八 (18th)" },
  secolo: { lemma: "secolo", pos: "n.m.", def: "世紀 (Century)" },
  oggi: { lemma: "oggi", pos: "adv.", def: "今天 (Today)" },
  esistono: {
    lemma: "esistere",
    pos: "v.intr.",
    def: "存在 (Exist)",
    conjugation: "3rd Pl. Present",
  },
  molte: { lemma: "molto", pos: "adj.", def: "許多的 (Many)" },
  varianti: { lemma: "variante", pos: "n.f.", def: "變體；口味 (Variants)" },
  ma: { lemma: "ma", pos: "conj.", def: "但是 (But)" },
  margherita: {
    lemma: "Margherita",
    pos: "n.prop.",
    def: "瑪格麗特 (披薩口味)",
  },
  resta: {
    lemma: "restare",
    pos: "v.intr.",
    def: "保持；留下 (Remains)",
    conjugation: "3rd Sing. Present",
  },
  regina: { lemma: "regina", pos: "n.f.", def: "女王 (Queen)" },
  ingredienti: {
    lemma: "ingrediente",
    pos: "n.m.",
    def: "成分；原料 (Ingredients)",
  },
  sono: {
    lemma: "essere",
    pos: "v.aux.",
    def: "是 (Are)",
    conjugation: "3rd Pl. Present",
  },
  semplici: { lemma: "semplice", pos: "adj.", def: "簡單的 (Simple)" },
  pomodoro: { lemma: "pomodoro", pos: "n.m.", def: "番茄 (Tomato)" },
  mozzarella: {
    lemma: "mozzarella",
    pos: "n.f.",
    def: "莫札瑞拉起司 (Mozzarella)",
  },
  basilico: { lemma: "basilico", pos: "n.m.", def: "羅勒 (Basil)" },
  questi: { lemma: "questo", pos: "adj.", def: "這些 (These)" },
  colori: { lemma: "colore", pos: "n.m.", def: "顏色 (Colors)" },
  rappresentano: {
    lemma: "rappresentare",
    pos: "v.tr.",
    def: "代表；象徵 (Represent)",
    conjugation: "3rd Pl. Present",
  },
};

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [prefs, setPrefs] = useState({
    sound: true,
    notifications: true,
    darkMode: false,
    publicProfile: false,
    targetLevel: "B1",
  });

  useEffect(() => {
    if (prefs.darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [prefs.darkMode]);

  const updatePref = (key, value) => {
    setPrefs((prev) => ({ ...prev, [key]: value }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardView />;
      case "library":
        return <LibraryView onRead={() => setActiveTab("reader")} />;
      case "reader":
        return <SmartReaderView />;
      case "arena":
        return <VocabArenaView />;
      case "settings":
        return <SettingsView prefs={prefs} updatePref={updatePref} />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="app-container">
      <div className="bg-decoration-green"></div>
      <div className="bg-decoration-red"></div>
      <aside className="sidebar">
        <div className="logo-box">It</div>
        <nav>
          <NavIcon
            icon={BarChart2}
            label="進度"
            active={activeTab === "dashboard"}
            onClick={() => setActiveTab("dashboard")}
          />
          <NavIcon
            icon={BookOpen}
            label="圖書館"
            active={activeTab === "library" || activeTab === "reader"}
            onClick={() => setActiveTab("library")}
          />
          <NavIcon
            icon={Brain}
            label="競技場"
            active={activeTab === "arena"}
            onClick={() => setActiveTab("arena")}
          />
          <NavIcon
            icon={Settings}
            label="設定"
            active={activeTab === "settings"}
            onClick={() => setActiveTab("settings")}
          />
        </nav>
      </aside>
      <main className="main-content">{renderContent()}</main>
    </div>
  );
}

// --- 子頁面組件 ---

// 1. 儀表板
function DashboardView() {
  return (
    <div className="view-container animate-slide-in">
      <header style={{ marginBottom: "2rem" }}>
        {/* 使用 var(--text-dark) 取代寫死的顏色 */}
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "800",
            margin: 0,
            color: "var(--text-dark)",
          }}
        >
          Benvenuto, Codie! 👋
        </h1>
        <p style={{ color: "var(--text-grey)", marginTop: "0.5rem" }}>
          今天是持續學習的第{" "}
          <span style={{ color: "#10b981", fontWeight: "bold" }}>12</span> 天
        </p>
      </header>
      <div className="stats-grid">
        <StatCard
          title="當前等級"
          value="A2.4"
          subtitle="距離 B1 還需 5 篇"
          icon={Award}
          color="#10b981"
          bg="#d1fae5"
        />
        <StatCard
          title="詞彙量"
          value="1,240"
          subtitle="本週 +45 個單字"
          icon={BookOpen}
          color="#3b82f6"
          bg="#dbeafe"
        />
        <StatCard
          title="準確率"
          value="88%"
          subtitle="根據最近測驗"
          icon={TrendingUp}
          color="#f43f5e"
          bg="#ffe4e6"
        />
      </div>
      <div className="stats-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="card">
          {/* 使用 var(--text-dark) */}
          <h3 style={{ color: "var(--text-dark)" }}>技能雷達 (Skills)</h3>
          <div
            style={{
              height: "200px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-grey)",
              fontStyle: "italic",
            }}
          >
            [ 雷達圖表區域 ]
          </div>
        </div>
        <div className="card">
          <h3 style={{ color: "var(--text-dark)" }}>每日推薦 (Daily Pick)</h3>
          <div
            style={{
              marginTop: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            <div
              className="card"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                padding: "1rem",
                background: "var(--bg-color)",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: "bold",
                    color: "#10b981",
                    background: "#d1fae5",
                    padding: "2px 8px",
                    borderRadius: "4px",
                  }}
                >
                  A2
                </span>
                <div
                  style={{
                    fontWeight: "bold",
                    marginTop: "4px",
                    color: "var(--text-dark)",
                  }}
                >
                  羅馬的咖啡文化
                </div>
              </div>
              <ArrowRight size={18} color="var(--text-grey)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. 閱讀器
function SmartReaderView() {
  const [selectedWord, setSelectedWord] = useState(null);
  const [translation, setTranslation] = useState(null); // 存翻譯結果
  const [isTranslating, setIsTranslating] = useState(false); // 存載入狀態

  const words = ARTICLE_TEXT.trim().split(/(\s+)/);

  // 處理單字點擊
  const handleWordClick = (word) => {
    const cleanWord = word.replace(/[.,:;]/g, "").toLowerCase();
    if (VOCAB_DB[cleanWord]) {
      setSelectedWord({ ...VOCAB_DB[cleanWord], original: word });
    } else {
      setSelectedWord({
        lemma: cleanWord,
        pos: "unknown",
        def: "點擊翻譯...",
        original: word,
      });
    }
  };

  // --- 模擬：呼叫網路翻譯 API ---
  const handleTranslateArticle = () => {
    setIsTranslating(true);

    // 這裡模擬網路延遲 (1.5秒)，真實情況會用 fetch('https://api.google.com/...')
    setTimeout(() => {
      // 模擬 API 回傳的結果
      const fakeApiResponse = `
        (以下是來自 Google/AI API 的即時翻譯結果)
        
        義大利料理聞名於世。最著名的菜餚無疑是披薩。
        披薩起源於 18 世紀的拿坡里。
        今天，披薩有許多種口味，但瑪格麗特披薩仍然是其中的女王。
        其成分很簡單：番茄、莫札瑞拉起司和羅勒。
        這些顏色代表了義大利國旗。
      `;
      setTranslation(fakeApiResponse);
      setIsTranslating(false);
    }, 1500);
  };
  // ---------------------------

  return (
    <div className="reader-layout">
      <div className="reader-text-area">
        <div
          style={{
            marginBottom: "2rem",
            borderBottom: "1px solid #e2e8f0",
            paddingBottom: "1rem",
          }}
        >
          <span
            style={{
              background: "#d1fae5",
              color: "#059669",
              padding: "4px 8px",
              borderRadius: "6px",
              fontSize: "0.8rem",
              fontWeight: "bold",
            }}
          >
            A1
          </span>
          <h1
            style={{
              margin: "1rem 0",
              fontSize: "2rem",
              color: "var(--text-dark)",
            }}
          >
            La vera storia della Pizza
          </h1>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              color: "var(--text-grey)",
              fontSize: "0.9rem",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Volume2 size={14} /> 朗讀
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <PenTool size={14} /> 寫作
            </span>
          </div>
        </div>

        {/* 原文區 */}
        <p style={{ color: "var(--text-dark)", marginBottom: "3rem" }}>
          {words.map((word, index) => (
            <span
              key={index}
              onClick={() => handleWordClick(word)}
              className={`word-span ${
                selectedWord?.original === word ? "selected" : ""
              }`}
            >
              {word}
            </span>
          ))}
        </p>

        {/* --- 翻譯功能區 --- */}
        <div
          style={{
            borderTop: "2px dashed var(--text-grey)",
            opacity: 0.8,
            paddingTop: "2rem",
            marginTop: "2rem",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1rem",
            }}
          >
            <h3
              style={{
                fontSize: "1rem",
                color: "var(--text-grey)",
                margin: 0,
                fontWeight: "bold",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              中文翻譯 Translation
            </h3>

            {/* 如果還沒翻譯，顯示按鈕；如果正在翻譯，顯示轉圈圈 */}
            {!translation && (
              <button
                onClick={handleTranslateArticle}
                disabled={isTranslating}
                style={{
                  background: isTranslating ? "#cbd5e1" : "var(--text-dark)",
                  color: isTranslating ? "#64748b" : "var(--bg-color)",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  fontSize: "0.8rem",
                  cursor: isTranslating ? "wait" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  transition: "all 0.2s",
                }}
              >
                {isTranslating ? (
                  <>翻譯中...</>
                ) : (
                  <>
                    <Globe size={14} /> 顯示翻譯
                  </>
                )}
              </button>
            )}
          </div>

          {/* 顯示翻譯結果 */}
          {translation && (
            <div className="animate-slide-in">
              <p
                style={{
                  color: "var(--text-grey)",
                  fontSize: "1rem",
                  lineHeight: "1.8",
                  whiteSpace: "pre-line",
                }}
              >
                {translation}
              </p>
            </div>
          )}
        </div>
        {/* ----------------------- */}
      </div>

      <div className="reader-sidebar">
        {selectedWord ? (
          <div
            className="card animate-slide-in"
            style={{ borderLeft: "4px solid #10b981" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "start",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: 0,
                    fontSize: "1.5rem",
                    color: "var(--text-dark)",
                  }}
                >
                  {selectedWord.lemma}
                </h2>
                <span
                  style={{ fontStyle: "italic", color: "var(--text-grey)" }}
                >
                  {selectedWord.pos}
                </span>
              </div>
              <button className="btn-action">
                <Volume2 />
              </button>
            </div>
            <div
              style={{
                background: "var(--bg-color)",
                padding: "1rem",
                borderRadius: "8px",
                margin: "1rem 0",
                fontWeight: "500",
                color: "var(--text-dark)",
              }}
            >
              {selectedWord.def}
            </div>
            {selectedWord.conjugation && (
              <div
                style={{
                  fontSize: "0.9rem",
                  color: "#f43f5e",
                  background: "#fff1f2",
                  padding: "8px",
                  borderRadius: "6px",
                }}
              >
                文法: {selectedWord.conjugation}
              </div>
            )}
            <button className="btn-primary" style={{ marginTop: "1.5rem" }}>
              + 加入複習
            </button>
          </div>
        ) : (
          <div
            className="card"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "200px",
              color: "var(--text-grey)",
              borderStyle: "dashed",
            }}
          >
            <Search size={32} style={{ opacity: 0.3, marginBottom: "1rem" }} />
            <p>
              點擊文章單字
              <br />
              查看解釋
            </p>
          </div>
        )}
        <div
          className="card"
          style={{
            background: "linear-gradient(135deg, #10b981, #0d9488)",
            color: "white",
            marginTop: "auto",
          }}
        >
          <h3
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              margin: "0 0 0.5rem 0",
            }}
          >
            <Brain size={18} /> AI Coach
          </h3>
          <p style={{ fontSize: "0.9rem", opacity: 0.9, marginBottom: "1rem" }}>
            讀完後試著寫總結，我幫你改。
          </p>
          <button
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)",
              color: "white",
              padding: "8px 16px",
              borderRadius: "8px",
              cursor: "pointer",
              width: "100%",
              fontSize: "0.9rem",
            }}
          >
            開始寫作
          </button>
        </div>
      </div>
    </div>
  );
}

// 3. 單字競技場 (已修復深色模式文字顏色)
function VocabArenaView() {
  const [gameState, setGameState] = useState("welcome");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const stats = { bestScore: 95, totalPlayed: 12, streak: 3 };
  const QUIZ_DATA = [
    {
      id: 1,
      word: "Biblioteca",
      context: "...vado in biblioteca a studiare...",
      options: ["麵包店", "圖書館", "辦公室", "健身房"],
      correct: "圖書館",
    },
    {
      id: 2,
      word: "Colazione",
      context: "La colazione è il pasto più importante...",
      options: ["午餐", "晚餐", "早餐", "宵夜"],
      correct: "早餐",
    },
    {
      id: 3,
      word: "Amico",
      context: "Il mio migliore amico si chiama Luca...",
      options: ["朋友", "敵人", "老師", "鄰居"],
      correct: "朋友",
    },
    {
      id: 4,
      word: "Viaggiare",
      context: "Amo viaggiare in treno per l'Italia...",
      options: ["睡覺", "工作", "讀書", "旅行"],
      correct: "旅行",
    },
    {
      id: 5,
      word: "Gatto",
      context: "Il gatto dorme sul divano...",
      options: ["狗", "貓", "老鼠", "兔子"],
      correct: "貓",
    },
  ];
  const currentQuestion = QUIZ_DATA[currentIndex];
  const totalQuestions = QUIZ_DATA.length;

  const startGame = () => {
    setGameState("playing");
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
  };
  const handleOptionClick = (option) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    if (option === currentQuestion.correct) setScore(score + 1);
  };
  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setGameState("result");
    }
  };

  if (gameState === "welcome") {
    return (
      <div className="arena-container animate-slide-in">
        <div
          style={{
            width: "100%",
            maxWidth: "900px",
            display: "grid",
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: "2rem",
          }}
        >
          <div
            className="card"
            style={{
              padding: "3rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              background: "var(--white)",
              border: "1px solid var(--primary-green-light)",
            }}
          >
            <div
              style={{
                background: "var(--primary-green-light)",
                padding: "12px",
                borderRadius: "16px",
                marginBottom: "1.5rem",
              }}
            >
              <Brain size={48} color="#10b981" />
            </div>
            {/* 修正：使用變數 */}
            <h1
              style={{
                fontSize: "2.5rem",
                margin: "0 0 1rem 0",
                color: "var(--text-dark)",
              }}
            >
              Vocabulary Arena
            </h1>
            <p
              style={{
                fontSize: "1.1rem",
                color: "var(--text-grey)",
                lineHeight: "1.6",
                marginBottom: "2rem",
              }}
            >
              準備好迎接今天的挑戰了嗎？
              <br />
              系統將從你閱讀過的文章中抽選單字。
            </p>
            <button
              onClick={startGame}
              className="btn-primary"
              style={{
                padding: "1.2rem 2.5rem",
                fontSize: "1.2rem",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                width: "auto",
              }}
            >
              <Zap size={24} fill="currentColor" /> 開始挑戰
            </button>
          </div>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div
              className="card"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  background: "#ffe4e6",
                  padding: "1rem",
                  borderRadius: "12px",
                }}
              >
                <Trophy size={32} color="#f43f5e" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-grey)",
                    fontWeight: "bold",
                  }}
                >
                  BEST SCORE
                </div>
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: "800",
                    color: "var(--text-dark)",
                  }}
                >
                  {stats.bestScore}%
                </div>
              </div>
            </div>
            <div
              className="card"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  background: "#dbeafe",
                  padding: "1rem",
                  borderRadius: "12px",
                }}
              >
                <Timer size={32} color="#3b82f6" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-grey)",
                    fontWeight: "bold",
                  }}
                >
                  TOTAL PLAYED
                </div>
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: "800",
                    color: "var(--text-dark)",
                  }}
                >
                  {stats.totalPlayed}
                </div>
              </div>
            </div>
            <div
              className="card"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  background: "#fff7ed",
                  padding: "1rem",
                  borderRadius: "12px",
                }}
              >
                <Zap size={32} color="#f97316" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-grey)",
                    fontWeight: "bold",
                  }}
                >
                  STREAK
                </div>
                <div
                  style={{
                    fontSize: "2rem",
                    fontWeight: "800",
                    color: "var(--text-dark)",
                  }}
                >
                  {stats.streak} Days
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 結算畫面
  if (gameState === "result") {
    const percentage = Math.round((score / totalQuestions) * 100);
    return (
      <div className="arena-container animate-slide-in">
        <div
          className="card"
          style={{ textAlign: "center", padding: "3rem", maxWidth: "500px" }}
        >
          <div
            style={{
              width: "100px",
              height: "100px",
              background: percentage > 60 ? "#d1fae5" : "#ffe4e6",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.5rem auto",
            }}
          >
            <Award size={50} color={percentage > 60 ? "#10b981" : "#f43f5e"} />
          </div>
          <h2
            style={{
              fontSize: "2rem",
              marginBottom: "0.5rem",
              color: "var(--text-dark)",
            }}
          >
            挑戰完成!
          </h2>
          <p style={{ color: "var(--text-grey)" }}>本次測驗成績</p>
          <div
            style={{
              fontSize: "4.5rem",
              fontWeight: "800",
              margin: "1rem 0",
              color: "var(--text-dark)",
            }}
          >
            {score}{" "}
            <span
              style={{
                fontSize: "1.5rem",
                color: "var(--text-grey)",
                fontWeight: "normal",
              }}
            >
              / {totalQuestions}
            </span>
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <button
              onClick={() => setGameState("welcome")}
              className="btn-action"
              style={{ flex: 1, border: "1px solid #e2e8f0" }}
            >
              返回首頁
            </button>
            <button
              onClick={startGame}
              className="btn-primary"
              style={{ flex: 1 }}
            >
              再玩一次
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 測驗進行中 (修復這裡的隱形文字)
  return (
    <div className="arena-container animate-slide-in">
      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: "600px",
          padding: "3rem",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "2rem",
            color: "var(--text-grey)",
            fontSize: "0.9rem",
            fontWeight: "bold",
          }}
        >
          <span>
            QUESTION {currentIndex + 1} / {totalQuestions}
          </span>
          <span>SCORE: {score}</span>
        </div>
        <p
          style={{
            textTransform: "uppercase",
            letterSpacing: "2px",
            fontSize: "0.8rem",
            color: "var(--text-grey)",
            fontWeight: "bold",
          }}
        >
          Translate this word
        </p>

        {/* 修正：使用 var(--text-dark) 取代 #1e293b */}
        <h1
          style={{
            fontSize: "3.5rem",
            margin: "1rem 0",
            color: "var(--text-dark)",
          }}
        >
          {currentQuestion.word}
        </h1>

        {/* 修正：例句框使用 var(--bg-color) 作為背景，讓它在深色模式變深 */}
        <p
          style={{
            background: "var(--bg-color)",
            display: "inline-block",
            padding: "0.5rem 1rem",
            borderRadius: "20px",
            color: "var(--text-grey)",
            fontStyle: "italic",
          }}
        >
          "{currentQuestion.context}"
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
            marginTop: "2rem",
          }}
        >
          {currentQuestion.options.map((opt, i) => {
            let btnClass = "quiz-option";
            if (isAnswered) {
              if (opt === currentQuestion.correct) btnClass += " correct";
              else if (opt === selectedOption) btnClass += " error";
              else btnClass += " dim";
            }
            return (
              <button
                key={i}
                onClick={() => handleOptionClick(opt)}
                className={btnClass}
                disabled={isAnswered}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {isAnswered && (
          <div style={{ marginTop: "2rem", animation: "fadeIn 0.3s" }}>
            <button
              onClick={handleNext}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                margin: "0 auto",
                border: "none",
                background: "transparent",
                color: "#10b981",
                fontSize: "1.2rem",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              {currentIndex < totalQuestions - 1 ? "下一題" : "查看成績"}{" "}
              <ArrowRight size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// 4. 設定頁面
function SettingsView({ prefs, updatePref }) {
  return (
    <div className="view-container animate-slide-in">
      <header style={{ marginBottom: "2rem" }}>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: "800",
            margin: 0,
            color: "var(--text-dark)",
          }}
        >
          設定 Settings
        </h1>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "2rem",
        }}
      >
        <div className="card">
          <div className="setting-title" style={{ color: "var(--text-dark)" }}>
            <User size={20} color="#10b981" /> 個人檔案
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "1.5rem",
              marginBottom: "2rem",
            }}
          >
            <div
              style={{
                width: "80px",
                height: "80px",
                flexShrink: 0,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #10b981, #059669)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "2rem",
                fontWeight: "bold",
                boxShadow: "0 4px 12px rgba(16,185,129,0.3)",
              }}
            >
              C
            </div>
            <div style={{ flex: 1, width: "100%" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.8rem",
                  color: "var(--text-grey)",
                  marginBottom: "4px",
                }}
              >
                顯示名稱
              </label>
              <input
                type="text"
                defaultValue="Codie"
                className="input-styled"
              />
            </div>
          </div>
          <div className="setting-section">
            <label
              style={{
                display: "block",
                fontSize: "0.8rem",
                color: "var(--text-grey)",
                marginBottom: "4px",
              }}
            >
              電子郵件
            </label>
            <input
              type="email"
              defaultValue="codie@example.com"
              className="input-styled"
              disabled
              style={{ opacity: 0.7 }}
            />
          </div>
        </div>

        <div className="card">
          <div className="setting-title" style={{ color: "var(--text-dark)" }}>
            <Brain size={20} color="#3b82f6" /> 學習目標
          </div>
          <div className="setting-section">
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "500",
                color: "var(--text-dark)",
              }}
            >
              每日學習時長
            </label>
            <select className="input-styled">
              <option>15 分鐘 (輕鬆)</option>
              <option>30 分鐘 (標準)</option>
              <option>60 分鐘 (衝刺)</option>
            </select>
          </div>
          <div className="setting-section">
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "500",
                color: "var(--text-dark)",
              }}
            >
              當前目標等級
            </label>
            <div style={{ display: "flex", gap: "10px" }}>
              {["A1", "A2", "B1", "B2"].map((lvl) => {
                const isActive = prefs.targetLevel === lvl;
                return (
                  <button
                    key={lvl}
                    onClick={() => updatePref("targetLevel", lvl)}
                    style={{
                      flex: 1,
                      padding: "10px",
                      borderRadius: "10px",
                      border: isActive
                        ? "2px solid #3b82f6"
                        : "1px solid #e2e8f0",
                      background: isActive ? "#eff6ff" : "transparent",
                      color: isActive ? "#3b82f6" : "var(--text-grey)",
                      fontWeight: "bold",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      transform: isActive ? "scale(1.02)" : "scale(1)",
                    }}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="setting-title" style={{ color: "var(--text-dark)" }}>
            <Settings size={20} color="#f43f5e" /> 應用程式偏好
          </div>
          <div
            className="setting-row"
            style={{ borderColor: "rgba(0,0,0,0.05)" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "var(--text-dark)",
              }}
            >
              <Volume2 size={20} color="var(--text-grey)" />{" "}
              <span>音效與發音</span>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={prefs.sound}
                onChange={() => updatePref("sound", !prefs.sound)}
              />
              <span className="slider"></span>
            </label>
          </div>
          <div
            className="setting-row"
            style={{ borderColor: "rgba(0,0,0,0.05)" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "var(--text-dark)",
              }}
            >
              <Bell size={20} color="var(--text-grey)" />{" "}
              <span>每日提醒通知</span>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={prefs.notifications}
                onChange={() =>
                  updatePref("notifications", !prefs.notifications)
                }
              />
              <span className="slider"></span>
            </label>
          </div>
          <div
            className="setting-row"
            style={{ borderColor: "rgba(0,0,0,0.05)" }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                color: "var(--text-dark)",
              }}
            >
              <Moon size={20} color="var(--text-grey)" />{" "}
              <span>深色模式 (Beta)</span>
            </div>
            <label className="switch">
              <input
                type="checkbox"
                checked={prefs.darkMode}
                onChange={() => updatePref("darkMode", !prefs.darkMode)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div
          className="card"
          style={{
            borderColor: "#fecaca",
            background: "var(--primary-red-light)",
          }}
        >
          <div className="setting-title" style={{ color: "#be123c" }}>
            <LogOut size={20} /> 帳號操作
          </div>
          <p
            style={{
              fontSize: "0.9rem",
              color: "#be123c",
              marginBottom: "1rem",
            }}
          >
            登出將不會刪除您的學習紀錄，但請確保您已綁定信箱。
          </p>
          <button
            style={{
              width: "100%",
              padding: "12px",
              background: "white",
              border: "1px solid #fda4af",
              color: "#be123c",
              fontWeight: "bold",
              borderRadius: "12px",
              cursor: "pointer",
            }}
          >
            登出帳號
          </button>
        </div>
      </div>
    </div>
  );
}

// 5. 圖書館
function LibraryView({ onRead }) {
  return (
    <div className="view-container animate-slide-in">
      <h1 style={{ color: "var(--text-dark)" }}>Library</h1>
      <div className="stats-grid" style={{ marginTop: "2rem" }}>
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            onClick={onRead}
            className="card"
            style={{ cursor: "pointer", padding: 0, overflow: "hidden" }}
          >
            <div
              style={{
                height: "140px",
                background: "#e2e8f0",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: "100%",
                  padding: "1rem",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
                  color: "white",
                  fontWeight: "bold",
                }}
              >
                La Pizza {i}
              </div>
            </div>
            <div
              style={{
                padding: "1rem",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: "0.8rem",
                  background: "#d1fae5",
                  color: "#059669",
                  padding: "2px 6px",
                  borderRadius: "4px",
                }}
              >
                A1
              </span>
              <span style={{ fontSize: "0.8rem", color: "#94a3b8" }}>
                3 min
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- 輔助 UI 組件 ---

function NavIcon({ icon: Icon, label, active, onClick }) {
  return (
    <button className={`nav-btn ${active ? "active" : ""}`} onClick={onClick}>
      <Icon size={24} strokeWidth={active ? 2.5 : 2} />
      <span className="nav-label">{label}</span>
    </button>
  );
}

function StatCard({ title, value, subtitle, icon: Icon, color, bg }) {
  return (
    <div className="card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "0.9rem",
              color: "var(--text-grey)",
              fontWeight: "500",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              margin: "4px 0",
              color: "var(--text-dark)",
            }}
          >
            {value}
          </div>
        </div>
        <div
          style={{
            background: bg,
            padding: "10px",
            borderRadius: "12px",
            color: color,
          }}
        >
          <Icon size={24} />
        </div>
      </div>
      <div style={{ fontSize: "0.8rem", color: "#cbd5e1", marginTop: "8px" }}>
        {subtitle}
      </div>
    </div>
  );
}
