import { getNewsList } from "../_libs/microcms";
import NewsList from "../_components/NewsList";

export default async function Page() {
  // { contents: news } -> 分割代入でプロパティ名と別の名前の変数を使う場合 -> contentsをnewsとして分割代入している
  const { contents: news } = await getNewsList();

  return <NewsList news={news} />;
}
