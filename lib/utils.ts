import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 天干
export const HEAVENLY_STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']

// 地支
export const EARTHLY_BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

// 五行
export const FIVE_ELEMENTS = ['金', '木', '水', '火', '土']

// 生肖
export const ZODIAC_ANIMALS = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪']

// 天干五行对应
export const STEM_ELEMENT: Record<string, string> = {
  '甲': '木', '乙': '木',
  '丙': '火', '丁': '火',
  '戊': '土', '己': '土',
  '庚': '金', '辛': '金',
  '壬': '水', '癸': '水'
}

// 地支五行对应
export const BRANCH_ELEMENT: Record<string, string> = {
  '子': '水', '丑': '土', '寅': '木', '卯': '木',
  '辰': '土', '巳': '火', '午': '火', '未': '土',
  '申': '金', '酉': '金', '戌': '土', '亥': '水'
}

// 计算天干
export function getHeavenlyStem(year: number): string {
  return HEAVENLY_STEMS[(year - 4) % 10]
}

// 计算地支
export function getEarthlyBranch(year: number): string {
  return EARTHLY_BRANCHES[(year - 4) % 12]
}

// 计算生肖
export function getZodiac(year: number): string {
  return ZODIAC_ANIMALS[(year - 4) % 12]
}

// 计算年柱
export function getYearPillar(year: number): string {
  return getHeavenlyStem(year) + getEarthlyBranch(year)
}

// 简化的月柱计算
export function getMonthPillar(year: number, month: number): string {
  const stemIndex = ((year - 4) % 5 * 2 + month - 1) % 10
  const branchIndex = (month + 1) % 12
  return HEAVENLY_STEMS[stemIndex] + EARTHLY_BRANCHES[branchIndex]
}

// 简化的日柱计算
export function getDayPillar(year: number, month: number, day: number): string {
  const baseDate = new Date(1900, 0, 31)
  const targetDate = new Date(year, month - 1, day)
  const diff = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24))
  const stemIndex = diff % 10
  const branchIndex = diff % 12
  return HEAVENLY_STEMS[(stemIndex + 10) % 10] + EARTHLY_BRANCHES[(branchIndex + 12) % 12]
}

// 简化的时柱计算
export function getHourPillar(dayStem: string, hour: number): string {
  const hourBranchIndex = Math.floor((hour + 1) / 2) % 12
  const dayStemIndex = HEAVENLY_STEMS.indexOf(dayStem)
  const hourStemIndex = (dayStemIndex % 5 * 2 + hourBranchIndex) % 10
  return HEAVENLY_STEMS[hourStemIndex] + EARTHLY_BRANCHES[hourBranchIndex]
}

// 计算五行统计
export function calculateElementStats(bazi: string[]): Record<string, number> {
  const stats: Record<string, number> = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 }
  
  bazi.forEach(pillar => {
    if (pillar.length >= 2) {
      const stem = pillar[0]
      const branch = pillar[1]
      if (STEM_ELEMENT[stem]) stats[STEM_ELEMENT[stem]]++
      if (BRANCH_ELEMENT[branch]) stats[BRANCH_ELEMENT[branch]]++
    }
  })
  
  return stats
}

// 五行颜色
export const ELEMENT_COLORS: Record<string, string> = {
  '金': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  '木': 'bg-green-100 text-green-800 border-green-300',
  '水': 'bg-blue-100 text-blue-800 border-blue-300',
  '火': 'bg-red-100 text-red-800 border-red-300',
  '土': 'bg-amber-100 text-amber-800 border-amber-300'
}

// 获取完整八字
export function getBazi(year: number, month: number, day: number, hour: number): {
  yearPillar: string
  monthPillar: string
  dayPillar: string
  hourPillar: string
  zodiac: string
  elements: Record<string, number>
} {
  const yearPillar = getYearPillar(year)
  const monthPillar = getMonthPillar(year, month)
  const dayPillar = getDayPillar(year, month, day)
  const hourPillar = getHourPillar(dayPillar[0], hour)
  const zodiac = getZodiac(year)
  const elements = calculateElementStats([yearPillar, monthPillar, dayPillar, hourPillar])
  
  return {
    yearPillar,
    monthPillar,
    dayPillar,
    hourPillar,
    zodiac,
    elements
  }
}

// 姓名笔画计算（简化版）
export function calculateNameStrokes(name: string): number {
  let total = 0
  for (let i = 0; i < name.length; i++) {
    const code = name.charCodeAt(i)
    if (code >= 0x4e00 && code <= 0x9fff) {
      total += Math.floor(Math.random() * 15) + 5
    } else {
      total += 1
    }
  }
  return total
}

