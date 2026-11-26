import type { ToolDefinition } from "@/data/toolTypes";

export const englishProTools: ToolDefinition[] = [
  {
    slug: "mortgage-calculator",
    icon: "house",
    category: "finance",
    reviewedAt: "2026-11-27",
    layout: "wide",
    title: { ko: "미국 모기지·주택담보대출 계산기", en: "Mortgage Calculator" },
    short: {
      ko: "집값, 계약금, 금리, 재산세, 보험료와 PMI를 반영해 월 모기지 납입액을 계산합니다.",
      en: "Estimate monthly mortgage payments including principal, interest, property tax, insurance, HOA, and PMI.",
    },
    description: {
      ko: "주택 가격, 다운페이먼트(계약금), 고정 금리와 상환 기간(15·20·30년)을 바탕으로 월 원리금 상환액을 계산하고, 연간 재산세·주택보험·HOA 관리비와 계약금 20% 미만 시 예상 PMI까지 합산한 월 총 주거비(PITI)를 보여 줍니다.",
      en: "Calculate fixed-rate monthly principal and interest from home price, down payment, APR, and loan term, then add estimated property tax, homeowners insurance, HOA dues, and PMI when the down payment is below 20%.",
    },
    guide: {
      ko: ["주택 가격과 계약금(다운페이먼트)을 입력하세요.", "연이율(APR)과 상환 기간(예: 30년)을 선택하세요.", "재산세·보험료·HOA를 입력해 월 총 납입액(PITI)을 확인하세요."],
      en: ["Enter the home purchase price and your down payment.", "Set the fixed interest rate (APR) and loan term (15, 20, or 30 years).", "Add annual property tax, home insurance, and HOA fees to see your full PITI payment."],
    },
    useCases: {
      ko: ["15년 vs 30년 고정 모기지 월 납입액과 총이자 비교", "계약금 20% 미만일 때 PMI 부담 확인", "주택 구매 전 월 주거 예산 가늠"],
      en: ["Comparing 15-year vs 30-year fixed mortgage costs", "Seeing how a 20% down payment eliminates PMI", "Budgeting total monthly housing costs (PITI) before making an offer"],
    },
    keywords: {
      ko: ["모기지 계산기", "미국 주택담보대출 계산기", "PITI 계산기"],
      en: ["mortgage calculator", "monthly mortgage payment calculator", "home loan calculator", "PITI calculator"],
    },
    faqs: {
      ko: [
        { question: "PITI란 무엇인가요?", answer: "원금(Principal), 이자(Interest), 재산세(Taxes), 주택보험(Insurance)의 약자로, 실제 매달 내는 주택담보대출 총액을 뜻합니다." },
        { question: "PMI는 언제 붙나요?", answer: "일반 컨벤셔널 모기지에서 계약금(다운페이먼트)이 집값의 20% 미만이면 대출기관 보호용 모기지 보험(PMI)이 추가됩니다." },
      ],
      en: [
        { question: "What is included in PITI?", answer: "PITI stands for Principal, Interest, Property Taxes, and Homeowners Insurance—the core components of a monthly mortgage payment." },
        { question: "When does PMI apply?", answer: "Private Mortgage Insurance (PMI) is typically required on conventional loans when your down payment is under 20% of the home's value." },
      ],
    },
  },
  {
    slug: "tip-calculator",
    icon: "receipt",
    category: "daily",
    reviewedAt: "2026-11-27",
    title: { ko: "팁 계산기 · 더치페이", en: "Tip Calculator" },
    short: {
      ko: "식사 금액과 팁 비율(15~25%)을 입력해 총액과 인원별 분담금을 계산합니다.",
      en: "Calculate restaurant tips, total bills, and even per-person splits in seconds.",
    },
    description: {
      ko: "해외여행이나 미국·캐나다 식당에서 결제할 때 15%, 18%, 20%, 25% 등 원하는 팁 비율을 적용한 팁 금액, 총 결제액, 그리고 인원수별 1인당 부담액을 즉시 계산합니다.",
      en: "Enter the bill amount, pick a standard tip rate (15%, 18%, 20%, 25%, or custom), and split the total evenly across any number of people.",
    },
    guide: {
      ko: ["계산서 금액을 입력하세요.", "팁 비율 버튼(15%, 18%, 20%, 25%)을 누르거나 직접 입력하세요.", "함께 나눌 인원수를 입력하면 1인당 금액이 바로 표시됩니다."],
      en: ["Enter the pre-tax or total bill amount.", "Choose a preset tip percentage or type a custom rate.", "Set the number of people splitting the check to see each person's share."],
    },
    useCases: {
      ko: ["미국·캐나다 식당에서 18~20% 팁 계산", "단체 식사 후 인원별 정산", "1달러 단위 올림 정산 확인"],
      en: ["Calculating 18% or 20% tips at US and Canadian restaurants", "Splitting a group dinner bill evenly", "Rounding up each person's share to the nearest dollar"],
    },
    keywords: {
      ko: ["팁 계산기", "미국 팁 계산", "더치페이 계산기"],
      en: ["tip calculator", "bill split calculator", "restaurant tip calculator", "how much to tip"],
    },
    faqs: {
      ko: [
        { question: "미국 식당의 일반적인 팁 비율은 얼마인가요?", answer: "일반적인 테이블 서비스 식당은 세전 금액 기준 15~20%가 표준이며, 훌륭한 서비스에는 20~25%를 주기도 합니다." },
        { question: "팁은 세전 금액 기준인가요?", answer: "관례상 세전(pre-tax) 소계를 기준으로 계산하는 것이 일반적이지만, 계산서 총액 기준으로 계산해도 무방합니다." },
      ],
      en: [
        { question: "What is a standard restaurant tip in the US?", answer: "For sit-down dining, 15% to 20% of the pre-tax subtotal is standard, with 20%+ common for great service." },
        { question: "Should I calculate tip before or after sales tax?", answer: "Etiquette guides generally recommend calculating the tip on the pre-tax subtotal, though many diners tip on the final total for convenience." },
      ],
    },
  },
  {
    slug: "hourly-to-salary",
    icon: "wallet",
    category: "finance",
    reviewedAt: "2026-11-27",
    title: { ko: "시급 연봉 환산기 (달러·글로벌)", en: "Hourly to Salary Calculator" },
    short: {
      ko: "시급과 연봉을 양방향으로 환산하고 월급·격주급·주급·일급을 한눈에 비교합니다.",
      en: "Convert hourly wages to annual, monthly, biweekly, and weekly pay—or reverse salary to hourly.",
    },
    description: {
      ko: "주 근무시간과 연간 근무주수(기본 40시간·52주 = 연 2,080시간)를 기준으로 시급을 연봉·월급·격주급(Biweekly)·주급으로 환산하거나, 반대로 연봉에서 시간당 임금을 역산합니다.",
      en: "Convert an hourly wage into annual, monthly, biweekly, weekly, and daily gross pay based on your weekly hours and working weeks per year (default 40 hrs × 52 weeks = 2,080 hours), or convert an annual salary back to an hourly rate.",
    },
    guide: {
      ko: ["시급→연봉 또는 연봉→시급 방향을 선택하세요.", "금액과 주당 근무시간, 연간 근무주수를 입력하세요.", "연봉·월급·격주급·주급·시급 환산표를 확인하세요."],
      en: ["Choose Hourly to Salary or Salary to Hourly.", "Enter your rate, hours per week, and paid weeks per year.", "Review the full breakdown across annual, monthly, biweekly, and weekly pay."],
    },
    useCases: {
      ko: ["해외 취업·원격근무 시급 오퍼와 연봉 오퍼 비교", "파트타임 주 25~30시간 기준 연소득 계산", "프리랜서 목표 연봉 대비 적정 시급 산정"],
      en: ["Comparing an hourly job offer against a salaried offer", "Estimating annual income for part-time schedules", "Setting a freelance hourly rate from a target annual salary"],
    },
    keywords: {
      ko: ["시급 연봉 환산기", "달러 시급 연봉", "격주급 계산기"],
      en: ["hourly to salary calculator", "salary to hourly calculator", "annual income calculator", "biweekly pay calculator"],
    },
    faqs: {
      ko: [
        { question: "주 40시간 기준 1년 근무시간은 몇 시간인가요?", answer: "주 40시간 × 52주 = 연 2,080시간이 미국·글로벌 급여 환산의 표준 기준입니다." },
        { question: "무급 휴가가 있으면 어떻게 입력하나요?", answer: "연간 유급 근무주수를 52주 대신 50주 등으로 줄여 입력하면 실제 세전 연소득에 가깝게 계산됩니다." },
      ],
      en: [
        { question: "How many work hours are in a standard full-time year?", answer: "A standard 40-hour workweek over 52 weeks equals 2,080 hours per year." },
        { question: "How do I account for unpaid time off?", answer: "Lower the working weeks per year (for example, from 52 to 50 weeks for two weeks of unpaid vacation) to see your adjusted gross annual pay." },
      ],
    },
  },
  {
    slug: "sales-tax-calculator",
    icon: "percent",
    category: "finance",
    reviewedAt: "2026-11-27",
    title: { ko: "미국 판매세(Sales Tax) 계산기", en: "Sales Tax Calculator" },
    short: {
      ko: "세전 가격에 판매세를 더하거나, 결제 총액에서 세전가와 판매세를 역산합니다.",
      en: "Add sales tax to a pre-tax price or reverse-calculate pre-tax price and tax from a total.",
    },
    description: {
      ko: "미국·캐나다 쇼핑 시 표시 가격(세전)에 주·시 판매세율을 더해 실제 결제 총액을 계산하거나, 영수증 총액에서 세전 가격과 판매세 금액을 역산합니다.",
      en: "Add state and local sales tax to any list price to find the out-the-door total, or reverse-calculate the original pre-tax price and tax paid from a receipt total.",
    },
    guide: {
      ko: ["세금 추가(Add Tax) 또는 세전가 역산(Reverse) 모드를 선택하세요.", "상품 금액과 판매세율(%)을 입력하거나 주요 주 세율 프리셋을 누르세요.", "세전 금액, 판매세, 최종 결제 금액을 확인하세요."],
      en: ["Select Add Sales Tax or Reverse Tax.", "Enter the price and local tax rate, or tap a common rate preset.", "View the pre-tax price, tax amount, and final total."],
    },
    useCases: {
      ko: ["미국 직구·오프라인 쇼핑 시 최종 결제 금액 확인", "영수증 총액에서 부과된 세금 역산", "견적서 작성 시 세율별 합계 계산"],
      en: ["Checking the out-the-door price before checkout", "Backing out sales tax from a receipt total for expense reports", "Estimating tax on invoices and quotes"],
    },
    keywords: {
      ko: ["판매세 계산기", "미국 소비세 계산", "세전가 역산"],
      en: ["sales tax calculator", "reverse sales tax calculator", "tax calculator", "price after tax"],
    },
    faqs: {
      ko: [
        { question: "세전 금액을 역산하는 공식은 무엇인가요?", answer: "세후 총액 ÷ (1 + 세율)로 세전 금액을 구한 뒤, 총액에서 세전 금액을 빼면 판매세 금액이 됩니다." },
        { question: "미국 판매세는 주마다 다른가요?", answer: "네. 주(State) 기본 세율에 카운티·시(Local) 세율이 더해지므로 실제 결제 시에는 구매 지역의 합산 세율을 입력하세요." },
      ],
      en: [
        { question: "How do you reverse-calculate sales tax?", answer: "Divide the tax-inclusive total by (1 + tax rate) to get the pre-tax price, then subtract that from the total to find the tax amount." },
        { question: "Why does my local rate differ from the state rate?", answer: "Many US cities and counties add local sales taxes on top of the state base rate. Enter your combined local rate for an exact total." },
      ],
    },
  },
  {
    slug: "calorie-calculator",
    icon: "heartbeat",
    category: "health",
    reviewedAt: "2026-11-27",
    layout: "wide",
    title: { ko: "하루 권장 칼로리·TDEE 계산기", en: "Calorie & TDEE Calculator" },
    short: {
      ko: "기초대사량(BMR)과 활동량을 바탕으로 하루 유지·감량·증량 칼로리를 계산합니다.",
      en: "Estimate your BMR and daily TDEE calories for weight maintenance, fat loss, or lean gain.",
    },
    description: {
      ko: "Mifflin-St Jeor 공식으로 기초대사량(BMR)을 구하고 활동 계수를 곱해 하루 총 에너지 소비량(TDEE)을 추정합니다. cm/kg와 미국 단위(ft/in/lb)를 모두 지원합니다.",
      en: "Uses the Mifflin-St Jeor equation to estimate Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) across US imperial (ft/in/lb) and metric (cm/kg) units, with suggested targets for weight loss and gain.",
    },
    guide: {
      ko: ["단위(US ft/lb 또는 Metric cm/kg)와 성별·나이·키·체중을 입력하세요.", "평소 주간 활동 수준을 선택하세요.", "BMR, 유지 칼로리(TDEE), 감량·증량 목표 칼로리를 확인하세요."],
      en: ["Pick US (ft/in, lb) or Metric (cm, kg) and enter sex, age, height, and weight.", "Choose the activity level that matches your typical week.", "Review your BMR, maintenance TDEE, and daily calorie targets."],
    },
    useCases: {
      ko: ["다이어트 시 하루 적정 칼로리 적자(−250~−500 kcal) 설정", "근육 증가를 위한 소폭 잉여 칼로리 계획", "활동량 변화에 따른 유지 칼로리 확인"],
      en: ["Setting a sustainable daily calorie deficit for weight loss", "Planning a lean surplus for strength training", "Estimating maintenance calories after a lifestyle change"],
    },
    keywords: {
      ko: ["칼로리 계산기", "TDEE 계산기", "기초대사량 계산기"],
      en: ["calorie calculator", "TDEE calculator", "daily calorie needs", "BMR calculator"],
    },
    faqs: {
      ko: [
        { question: "BMR과 TDEE의 차이는 무엇인가요?", answer: "BMR은 완전히 쉬고 있을 때 생명을 유지하는 최소 열량이고, TDEE는 여기에 일상 활동과 운동 소비량을 모두 더한 하루 총 소비 열량입니다." },
        { question: "계산 결과를 의료 진단으로 써도 되나요?", answer: "아니요. 공식 기반의 일반 추정치이므로 질환이 있거나 극단적 식단을 계획할 때는 의사나 영양사와 상담하세요." },
      ],
      en: [
        { question: "What is the difference between BMR and TDEE?", answer: "BMR is the energy your body burns at complete rest. TDEE multiplies BMR by an activity factor to estimate total daily calories burned." },
        { question: "How accurate is the Mifflin-St Jeor formula?", answer: "It is widely used as one of the most reliable general estimates for adults, though body composition and metabolism vary by individual." },
      ],
    },
  },
  {
    slug: "gpa-calculator",
    icon: "chart",
    category: "daily",
    reviewedAt: "2026-11-27",
    layout: "wide",
    title: { ko: "미국 4.0 학점(GPA) 계산기", en: "GPA Calculator" },
    short: {
      ko: "과목별 성적(A~F)과 학점을 입력해 학기 GPA와 누적 GPA를 계산합니다.",
      en: "Calculate semester and cumulative GPA on the standard 4.0 US college and high school scale.",
    },
    description: {
      ko: "미국 대학·고등학교 표준 4.0 스케일(A=4.0, A-=3.7, B+=3.3 등)로 과목별 학점과 성적을 입력해 이번 학기 GPA를 구하고, 기존 누적 GPA와 이수 학점을 함께 넣어 전체 누적 GPA까지 계산합니다.",
      en: "Add courses with letter grades (A through F on the 4.0 scale) and credit hours to compute semester GPA, quality points, and updated cumulative GPA when combined with prior credits.",
    },
    guide: {
      ko: ["과목별 성적(A, A-, B+ 등)과 학점(Credits)을 입력하세요.", "필요하면 과목을 추가하거나 삭제하세요.", "기존 누적 GPA와 이수 학점을 입력하면 새 누적 GPA도 함께 계산됩니다."],
      en: ["Enter the letter grade and credit hours for each class.", "Add or remove rows to match your course load.", "Optionally enter your previous cumulative GPA and credits to see your updated overall GPA."],
    },
    useCases: {
      ko: ["미국 대학·유학 학기말 예상 GPA 확인", "장학금·졸업 요건 충족을 위한 목표 성적 시뮬레이션", "누적 GPA 변화 계산"],
      en: ["Checking semester GPA before final grades post", "Planning target grades needed for Dean's List or scholarships", "Updating cumulative college or high school GPA"],
    },
    keywords: {
      ko: ["GPA 계산기", "미국 학점 계산기", "4.0 학점 변환"],
      en: ["GPA calculator", "college GPA calculator", "cumulative GPA calculator", "4.0 scale GPA"],
    },
    faqs: {
      ko: [
        { question: "A+와 A는 점수가 다른가요?", answer: "대부분의 미국 대학 4.0 표준 스케일에서는 A+와 A 모두 4.0으로 계산합니다." },
        { question: "Pass/Fail 과목은 어떻게 처리하나요?", answer: "Pass/Fail(P/NP) 과목은 일반적으로 GPA 평점 계산에서 제외되므로 과목 목록에 넣지 않으면 됩니다." },
      ],
      en: [
        { question: "Is an A+ worth more than 4.0?", answer: "On the standard unweighted 4.0 US college scale, both A+ and A equal 4.0 grade points." },
        { question: "Should I include Pass/Fail classes?", answer: "No. Pass/Fail or Withdraw (W) courses normally do not count toward GPA quality points, so leave them out of the list." },
      ],
    },
  },
  {
    slug: "case-converter",
    icon: "text",
    category: "writing",
    reviewedAt: "2026-11-27",
    title: { ko: "영문 대소문자 변환기", en: "Case Converter" },
    short: {
      ko: "텍스트를 Title Case, 대문자, 소문자, camelCase, snake_case로 한 번에 변환합니다.",
      en: "Convert text between Title Case, Sentence case, UPPERCASE, lowercase, camelCase, and snake_case.",
    },
    description: {
      ko: "영어 제목·문서·코드 변수명을 작성할 때 한 번의 클릭으로 문장형(Sentence case), 제목형(Title Case), 전체 대문자·소문자, 그리고 개발용 camelCase·PascalCase·snake_case·kebab-case로 즉시 변환합니다.",
      en: "Transform pasted text into Sentence case, Title Case, UPPERCASE, lowercase, camelCase, PascalCase, snake_case, or kebab-case instantly in your browser without sending text to a server.",
    },
    guide: {
      ko: ["변환할 영문 텍스트를 입력창에 붙여 넣으세요.", "원하는 형식 버튼(Title Case, UPPERCASE, camelCase 등)을 클릭하세요.", "변환된 결과를 복사 버튼으로 바로 복사하세요."],
      en: ["Paste or type your text into the editor.", "Click any case format button (Title Case, Sentence case, UPPERCASE, snake_case, etc.).", "Copy the converted result with one click."],
    },
    useCases: {
      ko: ["블로그·논문·이메일 영문 제목을 Title Case로 정리", "실수로 Caps Lock 켜고 친 문장 복구", "변수명·URL 슬러그(kebab-case) 변환"],
      en: ["Formatting blog headlines and email subject lines in Title Case", "Fixing accidental ALL CAPS paragraphs", "Converting headings into camelCase, snake_case, or kebab-case URL slugs"],
    },
    keywords: {
      ko: ["영문 대소문자 변환기", "대문자 소문자 변환", "Title Case 변환"],
      en: ["case converter", "title case converter", "uppercase to lowercase", "text case converter"],
    },
    faqs: {
      ko: [
        { question: "Title Case는 관사나 전치사도 대문자로 바꾸나요?", answer: "첫 단어와 마지막 단어는 항상 대문자로 바꾸고, 중간의 짧은 관사·접속사·전치사(a, an, the, of, in 등)는 소문자로 유지합니다." },
        { question: "입력한 텍스트가 저장되나요?", answer: "아니요. 모든 텍스트 변환은 브라우저 메모리 안에서만 실행됩니다." },
      ],
      en: [
        { question: "How does Title Case handle small words?", answer: "The first and last words are always capitalized, while short minor words (a, an, the, and, of, in, on, to) stay lowercase in the middle." },
        { question: "Is my text uploaded anywhere?", answer: "No. All conversions run locally in your browser with zero server requests." },
      ],
    },
  },
  {
    slug: "base64-converter",
    icon: "binary",
    category: "digital",
    reviewedAt: "2026-11-27",
    title: { ko: "Base64 인코더 · 디코더", en: "Base64 Encoder & Decoder" },
    short: {
      ko: "한글·UTF-8 텍스트를 Base64로 인코딩하거나 Base64 문자열을 원본으로 디코딩합니다.",
      en: "Encode UTF-8 text to Base64 (standard or URL-safe) or decode Base64 strings locally.",
    },
    description: {
      ko: "UTF-8 인코딩을 안전하게 처리해 영문·한글·이모지 텍스트를 표준 Base64 또는 URL-safe Base64로 변환하고, Base64 문자열을 다시 원본 텍스트로 복원합니다.",
      en: "Safely encode any UTF-8 text into standard or URL-safe Base64, or decode Base64 strings back into readable text directly inside your browser.",
    },
    guide: {
      ko: ["Encode(인코딩) 또는 Decode(디코딩) 모드를 고르세요.", "텍스트나 Base64 문자열을 입력하고 필요 시 URL-safe 옵션을 켜세요.", "결과를 확인하고 복사하세요."],
      en: ["Pick Encode or Decode mode.", "Paste your plain text or Base64 string and optionally toggle URL-safe output.", "Copy the converted output or swap input and output."],
    },
    useCases: {
      ko: ["API 인증 헤더(Basic Auth) 및 JWT 페이로드 확인", "이메일·JSON 전송용 UTF-8 문자열 인코딩", "서버 전송 없이 민감한 토큰 디코딩"],
      en: ["Inspecting API payloads and Basic Auth headers", "Encoding UTF-8 strings for JSON or data URIs", "Decoding tokens locally without pasting secrets into third-party servers"],
    },
    keywords: {
      ko: ["Base64 인코딩", "Base64 디코딩", "Base64 변환기"],
      en: ["base64 encode", "base64 decode", "base64 converter", "base64 decoder online"],
    },
    faqs: {
      ko: [
        { question: "Base64는 암호화인가요?", answer: "아닙니다. Base64는 바이너리 데이터를 텍스트로 표현하는 인코딩 방식일 뿐 누구나 쉽게 디코딩할 수 있으므로 비밀번호 암호화 용도로 쓰면 안 됩니다." },
        { question: "URL-safe Base64는 무엇이 다른가요?", answer: "URL에서 문제가 되는 `+`와 `/`를 `-`와 `_`로 바꾸고 끝의 `=` 패딩을 생략합니다." },
      ],
      en: [
        { question: "Is Base64 encryption?", answer: "No. Base64 is an encoding scheme, not encryption—anyone can decode it instantly. Never rely on Base64 alone to protect secrets." },
        { question: "What is URL-safe Base64?", answer: "URL-safe Base64 replaces + and / with - and _ and strips trailing = padding so values can be placed safely in URLs and JWTs." },
      ],
    },
  },
  {
    slug: "url-encoder",
    icon: "globe",
    category: "digital",
    reviewedAt: "2026-11-27",
    title: { ko: "URL 인코더 · 디코더", en: "URL Encoder & Decoder" },
    short: {
      ko: "한글 URL과 쿼리 파라미터를 퍼센트 인코딩·디코딩하고 파라미터를 분해해 보여줍니다.",
      en: "Percent-encode or decode URLs and query parameters locally with instant parameter parsing.",
    },
    description: {
      ko: "공백, 한글, 특수문자가 포함된 URL이나 쿼리 값을 RFC 3986 방식(`encodeURIComponent` / `encodeURI`)으로 인코딩·디코딩하고, 입력이 완전한 URL이면 쿼리 파라미터(Key=Value) 목록을 함께 분석해 보여 줍니다.",
      en: "Encode or decode URLs and query parameter values using encodeURIComponent or encodeURI, and automatically inspect parsed query parameters for full URLs.",
    },
    guide: {
      ko: ["Encode 또는 Decode와 인코딩 방식(Component / Full URL)을 선택하세요.", "URL이나 텍스트를 입력창에 붙여 넣으세요.", "변환 결과와 하단의 쿼리 파라미터 분석 표를 확인하세요."],
      en: ["Choose Encode or Decode and select Component vs Full URL mode.", "Paste your URL or query string into the input box.", "Copy the result or inspect the parsed query parameters below."],
    },
    useCases: {
      ko: ["한글 URL이 `%EC%...` 형태로 깨져 보일 때 읽기 쉽게 디코딩", "UTM 파라미터·리다이렉트 URL 안전하게 인코딩", "긴 쿼리스트링의 키-값 쌍 한눈에 확인"],
      en: ["Decoding percent-encoded URLs into readable text", "Safely encoding query parameters and redirect URLs", "Auditing UTM tracking parameters in marketing links"],
    },
    keywords: {
      ko: ["URL 인코더", "URL 디코더", "한글 URL 변환"],
      en: ["URL encoder", "URL decoder", "percent encoding online", "decode URL"],
    },
    faqs: {
      ko: [
        { question: "encodeURIComponent와 encodeURI의 차이는 무엇인가요?", answer: "encodeURIComponent는 쿼리 값에 들어갈 `:`, `/`, `?`, `&`까지 모두 인코딩하고, encodeURI는 전체 URL 구조를 유지하면서 한글·공백만 인코딩합니다." },
        { question: "공백이 `+`로 되어 있는 쿼리도 디코딩되나요?", answer: "네. 폼 쿼리스트링의 `+` 공백 표기를 함께 처리할 수 있는 옵션을 제공합니다." },
      ],
      en: [
        { question: "When should I use encodeURIComponent vs encodeURI?", answer: "Use encodeURIComponent for individual query parameter values (encodes ?, &, /, =). Use encodeURI when encoding a complete URL while keeping its structure intact." },
        { question: "Does Decode handle + signs as spaces?", answer: "Yes, you can toggle form-encoded + handling when decoding query strings." },
      ],
    },
  },
  {
    slug: "color-converter",
    icon: "squares",
    category: "digital",
    reviewedAt: "2026-11-27",
    title: { ko: "HEX · RGB · HSL 색상 변환기", en: "Color Converter (HEX, RGB & HSL)" },
    short: {
      ko: "HEX, RGB, HSL 색상 코드를 양방향 변환하고 WCAG 명암비(AA·AAA)를 확인합니다.",
      en: "Convert colors between HEX, RGB, and HSL with live preview and WCAG AA/AAA contrast ratios.",
    },
    description: {
      ko: "웹 디자인과 CSS 작업에 자주 쓰는 HEX(`#7C0E44`), RGB, HSL 색상 값을 서로 변환하고, 흰색·검정색 텍스트 대비 WCAG 2.1 명암비(AA·AAA 통과 여부)를 실시간으로 확인합니다.",
      en: "Convert any color between HEX, RGB, and HSL formats using the color picker or direct inputs, and instantly check WCAG 2.1 contrast ratios against white and black text.",
    },
    guide: {
      ko: ["색상 피커를 고르거나 HEX(#RRGGBB), RGB, HSL 값을 입력하세요.", "변환된 CSS 코드를 클릭해 바로 복사하세요.", "하단 WCAG 명암비 표에서 흰색/검정 텍스트 가독성을 확인하세요."],
      en: ["Use the color picker or type a HEX, RGB, or HSL value.", "Copy the formatted CSS value with one click.", "Check the WCAG AA/AAA contrast ratios against white and black text."],
    },
    useCases: {
      ko: ["디자인 시안의 HEX 색상을 CSS RGB/HSL로 변환", "버튼 배경색과 글자색의 접근성 명암비(4.5:1 이상) 점검", "브랜드 컬러 팔레트 작업"],
      en: ["Converting design-system HEX codes into CSS RGB or HSL", "Verifying WCAG 4.5:1 AA text contrast on buttons and badges", "Inspecting and copying brand colors quickly"],
    },
    keywords: {
      ko: ["색상 변환기", "HEX RGB 변환", "명암비 계산기"],
      en: ["color converter", "hex to rgb", "rgb to hex", "color contrast checker"],
    },
    faqs: {
      ko: [
        { question: "WCAG AA 기준 명암비는 몇 대 몇인가요?", answer: "일반 본문 텍스트는 최소 4.5:1, 큰 텍스트(18pt 이상 또는 14pt 굵게)는 3:1 이상이면 AA 기준을 충족합니다." },
        { question: "3자리 HEX 코드(#F0A)도 입력할 수 있나요?", answer: "네. 3자리 축약 HEX 코드도 자동으로 6자리 표준 HEX로 인식해 변환합니다." },
      ],
      en: [
        { question: "What contrast ratio is required for WCAG AA?", answer: "WCAG 2.1 Level AA requires at least 4.5:1 for normal text and 3:1 for large text (18pt+ or 14pt bold)." },
        { question: "Can I enter 3-digit shorthand HEX codes?", answer: "Yes. Shorthand codes like #7c4 or #fff are automatically expanded to full 6-digit HEX values." },
      ],
    },
  },
];
