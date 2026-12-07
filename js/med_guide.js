// js/med_guide.js
// 보호자용 복약지도 문구 (EMR 복약지도 칸에 붙여넣기용)
//
// 상태: 초안 — 원장 1차 검토 반영(2026-12-07). 확정되면 MED_GUIDE_DRAFT를 false로 바꾸세요.
//
// 원칙 (원장 검토 반영)
// - 약 이름은 보호자 문구에 넣지 않는다. 증상·주의사항만 쓴다.
// - 약전에 있는 부작용을 다 쓰지 않는다. 보호자가 눈으로 바로 알 수 있고(구토, 설사, 심한 무기력, 멍 등)
//   흔한 것만 쓴다. 드문 신경 증상(발작 등)은 걱정만 키우므로 뺀다.
// - "생길 수 있어요"(알려 두는 것)와 "생기면 연락 주세요"(처방을 바꿔야 할 수 있는 것)를 나눈다.
// - 항생제 복용 기간 문구는 넣지 않는다.
// - "임의로 끊지 마세요"는 끊을 일이 거의 없는 약(심장약·발작약·스테로이드)에만 넣는다.
// - 식전/식후 지시는 넣지 않는다(한 봉투에 섞어 조제). 예외: 인 흡착제(밥과 함께).
// - 같은 문구는 한 번만 나온다. 문구는 아래 MG_WATCH/MG_CALL/MG_NOTE 사전에서만 골라 쓴다.
//
// 고치는 법
// - 문구를 바꾸려면 MG_WATCH/MG_CALL/MG_NOTE의 글자만 고치면 모든 약에 반영된다.
// - 가루약을 추가하려면 MED_GUIDE에 DRUG_DB와 똑같은 이름으로, 물약은 MED_GUIDE_LIQUID에 en 이름으로 추가한다.

const MED_GUIDE_DRAFT = true;

// 출처 (근거 문서: docs/med_guide_refs.md)
const REFS = {
  FDA_NSAID:  'FDA, Get the Facts about Pain Relievers for Pets — https://www.fda.gov/animal-veterinary/animal-health-literacy/get-facts-about-pain-relievers-pets',
  FDA_VETORYL:'FDA 승인 라벨 Vetoryl(trilostane) — https://animaldrugsatfda.fda.gov/adafda/app/search/public/document/downloadLabeling/914',
  MSD_AED:    'MSD Veterinary Manual, Anticonvulsants — https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-nervous-system/anticonvulsants-or-antiepileptic-drugs',
  VCA:        'VCA Animal Hospitals 약물 정보 (vcahospitals.com/know-your-pet/<약물명>)',
  KR_LABEL:   '국내 허가사항(의약품안전나라 nedrug.mfds.go.kr) — 다른 약과 동시 복용 시 흡수 저하, 간격 두고 복용',
  CLINIC:     '원장 지침 (2026-12-07 검토)'
};

// 생길 수 있어요 (알려 두는 것)
const MG_WATCH = {
  GI:       '구토나 설사를 할 수 있습니다.',
  SOFT:     '변이 무를 수 있습니다.',
  SLEEPY:   '평소보다 졸려 하거나 기운이 없어 보일 수 있습니다.',
  SLEEPY_EARLY: '먹기 시작한 처음 며칠은 졸려 할 수 있습니다.',
  PUPD:     '물을 평소보다 많이 마시고 소변을 자주 볼 수 있습니다.',
  APPETITE: '식욕이 늘 수 있습니다.',
  URINE:    '소변량이 늘어납니다. 물그릇에 항상 깨끗한 물을 채워 주세요.',
  DROOL:    '침을 흘릴 수 있습니다.',
  CONSTIP:  '변비가 생길 수 있습니다.',
  RESTLESS: '들뜨거나 안절부절못할 수 있습니다.',
  STOOL:    '변이 묽어지거나 단단해질 수 있습니다.'
};

// 이럴 때는 연락 주세요 (처방을 바꿔야 할 수 있는 것)
// strictGI: 이 문구가 있으면 '구토·설사를 할 수 있습니다'(GI/SOFT)와 GI_LONG은 빼서 서로 어긋나지 않게 한다.
const MG_CALL = {
  ALLERGY:  '얼굴이 붓거나, 두드러기가 나거나, 숨쉬기 힘들어할 때',
  GI_LONG:  '구토나 설사가 계속되거나 밥을 먹지 않을 때',
  GI_NSAID: '구토나 설사를 하거나, 변이 검게 나오거나, 밥을 먹지 않을 때',
  ADRENAL:  '구토나 설사를 하거나, 밥을 먹지 않거나, 심하게 기운이 없을 때',
  SEDATED:  '너무 처지거나 심하게 가라앉아 있을 때',
  COLLAPSE: '심하게 기운이 없거나 쓰러질 때',
  BLEED:    '몸에 멍이 보이거나, 토한 것이나 변에 피가 보일 때',
  FACE_ITCH:'얼굴을 심하게 긁거나 가려워할 때'
};
const MG_STRICT_GI = ['GI_NSAID', 'ADRENAL'];

