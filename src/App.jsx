import { useState } from "react";

const PURPLE = "#7c6fe0";
const PURPLE_LIGHT = "#f5f3ff";
const PURPLE_MID = "#ece9fb";
const PURPLE_BORDER = "#e8e3ff";
const PURPLE_DARK = "#2d2060";
const PURPLE_MED = "#9990cc";
const PURPLE_SOFT = "#c5bff8";

const styles = {
  phone: {
    width: 375,
    minHeight: 812,
    background: PURPLE_LIGHT,
    borderRadius: 40,
    border: `1.5px solid #d4d0f0`,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
    margin: "0 auto",
    boxShadow: `0 0 0 8px ${PURPLE_MID}, 0 32px 80px rgba(124,111,224,0.18)`,
  },
  statusBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 24px 8px",
    fontSize: 12,
    fontWeight: 500,
    color: "#444",
    background: PURPLE,
  },
};

function StatusBar({ light }) {
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "14px 24px 8px", fontSize: 12, fontWeight: 500,
      color: light ? "rgba(255,255,255,0.85)" : "#666",
      background: light ? PURPLE : PURPLE_LIGHT,
    }}>
      <span>9:30</span>
      <div style={{ width: 8, height: 8, background: light ? "white" : "#333", borderRadius: "50%" }} />
    </div>
  );
}

