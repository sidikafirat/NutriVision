# 🍽️ NutriVision - AI & IoT Based Smart Nutrition Analysis System

<div align="center">

![React](https://img.shields.io/badge/React-19-blue)
![NodeJS](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-success)
![Flask](https://img.shields.io/badge/Flask-AI%20Server-lightgrey)
![Python](https://img.shields.io/badge/Python-3.11-yellow)
![ESP32](https://img.shields.io/badge/ESP32-IoT-red)
![EfficientNetB0](https://img.shields.io/badge/EfficientNetB0-DeepLearning-purple)

AI-powered smart nutrition analysis and tracking platform developed as a Graduation Project.

</div>

---

# 📌 Project Overview

NutriVision is an AI-powered nutrition analysis and tracking system that combines **Deep Learning**, **Computer Vision**, **Web Technologies**, **Database Management**, and **Internet of Things (IoT)** into a single platform.

The system enables users to analyze foods using either food images or manual search, automatically calculates calorie and macronutrient values, stores daily nutrition records, and provides a personalized nutrition dashboard.

The project was developed as a senior graduation project in the Department of Electrical and Electronics Engineering.

---

# 🚀 Features

## 🤖 Artificial Intelligence

- EfficientNetB0 based food classification
- Food image recognition
- Transfer Learning
- Confidence score calculation
- Top prediction ranking

---

## 🍽 Food Analysis

- Image-based food recognition
- Manual food search
- Turkish food database
- USDA FoodData Central integration
- Automatic calorie calculation
- Protein calculation
- Carbohydrate calculation
- Fat calculation

---

## 📊 Dashboard

- Daily calorie tracking
- Weekly nutrition overview
- User nutrition history
- Goal monitoring

---

## 👤 User System

- User profile
- Daily calorie target
- Nutrition history
- Saved food logs

---

## 🌐 Backend

- REST API
- Express.js
- MongoDB
- Food logging
- AI service communication

---

## ⚙️ IoT Integration

- ESP32
- HX711
- Load Cell
- Automatic weight acquisition (under development)

---

# 🏗 System Architecture

```
                                                      User
                                      
                                                        │
                                      
                                                        ▼
                                      
                                              React Web Application
                                      
                                                        │
                                      
                                                        ▼
                                      
                                                Express REST API
                                      
                                                        │
                                      
                                            ┌───────────┴────────────┐
                                      
                                            ▼                        ▼
                                      
                                       Flask AI Server          MongoDB
                                      
                                            │
                                      
                                            ▼
                                      
                                       EfficientNetB0
                                      
                                            │
                                      
                                            ▼
                                      
                                       Prediction
                                      
                                            │
                                      
                                            ▼
                                      
                                      USDA + Local Turkish Database
                                      
                                            │
                                      
                                            ▼
                                      
                                      Calorie & Macro Calculation
                                      
                                            │
                                      
                                            ▼
                                      
                                            Dashboard
```

---

# 💻 Technologies

| Category | Technology |
|------------|----------------|
| Frontend | React |
| Backend | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| AI Server | Flask |
| AI Model | EfficientNetB0 |
| Programming | JavaScript, Python |
| IoT | ESP32 |
| Sensor | HX711 + Load Cell |

---

# 📁 Project Structure

```
NutriVision
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend
│   ├── controllers
│   │   ├── analyzeController.js
│   │   ├── logController.js
│   │   └── scaleController.js
│   │
│   ├── models
│   │   ├── FoodLog.js
│   │   └── User.js
│   │
│   ├── routes
│   │   ├── analyzeRoutes.js
│   │   ├── logRoutes.js
│   │   └── scaleRoutes.js
│   │
│   ├── services
│   │   ├── usdaService.js
│   │   ├── aiService.js
│   │   └── turkishFoods.js
│   │
│   ├── config
│   │   └── database.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── ai-model
│   ├── app.py
│   ├── predict.py
│   ├── train.py
│   ├── model
│   │   └── efficientnetb0_food101.keras
│   │
│   ├── uploads
│   ├── requirements.txt
│   └── food101_class_names.json
│
├── iot
│   ├── esp32
│   │   └── hx711_scale.ino
│   ├── circuit
│   │   └── wiring_diagram.png
│   └── README.md
│
├── docs
│   ├── screenshots
│   ├── poster
│   └── thesis
│
├── .gitignore
├── LICENSE
└── README.md
```

---

# 🧠 AI Model

The image classification model was trained using the Food-101 dataset with Transfer Learning.

Model

- EfficientNetB0

Dataset

- Food-101

Number of Classes

- 101

Training Method

- Transfer Learning

---

# 🥗 Food Databases

The system combines multiple nutrition sources.

- USDA FoodData Central
- Local Turkish Food Database

This hybrid approach allows recognition of both international and Turkish meals.

---

# 🌍 REST API

Example

```
POST /api/analyze
POST /api/analyze/manual
GET /api/logs
POST /api/logs
GET /api/scale/latest
```

---

# 📷 Screenshots

### Food Analysis

<img width="1913" height="906" alt="image" src="https://github.com/user-attachments/assets/76e99f84-8271-4bcb-87e6-164b27049462" />


---

### Dashboard

<img width="1917" height="914" alt="image" src="https://github.com/user-attachments/assets/f9720fbc-fb3c-4724-8191-0a77b411a0a5" />


---

### IoT Smart Scale

<table align="center">
<tr>
<td align="center">
<img src="https://github.com/user-attachments/assets/6f38cc0f-3460-4ca1-a75c-846f3fc7db41" width="420"><br>
<b>ESP32 & HX711 Smart Scale</b>
</td>

<td align="center">
<img src="https://github.com/user-attachments/assets/70d2cb34-191a-433b-bace-1e2c4e2fbd9c" width="420"><br>
<b>Hardware Prototype</b>
</td>
</tr>
</table>

---

### User Profile

<img width="1919" height="904" alt="image" src="https://github.com/user-attachments/assets/23f95a15-1ccd-468a-93ce-0c000344d38c" />


---

# 🎯 Future Improvements

- Mobile Application
- Real-time IoT Integration
- Barcode Scanner
- Meal Recommendation
- Nutrition Recommendation System
- Multi-food Detection
- Object Detection
- AI Portion Estimation

---

# 📚 Graduation Project

Department of Computer Engineering

Bursa Technical University

---

# 👨‍💻 Developer

**Sıdıka Firat**

Computer Engineering

Bursa Technical University

LinkedIn: https://www.linkedin.com/in/s%C4%B1d%C4%B1ka-firat-05ba42254/

GitHub: https://github.com/sidikafirat/

Email: fsidika1@gmail.com

---
