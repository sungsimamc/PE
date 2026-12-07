// js/drugs.js
// 약물 검색기에서 사용할 데이터베이스입니다. 언제든 추가/수정 가능합니다.
//
// [grades 필드 사용법]
// grades: ["정품", "가품"] 처럼 배열로 정의하면
// 해당 약물 선택 시 처방전 화면에 정품/가품 선택 UI가 자동으로 표시됩니다.
// 역가는 동일하게 유지되며, 출력 텍스트에만 선택 결과가 반영됩니다.

const DRUG_DB = [
    { name: "AMC", potency: 375 }, { name: "AMC", potency: 625 },
    { name: "acetazolamide", potency: 250 }, { name: "acetylcysteine", potency: 200 },
    { name: "allopurinol", potency: 100 }, { name: "aluminum hydroxide", potency: 200 },
    { name: "aminophylline", potency: 100 }, { name: "amitriptyline", potency: 10 },
    { name: "amlodipine", potency: 5 }, { name: "atenolol", potency: 50 },
    { name: "azathioprine", potency: 50 }, { name: "benazepril", potency: 10 },
    { name: "bezafibrate", potency: 200 }, { name: "biphenyl-dimethyl-dicarboxylate(레포틸)", potency: 25 },
    { name: "bromhexin", potency: 8 }, { name: "C.pheniramine", potency: 2 },
    { name: "calcitriol(본키) (ug)", potency: 0.25 }, { name: "calcium carbonate", potency: 500 },
    { name: "camostat", potency: 100 }, { name: "carprofen", potency: 25 }, { name: "carprofen", potency: 75 },
    { name: "cefixime", potency: 100 }, { name: "cephalexin", potency: 500 },
    { name: "cephradine", potency: 500 }, { name: "cerenia(maropitant)", potency: 16 }, { name: "cerenia(maropitant)", potency: 24 },
    { name: "cetirizine", potency: 10 }, { name: "ciprofloxacin", potency: 250 },
    { name: "clindamycin", potency: 150 }, { name: "clopidogrel", potency: 75 },
    { name: "codeine", potency: 5 }, { name: "colchicine", potency: 0.6 },
    { name: "cyclosporin(사이폴엔)", potency: 25 }, { name: "cyclosporin(아토피카)", potency: 10 },
    { name: "cyproheptadine orotate", potency: 1.5 }, { name: "danazol", potency: 200 },
    { name: "digoxin", potency: 0.25 }, { name: "diltiazem hydrochloride", potency: 30 },
    { name: "doxycline", potency: 100 }, { name: "enalapril", potency: 10 },
    { name: "enrofloxacin", potency: 50 }, { name: "entresto", potency: 200 },
    { name: "famciclovir", potency: 250 }, { name: "famotidine", potency: 20 },
    { name: "firocoxib", potency: 57 }, { name: "fluoxetine", potency: 20 },
    { name: "furosemide", potency: 40 }, { name: "marbofloxacin", potency: 20 }, { name: "marbofloxacin", potency: 10 },
    { name: "tamsulosin", potency: 0.2 }, { name: "telmisartan", potency: 40 },
    { name: "theophylline", potency: 200 }, { name: "thiamine HCl", potency: 10 },
    { name: "TMS", potency: 10 }, { name: "tolvaptan", potency: 30 },
    { name: "topiramate", potency: 100 }, { name: "torsemide", potency: 5 },
    { name: "tramadol", potency: 50 }, { name: "tranexamic acid", potency: 250 },
    { name: "trazodone", potency: 25 }, { name: "trazodone", potency: 50 },
    { name: "trilostane", potency: 10, grades: ["정품", "가품"] },
    { name: "trilostane", potency: 60, grades: ["정품", "가품"] },
    { name: "tylosin tartrate", potency: 60 }, { name: "UDCA", potency: 200 },
    { name: "zonisamide", potency: 100 },
    { name: "gabapentin", potency: 100 }, { name: "gabapentin", potency: 300 },
    { name: "hydralazine", potency: 50 }, { name: "hydrochlorothiazide", potency: 25 },
    { name: "hydroxyurea", potency: 250 }, { name: "imepitoin", potency: 100 },
    { name: "irbesartan", potency: 150 }, { name: "itraconazole", potency: 100 },
    { name: "lanthanum carbonate", potency: 750 }, { name: "leflunomide", potency: 20 },
    { name: "levetiracetam", potency: 500 }, { name: "levothyroxine (ug)", potency: 100 },
    { name: "loperamide", potency: 2 }, { name: "maropitant", potency: 16 }, { name: "maropitant", potency: 24 },
    { name: "meclizine", potency: 25 }, { name: "meloxicam", potency: 1 },
    { name: "methimazole", potency: 5 }, { name: "methocarbamol", potency: 750 },
    { name: "metoclo-pramide", potency: 3.84 }, { name: "metronidazole", potency: 250 },
    { name: "mirtazapine", potency: 16 }, { name: "misoprostol (ug)", potency: 200 },
    { name: "montelukast", potency: 10 }, { name: "mosapride", potency: 5 },
    { name: "mycophenolate(MMF)", potency: 250 }, { name: "nitrofurantoin", potency: 50 },
    { name: "omeprazole", potency: 20 }, { name: "ondansetron", potency: 8 },
    { name: "oxybutynin chloride", potency: 50 }, { name: "pentoxifylline", potency: 400 },
    { name: "phenobarbital", potency: 30 }, { name: "phenoxybenzamine", potency: 10 },
    { name: "pimobendan", potency: 5, grades: ["정품", "가품"] },
    { name: "piroxicam", potency: 10 },
    { name: "prednisolone (PDS)", potency: 5 }, { name: "pregabalin", potency: 75 }, { name: "pregabalin", potency: 150 },
    { name: "ramipril", potency: 5 }, { name: "rivaroxaban", potency: 10 },
    { name: "sevelamer carbonate", potency: 800 },
    { name: "sildenafil", potency: 100, grades: ["정품", "가품"] },
    { name: "silymarin", potency: 140 }, { name: "spironolactone", potency: 50 },
    
    // 신규 추가 특수 약물
    { name: "Bease", potency: null }, // 역가 불필요
    { name: "Bromeline", potency: null } // 역가 불필요
];

