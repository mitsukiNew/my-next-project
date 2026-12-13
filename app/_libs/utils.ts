import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

// UTCを扱うためのプラグインと、タイムゾーンを考慮するためのプラグインを適用
dayjs.extend(utc);
dayjs.extend(timezone);

export const formatDate = (date: string) => {
  // 受け取った日付を日本時間を考慮したタイムゾーンに変換し、日付表示をフォーマット
  return dayjs.utc(date).tz("Asia/Tokyo").format("YYYY/MM/DD");
};
