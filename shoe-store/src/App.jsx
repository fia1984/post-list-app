import { useEffect, useState } from "react";

function getSpainTimeString() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

export default function App() {
  const [spainTime, setSpainTime] = useState(getSpainTimeString());

  useEffect(() => {
    const id = setInterval(() => setSpainTime(getSpainTimeString()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Spain Local Time</h1>

        <div style={styles.timeBox}>
          <div style={styles.label}>Europe/Madrid</div>
          <div style={styles.time}>{spainTime}</div>
        </div>

        <div style={styles.flagWrap}>
          {/* ✅ Wave animation flag */}
          <div className="flag wave" aria-label="Spain Flag">
            <div className="stripe red" />
            <div className="stripe yellow" />
            <div className="stripe red" />
            <div className="shine" />
          </div>

          <div style={styles.caption}>🇪🇸 Waving Spain Flag</div>
        </div>
      </div>

      {/* ✅ CSS for waving flag */}
      <style>{`
        .flag {
          position: relative;
          width: 260px;
          height: 160px;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(0,0,0,0.12);
          transform-origin: left center;
          background: #fff;
        }

        .stripe { width: 100%; }
        .red { height: 25%; background: #aa151b; }
        .yellow { height: 50%; background: #f1bf00; }

        /* ✅ Wave effect using layered transforms + subtle skew */
        .wave {
          animation: waveMove 2.2s ease-in-out infinite;
        }

        @keyframes waveMove {
          0%   { transform: perspective(900px) rotateY(0deg) skewY(0deg); }
          25%  { transform: perspective(900px) rotateY(-10deg) skewY(-1deg); }
          50%  { transform: perspective(900px) rotateY(0deg) skewY(0deg); }
          75%  { transform: perspective(900px) rotateY(10deg) skewY(1deg); }
          100% { transform: perspective(900px) rotateY(0deg) skewY(0deg); }
        }

        /* ✅ Moving light “shine” to feel like fabric */
        .shine {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            120deg,
            rgba(255,255,255,0) 0%,
            rgba(255,255,255,0.18) 35%,
            rgba(255,255,255,0) 70%
          );
          transform: translateX(-60%);
          animation: shineMove 2.2s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes shineMove {
          0%   { transform: translateX(-60%); opacity: 0.2; }
          50%  { transform: translateX(20%);  opacity: 0.35; }
          100% { transform: translateX(80%);  opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: 24,
    fontFamily: "Arial, sans-serif",
    background: "#f6f7fb",
  },
  card: {
    width: "min(520px, 100%)",
    background: "white",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  },
  title: { margin: 0, fontSize: 28 },
  timeBox: {
    marginTop: 14,
    padding: 14,
    borderRadius: 12,
    background: "#f2f4ff",
    border: "1px solid rgba(0,0,0,0.06)",
  },
  label: { fontSize: 12, opacity: 0.75, marginBottom: 6 },
  time: { fontSize: 18, fontWeight: 700 },
  flagWrap: { marginTop: 18, display: "grid", gap: 10 },
  caption: { fontSize: 13, opacity: 0.8 },
};