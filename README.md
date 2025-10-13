# Next.js

## 1. 프로젝트 생성

```bash
npx create-next-app@latest .
```

## 2. 프로젝트 생성시 옵션 선택

- Would you like to use TypeScript? `Yes`
- Which linter would you like to use? » `ESLint`
- Would you like to use Tailwind CSS? `No`
- Would you like your code inside a `src/` directory? `Yes`
- Would you like to use App Router? (recommended) `Yes`
- Would you like to use Turbopack? (recommended) `No`
- Would you like to customize the import alias (`@/*` by default)? `Yes`

## 3. 프로젝트 실행하기

- `npm run dev` : 개발 모드 실행
- `npm run build` : 배포 빌드 모드 실행
- `npm run start` : Production 모드 실행

## 4. 프로젝트 최종 빌드시 `서버가 반드시 필요`함.

- React 는 그냥 빌드 파일을 주면 됨. (웹브라우저에서 실행됨)
- Next 는 반드시 별도의 서버가 필요함. (서버에서 실행됨)
- Next 는 일반적으로 Vercel, AWS등 에 배포함.
- 참고 사항 : AWS 는 깡통 PC 를 제공함.

## 5. 기본 파일 구조

- `public 폴더` : 이미지 및 폰트 등의 리소스를 배치함. (static 파일들)
- `/src/app 폴더` :
  - `App Router 버전`으로 진행시 `app 폴더`가 존재함.
  - Next 는 반드시 `app 이라는 폴더`가 있어야 함.
- `/src/app/page.tsx` :
  - app 폴더에 page.tsx 가 화면에 보여줄 html 파일
  - index.html 의 역할을 함.
  - `http://localhost:3000` 라우터 경로에서 보여짐.
- `/src/app/globals.css` :
  - 앱 전체의 기본 css 역할

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  outline-style: none;
}
a {
  color: #000;
  text-decoration: none;
}
ul,
li {
  list-style: none;
}
html {
  font-size: 16px;
  overflow-x: hidden;
}
body {
  color: #000;
}
```

- `/src/app/layout.tsx` :
  - html 의 기본 구조용
  - 공통으로 적용될 내용을 작성하고, 공통으로 적용할 구조를 작성함
  - `글로벌레이아웃` 이라고 함.
  - 추후 별도로 각 페이지 마다 `layout.tsx` 를 추가할 수 있음.
- `/src/app/page.module.css` :
  - Next 는 기본적으로 module css 가 기본 형식
- `/next.config.ts` :
  - Next 앱의 설정을 관리함
  - 추후 이미지 등등의 외부 리소스를 실시간 활용시 보안인증 등 설정

```tsx
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: false,
};

export default nextConfig;
```

## App Router 버전의 라우터의 이해

### 1. [http://localhost:3000](http://localhost:3000/) : index

- /src/app/page.tsx

```tsx
// module.css 가 기본임
import styles from "./page.module.css";
function page() {
  return <div className={styles.page}>page</div>;
}

export default page;
```

### 2. http://localhost:3000/search

- `/src/app/search 폴더 생성`
- `/src/app/search/page.tsx` 파일 생성

```tsx
function page() {
  return <div>검색페이지</div>;
}

export default page;
```

### 3. http://localhost:3000/search?keyword=iu

- URI SearchParams 방식

```tsx
async function page({
  searchParams,
}: {
  searchParams: Promise<{ keyword: string }>;
}) {
  const { keyword } = await searchParams;

  return <div> {keyword} : 검색페이지</div>;
}

export default page;
```

### 4. http://localhost:3000/good/1

- URI Params 처리
- `/src/app/good 폴더` 생성
- `/src/app/good/page.tsx` 파일 생성
- `/src/app/good/[id] 폴더` 생성

```tsx
import React from "react";

async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <div>{id} 번 상품</div>;
}

export default page;
```

### 5. Not Found Page

- `/src/app/not-found.tsx`

```tsx
function Notfound() {
  return <div>not-found</div>;
}

export default Notfound;
```

## layout.tsx 의 이해

### 1. 글로벌 레이아웃

- `/src/app/layout.tsx`

### 2. 페이지별 레이아웃

- `/src/app/페이지/layout.tsx`
- `/src/app/search/layout.tsx` 파일 생성

```tsx
import React from "react";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div>여기는 검색 레이아웃입니다.</div>
      {children}
    </div>
  );
}
```

- `/src/app/good/layout.tsx` 파일 생성

```tsx
function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      제품소개
      {children}
    </div>
  );
}

