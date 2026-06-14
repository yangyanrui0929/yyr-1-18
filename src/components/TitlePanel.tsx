import { Award } from 'lucide-react'
import { useGameStore } from '@/store/useGameStore'
import type { StorytellerStyle, StylePoints } from '@/types'
import {
  TITLE_LEVELS,
  STYLE_EMOJI,
  STYLE_COLOR,
  STYLE_BG,
  STYLE_ATTRACT,
  STYLE_FATIGUE,
  getTitleForStyle,
  getTitleLevelIndex,
  getNextLevelPoints,
  getDominantStyle,
} from '@/data/titleData'

const STYLES: StorytellerStyle[] = ['侠义', '缠绵', '奇诡', '讽世']

function StyleBar({ style, points }: { style: StorytellerStyle; points: number }) {
  const title = getTitleForStyle(style, points)
  const levelIdx = getTitleLevelIndex(points)
  const nextLevel = getNextLevelPoints(points)
  const maxForBar = nextLevel ?? (TITLE_LEVELS[TITLE_LEVELS.length - 1].minPoints + 50)
  const prevLevel = TITLE_LEVELS[levelIdx].minPoints
  const progress = nextLevel
    ? ((points - prevLevel) / (nextLevel - prevLevel)) * 100
    : 100

  const attract = STYLE_ATTRACT[style]
  const fatigue = STYLE_FATIGUE[style]

  return (
    <div className={`p-3 rounded-lg border ${STYLE_BG[style]}`}>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="text-xl">{STYLE_EMOJI[style]}</span>
          <span className={`font-brush text-lg ${STYLE_COLOR[style]}`}>{style}</span>
        </div>
        <div className="text-right">
          <div className={`font-brush text-sm ${STYLE_COLOR[style]}`}>{title}</div>
          <div className="text-xs text-ink-light">{points} 点</div>
        </div>
      </div>

      <div className="h-2 bg-paper-dark/60 rounded-full overflow-hidden mb-2">
        <div
          className="h-full transition-all duration-500 rounded-full"
          style={{
            width: `${Math.min(100, progress)}%`,
            backgroundColor:
              style === '侠义' ? '#A83232' :
              style === '缠绵' ? '#EC4899' :
              style === '奇诡' ? '#8B5CF6' : '#D97706',
          }}
        />
      </div>

      {levelIdx > 0 && (
        <div className="flex gap-3 text-[10px]">
          <div>
            <span className="text-ink-light">吸引：</span>
            <span className="font-medium">{attract.join('、')}</span>
          </div>
          {levelIdx > 1 && (
            <div>
              <span className="text-ink-light">疲劳：</span>
              <span className="font-medium text-cinnabar">{fatigue.join('、')}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function TitlePanel() {
  const { stylePoints } = useGameStore()
  const dominant = getDominantStyle(stylePoints)
  const dominantTitle = dominant ? getTitleForStyle(dominant, stylePoints[dominant]) : '无名说书人'

  const total = STYLES.reduce((s, st) => s + stylePoints[st], 0)

  return (
    <div className="scroll-panel">
      <h2 className="text-2xl font-brush text-sandal mb-4 flex items-center gap-2">
        <Award className="w-6 h-6" /> 评书名号
      </h2>

      <div className="flex items-center justify-between mb-4 p-3 bg-gold/10 border-2 border-gold/30 rounded-lg">
        <div>
          <div className="text-xs text-ink-light">当前称号</div>
          <div className="font-brush text-2xl text-gold">{dominantTitle}</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-ink-light">风格总修为</div>
          <div className="font-brush text-xl text-sandal">{total}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {STYLES.map((style) => (
          <StyleBar key={style} style={style} points={stylePoints[style]} />
        ))}
      </div>

      <div className="mt-4 text-xs text-ink-light font-song">
        💡 选择故事、改分支和应对插话都会推高某种风格；风格越高，对应客群越常光顾，但也会令其他客人审美疲劳。
      </div>
    </div>
  )
}