// ════════════════════════════════════════════
// 1회 투여 참고 용량 범위 (오투약 방지 경고용)
// ════════════════════════════════════════════
// - 단위: 1회 투여량. mg/kg (약물명에 "(ug)"이 있으면 ug/kg)
// - 출처: Plumb's Veterinary Drug Handbook, BSAVA Small Animal Formulary 등
//   표준 수의 처방집의 개·고양이 경구 용량을 바탕으로 정리한 "넓은" 범위입니다.
//   10배 오기·소수점 실수 같은 큰 오류를 잡기 위한 것이며, 처방 결정은 수의사 판단이 우선입니다.
// - 범위를 벗어나면 경고만 표시하고, 처방은 막지 않습니다.
// - 근거가 부족하거나 용도별 편차가 큰 약물은 일부러 넣지 않았습니다 (경고 없음).
// - 값 수정/추가: 약물명(DRUG_DB의 name과 정확히 같게): { min, max, note }
const DOSE_RANGES = {
  "AMC": { min: 10, max: 25 },
  "acetazolamide": { min: 4, max: 10 },
  "allopurinol": { min: 5, max: 15 },
  "aminophylline": { min: 4, max: 11 },
  "amitriptyline": { min: 0.5, max: 2 },
  "amlodipine": { min: 0.1, max: 0.5, note: "고양이 보통 0.625~1.25mg/마리" },
  "atenolol": { min: 0.2, max: 2 },
  "azathioprine": { min: 0.5, max: 2, note: "고양이 사용 금지 (골수억제)" },
  "benazepril": { min: 0.25, max: 1 },
  "bromhexin": { min: 0.5, max: 2 },
  "C.pheniramine": { min: 0.2, max: 0.8 },
  "calcitriol(본키) (ug)": { min: 0.0025, max: 0.03, note: "만성 신부전 유지 2.5~5 ng/kg/day" },
  "carprofen": { min: 1, max: 4.4, note: "고양이 반복 투여 비권장" },
  "cefixime": { min: 5, max: 12.5 },
  "cephalexin": { min: 10, max: 30 },
  "cephradine": { min: 10, max: 30 },
  "cerenia(maropitant)": { min: 1, max: 2, note: "멀미 예방 시 8mg/kg (개)" },
  "maropitant": { min: 1, max: 2, note: "멀미 예방 시 8mg/kg (개)" },
  "cetirizine": { min: 0.5, max: 1.5 },
  "ciprofloxacin": { min: 5, max: 25 },
  "clindamycin": { min: 5, max: 12.5 },
  "clopidogrel": { min: 1, max: 4, note: "고양이 18.75mg/마리 SID" },
  "codeine": { min: 0.1, max: 2 },
  "colchicine": { min: 0.01, max: 0.03 },
  "cyclosporin(사이폴엔)": { min: 5, max: 10 },
  "cyclosporin(아토피카)": { min: 5, max: 10 },
  "cyproheptadine orotate": { min: 0.1, max: 1.1 },
  "danazol": { min: 5, max: 10 },
  "digoxin": { min: 0.0025, max: 0.005, note: "치료역 좁음 — 혈중농도 모니터링" },
  "diltiazem hydrochloride": { min: 0.5, max: 2.5 },
  "doxycline": { min: 5, max: 10, note: "고양이: 투여 후 물/음식 (식도 협착)" },
  "enalapril": { min: 0.25, max: 0.5 },
  "enrofloxacin": { min: 5, max: 20, note: "고양이 5mg/kg/day 초과 금지 (망막 독성)" },
  "famciclovir": { min: 30, max: 90, note: "고양이 허피스 용량" },
  "famotidine": { min: 0.5, max: 1 },
  "firocoxib": { min: 2.5, max: 5 },
  "fluoxetine": { min: 0.5, max: 2 },
  "furosemide": { min: 0.5, max: 4 },
  "marbofloxacin": { min: 2, max: 5.5 },
  "tamsulosin": { min: 0.004, max: 0.03 },
  "telmisartan": { min: 0.5, max: 2 },
  "theophylline": { min: 5, max: 25 },
  "topiramate": { min: 2, max: 10 },
  "torsemide": { min: 0.1, max: 0.6, note: "푸로세미드의 약 1/10 용량" },
  "tramadol": { min: 1, max: 5 },
  "tranexamic acid": { min: 10, max: 25 },
  "trazodone": { min: 2, max: 10, note: "고양이 50~100mg/마리 (kg당 더 높음)" },
  "trilostane": { min: 0.2, max: 3 },
  "tylosin tartrate": { min: 5, max: 25 },
  "UDCA": { min: 5, max: 15 },
  "zonisamide": { min: 3, max: 10 },
  "gabapentin": { min: 3, max: 20, note: "신경병증성 통증·내원 전 진정 시 더 높을 수 있음" },
  "hydralazine": { min: 0.5, max: 3 },
  "hydrochlorothiazide": { min: 1, max: 4 },
  "imepitoin": { min: 10, max: 30 },
  "itraconazole": { min: 5, max: 10 },
  "leflunomide": { min: 1, max: 4 },
  "levetiracetam": { min: 10, max: 30, note: "펄스 요법 시 60mg/kg" },
  "levothyroxine (ug)": { min: 10, max: 22 },
  "loperamide": { min: 0.08, max: 0.2, note: "MDR1 변이 견종(콜리 등) 주의" },
  "meloxicam": { min: 0.025, max: 0.2, note: "유지 0.1mg/kg (개), 고양이는 더 낮게" },
  "methimazole": { min: 0.1, max: 1, note: "고양이 1.25~2.5mg/마리 BID" },
  "methocarbamol": { min: 15, max: 45 },
  "metoclo-pramide": { min: 0.2, max: 0.5 },
  "metronidazole": { min: 7.5, max: 25, note: "고용량 장기 투여 시 신경독성" },
  "mirtazapine": { min: 0.2, max: 1, note: "고양이 1.88mg/마리" },
  "misoprostol (ug)": { min: 2, max: 5 },
  "mycophenolate(MMF)": { min: 8, max: 20 },
  "nitrofurantoin": { min: 3, max: 5 },
  "omeprazole": { min: 0.5, max: 1.5 },
  "ondansetron": { min: 0.1, max: 1 },
  "oxybutynin chloride": { min: 0.1, max: 0.3 },
  "pentoxifylline": { min: 10, max: 25 },
  "phenobarbital": { min: 1, max: 5 },
  "phenoxybenzamine": { min: 0.2, max: 1 },
  "pimobendan": { min: 0.1, max: 0.3 },
  "piroxicam": { min: 0.2, max: 0.3 },
  "prednisolone (PDS)": { min: 0.1, max: 2 },
  "pregabalin": { min: 1, max: 4 },
  "ramipril": { min: 0.1, max: 0.25 },
  "rivaroxaban": { min: 0.5, max: 2 },
  "sildenafil": { min: 0.5, max: 3 },
  "spironolactone": { min: 1, max: 2 }
};

