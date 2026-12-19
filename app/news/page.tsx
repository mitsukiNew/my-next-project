import { getNewsList } from "../_libs/microcms";
import NewsList from "../_components/NewsList";
import { NEWS_LIST_LIMIT } from "../_constants";
import Pagination from "../_components/Pagination";
import SearchField from "../_components/SearchField";

// キャッシュの保持期間を0に
export const revalidate = 0;

export default async function Page() {
  // { contents: news } -> 分割代入でプロパティ名と別の名前の変数を使う場合 -> contentsをnewsとして分割代入している
  // totalCount -> getNewsList関数の戻り値の型 MicroCMSListResponse<T> で定義されている
  const { contents: news, totalCount } = await getNewsList({
    limit: NEWS_LIST_LIMIT,
  });

  return (
    <>
      <SearchField />
      <NewsList news={news} />
      <Pagination totalCount={totalCount} />
    </>
  );
}