// 五格计算
export function calculateWuge(surname: string, givenName: string): {
  tianGe: number
  renGe: number
  diGe: number
  waiGe: number
  zongGe: number
} {
  const surnameStrokes = calculateNameStrokes(surname)
  const givenNameStrokes = calculateNameStrokes(givenName)
  
  return {
    tianGe: surnameStrokes + 1,
    renGe: surnameStrokes + (givenName.length > 0 ? calculateNameStrokes(givenName[0]) : 0),
    diGe: givenNameStrokes + 1,
    waiGe: (givenName.length > 1 ? calculateNameStrokes(givenName.slice(1)) : 1) + 1,
    zongGe: surnameStrokes + givenNameStrokes
  }
}

// 农历月份名称
const LUNAR_MONTHS = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']

// 农历日期名称
const LUNAR_DAYS = [
  '初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十',
  '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十',
  '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'
]

// 宜事项
const GOOD_THINGS = [
  '祭祀', '祈福', '求嗣', '开光', '出行', '解除', '纳采', '冠笄', '嫁娶', '纳婿',
  '安床', '移徙', '入宅', '安香', '开市', '立券', '挂匾', '开仓', '出货财', '入殓',
  '破土', '安葬', '启攒', '建造', '修造', '动土', '拆卸', '开渠', '掘井', '栽种',
  '纳畜', '牧养', '经络', '织布', '设醮', '裁衣', '竖柱', '上梁', '盖屋', '纳财'
]

// 忌事项
const BAD_THINGS = [
  '诸事不宜', '开市', '嫁娶', '安葬', '破土', '动土', '造庙', '造船', '入宅', '安门',
  '掘井', '作灶', '栽种', '行丧', '安床', '移徙', '出行', '纳采', '会亲友', '入殓',
  '移柩', '置产', '安碓', '补垣', '修造', '开渠', '开仓', '出货财', '筑堤', '扫舍'
]

// 吉神
const LUCKY_GODS = [
  '天德', '月德', '天恩', '母仓', '四相', '时德', '民日', '三合', '临日', '天马',
  '天喜', '天医', '天官', '天赦', '月恩', '天德合', '月德合', '天愿', '六合', '五合',
  '普护', '福生', '青龙', '明堂', '金匮', '天巫', '圣心', '除神', '要安'
]

// 凶煞
const EVIL_SPIRITS = [
  '河魁', '死神', '游祸', '五虚', '五离', '天吏', '白虎', '玄武', '勾陈', '朱雀',
  '天刑', '天牢', '天火', '月厌', '地火', '土符', '天狗', '大时', '大败', '咸池',
  '血支', '天贼', '月害', '归忌', '死气', '小耗', '月虚', '月杀', '四穷', '土府'
]

// 简化的农历计算（基于日期seed生成稳定的模拟数据）
export function getLunarDate(year: number, month: number, day: number): {
  lunarMonth: string
  lunarDay: string
  ganZhi: string
} {
  const seed = year * 10000 + month * 100 + day
  const lunarMonthIndex = (seed + month) % 12
  const lunarDayIndex = (seed + day - 1) % 30
  
  return {
    lunarMonth: LUNAR_MONTHS[lunarMonthIndex] + '月',
    lunarDay: LUNAR_DAYS[lunarDayIndex],
    ganZhi: getDayPillar(year, month, day)
  }
}

