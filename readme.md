

# 🧠 AI-Powered Appointment Scheduler

This project is a backend service that parses **natural language or image-based appointment requests** and converts them into **structured scheduling data** using **OCR, AI-based entity extraction, normalization, guardrails, and confidence scoring**.

The system is designed to handle **noisy inputs**, **LLM failures**, and **ambiguity**, while always returning safe and explainable JSON responses.

---

## 🚀 Features

* ✅ Supports **text & image inputs**
* ✅ OCR using **Tesseract.js**
* ✅ AI-based entity extraction using **Gemini**
* ✅ **Fallback rule-based extraction** when AI is unavailable
* ✅ Date & time normalization to **Asia/Kolkata**
* ✅ Confidence scoring across pipeline stages
* ✅ Guardrails for ambiguous or incomplete inputs
* ✅ Production-style Express.js architecture
* ✅ Public demo via **ngrok**

---

## 🏗️ Architecture Overview

```
Client (Text / Image)
        |
        v
Express API
        |
        ├── OCR (Tesseract.js) [for images]
        ├── Entity Extraction (Gemini AI)
        │     └── Fallback Regex Extractor
        ├── Normalization (chrono-node + dayjs)
        ├── Guardrails & Validation
        └── Final Structured Appointment JSON
```

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **OCR:** tesseract.js
* **AI / NLP:** Google Gemini API
* **Date Parsing:** chrono-node
* **Timezone Handling:** dayjs
* **File Uploads:** multer
* **Deployment:** ngrok

---

## 📁 Project Structure

```
appointment-ai/
│
├── src/
│   ├── app.js
│   ├── routes/
│   │   └── parse.js
│   ├── services/
│   │   ├── ocr.service.js
│   │   ├── entity.service.js
│   │   ├── entity.fallback.js
│   │   ├── normalize.service.js
│   │   ├── department.service.js
│   │   └── guardrail.service.js
│
├── uploads/
├── .env
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/<your-username>/appointment-ai.git
cd appointment-ai
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Environment Variables

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

---

### 4️⃣ Run the Server

```bash
node src/app.js
```

Server will start at:

```
http://localhost:3000
```

---

## 🌐 Public Deployment (ngrok)

```bash
ngrok http 3000
```

Example public URL:

```
https://abcd123.ngrok-free.app
```

---

## 📡 API Usage

### Endpoint

```
POST /api/parse
```

---

### 🔹 Text Input Example

**Request**

```json
{
  "text": "Schedule cardiology appointment tomorrow at 10 am"
}
```

**Response**

```json
{
  "raw_text": "Schedule cardiology appointment tomorrow at 10 am",
  "appointment": {
    "department": "Cardiology",
    "date": "2026-01-09",
    "time": "10:00",
    "tz": "Asia/Kolkata"
  },
  "confidence": 0.78,
  "status": "ok"
}
```

---

### 🔹 Image Input Example (OCR)

* Method: `POST`
* Body → `form-data`
* Key: `file`
* Value: image file (jpg/png)

**Response**

```json
{
  "raw_text": "book dentst nxt friday @ 3 pm",
  "appointment": {
    "department": "Dentistry",
    "date": "2026-01-10",
    "time": "15:00",
    "tz": "Asia/Kolkata"
  },
  "confidence": 0.74,
  "status": "ok"
}
```

---

## 🛑 Guardrails (Ambiguity Handling)

### Example Input

```json
{
  "text": "Book appointment next week"
}
```

**Response**

```json
{
  "status": "needs_clarification",
  "message": "Missing department",
  "confidence": 0.32
}
```

---

## 📊 Confidence Scoring Logic

| Component             | Weight |
| --------------------- | ------ |
| OCR confidence        | 30%    |
| Entity extraction     | 40%    |
| Normalization success | 30%    |

This produces a **final reliability score** for each request.

---

## 🔄 AI Failure Handling

If Gemini API is unavailable (e.g., 503 overload):

* The system **retries once**
* Falls back to **deterministic regex-based extraction**
* Ensures API never crashes

---

## 🎥 Demo & Testing

* Tested via **Postman**
* Public demo exposed using **ngrok**
* Screen recording includes:

  * Text input
  * Image OCR
  * Ambiguous input handling
  * AI fallback behavior

## 👨‍💻 Author

**Mohd Amaan**


