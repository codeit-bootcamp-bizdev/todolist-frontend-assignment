# Todo List 프로젝트

React와 JavaScript로 작성된 Todo List 애플리케이션입니다.

## 기술 스택

- React 18
- JavaScript (ES6+)
- React Router DOM
- Create React App

## 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm start

# 프로덕션 빌드
npm run build
```

## 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```
REACT_APP_API_URL=https://assignment-todolist-api.vercel.app/api
```

## 프로젝트 구조

```
src/
├── components/        # 재사용 가능한 컴포넌트
│   ├── *.js          # 컴포넌트 파일
│   └── *.css         # 컴포넌트별 스타일
├── pages/            # 페이지 컴포넌트
│   ├── Home.js       # 메인 페이지
│   ├── Home.css
│   ├── ItemDetail.js # 상세 페이지
│   └── ItemDetail.css
├── constants/        # 상수 정의
├── App.js           # 메인 앱 컴포넌트
├── App.css          # 앱 스타일
├── index.js         # 진입점
└── index.css        # 전역 스타일
```

## 주요 기능

- 할 일 추가, 수정, 삭제
- 할 일 완료 상태 토글
- 이미지 업로드
- 메모 작성
