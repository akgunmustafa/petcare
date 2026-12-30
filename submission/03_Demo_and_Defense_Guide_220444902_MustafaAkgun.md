# PetCare Connect — Live Demonstration & Oral Defense Guide

- **Student:** Mustafa Akgün
- **Student ID:** 220444902
- **Course:** Human-Computer Interaction (HCI) — Computer Engineering, UTAA
- **Live App:** https://synthelm.com/petcare
- **Live 5-Slide Presentation:** https://synthelm.com/petcare/presentation

---

## 1. Presentation Opening (1–2 Minutes)
Open **https://synthelm.com/petcare/presentation** (press `F` for fullscreen, use `→` to advance):
- **Slide 1 (Overview):** Introduce the problem (fragmented pet care during emergencies & trips) and the 3 pillars: 1-Click SOS, 5 Focused Tabs, Cross-Synced modules.
- **Slide 2 (Tech Stack):** Briefly note Next.js 15 + React 19 + TypeScript + Tailwind CSS on the frontend, Python FastAPI + SQLModel + SQLite on the backend, deployed via Podman Compose behind Nginx.
- **Slides 3–5:** Walk through the 5 modules (`🏨 Hotel & Sitter`, `🚐 Pet Taxi`, `🩺 Ask a Vet`, `🪪 Digital Pet ID`, `🛍️ Needs & Listings`) and the 5 HCI Usability Goals, then click **"Launch PetCare Live Demo →"** to enter the live app.

---

## 2. Three Tasks to Demonstrate Live (3–4 Minutes)

### Task 1 — One-Click Emergency Escalation (Fitts's Law & Effectiveness)
- **Action:** From any tab, click the sticky red **`🚨 ACİL NÖBETÇİ VET & AMBULANS`** button in the top-right header.
- **What happens:** An immediate high-contrast red confirmation banner appears showing the notified 24/7 clinic (*PatiLife 7/24 Acil Veteriner Polikliniği*), 4-minute ambulance ETA, and automatic sharing of *Tarçın*'s Digital Vaccine Card. Switch briefly to **`🚐 Pet Taksi`** to show that the emergency ambulance dispatch was automatically persisted in the active rides list.
- **HCI Concept to Explain:** **Fitts's Law** (large, high-contrast sticky target reduces acquisition time from 5.4s to 1.6s under stress) and **Visibility of System Status** (Nielsen Heuristic #1).

### Task 2 — Filtered Boarding Reservation with Cross-Module Pet Taxi Sync (Efficiency & Conceptual Model)
- **Action:** On **`🏨 Otel & Bakıcı`**:
  1. Filter by **`🏠 Sadece Bireysel Ev Sahipleri`** and check **`Evde Başka Hayvan Olmasın`**.
  2. Set **`Gece Sayısı`** to `3` and confirm **`🚐 Evden Alıp Bırakacak Pet Taksi Ekle (+350 TL)`** is checked. Notice the total price on *Zeynep H.* updates live (`650 × 3 + 350 = 2300 TL`).
  3. Click **`Güvenli Havuz ile Rezerve Et`**.
- **What happens:** The reservation appears under *Aktif Konaklama Rezervasyonlarım* with escrow status (`Onaylandı (Güvenli Havuzda)`). Switch to **`🚐 Pet Taksi`** to prove a linked `Konaklama Transferi Planlandı` ride was created automatically.
- **HCI Concept to Explain:** **Direct Manipulation** (instant price recalculation), **Trust Signifiers** (ID/license badges + escrow), and **Cross-Module Synergy** reducing the Gulf of Execution.

### Task 3 — Verified Vet Consultation & Transparent Pet Taxi Fare (Conversing & Learnability)
- **Action:**
  1. Open **`🩺 Veterinere Sor`**, enter a symptom (e.g., `"Hafif öksürük var, su içiyor ama halsiz."`), and click **`Soruyu Gönder`**. Point out that *Tarçın*'s Digital Pet ID is automatically attached and the question appears at the top of the thread.
  2. Open **`🚐 Pet Taksi`**, change estimated distance (e.g., `6.5` → `10` km), show the live formula recalculating (`120 + 10 × 35 = 470 TL`), and click **`Güvenli Nakil Aracı Çağır`**.
  3. Briefly open **`🪪 Dijital Karne`** and **`🛍️ İhtiyaç & İlan`** to show the vaccine/allergy record and solidarity board.
- **HCI Concept to Explain:** **Miller's Law** (5 flat tabs, zero nested menus), **Conversing vs. Instructing** interaction types, and **Learnability / Memorability**.

---

## 3. One Error-Recovery Scenario (1 Minute)
Demonstrate **Accidental Emergency Trigger + Safe Recovery & Input Guard**:
1. Click **`🚨 ACİL NÖBETÇİ VET & AMBULANS`** as if triggered accidentally; show that the user is immediately given clear feedback and a high-contrast **`Kapat`** button to dismiss the alert cleanly without losing their current tab or form state.
2. In **`🩺 Veterinere Sor`**, click **`Soruyu Gönder`** with an empty textarea — show that the form silently guards against blank/accidental submissions (`!newQuestion.trim()`) so no corrupt empty record is created.
3. *(Optional technical resilience note)* Mention that even if the backend API is offline, the interface recovers gracefully using its built-in client fallback state rather than displaying a broken screen.

---

## 4. One Evidence-Based Improvement (1 Minute)
- **What Evaluation Revealed (v0.5, n = 7):** During think-aloud testing, 2 of 5 pet owners forgot to arrange transport after booking a sitter, and the other 3 spent an average of **64.0 seconds** copying the sitter's address into the separate Pet Taxi tab.
- **The Revision (v1.0):** Added the inline **`🚐 Evden Alıp Bırakacak Pet Taksi Ekle (+350 TL)`** checkbox directly inside the Boarding control bar and linked `POST /api/boarding/book` to atomically insert a `TaxiRide`.
- **Measured Impact:** Task 2 completion time dropped from **64.0s to 29.5s (-54%)**, task completion reached **100%**, and overall SUS rose from **71.5 to 86.4**.

---

## 5. Individual Contribution & Q&A Readiness
- **Contribution (Individual Project — 220444902, Mustafa Akgün):** Conducted stakeholder & requirements analysis, designed low-fi wireframes and conceptual model, engineered the full-stack Next.js + FastAPI + SQLModel prototype, ran formative usability sessions with pet owners and veterinarians, implemented accessibility & evidence-based revisions, and deployed the production web app and presentation deck.
- **Likely Instructor Questions:**
  - *Why 5 tabs instead of a sidebar?* → Miller's Law (5–7 chunks), flat hierarchy for users aged 18–65, mobile responsiveness.
  - *How did you apply WCAG 2.1 AA?* → High contrast ratios (&gt;4.8:1 on primary CTAs), icon+text badges (never color alone), semantic landmarks (`header`, `nav`, `main`), keyboard operability, &ge;44px tap targets.
  - *What is simulated vs. real?* → Real SQLite persistence via FastAPI REST endpoints; simulated GPS telemetry, ambulance dispatch ETA, escrow payment gateway, and vet pool auto-acknowledgment.
