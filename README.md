# 너와 걷는 길

반려동물과 네 계절을 함께 걷는 교실용 도트 그림 게임

- 학생: 방 번호 4자리 또는 선생님 화면의 QR로 들어가요
- 선생님: teacher.html (켜기·끄기, 겨울 문, TV로 보기, 편지)
- 잠금 없이 혼자 하기: index.html?solo

글꼴: Galmuri (SIL OFL 1.1). QR: qrcode-generator (MIT, Kazuhiko Arase).

고칠 때는 `src` 폴더의 파일을 바꾸고 `python3 build.py`를 실행해요.

Firebase 규칙에 아래 칸이 필요해요.

```json
"petwalk": { ".read": "auth != null", ".write": "auth != null" }
```
