import { useEffect, useState } from "react";
import { getFoodLogs } from "../services/api";

const targetCal = 2000;
const targetProtein = 120;
const targetCarbs = 250;
const targetFat = 65;

function Reports() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await getFoodLogs();
        setLogs(data);
      } catch (error) {
        console.error("Rapor verileri alınamadı:", error.message);
      }
    };

    fetchLogs();
  }, []);

  const weekDays = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

  const weeklyData = weekDays.map((day, index) => {
    const now = new Date();
    const currentDay = now.getDay() === 0 ? 6 : now.getDay() - 1;
    const date = new Date(now);
    date.setDate(now.getDate() - currentDay + index);

    const dayLogs = logs.filter(
      (log) => new Date(log.createdAt).toDateString() === date.toDateString()
    );

    return {
      day,
      cal: dayLogs.reduce((s, d) => s + Number(d.calories || 0), 0),
      protein: dayLogs.reduce((s, d) => s + Number(d.protein || 0), 0),
      carbs: dayLogs.reduce((s, d) => s + Number(d.carbs || 0), 0),
      fat: dayLogs.reduce((s, d) => s + Number(d.fat || 0), 0),
    };
  });

  const activeDays = weeklyData.filter((d) => d.cal > 0);
  const totalCal = weeklyData.reduce((s, d) => s + d.cal, 0);
  const avgCal = activeDays.length ? Math.round(totalCal / activeDays.length) : 0;
  const avgProtein = activeDays.length
    ? Math.round(weeklyData.reduce((s, d) => s + d.protein, 0) / activeDays.length)
    : 0;
  const maxCal = Math.max(...weeklyData.map((d) => d.cal), 0);
  const successRate = Math.round(
    (weeklyData.filter((d) => d.cal > 0 && d.cal <= targetCal).length / 7) * 100
  );

  const foodCounts = logs.reduce((acc, log) => {
    const name = log.matchedFoodName || log.inputFoodName || "Bilinmeyen";
    if (!acc[name]) {
      acc[name] = {
        name,
        count: 0,
        cal: 0,
      };
    }
    acc[name].count += 1;
    acc[name].cal += Number(log.calories || 0);
    return acc;
  }, {});

  const topFoods = Object.values(foodCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Raporlar</div>
          <div className="page-subtitle">MongoDB kayıtlarına göre haftalık besin analizi</div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-ghost">Bu Hafta</button>
          <button className="btn btn-ghost">Bu Ay</button>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { icon: "📅", label: "Ortalama Kalori", val: avgCal, unit: "kcal/gün", color: "var(--accent)" },
          { icon: "💪", label: "Ort. Protein", val: avgProtein, unit: "g/gün", color: "var(--accent2)" },
          { icon: "🏆", label: "En Yüksek Gün", val: Math.round(maxCal), unit: "kcal", color: "var(--accent3)" },
          { icon: "📈", label: "Hedef Başarısı", val: successRate, unit: "%", color: "var(--success)" },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value" style={{ color: s.color }}>
              {s.val} <span className="stat-unit">{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="report-grid">
        <div className="card">
          <div className="card-title">Günlük Kalori Dağılımı</div>
          <div className="card-subtitle">Bu hafta · Hedef: 2000 kcal/gün</div>

          <div className="week-bars" style={{ marginTop: 16 }}>
            {weeklyData.map((d) => (
              <div className="week-row" key={d.day}>
                <div className="week-day">{d.day}</div>
                <div className="week-bar-wrap">
                  <div
                    className="week-bar-fill"
                    style={{
                      width: Math.min(Math.round((d.cal / 2400) * 100), 100) + "%",
                      background:
                        d.cal > targetCal
                          ? "var(--danger)"
                          : d.cal < 1500
                          ? "rgba(124,106,247,0.4)"
                          : "var(--accent)",
                    }}
                  />
                </div>
                <div className="week-bar-val">{Math.round(d.cal)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">Makro Besin Ortalaması</div>
          <div className="card-subtitle">Haftalık günlük ortalama</div>

          <div className="macro-row" style={{ marginTop: 16 }}>
            {[
              { name: "Protein", val: avgProtein, target: targetProtein, color: "teal" },
              {
                name: "Karbonhidrat",
                val: activeDays.length
                  ? Math.round(weeklyData.reduce((s, d) => s + d.carbs, 0) / activeDays.length)
                  : 0,
                target: targetCarbs,
                color: "orange",
              },
              {
                name: "Yağ",
                val: activeDays.length
                  ? Math.round(weeklyData.reduce((s, d) => s + d.fat, 0) / activeDays.length)
                  : 0,
                target: targetFat,
                color: "red",
              },
              { name: "Kalori", val: avgCal, target: targetCal, color: "purple" },
            ].map((m) => (
              <div className="macro-item" key={m.name}>
                <div className="macro-header">
                  <span className="macro-name">{m.name}</span>
                  <span className="macro-val">
                    {m.val}
                    {m.name === "Kalori" ? " kcal" : "g"}
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${m.color}`}
                    style={{
                      width: Math.min(Math.round((m.val / m.target) * 100), 100) + "%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">En Çok Tüketilen Besinler</div>
          <div className="card-subtitle">MongoDB kayıtlarına göre</div>

          <div className="meal-list" style={{ marginTop: 12 }}>
            {topFoods.length === 0 && <div className="card-subtitle">Henüz kayıt yok.</div>}

            {topFoods.map((f, i) => (
              <div className="meal-item" key={f.name}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text2)", width: 20 }}>
                  #{i + 1}
                </div>
                <div className="meal-emoji">🍽️</div>
                <div className="meal-info">
                  <div className="meal-name">{f.name}</div>
                  <div className="meal-meta">
                    {f.count} kez · {Math.round(f.cal / f.count)} kcal/ortalama
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title">Haftalık Detay Tablosu</div>
          <div className="card-subtitle">Gün gün makro besinler</div>

          <div style={{ marginTop: 16, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr>
                  {["Gün", "Kalori", "Protein", "Karbonhidrat", "Yağ"].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "8px 10px",
                        color: "var(--text2)",
                        fontWeight: 600,
                        borderBottom: "1px solid var(--border)",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {weeklyData.map((d) => (
                  <tr key={d.day} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "10px 10px", fontWeight: 600 }}>{d.day}</td>
                    <td style={{ padding: "10px 10px", color: d.cal > targetCal ? "var(--danger)" : "var(--text)" }}>
                      {Math.round(d.cal)}
                    </td>
                    <td style={{ padding: "10px 10px" }}>{d.protein.toFixed(1)}g</td>
                    <td style={{ padding: "10px 10px" }}>{d.carbs.toFixed(1)}g</td>
                    <td style={{ padding: "10px 10px" }}>{d.fat.toFixed(1)}g</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;