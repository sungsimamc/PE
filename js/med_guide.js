// js/med_guide.js
// 보호자용 복약지도 문구 (EMR 복약지도 칸에 붙여넣기용)
//
// 상태: 초안 (2026-12-07) — 원장 검토 전. 검토가 끝나면 MED_GUIDE_DRAFT를 false로 바꾸세요.
//
// 원칙
// - 약 이름은 보호자 문구에 넣지 않는다. 증상·주의사항만 쓴다.
// - 모든 문구에는 출처(REFS)가 있다. 출처가 없는 약은 일부러 비워 둔다(공통 안내만 나감).
// - 식전/식후 지시는 넣지 않는다. 한 봉투에 여러 약을 섞어 조제하므로 약마다 다른 지시가 서로 충돌한다.
//   (예외: 인 흡착제처럼 밥과 같이 먹여야만 의미가 있는 약)
// - 같은 문구는 한 번만 나온다. 그래서 문구는 아래 MG_WATCH/MG_CALL/MG_STOP/MG_NOTE 사전에서만 골라 쓴다.
//
// 고치는 법
// - 문구를 바꾸려면 MG_WATCH/MG_CALL/MG_STOP/MG_NOTE의 글자만 고치면 모든 약에 반영된다.
// - 약을 추가하려면 MED_GUIDE에 DRUG_DB와 똑같은 이름으로 한 줄 추가한다.

const MED_GUIDE_DRAFT = true;

// 출처 목록 (근거 문서: docs/med_guide_refs.md)
const REFS = {
  FDA_NSAID:  'FDA, Get the Facts about Pain Relievers for Pets — https://www.fda.gov/animal-veterinary/animal-health-literacy/get-facts-about-pain-relievers-pets',
  FDA_VETORYL:'FDA 승인 라벨 Vetoryl(trilostane) — https://animaldrugsatfda.fda.gov/adafda/app/search/public/document/downloadLabeling/914',
  EU_VETMEDIN:'EU 제품정보 Vetmedin(pimobendan) — https://medicines.health.europa.eu/veterinary/en/documents/download/441a613e-b8b4-4e87-a832-bf4ff33f982c',
  FDA_CERENIA:'FDA 라벨 Cerenia(maropitant) — https://www.accessdata.fda.gov/spl/data/6eb06be7-6946-43dc-9cd3-3412c4b5dcc5/6eb06be7-6946-43dc-9cd3-3412c4b5dcc5.xml',
  MSD_AED:    'MSD Veterinary Manual, Anticonvulsants — https://www.msdvetmanual.com/pharmacology/systemic-pharmacotherapeutics-of-the-nervous-system/anticonvulsants-or-antiepileptic-drugs',
  VIN_GABA:   'Veterinary Partner(VIN), Gabapentin — https://veterinarypartner.vin.com/default.aspx?pid=19239&id=4952756',
  ABX_RX:     'Llewelyn et al. BMJ 2017;358:j3418 (CDC·영국 공중보건국 문구 "처방대로 정확히 복용"으로 변경) / ISCAID 지침',
  VCA:        'VCA Animal Hospitals 약물 정보 (vcahospitals.com/know-your-pet/<약물명>)'
};

// 있을 수 있는 변화 (Watch)
const MG_WATCH = {
  GI:       '구토, 무른 변, 식욕 감소 같은 가벼운 속 불편이 있을 수 있습니다.',
  SLEEPY:   '평소보다 졸려 하거나 기운이 없어 보일 수 있습니다.',
  WOBBLY:   '걸음이 약간 비틀거릴 수 있습니다.',
  PUPD:     '물을 평소보다 많이 마시고 소변을 자주 볼 수 있습니다.',
  APPETITE: '식욕이 늘 수 있습니다.',
  URINE:    '소변량이 늘어납니다. 물그릇에 항상 깨끗한 물을 채워 주세요.',
  DROOL:    '침을 흘릴 수 있습니다.',
  CONSTIP:  '변비가 생길 수 있습니다.',
  RESTLESS: '들뜨거나 안절부절못하고, 잠을 잘 못 잘 수 있습니다.',
  GUM:      '오래 먹으면 잇몸이 부어오를 수 있습니다.',
  FLUSH:    '사타구니 쪽 피부가 붉어질 수 있습니다.',
  PUPIL:    '동공이 커져 보일 수 있습니다.'
};

