import { useEffect, useState } from "react";
import { getFoodLogs , getProfile} from "../services/api";

const targetCal = 2000;
const targetProtein = 120;
const targetCarbs = 250;
const targetFat = 65;

const colors = {
  purple: "#7c6af7",
  teal: "#4fd1c5",
  orange: "#f6ad55",
  red: "#fc8181",
};

function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
const fetchLogs = async () => {
  try {
    const data = await getFoodLogs();
    setLogs(data);

    const profileData = await getProfile();
    setProfile(profileData);
  } catch (error) {
    console.error("Veriler alınamadı:", error.message);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchLogs();
  }, []);
// Günlük hedefleri profile göre dinamik 
const dailyTargetCal = profile?.dailyCalorieTarget || targetCal;

  const today = new Date().toDateString();

  const todayLogs = logs.filter(
    (log) => new Date(log.createdAt).toDateString() === today
  );

  const totalCal = todayLogs.reduce((s, m) => s + Number(m.calories || 0), 0);
  const totalProtein = todayLogs.reduce((s, m) => s + Number(m.protein || 0), 0);
  const totalCarbs = todayLogs.reduce((s, m) => s + Number(m.carbs || 0), 0);
  const totalFat = todayLogs.reduce((s, m) => s + Number(m.fat || 0), 0);

 const calPct = Math.min(Math.round((totalCal / dailyTargetCal) * 100), 100);  const proteinPct = Math.min(Math.round((totalProtein / targetProtein) * 100), 100);
  const carbsPct = Math.min(Math.round((totalCarbs / targetCarbs) * 100), 100);
  const fatPct = Math.min(Math.round((totalFat / targetFat) * 100), 100);

  const weekDays = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
    const maxWeekCal = Math.max(
  dailyTargetCal,
  ...weekDays.map((day, index) => {
    const now = new Date();
    const currentDay = now.getDay() === 0 ? 6 : now.getDay() - 1;
    const date = new Date(now);
    date.setDate(now.getDate() - currentDay + index);

    const dayLogs = logs.filter(
      (log) => new Date(log.createdAt).toDateString() === date.toDateString()
    );

    return dayLogs.reduce((s, m) => s + Number(m.calories || 0), 0);
  })
) * 1.15;
  const weekData = weekDays.map((day, index) => {
    const now = new Date();
    const currentDay = now.getDay() === 0 ? 6 : now.getDay() - 1;
    const date = new Date(now);
    date.setDate(now.getDate() - currentDay + index);

    const dayLogs = logs.filter(
      (log) => new Date(log.createdAt).toDateString() === date.toDateString()
    );


    const val = dayLogs.reduce((s, m) => s + Number(m.calories || 0), 0);

    return {
      day,
      val,
      pct: Math.min(Math.round((val / dailyTargetCal) * 100), 100),
exceeded: val > dailyTargetCal,
targetPct: Math.min(Math.round((dailyTargetCal / Math.max(val, dailyTargetCal)) * 100), 100),
      today: date.toDateString() === today,
    };
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-subtitle">
            Bugün ·{" "}
            {new Date().toLocaleDateString("tr-TR", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </div>
        </div>
      </div>

      <div className="grid-4">
        <div className="stat-card purple">
          <div className="stat-icon">🔥</div>
          <div className="stat-label">Günlük Kalori</div>
          <div className="stat-value">
            {Math.round(totalCal)} <span className="stat-unit">/ {dailyTargetCal}</span>          </div>
          {/*<div className="progress-bar" style={{ marginTop: 10 }}>
            <div className="progress-fill purple" style={{ width: calPct + "%" }} />
          </div>
          <div className="stat-change up">↑ %{calPct} hedefe ulaşıldı</div>*/}

          <div
  className="stat-change"
  style={{
    color: totalCal > dailyTargetCal ? colors.red : colors.purple,
    fontWeight: 700,
  }}
>
  {totalCal > dailyTargetCal
    ? `⚠ Hedef ${Math.round(totalCal - dailyTargetCal)} kcal aşıldı`
    : `↑ %${calPct} hedefe ulaşıldı`}
</div>
        </div>

        <div className="stat-card teal">
          <div className="stat-icon">💪</div>
          <div className="stat-label">Protein</div>
          <div className="stat-value">
            {totalProtein.toFixed(1)} <span className="stat-unit">/ {targetProtein}g</span>
          </div>
          <div className="progress-bar" style={{ marginTop: 10 }}>
            <div className="progress-fill teal" style={{ width: proteinPct + "%" }} />
          </div>
          <div className="stat-change">{Math.max(targetProtein - totalProtein, 0).toFixed(1)}g kaldı</div>
        </div>

        <div className="stat-card orange">
          <div className="stat-icon">🌾</div>
          <div className="stat-label">Karbonhidrat</div>
          <div className="stat-value">
            {totalCarbs.toFixed(1)} <span className="stat-unit">/ {targetCarbs}g</span>
          </div>
          <div className="progress-bar" style={{ marginTop: 10 }}>
            <div className="progress-fill orange" style={{ width: carbsPct + "%" }} />
          </div>
          <div className="stat-change">{Math.max(targetCarbs - totalCarbs, 0).toFixed(1)}g kaldı</div>
        </div>

        <div className="stat-card red">
          <div className="stat-icon">🥑</div>
          <div className="stat-label">Yağ</div>
          <div className="stat-value">
            {totalFat.toFixed(1)} <span className="stat-unit">/ {targetFat}g</span>
          </div>
          <div className="progress-bar" style={{ marginTop: 10 }}>
            <div className="progress-fill red" style={{ width: fatPct + "%" }} />
          </div>
          <div className="stat-change">{Math.max(targetFat - totalFat, 0).toFixed(1)}g kaldı</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="card">
            <div className="section-header">
              <div>
                <div className="card-title">Haftalık Kalori</div>
                <div className="card-subtitle">MongoDB kayıtlarına göre son hafta</div>
              </div>
              <span className="badge badge-purple">Bu Hafta</span>
            </div>

            <div
  className="bar-chart"
  style={{
    position: "relative",
    height: 190,
    alignItems: "flex-end",
  }}
>
  <div
    style={{
      position: "absolute",
      left: 0,
      right: 0,
      bottom: `${Math.min((dailyTargetCal / maxWeekCal) * 100, 100)}%`,
      height: 2,
      backgroundColor: colors.red,
      boxShadow: `0 0 10px ${colors.red}`,
      zIndex: 2,
    }}
  />

  <div
    style={{
      position: "absolute",
      right: 0,
      bottom: `calc(${Math.min((dailyTargetCal / maxWeekCal) * 100, 100)}% + 6px)`,
      color: colors.red,
      fontSize: 12,
      fontWeight: 700,
    }}
  >
    Hedef: {dailyTargetCal} kcal
  </div>

  {weekData.map((d) => (
    <div className="bar-col" key={d.day}>
      <div className="bar-val">{Math.round(d.val)}</div>
      <div
        className="bar"
        style={{
          height: d.pct + "%",
          backgroundColor: d.exceeded
            ? colors.red
            : d.today
            ? colors.purple
            : "rgba(124,106,247,0.35)",
          boxShadow: d.exceeded ? `0 0 18px ${colors.red}` : "none",
        }}
      />
      <div
        className="bar-label"
        style={{
          fontWeight: d.today ? 700 : 400,
          color: d.today ? colors.purple : undefined,
        }}
      >
        {d.day}
      </div>
    </div>
  ))}
</div>
          </div>

          <div className="card">
            <div className="card-title">Makro Besinler</div>
            <div className="card-subtitle">Bugünkü gerçek kayıtların toplamı</div>

            <div className="macro-row">
              {[
                { name: "Protein", val: totalProtein, target: targetProtein, pct: proteinPct, color: "teal" },
                { name: "Karbonhidrat", val: totalCarbs, target: targetCarbs, pct: carbsPct, color: "orange" },
                { name: "Yağ", val: totalFat, target: targetFat, pct: fatPct, color: "red" },
              ].map((m) => (
                <div className="macro-item" key={m.name}>
                  <div className="macro-header">
                    <span className="macro-name">{m.name}</span>
                    <span className="macro-val">
                      {m.val.toFixed(1)}g / {m.target}g
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className={`progress-fill ${m.color}`} style={{ width: m.pct + "%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card" style={{ height: "fit-content" }}>
          <div className="section-header">
            <div className="card-title">Bugünkü Öğünler</div>
            <span className="badge badge-teal">{todayLogs.length} öğün</span>
          </div>

          <div className="meal-list">
            {loading && <div className="card-subtitle">Kayıtlar yükleniyor...</div>}

            {!loading && todayLogs.length === 0 && (
              <div className="card-subtitle">Bugün henüz yemek kaydı yok.</div>
            )}

            {!loading &&
              todayLogs.map((m) => (
                <div className="meal-item" key={m._id}>
                  <div className="meal-emoji">🍽️</div>
                  <div className="meal-info">
                    <div className="meal-name">{m.matchedFoodName || m.inputFoodName}</div>
                    <div className="meal-meta">
                      {m.weight}g ·{" "}
                      {new Date(m.createdAt).toLocaleTimeString("tr-TR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                  <div className="meal-cal">{Math.round(m.calories)}</div>
                </div>
              ))}
          </div>

          <div className="divider" />

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: "var(--text2)" }}>Toplam kalori</span>
            <span
              style={{
                fontFamily: "var(--font-head)",
                fontSize: 18,
                fontWeight: 800,
                color: "var(--accent)",
              }}
            >
              {Math.round(totalCal)} kcal
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;