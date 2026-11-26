"use client";

import { useMemo, useState, type ReactNode } from "react";

type WidgetProps = { slug: string; locale: string };

function isKo(locale: string) {
  return locale.toLowerCase().startsWith("ko");
}

function t(locale: string, ko: string, en: string) {
  return isKo(locale) ? ko : en;
}

function num(value: string, fallback = 0) {
  const parsed = Number(value.replace(/,/g, "").trim());
  return Number.isFinite(parsed) ? parsed : fallback;
}

function usd(value: number, digits = 0) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Number.isFinite(value) ? value : 0);
}

async function copyValue(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const el = document.createElement("textarea");
  el.value = text;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  el.remove();
}

function CopyBtn({ value, locale }: { value: string; locale: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="button button-primary"
      disabled={!value}
      onClick={async () => {
        try {
          await copyValue(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? t(locale, "복사됨", "Copied") : t(locale, "결과 복사", "Copy result")}
    </button>
  );
}

function Frame({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="tool-widget" aria-labelledby="pro-tool-title">
      <header className="tool-widget__header">
        <h2 id="pro-tool-title">{title}</h2>
        <p>{description}</p>
      </header>
      <div className="tool-widget__body">{children}</div>
    </section>
  );
}

/* 1. Mortgage Calculator (PITI + PMI) */
function MortgageCalculator({ locale }: { locale: string }) {
  const [homePrice, setHomePrice] = useState("420000");
  const [downPayment, setDownPayment] = useState("84000");
  const [apr, setApr] = useState("6.5");
  const [years, setYears] = useState("30");
  const [annualTax, setAnnualTax] = useState("4800");
  const [annualIns, setAnnualIns] = useState("1500");
  const [hoa, setHoa] = useState("0");

  const price = Math.max(0, num(homePrice));
  const down = Math.min(price, Math.max(0, num(downPayment)));
  const loan = Math.max(0, price - down);
  const downPct = price > 0 ? (down / price) * 100 : 0;
  const r = Math.max(0, num(apr)) / 100 / 12;
  const n = Math.max(1, Math.round(num(years, 30) * 12));
  const pi = loan > 0
    ? r === 0
      ? loan / n
      : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    : 0;
  const monthlyTax = Math.max(0, num(annualTax)) / 12;
  const monthlyIns = Math.max(0, num(annualIns)) / 12;
  const monthlyHoa = Math.max(0, num(hoa));
  const monthlyPmi = downPct < 20 && loan > 0 ? (loan * 0.0055) / 12 : 0;
  const totalMonthly = pi + monthlyTax + monthlyIns + monthlyHoa + monthlyPmi;
  const totalInterest = Math.max(0, pi * n - loan);

  return (
    <Frame
      title={t(locale, "모기지 월 납입액 (PITI) 계산", "Monthly Mortgage Payment (PITI)")}
      description={t(locale, "계약금이 20% 미만이면 연 0.55% 기준 예상 PMI가 자동 포함됩니다.", "When down payment is under 20%, estimated PMI (~0.55%/yr) is included automatically.")}
    >
      <div className="tool-grid tool-grid--two">
        <label className="tool-field">
          <span>{t(locale, "주택 가격 ($)", "Home price ($)")}</span>
          <input inputMode="decimal" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, `계약금 ($ · ${downPct.toFixed(1)}%)`, `Down payment ($ · ${downPct.toFixed(1)}%)`)}</span>
          <input inputMode="decimal" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "고정 금리 (APR %)", "Interest rate (APR %)")}</span>
          <input inputMode="decimal" value={apr} onChange={(e) => setApr(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "상환 기간 (년)", "Loan term (years)")}</span>
          <select value={years} onChange={(e) => setYears(e.target.value)}>
            <option value="30">30 years</option>
            <option value="20">20 years</option>
            <option value="15">15 years</option>
            <option value="10">10 years</option>
          </select>
        </label>
        <label className="tool-field">
          <span>{t(locale, "연간 재산세 ($/년)", "Property tax ($/year)")}</span>
          <input inputMode="decimal" value={annualTax} onChange={(e) => setAnnualTax(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "연간 주택보험 ($/년)", "Home insurance ($/year)")}</span>
          <input inputMode="decimal" value={annualIns} onChange={(e) => setAnnualIns(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "월 HOA 관리비 ($/월)", "HOA dues ($/month)")}</span>
          <input inputMode="decimal" value={hoa} onChange={(e) => setHoa(e.target.value)} />
        </label>
      </div>

      <div className="tool-result" aria-live="polite">
        <div className="tool-result__primary">
          <span>{t(locale, "예상 월 총 납입액 (PITI)", "Estimated monthly payment")}</span>
          <strong>{usd(totalMonthly, 2)}</strong>
        </div>
        <dl className="tool-metrics">
          <div><dt>{t(locale, "원리금 (P&I)", "Principal & interest")}</dt><dd>{usd(pi, 2)}</dd></div>
          <div><dt>{t(locale, "월 재산세", "Property tax")}</dt><dd>{usd(monthlyTax, 2)}</dd></div>
          <div><dt>{t(locale, "월 보험 + HOA", "Insurance & HOA")}</dt><dd>{usd(monthlyIns + monthlyHoa, 2)}</dd></div>
          <div><dt>PMI</dt><dd>{monthlyPmi > 0 ? usd(monthlyPmi, 2) : "$0"}</dd></div>
          <div><dt>{t(locale, "대출 원금", "Loan amount")}</dt><dd>{usd(loan)}</dd></div>
          <div><dt>{t(locale, "총 이자 비용", "Total interest")}</dt><dd>{usd(totalInterest)}</dd></div>
        </dl>
      </div>
    </Frame>
  );
}

