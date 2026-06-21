export interface ExtractRecord {
  id: string
  sourceUrl: string
  language: string
  platform: string
  text: string
  durationSeconds?: number
  sourceType: string
  createdAt: number
}

const HISTORY_KEY = 'WT_EXTRACT_HISTORY'
const CURRENT_KEY = 'WT_CURRENT_EXTRACT_RESULT'
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000

const CJK_MARKERS = [
  '不要再说',
  '从来不是',
  '从来不',
  '当对方',
  '当你',
  '当我们',
  '如果',
  '要是',
  '虽然',
  '既然',
  '于是',
  '但是',
  '不过',
  '其实',
  '只是',
  '而且',
  '然后',
  '另外',
  '所以',
  '因为',
  '同时',
  '别人再好',
  '你要说',
  '我选你'
]

const now = () => Date.now()

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const isRecent = (record: ExtractRecord) => {
  return now() - Number(record.createdAt || 0) <= SEVEN_DAYS_MS
}

const safeParse = <T>(value: string | null, fallback: T): T => {
  if (!value) return fallback

  try {
    if (typeof value === 'string') {
      return JSON.parse(value) as T
    }
    return value as T
  } catch {
    return fallback
  }
}

const readStorage = <T>(key: string, fallback: T): T => {
  return safeParse<T>(uni.getStorageSync(key), fallback)
}

const writeStorage = (key: string, value: unknown) => {
  uni.setStorageSync(key, JSON.stringify(value))
}

const isMostlyCjk = (text: string) => {
  const cjkCount = (text.match(/[\u3400-\u9fff]/g) || []).length
  return cjkCount >= Math.max(6, Math.floor(text.length * 0.3))
}

const punctuateCjkParagraph = (paragraph: string) => {
  let text = paragraph.trim()

  if (!text) return ''
  if (/[。！？；：，,.!?;:]/.test(text)) return text
  if (!isMostlyCjk(text)) return text

  for (const marker of CJK_MARKERS) {
    const pattern = new RegExp(`([^\\s，。！？；：])(${escapeRegExp(marker)})`, 'g')
    text = text.replace(pattern, '$1，$2')
  }

  text = text
    .replace(/([。！？；：])(?=[^\s，。！？；：])/g, '$1')
    .replace(/\s+/g, '')

  if (!/[。！？；：]$/.test(text)) {
    text += '。'
  }

  return text
}

export const formatExtractText = (text: string) => {
  const normalized = String(text || '')
    .replace(/\r/g, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  if (!normalized) return ''

  return normalized
    .split(/\n+/)
    .map((line) => punctuateCjkParagraph(line))
    .filter(Boolean)
    .join('\n')
}

const readHistory = (): ExtractRecord[] => {
  const records = readStorage<ExtractRecord[]>(HISTORY_KEY, [])
  return Array.isArray(records) ? records.filter(isRecent) : []
}

const writeHistory = (records: ExtractRecord[]) => {
  const recent = records.filter(isRecent).sort((left, right) => right.createdAt - left.createdAt)
  writeStorage(HISTORY_KEY, recent)
}

export const getRecentExtractRecords = (): ExtractRecord[] => {
  const records = readHistory()
  writeHistory(records)
  return records
}

export const saveExtractRecord = (record: ExtractRecord) => {
  const records = [record, ...readHistory().filter((item) => item.id !== record.id)]
  writeHistory(records)
}

export const getCurrentExtractRecord = (): ExtractRecord | null => {
  const record = readStorage<ExtractRecord | null>(CURRENT_KEY, null)
  return record && isRecent(record) ? record : null
}

export const setCurrentExtractRecord = (record: ExtractRecord) => {
  writeStorage(CURRENT_KEY, record)
}

export const copyTextToClipboard = (text: string) => {
  const value = String(text || '')

  return new Promise<void>((resolve, reject) => {
    if (!value.trim()) {
      reject(new Error('EMPTY'))
      return
    }

    uni.setClipboardData({
      data: value,
      success: () => resolve(),
      fail: () => {
        // #ifdef H5
        const clipboard = navigator?.clipboard
        if (clipboard?.writeText) {
          clipboard.writeText(value).then(resolve).catch(reject)
          return
        }
        // #endif
        reject(new Error('COPY_FAILED'))
      }
    })
  })
}
