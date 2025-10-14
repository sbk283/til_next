import goods from "@/mock/good.json";
import styles from "@/app/(with-search)/page.module.css";
import GoodItem from "@/components/GoodItem";
import { GoodDataType } from "@/types/types";

// Data Fetching : 데이터를 불러오면 Next.js 서버가 데이터를 보관
// 기본값은 데이터를 불러들이면 Cache 해서 업데이트 자료를 다시 호출 하지 않음
// 백엔드 호출이 줄어드는 장점과 화면 출력이 빠름, HTML 미리 생성하므로 SEO에 좋음

async function AllGoods() {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?limit=10`
  );
  const allGoods: GoodDataType[] = await response.json();
  return (
    <div>
      {allGoods.map((item) => (
        <GoodItem key={item.id} {...item} />
      ))}
    </div>
  );
}

// 2. 추천 상품 목록
async function RecommendGoods() {
  // js 의 내장 fetch 가 아니고, Next.js 의 내장 fetch
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/products?limit=3`
  );
  const allGoods: GoodDataType[] = await response.json();
  return (
    <div>
      {allGoods.map((item) => (
        <GoodItem key={item.id} {...item} />
      ))}
    </div>
  );
}

function Home() {
  return (
    <div className={styles.container}>
      <section>
        <h3>지금 추천하는 상품</h3>
        <RecommendGoods />
      </section>
      <section>
        <h3>전체 상품</h3>
        <AllGoods />
      </section>
    </div>
  );
}

export default Home;
