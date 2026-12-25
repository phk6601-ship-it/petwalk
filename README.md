# 너와 걷는 길

반려동물과 네 계절을 함께 걷는 도트 그림 게임

주소만 열면 바로 시작해요: https://phk6601-ship-it.github.io/petwalk/

이어서 하기, 앨범, 편지는 그 기기 안에만 저장돼요.

글꼴: Galmuri (SIL OFL 1.1). QR: qrcode-generator (MIT, Kazuhiko Arase).

고칠 때는 `src` 폴더의 파일을 바꾸고 `python3 build.py`를 실행해요.

## 선택: 선생님이 켜고 끄는 교실 모드

`teacher.html`에서 방을 열고 QR(주소 끝에 `?c=방번호`)로 들어와요. Firebase 규칙에 아래 칸이 있어야 해요.

```json
"petwalk": { ".read": "auth != null", ".write": "auth != null" }
```