function BottomNav({ active, onNav }) {
  const items = [
    { id: "home", label: "Home", icon: "⌂" },
    { id: "goals", label: "Goals", icon: "◎" },
    { id: "rewards", label: "Rewards", icon: "★" },
    { id: "messages", label: "Messages", icon: "✉", badge: 10 },
  ];
  return (
    <div style={{
      background: "white", borderTop: `0.5px solid ${PURPLE_BORDER}`,
      display: "flex", padding: "10px 0 20px", flexShrink: 0,
    }}>
      {items.map(item => (
        <button key={item.id} onClick={() => onNav(item.id)} style={{
          flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
          gap: 4, cursor: "pointer", border: "none", background: "none",
          position: "relative", fontFamily: "inherit",
        }}>
          {item.badge && (
            <span style={{
              position: "absolute", top: -2, right: 18,
              background: "#e24b4a", color: "white", fontSize: 9,
              fontWeight: 600, padding: "1px 5px", borderRadius: 8,
            }}>{item.badge}</span>
          )}
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: active === item.id ? PURPLE_MID : "transparent",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, color: active === item.id ? PURPLE : PURPLE_MED,
          }}>{item.icon}</div>
          <span style={{
            fontSize: 10, color: active === item.id ? PURPLE : PURPLE_MED,
            fontWeight: active === item.id ? 600 : 400,
          }}>{item.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─── SCREEN 1: CALCULATOR ───────────────────────────────────────────────
function CalculatorScreen({ onUnlock }) {
  const [display, setDisplay] = useState("0");
  const [expr, setExpr] = useState("");
  const [justCalc, setJustCalc] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const SECRET = "1234";

  const press = (val) => {
    if (val === "AC") { setDisplay("0"); setExpr(""); setJustCalc(false); return; }
    if (val === "+/-") { setDisplay(d => d.startsWith("-") ? d.slice(1) : "-" + d); return; }
    if (val === "%") { setDisplay(d => String(parseFloat(d) / 100)); return; }
    if (["÷","×","−","+"].includes(val)) {
      setExpr(display + " " + val);
      setDisplay("0");
      setJustCalc(false);
      return;
    }
    if (val === ".") { setDisplay(d => d.includes(".") ? d : d + "."); return; }
    setDisplay(d => (d === "0" || justCalc) ? val : d + val);
    setJustCalc(false);
  };

  const calcEquals = () => {
    if (!expr) return;
    const parts = expr.trim().split(" ");
    const a = parseFloat(parts[0]);
    const op = parts[1];
    const b = parseFloat(display);
    let result;
    if (op === "+") result = a + b;
    else if (op === "−") result = a - b;
    else if (op === "×") result = a * b;
    else if (op === "÷") result = b !== 0 ? a / b : "Error";
    const rounded = Math.round(result * 1e10) / 1e10;
    setDisplay(String(rounded));
    setExpr("");
    setJustCalc(true);
  };

  const tryEnter = () => {
    if (display === SECRET) {
      setUnlocking(true);
      setTimeout(() => { setUnlocking(false); onUnlock(); }, 900);
    } else {
      calcEquals();
    }
  };

  const btnRows = [
    [["AC","util"],  ["+/-","util"],  ["%","util"],   ["÷","op"]],
    [["7","num"],    ["8","num"],     ["9","num"],    ["×","op"]],
    [["4","num"],    ["5","num"],     ["6","num"],    ["−","op"]],
    [["1","num"],    ["2","num"],     ["3","num"],    ["+","op"]],
    [["0","num wide"],               [".","num"],    ["=","op"]],
  ];

  const btnStyle = (type) => {
    const base = {
      height: 68, borderRadius: 20, border: "none", cursor: "pointer",
      fontSize: 20, fontWeight: 400, fontFamily: "inherit",
      display: "flex", alignItems: "center", justifyContent: "center",
      transition: "transform 0.08s", userSelect: "none",
    };
    if (type.includes("num")) return { ...base, background: "white", color: PURPLE_DARK, border: `0.5px solid ${PURPLE_BORDER}` };
    if (type === "op") return { ...base, background: PURPLE_MID, color: PURPLE, fontSize: 22 };
    if (type === "util") return { ...base, background: PURPLE_LIGHT, color: PURPLE_MED, fontSize: 15, fontWeight: 500 };
    return base;
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative" }}>
      <StatusBar light={false} />
      {unlocking && (
        <div style={{
          position: "absolute", inset: 0, background: PURPLE, zIndex: 20,
          display: "flex", flexDirection: "column", alignItems: "center",
          justifyContent: "center", gap: 12, borderRadius: 38,
          animation: "fadeIn 0.2s ease",
        }}>
          <div style={{ fontSize: 48 }}>🔓</div>
          <div style={{ color: "white", fontSize: 18, fontWeight: 500 }}>Unlocking…</div>
        </div>
      )}

      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "flex-end", padding: "12px 24px 20px" }}>
        <div style={{ fontSize: 14, color: PURPLE_MED, minHeight: 20, marginBottom: 4 }}>{expr}</div>
        <div style={{ fontSize: 56, fontWeight: 300, color: PURPLE_DARK, letterSpacing: -2, lineHeight: 1.1 }}>{display}</div>
      </div>

      <div style={{ padding: "0 16px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
        {btnRows.map((row, ri) => (
          <div key={ri} style={{ display: "grid", gridTemplateColumns: row.length === 3 ? "2fr 1fr 1fr" : "repeat(4, 1fr)", gap: 10 }}>
            {row.map(([label, type]) => (
              <button key={label} style={btnStyle(type)}
                onClick={() => label === "=" ? calcEquals() : press(label)}
                onMouseDown={e => e.currentTarget.style.transform = "scale(0.93)"}
                onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              >{label}</button>
            ))}
          </div>
        ))}
        <button onClick={tryEnter} style={{
          width: "100%", height: 58, borderRadius: 18, border: "none",
          background: PURPLE, color: "white", fontSize: 17, fontWeight: 500,
          fontFamily: "inherit", cursor: "pointer", marginTop: 4,
          letterSpacing: 0.5, transition: "background 0.15s",
        }}>Enter</button>
      </div>
    </div>
  );
}

// ─── SCREEN 2: HOME ──────────────────────────────────────────────────────
function HomeScreen({ onNav }) {
  const days = ["M","T","W","Th","F","Sa","Su"];
  const hasEvent = [0, 2, 4, 5];
  const [activeDay, setActiveDay] = useState(2);

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ background: PURPLE, flexShrink: 0 }}>
        <StatusBar light />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 20px 12px" }}>
          <button style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "none", color: "white", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>☰</button>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.9)", fontWeight: 500 }}>App for Equality</span>
          <button style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "none", color: "white", fontSize: 18, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>👤</button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "4px 20px 24px" }}>
          <div style={{ position: "relative" }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#f5c842", border: "3px solid rgba(255,255,255,0.35)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>👩</div>
            <div style={{ position: "absolute", bottom: -2, right: -2, width: 22, height: 22, background: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: PURPLE, border: `1.5px solid ${PURPLE_BORDER}` }}>✎</div>
          </div>
          <div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>Welcome back,</div>
            <div style={{ fontSize: 19, fontWeight: 600, color: "white" }}>Sarita Mehta</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)", marginTop: 3, display: "flex", alignItems: "center", gap: 6 }}>
              <span>ID: ××××1234</span><span style={{ cursor: "pointer" }}>👁</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>

        <div style={{ background: "white", borderRadius: 20, padding: 16, border: `0.5px solid ${PURPLE_BORDER}` }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: PURPLE, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>This week</div>
          <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
            {days.map((d, i) => (
              <button key={d} onClick={() => setActiveDay(i)} style={{
                flex: 1, padding: "8px 2px", borderRadius: 12, border: "none", cursor: "pointer",
                background: activeDay === i ? PURPLE : PURPLE_LIGHT, textAlign: "center",
              }}>
                <div style={{ fontSize: 10, color: activeDay === i ? "rgba(255,255,255,0.7)" : PURPLE_MED, marginBottom: 3 }}>{d}</div>
                <div style={{ width: 6, height: 6, borderRadius: "50%", margin: "0 auto", background: hasEvent.includes(i) ? (activeDay === i ? "white" : PURPLE) : (activeDay === i ? "rgba(255,255,255,0.3)" : PURPLE_BORDER) }} />
              </button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", background: PURPLE_LIGHT, borderRadius: 12, border: `0.5px solid ${PURPLE_BORDER}` }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: PURPLE_MID, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📍</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500, color: PURPLE_DARK }}>Meetup</div>
              <div style={{ fontSize: 11, color: PURPLE_MED }}>Corner Cafe</div>
            </div>
            <div style={{ fontSize: 11, color: PURPLE, fontWeight: 500, textAlign: "right" }}>Today<br/>12pm</div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <div style={{ background: "white", borderRadius: 20, padding: 16, border: `0.5px solid ${PURPLE_BORDER}` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: PURPLE, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Goals</div>
            {[["Learn to Drive", 65], ["Get Fit", 30]].map(([name, pct]) => (
              <div key={name} style={{ marginBottom: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: PURPLE_DARK, marginBottom: 5 }}>{name}</div>
                <div style={{ height: 6, background: PURPLE_LIGHT, borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: PURPLE, borderRadius: 3 }} />
                </div>
                <div style={{ fontSize: 10, color: PURPLE_MED, marginTop: 3 }}>{pct}%</div>
              </div>
            ))}
            <button onClick={() => onNav("goals")} style={{ width: "100%", padding: "8px 0", borderRadius: 10, border: `0.5px solid ${PURPLE_BORDER}`, background: "white", fontSize: 12, color: PURPLE_MED, cursor: "pointer", fontFamily: "inherit" }}>View all</button>
          </div>
          <div style={{ background: "white", borderRadius: 20, padding: 16, border: `0.5px solid ${PURPLE_BORDER}` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: PURPLE, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Rewards</div>
            <div style={{ textAlign: "center", padding: "8px 0" }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>🎁</div>
              <div style={{ fontSize: 26, fontWeight: 600, color: PURPLE_DARK }}>1090</div>
              <div style={{ fontSize: 11, color: PURPLE_MED }}>points</div>
            </div>
            <button style={{ width: "100%", padding: "8px 0", borderRadius: 10, border: "none", background: PURPLE, color: "white", fontSize: 12, fontWeight: 500, cursor: "pointer", marginTop: 8, fontFamily: "inherit" }}>Redeem</button>
          </div>
        </div>

        <div style={{ background: "white", borderRadius: 20, padding: 16, border: `0.5px solid ${PURPLE_BORDER}` }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: PURPLE, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 12 }}>Daily feed</div>
          {[
            { tag: "Motivation", text: '"You can do more than you ever thought possible…"', accent: PURPLE },
            { tag: "Article", text: "How to run a baking business from home", accent: PURPLE_SOFT },
          ].map(item => (
            <div key={item.tag} style={{ padding: "10px 12px", background: PURPLE_LIGHT, borderRadius: 12, marginBottom: 8, borderLeft: `3px solid ${item.accent}` }}>
              <div style={{ fontSize: 10, color: item.accent, fontWeight: 600, marginBottom: 3 }}>{item.tag}</div>
              <div style={{ fontSize: 12, color: PURPLE_DARK, lineHeight: 1.4 }}>{item.text}</div>
            </div>
          ))}
        </div>

      </div>

      <BottomNav active="home" onNav={onNav} />
    </div>
  );
}

// ─── SCREEN 3: GOALS ─────────────────────────────────────────────────────
function GoalsScreen({ onNav }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedCat, setSelectedCat] = useState("Health");

  const goals = [
    { name: "Learn to drive", sub: "12 of 18 lessons done", icon: "🚗", pct: 65, due: "Jun 30", color: PURPLE },
    { name: "Self-defence classes", sub: "6 of 10 sessions", icon: "🥊", pct: 60, due: "May 20", color: "#1d9e75" },
    { name: "Daily steps — 8k", sub: "4-week streak", icon: "👟", pct: 80, due: "Ongoing", color: "#ba7517" },
    { name: "Daily reading — 20 min", sub: "3 of 7 days this week", icon: "📚", pct: 43, due: "Weekly", color: "#d85a30" },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
      <div style={{ background: PURPLE, flexShrink: 0 }}>
        <StatusBar light />
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "8px 20px 16px" }}>
          <button onClick={() => onNav("home")} style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(255,255,255,0.18)", border: "none", color: "white", fontSize: 16, cursor: "pointer" }}>←</button>
          <div style={{ flex: 1, fontSize: 16, fontWeight: 500, color: "white" }}>My goals</div>
          <button style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", border: "none", background: "none", cursor: "pointer", fontFamily: "inherit" }}>Sort</button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8 }}>
          {[["4","Active"],["2","Completed"],["680","Points"]].map(([n,l]) => (
            <div key={l} style={{ background: "white", borderRadius: 14, padding: "10px 8px", textAlign: "center", border: `0.5px solid ${PURPLE_BORDER}` }}>
              <div style={{ fontSize: 22, fontWeight: 600, color: PURPLE_DARK }}>{n}</div>
              <div style={{ fontSize: 10, color: PURPLE_MED, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: PURPLE, textTransform: "uppercase", letterSpacing: 0.5 }}>Active goals</div>
            <button style={{ fontSize: 11, color: PURPLE_MED, border: "none", background: "none", cursor: "pointer", fontFamily: "inherit" }}>Filter</button>
          </div>

          {goals.map(g => (
            <div key={g.name} style={{ background: "white", borderRadius: 16, padding: 14, marginBottom: 8, border: `0.5px solid ${PURPLE_BORDER}`, cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: PURPLE_LIGHT, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{g.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: PURPLE_DARK, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.name}</div>
                  <div style={{ fontSize: 11, color: PURPLE_MED }}>{g.sub}</div>
                </div>
                <span style={{ fontSize: 10, fontWeight: 500, padding: "3px 8px", borderRadius: 20, background: PURPLE_MID, color: PURPLE, flexShrink: 0 }}>Active</span>
              </div>
              <div style={{ height: 7, background: PURPLE_LIGHT, borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${g.pct}%`, background: g.color, borderRadius: 4, transition: "width 0.6s ease" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
                <span style={{ fontSize: 11, color: g.color, fontWeight: 500 }}>{g.pct}%</span>
                <span style={{ fontSize: 11, color: PURPLE_SOFT }}>Due {g.due}</span>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: PURPLE, textTransform: "uppercase", letterSpacing: 0.5 }}>Completed</div>
            <button style={{ fontSize: 11, color: PURPLE_MED, border: "none", background: "none", cursor: "pointer", fontFamily: "inherit" }}>View all</button>
          </div>
          <div style={{ background: "white", borderRadius: 16, padding: 14, border: `0.5px solid ${PURPLE_BORDER}`, opacity: 0.7 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#e1f5ee", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>✅</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: PURPLE_DARK }}>Open a savings account</div>
                <div style={{ fontSize: 11, color: PURPLE_MED }}>Completed Mar 2024</div>
              </div>
              <span style={{ fontSize: 10, fontWeight: 500, padding: "3px 8px", borderRadius: 20, background: "#e1f5ee", color: "#0f6e56" }}>Done</span>
            </div>
            <div style={{ height: 7, background: "#e1f5ee", borderRadius: 4 }}>
              <div style={{ height: "100%", width: "100%", background: "#1d9e75", borderRadius: 4 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
              <span style={{ fontSize: 11, color: "#1d9e75", fontWeight: 500 }}>100%</span>
              <span style={{ fontSize: 11, color: PURPLE_SOFT }}>+200 pts</span>
            </div>
          </div>
        </div>

        <button onClick={() => setShowModal(true)} style={{
          width: "100%", background: "white", border: `1.5px dashed ${PURPLE_SOFT}`,
          borderRadius: 16, padding: 16, display: "flex", alignItems: "center", gap: 12,
          cursor: "pointer", fontFamily: "inherit", transition: "border-color 0.15s",
        }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: PURPLE_LIGHT, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: PURPLE, flexShrink: 0 }}>+</div>
          <div style={{ textAlign: "left" }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: PURPLE_MED }}>Add new goal</div>
            <div style={{ fontSize: 11, color: PURPLE_SOFT, marginTop: 1 }}>Track something that matters to you</div>
          </div>
        </button>

      </div>

      {showModal && (
        <div style={{
          position: "absolute", inset: 0, background: "rgba(45,32,96,0.45)",
          display: "flex", alignItems: "flex-end", zIndex: 10,
        }}>
          <div style={{ background: "white", borderRadius: "24px 24px 0 0", padding: "20px 20px 32px", width: "100%" }}>
            <div style={{ width: 32, height: 4, background: PURPLE_BORDER, borderRadius: 2, margin: "0 auto 16px" }} />
            <div style={{ fontSize: 15, fontWeight: 600, color: PURPLE_DARK, marginBottom: 16 }}>Add a new goal</div>

            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: PURPLE_MED, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 5 }}>Goal name</div>
              <input placeholder="e.g. Learn to cook" style={{ width: "100%", background: PURPLE_LIGHT, border: `0.5px solid ${PURPLE_BORDER}`, borderRadius: 12, padding: "10px 12px", fontSize: 13, color: PURPLE_DARK, outline: "none", fontFamily: "inherit" }} />
            </div>

            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: PURPLE_MED, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 5 }}>Category</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {["Health","Skills","Finance","Social","Career"].map(c => (
                  <button key={c} onClick={() => setSelectedCat(c)} style={{
                    padding: "5px 12px", borderRadius: 20, fontSize: 11, fontWeight: 500,
                    cursor: "pointer", border: `0.5px solid ${PURPLE_BORDER}`, fontFamily: "inherit",
                    background: selectedCat === c ? PURPLE : PURPLE_LIGHT,
                    color: selectedCat === c ? "white" : PURPLE_MED,
                    transition: "all 0.15s",
                  }}>{c}</button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: PURPLE_MED, textTransform: "uppercase", letterSpacing: 0.4, marginBottom: 5 }}>Target date (optional)</div>
              <input placeholder="e.g. June 2025" style={{ width: "100%", background: PURPLE_LIGHT, border: `0.5px solid ${PURPLE_BORDER}`, borderRadius: 12, padding: "10px 12px", fontSize: 13, color: PURPLE_DARK, outline: "none", fontFamily: "inherit" }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button onClick={() => setShowModal(false)} style={{ padding: 11, borderRadius: 12, border: `0.5px solid ${PURPLE_BORDER}`, background: "white", fontSize: 13, fontWeight: 500, color: PURPLE_MED, cursor: "pointer", fontFamily: "inherit" }}>Cancel</button>
              <button onClick={() => setShowModal(false)} style={{ padding: 11, borderRadius: 12, border: "none", background: PURPLE, color: "white", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Save goal</button>
            </div>
          </div>
        </div>
      )}

      <BottomNav active="goals" onNav={onNav} />
    </div>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────
export default function AppForEquality() {
  const [screen, setScreen] = useState("calculator");

  const handleNav = (id) => {
    if (id === "home") setScreen("home");
    if (id === "goals") setScreen("goals");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0eeff", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 16px", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <div>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: PURPLE, letterSpacing: 1, textTransform: "uppercase", opacity: 0.7 }}>
            {screen === "calculator" && "Screen 1 — Disguised calculator"}
            {screen === "home" && "Screen 2 — Home dashboard"}
            {screen === "goals" && "Screen 3 — Goals"}
          </div>
          {screen === "calculator" && (
            <div style={{ fontSize: 11, color: PURPLE_MED, marginTop: 4 }}>Type 1234 then press Enter to unlock</div>
          )}
        </div>
        <div style={styles.phone}>
          {screen === "calculator" && <CalculatorScreen onUnlock={() => setScreen("home")} />}
          {screen === "home" && <HomeScreen onNav={handleNav} />}
          {screen === "goals" && <GoalsScreen onNav={handleNav} />}
        </div>
      </div>
    </div>
  );
}
