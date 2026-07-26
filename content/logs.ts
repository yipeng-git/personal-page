export type LogItem = {
  date: string;
  title: string;
  summary: string;
  href: string;
};

/** MVP：外链到已有公开内容 / 产品站 / X */
export const logs: LogItem[] = [
  {
    date: "2026-07-23",
    title: "Vibe Coding 完了，网站怎么发给别人看？",
    summary: "GitHub Pages 手把手：从本机能看，到别人也能打开。",
    href: "https://www.xiaohongshu.com/user/profile/5fde450c0000000001006139",
  },
  {
    date: "2026-07-19",
    title: "宽基 ETF 观测上线",
    summary: "用日频份额盯市场行为代理 —— 看板已挂在 GitHub Pages。",
    href: "https://yipeng-git.github.io/a-share-monitor/",
  },
  {
    date: "2026-07-18",
    title: "Paste It 开源上线",
    summary: "第一个 vibe coding 开源工具：本地优先剪贴板。",
    href: "https://paste-it.app",
  },
  {
    date: "2026-07-17",
    title: "不要被最后一公里劝退",
    summary: "从本机 demo 到敢公开发布：立项、上架、宣发与成本。",
    href: "https://www.xiaohongshu.com/user/profile/5fde450c0000000001006139",
  },
];
