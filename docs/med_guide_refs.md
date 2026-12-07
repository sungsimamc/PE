# 복약지도 문구 근거 (초안, 원장 1차 검토 반영 2026-12-07)

처방전 화면의 "복약지도" 칸은 `js/med_guide.js`의 표에서 만들어진다. 이 문서는 그 문구가 어디에 근거했는지와 원장 결정 사항을 정리한 것이다.
확정되면 `js/med_guide.js`의 `MED_GUIDE_DRAFT`를 `false`로 바꾼다.

## 1. 원칙 (원장 결정)

- 약 이름은 보호자 문구에 넣지 않는다. 증상과 주의사항만 쓴다.
  - 예외: 물약이 2개 이상이면 구분하려고 "물약(스멕타)"처럼 이름을 붙인다.
- **약전상 가능한 부작용을 다 쓰지 않는다.** 보호자가 눈으로 바로 알 수 있고(구토, 설사, 심한 무기력, 멍 등) 흔한 것만 쓴다.
  - 드문 신경 증상(발작 등)은 걱정만 키우므로 뺀다.
- **두 가지를 나눈다.**
  - [이런 변화가 생길 수 있어요]: 미리 알려 두는 것
  - [이럴 때는 연락 주세요 — 약을 바꿔야 할 수 있어요]: 생기면 처방을 바꿀 수 있는 것
- "다음 약 먹이기 전에"라는 표현은 쓰지 않고, 그냥 "연락 주세요"로 낸다.
- **항생제 복용 기간 문구는 넣지 않는다.** 구토·설사 가능성과 알레르기 반응만 넣는다.
- **"임의로 끊지 마세요"는 끊을 일이 거의 없는 약에만 넣는다.** 심장약, 발작약, 스테로이드(PDS).
- **병용 금지 대신 "다른 곳에서 받은 약이 있으면 알려 달라"로 낸다.**
  - NSAID → 피부약(가려움·피부염 약) 복용 중이면 문의 (스테로이드 병용 가능성)
  - 스테로이드 → 진통제(관절·통증 약) 복용 중이면 문의 (NSAID 병용 가능성)
- 혈액검사 안내는 복약지도에 넣지 않는다(재진 때 구두로).
- 식전·식후 지시는 넣지 않는다(한 봉투에 섞어 조제). 예외: 인 흡착제(밥과 함께).
- 물약이 가루약과 같이 나가면 "1~2시간 간격" 안내를 넣는다.

## 2. 항생제 복용 기간 (참고 자료 — 보호자 문구에는 넣지 않기로 함)

- "증상이 나아져도 무조건 끝까지"는 근거가 약하다. 내성 위험은 필요 이상 길게 먹일 때 커진다는 쪽으로 근거가 모인다.
- 결론: 기간은 보호자 안내가 아니라 **처방하는 쪽에서 적응증별로 짧게 정하는 문제**다.
- 근거
  1. Llewelyn et al., BMJ 2017;358:j3418 — "끝까지 먹이라"는 근거 없이 굳어진 말. CDC·영국 공중보건국은 "처방대로 정확히"로 바꿈.
     https://www.ox.ac.uk/node/1415406
  2. 사람 의학 메타분석 — 기간 무작위 연구의 85%가 짧은 투여가 뒤지지 않음. 투여일 하루당 내성균 보균 약 7% 증가.
     https://pmc.ncbi.nlm.nih.gov/articles/PMC6483376 · https://pmc.ncbi.nlm.nih.gov/articles/PMC11775593/
  3. ISCAID
     - 단순 방광염 3~5일 (Weese et al., Vet J 2019) — https://www.vdl.ndsu.edu/wp-content/uploads/2022/02/ISCAID-Urinary-Guidelines-2019.pdf
     - 고양이 급성 상부호흡기: 발열·식욕부진 없으면 최대 10일 관찰, 쓴다면 7~10일. 폐렴은 10~14일 안에 재평가 (Lappin et al., JVIM 2017) — https://pmc.ncbi.nlm.nih.gov/articles/PMC5354050
     - 표재성 농피증 2주, 심부 3주 후 재진 (ISCAID 2025) — https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12058580/
  4. 개 급성 설사 (ENOVAT, Vet J 2024) — 경증·중등도 설사에 항생제 쓰지 말 것(중등도 출혈성은 득실 비슷). — https://nottingham-repository.worktribe.com/OutputFile/39997708

