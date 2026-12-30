# PetCare Connect — Final Submission Source Code

- **Student:** Mustafa Akgün
- **Student ID:** 220444902
- **Course:** Human-Computer Interaction (HCI) — Department of Computer Engineering, UTAA
- **Live Web Application:** https://synthelm.com/petcare
- **Live 5-Slide Presentation:** https://synthelm.com/petcare/presentation

---

## 1. Project Overview
PetCare Connect is a single-screen, usability-focused web application that unifies five core pet care workflows—**Hotel & Sitter**, **Ask a Vet**, **Pet Taxi**, **Needs & Listings**, and **Digital Pet ID**—around a persistent one-click Emergency SOS bar.

### Folder Contents
- `frontend/` — Original Next.js 15 + React 19 + TypeScript + Tailwind CSS front-end source files (`src/app/page.tsx`, `src/app/presentation/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, and configuration files).
- `backend/` — Optional FastAPI + SQLModel + SQLite REST API (`main.py`, `models.py`, `requirements.txt`) for full database persistence.

---

## 2. Dependencies
- **Front-End (Required):** Node.js `>= 20.x` and `npm`
  - Core packages: `next ^15.1.6`, `react ^19.0.0`, `react-dom ^19.0.0`, `tailwindcss ^3.4.17`, `typescript ^5.7.3`
- **Back-End (Optional — for SQLite persistence):** Python `>= 3.11`
  - Core packages: `fastapi == 0.115.0`, `uvicorn[standard] == 0.30.6`, `sqlmodel == 0.0.22`

---

## 3. How to Run the Interface

### Option A: Front-End Only (Fastest — Standalone Demo Mode)
The front-end includes built-in demo seed data and automatic fallback handling, so all three demonstration tasks work immediately even without running the Python backend:

```bash
cd frontend
npm install
npm run dev
```

Open in your browser:
- **Main Application:** http://localhost:3000
- **5-Slide Presentation:** http://localhost:3000/presentation

### Option B: Full-Stack Mode (Front-End + FastAPI SQLite Backend)
To persist reservations, vet questions, and taxi rides across page reloads:

**Terminal 1 (Backend API):**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate   # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
API documentation will be available at http://localhost:8000/docs.

**Terminal 2 (Frontend UI):**
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:3000 (the frontend automatically connects to `http://localhost:8000/api` by default).

### Production Build Check
```bash
cd frontend
npm run build
npm run start
```

---

## 4. Three Tasks to Demonstrate
1. **Task 1 — One-Click Emergency Escalation (Fitts's Law):**
   Click the red **`🚨 ACİL NÖBETÇİ VET & AMBULANS`** button in the sticky header from any tab. Observe the instant confirmation banner (clinic name, 4-minute ETA, Digital Vaccine Card shared) and verify the new emergency ride under the **`🚐 Pet Taksi`** tab.
2. **Task 2 — Filtered Boarding + Cross-Module Pet Taxi Sync (Efficiency):**
   On **`🏨 Otel & Bakıcı`**, select **`Sadece Bireysel Ev Sahipleri`**, enable **`Evde Başka Hayvan Olmasın`**, set nights to `3`, keep **`🚐 Evden Alıp Bırakacak Pet Taksi Ekle (+350 TL)`** checked, and click **`Güvenli Havuz ile Rezerve Et`**. Verify the escrow booking confirmation and the automatically scheduled transfer in **`🚐 Pet Taksi`**.
3. **Task 3 — Verified Vet Consultation & Instant Pet Taxi Fare (Conversing & Learnability):**
   Open **`🩺 Veterinere Sor`**, type a symptom, and click **`Soruyu Gönder`** to see the question added with the active pet's Digital ID context. Then open **`🚐 Pet Taksi`**, adjust the distance field to observe live fare recalculation (`120 + km × 35 TL`), and click **`Güvenli Nakil Aracı Çağır`**.

---

## 5. Simulated Functionality Disclosure
Because this is an academic HCI prototype, the following external integrations are simulated:
- **Emergency Dispatch & Live GPS:** Clicking the SOS button or calling a Pet Taxi creates a real database record (or local state entry in standalone mode), while ambulance routing, GPS coordinates, and 4-minute ETA are simulated.
- **Escrow Payment Hold (`Güvenli Havuz`):** Boarding reservations calculate exact totals (`price_per_night × nights + taxi_fee`) and record an escrow status without charging a real payment gateway.
- **Veterinarian Pool Auto-Response:** New questions submitted in *Ask a Vet* receive an immediate pool acknowledgment (`~10 min` response estimate) alongside pre-seeded verified veterinarian Q&A examples.
- **Community Contact Action:** Clicking *İncele* on the *Needs & Listings* board triggers a simulated contact/order confirmation dialog.
- **Offline Fallback:** If the FastAPI server is not running on port `8000`, `page.tsx` gracefully falls back to seeded client-side state so interactive evaluation never fails.
