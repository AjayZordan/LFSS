# 🌾 Local Farmer Support System

**Multilingual Agricultural Advisory Platform**

A responsive web application that delivers hyper-local, real-time crop recommendations to rural farmers using GPS-based geolocation and live weather data — accessible across multiple languages with zero-page-reload switching.

![Angular](https://img.shields.io/badge/-Angular-DD0031?style=flat-square&logo=angular&logoColor=white)
![Node.js](https://img.shields.io/badge/-Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/-Express-000000?style=flat-square&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/-MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white)
![OpenWeather](https://img.shields.io/badge/-OpenWeather%20API-EB6E4B?style=flat-square)

---

## 📌 Problem

Many rural farmers lack easy access to localized, real-time agricultural guidance due to language barriers and limited digital infrastructure.

## 💡 Solution

This platform bridges that gap by combining geolocation, live weather data, and multilingual support to deliver crop recommendations that are immediately relevant to a farmer's specific location and language.

## ✨ Key Features

- **GPS-Based Geolocation** — Automatically detects farmer location for hyper-local advisory content
- **Live Weather Integration** — Uses the OpenWeather API to factor real-time conditions into crop recommendations
- **Multilingual Support** — Full UI translation with instant switching, zero page reload
- **Localized Number Systems** — Adapts numeric formats for regional readability
- **Normalized Database Schema** — Structured MySQL backend for scalable data management
- **RESTful API Architecture** — Clean separation between Angular frontend and Express.js backend

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Angular |
| Backend | Node.js, Express.js |
| Database | MySQL |
| External API | OpenWeather API |

## 🚀 Getting Started

### Prerequisites
- Node.js 16+, Angular CLI, MySQL 8.0+, OpenWeather API key

### Installation

```bash
git clone https://github.com/AjayZordan/LFSS.git
cd LFSS

# Backend
cd farmer-backend
npm install
node server.js

# Frontend
cd ../farmer-frontend
npm install
ng serve
```

> Note: You'll need to add your own OpenWeather API key in `farmer-frontend/src/environments/environment.ts` and `environment.prod.ts` before running.

## 👤 Author

**R. Ajay Kumar**
[LinkedIn](https://linkedin.com/in/ajaykumar-secdev) · ajaykumar040702@gmail.com
