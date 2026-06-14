import type { Customer, CustomerType, StylePoints, StorytellerStyle, StyleDelta } from '@/types'
import { CUSTOMER_TEMPLATES } from '@/data/customers'
import {
  calcStyleCustomerWeights,
  getTitleForStyle,
  getTitleLevelIndex,
  STYLE_ATTRACT,
  STYLE_FATIGUE,
  STYLE_EMOJI,
  STYLE_TAGS,
} from '@/data/titleData'

export function generateTitleAwareCustomers(count: number, stylePoints: StylePoints): Customer[] {
  const weights = calcStyleCustomerWeights(stylePoints)
  const types: CustomerType[] = ['书生', '商贾', '妇人', '江湖人', '官员', '平民']
  const totalWeight = types.reduce((s, t) => s + weights[t], 0)

  const result: Customer[] = []
  for (let i = 0; i < count; i++) {
    let roll = Math.random() * totalWeight
    let chosen: CustomerType = '平民'
    for (const t of types) {
      roll -= weights[t]
      if (roll <= 0) {
        chosen = t
        break
      }
    }

    const tpl = CUSTOMER_TEMPLATES.find((t) => t.type === chosen)!
    result.push({
      id: `c-${Date.now()}-${i}`,
      type: tpl.type,
      name: `${tpl.name}${['甲', '乙', '丙', '丁', '戊', '己'][i % 6]}`,
      preferenceTags: [...tpl.preferenceTags],
      generosity: tpl.generosity + Math.floor(Math.random() * 2) - 1,
      patience: tpl.patience + Math.floor(Math.random() * 2) - 1,
      wealth: tpl.baseWealth + Math.floor(Math.random() * tpl.baseWealth * 0.5),
      socialInfluence: tpl.socialInfluence,
      seatId: null,
      satisfaction: 50,
      emoji: tpl.emoji,
    })
  }
  return result
}

export function calcStyleBonus(
  customers: Customer[],
  stylePoints: StylePoints,
  branchTags: string[]
): { bonus: number; fatigue: number } {
  const audience = customers.filter((c) => c.seatId !== null)
  if (audience.length === 0) return { bonus: 0, fatigue: 0 }

  const branchStyles = new Set<StorytellerStyle>()
  for (const tag of branchTags) {
    for (const [style, tags] of Object.entries(STYLE_TAGS)) {
      if (tags.includes(tag)) branchStyles.add(style as StorytellerStyle)
    }
  }

  let bonus = 0
  let fatigue = 0

  for (const c of audience) {
    let attracted = false
    let fatigued = false

    for (const style of branchStyles) {
      const levelIdx = getTitleLevelIndex(stylePoints[style])
      if (levelIdx === 0) continue
      if (STYLE_ATTRACT[style].includes(c.type)) attracted = true
      if (STYLE_FATIGUE[style].includes(c.type)) fatigued = true
    }

    if (attracted) bonus += Math.round(c.wealth * 0.05)
    if (fatigued) fatigue += Math.round(c.wealth * 0.03)
  }

  return { bonus, fatigue }
}

export function getStyleSummaryText(deltas: StyleDelta[]): string {
  if (deltas.length === 0) return ''
  return deltas
    .map((d) => `${STYLE_EMOJI[d.style]}${d.style}+${d.delta}`)
    .join(' ')
}

export function getFullTitle(stylePoints: StylePoints): string {
  const entries = Object.entries(stylePoints) as [StorytellerStyle, number][]
  const sorted = entries.sort((a, b) => b[1] - a[1])
  const dominant = sorted[0]
  if (dominant[1] === 0) return '无名说书人'
  return getTitleForStyle(dominant[0], dominant[1])
}
