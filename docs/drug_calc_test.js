// 약물 계산기 검산: node docs/drug_calc_test.js
// 기대값은 손계산·교과서 수치로 따로 적은 것 (계산 코드를 복사하지 않음).
const DC = require("../js/drug_calc.js");
let fail = 0, n = 0;
const eq = (name, got, want, tol = 0.01) => {
  n++;
  const ok = Math.abs(got - want) <= tol;
  if (!ok) fail++;
  console.log(`${ok ? "OK  " : "FAIL"} ${name}: ${got} (기대 ${want})`);
};
const isErr = (name, r) => { n++; const ok = !!r.err; if (!ok) fail++; console.log(`${ok ? "OK  " : "FAIL"} ${name}: ${r.err || "오류 없음"}`); };

// ── 1. 혼합 ──
// 11.2% + 0.9% → 7.2%, 100 mL: A = 100×6.3/10.3 = 61.165, B = 38.835
let r = DC.mix({ ca: 11.2, cb: 0.9, ct: 7.2, vol: 100, mode: "total" });
eq("HTS A mL", r.va, 61.165); eq("HTS B mL", r.vb, 38.835); eq("HTS 검산 %", r.check, 7.2, 1e-9);
// 용질량 직접 확인: 61.165×11.2 + 38.835×0.9 = 685.05 + 34.95 = 720 mg/100mL·%  → 720/100 = 7.2
eq("HTS 용질 g", (r.va * 11.2 + r.vb * 0.9) / 100, 7.2, 1e-9);
// 23.4% + 0.9% → 7.2%, 30 mL (교과서 흔한 예: 23.4% 1 : 생리식염수 약 2.6 → 23.4% 8.4 mL + NS 21.6 mL)
r = DC.mix({ ca: 23.4, cb: 0.9, ct: 7.2, vol: 30, mode: "total" });
eq("23.4→7.2 A mL", r.va, 8.4); eq("23.4→7.2 B mL", r.vb, 21.6);
// 50% 포도당을 0%(NS 등) 1000 mL 백 → 5%: 빼고 넣기 = 100 mL, 그냥 추가 = 1000×5/45 = 111.11
eq("5% DW 총량기준", DC.mix({ ca: 50, cb: 0, ct: 5, vol: 1000, mode: "total" }).va, 100);
r = DC.mix({ ca: 50, cb: 0, ct: 5, vol: 1000, mode: "add" });
eq("5% DW 추가", r.va, 111.111); eq("5% DW 추가 검산", r.check, 5, 1e-9); eq("추가 총량", r.total, 1111.111);
eq("2.5% DW 추가 250 mL", DC.mix({ ca: 50, cb: 0, ct: 2.5, vol: 250, mode: "add" }).va, 13.158); // 250×2.5/47.5
isErr("목표가 범위 밖", DC.mix({ ca: 11.2, cb: 0.9, ct: 12, vol: 100, mode: "total" }));
isErr("A=B", DC.mix({ ca: 5, cb: 5, ct: 5, vol: 100, mode: "total" }));
isErr("추가 모드 목표=A", DC.mix({ ca: 10, cb: 0, ct: 10, vol: 100, mode: "add" }));
eq("목표=B면 A 0", DC.mix({ ca: 10, cb: 0.9, ct: 0.9, vol: 100, mode: "total" }).va, 0);
// NaCl 수치 (교과서: 0.9% 154 mEq/L·308 mOsm/L, 3% 513 mEq/L, 7.2% 1232 mEq/L·2464 mOsm/L, 23.4% 4 mEq/mL)
eq("0.9% Na mEq/L", DC.naclNaMeqPerMl(0.9) * 1000, 154, 0.5);
eq("0.9% mOsm/L", DC.naclOsm(0.9), 308, 0.5);
eq("3% Na mEq/L", DC.naclNaMeqPerMl(3) * 1000, 513, 0.5);
eq("7.2% Na mEq/L", DC.naclNaMeqPerMl(7.2) * 1000, 1232, 0.5);
eq("7.2% mOsm/L", DC.naclOsm(7.2), 2464, 1);
eq("23.4% Na mEq/mL", DC.naclNaMeqPerMl(23.4), 4.0, 0.01);

