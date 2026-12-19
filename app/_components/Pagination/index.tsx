import { NEWS_LIST_LIMIT } from "@/app/_constants";
import Link from "next/link";
import styles from "./index.module.css";

type Props = {
  totalCount: number;
  current?: number;
  basePath?: string;
};

export default function Pagination({
  totalCount,
  current = 1,
  basePath = "/news",
}: Props) {
  // Array.from() -> 第一引数に渡されたオブジェクトから新しい配列を作成する
  const pages = Array.from(
    {
      // Math.ceil() -> 与えられた数値を超える最小の整数を返す
      length: Math.ceil(totalCount / NEWS_LIST_LIMIT),
    },
    // 作成した配列からインデックスナンバーをプラス1するように指定
    (_, i) => i + 1,
  );
  return (
    <nav>
      <ul className={styles.container}>
        {pages.map((p) => (
          <li className={styles.list} key={p}>
            {/* 三項演算子 */}
            {current !== p ? (
              <Link href={`${basePath}/p/${p}`} className={styles.item}>
                {p}
              </Link>
            ) : (
              <span className={`${styles.item} ${styles.current}`}>{p}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