// ════════════════════════════════════════════
// 평소 자주 쓰는 용량 (약물 선택 시 용량 칸에 자동 입력)
// ════════════════════════════════════════════
// - 출처: Google Sheets '처방전'(이 프로그램 Slack 전송 기록) 758줄, 2026-05-17 ~ 2026-12-06
// - 같은 환자의 재처방은 1번으로 셈 (환자 수 기준)
// - 넣은 기준: 처방 환자 6마리 이상 + 가장 많이 쓴 용량이 75% 이상
// - 뺀 약 (용량이 환자마다 많이 다름): gabapentin, UDCA, silymarin, pimobendan, PDS,
//   furosemide, spironolactone, trilostane, enalapril, amlodipine, cephalexin, doxycline,
//   theophylline, omeprazole, phenobarbital, cerenia, acetylcysteine 등
// - 뺀 약 (처방 건수 적음, 환자 5마리 이하): codeine, pregabalin, marbofloxacin 등
// - n: 처방 환자 수, pct: 이 용량을 쓴 비율(%) — 화면 안내문에 표시
// - 단위는 mg/kg (Bease·Bromeline은 T/kg)
const COMMON_DOSES = {
  "Bromeline":       { dose: 0.05, n: 58, pct: 80 },
  "C.pheniramine":   { dose: 0.2,  n: 34, pct: 88 },
  "AMC":             { dose: 12.5, n: 26, pct: 100 },
  "metoclo-pramide": { dose: 0.3,  n: 26, pct: 100 },
  "famotidine":      { dose: 0.5,  n: 24, pct: 100 },
  "Bease":           { dose: 0.05, n: 14, pct: 100 },
  "trazodone":       { dose: 3,    n: 9,  pct: 78 },
  "bromhexin":       { dose: 1,    n: 8,  pct: 88 },
  "entresto":        { dose: 5,    n: 8,  pct: 100 },
  "metronidazole":   { dose: 10,   n: 8,  pct: 75 },
  "methocarbamol":   { dose: 20,   n: 6,  pct: 100 }
};

