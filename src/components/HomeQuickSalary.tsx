"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale } from "@/data/site";
import { formatManwon, isSalaryTableAmount, takeHomeFromAnnual } from "@/lib/payroll2026";

function formatInput(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 7);
  return digits ? Number(digits).toLocaleString("ko-KR") : "";
}

/** Home hero calculator: annual salary in 만원 -> monthly take-home. */
export function HomeQuickSalary({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  const [value, setValue] = useState("4,000");
  const manwon = Number(value.replace(/,/g, "")) || 0;
  const result = manwon >= 600 ? takeHomeFromAnnual(manwon * 10_000) : null;
  const tableAmount = Math.round(manwon / 100) * 100;
  const won = (amount: number) => ko ? `${amount.toLocaleString("ko-KR")}원` : `KRW ${amount.toLocaleString("en-US")}`;

  return (
    <div className="quick-salary">
      <label className="quick-salary__field">
        <span className="quick-salary__label">{ko ? "내 연봉" : "Annual salary"}</span>
        <span className="quick-salary__control">
          <input
            inputMode="numeric"
            autoComplete="off"
            value={value}
            aria-describedby="quick-salary-result"
            onChange={(event) => setValue(formatInput(event.target.value))}
          />
          <span aria-hidden="true">{ko ? "만원" : "× KRW 10k"}</span>
        </span>
      </label>
      <div className="quick-salary__result" id="quick-salary-result" aria-live="polite">
        {result ? (
          <>
            <span>{ko ? "한 달 실수령액" : "Monthly take-home"}</span>
            <strong>{won(result.netMonthly)}</strong>
            <small>{ko
              ? `4대보험 ${won(result.insurance.total)} · 세금 ${won(result.incomeTax + result.localTax)} 공제`
              : `${won(result.totalDeduction)} deducted`}</small>
          </>
        ) : (
          <span>{ko ? "연봉을 만원 단위로 입력하세요" : "Enter your salary in units of KRW 10,000"}</span>
        )}
      </div>
      <div className="quick-salary__links">
        {result && isSalaryTableAmount(tableAmount) ? (
          <Link href={`/${locale}/salary/${tableAmount}`}>
            {ko ? `연봉 ${formatManwon(tableAmount)} 공제 내역 보기` : "See the full breakdown"}
          </Link>
        ) : (
          <Link href={`/${locale}/salary`}>{ko ? "연봉 실수령액 표 보기" : "See the salary table"}</Link>
        )}
        <Link href={`/${locale}/tools/salary-converter`}>{ko ? "부양가족까지 계산" : "Include dependants"}</Link>
      </div>
      <p className="quick-salary__note">{ko ? "1인 가구, 식대 월 20만 원 비과세, 2026년 요율 기준" : "Single filer, KRW 200,000 meal allowance, 2026 rates"}</p>
    </div>
  );
}
