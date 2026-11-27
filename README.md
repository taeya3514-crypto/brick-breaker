# BUILD & NEON BREAKER v2.0 (생동감 익스트림)

HTML5 Canvas 2D 및 Web Audio API 기반의 미래지향적 네온 벽돌깨기 게임에 **건설 현장 품질·안전 지식 테마**와 **압도적인 생동감(Game Feel / Juice)**을 결합한 프리미엄 아케이드 웹 게임입니다.

- **공개 플레이 주소**: [https://taeya3514-crypto.github.io/brick-breaker/](https://taeya3514-crypto.github.io/brick-breaker/)
- **GitHub 저장소**: [https://github.com/taeya3514-crypto/brick-breaker](https://github.com/taeya3514-crypto/brick-breaker)

---

## 1. 주요 생동감 고도화 기능 (v2.0)

### 💥 찰진 타격감 & 물리 엔진
- **스쿼시 & 스트레치 (Squash & Stretch)**: 공의 이동 방향 타원 변형 및 벽돌/패들 충돌 시 탄성 찌그러짐.
- **패들 관성 기울기 (Tilt) & 부스터**: 마우스/키보드 이동에 반응하여 패들이 기울어지고 네온 부스터 스파크 분출.
- **히트 스톱 (Hit Stop)**: 폭발 및 고차 콤보 시 순간 멈춤으로 전달되는 묵직한 손맛.
- **회전 사각 파편 (Debris Particles)**: 벽돌 파쇄 시 중력과 회전을 받는 입체적 파편 효과.
- **충격파 링 (Shockwave)**: 타격 시 화면 전역으로 퍼져나가는 네온 충격파.

### 🎵 콤보(Combo) & 피치 상승 오디오
- **연속 콤보 배수**: 연속 파괴 시 점수 배수(1.2x ~ 2.5x) 및 화면 콤보 팝업 텍스트.
- **반음 상승 Web Audio 사운드**: 콤보가 증가할수록 타격음의 피치가 반음씩 올라가며 연주되는 쾌감.

### 🛡️ 건설 특수 아이템 라인업
- **`F` (Fireball)**: 6초간 일반 블록을 튕기지 않고 단숨에 관통 파괴하는 파이어볼 모드!
- **`B` (Barrier)**: 바닥에 네온 추락 방지망을 설치하여 공이 떨어져도 1회 안전하게 살려주는 안전망!
- **`L` (Laser)**: 패들 양쪽에 캐논 포탑 탑재 후 레이저 사격.
- **`W` (Wide)**: 패들 폭 확대.
- **`M` (Multiball)**: 공 분할 증식.
- **`S` (Slow)**: 공 속도 감속.
- **`♥` (Life)**: 생명 1회 추가.

---

## 2. 플레이어 조작법

- **패들 이동**: 마우스 좌우 이동 / 키보드 `A`, `D` (또는 `←`, `→`) / 모바일 터치 드래그
- **레이저 사격**: 레이저 모드(L) 시 **클릭 / `W` / `↑`**
- **일시정지**: `Space` 키
- **BGM ON/OFF**: HUD 상단 버튼

---

## 3. 배포(업그레이드) 방법

GitHub Pages 연동으로 `git push` 즉시 배포됩니다:
```bash
cd C:\Users\DAEWOO\Projects\brick-breaker
git add -A && git commit -m "수정 내용"
git push
```
