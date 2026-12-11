# 약물 계산기 계산식 근거

화면: `modules/drug_calculator.html` · 계산식: `js/drug_calc.js` · 검산: `docs/drug_calc_test.js` (98개, 손계산·교과서 수치와 대조)

원칙: **계산기는 산수만 한다.** 투여 용량(mg/kg, mL/kg)은 넣지 않았고, 처방한 값을 그대로 입력한다. 약물 프리셋은 원액 농도만 채우며 병원 바이알과 다르면 고쳐 쓴다.

## 1. HTS (11.7% NaCl 희석)

- 진한 용액은 병원 재고인 11.7% NaCl로 고정, 섞을 용액은 생리식염수(0.9%) 또는 주사용수(0%) 중 선택.
- 혼합 전후 NaCl 양 보존: `11.7·Va + B·Vb = 목표·(Va+Vb)` → `Va = 총량×(목표−B)/(11.7−B)` (alligation)
  - 예: 7.2% 100 mL = 11.7% 58.3 mL + NS 41.7 mL, 또는 11.7% 61.5 mL + 주사용수 38.5 mL
- NaCl: 1% = 10 mg/mL, 분자량 58.44 → Na `%×0.1711 mEq/mL`, 이론 삼투농도 `%×342 mOsm/L` (0.9% = 154 mEq/L·308, 7.2% = 1,232 mEq/L·2,464)
- 근거: Ansel's Pharmaceutical Calculations, Alligation 장.

## 2. CRI

- 시간당 약량 = 용량 × 체중 (mcg/kg/min ×60÷1000, mcg/kg/hr ÷1000, mg/kg/day ÷24 → mg/hr)
- 원액 펌프: `mL/hr = (mg/hr) ÷ (mg/mL)`
- 희석: `넣을 약 = (mg/hr) × 총량 ÷ 주입 속도`, 원액 mL = 약량 ÷ 원액 농도, 나머지 희석액
- 정확히 하려면 수액백에서 넣을 원액만큼 먼저 빼고 넣는다(계산은 총량 기준).
- 근거: Plumb's Veterinary Drug Handbook; Silverstein & Hopper, Small Animal Critical Care Medicine.
- 약물은 dobutamine 12.5, norepinephrine 1, metoclopramide 5, furosemide 10 mg/mL 네 가지만(원장 결정 2026-12-11). 농도 칸은 고칠 수 있음 — **병원 바이알로 확인 필요**.

## 3. KCl 보충

| 혈청 K (mEq/L) | 수액 1 L에 추가할 KCl | 최대 속도 (mL/kg/hr) |
|---|---|---|
| < 2.0 | 80 mEq | 6 |
| 2.1–2.5 | 60 | 8 |
| 2.6–3.0 | 40 | 12 |
| 3.1–3.5 | 28 | 18 |
| 3.6–5.0 | 20 | 25 |

- 원 표 값은 “추가할 양”이지만, **병원은 표 값을 최종 K 목표로 보고 수액 자체 K만큼 빼고 넣는다** (원장 결정 2026-12-11): 넣을 KCl(mEq) = (목표 − 수액 자체 K) × 0.5 L. 넣은 앰플 부피만큼 최종 K는 목표보다 약간 낮게 나옴(예: PSA 목표 60 → 58.4). 최대 속도 열은 추가량 × 속도 ≈ 0.5 mEq/kg/hr가 되도록 정해진 것(검산 포함).
- KCl 앰플은 2 mEq/mL 고정(병원 제품).
- KCl 첨가 수액은 500 mL 고정(원장 결정 2026-12-11).
- 수액 자체 K는 수액 종류를 고르면 라벨의 KCl g/L × 1000 ÷ 74.55로 계산 (식약처 허가 성분, health.kr):
  - 생리식염수·5% 포도당 0 / 하트만(이노엔, 병원 사용 제품) KCl 0.4 g/L → 5.37 mEq/L / 플라스마솔루션A KCl 0.37 g/L → 4.96
  - 하트만은 회사마다 KCl이 다름(대한약품은 0.3 g/L → 4.02). 병원은 이노엔 사용(원장 확인 2026-12-11).