/* 2. Tip & Bill Split Calculator */
function TipCalculator({ locale }: { locale: string }) {
  const [bill, setBill] = useState("85.00");
  const [tipPct, setTipPct] = useState("20");
  const [people, setPeople] = useState("2");
  const [roundUp, setRoundUp] = useState(false);

  const amount = Math.max(0, num(bill));
  const pct = Math.max(0, num(tipPct));
  const splitCount = Math.max(1, Math.round(num(people, 1)));
  const rawTip = amount * (pct / 100);
  const rawTotal = amount + rawTip;
  const perPerson = roundUp ? Math.ceil(rawTotal / splitCount) : rawTotal / splitCount;
  const finalTotal = roundUp ? perPerson * splitCount : rawTotal;
  const finalTip = Math.max(0, finalTotal - amount);

  return (
    <Frame
      title={t(locale, "식당 팁 · 더치페이 계산", "Restaurant Tip & Bill Split")}
      description={t(locale, "자주 쓰는 미국 팁 비율을 버튼으로 바로 선택할 수 있습니다.", "Choose a standard tip preset or enter any custom percentage.")}
    >
      <div className="tool-actions" style={{ marginBottom: "0.75rem" }}>
        {["15", "18", "20", "22", "25"].map((preset) => (
          <button
            key={preset}
            type="button"
            className={tipPct === preset ? "button button-primary" : "button button-secondary"}
            onClick={() => setTipPct(preset)}
          >
            {preset}%
          </button>
        ))}
      </div>
      <div className="tool-grid tool-grid--three">
        <label className="tool-field">
          <span>{t(locale, "계산서 금액 ($)", "Bill amount ($)")}</span>
          <input inputMode="decimal" value={bill} onChange={(e) => setBill(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "팁 비율 (%)", "Tip (%)")}</span>
          <input inputMode="decimal" value={tipPct} onChange={(e) => setTipPct(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "인원수", "People")}</span>
          <input inputMode="numeric" value={people} onChange={(e) => setPeople(e.target.value)} />
        </label>
      </div>
      <label className="tool-checkbox" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginTop: "0.5rem" }}>
        <input type="checkbox" checked={roundUp} onChange={(e) => setRoundUp(e.target.checked)} />
        <span>{t(locale, "1인당 금액을 $1 단위로 올림", "Round each person's share up to the nearest dollar")}</span>
      </label>

      <div className="tool-result" aria-live="polite">
        <div className="tool-result__primary">
          <span>{t(locale, "1인당 결제 금액", "Total per person")}</span>
          <strong>{usd(perPerson, 2)}</strong>
        </div>
        <dl className="tool-metrics">
          <div><dt>{t(locale, "총 팁 금액", "Total tip")}</dt><dd>{usd(finalTip, 2)}</dd></div>
          <div><dt>{t(locale, "1인당 팁", "Tip per person")}</dt><dd>{usd(finalTip / splitCount, 2)}</dd></div>
          <div><dt>{t(locale, "최종 합계", "Final bill total")}</dt><dd>{usd(finalTotal, 2)}</dd></div>
        </dl>
      </div>
    </Frame>
  );
}

