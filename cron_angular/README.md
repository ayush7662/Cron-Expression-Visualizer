# Cron Expression Visualizer & Recurrence Pattern Generator

This Angular application is a small tool to help developers and product owners **understand and describe recurring schedules**.

It contains two main parts:

1. **Cron Expression Evaluator** – parses a 6‑field cron expression (`seconds minutes hours day month dayOfWeek`), displays each field separately, and highlights fields that are explicitly set (not `*`).  
2. **Recurrence Pattern Generator** – lets the user define a schedule in Daily/Weekly/Monthly terms and generates a short, human‑readable description (for example: `Runs every week on Monday and Friday at 08:30.`).

---

## Getting started

```bash
cd cron_angular
npm install
npm start
```

Then open your browser at `http://localhost:4200/`.

---

## Features

### 1. Cron Expression Evaluator

- Accepts a single 6‑part cron expression in one input field.  
- Trims extra spaces and splits on whitespace, so inputs like  
  `0 15 12 1 JAN MON` and `   0   15  12   1   JAN   MON   ` are both valid.  
- If there are **exactly 6 parts**, they are mapped to:
  - Seconds
  - Minutes
  - Hours
  - Day of month
  - Month
  - Day of week
- Each field shows its current value; a field is marked as **“(active)”** when its value is not `*`.  
- If the expression is empty or does not contain 6 parts, all fields are reset to `*` with no active flags.

### 2. Recurrence Pattern Generator

- **Pattern selector** – dropdown with `Daily`, `Weekly`, and `Monthly`.  
- **Time input** – used by all three patterns.  
- **Weekly pattern**
  - Checkbox list of weekdays (Monday–Sunday).
  - If some days are selected → description like  
    `Runs every week on Monday, Wednesday at 09:30.`
  - If no days are selected → fallback description like  
    `Runs every week at 18:30.`
- **Monthly pattern**
  - Dropdown for day of month (1–31).
  - Description like  
    `Runs every month on the 15th day at 10:00.`
  - Uses correct ordinal suffixes (1st, 2nd, 3rd, 11th, 21st, etc.).

All descriptions update **in real time** as the user changes pattern, time, days, or date.

---

## Project notes

- Built with **Angular standalone components** and **TypeScript**.
- Uses `FormsModule` for two‑way data binding with `ngModel`.
- UI styled to resemble a simple admin panel:
  - Black header bar with the title *Cron Expression Visualizer*.
  - Two card‑style sections for Part 1 and Part 2.

This project is suitable as a small utility inside a larger admin dashboard (for scheduled jobs, notifications, or reporting) or as a standalone learning tool for cron expressions and recurrence patterns.
