import React from "react";

// 약속된 Next 함수임 (미리 페이지를 Static 페이지 이고, SSR 페이지이다.)
export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

function Page() {
  return <div>상품</div>;
}

export default Page;
