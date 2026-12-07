# 복약지도 문구 근거 (초안, 2026-12-07)

처방전 화면의 "복약지도" 칸은 `js/med_guide.js`의 표에서 만들어진다. 이 문서는 그 문구가 어디에 근거했는지와, 원장 검토 때 봐야 할 점을 정리한 것이다.
**원장 검토 전 초안이다.** 검토가 끝나면 `js/med_guide.js`의 `MED_GUIDE_DRAFT`를 `false`로 바꾼다.

## 1. 공통 원칙

- 약 이름은 보호자 문구에 넣지 않는다. 증상과 주의사항만 쓴다.
- 식전·식후 지시는 넣지 않는다. 한 봉투에 여러 약을 섞어 조제하므로 약마다 다른 지시가 충돌한다.
  - 예: pimobendan은 "밥 1시간 전"(EU 제품정보), AMC는 "밥과 함께"(VCA).
  - 예외는 인 흡착제뿐이다. 밥과 같이 먹여야만 효과가 있다.
- 라벨에 "중단하고 연락"이 있는 약(NSAID, trilostane)도 보호자 문구는 **"다음 약을 먹이기 전에 연락"**으로 낸다. 봉투째 끊으면 심장약·이뇨제까지 같이 끊기기 때문이다.
- 출처를 찾지 못한 약은 일부러 비워 둔다. 이런 약에는 횟수·기간 같은 공통 안내만 나간다.
- 종(개/고양이) 정보가 앱에 없어서, 한쪽 종에만 해당하는 문구는 넣지 않았다.
  - 예외: 식도 손상 예방(물 먹이기) 문구는 "특히 고양이"라고 적어 둔다.

## 2. 항생제 복용 기간: "끝까지 먹이라"가 맞는가

### 결론
- **"증상이 나아져도 무조건 끝까지"는 근거가 약하다.** 내성 위험은 일찍 끊을 때가 아니라 필요 이상 길게 먹일 때 커진다는 쪽으로 근거가 모이고 있다.
- 그렇다고 보호자가 스스로 끊는 것을 권할 근거도 없다. 언제 끝낼지는 수의사가 정하는 것이 맞다.
- 그래서 지금 국제 표준 문구는 **"처방받은 대로 정확히(exactly as prescribed)"**이다.
- 실제로 해야 할 일은 처방하는 쪽에서 **적응증별로 짧은 기간을 정해 처방하는 것**이다.

### 근거
1. **Llewelyn et al., "The antibiotic course has had its day", BMJ 2017;358:j3418**
   - "끝까지 먹이라"는 근거 없이 굳어진 말이라고 지적했다. 내성 위험은 필요 이상 오래 투여할 때 커진다고 봤다.
   - 미국 CDC와 영국 공중보건국(PHE)도 안내 문구를 "처방대로 정확히 복용"으로 바꿨다고 밝혔다.
   - 반론도 있었다(남아공 항생제 관리 프로그램: 근거가 더 쌓일 때까지 지침 변경은 이르다).
   - https://www.ox.ac.uk/node/1415406 · https://discovery.ucl.ac.uk/1567708/1/Walker_Llewelyn%20et%20al%20%20BMJ%20Revision%20FINAL.pdf
2. **사람 의학 메타분석**
   - 기간 무작위 연구 315편 중 85%가 짧은 투여가 효과에서 같거나 뒤지지 않는다고 결론냈다(Mo, Tan, Cooper 2025).
   - 내성균 보균을 측정한 5개 시험을 합친 분석에서는 투여일이 하루 늘 때마다 내성균 보균 위험이 절대치로 약 7% 늘었다(80% 신용구간 3~11%). 단, 약이 그 내성균에도 듣는 경우에는 오히려 반대일 수 있다는 단서가 붙었다.
   - https://pmc.ncbi.nlm.nih.gov/articles/PMC6483376 · https://pmc.ncbi.nlm.nih.gov/articles/PMC11775593/
