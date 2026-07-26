export const site = {
  brandZh: "一磅AI",
  brandEn: "1Pound AI",
  headline: "Building in public",
  supporting: "从 0 到 1 一直在路上",
  description:
    "一磅AI / 1Pound AI — Build in public. 独立开发，公开造东西的过程。",
  url: "https://yipeng-git.github.io/personal-page",
  nav: [
    { label: "作品", href: "/works/", en: "Works" },
    { label: "过程", href: "/process/", en: "Process" },
    { label: "实验", href: "/lab/", en: "Lab" },
    { label: "关于", href: "/about/", en: "About" },
  ],
  socials: {
    x: "https://x.com/1pound_ai",
    xHandle: "@1pound_ai",
    xhs: "https://www.xiaohongshu.com/user/profile/5fde450c0000000001006139",
    xhsLabel: "小红书",
    pasteIt: "https://paste-it.app",
  },
  cta: {
    primary: { label: "看作品", href: "/works/" },
    secondary: { label: "关注过程", href: "/process/" },
    text: { label: "Paste It!", href: "https://paste-it.app" },
  },
} as const;
