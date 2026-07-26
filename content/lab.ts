export type LabItem = {
  id: string;
  name: string;
  summary: string;
  href?: string;
};

export const labItems: LabItem[] = [
  {
    id: "cube",
    name: "Cube Trainer",
    summary: "魔方 F2L / OLL / PLL 训练器。",
  },
  {
    id: "street-food",
    name: "Street Food Empire",
    summary: "街头摊位 idle 游戏（Flutter）。",
  },
  {
    id: "ai-photo",
    name: "AI Photo",
    summary: "本地 AI 时尚摄影方案（ComfyUI）。",
  },
  {
    id: "typeharder",
    name: "TypeHarder",
    summary: "本地 Whisper 语音输入原型。",
  },
  {
    id: "split-view",
    name: "Browser Split View",
    summary: "macOS 分屏菜单栏工具。",
  },
  {
    id: "content-collector",
    name: "Content Collector",
    summary: "播客采集 + ASR + 大纲。",
  },
  {
    id: "agent-img",
    name: "Agent 图文引擎",
    summary: "语义 → 场景图 → 海报 / 长文导出。",
  },
  {
    id: "games",
    name: "Games",
    summary: "小游戏实验集合。",
  },
];
