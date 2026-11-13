"use client";

import { useState } from "react";
import {
  BASIC_LIVELIHOOD_RATES,
  HOUSEHOLD_SIZES,
  MEDIAN_INCOME_YEARS,
  medianBandLabel,
  medianIncome,
  medianIncomeAt,
  medianIncomeShare,
} from "@/data/medianIncome";
import type { Locale } from "@/data/site";

function formatInput(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 12);
  return digits ? Number(digits).toLocaleString("ko-KR") : "";
}

export function MedianIncomeCalculator({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  const [household, setHousehold] = useState(1);
  const [basis, setBasis] = useState<"monthly" | "annual">("monthly");
  const [income, setIncome] = useState("3,000,000");
  const won = (value: number) => ko ? `${Math.round(value).toLocaleString("ko-KR")}원` : `KRW ${Math.round(value).toLocaleString("en-US")}`;
  const raw = Number(income.replace(/,/g, "")) || 0;
  const monthly = basis === "annual" ? raw / 12 : raw;

  return (
    <section className="median-calc" aria-labelledby="median-calc-title">
      <h2 id="median-calc-title">{ko ? "우리 집은 중위소득 몇 %?" : "Where does your household sit?"}</h2>
      <div className="median-calc__grid">
        <div className="median-calc__inputs">
          <fieldset className="median-calc__household">
            <legend>{ko ? "가구원 수" : "Household size"}</legend>
            <div className="median-calc__options">
              {HOUSEHOLD_SIZES.map((size) => (
                <label key={size}>
                  <input type="radio" name="median-household" value={size} checked={household === size} onChange={() => setHousehold(size)} />
                  <span>{ko ? `${size}인` : size}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="tool-segmented" role="radiogroup" aria-label={ko ? "소득 기준" : "Income basis"}>
            <button type="button" role="radio" aria-checked={basis === "monthly"} onClick={() => setBasis("monthly")}>{ko ? "월 소득" : "Monthly"}</button>
            <button type="button" role="radio" aria-checked={basis === "annual"} onClick={() => setBasis("annual")}>{ko ? "연 소득" : "Annual"}</button>
          </div>
          <label className="tool-field">
            <span className="tool-field__label">{basis === "monthly" ? (ko ? "가구 월 소득 (세전)" : "Household monthly income") : (ko ? "가구 연 소득 (세전)" : "Household annual income")}</span>
            <span className="tool-money__control">
              <input className="tool-input median-calc__input" inputMode="numeric" autoComplete="off" value={income} onChange={(event) => setIncome(formatInput(event.target.value))} />
              <span className="tool-money__unit" aria-hidden="true">{ko ? "원" : "KRW"}</span>
            </span>
            <span className="tool-field__hint">{ko ? "맞벌이라면 두 사람 소득을 합해서 넣으세요." : "Add both incomes for dual-earner households."}</span>
          </label>
        </div>

        <div className="median-calc__result" aria-live="polite" aria-atomic="true">
          {monthly > 0 ? (
            <>
              <div className="median-calc__years">
                {MEDIAN_INCOME_YEARS.map((year) => {
                  const share = medianIncomeShare(monthly, household, year);
                  return (
                    <p key={year}>
                      <span>{ko ? `${year}년 기준` : `${year} standard`}</span>
                      <strong>{share.toFixed(1)}%</strong>
                      <small>{ko ? `중위소득 ${medianBandLabel(share, true)}` : medianBandLabel(share, false)}</small>
                    </p>
                  );
                })}
              </div>
              <p className="median-calc__basis">
                {ko
                  ? `${household}인 가구 기준 중위소득: 2026년 ${won(medianIncome(household, 2026))} · 2027년 ${won(medianIncome(household, 2027))}`
                  : `${household}-person median: ${won(medianIncome(household, 2026))} (2026), ${won(medianIncome(household, 2027))} (2027)`}
              </p>
              <ul className="median-calc__benefits">
                {BASIC_LIVELIHOOD_RATES.map((benefit) => {
                  const limit = medianIncomeAt(household, benefit.rate, 2026);
                  const within = monthly <= limit;
                  return (
                    <li key={benefit.key} className={within ? "is-within" : undefined}>
                      <span>{ko ? benefit.ko : benefit.en} <small>{benefit.rate}%</small></span>
                      <span>{won(limit)} {ko ? "이하" : "or less"}</span>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="median-calc__empty">{ko ? "소득을 입력하면 비율이 바로 계산됩니다." : "Enter income to see the share."}</p>
          )}
        </div>
      </div>
      <p className="salary-note">{ko
        ? "세전 소득으로 단순 비교한 참고값입니다. 실제 대상 판정은 소득인정액(근로소득 공제 후 소득 + 재산의 소득 환산액)이나 건강보험료로 하며, 사업마다 기준이 다릅니다."
        : "A simple comparison using gross income. Actual eligibility uses recognized income including assets, or health insurance premiums, and varies by program."}</p>
    </section>
  );
}