/* 3. Hourly to Salary Calculator */
function HourlyToSalaryCalculator({ locale }: { locale: string }) {
  const [direction, setDirection] = useState<"hourly" | "salary">("hourly");
  const [amount, setAmount] = useState("35");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  const hrs = Math.max(1, num(hoursPerWeek, 40));
  const wks = Math.max(1, Math.min(52, num(weeksPerYear, 52)));
  const annualHours = hrs * wks;
  const val = Math.max(0, num(amount));
  const annual = direction === "hourly" ? val * annualHours : val;
  const hourly = annualHours > 0 ? annual / annualHours : 0;

  return (
    <Frame
      title={t(locale, "시급 ↔ 연봉 양방향 환산", "Hourly ↔ Annual Salary Converter")}
      description={t(locale, "주 근무시간과 유급 근무주수 기준으로 세전 급여를 환산합니다.", "Converts gross pay across annual, monthly, biweekly, weekly, daily, and hourly periods.")}
    >
      <div className="tool-actions" style={{ marginBottom: "0.75rem" }}>
        <button
          type="button"
          className={direction === "hourly" ? "button button-primary" : "button button-secondary"}
          onClick={() => { setDirection("hourly"); setAmount("35"); }}
        >
          {t(locale, "시급 → 연봉", "Hourly → Salary")}
        </button>
        <button
          type="button"
          className={direction === "salary" ? "button button-primary" : "button button-secondary"}
          onClick={() => { setDirection("salary"); setAmount("75000"); }}
        >
          {t(locale, "연봉 → 시급", "Salary → Hourly")}
        </button>
      </div>

      <div className="tool-grid tool-grid--three">
        <label className="tool-field">
          <span>{direction === "hourly" ? t(locale, "시급 ($)", "Hourly wage ($)") : t(locale, "연봉 ($)", "Annual salary ($)")}</span>
          <input inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "주 근무시간", "Hours / week")}</span>
          <input inputMode="decimal" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "연간 근무주수", "Weeks / year")}</span>
          <input inputMode="numeric" value={weeksPerYear} onChange={(e) => setWeeksPerYear(e.target.value)} />
        </label>
      </div>

      <div className="tool-result" aria-live="polite">
        <div className="tool-result__primary">
          <span>{direction === "hourly" ? t(locale, "예상 세전 연봉", "Annual gross salary") : t(locale, "환산 시급", "Equivalent hourly rate")}</span>
          <strong>{direction === "hourly" ? usd(annual) : `${usd(hourly, 2)} / hr`}</strong>
        </div>
        <dl className="tool-metrics">
          <div><dt>{t(locale, "시급", "Hourly")}</dt><dd>{usd(hourly, 2)}</dd></div>
          <div><dt>{t(locale, "일급 (8h)", "Daily (8h)")}</dt><dd>{usd(hourly * 8, 2)}</dd></div>
          <div><dt>{t(locale, "주급", "Weekly")}</dt><dd>{usd(annual / wks, 2)}</dd></div>
          <div><dt>{t(locale, "격주급 (Biweekly)", "Biweekly (26/yr)")}</dt><dd>{usd(annual / 26, 2)}</dd></div>
          <div><dt>{t(locale, "월급 (12/yr)", "Monthly")}</dt><dd>{usd(annual / 12, 2)}</dd></div>
          <div><dt>{t(locale, "연간 총 시간", "Hours / year")}</dt><dd>{annualHours.toLocaleString("en-US")} hrs</dd></div>
        </dl>
      </div>
    </Frame>
  );
}

/* 4. Sales Tax Calculator */
function SalesTaxCalculator({ locale }: { locale: string }) {
  const [mode, setMode] = useState<"add" | "reverse">("add");
  const [price, setPrice] = useState("100");
  const [taxRate, setTaxRate] = useState("8.25");

  const inputVal = Math.max(0, num(price));
  const rate = Math.max(0, num(taxRate)) / 100;
  const preTax = mode === "add" ? inputVal : inputVal / (1 + rate);
  const taxAmt = mode === "add" ? inputVal * rate : inputVal - preTax;
  const total = mode === "add" ? inputVal + taxAmt : inputVal;

  return (
    <Frame
      title={t(locale, "판매세(Sales Tax) 추가 · 역산", "Add or Reverse Sales Tax")}
      description={t(locale, "미국 주요 주·도시 세율 프리셋을 누르거나 원하는 세율을 직접 입력하세요.", "Tap a common US combined tax rate or enter your local percentage.")}
    >
      <div className="tool-actions" style={{ marginBottom: "0.75rem" }}>
        <button type="button" className={mode === "add" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("add")}>
          {t(locale, "판매세 더하기", "Add Sales Tax")}
        </button>
        <button type="button" className={mode === "reverse" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("reverse")}>
          {t(locale, "세전가 역산", "Reverse Tax")}
        </button>
      </div>
      <div className="tool-actions" style={{ marginBottom: "0.75rem" }}>
        {[
          { label: "FL 6%", rate: "6" },
          { label: "CA 7.25%", rate: "7.25" },
          { label: "TX 8.25%", rate: "8.25" },
          { label: "NYC 8.875%", rate: "8.875" },
          { label: "WA 10.25%", rate: "10.25" },
        ].map((p) => (
          <button key={p.label} type="button" className="button button-secondary" onClick={() => setTaxRate(p.rate)}>
            {p.label}
          </button>
        ))}
      </div>
      <div className="tool-grid tool-grid--two">
        <label className="tool-field">
          <span>{mode === "add" ? t(locale, "세전 가격 ($)", "Pre-tax price ($)") : t(locale, "세후 총액 ($)", "Total with tax ($)")}</span>
          <input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "판매세율 (%)", "Sales tax rate (%)")}</span>
          <input inputMode="decimal" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
        </label>
      </div>

      <div className="tool-result" aria-live="polite">
        <div className="tool-result__primary">
          <span>{mode === "add" ? t(locale, "최종 결제 총액", "Total after tax") : t(locale, "세전 원가", "Pre-tax price")}</span>
          <strong>{usd(mode === "add" ? total : preTax, 2)}</strong>
        </div>
        <dl className="tool-metrics">
          <div><dt>{t(locale, "세전 금액", "Pre-tax amount")}</dt><dd>{usd(preTax, 2)}</dd></div>
          <div><dt>{t(locale, "판매세", "Sales tax")}</dt><dd>{usd(taxAmt, 2)}</dd></div>
          <div><dt>{t(locale, "최종 합계", "Total")}</dt><dd>{usd(total, 2)}</dd></div>
        </dl>
      </div>
    </Frame>
  );
}

