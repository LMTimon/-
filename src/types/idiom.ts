export type DynastyId = 'all' | 'pre-qin' | 'qin-han' | 'three-kingdoms' | 'tang' | 'song' | 'ming-qing'

export interface Dynasty {
  id: DynastyId
  name: string
  years: string
}

export type IdiomDynasty = Exclude<DynastyId, 'all'> | 'unknown'

export interface Idiom {
  id: string
  name: string
  pinyin: string
  dynasty: IdiomDynasty
  period: string
  source: string
  place: string
  modernPlace: string
  coordinates: { x: number; y: number }
  geo?: { lat: number; lng: number }
  people: string[]
  story: string
  meaning: string
  quote: string
  tags: string[]
  sceneIndex?: number
}