// 이럴 때는 바로 병원에 연락 (Call)
const MG_CALL = {
  ALLERGY:  '얼굴이 붓거나, 두드러기가 나거나, 숨쉬기 힘들어할 때',
  GI_LONG:  '구토나 설사가 계속되거나 밥을 전혀 먹지 않을 때',
  NEURO:    '심하게 비틀거리거나, 몸이나 눈을 떨거나, 발작할 때',
  COLLAPSE: '심하게 기운이 없거나 쓰러질 때',
  NO_URINE: '소변이 거의 나오지 않을 때',
  JAUNDICE: '눈 흰자나 잇몸이 노랗게 보일 때',
  BLEED:    '멍이 잘 들거나, 토한 것이나 변에 피가 보일 때',
  DRY_EYE:  '눈곱이 늘고 눈이 뻑뻑하거나 충혈돼 보일 때',
  FACE_ITCH:'얼굴을 심하게 긁거나 가려워할 때',
  BEHAVIOR: '공격적으로 변하거나 심하게 안절부절못할 때',
  BREATH:   '숨이 눈에 띄게 느려지거나 축 늘어질 때'
};

// 다음 약을 먹이기 전에 바로 연락 (Stop) — 라벨에 '중단 후 연락'이 명시된 약만.
// 봉투에 여러 약이 섞여 있으므로 보호자 문구는 '멈추라'가 아니라 '다음 약 전에 연락'으로 낸다.
const MG_STOP = {
  NSAID: '구토, 설사, 검거나 피가 섞인 변, 식욕 감소, 기운 없음, 눈·잇몸이 노래지는 것 중 하나라도 보일 때',
  ADRENAL: '구토, 설사, 식욕 감소, 기운 없음, 힘이 빠지거나 쓰러지는 것 중 하나라도 보일 때'
};

// 복약 안내 (Notes)
const MG_NOTE = {
  ABX:      '항생제가 들어 있습니다. 정해진 횟수와 기간 그대로 먹여 주세요. 좋아 보이거나 나빠 보여도 임의로 늘리거나 줄이지 말고 병원과 상의해 주세요. 남은 약은 나중에 다시 쓰지 마세요.',
  NO_STOP:  '임의로 끊거나 양을 줄이지 마세요. 중단이나 감량은 병원 지시에 따라 천천히 해야 합니다.',
  BLOOD:    '정기적으로 혈액검사가 필요한 약이 들어 있습니다. 안내드린 재진 날짜를 지켜 주세요.',
  WATER:    '알약이나 캡슐을 먹인 뒤에는 물을 조금(주사기로 5~6mL 정도) 먹여 주세요. 약이 식도에 걸려 상처가 나는 것을 막기 위해서입니다(특히 고양이).',
  BINDER:   '인 흡착제가 들어 있습니다. 밥과 함께 주거나 밥에 섞어 주세요.',
  NO_PAIN:  '사람 진통제나 다른 소염진통제·스테로이드를 함께 먹이지 마세요.'
};

