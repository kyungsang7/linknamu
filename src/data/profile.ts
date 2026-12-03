export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로. 예: "/profile.jpg". 없으면 이름 첫 글자를 표시 */
  avatar: string | null;
};

export type LinkItem = {
  /** 클릭 수 집계 키. 한 번 정하면 바꾸지 마세요. */
  id: string;
  label: string;
  href: string;
};

export const profile: Profile = {
  name: "김경상",
  bio: "바이브코더",
  avatar: null,
};

// TODO: 실제 링크 주소로 바꿔주세요.
export const links: LinkItem[] = [
  { id: "github", label: "GitHub", href: "#" },
  { id: "blog", label: "블로그", href: "#" },
  { id: "instagram", label: "Instagram", href: "#" },
];

export function findLink(id: string) {
  return links.find((link) => link.id === id);
}