3. **수의 지침(ISCAID): 질환별 권장 기간**
   - **단순 세균성 방광염(sporadic cystitis): 3~5일**
     - ISCAID 2019(Weese et al., Vet J 247:8–25). 2011판은 7일, 그 전에는 10~14일이었다.
     - 근거는 개 비열등성 시험 2건이다. TMS 3일과 세팔렉신 표준 기간을 비교한 시험, 고용량 엔로플록사신 단기와 AMC 14일을 비교한 시험이다.
     - 2025 메타분석에서도 짧은 투여와 긴 투여의 미생물학적 치유율에 유의한 차이가 없었다.
     - https://www.vdl.ndsu.edu/wp-content/uploads/2022/02/ISCAID-Urinary-Guidelines-2019.pdf · https://pmc.ncbi.nlm.nih.gov/articles/PMC12004815/
   - **호흡기(Lappin et al., JVIM 2017;31:279–294)**
     - 고양이 급성 상부호흡기 감염: 발열·무기력·식욕부진이 없으면 최대 10일까지 항생제 없이 관찰을 권한다. 쓴다면 7~10일.
     - 세균성 기관지염: 처음 7~10일에 호전되면 증상이 없어진 뒤 1주까지.
     - 폐렴: 교과서의 4~6주는 근거가 없다고 했다. 10~14일 안에 재평가해서 연장 여부를 정하라고 권한다.
     - 지침 스스로 "최적 기간은 모른다, 임상가 경험에 근거"라고 밝혔다.
     - https://pmc.ncbi.nlm.nih.gov/articles/PMC5354050
   - **표재성 농피증(ISCAID 2025, Loeffler et al., Vet Dermatol)**
     - 전신 항생제 초기 기간은 표재성 2주, 심부 3주이고, 그 뒤 재진해서 평가한다.
     - 표재성 농피증은 국소 치료를 먼저 하고, 전신 항생제는 국소 치료가 안 들을 때만 쓴다.
     - https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12058580/
4. **개 급성 설사(ENOVAT, Jessen et al., Vet J 2024)**
   - 경증 출혈성 설사와 중등도 비출혈성 설사에는 항생제를 쓰지 말 것을 강하게 권고한다(근거 확실성 높음).
   - 중등도 출혈성 설사는 득실이 비슷하다고 봤다(근거 확실성 중간).
   - 항생제가 어떤 결과에도 임상적으로 의미 있는 효과가 없었다(근거 확실성 높음).
   - 중증·패혈 징후가 있으면 예외다.
   - https://nottingham-repository.worktribe.com/OutputFile/39997708

### 보호자 문구(현재 초안)
> 항생제가 들어 있습니다. 정해진 횟수와 기간 그대로 먹여 주세요. 좋아 보이거나 나빠 보여도 임의로 늘리거나 줄이지 말고 병원과 상의해 주세요. 남은 약은 나중에 다시 쓰지 마세요.

## 3. 약물별 문구와 출처

VCA = VCA Animal Hospitals 보호자용 약물 정보(수의사 작성). 주소는 `vcahospitals.com/know-your-pet/<약물명>`이다.