export default Layout;
```

## 3. Layout Group : 레이아웃 그룹

- [http://localhost:3000](http://localhost:3000/) 에는 `검색창 출력`
- http://localhost:3000/search 에는 `검색창 출력`
- http://localhost:3000/good 에는 `검색창 없음`

### 3.1. Layout Group 을 이용한 `검색창 있는 layout 생성`

- `/src/app/(with-search) 폴더` 생성
- `/src/app/(with-search)/layout.tsx 파일` 생성

```tsx
interface LayoutProps {
  children: React.ReactNode;
}
function Layout({ children }: LayoutProps) {
  return (
    <div>
      <div>검색창</div>
      <div>{children}</div>
    </div>
  );
}

export default Layout;
```

### 3.2. Layout Grop 적용

- 적용하고 싶은 라우터 경로 폴더 및 page.tsx 를 이동해줌.
- search 폴더 이동함
- /app/page.tsx 이동함
- /app/page.module.css 이동함

## 4. React 19 - Server Component 의 이해

- 클라이언트 즉, 웹브라우저에서 JS 번들로 실행되는 컴포넌트를 Component 라고 한다.
- 서버 즉, PC 에서 미리 생성해 주는 컴포넌트를 Server Component 라고 한다.

### 4.1. 구분해 보자

- 기존의 React 는 html 을 미리 생성하지 않습니다. (웹브라우저가 HTML 생성함.)
- Next 는 Server 에서 미리 html 을 만든다. (만들어진 HTML 출력시킨 후 다시 JS 번들을 전달함 > 기능 작동함 (Hydration)
- Next 는 프리랜더링 단계로 HTML 즉, 내용을 미리 만들어서 보여주기 때문에 FCP 가 빠르다.

### 4.2. 컴포넌트 구별

- 서버에서 만들어지는 컴포넌트를 Server Component 라고 함.
- 클라이언트에서 만들어지는 컴포넌트를 Client Component 라고 함.

### 4.3. Server Component

- Next 에서 생성하는 모든 것은 Server Component
- 줄임말로 rsc 라고 칭함. (React Server Component)
- rsc 결과물을 rscpayload 로 생성됨. (문자열들의 모음)
- 서버에서 1번만 만들어지고 추후 새로 생성하지 않음.

### 4.4. Client Component

- 서버에서 1번 생성함.
- 클라이언트 즉, 웹브라우저에서도 또 1번 생성함.
- 실시간 html 을 생성하는 형태임.
- 컴포넌트의 상단에 `use client` 라는 글자를 적어주어야 작동함.

### 4.5. 컴포넌트를 생성하는 기준 (간략한 기준)

- Next 는 Server Component 가 기준이다.
- 만약, use 훅들을 사용해야 하는 경우는 `use client` 명시해야한다.
- 만약, `이벤트 핸들러` 들을 사용해야 하는 경우 `use client` 명시해야한다.
- 만약, 웹브라우저에서만 실행되는 라이브러리라면 `use client` 명시해야한다.
- 원칙은 Client Component 에 Server Component 를 import 하지 않도록 하자.
- Client Component 에 Server Component 를 import 하면 Client Component 가 됨.
- Server Component 를 import 하지 말고 children 으로 전달하는 형식 추천

### 4.6. 서버 컴포넌트 살펴보기

- [`http://localhost:3000/`](http://localhost:3000/) 라우터
- /src/app/(with-search)/page.tsx
  - 아래 코드는 use 훅을 사용하였으므로 Client Component 이다.
  ```tsx
  "use client";
  // module.css 가 기본임
  import { useEffect } from "react";
  import styles from "./page.module.css";
  function Page() {
    console.log("시작페이지");
    // 임시 비밀번호
    // 서버 컴포넌트라서 실제 build 시에는 외부 노출 안됨.
    // .env 에서 별도로 관리할 예정
    const supakey = "1234";
    console.log(supakey);
    useEffect(() => {
      console.log("컴포넌트가 웹 브라우저에 보이면 실행하라.");
    }, []);
    return <div className={styles.page}>page</div>;
  }

  export default Page;
  ```

### 4.7. 검색 컴포넌트 생성하기

- /src/app/component 폴더 생성 (X)
- /src/component 폴더 생성 (O)
- /src/component/SearchBar.tsx 파일 생성