// ════════════════════════════════════════════
// 물약 (가루약과 따로 처방 — 1회 mL/Head, 총 mL, 주사기)
// ════════════════════════════════════════════
// ko: 출력 머리줄(예: "2. 스멕타"), en: 처방 줄(예: "smect 5ml/Head BID").
// 여기 없는 물약도 이름을 직접 쳐서 처방할 수 있다.
const LIQUID_DB = [
  { ko: "스멕타", en: "smect" },
  { ko: "알마겔", en: "almagel" }
];

function getCommonDose(name) {
  return (typeof COMMON_DOSES !== 'undefined' && COMMON_DOSES[name]) || null;
}

function getDoseRange(name) {
  return (typeof DOSE_RANGES !== 'undefined' && DOSE_RANGES[name]) || null;
}

// null: 범위 정보 없음 / 'ok' / 'low' / 'high' / 'severe'(최대의 3배 초과 또는 최소의 1/3 미만 → 소수점 오기 의심)
function getDoseStatus(name, dosage) {
  const r = getDoseRange(name);
  if (!r || isNaN(dosage)) return null;
  if (dosage > r.max * 3 || dosage < r.min / 3) return 'severe';
  if (dosage > r.max) return 'high';
  if (dosage < r.min) return 'low';
  return 'ok';
}
