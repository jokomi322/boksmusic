# Bok's Music 홈페이지

Next.js로 만든 피아노 학원 홈페이지입니다. Vercel에 바로 배포할 수 있습니다.

## 내용 고치기

- 문구, 수업 과정, 강사, 수업료, 운영 시간, 자주 묻는 질문: `app/page.js` 맨 위 목록
- 색상: `app/globals.css` 맨 위 `:root` 부분 (`--red`가 강조색)
- 사이트 제목: `app/layout.js`의 `metadata`
- `[대괄호]` 부분은 실제 정보로 바꿔 주세요.

## 내 컴퓨터에서 미리 보기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## Vercel에 배포하기

### 방법 1. GitHub으로 올리기 (추천)

1. GitHub에 새 저장소(예: `boks-music`)를 만들고 이 폴더를 올립니다.
2. https://vercel.com 에서 GitHub 계정으로 로그인합니다.
3. **Add New → Project**를 누르고 방금 만든 저장소를 **Import**합니다.
4. 설정은 그대로 두고 **Deploy**를 누릅니다. (Framework: Next.js로 자동 인식)
5. 1~2분 뒤 `boks-music.vercel.app` 같은 주소가 생깁니다.

이후 GitHub에 수정 사항을 올릴 때마다 자동으로 다시 배포됩니다.

### 방법 2. 터미널에서 바로 올리기

```bash
npm install
npx vercel        # 처음엔 로그인 후 질문에 Enter로 답하면 미리보기 주소가 나옵니다
npx vercel --prod # 실제 주소로 배포
```

## 아직 연결이 필요한 것

- **상담 신청 폼**: 지금은 화면에 안내 문구만 보여 주고 실제로 전송되지 않습니다. Formspree나 Google Forms 등을 연결해야 문의를 받을 수 있습니다.
- **지도**: Google 지도나 네이버 지도의 "공유 → 지도 퍼가기" 코드를 `오시는 길` 부분에 넣어 주세요.
- **사진**: `public/` 폴더에 사진을 넣고 `강사 사진`, `연주회 사진` 자리를 `<img src="/파일이름.jpg">`로 바꿔 주세요.
- **도메인**: Vercel 프로젝트의 Settings → Domains에서 직접 산 도메인(예: boksmusic.com)을 연결할 수 있습니다.