// ── 2. CRI ──
// 10 kg, fentanyl 5 mcg/kg/hr, 50 mcg/mL → 50 mcg/hr = 0.05 mg/hr → 1 mL/hr
r = DC.cri({ bw: 10, dose: 5, unit: "mcg/kg/hr", conc: 50, concUnit: "mcg/mL", mode: "direct" });
eq("fentanyl mg/hr", r.perHr, 0.05, 1e-9); eq("fentanyl mL/hr", r.rateMl, 1, 1e-9);
// 같은 걸 mg/mL(0.05)로 넣어도 같아야 함
eq("fentanyl mg/mL 단위", DC.cri({ bw: 10, dose: 5, unit: "mcg/kg/hr", conc: 0.05, concUnit: "mg/mL", mode: "direct" }).rateMl, 1, 1e-9);
// 20 kg, lidocaine 50 mcg/kg/min = 20×50×60 = 60,000 mcg/hr = 60 mg/hr; 2% = 20 mg/mL → 3 mL/hr
eq("lidocaine mL/hr", DC.cri({ bw: 20, dose: 50, unit: "mcg/kg/min", conc: 20, concUnit: "mg/mL", mode: "direct" }).rateMl, 3, 1e-9);
// 희석: 20 kg lidocaine 50 mcg/kg/min, 1000 mL 수액을 60 mL/hr로 → 60 mg/hr × 1000/60 = 1000 mg = 50 mL 원액
r = DC.cri({ bw: 20, dose: 50, unit: "mcg/kg/min", conc: 20, concUnit: "mg/mL", mode: "dilute", vol: 1000, rate: 60 });
eq("lido 백 mg", r.amt, 1000, 1e-9); eq("lido 백 원액 mL", r.stockMl, 50, 1e-9); eq("lido 백 희석액", r.diluent, 950, 1e-9);
eq("lido 최종 농도 mg/mL", r.finalConc, 1, 1e-9); eq("lido 백 시간", r.hours, 16.667);
// 검산: 최종 1 mg/mL × 60 mL/hr = 60 mg/hr ÷ 20 kg = 3 mg/kg/hr = 50 mcg/kg/min
eq("lido 역산 mcg/kg/min", r.finalConc * 60 / 20 * 1000 / 60, 50, 1e-9);
// 5 kg dobutamine 5 mcg/kg/min, 50 mL 시린지 2 mL/hr: 1.5 mg/hr ×50/2 = 37.5 mg = 3 mL (12.5 mg/mL)
r = DC.cri({ bw: 5, dose: 5, unit: "mcg/kg/min", conc: 12.5, concUnit: "mg/mL", mode: "dilute", vol: 50, rate: 2 });
eq("dobu mg/hr", r.perHr, 1.5, 1e-9); eq("dobu 원액 mL", r.stockMl, 3, 1e-9); eq("dobu 희석액", r.diluent, 47, 1e-9);
// metoclopramide 2 mg/kg/day, 10 kg → 20 mg/day = 0.8333 mg/hr; 5 mg/mL → 0.1667 mL/hr
eq("metoclo mL/hr", DC.cri({ bw: 10, dose: 2, unit: "mg/kg/day", conc: 5, concUnit: "mg/mL", mode: "direct" }).rateMl, 0.16667, 1e-4);
// insulin 0.1 U/kg/hr, 5 kg, 250 mL을 10 mL/hr → 0.5 U/hr ×25 = 12.5 U = 0.125 mL
r = DC.cri({ bw: 5, dose: 0.1, unit: "U/kg/hr", conc: 100, concUnit: "U/mL", mode: "dilute", vol: 250, rate: 10 });
eq("insulin U", r.amt, 12.5, 1e-9); eq("insulin mL", r.stockMl, 0.125, 1e-9);
isErr("U ↔ mg 단위 섞임", DC.cri({ bw: 5, dose: 0.1, unit: "U/kg/hr", conc: 100, concUnit: "mg/mL", mode: "direct" }));
isErr("원액이 총량 초과", DC.cri({ bw: 30, dose: 100, unit: "mcg/kg/min", conc: 20, concUnit: "mg/mL", mode: "dilute", vol: 10, rate: 1 }));

