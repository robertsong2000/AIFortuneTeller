'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, TraditionalCard } from '@/components/ui/card'
import { Input, Select } from '@/components/ui/input'
import { 
  getBazi, 
  ZODIAC_ANIMALS, 
  ELEMENT_COLORS, 
  generateDailyFortune,
  calculateWuge,
  generateAlmanac
} from '@/lib/utils'
import { 
  Sun, 
  Moon, 
  Star, 
  Calendar,
  User,
  Hand,
  Eye,
  BookOpen,
  Sparkles,
  ChevronRight,
  Heart,
  Briefcase,
  Coins,
  Activity
} from 'lucide-react'

// 八卦SVG组件
const BaguaIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
    <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2"/>
    {/* 阴阳鱼 */}
    <path d="M50 15 A35 35 0 0 1 50 85 A17.5 17.5 0 0 1 50 50 A17.5 17.5 0 0 0 50 15" fill="currentColor" opacity="0.8"/>
    <circle cx="50" cy="32.5" r="5" fill="currentColor" opacity="0.2"/>
    <circle cx="50" cy="67.5" r="5" fill="currentColor" opacity="0.8"/>
    {/* 八卦符号 */}
    <g transform="translate(50,50)" opacity="0.6">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <g key={i} transform={`rotate(${angle})`}>
          <line x1="0" y1="-42" x2="0" y2="-38" stroke="currentColor" strokeWidth="6"/>
        </g>
      ))}
    </g>
  </svg>
)

// 祥云装饰组件
const CloudDecoration = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 200 60" className={className} preserveAspectRatio="none">
    <path 
      d="M0 60 Q20 40 40 50 Q60 30 80 45 Q100 20 120 40 Q140 25 160 35 Q180 20 200 30 L200 60 Z" 
      fill="currentColor" 
      opacity="0.1"
    />
  </svg>
)

// 功能卡片数据
const features = [
  {
    icon: Calendar,
    title: '生辰八字',
    description: '通过出生年月日时，推算您的命理五行',
    color: 'text-primary',
    id: 'bazi'
  },
  {
    icon: Eye,
    title: '面相分析',
    description: '解读面部特征，洞察性格与命运',
    color: 'text-amber-600',
    id: 'face'
  },
  {
    icon: Hand,
    title: '手相解读',
    description: '掌纹蕴含人生密码，一手掌握命运',
    color: 'text-emerald-600',
    id: 'palm'
  },
  {
    icon: User,
    title: '姓名测试',
    description: '姓名数理分析，解读名字中的吉凶',
    color: 'text-purple-600',
    id: 'name'
  },
  {
    icon: Star,
    title: '每日运势',
    description: '查看今日运势，把握每一天的机遇',
    color: 'text-rose-600',
    id: 'daily'
  },
  {
    icon: BookOpen,
    title: '黄历查询',
    description: '传统黄历，宜忌事项一目了然',
    color: 'text-cyan-600',
    id: 'almanac'
  }
]

// 时辰选项
const hourOptions = [
  { value: 23, label: '子时 (23:00-01:00)' },
  { value: 1, label: '丑时 (01:00-03:00)' },
  { value: 3, label: '寅时 (03:00-05:00)' },
  { value: 5, label: '卯时 (05:00-07:00)' },
  { value: 7, label: '辰时 (07:00-09:00)' },
  { value: 9, label: '巳时 (09:00-11:00)' },
  { value: 11, label: '午时 (11:00-13:00)' },
  { value: 13, label: '未时 (13:00-15:00)' },
  { value: 15, label: '申时 (15:00-17:00)' },
  { value: 17, label: '酉时 (17:00-19:00)' },
  { value: 19, label: '戌时 (19:00-21:00)' },
  { value: 21, label: '亥时 (21:00-23:00)' }
]

