# 약물 계산기 계산식 근거

화면: `modules/drug_calculator.html` · 계산식: `js/drug_calc.js` · 검산: `docs/drug_calc_test.js` (78개, 손계산·교과서 수치와 대조)

원칙: **계산기는 산수만 한다.** 투여 용량(mg/kg, mL/kg)은 넣지 않았고, 처방한 값을 그대로 입력한다. 약물 프리셋은 원액 농도만 채우며 병원 바이알과 다르면 고쳐 쓴다.

## 1. 농도 혼합 (HTS, 포도당 등)

- 혼합 전후 용질량 보존: `A%·Va + B%·Vb = 목표%·(Va+Vb)` (alligation)
  - 완성 총량 V: `Va = V×(목표−B)/(A−B)`, `Vb = V − Va`
  - 기존 B 용액 V mL에 A 추가: `Va = V×(목표−B)/(A−목표)`
- 부피는 그대로 더해진다고 가정(수용액에서 오차 무시 가능).
- NaCl: 1% = 10 mg/mL, 분자량 58.44 → Na `%×0.1711 mEq/mL`, 이론 삼투농도 `%×342 mOsm/L`
  - 검산: 0.9% = 154 mEq/L·308 mOsm/L, 3% = 513 mEq/L, 7.2% = 1,232 mEq/L·2,464 mOsm/L, 23.4% = 4 mEq/mL
- 근거: Ansel's Pharmaceutical Calculations (Stoklosa & Ansel), Alligation 장.
- 빠른 설정의 A = 11.2%는 요청 예시 값. 병원 고장성 식염수 제품 농도로 바꿔 쓸 것.

## 2. CRI

- 시간당 약량 = 용량 × 체중 (mcg/kg/min ×60÷1000, mcg/kg/hr ÷1000, mg/kg/day ÷24 → mg/hr)
- 원액 펌프: `mL/hr = (mg/hr) ÷ (mg/mL)`
- 희석: `넣을 약 = (mg/hr) × 총량 ÷ 주입 속도`, 원액 mL = 약량 ÷ 원액 농도, 나머지 희석액
- 정확히 하려면 수액백에서 넣을 원액만큼 먼저 빼고 넣는다(계산은 총량 기준).
- 근거: Plumb's Veterinary Drug Handbook; Silverstein & Hopper, Small Animal Critical Care Medicine.
- 프리셋 농도: fentanyl 50 mcg/mL, lidocaine 2% = 20 mg/mL, ketamine 50 mg/mL, dexmedetomidine 0.5 mg/mL(동물용), dobutamine 12.5 mg/mL, norepinephrine 1 mg/mL, metoclopramide 5 mg/mL, furosemide 10 mg/mL, regular insulin 100 U/mL — **병원 재고 바이알로 확인 필요**.

## 3. KCl 보충

| 혈청 K (mEq/L) | 수액 1 L에 추가할 KCl | 최대 속도 (mL/kg/hr) |
|---|---|---|
| < 2.0 | 80 mEq | 6 |
| 2.1–2.5 | 60 | 8 |
| 2.6–3.0 | 40 | 12 |
| 3.1–3.5 | 28 | 18 |
| 3.6–5.0 | 20 | 25 |

- 표 값은 “추가할 양”. 최대 속도 열은 추가량 × 속도 ≈ 0.5 mEq/kg/hr가 되도록 정해진 것(검산 포함).
- 계산기는 수액 자체 K(LRS 4, Plasma-Lyte A 5)와 넣은 앰플 부피까지 반영한 최종 K로 `mEq/kg/hr`를 다시 계산해 0.5 초과면 빨간 경고.
- 경계값(2.0, 2.5 …)은 낮은 쪽 구간에 넣음(더 많이 보충하는 쪽).
- 근거: DiBartola SP, Fluid, Electrolyte, and Acid-Base Disorders in Small Animal Practice (Greene & Scott 표). 같은 표: Vet Clin North Am Small Anim Pract 2017, doi:10.1016/j.cvsm.2016.09.013, Table 2 — https://pmc.ncbi.nlm.nih.gov/articles/PMC7185384/table/tbl2
- KCl 앰플: 15% KCl = 150 mg/mL ÷ 74.55 = 2.01 mEq/mL. 제품 라벨 확인.

## 4. 수액 속도

- 유지량: 개 `132 × BW^0.75`, 고양이 `80 × BW^0.75` mL/day
- 탈수 보충: `체중(kg) × 탈수% × 10` mL를 보충 시간에 나눔
- 속도 = 유지량/24 + 탈수 보충/시간 + 지속 손실/24, 방울 수 = mL/hr × gtt/mL ÷ 60
- 근거: 2024 AAHA Fluid Therapy Guidelines for Dogs and Cats, JAAHA 2024;60:131–163 — https://pubmed.ncbi.nlm.nih.gov/38885492/ · 유지 수액 표 https://aaha.org/aaha-guidelines/fluid-therapy/quick-reference-fluid-tables/maintenance-fluid-rates/ · MSD Vet Manual(같은 공식)
- 쇼크 볼루스는 넣지 않음.

## 5. 중탄산나트륨

- 결핍량(mEq) = `0.3 × 체중(kg) × base deficit`, mL = mEq ÷ (`%×10÷84.01` mEq/mL; 8.4% = 1.0, 7% = 0.833)
- 화면에 1/4, 1/2 양을 같이 표시. base deficit 10 미만이면 “일상적 교정 안 함” 안내.
- 근거: DiBartola SP, 같은 책 대사성 산증 장(계산량의 1/4~1/2만 천천히, 혈액가스 재검). 고양이 2 mEq/kg 초과 시 주의: “Effect of sodium bicarbonate infusion on serum osmolality, electrolyte concentrations, and blood gas tensions in cats”, Am J Vet Res 1991.
- 참고: 자료마다 첫 투여 비율이 1/3, 1/4~1/2 등으로 다름.