// ── 3. KCl ──
const row = k => DC.kRow(k) && DC.kRow(k).add;
eq("K 1.8 → 80", row(1.8), 80); eq("K 2.0 → 80", row(2.0), 80); eq("K 2.3 → 60", row(2.3), 60);
eq("K 2.5 → 60", row(2.5), 60); eq("K 2.8 → 40", row(2.8), 40); eq("K 3.0 → 40", row(3.0), 40);
eq("K 3.3 → 28", row(3.3), 28); eq("K 3.5 → 28", row(3.5), 28); eq("K 4.0 → 20", row(4.0), 20); eq("K 5.0 → 20", row(5.0), 20);
n++; if (DC.kRow(5.5) !== null) { fail++; console.log("FAIL K 5.5 → 표 밖"); } else console.log("OK   K 5.5 → 표 밖");
// 표의 최대 속도가 0.5 mEq/kg/hr 원칙과 맞는지: 추가량 × 최대속도 ≤ 0.505
DC.K_TABLE.forEach(t => eq(`표 ${t.label} 속도×농도`, t.add * t.maxRate / 1000, 0.5, 0.021));
// 1 L NS(0)에 40 mEq/L, 2 mEq/mL → 40 mEq = 20 mL. 최종 K = 40/1.02 = 39.216
r = DC.kcl({ targetPerL: 40, bagMl: 1000, baseK: 0, kConc: 2, bw: 10, rate: 50 });
eq("KCl mEq", r.mEq, 40); eq("KCl mL", r.ml, 20); eq("최종 K", r.finalK, 39.216);
eq("K mEq/kg/hr", r.kPerKgHr, 39.216 * 50 / 1000 / 10, 1e-4);         // 0.196
eq("0.5 상한 mL/hr", r.maxMlHr, 0.5 * 1000 / 39.216 * 10, 0.01);        // 127.5
// 빼고 넣기: 500 mL LRS(4)에 목표 20 mEq/L → (20−4)×0.5 = 8 mEq = 4 mL; 최종 K = (8+2)/0.504 = 19.841
r = DC.kcl({ targetPerL: 20, bagMl: 500, baseK: 4, kConc: 2 });
eq("LRS KCl mEq", r.mEq, 8); eq("LRS KCl mL", r.ml, 4); eq("LRS 최종 K", r.finalK, 19.841);
isErr("목표 ≤ 수액 자체 K", DC.kcl({ targetPerL: 4, bagMl: 500, baseK: 5, kConc: 2 }));

// ── 4. 수액 ──
// 개 10 kg: 132 × 10^0.75 = 132 × 5.6234 = 742.29 mL/day
r = DC.fluid({ sp: "dog", bw: 10 });
eq("개 10kg 유지 mL/day", r.maint, 742.29, 0.05); eq("개 10kg mL/hr", r.rate, 30.93, 0.01);
// 고양이 4 kg: 80 × 4^0.75 = 80 × 2.8284 = 226.27
eq("고양이 4kg 유지", DC.fluid({ sp: "cat", bw: 4 }).maint, 226.27, 0.05);
// AAHA 표 값과 비교 (개 20 kg ≈ 1248 mL/day, 고양이 5 kg ≈ 267 mL/day)
eq("개 20kg 유지", DC.fluid({ sp: "dog", bw: 20 }).maint, 1248.4, 0.5);
eq("고양이 5kg 유지", DC.fluid({ sp: "cat", bw: 5 }).maint, 267.5, 0.5);
// 개 10 kg, 탈수 6%, 12시간 보충, 손실 120 mL/day: 결핍 600 mL → 50 mL/hr + 30.93 + 5 = 85.93
r = DC.fluid({ sp: "dog", bw: 10, dehyd: 6, hours: 12, loss: 120, gtt: 20 });
eq("탈수 결핍 mL", r.deficit, 600); eq("총 속도", r.rate, 85.93, 0.01);
eq("20 gtt 방울/분", r.gttMin, 85.93 * 20 / 60, 0.01); eq("초/방울", r.secPerDrop, 60 / (85.93 / 3), 0.01);

// ── 5. 중탄산 ──
// 10 kg, BD 15: 0.3×10×15 = 45 mEq; 8.4% = 1.0 mEq/mL → 45 mL; 1/4 = 11.25
r = DC.bicarb({ bw: 10, bd: 15, pct: 8.4 });
eq("NaHCO3 mEq", r.mEq, 45, 1e-9); eq("8.4% mL", r.ml, 45, 0.01); eq("1/4 mEq", r.q, 11.25, 1e-9); eq("1/2 mL", r.hMl, 22.5, 0.01);
eq("8.4% mEq/mL", DC.bicarbMeqPerMl(8.4), 1.0, 0.001); eq("7% mEq/mL", DC.bicarbMeqPerMl(7), 0.833, 0.001);
eq("BE −15 입력도 같게", DC.bicarb({ bw: 10, bd: -15, pct: 8.4 }).mEq, 45, 1e-9);