/* 5. Calorie & TDEE Calculator */
function CalorieCalculator({ locale }: { locale: string }) {
  const [unit, setUnit] = useState<"us" | "metric">(isKo(locale) ? "metric" : "us");
  const [sex, setSex] = useState<"female" | "male">("male");
  const [age, setAge] = useState("30");
  const [feet, setFeet] = useState("5");
  const [inches, setInches] = useState("10");
  const [pounds, setPounds] = useState("170");
  const [cm, setCm] = useState("175");
  const [kg, setKg] = useState("72");
  const [activity, setActivity] = useState("1.55");

  const heightCm = unit === "us" ? (num(feet) * 12 + num(inches)) * 2.54 : num(cm);
  const weightKg = unit === "us" ? num(pounds) * 0.45359237 : num(kg);
  const ageVal = Math.max(15, Math.min(95, num(age, 30)));
  const bmr = Math.max(0, 10 * weightKg + 6.25 * heightCm - 5 * ageVal + (sex === "male" ? 5 : -161));
  const tdee = bmr * num(activity, 1.55);

  return (
    <Frame
      title={t(locale, "BMR · 하루 권장 칼로리(TDEE)", "Daily Calorie & TDEE Estimate")}
      description={t(locale, "Mifflin-St Jeor 공식을 사용하며 US 단위와 미터법을 모두 지원합니다.", "Calculated with the Mifflin-St Jeor equation across US imperial and metric units.")}
    >
      <div className="tool-actions" style={{ marginBottom: "0.75rem" }}>
        <button type="button" className={unit === "us" ? "button button-primary" : "button button-secondary"} onClick={() => setUnit("us")}>
          US (ft/in, lb)
        </button>
        <button type="button" className={unit === "metric" ? "button button-primary" : "button button-secondary"} onClick={() => setUnit("metric")}>
          Metric (cm, kg)
        </button>
      </div>
      <div className="tool-grid tool-grid--two">
        <label className="tool-field">
          <span>{t(locale, "성별", "Sex")}</span>
          <select value={sex} onChange={(e) => setSex(e.target.value as "female" | "male")}>
            <option value="male">{t(locale, "남성", "Male")}</option>
            <option value="female">{t(locale, "여성", "Female")}</option>
          </select>
        </label>
        <label className="tool-field">
          <span>{t(locale, "나이", "Age")}</span>
          <input inputMode="numeric" value={age} onChange={(e) => setAge(e.target.value)} />
        </label>
        {unit === "us" ? (
          <>
            <label className="tool-field">
              <span>Height (ft)</span>
              <input inputMode="numeric" value={feet} onChange={(e) => setFeet(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Height (in)</span>
              <input inputMode="decimal" value={inches} onChange={(e) => setInches(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>Weight (lb)</span>
              <input inputMode="decimal" value={pounds} onChange={(e) => setPounds(e.target.value)} />
            </label>
          </>
        ) : (
          <>
            <label className="tool-field">
              <span>{t(locale, "키 (cm)", "Height (cm)")}</span>
              <input inputMode="decimal" value={cm} onChange={(e) => setCm(e.target.value)} />
            </label>
            <label className="tool-field">
              <span>{t(locale, "체중 (kg)", "Weight (kg)")}</span>
              <input inputMode="decimal" value={kg} onChange={(e) => setKg(e.target.value)} />
            </label>
          </>
        )}
        <label className="tool-field">
          <span>{t(locale, "활동 수준", "Activity level")}</span>
          <select value={activity} onChange={(e) => setActivity(e.target.value)}>
            <option value="1.2">{t(locale, "좌식 생활 (거의 운동 안 함)", "Sedentary (desk job)")}</option>
            <option value="1.375">{t(locale, "가벼운 활동 (주 1~3회)", "Lightly active (1–3 days/wk)")}</option>
            <option value="1.55">{t(locale, "보통 활동 (주 3~5회)", "Moderately active (3–5 days/wk)")}</option>
            <option value="1.725">{t(locale, "활발한 활동 (주 6~7회)", "Very active (6–7 days/wk)")}</option>
            <option value="1.9">{t(locale, "매우 활발 (고강도/육체노동)", "Extra active (physical job)")}</option>
          </select>
        </label>
      </div>

      <div className="tool-result" aria-live="polite">
        <div className="tool-result__primary">
          <span>{t(locale, "체중 유지 칼로리 (TDEE)", "Maintenance calories (TDEE)")}</span>
          <strong>{Math.round(tdee).toLocaleString("en-US")} kcal/day</strong>
        </div>
        <dl className="tool-metrics">
          <div><dt>{t(locale, "기초대사량 (BMR)", "Basal Metabolic Rate")}</dt><dd>{Math.round(bmr).toLocaleString("en-US")} kcal</dd></div>
          <div><dt>{t(locale, "완만한 감량 (−250)", "Mild loss (−0.5 lb/wk)")}</dt><dd>{Math.max(1200, Math.round(tdee - 250)).toLocaleString("en-US")} kcal</dd></div>
          <div><dt>{t(locale, "표준 감량 (−500)", "Weight loss (−1 lb/wk)")}</dt><dd>{Math.max(1200, Math.round(tdee - 500)).toLocaleString("en-US")} kcal</dd></div>
          <div><dt>{t(locale, "린 증량 (+250)", "Lean gain (+0.5 lb/wk)")}</dt><dd>{Math.round(tdee + 250).toLocaleString("en-US")} kcal</dd></div>
        </dl>
      </div>
    </Frame>
  );
}

/* 6. US 4.0 GPA Calculator */
const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0, A: 4.0, "A-": 3.7,
  "B+": 3.3, B: 3.0, "B-": 2.7,
  "C+": 2.3, C: 2.0, "C-": 1.7,
  "D+": 1.3, D: 1.0, "D-": 0.7,
  F: 0.0,
};

function GpaCalculator({ locale }: { locale: string }) {
  const [courses, setCourses] = useState([
    { name: "Course 1", grade: "A", credits: "3" },
    { name: "Course 2", grade: "A-", credits: "3" },
    { name: "Course 3", grade: "B+", credits: "4" },
    { name: "Course 4", grade: "A", credits: "3" },
  ]);
  const [prevGpa, setPrevGpa] = useState("");
  const [prevCredits, setPrevCredits] = useState("");

  const semTotals = useMemo(() => {
    let credits = 0;
    let points = 0;
    for (const c of courses) {
      const cr = Math.max(0, num(c.credits));
      const gp = GRADE_POINTS[c.grade] ?? 0;
      credits += cr;
      points += cr * gp;
    }
    return { credits, points, gpa: credits > 0 ? points / credits : 0 };
  }, [courses]);

  const priorCr = Math.max(0, num(prevCredits));
  const priorGp = Math.max(0, Math.min(4, num(prevGpa)));
  const cumCredits = semTotals.credits + priorCr;
  const cumGpa = cumCredits > 0 ? (semTotals.points + priorCr * priorGp) / cumCredits : 0;

  return (
    <Frame
      title={t(locale, "미국 4.0 스케일 GPA 계산기", "4.0 Scale Semester & Cumulative GPA")}
      description={t(locale, "과목별 성적과 학점을 입력하면 학기 평점과 누적 평점이 실시간 계산됩니다.", "Enter letter grades and credit hours to compute semester and cumulative GPA.")}
    >
      <div style={{ display: "grid", gap: "0.65rem" }}>
        {courses.map((course, idx) => (
          <div key={idx} className="tool-grid tool-grid--three" style={{ alignItems: "end" }}>
            <label className="tool-field">
              <span>{t(locale, `과목 ${idx + 1}`, `Course ${idx + 1}`)}</span>
              <input
                value={course.name}
                onChange={(e) => setCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, name: e.target.value } : c)))}
              />
            </label>
            <label className="tool-field">
              <span>{t(locale, "성적", "Grade")}</span>
              <select
                value={course.grade}
                onChange={(e) => setCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, grade: e.target.value } : c)))}
              >
                {Object.keys(GRADE_POINTS).map((g) => (
                  <option key={g} value={g}>{g} ({GRADE_POINTS[g].toFixed(1)})</option>
                ))}
              </select>
            </label>
            <label className="tool-field">
              <span>{t(locale, "학점 (Credits)", "Credits")}</span>
              <input
                inputMode="decimal"
                value={course.credits}
                onChange={(e) => setCourses((prev) => prev.map((c, i) => (i === idx ? { ...c, credits: e.target.value } : c)))}
              />
            </label>
          </div>
        ))}
      </div>
      <div className="tool-actions" style={{ marginTop: "0.75rem" }}>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => setCourses((prev) => [...prev, { name: `Course ${prev.length + 1}`, grade: "A", credits: "3" }])}
        >
          {t(locale, "+ 과목 추가", "+ Add course")}
        </button>
        {courses.length > 1 ? (
          <button
            type="button"
            className="button button-secondary"
            onClick={() => setCourses((prev) => prev.slice(0, -1))}
          >
            {t(locale, "마지막 과목 삭제", "Remove last")}
          </button>
        ) : null}
      </div>

      <div className="tool-grid tool-grid--two" style={{ marginTop: "0.9rem" }}>
        <label className="tool-field">
          <span>{t(locale, "이전 누적 GPA (선택)", "Prior cumulative GPA (optional)")}</span>
          <input inputMode="decimal" placeholder="e.g. 3.65" value={prevGpa} onChange={(e) => setPrevGpa(e.target.value)} />
        </label>
        <label className="tool-field">
          <span>{t(locale, "이전 이수 학점 (선택)", "Prior credits earned (optional)")}</span>
          <input inputMode="decimal" placeholder="e.g. 45" value={prevCredits} onChange={(e) => setPrevCredits(e.target.value)} />
        </label>
      </div>

      <div className="tool-result" aria-live="polite">
        <div className="tool-result__primary">
          <span>{t(locale, "이번 학기 GPA", "Semester GPA")}</span>
          <strong>{semTotals.gpa.toFixed(2)} / 4.00</strong>
        </div>
        <dl className="tool-metrics">
          <div><dt>{t(locale, "학기 학점", "Semester credits")}</dt><dd>{semTotals.credits.toFixed(1)}</dd></div>
          <div><dt>{t(locale, "평점 합계", "Quality points")}</dt><dd>{semTotals.points.toFixed(2)}</dd></div>
          <div><dt>{t(locale, "누적 GPA", "Cumulative GPA")}</dt><dd>{cumGpa.toFixed(2)}</dd></div>
        </dl>
      </div>
    </Frame>
  );
}

