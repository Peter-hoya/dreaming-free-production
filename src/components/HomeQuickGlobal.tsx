"use client";

import Link from "next/link";
import { useState } from "react";

type Mode = "loan" | "percent" | "pay";

function usd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);
}

/** English home hero quick calculator: Loan Payment, Discount/Tip, Hourly-to-Salary. */
export function HomeQuickGlobal() {
  const [mode, setMode] = useState<Mode>("loan");

  // Loan state
  const [principal, setPrincipal] = useState("25000");
  const [apr, setApr] = useState("6.5");
  const [years, setYears] = useState("5");

  // Percentage / Tip state
  const [price, setPrice] = useState("120");
  const [rate, setRate] = useState("20");
  const [split, setSplit] = useState("2");

  // Hourly-to-Salary state
  const [hourly, setHourly] = useState("35");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");

  // Loan calc
  const p = Math.max(0, Number(principal.replace(/,/g, "")) || 0);
  const r = Math.max(0, Number(apr) || 0) / 100 / 12;
  const n = Math.max(1, Math.round((Number(years) || 1) * 12));
  const monthlyPayment = p > 0
    ? r === 0
      ? p / n
      : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    : 0;
  const totalInterest = Math.max(0, monthlyPayment * n - p);

  // Discount & tip calc
  const basePrice = Math.max(0, Number(price.replace(/,/g, "")) || 0);
  const pct = Math.max(0, Number(rate) || 0);
  const people = Math.max(1, Math.round(Number(split) || 1));
  const pctAmount = basePrice * (pct / 100);
  const afterDiscount = Math.max(0, basePrice - pctAmount);
  const withTipPerPerson = (basePrice + pctAmount) / people;

  // Hourly calc
  const hr = Math.max(0, Number(hourly.replace(/,/g, "")) || 0);
  const hpw = Math.max(0, Number(hoursPerWeek) || 0);
  const annualPay = hr * hpw * 52;
  const monthlyPay = annualPay / 12;
  const biweeklyPay = annualPay / 26;

  return (
    <div className="quick-salary quick-global">
      <div className="quick-global__tabs" role="tablist" aria-label="Quick calculator mode">
        <button type="button" role="tab" aria-selected={mode === "loan"} onClick={() => setMode("loan")}>
          Loan
        </button>
        <button type="button" role="tab" aria-selected={mode === "percent"} onClick={() => setMode("percent")}>
          % &amp; Tip
        </button>
        <button type="button" role="tab" aria-selected={mode === "pay"} onClick={() => setMode("pay")}>
          Hourly Pay
        </button>
      </div>

      {mode === "loan" ? (
        <>
          <div className="quick-global__grid">
            <label className="quick-salary__field">
              <span className="quick-salary__label">Loan amount</span>
              <span className="quick-salary__control">
                <span aria-hidden="true">$</span>
                <input inputMode="decimal" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
              </span>
            </label>
            <label className="quick-salary__field">
              <span className="quick-salary__label">APR</span>
              <span className="quick-salary__control">
                <input inputMode="decimal" value={apr} onChange={(e) => setApr(e.target.value)} />
                <span aria-hidden="true">%</span>
              </span>
            </label>
            <label className="quick-salary__field">
              <span className="quick-salary__label">Term</span>
              <span className="quick-salary__control">
                <input inputMode="numeric" value={years} onChange={(e) => setYears(e.target.value)} />
                <span aria-hidden="true">yr</span>
              </span>
            </label>
          </div>
          <div className="quick-salary__result" aria-live="polite">
            <span>Estimated monthly payment</span>
            <strong>{usd(monthlyPayment)}</strong>
            <small>Total interest: {usd(totalInterest)} over {n} months</small>
          </div>
          <div className="quick-salary__links">
            <Link href="/en/tools/mortgage-calculator">Full mortgage (PITI &amp; PMI)</Link>
            <Link href="/en/tools/loan-calculator">Amortization schedule</Link>
          </div>
        </>
      ) : null}

      {mode === "percent" ? (
        <>
          <div className="quick-global__grid">
            <label className="quick-salary__field">
              <span className="quick-salary__label">Amount</span>
              <span className="quick-salary__control">
                <span aria-hidden="true">$</span>
                <input inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
              </span>
            </label>
            <label className="quick-salary__field">
              <span className="quick-salary__label">Percent</span>
              <span className="quick-salary__control">
                <input inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
                <span aria-hidden="true">%</span>
              </span>
            </label>
            <label className="quick-salary__field">
              <span className="quick-salary__label">Split</span>
              <span className="quick-salary__control">
                <input inputMode="numeric" value={split} onChange={(e) => setSplit(e.target.value)} />
                <span aria-hidden="true">ppl</span>
              </span>
            </label>
          </div>
          <div className="quick-salary__result" aria-live="polite">
            <span>{pct}% off = {usd(afterDiscount)}</span>
            <strong>{usd(withTipPerPerson)} / person</strong>
            <small>With +{pct}% tip ({usd(pctAmount)}) split {people} ways</small>
          </div>
          <div className="quick-salary__links">
            <Link href="/en/tools/tip-calculator">Full tip &amp; bill splitter</Link>
            <Link href="/en/tools/sales-tax-calculator">Sales tax calculator</Link>
          </div>
        </>
      ) : null}

      {mode === "pay" ? (
        <>
          <div className="quick-global__grid quick-global__grid--two">
            <label className="quick-salary__field">
              <span className="quick-salary__label">Hourly rate</span>
              <span className="quick-salary__control">
                <span aria-hidden="true">$</span>
                <input inputMode="decimal" value={hourly} onChange={(e) => setHourly(e.target.value)} />
                <span aria-hidden="true">/hr</span>
              </span>
            </label>
            <label className="quick-salary__field">
              <span className="quick-salary__label">Hours / week</span>
              <span className="quick-salary__control">
                <input inputMode="decimal" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} />
                <span aria-hidden="true">hrs</span>
              </span>
            </label>
          </div>
          <div className="quick-salary__result" aria-live="polite">
            <span>Estimated annual gross pay (52 weeks)</span>
            <strong>{usd(annualPay)} / yr</strong>
            <small>{usd(monthlyPay)}/mo · {usd(biweeklyPay)} biweekly</small>
          </div>
          <div className="quick-salary__links">
            <Link href="/en/tools/hourly-to-salary">Full hourly ↔ salary converter</Link>
            <Link href="/en/tools/compound-interest">Savings growth</Link>
          </div>
        </>
      ) : null}

      <p className="quick-salary__note">Runs 100% locally in your browser — no sign-up, no data sent to any server.</p>
    </div>
  );
}
