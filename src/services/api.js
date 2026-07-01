const API_BASE_URL = "http://localhost:5000/api";

export const analyzeManualFood = async (foodName, weight) => {
  const response = await fetch(`${API_BASE_URL}/analyze/manual`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ foodName, weight }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Analiz yapılamadı");
  }

  return response.json();
};

export const getFoodLogs = async () => {
  const response = await fetch(`${API_BASE_URL}/logs`);

  if (!response.ok) {
    throw new Error("Kayıtlar alınamadı");
  }

  return response.json();
};
export const getLatestScale = async () => {
  const response = await fetch(`${API_BASE_URL}/scale/latest`);

  if (!response.ok) {
    throw new Error("Tartı verisi alınamadı");
  }

  return response.json();
};

//otomatik besin backende kaydedilmesin diye

export const createFoodLog = async (logData) => {
  const response = await fetch(`${API_BASE_URL}/logs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(logData),
  });

  if (!response.ok) {
    throw new Error("Kayıt eklenemedi");
  }

  return response.json();
};

// ai model foto analizini fronta bağlama 
export const analyzeImageFood = async (imageFile, weight) => {
  const formData = new FormData();

  formData.append("image", imageFile);
  formData.append("weight", String(weight));

  const response = await fetch(`${API_BASE_URL}/analyze/image`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Fotoğraf analizi yapılamadı");
  }

  return response.json();
};

// her kullanıcı için profil bilgilerini alma ve güncelleme fonksiyonları ekleyelim
export const getProfile = async () => {
  const response = await fetch(`${API_BASE_URL}/profile`);

  if (!response.ok) {
    throw new Error("Profil bilgisi alınamadı");
  }

  return response.json();
};

export const saveProfile = async (profileData) => {
  const response = await fetch(`${API_BASE_URL}/profile`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(profileData),
  });

  if (!response.ok) {
    throw new Error("Profil kaydedilemedi");
  }

  return response.json();
};