// ── HTS 11.7% 고정 ──
// NS: 100×(7.2−0.9)/(11.7−0.9) = 630/10.8 = 58.333 / 주사용수: 100×7.2/11.7 = 61.538
eq("11.7+NS→7.2 100mL", DC.mix({ ca: 11.7, cb: 0.9, ct: 7.2, vol: 100, mode: "total" }).va, 58.333);
eq("11.7+주사용수→7.2 100mL", DC.mix({ ca: 11.7, cb: 0, ct: 7.2, vol: 100, mode: "total" }).va, 61.538);
eq("11.7+NS→3 50mL", DC.mix({ ca: 11.7, cb: 0.9, ct: 3, vol: 50, mode: "total" }).va, 9.722); // 50×2.1/10.8

// ── 수액 자체 K (KCl g/L ÷ 74.55) ──
eq("NS K", DC.fluidK("ns"), 0, 1e-9);
eq("하트만 이노엔 0.4 g/L", DC.fluidK("hart"), 5.366, 0.001);
// 포스텐: 136.1 mg/mL ÷ 136.09 = 1.0001 mmol/mL
eq("포스텐 P mmol/mL", DC.PHOSTEN.p, 1, 0.001); eq("포스텐 K mEq/mL", DC.PHOSTEN.k, 1, 0.001);
eq("플라스마솔루션A 0.37 g/L", DC.fluidK("psa"), 4.963, 0.001);
// 하트만(이노엔) 500 mL 목표 20: (20−5.366)×0.5 = 7.317 mEq = 3.658 mL, 최종 K = 10/0.503658 = 19.855
r = DC.kcl({ targetPerL: 20, bagMl: 500, baseK: DC.fluidK("hart"), kConc: DC.KCL_AMP });
eq("하트만 KCl mEq", r.mEq, 7.317); eq("하트만 KCl mL", r.ml, 3.658); eq("하트만 최종 K", r.finalK, 19.855);
// 플라스마솔루션A 500 mL 목표 60 (혈청 K 2.5): (60−4.963)×0.5 = 27.518 mEq = 13.759 mL, 최종 K = 30/0.513759 = 58.393
r = DC.kcl({ targetPerL: 60, bagMl: 500, baseK: DC.fluidK("psa"), kConc: DC.KCL_AMP });
eq("PSA KCl mEq", r.mEq, 27.518); eq("PSA KCl mL", r.ml, 13.759); eq("PSA 최종 K", r.finalK, 58.393);
// 포스텐: 10 kg 0.03 mmol/kg/hr, NS 500 mL 25 mL/hr → 6 mmol = 6 mL, K 6 mEq, 최종 K 6/0.506 = 11.858
r = DC.phos({ bw: 10, dose: 0.03, pConc: DC.PHOSTEN.p, kConc: DC.PHOSTEN.k, bagMl: 500, rate: 25, baseK: 0 });
eq("포스텐 mL", r.ml, 6, 0.001); eq("포스텐 K mEq", r.kMeq, 6, 1e-9); eq("포스텐 최종 K", r.finalK, 11.858, 0.002);
eq("포스텐 K mEq/kg/hr", r.kPerKgHr, 0.03, 1e-9);

// ── 인 보충 ──
// 10 kg, 0.03 mmol/kg/hr = 0.3 mmol/hr; NS 500 mL를 25 mL/hr(20시간) → 6 mmol = 2 mL(3 mmol/mL), K 8.8 mEq
r = DC.phos({ bw: 10, dose: 0.03, pConc: 3, kConc: 4.4, bagMl: 500, rate: 25, baseK: 0 });
eq("인 mmol/hr", r.perHr, 0.3, 1e-9); eq("인 mmol", r.mmol, 6, 1e-9); eq("인 제품 mL", r.ml, 2, 1e-9);
eq("인 K mEq", r.kMeq, 8.8, 1e-9); eq("인 시간", r.hours, 20, 1e-9);
eq("인 최종 P mmol/L", r.pPerL, 6 / 0.502, 0.001); eq("인 최종 K", r.finalK, 8.8 / 0.502, 0.001);
eq("인 제품 K mEq/kg/hr", r.kPerKgHr, 0.044, 1e-9);
// 역산: 최종 P × 속도 ÷ 체중 ≈ 용량 (제품 부피 2 mL만큼 약간 작음)
eq("인 역산 mmol/kg/hr", r.pPerL * 25 / 1000 / 10, 0.03, 0.0002);
eq("인산나트륨(K 0)", DC.phos({ bw: 10, dose: 0.03, pConc: 3, kConc: 0, bagMl: 500, rate: 25 }).kMeq, 0, 1e-9);
isErr("인 수액량 없음", DC.phos({ bw: 10, dose: 0.03, pConc: 3, kConc: 4.4 }));

console.log(`\n${n - fail}/${n} 통과`);
process.exit(fail ? 1 : 0);