| 약 | 보호자 문구에 들어가는 것 | 출처 |
|---|---|---|
| AMC | 속 불편 / 계속되면 연락 / 알레르기 증상 | VCA Amoxicillin-Clavulanic Acid |
| cephalexin, cephradine, cefixime | 속 불편 / 알레르기 증상 | VCA Cephalexin (cephradine·cefixime은 같은 계열로 적용) |
| doxycline, clindamycin | 속 불편 / 먹인 뒤 물 5~6mL (식도 손상 예방, 특히 고양이) | VCA Doxycycline, VCA Clindamycin |
| metronidazole | 속 불편, 침 흘림 / 비틀거림·떨림·눈 떨림·발작 시 연락 | VCA Metronidazole |
| marbofloxacin, enrofloxacin | 속 불편 / 비틀거림·발작 시 연락 | VCA Marbofloxacin, Enrofloxacin |
| TMS | 속 불편, 다음다뇨 / 눈곱·안구건조 시 연락 | VCA Sulfamethoxazole/Trimethoprim |
| NSAID (carprofen, meloxicam, firocoxib, piroxicam) | 구토·설사·흑변·식욕감소·무기력·황달 시 다음 약 전 연락 / 사람 진통제·다른 소염제·스테로이드 병용 금지 | FDA "Get the Facts about Pain Relievers for Pets" |
| prednisolone | 다음다뇨, 식욕 증가 / 임의 중단 금지(감량은 천천히) | VCA Prednisone/Prednisolone |
| gabapentin | 졸림, 비틀거림 / 장기 복용 후 급중단 금지 | Veterinary Partner(VIN) Gabapentin |
| trazodone | 졸림, 동공 확대, 구토 | VCA Trazodone |
| methocarbamol | 졸림, 침 흘림 / 구토·쇠약 지속 시 연락 | VCA Methocarbamol |
| tramadol, codeine | 졸림, 변비, 구토 / (codeine) 호흡 느려짐·축 늘어짐 시 연락 | VCA Tramadol, VCA Codeine |
| phenobarbital | 초기·증량 시 졸림·비틀거림, 다음다뇨·식욕 증가 / 급중단 금지 / 정기 혈액검사 | VCA Phenobarbital, MSD Vet Manual(급중단 시 금단 발작) |
| levetiracetam | 졸림, 비틀거림 / 구토 지속·갑작스런 행동 변화 시 연락 | VCA Levetiracetam |
| zonisamide | 졸림, 비틀거림, 구토, 식욕 감소 / 식욕 소실·심한 무기력·황달 시 연락 / 급중단 금지 | VCA Zonisamide |
| C.pheniramine | 졸림 / 비틀거림·떨림·발작 시 연락 | VCA Chlorpheniramine |
| cetirizine | 졸림 | VCA Cetirizine |
| pimobendan | 속 불편, 무기력 (드묾) | EU Vetmedin 제품정보 |
| furosemide, torsemide | 소변량 증가, 물 항상 / 심한 무기력·쓰러짐·무뇨 시 연락 / 정기 혈액검사 | VCA Furosemide, VCA Torsemide |
| spironolactone | 다음다뇨, 속 불편 / 심한 무기력·쓰러짐 시 연락 / 정기 혈액검사 | VCA Spironolactone |
| enalapril, benazepril | 속 불편, 무기력 / (enalapril) 쓰러짐 시 연락 / 정기 혈액검사 | VCA Enalapril, VCA Benazepril |
| amlodipine | 속 불편, 졸림, 잇몸 증식 / 쓰러짐·심한 쇠약 시 연락 | VCA Amlodipine |
| sildenafil | 사타구니 피부 붉어짐, 속 불편 | VCA Sildenafil |
| clopidogrel | 속 불편 / 멍, 토사물·변의 피 시 연락 | VCA Clopidogrel |
| theophylline, aminophylline | 흥분·불면, 속 불편, 다음다뇨 / 발작·쓰러짐 시 연락 | VCA Theophylline |
| acetylcysteine | 메스꺼움·구토 | VCA Acetylcysteine |
| maropitant | 침 흘림, 구토(드묾) | VCA Maropitant, FDA Cerenia 라벨 |
| metoclopramide | 안절부절·졸림·변비 / 공격성·심한 안절부절 시 연락 | VCA Metoclopramide |
| famotidine, omeprazole | 속 불편(드묾) | VCA Famotidine, VCA Omeprazole |
| UDCA | 무른 변 / 구토·식욕 소실·황달 시 연락 | VCA Ursodiol |
| trilostane | 구토·설사·식욕감소·무기력·쇠약·쓰러짐 시 다음 약 전 연락 / 정기 혈액검사 | FDA 승인 Vetoryl 라벨 |
| methimazole | 구토, 무기력(첫 3개월) / 얼굴 가려움·긁음 시 연락 / 정기 혈액검사 | VCA Methimazole |
| cyclosporin | 속 불편, 잇몸 증식 | VCA Cyclosporine - Oral |
| sevelamer, aluminum hydroxide | 변비 / 밥과 함께 | VCA Sevelamer, VCA Aluminum Hydroxide |

### 근거를 찾지 못해 비워 둔 약 (공통 안내만 나감)
- **Bromeline, Bease**: 국내 제품으로, 수의 자료를 찾지 못했다.
- **silymarin**: VCA는 "대체로 잘 견딤"이라 따로 쓸 문구가 없다.
- **entresto**: 개 자료가 적다. 소규모 시험에서는 이상반응이 보고되지 않았다.
- **bromhexin, pregabalin, lanthanum, calcium carbonate, camostat, acetazolamide, tamsulosin** 등

## 4. 원장 검토 때 볼 것

1. 항생제 문구의 방향("처방대로 정확히")에 동의하는지
2. 처방 기간 자체를 지침에 맞출지
   - 방광염 3~5일, 급성 설사는 원칙적으로 항생제 없음 등
   - 이건 보호자 문구가 아니라 처방하는 쪽의 결정이다.
3. "약을 먹인 직후 토했다면 다시 먹이지 말고 문의" 문구는 병원 방침이다(출처 없음). 유지할지 정해야 한다.
4. 비워 둔 약 중 넣고 싶은 문구가 있는지
5. 문구 말투와 길이
