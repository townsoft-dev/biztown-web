import type { StoreBadge } from "./nhalo-types";

/** Một bản phát hành NhàLo trên trang /nhalo/cap-nhat/. */
export type NhaloRelease = {
  /** Số phiên bản, vd. "0.1.2". */
  version: string;
  /** Ngày phát hành dạng YYYY-MM-DD; null khi bản chưa phát hành (hiện nhãn "Sắp ra mắt"). */
  date: string | null;
  /** Câu tóm tắt điều chủ nhà được lợi nhất ở bản này. */
  title: string;
  /** Các thay đổi chủ nhà nhìn thấy được, viết bằng lời của chủ nhà. */
  points: string[];
};

/** Nội dung trang "Có gì mới" theo ngôn ngữ (src/content/<locale>/nhalo-releases.ts). */
export type NhaloReleasesContent = {
  tag: string;
  title: { lead: string; mark: string };
  lead: string;
  store: StoreBadge;
  /** Nhãn trước số phiên bản, vd. "Bản". */
  versionLabel: string;
  /** Nhãn gắn cho bản mới nhất đã phát hành. */
  latest: string;
  /** Chữ thay cho ngày của bản chưa phát hành. */
  upcoming: string;
  /** Mới nhất ở đầu danh sách. */
  releases: NhaloRelease[];
};
