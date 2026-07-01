import { useState, useRef } from "react";
import { analyzeManualFood, createFoodLog, analyzeImageFood, getLatestScale } from "../services/api";
function FoodAnalysis() {
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [recording, setRecording] = useState(false);
  const [voiceText, setVoiceText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(false);
  const fileRef = useRef();
  const [weight, setWeight] = useState(100);
const [selectedFile, setSelectedFile] = useState(null);

  const handleFile = (file) => {
  if (!file || !file.type.startsWith("image/")) return;

  const reader = new FileReader();

  reader.onload = (e) => {
    setPreview(e.target.result);
    setSelectedFile(file);
    setResult(null);
  };

  reader.readAsDataURL(file);

  if (fileRef.current) {
    fileRef.current.value = "";
  }
};

const analyzeImage = async () => {
  try {
    setLoading(true);
    setResult(null);

    if (searchQuery.trim() !== "") {
      const data = await analyzeManualFood(searchQuery, weight);

      setResult({
        name: data.matchedFoodName,
        predictedFood: null,
        rawPrediction: null,
        fdcId: data.fdcId || null,
        confidence: 100,
        cal: data.calculated.calories,
        protein: data.calculated.protein,
        carbs: data.calculated.carbs,
        fat: data.calculated.fat,
        weight: data.weight,
        source: data.source,
        analysisType: "manual",
        topPredictions: [],
      });

      return;
    }

    if (!selectedFile) {
      alert("Lütfen önce bir fotoğraf seç veya yemek adı yaz.");
      return;
    }

    const data = await analyzeImageFood(selectedFile, weight);

    setResult({
      name: data.matchedFoodName,
      predictedFood: data.predictedFood,
      rawPrediction: data.rawPrediction,
      fdcId: data.fdcId || null,
      confidence: Math.round((data.confidence || 0) * 100),
      cal: data.calculated.calories,
      protein: data.calculated.protein,
      carbs: data.calculated.carbs,
      fat: data.calculated.fat,
      weight: data.weight,
      source: data.source,
      analysisType: "image",
      topPredictions: data.topPredictions || [],
    });
  } catch (error) {
    alert(error.message);
  } finally {
    setLoading(false);
  }
};
//tartı 
const handleGetScaleWeight = async () => {
  try {
    const data = await getLatestScale();

    if (!data || data.weight === undefined) {
      alert("Tartıdan gramaj alınamadı.");
      return;
    }

    setWeight(Number(data.weight));
    setResult(null);
  } catch (error) {
    alert("Tartı verisi alınamadı: " + error.message);
  }
};

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const toggleRecording = () => {
    if (!recording) {
      setRecording(true);
      setVoiceText("Dinleniyor...");
      setTimeout(() => {
        setRecording(false);
        setVoiceText("Elma");
        setSearchQuery("Elma");
      }, 2000);
    } else {
      setRecording(false);
      setVoiceText("");
    }
  };
const handleManualAnalyze = async () => {
  if (!searchQuery) return;

  try {
    setLoading(true);
    setResult(null);
    setPreview(null);
    setSelectedFile(null);

    const data = await analyzeManualFood(searchQuery, weight);
setResult({
  name: data.matchedFoodName,
  predictedFood: null,
  rawPrediction: null,
  fdcId: data.fdcId || null,
  confidence: 100,
  cal: data.calculated.calories,
  protein: data.calculated.protein,
  carbs: data.calculated.carbs,
  fat: data.calculated.fat,
  weight: data.weight,
  source: data.source,
  analysisType: "manual",
  topPredictions: [],
});
  } catch (error) {
    alert(error.message);
  } finally {
    setLoading(false);
  }
};
const handleSelectPrediction = async (foodName) => {
  try {
    setLoading(true);

    const data = await analyzeManualFood(foodName, weight);

    setResult({
      name: data.matchedFoodName,
      predictedFood: foodName,
      rawPrediction: foodName,
      fdcId: data.fdcId || null,
      confidence: 100,
      cal: data.calculated.calories,
      protein: data.calculated.protein,
      carbs: data.calculated.carbs,
      fat: data.calculated.fat,
      weight: data.weight,
      source: data.source,
      analysisType: "manual",
    });

    setSearchQuery(foodName);
  } catch (error) {
    alert(error.message);
  } finally {
    setLoading(false);
  }
};
const handleSave = async () => {
  if (!result) return;

  try {
await createFoodLog({
  inputFoodName: searchQuery || result.predictedFood || result.name,
  matchedFoodName: result.name,
  predictedFood: result.predictedFood || null,
  rawPrediction: result.rawPrediction || null,
  analysisType: result.analysisType,
  confidence: result.confidence,
  fdcId: result.fdcId,
  weight: result.weight,
  calories: result.cal,
  protein: result.protein,
  carbs: result.carbs,
  fat: result.fat,
  source: result.source,
});

    setToast(true);
    setTimeout(() => setToast(false), 2500);

  } catch (error) {
    alert(error.message);
  }
};

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Besin Analizi</div>
          <div className="page-subtitle">Fotoğraf yükle veya sesli komut ver</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>

        {/* Left: Upload + Voice */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Upload zone */}
          <div className="card">
            <div className="card-title">📸 Fotoğraf Yükle</div>
            <div className="card-subtitle">Yemeğin fotoğrafını yükle, AI tanısın</div>

            <div
              className={"upload-zone" + (dragOver ? " drag-over" : "")}
              onClick={() => fileRef.current.click()}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              {preview ? (
                <img src={preview} alt="preview" style={{ maxHeight: 160, borderRadius: 10, objectFit: "cover" }} />
              ) : (
                <>
                  <div className="upload-icon">🖼️</div>
                  <div className="upload-title">Sürükle & Bırak</div>
                  <div className="upload-sub">veya tıklayarak seç · JPEG, PNG, WebP · max 5MB</div>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleFile(e.target.files[0])} />

            {preview && !loading && !result && (
              <button className="btn btn-primary" style={{ marginTop: 12, width: "100%", justifyContent: "center" }} onClick={analyzeImage}>
                🔍 Analiz Et
              </button>
            )}
          </div>

          {/* Voice input */}
          <div className="card">
            <div className="card-title">🎤 Sesli Komut</div>
            <div className="card-subtitle">Yemek adını söyle, sistem otomatik arasın</div>

            <div style={{ position: "relative" }}>
              <input
                className="input-field"
                placeholder="Örn: tavuk döner, elma, mercimek çorbası..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
<div style={{ display: "flex", gap: 10, marginTop: 10 }}>
  <input
    className="input-field"
    type="number"
    placeholder="Gramaj giriniz"
    value={weight}
    onChange={(e) => {
      setWeight(Number(e.target.value));
      setResult(null);
    }}
    style={{ flex: 1 }}
  />

  <button
    className="btn btn-ghost"
    type="button"
    onClick={handleGetScaleWeight}
    style={{ whiteSpace: "nowrap" }}
  >
    ⚖️ Tartıdan Al
  </button>
</div>

            <button className={"voice-btn" + (recording ? " recording" : "")} onClick={toggleRecording}>
              {recording ? "⏹ Kaydı Durdur" : "🎙️ Sesi Başlat"}
            </button>

            {voiceText && voiceText !== "Dinleniyor..." && (
              <div style={{ marginTop: 10, padding: "10px 14px", background: "var(--surface2)", borderRadius: "var(--radius-sm)", fontSize: 14, color: "var(--text)" }}>
                Tanınan: <strong>{voiceText}</strong>
              </div>
            )}

            {searchQuery && searchQuery !== "" && (
              <button className="btn btn-primary" style={{ marginTop: 12, width: "100%", justifyContent: "center" }} onClick={handleManualAnalyze}>
                🔍 Ara
              </button>
            )}
          </div>
        </div>

        {/* Right: Result */}
        <div className="card" style={{ height: "fit-content" }}>
          <div className="card-title">Analiz Sonucu</div>
          <div className="card-subtitle">AI modelinin tahmini</div>

          {!loading && !result && (
            <div style={{ textAlign: "center", padding: "48px 0", color: "var(--text2)" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🍽️</div>
              <div>Bir fotoğraf yükle ya da sesli komut ver</div>
            </div>
          )}

          {loading && (
            <div style={{ textAlign: "center", padding: "48px 0" }}>
              <div className="spinner" style={{ width: 36, height: 36, margin: "0 auto 16px" }} />
              <div style={{ color: "var(--text2)", fontSize: 14 }}>Model analiz ediyor...</div>
            </div>
          )}

          {result && !loading && (
            <div className="result-card">
              <div className="result-food">{result.name}</div>
              <div className="result-confidence">✓ %{result.confidence} güven skoru · EfficientNetB0</div>

              {result.analysisType === "image" && (
  <div style={{ marginTop: 8, fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>
    <div>Model tahmini: <strong>{result.rawPrediction || result.predictedFood}</strong></div>
    <div>Eşleşen besin: <strong>{result.name}</strong></div>
    <div>Kaynak: <strong>{result.source}</strong></div>
  </div>
)}
{result.analysisType === "image" && result.topPredictions?.length > 0 && (
  <div style={{ marginTop: 12 }}>
    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>
      Alternatif Tahminler
    </div>

    {result.topPredictions.map((item, index) => (
      <div
        key={index}
         onClick={() => handleSelectPrediction(item.name)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13,
          padding: "6px 0",
          borderBottom: "1px solid var(--border)",
          color: "var(--text2)",
        }}
      >
        <span>
          {index + 1}. {item.name}
        </span>
        <strong>%{Math.round((item.confidence || 0) * 100)}</strong>
      </div>
    ))}
  </div>
)}
{result.analysisType === "manual" && (
  <div style={{ marginTop: 8, fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>
    <div>Aranan besin: <strong>{searchQuery}</strong></div>
    <div>Eşleşen besin: <strong>{result.name}</strong></div>
    <div>Kaynak: <strong>{result.source}</strong></div>
  </div>
)}
              <div className="result-macros">
                {[
                  { label: "Kalori", val: result.cal, unit: "kcal" },
                  { label: "Protein", val: result.protein, unit: "g" },
                  { label: "Karbonhidrat", val: result.carbs, unit: "g" },
                  { label: "Yağ", val: result.fat, unit: "g" },
                ].map((m) => (
                  <div className="result-macro" key={m.label}>
                    <div className="result-macro-val">{m.val}<span style={{ fontSize: 12 }}>{m.unit}</span></div>
                    <div className="result-macro-label">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="divider" />

              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={handleSave}>
                  ✓ Kayda Ekle
                </button>
                <button className="btn btn-ghost" onClick={() => {
  setResult(null);
  setPreview(null);
  setSelectedFile(null);
  setSearchQuery("");
}}>
                  ✕
                </button>
              </div>
            </div>
          )}


        </div>
      </div>

      {toast && (
        <div className="toast">✅ Besin kaydına eklendi!</div>
      )}
    </div>
  );
}

export default FoodAnalysis;