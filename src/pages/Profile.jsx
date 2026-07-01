import { useEffect, useState } from "react";
import { getProfile, saveProfile } from "../services/api";

function Profile() {
  const [form, setForm] = useState({
    name: "",
    age: 22,
    gender: "male",
    height: 175,
    weight: 70,
    activityLevel: "moderate",
    goal: "maintain",
  });

  const [dailyCalorieTarget, setDailyCalorieTarget] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();

        if (data) {
          setForm({
            name: data.name || "",
            age: data.age || 22,
            gender: data.gender || "male",
            height: data.height || 175,
            weight: data.weight || 70,
            activityLevel: data.activityLevel || "moderate",
            goal: data.goal || "maintain",
          });

          setDailyCalorieTarget(data.dailyCalorieTarget);
        }
      } catch (error) {
        console.error(error.message);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.type === "number" ? Number(e.target.value) : e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const data = await saveProfile(form);
      setDailyCalorieTarget(data.dailyCalorieTarget);
      alert("Profil kaydedildi.");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Kullanıcı Profili</div>
          <div className="page-subtitle">
            Günlük kalori hedefini otomatik hesapla
          </div>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 720 }}>
        <div className="card-title">Profil Bilgileri</div>
        <div className="card-subtitle">
          Boy, kilo ve aktivite bilgilerine göre günlük hedef hesaplanır
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 18 }}>
          <input className="input-field" name="name" placeholder="Ad" value={form.name} onChange={handleChange} />
          <input className="input-field" name="age" type="number" placeholder="Yaş" value={form.age} onChange={handleChange} />
          <input className="input-field" name="height" type="number" placeholder="Boy cm" value={form.height} onChange={handleChange} />
          <input className="input-field" name="weight" type="number" placeholder="Kilo kg" value={form.weight} onChange={handleChange} />

          <select className="input-field" name="gender" value={form.gender} onChange={handleChange}>
            <option value="male">Erkek</option>
            <option value="female">Kadın</option>
          </select>

          <select className="input-field" name="activityLevel" value={form.activityLevel} onChange={handleChange}>
            <option value="sedentary">Hareketsiz</option>
            <option value="light">Az aktif</option>
            <option value="moderate">Orta aktif</option>
            <option value="active">Aktif</option>
            <option value="very_active">Çok aktif</option>
          </select>

          <select className="input-field" name="goal" value={form.goal} onChange={handleChange}>
            <option value="lose">Kilo verme</option>
            <option value="maintain">Kiloyu koruma</option>
            <option value="gain">Kilo alma</option>
          </select>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleSave}
          disabled={loading}
          style={{ marginTop: 18 }}
        >
          {loading ? "Kaydediliyor..." : "Hedefi Hesapla ve Kaydet"}
        </button>

        {dailyCalorieTarget && (
          <div style={{ marginTop: 20, fontSize: 24, fontWeight: 800 }}>
            Günlük hedef: {dailyCalorieTarget} kcal
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;