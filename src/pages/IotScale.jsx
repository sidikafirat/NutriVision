import { useEffect, useState } from "react";
import { getLatestScale } from "../services/api";

function IotScale() {
  const [connected, setConnected] = useState(false);
  const [weight, setWeight] = useState(0);
  const [targetWeight, setTargetWeight] = useState(0);
  const [logs, setLogs] = useState([
    { time: "12:30", weight: 185, food: "Izgara Tavuk" },
    { time: "08:15", weight: 230, food: "Yulaf Ezmesi" },
    { time: "07:50", weight: 120, food: "Muz" },
  ]);
  const [connecting, setConnecting] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [deviceId, setDeviceId] = useState("esp32-scale-01");

  const fetchScaleData = async () => {
    try {
      const data = await getLatestScale();

      setWeight(Number(data.weight || 0));
      setDeviceId(data.deviceId || "esp32-scale-01");
      setLastUpdate(data.updatedAt || null);
      setConnected(true);
    } catch (error) {
      console.error("Tartı verisi alınamadı:", error.message);
      setConnected(false);
    }
  };

  useEffect(() => {
    if (!connected) return;

    fetchScaleData();

    const interval = setInterval(() => {
      fetchScaleData();
    }, 2000);

    return () => clearInterval(interval);
  }, [connected]);

  const handleConnect = async () => {
    setConnecting(true);

    try {
      await fetchScaleData();
      setConnected(true);
    } catch (error) {
      console.error("Bağlantı hatası:", error.message);
      setConnected(false);
    } finally {
      setConnecting(false);
    }
  };

  const handleTare = () => {
    setWeight(0);
  };

  const handleLog = () => {
    const now = new Date();
    const time = now.toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    setLogs((l) => [{ time, weight, food: "Bilinmiyor" }, ...l]);
  };

  const formattedLastUpdate = lastUpdate
    ? new Date(lastUpdate).toLocaleTimeString("tr-TR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : "Henüz veri yok";

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">IoT Tartı</div>
          <div className="page-subtitle">ESP32 + HX711 yük hücresi sistemi</div>
        </div>

        <div className={`iot-status ${connected ? "connected" : "disconnected"}`}>
          <div className={`iot-dot ${connected ? "on" : "off"}`} />
          {connected ? "ESP32 Bağlı" : "Bağlantı Yok"}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <div className="card" style={{ textAlign: "center" }}>
            <div className="card-title" style={{ textAlign: "left" }}>
              Anlık Ölçüm
            </div>
            <div className="card-subtitle" style={{ textAlign: "left" }}>
              ESP32 WiFi veri akışı
            </div>

            <div
              className="weight-display"
              style={{ color: connected ? "var(--text)" : "var(--text2)" }}
            >
              {connected ? Number(weight).toFixed(1) : "- -"}
              <span className="weight-unit"> g</span>
            </div>

            {connected && (
              <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 20 }}>
                Son güncelleme: {formattedLastUpdate}
              </div>
            )}

            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              {!connected ? (
                <button
                  className="btn btn-primary"
                  onClick={handleConnect}
                  disabled={connecting}
                  style={{ minWidth: 160 }}
                >
                  {connecting ? (
                    <>
                      <span className="spinner" style={{ width: 16, height: 16 }} /> Bağlanıyor...
                    </>
                  ) : (
                    "⚡ Bağlan"
                  )}
                </button>
              ) : (
                <>
                  <button className="btn btn-ghost" onClick={handleTare}>
                    ⚖️ Sıfırla (Tare)
                  </button>
                  <button className="btn btn-primary" onClick={handleLog}>
                    📌 Kayda Ekle
                  </button>
                  <button
                    className="btn btn-ghost"
                    onClick={() => {
                      setConnected(false);
                      setWeight(0);
                    }}
                  >
                    ⏏ Bağlantıyı Kes
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="card" style={{ marginTop: 16 }}>
            <div className="card-title">Cihaz Bilgisi</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
              {[
                {
                  label: "Mikrodenetleyici",
                  val: "ESP32-WROOM-32",
                  color: connected ? "var(--success)" : "var(--text2)",
                },
                { label: "Amplifikatör", val: "HX711 24-bit ADC", color: "var(--text)" },
                { label: "Kapasite", val: "0 – 5 kg", color: "var(--text)" },
                { label: "Hassasiyet", val: "±2 gram", color: "var(--text)" },
                { label: "Protokol", val: "HTTP/REST (WiFi)", color: "var(--text)" },
                {
                  label: "Cihaz ID",
                  val: connected ? deviceId : "—",
                  color: connected ? "var(--accent2)" : "var(--text2)",
                },
              ].map((r) => (
                <div
                  key={r.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingBottom: 10,
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span style={{ fontSize: 13, color: "var(--text2)" }}>{r.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: r.color }}>{r.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="card">
            <div className="card-title">Hedef Porsiyon</div>
            <div className="card-subtitle">İstediğin gramajı gir, tartı uyarsın</div>

            <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
              <input
                className="input-field"
                type="number"
                placeholder="Örn: 200"
                value={targetWeight || ""}
                onChange={(e) => setTargetWeight(Number(e.target.value))}
              />
              <button className="btn btn-primary">Ayarla</button>
            </div>

            {connected && targetWeight > 0 && (
              <div style={{ marginTop: 12 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 13,
                    color: "var(--text2)",
                    marginBottom: 6,
                  }}
                >
                  <span>İlerleme</span>
                  <span>
                    {Math.min(weight, targetWeight).toFixed(0)}g / {targetWeight}g
                  </span>
                </div>

                <div className="progress-bar" style={{ height: 10 }}>
                  <div
                    className="progress-fill teal"
                    style={{ width: Math.min((weight / targetWeight) * 100, 100) + "%" }}
                  />
                </div>

                {weight >= targetWeight && (
                  <div style={{ marginTop: 8, color: "var(--success)", fontSize: 13, fontWeight: 600 }}>
                    ✓ Hedef porsiyona ulaşıldı!
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="card" style={{ flex: 1 }}>
            <div className="section-header">
              <div className="card-title">Ölçüm Geçmişi</div>
              <span className="badge badge-purple">{logs.length} kayıt</span>
            </div>

            <div className="meal-list">
              {logs.map((l, i) => (
                <div className="meal-item" key={i}>
                  <div className="meal-emoji">⚖️</div>
                  <div className="meal-info">
                    <div className="meal-name">{l.food}</div>
                    <div className="meal-meta">
                      {l.time} · ESP32
                    </div>
                  </div>
                  <div className="meal-cal">{Number(l.weight).toFixed(1)}g</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IotScale;