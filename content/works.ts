export type WorkStatus = "LIVE" | "EARLY" | "BUILDING";

export type Work = {
  id: string;
  name: string;
  summary: string;
  status: WorkStatus;
  tier: "featured" | "active";
  href: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export const works: Work[] = [
  {
    id: "paste-it",
    name: "Paste It!",
    summary: "本地优先的 macOS 剪贴板管理 — OCR · MCP · 隐私留在本机。",
    status: "LIVE",
    tier: "featured",
    href: "https://paste-it.app",
    secondaryHref: "https://github.com/yipeng-git/paste-it",
    secondaryLabel: "GitHub",
  },
  {
    id: "etf-observe",
    name: "宽基 ETF 观测",
    summary: "用宽基 ETF 日频份额，观察市场行为代理信号。",
    status: "LIVE",
    tier: "active",
    href: "https://yipeng-git.github.io/a-share-monitor/",
    secondaryHref: "https://github.com/yipeng-git/a-share-monitor",
    secondaryLabel: "GitHub",
  },
  {
    id: "video-recorder",
    name: "Video Recorder",
    summary: "macOS 录屏工具（原 CaptureBar），菜单栏启动，早期可用。",
    status: "EARLY",
    tier: "active",
    href: "https://github.com/yipeng-git",
  },
];

export const featuredWork = works.find((w) => w.tier === "featured")!;
export const activeWorks = works.filter((w) => w.tier === "active");