// 약물별 문구 (이름은 DRUG_DB와 똑같이). ref는 근거 출처 키.
// 여기 없는 약은 공통 안내(횟수·기간)만 나간다.
const MED_GUIDE = {
  // ── 항생제 ──
  "AMC":                 { abx: true, watch: ['GI'], call: ['GI_LONG', 'ALLERGY'], ref: 'VCA Amoxicillin-Clavulanic Acid' },
  "cephalexin":          { abx: true, watch: ['GI'], call: ['ALLERGY'], ref: 'VCA Cephalexin' },
  "cephradine":          { abx: true, watch: ['GI'], call: ['ALLERGY'], ref: 'VCA Cephalexin (같은 1세대 세팔로스포린으로 적용)' },
  "cefixime":            { abx: true, watch: ['GI'], call: ['ALLERGY'], ref: 'VCA Cephalexin (세팔로스포린 계열로 적용)' },
  "doxycline":           { abx: true, watch: ['GI'], note: ['WATER'], ref: 'VCA Doxycycline' },
  "clindamycin":         { abx: true, watch: ['GI'], note: ['WATER'], ref: 'VCA Clindamycin' },
  "metronidazole":       { abx: true, watch: ['GI', 'DROOL'], call: ['NEURO'], ref: 'VCA Metronidazole' },
  "marbofloxacin":       { abx: true, watch: ['GI'], call: ['NEURO'], ref: 'VCA Marbofloxacin' },
  "enrofloxacin":        { abx: true, watch: ['GI'], call: ['NEURO'], ref: 'VCA Enrofloxacin' },
  "ciprofloxacin":       { abx: true, watch: ['GI'], ref: 'VCA Ciprofloxacin' },
  "TMS":                 { abx: true, watch: ['GI', 'PUPD'], call: ['DRY_EYE'], ref: 'VCA Sulfamethoxazole/Trimethoprim' },
  "azithromcin":         { abx: true, ref: 'ABX_RX (공통 항생제 안내만)' },
  "tylosin tartrate":    { abx: true, ref: 'ABX_RX (공통 항생제 안내만)' },

  // ── 소염진통제(NSAID) ──
  "carprofen":           { stop: ['NSAID'], note: ['NO_PAIN'], ref: 'FDA_NSAID' },
  "meloxicam":           { stop: ['NSAID'], note: ['NO_PAIN'], ref: 'FDA_NSAID' },
  "firocoxib":           { stop: ['NSAID'], note: ['NO_PAIN'], ref: 'FDA_NSAID' },
  "piroxicam":           { stop: ['NSAID'], note: ['NO_PAIN'], ref: 'FDA_NSAID' },

  // ── 스테로이드 ──
  "prednisolone (PDS)":  { watch: ['PUPD', 'APPETITE'], note: ['NO_STOP'], ref: 'VCA Prednisone/Prednisolone' },

  // ── 신경·통증·진정 ──
  "gabapentin":          { watch: ['SLEEPY', 'WOBBLY'], note: ['NO_STOP'], ref: 'VIN_GABA (장기 복용 후 급중단 금지)' },
  "trazodone":           { watch: ['SLEEPY', 'PUPIL', 'GI'], ref: 'VCA Trazodone' },
  "methocarbamol":       { watch: ['SLEEPY', 'DROOL'], call: ['GI_LONG'], ref: 'VCA Methocarbamol' },
  "tramadol":            { watch: ['SLEEPY', 'CONSTIP', 'GI'], call: ['NEURO'], ref: 'VCA Tramadol' },
  "codeine":             { watch: ['SLEEPY', 'CONSTIP', 'GI'], call: ['BREATH'], ref: 'VCA Codeine' },

  // ── 항경련제 ──
  "phenobarbital":       { watch: ['SLEEPY', 'WOBBLY', 'PUPD', 'APPETITE'], note: ['NO_STOP', 'BLOOD'], ref: 'VCA Phenobarbital / MSD_AED (급중단 시 발작)' },
  "levetiracetam":       { watch: ['SLEEPY', 'WOBBLY'], call: ['GI_LONG', 'BEHAVIOR'], ref: 'VCA Levetiracetam' },
  "zonisamide":          { watch: ['SLEEPY', 'WOBBLY', 'GI'], call: ['COLLAPSE', 'JAUNDICE'], note: ['NO_STOP'], ref: 'VCA Zonisamide' },

  // ── 항히스타민 ──
  "C.pheniramine":       { watch: ['SLEEPY'], call: ['NEURO'], ref: 'VCA Chlorpheniramine Maleate (고양이 흥분 가능 — 종 정보가 없어 문구에서 뺌)' },
  "cetirizine":          { watch: ['SLEEPY'], ref: 'VCA Cetirizine' },

  // ── 심장·혈압·이뇨 ──
  "pimobendan":          { watch: ['GI', 'SLEEPY'], ref: 'EU_VETMEDIN' },
  "furosemide":          { watch: ['URINE'], call: ['COLLAPSE', 'NO_URINE'], note: ['BLOOD'], ref: 'VCA Furosemide' },
  "torsemide":           { watch: ['URINE'], call: ['COLLAPSE', 'NO_URINE'], note: ['BLOOD'], ref: 'VCA Torsemide' },
  "spironolactone":      { watch: ['PUPD', 'GI'], call: ['COLLAPSE'], note: ['BLOOD'], ref: 'VCA Spironolactone' },
  "enalapril":           { watch: ['GI', 'SLEEPY'], call: ['COLLAPSE'], note: ['BLOOD'], ref: 'VCA Enalapril' },
  "benazepril":          { watch: ['GI'], note: ['BLOOD'], ref: 'VCA Benazepril' },
  "amlodipine":          { watch: ['GI', 'SLEEPY', 'GUM'], call: ['COLLAPSE'], ref: 'VCA Amlodipine' },
  "sildenafil":          { watch: ['FLUSH', 'GI'], ref: 'VCA Sildenafil' },
  "clopidogrel":         { watch: ['GI'], call: ['BLEED'], ref: 'VCA Clopidogrel' },

  // ── 호흡기 ──
  "theophylline":        { watch: ['RESTLESS', 'GI', 'PUPD'], call: ['NEURO', 'COLLAPSE'], ref: 'VCA Theophylline' },
  "aminophylline":       { watch: ['RESTLESS', 'GI', 'PUPD'], call: ['NEURO', 'COLLAPSE'], ref: 'VCA Theophylline (같은 계열로 적용)' },
  "acetylcysteine":      { watch: ['GI'], ref: 'VCA Acetylcysteine' },

  // ── 소화기·간 ──
  "cerenia(maropitant)": { watch: ['DROOL', 'GI'], ref: 'VCA Maropitant / FDA_CERENIA' },
  "maropitant":          { watch: ['DROOL', 'GI'], ref: 'VCA Maropitant / FDA_CERENIA' },
  "metoclo-pramide":     { watch: ['RESTLESS', 'SLEEPY', 'CONSTIP'], call: ['BEHAVIOR'], ref: 'VCA Metoclopramide' },
  "famotidine":          { watch: ['GI'], ref: 'VCA Famotidine' },
  "omeprazole":          { watch: ['GI'], ref: 'VCA Omeprazole' },
  "UDCA":                { watch: ['GI'], call: ['GI_LONG', 'JAUNDICE'], ref: 'VCA Ursodiol' },

  // ── 내분비 ──
  "trilostane":          { stop: ['ADRENAL'], note: ['BLOOD'], ref: 'FDA_VETORYL' },
  "methimazole":         { watch: ['GI', 'SLEEPY'], call: ['FACE_ITCH'], note: ['BLOOD'], ref: 'VCA Methimazole' },

  // ── 면역억제 ──
  "cyclosporin(사이폴엔)": { watch: ['GI', 'GUM'], ref: 'VCA Cyclosporine - Oral' },
  "cyclosporin(아토피카)": { watch: ['GI', 'GUM'], ref: 'VCA Cyclosporine - Oral' },

  // ── 신장(인 흡착제) ──
  "sevelamer carbonate": { watch: ['CONSTIP'], note: ['BINDER'], ref: 'VCA Sevelamer' },
  "aluminum hydroxide":  { watch: ['CONSTIP'], note: ['BINDER'], ref: 'VCA Aluminum Hydroxide' }

  // 근거를 찾지 못해 비워 둔 약 (공통 안내만 나감):
  // Bromeline, Bease, silymarin(VCA: 대체로 잘 견딤), entresto(개 자료 부족), bromhexin, pregabalin,
  // lanthanum carbonate, calcium carbonate, camostat, acetazolamide, tamsulosin, 기타 드문 약
};

