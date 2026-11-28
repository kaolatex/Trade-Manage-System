# 📈 TradeManageSystem (TMS) — ระบบบริหารจัดการพอร์ตการเทรดและศูนย์ควบคุมบอทอัตโนมัติ
### Multi-Account Portfolio Analytics & Algorithmic Trading Terminal (MetaTrader 5 × Supabase Cloud)

[![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python_FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![MetaTrader 5](https://img.shields.io/badge/MetaTrader_5_/_MQL5-2563EB?style=for-the-badge&logo=metatrader5&logoColor=white)](https://www.metatrader5.com/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## 1. ภาพรวมโปรเจกต์และบริบทการใช้งานจริง (Project Overview & Real-World Usage)

**TradeManageSystem (TMS)** คือระบบบริหารจัดการพอร์ตการเทรดและศูนย์ควบคุมบอทเทรดอัตโนมัติแบบ Full-Stack ที่พัฒนาขึ้นเพื่อเชื่อมต่อ **MetaTrader 5 (HFM Broker)** เข้ากับเว็บแดชบอร์ดบนคลาวด์ (**Supabase + Next.js**) สำหรับติดตามสถานะพอร์ต วิเคราะห์สถิติการเทรดเชิงลึก จดบันทึก Trade Journal และสั่งควบคุมบอทเทรดอัตโนมัติได้จากทุกอุปกรณ์แบบ Real-time

- 📦 **Source Code:** [https://github.com/kaolatex/Trade-Manage-System](https://github.com/kaolatex/Trade-Manage-System)
- ⚙️ **Deployment Platform:** Vercel (`tms-web`) + Local Windows Bridge (`tms-bot`) + MetaTrader 5 (`TMS_Quantum_EA`)

> **🔒 หมายเหตุสำหรับผู้ตรวจ Portfolio (Private Live Production Notice):**  
> ระบบนี้ถูก **นำไปใช้งานจริงกับพอร์ตการเทรดส่วนตัวของผู้พัฒนาอยู่ทุกวัน** จึงไม่ได้เปิด Public Demo URL แบบสาธารณะเพื่อความปลอดภัยของเงินทุนและข้อมูลทางการเงิน โดยตัวระบบป้องกันการเข้าถึงด้วย **2-Layer Security (Supabase Auth + Server-Side Quick PIN)** และ **Strict Row Level Security (RLS)** ที่บล็อกการเข้าถึงจากผู้ใช้ที่ไม่ได้ยืนยันตัวตน (`anon`) ทั้งหมด

### ขอบเขตฟีเจอร์หลักของระบบ
- **Multi-Account & Hard Separation:** สลับดูพอร์ตได้ทั้งรายบัญชี MT5 หรือดูภาพรวมทุกบัญชี (*All Accounts Overview*) พร้อมแยกมุมมองและสถิติขาดจากกัน 3 โหมด ได้แก่ **Combined (รวมทั้งหมด)**, **Manual Only (เฉพาะไม้กดมือ)** และ **Bot Only (เฉพาะไม้บอท)**
- **Real-time Portfolio Overview:** แสดง Balance, Equity, Floating P&L (ทั้งจำนวนเงินและ %), Free Margin และ Margin Level แบบเรียลไทม์
- **Performance & Session Analytics:** คำนวณตัวชี้วัดสำคัญอัตโนมัติ ได้แก่ **Win Rate (%)**, **Profit Factor**, **Average Risk:Reward (Avg RR)**, **Max Drawdown (%)** และแยกประสิทธิภาพการทำกำไรตามรอบตลาดโลก (**Asian / London / New York Session**) พร้อมแสดงสถานะตลาดที่กำลังเปิด (Live Session)
- **Equity Curve Trajectory:** กราฟ Area Chart (Recharts) แสดงเส้นทางเติบโตของ Equity พร้อม % Growth และ Net Gain แยกเส้นได้ระหว่าง Manual, Bot และ Combined
- **Smart Trade Journal & Bot Ledger:** ซิงค์ประวัติการเทรดย้อนหลัง 90 วันจาก MT5 อัตโนมัติ แยกตารางระหว่าง **Manual Journal** (ติดแท็ก `setup_tag`, บันทึกสภาวะอารมณ์ `emotion_state` และ `user_note` โดยไม่ถูกระบบซิงค์เขียนทับ) และ **Bot Ledger** (บันทึก `audit_note` จากระบบบอท)
- **Algorithmic Bot Control Center & Live Terminal:** หน้าจอควบคุมบอทระยะไกล (`Start / Stop`, `Test Order`, `Panic Close`), ตั้งค่าพารามิเตอร์กลยุทธ์/Risk Guard/Layering/Basket และดู Live Terminal Log แบบ Real-time
- **Bilingual UI (TH / EN):** สลับภาษาไทยและภาษาอังกฤษได้ทันทีทุกหน้าจอ

---

## 2. สถาปัตยกรรมระบบและจุดเด่นทางเทคนิค (Architecture & Technical Highlights)

### 2.1 Tech Stack ที่เลือกใช้

| เลเยอร์ | เทคโนโลยีที่ใช้งาน | บทบาทหน้าที่ในระบบ |
| :--- | :--- | :--- |
| **Web Frontend & Visualization** | Next.js 15 (App Router), React 19, TypeScript 5, Tailwind CSS v4, Recharts, Lucide React | แดชบอร์ดวิเคราะห์พอร์ต, กราฟ Equity, Trade Journal และศูนย์ควบคุมบอท (รองรับ Responsive + Dark Mode) |
| **Local Sync Bridge & Engine** | Python, FastAPI, Uvicorn, Pydantic, `MetaTrader5` API, `supabase-py` | สะพานเชื่อม MT5 บนเครื่อง Windows เพื่อดึงสถานะบัญชี/ออเดอร์/ประวัติ 90 วัน และรับคำสั่ง Remote Command |
| **Algorithmic Trading EA** | Native MQL5 (`TMS_Quantum_EA.mq5`) | Expert Advisor ที่รันตรงบน MetaTrader 5 สำหรับส่งคำสั่งเทรด จัดการ Risk Guard, Break-Even และ Basket Close |
| **Cloud Database & Realtime** | Supabase (PostgreSQL, Realtime Replication, Supabase Auth) | เก็บข้อมูลบัญชี, Active Positions, Trade Journal, Bot Configs, Remote Commands และ Stream Logs แบบ Real-time |
| **Security & Hosting** | Next.js Server Route Handlers (`crypto.timingSafeEqual`), Supabase RLS, Vercel | ยืนยันตัวตน 2 ชั้น, ตรวจ PIN ฝั่ง Server เท่านั้น, บล็อกสิทธิ์ `anon` และ Deploy หน้าเว็บผ่าน Vercel |

### 2.2 โครงสร้างโฟลเดอร์ (Repository Structure)

```text
Trade-Manage-System/
├── supabase_schema.sql              # PostgreSQL Schema (6 ตาราง), Indexes, Strict RLS & Realtime Replication
├── tms-web/                         # Web Dashboard (Next.js 15 App Router, Tailwind CSS v4, Recharts)
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx             # หน้า Portfolio Analytics (Overview, Equity Curve, Session Stats, Journal)
│   │   │   ├── bot-system/          # ศูนย์ควบคุมบอท, Risk Guard, Parameter Studio และ Live Terminal
│   │   │   └── api/auth/verify-pin/ # Server-only API Route สำหรับตรวจ Quick PIN ด้วย timingSafeEqual
│   │   ├── components/
│   │   │   ├── auth/                # ระบบล็อกอิน 2 ชั้น (AuthGate + ChangePinModal + 15-min Auto-Lock)
│   │   │   ├── portfolio/           # Overview Cards, Equity Chart, Session Stats, Manual Journal, Bot Ledger
│   │   │   ├── bot/                 # Environment Banner, Risk Guard, Strategy Config, Panic Modal, Terminal
│   │   │   └── layout/ & ui/        # App Shell, Multi-Account Switcher, Modals, Reusable UI Components
│   │   ├── context/                 # React Context (Trading State & Language TH/EN State)
│   │   └── lib/                     # Calculation Engine, Universal Symbol Spec Resolver, Supabase Client
│   ├── .env.example                 # ตัวอย่าง Environment Variables ฝั่งเว็บ (รวม TMS_QUICK_PIN)
│   └── package.json
└── tms-bot/                         # Local Python MT5 Sync Bridge & Execution Service
    ├── sync_service.py              # FastAPI Service (Port 8000) ซิงค์ MT5 <-> Supabase Cloud
    ├── strategy_engine.py           # Quant Strategy Engine & Market Filtering
    ├── order_executor.py            # ตัวจัดการส่งคำสั่งและปิดออเดอร์ไปยัง MT5
    ├── mql5/                        # Native MQL5 Expert Advisor (TMS_Quantum_EA.mq5) & Config
    ├── requirements.txt             # Python Dependencies
    └── .env.example                 # ตัวอย่าง Environment Variables ฝั่ง Bot
```

### 2.3 จุดเด่นทางวิศวกรรมซอฟต์แวร์และการแก้ปัญหาเชิงเทคนิค

#### 1) สถาปัตยกรรม Hybrid Cloud–Local Bridge (`MT5 ↔ FastAPI ↔ Supabase ↔ Next.js`)
เนื่องจาก **MetaTrader 5 Python API** รองรับการทำงานเฉพาะบนเครื่อง Windows ที่มีโปรแกรม MT5 เปิดอยู่เท่านั้น ระบบจึงถูกออกแบบเป็นสถาปัตยกรรมแบบ **Hybrid Cloud–Local Bridge**:
- **เมื่อเครื่องเปิดรัน Bridge (`tms-bot`):** `sync_service.py` จะซิงค์สถานะบัญชี, ออเดอร์ที่ถืออยู่ (`tms_active_positions`), ประวัติการเทรด 90 วัน (`tms_trade_journal`) และสตรีม Log (`tms_bot_logs`) ขึ้น Supabase พร้อมคอยรับคำสั่งจากคิว `tms_remote_commands` (`START_BOT`, `STOP_BOT`, `TEST_BOT_ORDER`, `PANIC_CLOSE_BOT`)
- **เมื่อเปิดดูจากมือถือหรือนอกสถานที่ (`tms-web`):** หน้าเว็บรับข้อมูลผ่าน **Supabase Realtime Replication** ทำให้ติดตามพอร์ต จดบันทึก Journal หรือสั่งปิดออเดอร์ฉุกเฉินได้จากทุกที่โดยไม่ต้องเปิดพอร์ตคอมพิวเตอร์บ้านออกสู่อินเทอร์เน็ตโดยตรง

#### 2) การแยกข้อมูล Manual vs Bot แบบเด็ดขาด (Hard Separation)
ปัญหาคลาสสิกของเทรดเดอร์ที่ทั้งเทรดมือและรันบอทในพอร์ตเดียวกันคือ **สถิติปนกันจนวัดผลไม่ได้** ระบบจึงแยก `execution_type` (`MANUAL` / `BOT`) ตั้งแต่ระดับ Database Schema ไปจนถึงหน้า Dashboard ทำให้สามารถคำนวณ **Win Rate, Profit Factor, Avg RR, Max Drawdown, Session Breakdown และ Equity Curve** แยกกันได้อย่างแม่นยำ

#### 3) Non-Destructive Trade Journal Sync
ตาราง `tms_trade_journal` ออกแบบให้แยกคอลัมน์ข้อมูลจากโบรกเกอร์ (`ticket`, `entry_price`, `exit_price`, `net_pnl`, `close_time`) ออกจากคอลัมน์บันทึกส่วนตัวของเทรดเดอร์ (`setup_tag`, `emotion_state`, `user_note`) เพื่อรับประกันว่าการซิงค์อัตโนมัติทุกๆ รอบจะ **ไม่เขียนทับบันทึกการเทรด** ที่จดไว้ก่อนหน้า

#### 4) Universal Symbol Spec Resolver & Real-Time Calculation Engine
ใน `tms-web/src/lib/market.ts` ออกแบบตัวแปลงสัญลักษณ์สินทรัพย์แบบยืดหยุ่น (`getSymbolSpec`) ที่รองรับชื่อคู่เงิน/สินทรัพย์ที่มี Prefix หรือ Suffix ต่างกันในแต่ละโบรกเกอร์ (เช่น `#BTCUSD`, `BTCUSD.m`, `XAUUSD.h`, `EURUSD`, `GBPUSD`) เพื่อคำนวณ P&L, Margin, Free Margin, Margin Level และ Session Stats ได้แม่นยำโดยไม่เกิด Crash

#### 5) สถาปัตยกรรมความปลอดภัยหลายชั้น (Defense-in-Depth Security)
เนื่องจากระบบเชื่อมกับพอร์ตเทรดจริงและมีคำสั่งอันตรายอย่าง `PANIC_CLOSE_BOT` จึงออกแบบมาตรการป้องกันครบทุกชั้น:
- **Zero-Leak MT5 Credentials:** รหัสผ่านบัญชี MT5 ถูกเก็บไว้เฉพาะในไฟล์ `local_credentials.json` บนเครื่องผู้ใช้เท่านั้น (ถูกบล็อกใน `.gitignore`) ไม่เคยถูกส่งขึ้น Supabase Cloud หรือ GitHub
- **2-Layer Web Authentication:** ชั้นแรกยืนยันตัวตนด้วย **Supabase Auth** (Email/Password ไม่มีหน้าสมัครสมาชิกสาธารณะ) และชั้นที่สองล็อกด้วย **Quick PIN 6 หลัก** พร้อมระบบ **Inactivity Auto-Lock 15 นาที**
- **Server-Side PIN Verification:** การตรวจรหัส PIN ทำงานผ่าน Next.js Server API Route (`/api/auth/verify-pin`) ที่อ่านค่าจาก Server-Only Env (`TMS_QUICK_PIN`) และเปรียบเทียบด้วย `crypto.timingSafeEqual` (Fail-Closed หากไม่ได้ตั้งค่า Env) ทำให้ไม่มีรหัส PIN ฝังอยู่ในโค้ดหรือ JS Bundle ฝั่ง Browser
- **Strict Supabase RLS:** เปิดใช้ Row Level Security ครบทั้ง 6 ตาราง โดยอนุญาตสิทธิ์เฉพาะ `authenticated` (ผู้ใช้ที่ล็อกอินแล้ว) และ `service_role` (Python Bot) เท่านั้น — **บล็อกสิทธิ์ `anon` ทั้งหมด 100%**

---

## 3. บทเรียนจากการใช้งานจริงและการออกแบบเชิงวิศวกรรม (Real-World Engineering Reflections)

การสร้างเครื่องมือทางการเงินที่ **ตัวเองต้องใช้งานจริงทุกวัน** ให้บทเรียนเชิงวิศวกรรมที่ต่างจากการทำโปรเจกต์ทดลองทั่วไปอย่างชัดเจน:

1. **ความถูกต้องของสถิติต้องเริ่มจากการแยกแหล่งที่มาของออเดอร์ (Clean Data → Honest Edge):**
   ในช่วงแรกของการเทรด เมื่อรวมออเดอร์ที่กดมือเองเข้ากับออเดอร์ที่บอทยิง ทำให้ไม่สามารถวิเคราะห์ได้ว่ากำไรหรือขาดทุนเกิดจากวินัยของคนหรือจากพารามิเตอร์ของบอท การบังคับทำ **Hard Separation (`MANUAL` vs `BOT`)** ตั้งแต่ระดับ Schema ช่วยให้วัดประสิทธิภาพทั้งสองฝั่งได้ตรงไปตรงมา
2. **Security-First สำหรับระบบที่มีผลกระทบต่อเงินทุนจริง:**
   การตรวจสอบระบบย้อนหลัง (Security Audit) ทำให้เห็นชัดเจนว่าระบบที่มี Remote Command (`PANIC_CLOSE_BOT`) ห้ามเปิด RLS ให้ `anon` และห้ามเก็บรหัส PIN ไว้ฝั่ง Client เด็ดขาด การย้ายการตรวจ PIN มาไว้ฝั่ง Server (`TMS_QUICK_PIN` + `timingSafeEqual`) และการเปลี่ยน Python Bot มาใช้ `service_role` secret key เพื่อปิดสิทธิ์ `anon` ใน Supabase คือมาตรฐานขั้นต่ำที่ระบบการเงินจริงต้องมี
3. **ออกแบบให้ทนทานต่อความไม่แน่นอนของสภาพแวดล้อมจริง (Resilience):**
   ทั้งเรื่องชื่อ Symbol ของแต่ละโบรกเกอร์ที่ไม่เหมือนกัน (เช่น `#BTCUSD` vs `BTCUSD`), การที่คอมพิวเตอร์บ้านอาจไม่ได้เปิดตลอดเวลา (จึงต้องใช้ Hybrid Cloud Cache บน Supabase), และการแยกไฟล์ Runtime/Telemetry ออกจาก Git เพื่อป้องกันข้อมูลการเทรดส่วนตัวหลุดขึ้น Repository

---

## 4. วิธีการติดตั้งและรันโปรเจกต์บนเครื่อง (Getting Started)

### ข้อกำหนดเบื้องต้น (Prerequisites)
- **Node.js** เวอร์ชัน `20.x` ขึ้นไป และ `npm`
- **Python** เวอร์ชัน `3.10 – 3.12` (บน Windows สำหรับใช้งานไลบรารี `MetaTrader5`)
- โปรแกรม **MetaTrader 5** ที่ล็อกอินบัญชีโบรกเกอร์เรียบร้อยแล้ว
- บัญชีและโปรเจกต์ **Supabase** (PostgreSQL + Auth + Realtime)

### ขั้นตอนการติดตั้ง

#### 1. Clone Repository
```bash
git clone https://github.com/kaolatex/Trade-Manage-System.git
cd Trade-Manage-System
```

#### 2. ตั้งค่าฐานข้อมูลบน Supabase Cloud
1. เปิด **Supabase Dashboard → SQL Editor → New Query**
2. คัดลอกเนื้อหาทั้งหมดในไฟล์ [`supabase_schema.sql`](./supabase_schema.sql) ไปวางแล้วกด **Run** (สร้างครบทั้ง 6 ตาราง, Indexes, Strict RLS Policies และเปิด Realtime Replication)
3. สร้างบัญชีผู้ใช้ส่วนตัวในเมนู **Authentication → Users** สำหรับใช้ล็อกอินเข้าหน้าแดชบอร์ด

#### 3. ตั้งค่าและรัน Frontend (`tms-web`)
```bash
cd tms-web
cp .env.example .env.local
```
แก้ไขไฟล์ `tms-web/.env.local` โดยกรอกค่าการเชื่อมต่อ Supabase และตั้งรหัส PIN 6 หลักฝั่ง Server:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SYNC_SERVICE_URL=http://localhost:8000
TMS_QUICK_PIN=123456
```
จากนั้นติดตั้ง Dependencies และรัน Development Server:
```bash
npm install
npm run dev
```
เปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

#### 4. ตั้งค่าและรัน Local MT5 Sync Bridge (`tms-bot`)
```bash
cd ../tms-bot
cp .env.example .env
```
แก้ไขไฟล์ `tms-bot/.env` โดยใช้ **Supabase Secret Key (`service_role` / `sb_secret_...`)** เนื่องจากสิทธิ์ `anon` ถูกปิดไว้ตามนโยบาย RLS:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-service-role-or-secret-key
PORT=8000
SYNC_INTERVAL_SECONDS=10
```
ติดตั้ง Dependencies และรันบริการ Sync Bridge:
```bash
pip install -r requirements.txt
python -m uvicorn sync_service:app --port 8000 --host 127.0.0.1
```

#### 5. การ Deploy ขึ้น Vercel (`tms-web`)
1. Import Repository `kaolatex/Trade-Manage-System` เข้าสู่ **[Vercel](https://vercel.com)**
2. ตั้งค่า **Root Directory** เป็น **`tms-web`** และ Framework Preset เป็น `Next.js`
3. เพิ่ม Environment Variables ใน Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `TMS_QUICK_PIN` *(Server-only 6-digit PIN)*
4. กด **Deploy**

---

## 📸 ภาพหน้าจอระบบ (Screenshots)

> *พื้นที่สำหรับแนบภาพหน้าจอระบบจริง (แนะนำให้เบลอเลขบัญชี/ยอดเงินจริงก่อนอัปโหลด และเก็บภาพไว้ในโฟลเดอร์ `tms-web/public/screenshots/`)*

| Portfolio Overview & Equity Trajectory | Session Analytics & Performance Metrics |
| :---: | :---: |
| ![Portfolio Overview](./tms-web/public/screenshots/portfolio-overview.png) | ![Session Stats](./tms-web/public/screenshots/session-stats.png) |
| *ภาพรวมพอร์ตและกราฟ Equity แยกโหมด Combined / Manual / Bot* | *สถิติ Win Rate, Profit Factor, Avg RR และผลกำไรแยกตาม Session* |

| Smart Trade Journal & Bot Ledger | Bot Control Center & Live Terminal |
| :---: | :---: |
| ![Trade Journal](./tms-web/public/screenshots/trade-journal.png) | ![Bot Control Center](./tms-web/public/screenshots/bot-control.png) |
| *ตารางบันทึกการเทรดแยก Manual Journal และ Bot Ledger* | *หน้าจอควบคุมบอท, Risk Guard และ Live Execution Terminal* |

---

<p align="center">
  พัฒนาโดย <a href="https://github.com/kaolatex">@kaolatex</a> 📈
</p>
