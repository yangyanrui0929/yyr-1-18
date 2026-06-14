import type { StorytellerStyle, TitleLevel, CustomerType, StylePoints } from '@/types'

export const STYLE_TAGS: Record<StorytellerStyle, string[]> = {
  '侠义': ['武侠', '热血', '江湖', '义气', '冒险', '励志'],
  '缠绵': ['爱情', '才子佳人', '婉约', '诗词'],
  '奇诡': ['神怪', '灵异', '悬疑'],
  '讽世': ['讽刺', '官场', '世情'],
}

export const TITLE_LEVELS: TitleLevel[] = [
  {
    minPoints: 0,
    title: { '侠义': '无名说书人', '缠绵': '无名说书人', '奇诡': '无名说书人', '讽世': '无名说书人' },
  },
  {
    minPoints: 10,
    title: { '侠义': '仗义之徒', '缠绵': '多情之人', '奇诡': '志异学徒', '讽世': '讽谏小吏' },
  },
  {
    minPoints: 30,
    title: { '侠义': '行侠仗义', '缠绵': '情深似海', '奇诡': '搜神记事', '讽世': '冷眼观世' },
  },
  {
    minPoints: 60,
    title: { '侠义': '侠肝义胆', '缠绵': '柔情似水', '奇诡': '通灵妙手', '讽世': '嬉笑怒骂' },
  },
  {
    minPoints: 100,
    title: { '侠义': '侠之大者', '缠绵': '天下情圣', '奇诡': '幽冥判官', '讽世': '当世怪才' },
  },
  {
    minPoints: 160,
    title: { '侠义': '千古侠风', '缠绵': '万缕情丝', '奇诡': '阴阳造化', '讽世': '骂世奇儒' },
  },
]

export const STYLE_ATTRACT: Record<StorytellerStyle, CustomerType[]> = {
  '侠义': ['江湖人', '平民'],
  '缠绵': ['妇人', '书生'],
  '奇诡': ['平民', '书生'],
  '讽世': ['商贾', '官员'],
}

export const STYLE_FATIGUE: Record<StorytellerStyle, CustomerType[]> = {
  '侠义': ['妇人', '书生'],
  '缠绵': ['江湖人', '平民'],
  '奇诡': ['官员', '商贾'],
  '讽世': ['妇人', '江湖人'],
}

export const STYLE_EMOJI: Record<StorytellerStyle, string> = {
  '侠义': '⚔️',
  '缠绵': '💕',
  '奇诡': '👻',
  '讽世': '🎭',
}

export const STYLE_COLOR: Record<StorytellerStyle, string> = {
  '侠义': 'text-cinnabar',
  '缠绵': 'text-pink-500',
  '奇诡': 'text-purple-500',
  '讽世': 'text-amber-600',
}

export const STYLE_BG: Record<StorytellerStyle, string> = {
  '侠义': 'bg-cinnabar/10 border-cinnabar/30',
  '缠绵': 'bg-pink-50 border-pink-200',
  '奇诡': 'bg-purple-50 border-purple-200',
  '讽世': 'bg-amber-50 border-amber-200',
}

export function tagsToStyleDeltas(tags: string[], reason: string, basePoints: number = 3): { style: StorytellerStyle; delta: number; reason: string }[] {
  const deltas: Record<StorytellerStyle, number> = { '侠义': 0, '缠绵': 0, '奇诡': 0, '讽世': 0 }
  for (const tag of tags) {
    for (const [style, styleTags] of Object.entries(STYLE_TAGS)) {
      if (styleTags.includes(tag)) {
        deltas[style as StorytellerStyle] += basePoints
      }
    }
  }
  return (Object.entries(deltas) as [StorytellerStyle, number][])
    .filter(([, v]) => v > 0)
    .map(([style, delta]) => ({ style, delta, reason }))
}

export function getDominantStyle(points: StylePoints): StorytellerStyle | null {
  const entries = Object.entries(points) as [StorytellerStyle, number][]
  const max = Math.max(...entries.map(([, v]) => v))
  if (max === 0) return null
  const dominant = entries.find(([, v]) => v === max)
  return dominant ? dominant[0] : null
}

export function getTitleForStyle(style: StorytellerStyle, points: number): string {
  let title = TITLE_LEVELS[0].title[style]
  for (const level of TITLE_LEVELS) {
    if (points >= level.minPoints) {
      title = level.title[style]
    }
  }
  return title
}

export function getTitleLevelIndex(points: number): number {
  let idx = 0
  for (let i = 0; i < TITLE_LEVELS.length; i++) {
    if (points >= TITLE_LEVELS[i].minPoints) idx = i
  }
  return idx
}

export function getNextLevelPoints(points: number): number | null {
  for (const level of TITLE_LEVELS) {
    if (level.minPoints > points) return level.minPoints
  }
  return null
}

export function calcStyleCustomerWeights(points: StylePoints): Record<CustomerType, number> {
  const weights: Record<CustomerType, number> = {
    '书生': 1, '商贾': 1, '妇人': 1, '江湖人': 1, '官员': 1, '平民': 1,
  }

  const entries = Object.entries(points) as [StorytellerStyle, number][]
  for (const [style, pts] of entries) {
    const levelIdx = getTitleLevelIndex(pts)
    if (levelIdx === 0) continue

    const attractStrength = levelIdx * 0.4
    for (const ct of STYLE_ATTRACT[style]) {
      weights[ct] += attractStrength
    }

    const fatigueStrength = Math.max(0, (levelIdx - 1)) * 0.3
    for (const ct of STYLE_FATIGUE[style]) {
      weights[ct] = Math.max(0.2, weights[ct] - fatigueStrength)
    }
  }

  return weights
}