## 3. 약물별 문구

VCA = VCA Animal Hospitals 보호자용 약물 정보(`vcahospitals.com/know-your-pet/<약물명>`). "원장" = 원장 지침(근거 문헌이 아니라 병원 방침).

| 약 | 생길 수 있어요 | 연락 주세요 | 안내 | 출처 |
|---|---|---|---|---|
| 항생제 전체 (AMC, 세팔로스포린, 퀴놀론, TMS, azithro, tylosin) | 구토·설사 | 계속되거나 밥 안 먹음 / 알레르기 | — | VCA 각 약물 |
| doxycline, clindamycin | 구토·설사 | 위와 같음 | 먹인 뒤 물이나 음식 조금 | VCA (식도 손상 예방) |
| metronidazole | 구토·설사, 침 흘림 | 위와 같음 | — | VCA |
| NSAID (carprofen, meloxicam, firocoxib, piroxicam) | — | 구토·설사·검은 변·밥 안 먹음 | 피부약 복용 중이면 알려 주기 | FDA, 원장 |
| prednisolone | 다음다뇨, 식욕 증가 | — | 임의 중단 금지 / 진통제 복용 중이면 알려 주기 | VCA, 원장 |
| gabapentin | 졸림·기운 없음 | 너무 처지거나 심하게 가라앉음 | — | 원장 |
| trazodone, methocarbamol, C.pheniramine, cetirizine | 졸림·기운 없음 | — | — | VCA |
| tramadol | 구토·설사 | — | — | VCA |
| codeine | — | 너무 처지거나 심하게 가라앉음 | — | VCA, 원장 |
| phenobarbital | 처음 며칠 졸림 | — | 임의 중단 금지 | VCA, MSD Vet Manual |
| levetiracetam, zonisamide | 졸림·기운 없음 | — | 임의 중단 금지 | VCA, MSD Vet Manual |
| pimobendan, entresto, spironolactone, enalapril, benazepril, amlodipine, sildenafil | — | — | 임의 중단 금지 | 원장 |
| furosemide, torsemide | 소변량 증가(물 항상) | 심하게 기운 없거나 쓰러짐 | 임의 중단 금지 | VCA, 원장 |
| clopidogrel | — | 멍, 토사물·변의 피 | 임의 중단 금지 | VCA, 원장 |
| theophylline, aminophylline | 들뜨거나 안절부절 | — | — | VCA |
| acetylcysteine | 구토·설사 | — | — | VCA |
| UDCA | 무른 변 | — | — | VCA |
| trilostane | — | 구토·설사·밥 안 먹음·심한 무기력 | — | FDA Vetoryl 라벨 |
| methimazole | 구토·설사 | 얼굴을 심하게 긁음 | — | VCA |
| cyclosporin | 구토·설사 | — | — | VCA |
| sevelamer, aluminum hydroxide | 변비 | — | 밥과 함께 | VCA |

흔하고 눈에 보이는 부작용이 없어 비워 둔 약(횟수·기간 안내만 나감): maropitant, metoclopramide, famotidine, omeprazole, Bromeline, Bease, silymarin, bromhexin, pregabalin, lanthanum, calcium carbonate, camostat, acetazolamide, tamsulosin 등.

## 4. 물약

| 물약 | 생길 수 있어요 | 안내 | 출처 |
|---|---|---|---|
| 스멕타 (smect) | 변비 | 가루약과 1~2시간 간격 / 변비가 생기면 물약 중단 | 국내 허가사항(다른 약 흡수 지연), 원장(변비 시 중단) |
| 알마겔 (almagel) | 변이 묽거나 단단해짐 | 가루약과 1~2시간 간격 | 국내 허가사항(다른 약 흡수 저하) |

모든 물약 공통: "먹이기 전에 잘 흔들고, 함께 드린 주사기로 양을 재서 입 옆쪽으로 천천히".

## 5. 남은 확인 사항

1. "먹인 직후 토했다면 다시 먹이지 말고 문의" 문구 유지 여부 (병원 방침, 출처 없음)
2. 물약 간격 "1~2시간"이 병원 실제 안내와 맞는지
3. 문구 말투와 길이