// 복약 안내
const MG_NOTE = {
  NO_STOP:  '좋아진 것 같아도 임의로 끊거나 양을 줄이지 마세요. 끊거나 줄일 때는 병원 지시에 따라 천천히 해야 합니다.',
  FOOD_WATER:'약을 먹인 뒤에는 물이나 음식을 조금 먹여 주세요.',
  BINDER:   '약을 밥과 함께 주거나 밥에 섞어 주세요.',
  ASK_SKIN: '다른 곳에서 받은 피부약(가려움·피부염 약)을 먹이고 있다면 먼저 병원에 알려 주세요.',
  ASK_PAIN: '다른 곳에서 받은 진통제(관절·통증 약)를 먹이고 있다면 먼저 병원에 알려 주세요.',
  // 물약
  SEPARATE: '물약은 가루약과 1~2시간 간격을 두고 먹여 주세요. 같이 먹이면 가루약 효과가 떨어질 수 있습니다.'
};

// 가루약 (이름은 DRUG_DB와 똑같이). 여기 없는 약은 공통 안내(횟수·기간)만 나간다.
const ABX = { watch: ['GI'], call: ['GI_LONG', 'ALLERGY'] };
const NO_STOP = { note: ['NO_STOP'] };
const MED_GUIDE = {
  // ── 항생제: 구토·설사 + 알레르기 (복용 기간 문구는 넣지 않음) ──
  "AMC":                 { ...ABX, ref: 'VCA Amoxicillin-Clavulanic Acid' },
  "cephalexin":          { ...ABX, ref: 'VCA Cephalexin' },
  "cephradine":          { ...ABX, ref: 'VCA Cephalexin (같은 계열)' },
  "cefixime":            { ...ABX, ref: 'VCA Cephalexin (같은 계열)' },
  "doxycline":           { ...ABX, note: ['FOOD_WATER'], ref: 'VCA Doxycycline (식도 손상 예방)' },
  "clindamycin":         { ...ABX, note: ['FOOD_WATER'], ref: 'VCA Clindamycin (식도 손상 예방)' },
  "metronidazole":       { watch: ['GI', 'DROOL'], call: ['GI_LONG', 'ALLERGY'], ref: 'VCA Metronidazole (쓴맛으로 침 흘림)' },
  "marbofloxacin":       { ...ABX, ref: 'VCA Marbofloxacin' },
  "enrofloxacin":        { ...ABX, ref: 'VCA Enrofloxacin' },
  "ciprofloxacin":       { ...ABX, ref: 'VCA Ciprofloxacin' },
  "TMS":                 { ...ABX, ref: 'VCA Sulfamethoxazole/Trimethoprim' },
  "azithromcin":         { ...ABX, ref: 'VCA Azithromycin' },
  "tylosin tartrate":    { ...ABX, ref: 'VCA Tylosin' },

  // ── 소염진통제(NSAID): 위장 증상은 바로 연락 + 피부약(스테로이드 가능성) 확인 ──
  "carprofen":           { call: ['GI_NSAID'], note: ['ASK_SKIN'], ref: 'FDA_NSAID' },
  "meloxicam":           { call: ['GI_NSAID'], note: ['ASK_SKIN'], ref: 'FDA_NSAID' },
  "firocoxib":           { call: ['GI_NSAID'], note: ['ASK_SKIN'], ref: 'FDA_NSAID' },
  "piroxicam":           { call: ['GI_NSAID'], note: ['ASK_SKIN'], ref: 'FDA_NSAID' },

  // ── 스테로이드: 임의 중단 금지 + 진통제(NSAID 가능성) 확인 ──
  "prednisolone (PDS)":  { watch: ['PUPD', 'APPETITE'], note: ['NO_STOP', 'ASK_PAIN'], ref: 'VCA Prednisone/Prednisolone' },

  // ── 신경·통증·진정 ──
  "gabapentin":          { watch: ['SLEEPY'], call: ['SEDATED'], ref: 'CLINIC' },
  "trazodone":           { watch: ['SLEEPY'], ref: 'VCA Trazodone' },
  "methocarbamol":       { watch: ['SLEEPY'], ref: 'VCA Methocarbamol' },
  "tramadol":            { watch: ['GI'], ref: 'VCA Tramadol' },
  "codeine":             { call: ['SEDATED'], ref: 'VCA Codeine' },

  // ── 항경련제: 임의 중단 금지 ──
  "phenobarbital":       { watch: ['SLEEPY_EARLY'], ...NO_STOP, ref: 'VCA Phenobarbital / MSD_AED (급중단 시 발작)' },
  "levetiracetam":       { watch: ['SLEEPY'], ...NO_STOP, ref: 'VCA Levetiracetam / MSD_AED' },
  "zonisamide":          { watch: ['SLEEPY'], ...NO_STOP, ref: 'VCA Zonisamide / MSD_AED' },

  // ── 항히스타민 ──
  "C.pheniramine":       { watch: ['SLEEPY'], ref: 'VCA Chlorpheniramine' },
  "cetirizine":          { watch: ['SLEEPY'], ref: 'VCA Cetirizine' },

  // ── 심장·혈압·이뇨: 임의 중단 금지 ──
  "pimobendan":          { ...NO_STOP, ref: 'CLINIC' },
  "entresto":            { ...NO_STOP, ref: 'CLINIC' },
  "furosemide":          { watch: ['URINE'], call: ['COLLAPSE'], ...NO_STOP, ref: 'VCA Furosemide' },
  "torsemide":           { watch: ['URINE'], call: ['COLLAPSE'], ...NO_STOP, ref: 'VCA Torsemide' },
  "spironolactone":      { ...NO_STOP, ref: 'CLINIC' },
  "enalapril":           { ...NO_STOP, ref: 'CLINIC' },
  "benazepril":          { ...NO_STOP, ref: 'CLINIC' },
  "amlodipine":          { ...NO_STOP, ref: 'CLINIC' },
  "sildenafil":          { ...NO_STOP, ref: 'CLINIC' },
  "clopidogrel":         { call: ['BLEED'], ...NO_STOP, ref: 'VCA Clopidogrel' },

  // ── 호흡기 ──
  "theophylline":        { watch: ['RESTLESS'], ref: 'VCA Theophylline' },
  "aminophylline":       { watch: ['RESTLESS'], ref: 'VCA Theophylline (같은 계열)' },
  "acetylcysteine":      { watch: ['GI'], ref: 'VCA Acetylcysteine' },

  // ── 소화기·간 ──
  "UDCA":                { watch: ['SOFT'], ref: 'VCA Ursodiol' },

  // ── 내분비 ──
  "trilostane":          { call: ['ADRENAL'], ref: 'FDA_VETORYL' },
  "methimazole":         { watch: ['GI'], call: ['FACE_ITCH'], ref: 'VCA Methimazole' },

  // ── 면역억제 ──
  "cyclosporin(사이폴엔)": { watch: ['GI'], ref: 'VCA Cyclosporine - Oral' },
  "cyclosporin(아토피카)": { watch: ['GI'], ref: 'VCA Cyclosporine - Oral' },

  // ── 신장(인 흡착제) ──
  "sevelamer carbonate": { watch: ['CONSTIP'], note: ['BINDER'], ref: 'VCA Sevelamer' },
  "aluminum hydroxide":  { watch: ['CONSTIP'], note: ['BINDER'], ref: 'VCA Aluminum Hydroxide' }

  // 흔하고 눈에 보이는 부작용이 없어 비워 둔 약 (공통 안내만 나감):
  // maropitant, metoclopramide, famotidine, omeprazole, Bromeline, Bease, silymarin, bromhexin,
  // pregabalin, lanthanum carbonate, calcium carbonate, camostat, acetazolamide, tamsulosin 등
};

