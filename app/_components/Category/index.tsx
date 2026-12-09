import styles from "./index.module.css";
// 同一ファイルでCategory関数を宣言しているので、importするのは型のCategoryだと区別するために type が必要
import type { Category } from "@/app/_libs/microcms";

type Props = {
  category: Category;
};

export default function Category({ category }: Props) {
  return <span className={styles.tag}>{category.name}</span>;
}