- 계산기는 수액 자체 K와 넣은 앰플 부피까지 반영한 최종 K로 `mEq/kg/hr`를 다시 계산해 0.5 초과면 빨간 경고.
- 경계값(2.0, 2.5 …)은 낮은 쪽 구간에 넣음(더 많이 보충하는 쪽).
- 근거: DiBartola SP, Fluid, Electrolyte, and Acid-Base Disorders in Small Animal Practice (Greene & Scott 표). 같은 표: Vet Clin North Am Small Anim Pract 2017, doi:10.1016/j.cvsm.2016.09.013, Table 2 — https://pmc.ncbi.nlm.nih.gov/articles/PMC7185384/table/tbl2
- KCl 앰플: 15% KCl = 150 mg/mL ÷ 74.55 = 2.01 mEq/mL. 제품 라벨 확인.

## 4. 인 보충 (인산 제품을 수액에 섞기)

- 수액량은 100 mL 고정(원장 결정 2026-12-11).
- 시간당 인 = 용량(mmol/kg/hr) × 체중, 수액 100 mL에 넣을 인 = 시간당 인 × 100 ÷ 수액 속도, 제품 mL = mmol ÷ 제품 P 농도
- 인산칼륨이면 같이 들어가는 K = 제품 mL × 제품 K 농도 → 수액 자체 K와 합쳐 K mEq/kg/hr 다시 계산(0.5 초과 경고). 다른 수액의 KCl은 따로 합산해야 함.
- 병원 제품: **포스텐주 20 mL (JW중외제약, 인산이수소칼륨)** — 1 mL 중 KH₂PO₄ 136.1 mg(20 mL 중 2,722 mg). 136.1 ÷ 136.09 = 인 1 mmol/mL · K 1 mEq/mL로 고정. 출처: 드럭인포 성분 표기, 판매처 제품 정보("1 mL는 인 1 mmol과 칼륨 1 mmol 함유"). 허가 효능: 칼륨결핍을 수반하는 저인산혈증.
- 용량은 주치의가 입력(직접 입력 또는 0.01/0.02/0.03/0.06/0.09/0.12 버튼). 0.01–0.12 mmol/kg/hr 밖이면 경고(원장 결정 2026-12-11). 참고 범위: 0.01–0.03 mmol/kg/hr(DiBartola·Plumb's에 흔히 인용 — 원문 직접 확인은 못 함, Cornell 자료 403), 중증·DKA 0.03–0.12 mmol/kg/hr (Cornell SACCM DKA 자료). 개 증례에서 0.022 mmol/kg/hr 사용 (JAAHA 2015;51(3):161).
- 칼슘 함유 수액(하트만)과 섞으면 인산칼슘 침전 → 하트만을 고르면 빨간 경고. 생리식염수 등 칼슘 없는 수액 사용 (WikiVet; 일반 약학 상식, 병원 약제 호환표로 확인 권장).

## 5. 수액 속도

- 유지량: 개 `132 × BW^0.75`, 고양이 `80 × BW^0.75` mL/day
- 탈수 보충: `체중(kg) × 탈수% × 10` mL를 보충 시간에 나눔
- 속도 = 유지량/24 + 탈수 보충/시간 + 지속 손실/24 (펌프 사용 전제, 방울 수 계산 없음)
- 근거: 2024 AAHA Fluid Therapy Guidelines for Dogs and Cats, JAAHA 2024;60:131–163 — https://pubmed.ncbi.nlm.nih.gov/38885492/ · 유지 수액 표 https://aaha.org/aaha-guidelines/fluid-therapy/quick-reference-fluid-tables/maintenance-fluid-rates/ · MSD Vet Manual(같은 공식)
- 쇼크 볼루스는 넣지 않음.

## 6. 중탄산나트륨

- 결핍량(mEq) = `0.3 × 체중(kg) × base deficit`, mL = mEq ÷ (`%×10÷84.01` mEq/mL; 8.4% = 1.0, 7% = 0.833)
- 화면에 1/4, 1/2 양을 같이 표시. base deficit 10 미만이면 “일상적 교정 안 함” 안내.
- 근거: DiBartola SP, 같은 책 대사성 산증 장(계산량의 1/4~1/2만 천천히, 혈액가스 재검). 고양이 2 mEq/kg 초과 시 주의: “Effect of sodium bicarbonate infusion on serum osmolality, electrolyte concentrations, and blood gas tensions in cats”, Am J Vet Res 1991.
- 참고: 자료마다 첫 투여 비율이 1/3, 1/4~1/2 등으로 다름.