/* 7. Text Case Converter */
const SMALL_TITLE_WORDS = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "if", "in", "nor", "of", "on", "or", "per", "the", "to", "vs", "via"]);

function toTitleCase(input: string) {
  const words = input.toLowerCase().split(/\s+/);
  return words
    .map((word, index) => {
      if (!word) return "";
      if (index > 0 && index < words.length - 1 && SMALL_TITLE_WORDS.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

function toSentenceCase(input: string) {
  return input
    .toLowerCase()
    .replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, (m) => m.toUpperCase());
}

function splitWords(input: string) {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_\-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

function CaseConverter({ locale }: { locale: string }) {
  const [text, setText] = useState("Fast, private browser tools for everyday work");

  const transform = (kind: string) => {
    setText((current) => {
      const words = splitWords(current);
      switch (kind) {
        case "upper": return current.toUpperCase();
        case "lower": return current.toLowerCase();
        case "title": return toTitleCase(current);
        case "sentence": return toSentenceCase(current);
        case "camel": return words.map((w, i) => (i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())).join("");
        case "pascal": return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join("");
        case "snake": return words.map((w) => w.toLowerCase()).join("_");
        case "kebab": return words.map((w) => w.toLowerCase()).join("-");
        default: return current;
      }
    });
  };

  return (
    <Frame
      title={t(locale, "영문 대소문자 · 코드 케이스 변환", "Instant Text Case Converter")}
      description={t(locale, "버튼 한 번으로 제목형, 문장형, 대문자, 소문자, 개발용 케이스로 바꿉니다.", "Transform any text into Title Case, Sentence case, UPPERCASE, lowercase, or code naming styles.")}
    >
      <label className="tool-field">
        <span>{t(locale, "변환할 텍스트", "Text input")}</span>
        <textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <div className="tool-actions" style={{ flexWrap: "wrap" }}>
        <button type="button" className="button button-secondary" onClick={() => transform("title")}>Title Case</button>
        <button type="button" className="button button-secondary" onClick={() => transform("sentence")}>Sentence case</button>
        <button type="button" className="button button-secondary" onClick={() => transform("upper")}>UPPERCASE</button>
        <button type="button" className="button button-secondary" onClick={() => transform("lower")}>lowercase</button>
        <button type="button" className="button button-secondary" onClick={() => transform("camel")}>camelCase</button>
        <button type="button" className="button button-secondary" onClick={() => transform("pascal")}>PascalCase</button>
        <button type="button" className="button button-secondary" onClick={() => transform("snake")}>snake_case</button>
        <button type="button" className="button button-secondary" onClick={() => transform("kebab")}>kebab-case</button>
      </div>
      <div className="tool-actions" style={{ marginTop: "0.75rem" }}>
        <CopyBtn value={text} locale={locale} />
        <button type="button" className="button button-secondary" onClick={() => setText("")}>{t(locale, "지우기", "Clear")}</button>
      </div>
    </Frame>
  );
}

/* 8. Base64 Encoder & Decoder */
function encodeUtf8Base64(text: string, urlSafe: boolean) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  const encoded = btoa(binary);
  return urlSafe ? encoded.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "") : encoded;
}

function decodeUtf8Base64(input: string) {
  let normalized = input.trim().replace(/-/g, "+").replace(/_/g, "/");
  while (normalized.length % 4 !== 0) normalized += "=";
  const binary = atob(normalized);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

function Base64Converter({ locale }: { locale: string }) {
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [input, setInput] = useState("Hello, Nuvio!");

  const { output, error } = useMemo(() => {
    if (!input) return { output: "", error: "" };
    try {
      return {
        output: mode === "encode" ? encodeUtf8Base64(input, urlSafe) : decodeUtf8Base64(input),
        error: "",
      };
    } catch {
      return { output: "", error: t(locale, "유효한 Base64 문자열이 아닙니다.", "Input is not a valid Base64 string.") };
    }
  }, [input, locale, mode, urlSafe]);

  return (
    <Frame
      title={t(locale, "Base64 인코더 · 디코더", "UTF-8 Base64 Encoder & Decoder")}
      description={t(locale, "모든 변환은 브라우저 내부에서만 실행됩니다.", "Runs locally in your browser with full UTF-8 and URL-safe support.")}
    >
      <div className="tool-actions" style={{ marginBottom: "0.75rem" }}>
        <button type="button" className={mode === "encode" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("encode")}>Encode</button>
        <button type="button" className={mode === "decode" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("decode")}>Decode</button>
        {mode === "encode" ? (
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", marginLeft: "0.5rem" }}>
            <input type="checkbox" checked={urlSafe} onChange={(e) => setUrlSafe(e.target.checked)} />
            <span>URL-safe (-_)</span>
          </label>
        ) : null}
      </div>
      <label className="tool-field">
        <span>{mode === "encode" ? t(locale, "원본 텍스트", "Plain text") : "Base64"}</span>
        <textarea rows={4} value={input} onChange={(e) => setInput(e.target.value)} />
      </label>
      {error ? <p role="alert" style={{ color: "var(--danger)" }}>{error}</p> : null}
      <label className="tool-field" style={{ marginTop: "0.75rem" }}>
        <span>{mode === "encode" ? "Base64" : t(locale, "디코딩된 텍스트", "Decoded text")}</span>
        <textarea rows={4} readOnly value={output} />
      </label>
      <div className="tool-actions" style={{ marginTop: "0.75rem" }}>
        <CopyBtn value={output} locale={locale} />
        <button
          type="button"
          className="button button-secondary"
          disabled={!output}
          onClick={() => {
            setInput(output);
            setMode(mode === "encode" ? "decode" : "encode");
          }}
        >
          {t(locale, "입출력 바꾸기", "Swap")}
        </button>
      </div>
    </Frame>
  );
}

/* 9. URL Encoder & Decoder */
function UrlEncoderTool({ locale }: { locale: string }) {
  const [mode, setMode] = useState<"encode" | "decode">("decode");
  const [scope, setScope] = useState<"component" | "full">("component");
  const [plusAsSpace, setPlusAsSpace] = useState(true);
  const [input, setInput] = useState("https://dreaming-free.com/en/tools/url-encoder?utm_source=google&q=hello%20world");

  const { output, error, params } = useMemo(() => {
    if (!input) return { output: "", error: "", params: [] as Array<[string, string]> };
    let out = "";
    let err = "";
    try {
      if (mode === "encode") {
        out = scope === "component" ? encodeURIComponent(input) : encodeURI(input);
      } else {
        const prepared = plusAsSpace ? input.replace(/\+/g, " ") : input;
        out = decodeURIComponent(prepared);
      }
    } catch {
      err = t(locale, "잘못된 퍼센트 인코딩 형식입니다.", "Malformed percent-encoding sequence.");
    }
    let parsedParams: Array<[string, string]> = [];
    try {
      const candidate = new URL(input.trim());
      parsedParams = [...candidate.searchParams.entries()];
    } catch {
      parsedParams = [];
    }
    return { output: out, error: err, params: parsedParams };
  }, [input, locale, mode, plusAsSpace, scope]);

  return (
    <Frame
      title={t(locale, "URL 퍼센트 인코딩 · 디코딩", "URL Percent-Encoder & Query Parser")}
      description={t(locale, "완전한 URL을 입력하면 쿼리 파라미터(Key=Value)도 자동으로 분해합니다.", "Encode or decode URLs locally and inspect parsed query parameters.")}
    >
      <div className="tool-actions" style={{ marginBottom: "0.75rem", flexWrap: "wrap" }}>
        <button type="button" className={mode === "encode" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("encode")}>Encode</button>
        <button type="button" className={mode === "decode" ? "button button-primary" : "button button-secondary"} onClick={() => setMode("decode")}>Decode</button>
        {mode === "encode" ? (
          <select value={scope} onChange={(e) => setScope(e.target.value as "component" | "full")} aria-label="Encoding scope">
            <option value="component">encodeURIComponent (values)</option>
            <option value="full">encodeURI (full URL)</option>
          </select>
        ) : (
          <label style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
            <input type="checkbox" checked={plusAsSpace} onChange={(e) => setPlusAsSpace(e.target.checked)} />
            <span>{t(locale, "+ 를 공백으로 해석", "Treat + as space")}</span>
          </label>
        )}
      </div>
      <label className="tool-field">
        <span>{t(locale, "입력", "Input")}</span>
        <textarea rows={3} value={input} onChange={(e) => setInput(e.target.value)} />
      </label>
      {error ? <p role="alert" style={{ color: "var(--danger)" }}>{error}</p> : null}
      <label className="tool-field" style={{ marginTop: "0.75rem" }}>
        <span>{t(locale, "결과", "Output")}</span>
        <textarea rows={3} readOnly value={output} />
      </label>
      <div className="tool-actions" style={{ marginTop: "0.75rem" }}>
        <CopyBtn value={output} locale={locale} />
      </div>
      {params.length > 0 ? (
        <div className="data-table-wrap" style={{ marginTop: "1rem" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">{t(locale, "파라미터 키", "Parameter")}</th>
                <th scope="col">{t(locale, "값", "Value")}</th>
              </tr>
            </thead>
            <tbody>
              {params.map(([k, v], i) => (
                <tr key={`${k}-${i}`}><th scope="row">{k}</th><td>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </Frame>
  );
}

/* 10. Color Converter (HEX / RGB / HSL + WCAG Contrast) */
function parseHex(raw: string): [number, number, number] | null {
  const clean = raw.trim().replace(/^#/, "");
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16),
    ];
  }
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }
  return null;
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn: h = ((gn - bn) / d + (gn < bn ? 6 : 0)) / 6; break;
      case gn: h = ((bn - rn) / d + 2) / 6; break;
      default: h = ((rn - gn) / d + 4) / 6; break;
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

function luminance(r: number, g: number, b: number) {
  const ch = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

function contrastRatio(lum1: number, lum2: number) {
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

function ColorConverter({ locale }: { locale: string }) {
  const [hex, setHex] = useState("#7c0e44");
  const rgb = parseHex(hex) ?? [124, 14, 68];
  const [r, g, b] = rgb;
  const normalizedHex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
  const [h, s, l] = rgbToHsl(r, g, b);
  const rgbCss = `rgb(${r}, ${g}, ${b})`;
  const hslCss = `hsl(${h}, ${s}%, ${l}%)`;
  const lum = luminance(r, g, b);
  const onWhite = contrastRatio(lum, 1);
  const onBlack = contrastRatio(lum, 0);

  return (
    <Frame
      title={t(locale, "HEX · RGB · HSL 변환 및 명암비 확인", "HEX, RGB & HSL Converter with WCAG Contrast")}
      description={t(locale, "색상을 고르거나 HEX 코드를 입력해 CSS 값과 접근성 명암비를 확인하세요.", "Pick a color or enter a HEX value to copy CSS formats and verify WCAG AA/AAA readability.")}
    >
      <div className="tool-grid tool-grid--two" style={{ alignItems: "end" }}>
        <label className="tool-field">
          <span>{t(locale, "HEX 색상 코드", "HEX color")}</span>
          <input value={hex} onChange={(e) => setHex(e.target.value)} placeholder="#7C0E44" />
        </label>
        <label className="tool-field">
          <span>{t(locale, "색상 선택기", "Color picker")}</span>
          <input type="color" value={normalizedHex.toLowerCase()} onChange={(e) => setHex(e.target.value)} style={{ height: "44px", padding: "4px" }} />
        </label>
      </div>

      <div
        style={{
          marginTop: "1rem",
          padding: "1.25rem",
          borderRadius: "16px",
          background: normalizedHex,
          color: onWhite >= onBlack ? "#ffffff" : "#111111",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: 700,
        }}
      >
        <span>{normalizedHex}</span>
        <span>{onWhite >= onBlack ? "White text preview" : "Dark text preview"}</span>
      </div>

      <div className="tool-result" aria-live="polite">
        <dl className="tool-metrics">
          <div><dt>HEX</dt><dd>{normalizedHex}</dd></div>
          <div><dt>RGB</dt><dd>{rgbCss}</dd></div>
          <div><dt>HSL</dt><dd>{hslCss}</dd></div>
          <div><dt>{t(locale, "흰색 대비 명암비", "Contrast vs White")}</dt><dd>{onWhite.toFixed(2)}:1 ({onWhite >= 4.5 ? "AA Pass" : "Fail"})</dd></div>
          <div><dt>{t(locale, "검정 대비 명암비", "Contrast vs Black")}</dt><dd>{onBlack.toFixed(2)}:1 ({onBlack >= 4.5 ? "AA Pass" : "Fail"})</dd></div>
        </dl>
        <div className="tool-actions" style={{ marginTop: "0.75rem" }}>
          <CopyBtn value={normalizedHex} locale={locale} />
          <button type="button" className="button button-secondary" onClick={() => copyValue(rgbCss)}>Copy RGB</button>
          <button type="button" className="button button-secondary" onClick={() => copyValue(hslCss)}>Copy HSL</button>
        </div>
      </div>
    </Frame>
  );
}

export function EnglishProWidget({ slug, locale }: WidgetProps): ReactNode | null {
  switch (slug) {
    case "mortgage-calculator": return <MortgageCalculator locale={locale} />;
    case "tip-calculator": return <TipCalculator locale={locale} />;
    case "hourly-to-salary": return <HourlyToSalaryCalculator locale={locale} />;
    case "sales-tax-calculator": return <SalesTaxCalculator locale={locale} />;
    case "calorie-calculator": return <CalorieCalculator locale={locale} />;
    case "gpa-calculator": return <GpaCalculator locale={locale} />;
    case "case-converter": return <CaseConverter locale={locale} />;
    case "base64-converter": return <Base64Converter locale={locale} />;
    case "url-encoder": return <UrlEncoderTool locale={locale} />;
    case "color-converter": return <ColorConverter locale={locale} />;
    default: return null;
  }
}