// 生成黄历信息
export function generateAlmanac(year: number, month: number, day: number): {
  date: string
  lunarDate: string
  ganZhi: string
  zodiac: string
  weekday: string
  goodThings: string[]
  badThings: string[]
  luckyGods: string[]
  evilSpirits: string[]
  chongSha: string
  wuxing: string
  pengZu: string
  tapiShen: string
  jiShen: string
} {
  const date = new Date(year, month - 1, day)
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const seed = year * 10000 + month * 100 + day
  
  // 稳定的随机函数
  const seededRandom = (s: number, min: number, max: number) => {
    const x = Math.sin(s) * 10000
    return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min
  }
  
  // 选择随机元素
  const pickRandom = (arr: string[], count: number, s: number) => {
    const result: string[] = []
    const shuffled = [...arr].sort((a, b) => Math.sin(s + arr.indexOf(a)) - Math.sin(s + arr.indexOf(b)))
    for (let i = 0; i < count && i < shuffled.length; i++) {
      result.push(shuffled[i])
    }
    return result
  }
  
  const lunar = getLunarDate(year, month, day)
  const dayPillar = getDayPillar(year, month, day)
  const dayBranch = dayPillar[1]
  
  // 冲煞计算
  const chongIndex = (EARTHLY_BRANCHES.indexOf(dayBranch) + 6) % 12
  const shaDirections = ['东', '南', '西', '北']
  const chongSha = `冲${ZODIAC_ANIMALS[chongIndex]}煞${shaDirections[chongIndex % 4]}`
  
  // 五行纳音
  const wuxingNayin = ['海中金', '炉中火', '大林木', '路旁土', '剑锋金', '山头火', 
                       '涧下水', '城头土', '白蜡金', '杨柳木', '泉中水', '屋上土',
                       '霹雳火', '松柏木', '长流水', '沙中金', '山下火', '平地木']
  const wuxing = wuxingNayin[seededRandom(seed, 0, wuxingNayin.length - 1)]
  
  // 彭祖百忌
  const pengZuTianGan = [
    '甲不开仓财物耗散', '乙不栽植千株不长', '丙不修灶必见灾殃', '丁不剃头头必生疮',
    '戊不受田田主不祥', '己不破券二比并亡', '庚不经络织机虚张', '辛不合酱主人不尝',
    '壬不汲水更难提防', '癸不词讼理弱敌强'
  ]
  const pengZuDiZhi = [
    '子不问卜自惹祸殃', '丑不冠带主不还乡', '寅不祭祀神鬼不尝', '卯不穿井水泉不香',
    '辰不哭泣必主重丧', '巳不远行财物伏藏', '午不苫盖屋主更张', '未不服药毒气入肠',
    '申不安床鬼祟入房', '酉不宴客醉坐颠狂', '戌不吃犬作怪上床', '亥不嫁娶不利新郎'
  ]
  const stemIndex = HEAVENLY_STEMS.indexOf(dayPillar[0])
  const branchIndex = EARTHLY_BRANCHES.indexOf(dayPillar[1])
  const pengZu = `${pengZuTianGan[stemIndex]} ${pengZuDiZhi[branchIndex]}`
  
  // 胎神占方
  const taiShenPositions = [
    '占门碓外东南', '碓磨厕外东南', '厨灶炉外正南', '仓库门外正南', '房床栖外正南',
    '占门床外正南', '占碓磨外正南', '厨灶厕外西南', '仓库炉外西南', '房床门外西南',
    '门鸡栖外西南', '碓磨床外西南', '厨灶碓外西南', '仓库厕外西南', '房床厨外西南'
  ]
  const tapiShen = taiShenPositions[seededRandom(seed + 1, 0, taiShenPositions.length - 1)]
  
  // 吉神宜趋
  const jiShenList = ['天德', '月德', '天恩', '四相', '民日', '天马', '福德', '天喜']
  const jiShen = pickRandom(jiShenList, seededRandom(seed + 2, 2, 4), seed + 3).join(' ')
  
  return {
    date: `${year}年${month}月${day}日`,
    lunarDate: `农历${lunar.lunarMonth}${lunar.lunarDay}`,
    ganZhi: dayPillar,
    zodiac: getZodiac(year),
    weekday: weekdays[date.getDay()],
    goodThings: pickRandom(GOOD_THINGS, seededRandom(seed + 4, 4, 8), seed + 5),
    badThings: pickRandom(BAD_THINGS, seededRandom(seed + 6, 3, 6), seed + 7),
    luckyGods: pickRandom(LUCKY_GODS, seededRandom(seed + 8, 3, 5), seed + 9),
    evilSpirits: pickRandom(EVIL_SPIRITS, seededRandom(seed + 10, 2, 4), seed + 11),
    chongSha,
    wuxing,
    pengZu,
    tapiShen,
    jiShen
  }
}

// 今日运势生成
export function generateDailyFortune(zodiac: string): {
  overall: number
  love: number
  career: number
  wealth: number
  health: number
  luckyColor: string
  luckyNumber: number
  advice: string
} {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate() + zodiac.charCodeAt(0)
  
  const random = (min: number, max: number) => {
    const x = Math.sin(seed) * 10000
    return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min
  }
  
  const colors = ['红色', '金色', '紫色', '蓝色', '绿色', '黄色', '橙色', '粉色']
  const advices = [
    '今日宜静心养神，不宜冲动行事。',
    '贵人运旺，适合拓展人脉关系。',
    '财运亨通，可适当进行投资理财。',
    '感情运势上升，单身者有望遇到心仪对象。',
    '工作上需要更多耐心，循序渐进方能成功。',
    '今日适合学习新技能，提升自我。',
    '健康方面需要注意休息，不要过度劳累。',
    '今日适合出行，可能有意外收获。'
  ]
  
  return {
    overall: random(60, 100),
    love: random(50, 100),
    career: random(55, 100),
    wealth: random(50, 100),
    health: random(60, 100),
    luckyColor: colors[random(0, colors.length - 1)],
    luckyNumber: random(1, 9),
    advice: advices[random(0, advices.length - 1)]
  }
}