export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null)
  
  // 八字分析状态
  const [baziForm, setBaziForm] = useState({
    year: new Date().getFullYear() - 30,
    month: 1,
    day: 1,
    hour: 11
  })
  const [baziResult, setBaziResult] = useState<ReturnType<typeof getBazi> | null>(null)
  
  // 姓名测试状态
  const [nameForm, setNameForm] = useState({ surname: '', givenName: '' })
  const [nameResult, setNameResult] = useState<ReturnType<typeof calculateWuge> | null>(null)
  
  // 每日运势状态
  const [selectedZodiac, setSelectedZodiac] = useState('')
  const [fortuneResult, setFortuneResult] = useState<ReturnType<typeof generateDailyFortune> | null>(null)

  // 黄历查询状态
  const [almanacDate, setAlmanacDate] = useState({
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1,
    day: new Date().getDate()
  })
  const [almanacResult, setAlmanacResult] = useState<ReturnType<typeof generateAlmanac> | null>(null)

  // 处理八字计算
  const handleBaziCalculate = () => {
    const result = getBazi(baziForm.year, baziForm.month, baziForm.day, baziForm.hour)
    setBaziResult(result)
  }

  // 处理姓名测试
  const handleNameCalculate = () => {
    if (nameForm.surname && nameForm.givenName) {
      const result = calculateWuge(nameForm.surname, nameForm.givenName)
      setNameResult(result)
    }
  }

  // 处理运势查询
  const handleFortuneQuery = () => {
    if (selectedZodiac) {
      const result = generateDailyFortune(selectedZodiac)
      setFortuneResult(result)
    }
  }

  // 处理黄历查询
  const handleAlmanacQuery = () => {
    const result = generateAlmanac(almanacDate.year, almanacDate.month, almanacDate.day)
    setAlmanacResult(result)
  }

  // 进度条组件
  const ProgressBar = ({ value, label, color }: { value: number; label: string; color: string }) => (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-hero hero-pattern">
        {/* 装饰性八卦图 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
          <BaguaIcon className="w-[600px] h-[600px] text-secondary bagua-spin" />
        </div>
        
        {/* 祥云装饰 */}
        <div className="absolute bottom-0 left-0 right-0">
          <CloudDecoration className="w-full h-20 text-background" />
        </div>
        
        <div className="container relative z-10 text-center px-4 py-20">
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary mb-8">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">传承千年智慧</span>
            </div>
            
            <h1 className="fortune-title text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-6">
              天机阁
            </h1>
            
            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-4 max-w-2xl mx-auto">
              中国传统命理文化
            </p>
            
            <p className="text-base md:text-lg text-primary-foreground/60 mb-12 max-w-xl mx-auto">
              八字命理 · 面相手相 · 姓名学 · 周易占卜 · 紫微斗数
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="gold" 
                size="xl"
                onClick={() => {
                  setActiveSection('bazi')
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                开始算命
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                了解更多
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 功能介绍 Section */}
      <section id="about" className="py-20 bg-muted/30 cloud-pattern">
        <div className="container px-4">
          <div className="text-center mb-16">
            <h2 className="fortune-title text-3xl md:text-4xl text-foreground mb-4">
              传统算命之道
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              中国传统命理学融合了阴阳五行、天干地支等哲学思想，历经数千年发展，形成了独特的预测体系
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <TraditionalCard 
                key={feature.id}
                className="cursor-pointer group"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => {
                  setActiveSection(feature.id)
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-muted ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </TraditionalCard>
            ))}
          </div>
        </div>
      </section>

      {/* 主要功能区域 */}
      <section id="features" className="py-20 paper-texture">
        <div className="container px-4">
          {/* 功能选择器 */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {features.map((feature) => (
              <Button
                key={feature.id}
                variant={activeSection === feature.id ? 'traditional' : 'outline'}
                onClick={() => setActiveSection(feature.id)}
                className="gap-2"
              >
                <feature.icon className="w-4 h-4" />
                {feature.title}
              </Button>
            ))}
          </div>

          {/* 八字分析 */}
          {activeSection === 'bazi' && (
            <div className="max-w-4xl mx-auto animate-fade-in">
              <Card className="overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-primary via-secondary to-primary" />
                <CardHeader className="text-center">
                  <CardTitle className="fortune-title text-2xl md:text-3xl flex items-center justify-center gap-3">
                    <Calendar className="w-8 h-8 text-primary" />
                    生辰八字分析
                  </CardTitle>
                  <p className="text-muted-foreground">请输入您的出生年月日时</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">出生年份</label>
                      <Select 
                        value={baziForm.year}
                        onChange={(e) => setBaziForm({...baziForm, year: parseInt(e.target.value)})}
                      >
                        {Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i).map(year => (
                          <option key={year} value={year}>{year}年</option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">出生月份</label>
                      <Select 
                        value={baziForm.month}
                        onChange={(e) => setBaziForm({...baziForm, month: parseInt(e.target.value)})}
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                          <option key={month} value={month}>{month}月</option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">出生日期</label>
                      <Select 
                        value={baziForm.day}
                        onChange={(e) => setBaziForm({...baziForm, day: parseInt(e.target.value)})}
                      >
                        {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                          <option key={day} value={day}>{day}日</option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">出生时辰</label>
                      <Select 
                        value={baziForm.hour}
                        onChange={(e) => setBaziForm({...baziForm, hour: parseInt(e.target.value)})}
                      >
                        {hourOptions.map(option => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </Select>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <Button variant="traditional" size="lg" onClick={handleBaziCalculate}>
                      <Sparkles className="w-5 h-5 mr-2" />
                      开始推算
                    </Button>
                  </div>

                  {baziResult && (
                    <div className="mt-8 space-y-6 animate-scale-in">
                      {/* 八字结果 */}
                      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6">
                        <h4 className="font-display text-lg font-semibold text-center mb-4">您的八字</h4>
                        <div className="grid grid-cols-4 gap-4 text-center">
                          {[
                            { label: '年柱', value: baziResult.yearPillar },
                            { label: '月柱', value: baziResult.monthPillar },
                            { label: '日柱', value: baziResult.dayPillar },
                            { label: '时柱', value: baziResult.hourPillar }
                          ].map((pillar, index) => (
                            <div key={index} className="space-y-2">
                              <div className="text-sm text-muted-foreground">{pillar.label}</div>
                              <div className="text-2xl font-display font-bold text-primary">
                                {pillar.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 生肖 */}
                      <div className="text-center p-4 bg-secondary/10 rounded-lg">
                        <span className="text-muted-foreground">生肖：</span>
                        <span className="text-xl font-display font-bold text-secondary ml-2">
                          {baziResult.zodiac}
                        </span>
                      </div>

                      {/* 五行分析 */}
                      <div className="space-y-4">
                        <h4 className="font-display text-lg font-semibold text-center">五行分析</h4>
                        <div className="flex flex-wrap justify-center gap-3">
                          {Object.entries(baziResult.elements).map(([element, count]) => (
                            <div 
                              key={element}
                              className={`px-4 py-2 rounded-lg border ${ELEMENT_COLORS[element]}`}
                            >
                              <span className="font-semibold">{element}</span>
                              <span className="ml-2">{count}个</span>
                            </div>
                          ))}
                        </div>
                        <div className="text-center text-sm text-muted-foreground mt-4">
                          {Object.entries(baziResult.elements).every(([_, count]) => count > 0) 
                            ? '您的五行较为平衡，运势稳健'
                            : `您的八字中${Object.entries(baziResult.elements).filter(([_, count]) => count === 0).map(([e]) => e).join('、')}偏弱，可通过调节增强`
                          }
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* 姓名测试 */}
          {activeSection === 'name' && (
            <div className="max-w-2xl mx-auto animate-fade-in">
              <Card className="overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500" />
                <CardHeader className="text-center">
                  <CardTitle className="fortune-title text-2xl md:text-3xl flex items-center justify-center gap-3">
                    <User className="w-8 h-8 text-purple-600" />
                    姓名测试
                  </CardTitle>
                  <p className="text-muted-foreground">解读姓名中的数理奥秘</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">姓氏</label>
                      <Input 
                        placeholder="请输入姓氏"
                        value={nameForm.surname}
                        onChange={(e) => setNameForm({...nameForm, surname: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">名字</label>
                      <Input 
                        placeholder="请输入名字"
                        value={nameForm.givenName}
                        onChange={(e) => setNameForm({...nameForm, givenName: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <Button 
                      variant="traditional" 
                      size="lg" 
                      onClick={handleNameCalculate}
                      disabled={!nameForm.surname || !nameForm.givenName}
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      开始测试
                    </Button>
                  </div>

                  {nameResult && (
                    <div className="mt-8 space-y-6 animate-scale-in">
                      <div className="text-center mb-6">
                        <span className="text-3xl font-display font-bold text-primary">
                          {nameForm.surname}{nameForm.givenName}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-5 gap-2 text-center">
                        {[
                          { label: '天格', value: nameResult.tianGe, desc: '先天运势' },
                          { label: '人格', value: nameResult.renGe, desc: '主运' },
                          { label: '地格', value: nameResult.diGe, desc: '前运' },
                          { label: '外格', value: nameResult.waiGe, desc: '副运' },
                          { label: '总格', value: nameResult.zongGe, desc: '后运' }
                        ].map((item, index) => (
                          <div key={index} className="p-3 bg-muted/50 rounded-lg">
                            <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
                            <div className="text-2xl font-bold text-primary">{item.value}</div>
                            <div className="text-xs text-muted-foreground mt-1">{item.desc}</div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                        <h4 className="font-semibold mb-2">姓名寓意</h4>
                        <p className="text-sm text-muted-foreground">
                          「{nameForm.surname}{nameForm.givenName}」五格数理显示，此名承载着美好的寓意。
                          人格{nameResult.renGe}数为主运，代表着{nameResult.renGe % 2 === 0 ? '稳重踏实' : '积极进取'}的人生态度。
                          总格{nameResult.zongGe}数暗示着{nameResult.zongGe > 30 ? '宏大' : '精致'}的人生格局。
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* 每日运势 */}
          {activeSection === 'daily' && (
            <div className="max-w-2xl mx-auto animate-fade-in">
              <Card className="overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-rose-500 via-orange-500 to-rose-500" />
                <CardHeader className="text-center">
                  <CardTitle className="fortune-title text-2xl md:text-3xl flex items-center justify-center gap-3">
                    <Star className="w-8 h-8 text-rose-600" />
                    每日运势
                  </CardTitle>
                  <p className="text-muted-foreground">选择您的生肖查看今日运势</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                    {ZODIAC_ANIMALS.map((zodiac) => (
                      <button
                        key={zodiac}
                        onClick={() => setSelectedZodiac(zodiac)}
                        className={`p-3 rounded-lg border-2 transition-all ${
                          selectedZodiac === zodiac 
                            ? 'border-primary bg-primary/10 text-primary' 
                            : 'border-border hover:border-primary/50 hover:bg-muted/50'
                        }`}
                      >
                        <span className="text-lg font-display">{zodiac}</span>
                      </button>
                    ))}
                  </div>
                  
                  <div className="text-center">
                    <Button 
                      variant="traditional" 
                      size="lg" 
                      onClick={handleFortuneQuery}
                      disabled={!selectedZodiac}
                    >
                      <Sun className="w-5 h-5 mr-2" />
                      查看运势
                    </Button>
                  </div>

                  {fortuneResult && (
                    <div className="mt-8 space-y-6 animate-scale-in">
                      <div className="text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
                          <span className="text-xl font-display">{selectedZodiac}</span>
                          <span>今日运势</span>
                        </div>
                      </div>

                      {/* 综合运势 */}
                      <div className="p-6 bg-gradient-to-br from-rose-50 to-orange-50 rounded-xl text-center">
                        <div className="text-sm text-muted-foreground mb-2">综合运势</div>
                        <div className="text-5xl font-bold text-primary mb-2">{fortuneResult.overall}</div>
                        <div className="text-sm text-muted-foreground">
                          {fortuneResult.overall >= 80 ? '大吉' : fortuneResult.overall >= 60 ? '中吉' : '小吉'}
                        </div>
                      </div>

                      {/* 各项运势 */}
                      <div className="space-y-4">
                        <ProgressBar value={fortuneResult.love} label="爱情运" color="bg-pink-500" />
                        <ProgressBar value={fortuneResult.career} label="事业运" color="bg-blue-500" />
                        <ProgressBar value={fortuneResult.wealth} label="财运" color="bg-amber-500" />
                        <ProgressBar value={fortuneResult.health} label="健康运" color="bg-green-500" />
                      </div>

                      {/* 幸运信息 */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-muted/50 rounded-lg text-center">
                          <div className="text-sm text-muted-foreground mb-1">幸运颜色</div>
                          <div className="font-semibold text-primary">{fortuneResult.luckyColor}</div>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-lg text-center">
                          <div className="text-sm text-muted-foreground mb-1">幸运数字</div>
                          <div className="font-semibold text-primary">{fortuneResult.luckyNumber}</div>
                        </div>
                      </div>

                      {/* 今日建议 */}
                      <div className="p-4 bg-secondary/10 rounded-lg">
                        <h4 className="font-semibold text-secondary mb-2">今日建议</h4>
                        <p className="text-sm text-muted-foreground">{fortuneResult.advice}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* 面相分析 */}
          {activeSection === 'face' && (
            <div className="max-w-3xl mx-auto animate-fade-in">
              <Card className="overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500" />
                <CardHeader className="text-center">
                  <CardTitle className="fortune-title text-2xl md:text-3xl flex items-center justify-center gap-3">
                    <Eye className="w-8 h-8 text-amber-600" />
                    面相分析
                  </CardTitle>
                  <p className="text-muted-foreground">面部特征解读命运密码</p>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { area: '额头', desc: '额头代表早年运势（15-30岁），饱满光洁为吉', icon: '👤' },
                      { area: '眉毛', desc: '眉为保寿宫，浓密有序者寿长福厚', icon: '👁️' },
                      { area: '眼睛', desc: '眼为心灵之窗，明亮有神者聪慧机敏', icon: '👀' },
                      { area: '鼻子', desc: '鼻为财帛宫，挺直丰隆者财运亨通', icon: '👃' },
                      { area: '嘴唇', desc: '口为出纳宫，唇红齿白者口福不断', icon: '👄' },
                      { area: '下巴', desc: '下巴代表晚年运势，圆润饱满为吉', icon: '🗣️' }
                    ].map((item, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:border-primary/50 hover:bg-muted/30 transition-all cursor-pointer">
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">{item.icon}</span>
                          <div>
                            <h4 className="font-semibold mb-1">{item.area}</h4>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-amber-50 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground">
                      面相学源远流长，需结合整体观察。此为基础介绍，详细分析需专业面相师解读。
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* 手相解读 */}
          {activeSection === 'palm' && (
            <div className="max-w-3xl mx-auto animate-fade-in">
              <Card className="overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-500" />
                <CardHeader className="text-center">
                  <CardTitle className="fortune-title text-2xl md:text-3xl flex items-center justify-center gap-3">
                    <Hand className="w-8 h-8 text-emerald-600" />
                    手相解读
                  </CardTitle>
                  <p className="text-muted-foreground">掌纹蕴含人生密码</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[
                      { name: '生命线', color: 'bg-red-500', desc: '起于食指与拇指之间，环绕拇指根部。深长清晰者精力充沛，生命力旺盛。' },
                      { name: '智慧线', color: 'bg-blue-500', desc: '起于食指与拇指之间，横穿手掌。清晰深长者思维敏捷，理性冷静。' },
                      { name: '感情线', color: 'bg-pink-500', desc: '起于小指下方，延伸至食指方向。深刻清晰者感情丰富，重情重义。' },
                      { name: '事业线', color: 'bg-purple-500', desc: '起于手掌下部，向上延伸。清晰上升者事业顺遂，前程似锦。' },
                      { name: '婚姻线', color: 'bg-orange-500', desc: '位于小指下方，感情线上方的短纹。清晰者婚姻美满，感情专一。' }
                    ].map((line, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg">
                        <div className={`w-4 h-4 rounded-full ${line.color} mt-1 flex-shrink-0`} />
                        <div>
                          <h4 className="font-semibold mb-1">{line.name}</h4>
                          <p className="text-sm text-muted-foreground">{line.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-emerald-50 rounded-lg text-center">
                    <p className="text-sm text-muted-foreground">
                      手相需左右手对照观察，左手为先天，右手为后天。此为基础介绍，仅供参考。
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* 黄历查询 */}
          {activeSection === 'almanac' && (
            <div className="max-w-3xl mx-auto animate-fade-in">
              <Card className="overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-500" />
                <CardHeader className="text-center">
                  <CardTitle className="fortune-title text-2xl md:text-3xl flex items-center justify-center gap-3">
                    <BookOpen className="w-8 h-8 text-cyan-600" />
                    黄历查询
                  </CardTitle>
                  <p className="text-muted-foreground">查询每日宜忌，趋吉避凶</p>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">年份</label>
                      <Select 
                        value={almanacDate.year}
                        onChange={(e) => setAlmanacDate({...almanacDate, year: parseInt(e.target.value)})}
                      >
                        {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() - 5 + i).map(year => (
                          <option key={year} value={year}>{year}年</option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">月份</label>
                      <Select 
                        value={almanacDate.month}
                        onChange={(e) => setAlmanacDate({...almanacDate, month: parseInt(e.target.value)})}
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                          <option key={month} value={month}>{month}月</option>
                        ))}
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">日期</label>
                      <Select 
                        value={almanacDate.day}
                        onChange={(e) => setAlmanacDate({...almanacDate, day: parseInt(e.target.value)})}
                      >
                        {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                          <option key={day} value={day}>{day}日</option>
                        ))}
                      </Select>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <Button variant="traditional" size="lg" onClick={handleAlmanacQuery}>
                      <BookOpen className="w-5 h-5 mr-2" />
                      查询黄历
                    </Button>
                  </div>

                  {almanacResult && (
                    <div className="mt-8 space-y-6 animate-scale-in">
                      {/* 日期信息头部 */}
                      <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 text-center">
                        <div className="text-sm text-muted-foreground mb-1">{almanacResult.weekday}</div>
                        <div className="text-3xl font-display font-bold text-primary mb-2">
                          {almanacResult.date}
                        </div>
                        <div className="flex justify-center gap-4 text-sm">
                          <span className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full">
                            {almanacResult.lunarDate}
                          </span>
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                            {almanacResult.ganZhi}日
                          </span>
                        </div>
                      </div>

                      {/* 宜忌 */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 bg-green-50 rounded-xl border border-green-200">
                          <h4 className="font-display font-semibold text-green-700 mb-3 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-green-500 text-primary-foreground flex items-center justify-center text-xs">宜</span>
                            今日宜
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {almanacResult.goodThings.map((thing, i) => (
                              <span key={i} className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">
                                {thing}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="p-4 bg-red-50 rounded-xl border border-red-200">
                          <h4 className="font-display font-semibold text-red-700 mb-3 flex items-center gap-2">
                            <span className="w-6 h-6 rounded-full bg-red-500 text-primary-foreground flex items-center justify-center text-xs">忌</span>
                            今日忌
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {almanacResult.badThings.map((thing, i) => (
                              <span key={i} className="px-2 py-1 bg-red-100 text-red-700 rounded text-sm">
                                {thing}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* 详细信息 */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                          <div className="p-3 bg-muted/50 rounded-lg">
                            <div className="text-xs text-muted-foreground mb-1">冲煞</div>
                            <div className="font-medium">{almanacResult.chongSha}</div>
                          </div>
                          <div className="p-3 bg-muted/50 rounded-lg">
                            <div className="text-xs text-muted-foreground mb-1">五行</div>
                            <div className="font-medium">{almanacResult.wuxing}</div>
                          </div>
                          <div className="p-3 bg-muted/50 rounded-lg">
                            <div className="text-xs text-muted-foreground mb-1">胎神占方</div>
                            <div className="font-medium text-sm">{almanacResult.tapiShen}</div>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                            <div className="text-xs text-amber-700 mb-1">吉神宜趋</div>
                            <div className="font-medium text-amber-800 text-sm">{almanacResult.jiShen}</div>
                          </div>
                          <div className="p-3 bg-purple-50 rounded-lg border border-purple-200">
                            <div className="text-xs text-purple-700 mb-1">凶神宜忌</div>
                            <div className="flex flex-wrap gap-1">
                              {almanacResult.evilSpirits.map((spirit, i) => (
                                <span key={i} className="text-sm text-purple-700">{spirit}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 彭祖百忌 */}
                      <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg">
                        <h4 className="font-semibold text-amber-800 mb-2">彭祖百忌</h4>
                        <p className="text-sm text-amber-700">{almanacResult.pengZu}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}

          {/* 默认提示 */}
          {!activeSection && (
            <div className="text-center py-20 animate-fade-in">
              <BaguaIcon className="w-24 h-24 mx-auto text-primary/20 mb-6" />
              <h3 className="fortune-title text-2xl text-muted-foreground mb-4">
                请选择一项功能开始探索
              </h3>
              <p className="text-muted-foreground">
                点击上方按钮，开启您的命理之旅
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gradient-hero text-primary-foreground">
        <div className="container px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <BaguaIcon className="w-10 h-10 text-secondary" />
              <div>
                <h3 className="fortune-title text-xl">天机阁</h3>
                <p className="text-sm text-primary-foreground/60">传承千年命理智慧</p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <p className="text-sm text-primary-foreground/60">
                仅供娱乐参考，不作为人生决策依据
              </p>
              <p className="text-xs text-primary-foreground/40 mt-1">
                © {new Date().getFullYear()} 天机阁 - 中国传统命理文化
              </p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