function getMedGuide(name) {
  return (typeof MED_GUIDE !== 'undefined' && MED_GUIDE[name]) || null;
}

// 처방 목록 → 보호자용 복약지도 텍스트
// drugs: [{name, freq, timing}], opts: {ptName, days}
function buildMedGuideText(drugs, opts) {
  if (!drugs || drugs.length === 0) return '';
  const ptName = (opts && opts.ptName) || '';
  const days = (opts && opts.days) || 0;

  const freqs = [...new Set(drugs.map(d => d.freq))];
  const timingWord = { '오전': '아침', '오후': '오후', '저녁': '저녁' };
  let schedule;
  if (freqs.length === 1 && freqs[0] === 'BID') schedule = '하루 2번, 약 12시간 간격으로';
  else if (freqs.length === 1 && freqs[0] === 'TID') schedule = '하루 3번, 약 8시간 간격으로';
  else if (freqs.length === 1 && freqs[0] === 'SID') {
    const t = [...new Set(drugs.map(d => d.timing).filter(Boolean))];
    schedule = t.length === 1 ? `하루 1번 ${timingWord[t[0]] || t[0]}에` : '하루 1번, 매일 같은 시간에';
  } else schedule = '봉투에 적힌 시간대에 맞춰';

  const notes = [], watch = [], call = [], stop = [];
  const add = (arr, v) => { if (v && !arr.includes(v)) arr.push(v); };
  let hasAbx = false;
  drugs.forEach(d => {
    const g = getMedGuide(d.name);
    if (!g) return;
    if (g.abx) hasAbx = true;
    (g.note || []).forEach(k => add(notes, MG_NOTE[k]));
    (g.watch || []).forEach(k => add(watch, MG_WATCH[k]));
    (g.call || []).forEach(k => add(call, MG_CALL[k]));
    (g.stop || []).forEach(k => add(stop, MG_STOP[k]));
  });

  const L = [];
  L.push(`[복약 안내]${ptName ? ' ' + ptName : ''}`);
  L.push(`- ${schedule}${days ? ` ${days}일 동안` : ''} 먹여 주세요.`);
  if (hasAbx) L.push(`- ${MG_NOTE.ABX}`);
  notes.forEach(t => L.push(`- ${t}`));
  L.push('- 약을 먹이기 어렵거나 먹인 직후 토했다면, 다시 먹이지 말고 병원에 문의해 주세요.');

  // 라벨상 '중단 후 연락' 약이 있으면 가벼운 속 불편 문구는 빼고(아래 경고가 더 엄격), 섞어 조제하는 봉투 특성상
  // '약을 멈추라'가 아니라 '다음 약을 먹이기 전에 연락'으로 안내한다(심장약 등까지 같이 끊기지 않도록).
  if (stop.length) {
    const gi = watch.indexOf(MG_WATCH.GI);
    if (gi >= 0) watch.splice(gi, 1);
  }
  if (watch.length) {
    L.push('', '[이런 변화가 있을 수 있어요]');
    watch.forEach(t => L.push(`- ${t}`));
  }
  if (stop.length) {
    L.push('', '[다음 약을 먹이기 전에 바로 연락 주세요]');
    stop.forEach(t => L.push(`- ${t}`));
  }
  if (call.length) {
    L.push('', '[이럴 때는 바로 연락 주세요]');
    call.forEach(t => L.push(`- ${t}`));
  }
  return L.join('\n');
}
