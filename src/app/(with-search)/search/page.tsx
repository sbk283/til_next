import styles from "@/app/(with-search)/search/page.module.css";
import good from "@/mock/good.json";

interface PageProps {
  searchParams: Promise<{ keyword: string }>;
}

async function Page({ searchParams }: PageProps) {
  const { keyword } = await searchParams;
  return (
    <div className={styles.container}>
      <h4>
        <strong>{keyword}</strong> : 검색페이지
      </h4>
      <div>
        {good
          .filter((item) =>
            item.title.toLowerCase().includes(keyword.toLowerCase())
          )
          .map((item) => (
            <div key={item.id}>
              {item.id} : {item.title}
            </div>
          ))}
      </div>
    </div>
  );
}

export default Page;
