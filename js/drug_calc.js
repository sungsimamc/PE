// js/drug_calc.js
// 약물 계산기(modules/drug_calculator.html)의 계산식. 화면 코드와 분리해 두어 테스트(docs/drug_calc_test.js)로 검증한다.
// 근거는 docs/drug_calc_refs.md 참고.

// ⚠ 이 파일을 고치면 VERSION과 modules/drug_calculator.html의 <script src="...?v="> 와 DC_NEED 를 같이 올린다
//   (휴대폰에 예전 파일이 캐시로 남아 새 화면과 섞이는 것을 막음)
const DC = (() => {
  const VERSION = "2026-12-11f";
  const NACL_MW = 58.44;    // g/mol
  const NAHCO3_MW = 84.007; // g/mol
  const KCL_MW = 74.55;     // g/mol

  // 수액 종류 → K mEq/L = 라벨의 KCl g/L × 1000 ÷ 74.55 (식약처 허가 성분, health.kr)
  const FLUIDS = [
    { id: "ns", name: "생리식염수 0.9%", kclGL: 0, ca: false },
    { id: "hart", name: "하트만 (이노엔, KCl 0.4 g/L)", kclGL: 0.4, ca: true },
    { id: "psa", name: "플라스마솔루션A (KCl 0.37 g/L)", kclGL: 0.37, ca: false },
    { id: "dw5", name: "5% 포도당", kclGL: 0, ca: false },
  ].map(f => ({ ...f, k: f.kclGL * 1000 / KCL_MW }));
  const fluidK = id => { const f = FLUIDS.find(x => x.id === id); return f ? f.k : NaN; };
  const KCL_AMP = 2; // mEq/mL (병원 KCl 앰플 고정)
  // 포스텐주(JW중외제약): 1 mL 중 KH2PO4 136.1 mg ÷ 136.09 g/mol = 인 1 mmol · K 1 mEq
  const KH2PO4_MW = 136.09;
  const PHOSTEN = { mgPerMl: 136.1, p: 136.1 / KH2PO4_MW, k: 136.1 / KH2PO4_MW };

  // 1) 두 용액 혼합(희석) — 질량 보존: Ca·Va + Cb·Vb = Ct·(Va+Vb)  (alligation)
  //    mode "total": 완성 총량 V 기준 → Va = V·(Ct−Cb)/(Ca−Cb), Vb = V − Va
  //    mode "add"  : 이미 있는 B 용액 V에 A를 더함 → Va = V·(Ct−Cb)/(Ca−Ct)
  function mix({ ca, cb, ct, vol, mode }) {
    if (![ca, cb, ct, vol].every(Number.isFinite) || vol <= 0) return { err: "값을 모두 입력하세요" };
    if (ca < 0 || cb < 0 || ct < 0) return { err: "농도는 0 이상이어야 합니다" };
    if (ca === cb) return { err: "A와 B 농도가 같으면 섞어도 농도가 바뀌지 않습니다" };
    const lo = Math.min(ca, cb), hi = Math.max(ca, cb);
    if (ct < lo || ct > hi) return { err: `목표 농도는 ${lo}~${hi}% 사이여야 합니다` };
    let va, vb;
    if (mode === "add") {
      if (ct === ca) return { err: "목표 농도가 A와 같으면 기존 수액에 더해서는 만들 수 없습니다" };
      vb = vol;
      va = vol * (ct - cb) / (ca - ct);
    } else {
      va = vol * (ct - cb) / (ca - cb);
      vb = vol - va;
    }
    const total = va + vb;
    const check = (ca * va + cb * vb) / total; // 검산: 실제 완성 농도
    return { va, vb, total, check };
  }

  // NaCl w/v% → Na mEq/mL, 이론 삼투농도(mOsm/L, 완전 해리 가정)
  const naclNaMeqPerMl = pct => pct * 10 / NACL_MW;          // pct g/100mL = pct·10 mg/mL ÷ 58.44 mg/mmol
  const naclOsm = pct => pct * 10 / NACL_MW * 2 * 1000;        // Na+ + Cl− 두 입자

  // 2) CRI — 시간당 투여량(mg 또는 U/hr)
  const PER_HR = { "mcg/kg/min": 60 / 1000, "mcg/kg/hr": 1 / 1000, "mg/kg/hr": 1, "mg/kg/day": 1 / 24, "U/kg/hr": 1 };
  const CONC = { "mg/mL": 1, "mcg/mL": 1 / 1000, "U/mL": 1 };
  //    mode "direct": 원액(또는 이미 희석한 액)을 펌프로 → mL/hr = (mg/hr) ÷ (mg/mL)
  //    mode "dilute": 총 V mL에 약을 섞어 R mL/hr로 줄 때 → 넣을 약(mg) = (mg/hr) × V ÷ R
  function cri({ bw, dose, unit, conc, concUnit, mode, vol, rate }) {
    if (!(PER_HR[unit] && CONC[concUnit])) return { err: "단위를 확인하세요" };
    const isU = unit === "U/kg/hr", cIsU = concUnit === "U/mL";
    if (isU !== cIsU) return { err: "용량 단위와 농도 단위가 맞지 않습니다 (U ↔ U/mL)" };
    if (![bw, dose, conc].every(x => Number.isFinite(x) && x > 0)) return { err: "체중·용량·농도를 입력하세요" };
    const perHr = dose * bw * PER_HR[unit];   // mg/hr (또는 U/hr)
    const c = conc * CONC[concUnit];           // mg/mL (또는 U/mL)
    if (mode === "dilute") {
      if (![vol, rate].every(x => Number.isFinite(x) && x > 0)) return { err: "총량과 주입 속도를 입력하세요", perHr };
      const amt = perHr * vol / rate;          // 총량에 들어갈 약 (mg 또는 U)
      const stockMl = amt / c;
      const diluent = vol - stockMl;
      if (diluent < 0) return { err: "원액만으로도 총량을 넘습니다 — 주입 속도를 높이거나 총량을 늘리세요", perHr, amt, stockMl };
      return { perHr, amt, stockMl, diluent, finalConc: amt / vol, hours: vol / rate };
    }
    return { perHr, rateMl: perHr / c };
  }

  // 3) KCl 보충 — 혈청 K별 수액 1 L에 추가할 KCl(mEq)과 최대 주입 속도(mL/kg/hr)
  //    (Greene & Scott; DiBartola, Fluid, Electrolyte, and Acid-Base Disorders 표)
  const K_TABLE = [
    { max: 2.0, label: "< 2.0", add: 80, maxRate: 6 },
    { max: 2.5, label: "2.1 – 2.5", add: 60, maxRate: 8 },
    { max: 3.0, label: "2.6 – 3.0", add: 40, maxRate: 12 },
    { max: 3.5, label: "3.1 – 3.5", add: 28, maxRate: 18 },
    { max: 5.0, label: "3.6 – 5.0", add: 20, maxRate: 25 },
  ];
  const kRow = k => (Number.isFinite(k) && k > 0 ? K_TABLE.find(r => k <= r.max) || null : null);
  const K_LIMIT = 0.5; // mEq/kg/hr
  //    표 값을 최종 K 목표(mEq/L)로 보고 수액 자체 K만큼 빼고 넣는다 (원장 결정 2026-12-11):
  //    넣을 KCl(mEq) = (목표 − 수액 자체 K) × 수액량(L)
  function kcl({ targetPerL, bagMl, baseK, kConc, bw, rate }) {
    if (![targetPerL, bagMl, kConc].every(x => Number.isFinite(x) && x > 0)) return { err: "목표 K·수액량·KCl 농도를 입력하세요" };
    const b = Number.isFinite(baseK) && baseK > 0 ? baseK : 0;
    if (targetPerL <= b) return { err: `목표 K가 수액 자체 K(${Math.round(b * 100) / 100} mEq/L) 이하라 넣을 KCl이 없습니다` };
    const mEq = (targetPerL - b) * bagMl / 1000;
    const ml = mEq / kConc;
    const finalK = (mEq + b * bagMl / 1000) / ((bagMl + ml) / 1000); // 넣은 KCl 부피까지 반영한 최종 K mEq/L
    const out = { mEq, ml, finalK };
    if (Number.isFinite(bw) && bw > 0) {
      out.maxMlHr = K_LIMIT * 1000 / finalK * bw; // 0.5 mEq/kg/hr를 넘지 않는 최대 속도
      if (Number.isFinite(rate) && rate > 0) out.kPerKgHr = finalK * rate / 1000 / bw;
    }
    return out;
  }

  // 4) 수액 — 유지량(AAHA: 개 132×BW^0.75, 고양이 80×BW^0.75 mL/day) + 탈수 보충(BW×%×10 mL) + 지속 손실
  function fluid({ sp, bw, dehyd, hours, loss, gtt }) {
    if (!(Number.isFinite(bw) && bw > 0)) return { err: "체중을 입력하세요" };
    const maint = (sp === "cat" ? 80 : 132) * Math.pow(bw, 0.75); // mL/day
    const d = Number.isFinite(dehyd) && dehyd > 0 ? dehyd : 0;
    const deficit = bw * d * 10;                                    // kg × % × 10 = mL
    const h = Number.isFinite(hours) && hours > 0 ? hours : 24;
    const l = Number.isFinite(loss) && loss > 0 ? loss : 0;
    const rate = maint / 24 + (d ? deficit / h : 0) + l / 24;      // mL/hr
    const out = { maint, maintHr: maint / 24, deficit, rate, perKgHr: rate / bw };
    if (Number.isFinite(gtt) && gtt > 0) { out.gttMin = rate * gtt / 60; out.secPerDrop = 60 / out.gttMin; }
    return out;
  }

  // 5) 중탄산나트륨 — 결핍량(mEq) = 0.3 × BW(kg) × base deficit
  const bicarbMeqPerMl = pct => pct * 10 / NAHCO3_MW; // 8.4% → 1.0 mEq/mL
  function bicarb({ bw, bd, pct }) {
    const d = Math.abs(bd);
    if (![bw, d, pct].every(x => Number.isFinite(x) && x > 0)) return { err: "체중·base deficit·농도를 입력하세요" };
    const mEq = 0.3 * bw * d;
    const c = bicarbMeqPerMl(pct);
    return { mEq, ml: mEq / c, conc: c, q: mEq / 4, qMl: mEq / 4 / c, h: mEq / 2, hMl: mEq / 2 / c, perKg: mEq / bw, bd: d };
  }

  // 6) 인 보충 — 수액에 섞어 줄 때: 넣을 P(mmol) = 용량(mmol/kg/hr) × 체중 × 수액량 ÷ 수액 속도
  function phos({ bw, dose, pConc, kConc, bagMl, rate, baseK }) {
    if (![bw, dose, pConc].every(x => Number.isFinite(x) && x > 0)) return { err: "체중·용량·제품 P 농도를 입력하세요" };
    const perHr = dose * bw;                         // mmol P/hr
    const kc = Number.isFinite(kConc) && kConc > 0 ? kConc : 0;
    const kPerKgHr = dose * kc / pConc;              // 인산 제품에서 같이 들어가는 K (mEq/kg/hr)
    if (![bagMl, rate].every(x => Number.isFinite(x) && x > 0)) return { err: "수액량과 수액 속도를 입력하세요", perHr, kPerKgHr };
    const mmol = perHr * bagMl / rate;
    const ml = mmol / pConc;
    const kMeq = ml * kc;
    const b = Number.isFinite(baseK) && baseK > 0 ? baseK : 0;
    const vol = bagMl + ml;
    return { perHr, kPerKgHr, mmol, ml, kMeq, hours: bagMl / rate, pPerL: mmol / vol * 1000,
      finalK: (kMeq + b * bagMl / 1000) / (vol / 1000) };
  }

  return { VERSION, mix, FLUIDS, fluidK, KCL_AMP, PHOSTEN, KCL_MW, phos, naclNaMeqPerMl, naclOsm, cri, PER_HR, CONC, K_TABLE, kRow, K_LIMIT, kcl, fluid, bicarb, bicarbMeqPerMl };
})();

if (typeof module !== "undefined") module.exports = DC;
