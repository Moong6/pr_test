# Jong-cheon Han - Tech Multiplayer Portfolio

방송기술·항행인프라·AI까지 아우르는 테크 멀티플레이어의 소개 페이지입니다.

## 🎯 프로젝트 개요

이 프로젝트는 다양한 기술 분야에서 활동 중인 개인의 전문성을 모바일 친화적인 방식으로 소개하고, 커피챗을 위한 문의 폼을 통해 네트워킹 기회를 제공합니다.

## 📁 파일 구조

```
introduce/
├── index.html          # 메인 HTML 파일
├── styles.css          # CSS 스타일시트
├── script.js           # JavaScript 인터랙션
├── profile.svg         # AI 생성 프로필 이미지
└── README.md           # 프로젝트 설명서
```

## 🚀 주요 기능

### 1. Hero Section (인트로)
- 이름과 슬로건 표시
- 애니메이션 효과가 적용된 프로필 이미지
- 커피챗 신청 CTA 버튼

### 2. Expertise Section (전문 분야)
- 4가지 전문 분야를 카드 형태로 소개
- 호버 효과 및 스크롤 애니메이션
- 반응형 그리드 레이아웃

### 3. Coffee Chat Form (문의 폼)
- 성함/소속, 이메일, 문의 내용 입력
- 실시간 폼 유효성 검사
- 제출 시 성공 메시지 표시
- 콘솔에 제출 데이터 출력

### 4. Footer
- 이메일, GitHub, LinkedIn 링크
- 저작권 정보 (동적 연도 표시)

## 🎨 디자인 특징

- **컬러 팔레트**: 네이비 (#1F2D5A) + 화이트 + 골드 액센트 (#FFB400)
- **폰트**: Noto Sans KR (Google Fonts)
- **레이아웃**: 모바일 우선 반응형 디자인
- **애니메이션**: Fade-in, Slide-up, Hover effects

## 🛠️ 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: Flexbox, Grid, CSS Variables, Animations
- **JavaScript (Vanilla)**: DOM 조작, 폼 유효성 검사, Intersection Observer

## 📱 반응형 디자인

- **Desktop**: 1200px 이상 - 멀티 컬럼 레이아웃
- **Tablet**: 768px ~ 1199px - 2컬럼 그리드
- **Mobile**: 767px 이하 - 단일 컬럼 스택

## 🔧 사용 방법

### 로컬에서 실행

1. 프로젝트 폴더로 이동:
```bash
cd introduce
```

2. `index.html` 파일을 브라우저에서 열기:
   - 파일 탐색기에서 `index.html`을 더블클릭
   - 또는 Live Server 등의 개발 서버 사용

### 배포

#### GitHub Pages
1. GitHub 저장소 생성
2. 프로젝트 파일 push
3. Settings > Pages > Source에서 main 브랜치 선택
4. 배포된 URL 확인

#### Netlify
1. [netlify.com](https://netlify.com)에 로그인
2. 프로젝트 폴더를 드래그 앤 드롭
3. 자동 배포 완료

## 📝 커스터마이징

### 개인 정보 수정

**index.html**
- 이름, 슬로건, 전문 분야 내용 수정
- Footer의 이메일과 SNS 링크 변경

```html
<a href="mailto:your-email@example.com" class="footer-link">
    <span class="icon">📧</span> your-email@example.com
</a>
```

### 색상 변경

**styles.css** - CSS 변수 수정:

```css
:root {
    --primary-color: #1F2D5A;
    --accent-color: #FFB400;
    /* 원하는 색상으로 변경 */
}
```

### 프로필 이미지 교체

`profile.svg` 파일을 본인의 이미지로 교체하거나, AI 이미지 생성 도구를 사용하여 새로운 이미지를 생성하세요.

## ✨ 추가 기능 아이디어

- [ ] 이메일 전송 API 연동 (EmailJS, SendGrid 등)
- [ ] 다크 모드 지원
- [ ] 다국어 지원 (한국어/영어)
- [ ] 블로그 섹션 추가
- [ ] 프로젝트 포트폴리오 갤러리
- [ ] Google Analytics 연동

## 🐛 문제 해결

### 폼이 제출되지 않아요
- 브라우저 콘솔(F12)을 열어 JavaScript 오류 확인
- 모든 필수 필드를 입력했는지 확인

### 애니메이션이 작동하지 않아요
- JavaScript 파일이 올바르게 로드되었는지 확인
- 브라우저 캐시를 지우고 새로고침 (Ctrl + F5)

## 📄 라이선스

© 2025 Jong-cheon Han. All rights reserved.

개인 용도로 자유롭게 수정하여 사용할 수 있습니다.

## 📞 문의

궁금한 점이 있으시면 웹사이트의 커피챗 폼을 통해 연락주세요!

---

**Built with ❤️ using HTML, CSS, and JavaScript**