// 물약 (LIQUID_DB의 en 이름, 소문자). 가루약과 같이 나가면 SEPARATE(간격) 안내가 붙는다.
const MED_GUIDE_LIQUID = {
  // stopIfConstip: 변비가 생기면 이 물약만 중단 (따로 담긴 병이라 가루약은 그대로) — 원장 지침
  "smect":   { watch: ['CONSTIP'], separate: true, stopIfConstip: true, ref: 'KR_LABEL 스멕타현탁액 / CLINIC(변비 시 중단)' },
  "almagel": { watch: ['STOOL'],   separate: true, ref: 'KR_LABEL 알마겔현탁액' }
};

function getMedGuide(name) {
  return (typeof MED_GUIDE !== 'undefined' && MED_GUIDE[name]) || null;
}
function getLiquidGuide(en) {
  return (typeof MED_GUIDE_LIQUID !== 'undefined' && MED_GUIDE_LIQUID[String(en).toLowerCase()]) || null;
}

const MG_FREQ_KO = { SID: '하루 1번', BID: '하루 2번', TID: '하루 3번' };

// 처방 목록 → 보호자용 복약지도 텍스트
// drugs: [{name, freq, timing}] (가루약)
// opts: {ptName, days, liquids: [{ko, en, ml, freq, days, syringe}]}
function buildMedGuideText(drugs, opts) {
  drugs = drugs || [];
  const liquids = (opts && opts.liquids) || [];
  if (drugs.length === 0 && liquids.length === 0) return '';
  const ptName = (opts && opts.ptName) || '';
  const days = (opts && opts.days) || 0;

  const L = [];
  L.push(`[복약 안내]${ptName ? ' ' + ptName : ''}`);

  // 가루약 복용 일정
  if (drugs.length) {
    const freqs = [...new Set(drugs.map(d => d.freq))];
    const timingWord = { '오전': '아침', '오후': '오후', '저녁': '저녁' };
    let schedule;
    if (freqs.length === 1 && freqs[0] === 'BID') schedule = '하루 2번, 약 12시간 간격으로';
    else if (freqs.length === 1 && freqs[0] === 'TID') schedule = '하루 3번, 약 8시간 간격으로';
    else if (freqs.length === 1 && freqs[0] === 'SID') {
      const t = [...new Set(drugs.map(d => d.timing).filter(Boolean))];
      schedule = t.length === 1 ? `하루 1번 ${timingWord[t[0]] || t[0]}에` : '하루 1번, 매일 같은 시간에';
    } else schedule = '봉투에 적힌 시간대에 맞춰';
    L.push(`- ${liquids.length ? '가루약은 ' : ''}${schedule}${days ? ` ${days}일 동안` : ''} 먹여 주세요.`);
  }

  // 물약 복용 일정 (물약이 2개 이상이면 구분을 위해 이름을 붙임)
  liquids.forEach(q => {
    const who = liquids.length > 1 ? `물약(${q.ko})은` : '물약은';
    const d = q.days || days;
    L.push(`- ${who} 한 번에 ${q.ml}mL씩 ${MG_FREQ_KO[q.freq] || q.freq}${d ? ` ${d}일 동안` : ''} 먹여 주세요.`);
  });
  if (liquids.length) {
    L.push('- 물약은 먹이기 전에 잘 흔들고, 함께 드린 주사기로 양을 재서 입 옆쪽으로 천천히 넣어 주세요.');
  }
  liquids.forEach(q => {
    const g = getLiquidGuide(q.en);
    if (g && g.stopIfConstip) {
      L.push(`- 변비가 생기면 ${liquids.length > 1 ? `물약(${q.ko})은` : '물약은'} 그만 먹여 주세요.`);
    }
  });

  const notes = [], watch = [], callKeys = [];
  const add = (arr, v) => { if (v && !arr.includes(v)) arr.push(v); };
  drugs.forEach(d => {
    const g = getMedGuide(d.name);
    if (!g) return;
    (g.note || []).forEach(k => add(notes, MG_NOTE[k]));
    (g.watch || []).forEach(k => add(watch, k));
    (g.call || []).forEach(k => add(callKeys, k));
  });
  let separate = false;
  liquids.forEach(q => {
    const g = getLiquidGuide(q.en);
    if (!g) return;
    if (g.separate) separate = true;
    (g.note || []).forEach(k => add(notes, MG_NOTE[k]));
    (g.watch || []).forEach(k => add(watch, k));
    (g.call || []).forEach(k => add(callKeys, k));
  });
  if (separate && drugs.length) add(notes, MG_NOTE.SEPARATE);

  notes.forEach(t => L.push(`- ${t}`));
  L.push('- 약을 먹이기 어렵거나 먹인 직후 토했다면, 다시 먹이지 말고 병원에 문의해 주세요.');

  // 위장 증상을 '바로 연락'으로 다루는 약(NSAID·trilostane)이 있으면, '구토·설사를 할 수 있습니다'와
  // '계속되면 연락'은 빼서 문구끼리 어긋나지 않게 한다.
  let w = watch, c = callKeys;
  if (callKeys.some(k => MG_STRICT_GI.includes(k))) {
    w = watch.filter(k => k !== 'GI' && k !== 'SOFT');
    c = callKeys.filter(k => k !== 'GI_LONG');
  }
  if (w.length) {
    L.push('', '[이런 변화가 생길 수 있어요]');
    w.forEach(k => L.push(`- ${MG_WATCH[k]}`));
  }
  if (c.length) {
    L.push('', '[이럴 때는 연락 주세요 — 약을 바꿔야 할 수 있어요]');
    c.forEach(k => L.push(`- ${MG_CALL[k]}`));
  }
  return L.join('\n');
}
