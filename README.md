# 天机阁 - AI 算命应用

> 传承千年命理智慧，探索中国传统文化

一个基于 Next.js 构建的现代化中国传统算命 Web 应用，融合了生辰八字、姓名学、每日运势、黄历查询等多种传统命理功能。

## ✨ 功能特色

- **🎋 生辰八字分析** - 根据出生年月日时推算八字命理、五行分析
- **👤 姓名测试** - 基于五格剖象法分析姓名数理吉凶
- **⭐ 每日运势** - 查看十二生肖每日运势，包含爱情、事业、财运、健康
- **📖 黄历查询** - 传统黄历宜忌查询，日期干支、吉神凶煞
- **👁️ 面相分析** - 面相学基础知识介绍
- **✋ 手相解读** - 掌纹解读与命理关联

## 🛠️ 技术栈

- **框架**: [Next.js](https://nextjs.org/) (最新版本)
- **UI**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/) + 自定义中国风主题
- **图标**: [Lucide React](https://lucide.dev/)
- **农历库**: [lunar-javascript](https://github.com/6tail/lunar-javascript) - 农历日期转换与黄历查询

## 📦 安装

```bash
# 克隆项目
git clone <repository-url>

# 进入项目目录
cd AIFortuneTeller

# 安装依赖
npm install
```

## 🚀 运行

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用

### 生产构建

```bash
# 构建
npm run build

# 启动生产服务
npm start
```

### 代码检查

```bash
npm run lint
```

## 📁 项目结构

```
AIFortuneTeller/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 主页面
├── components/
│   └── ui/                # UI 组件
│       ├── button.tsx     # 按钮组件
│       ├── card.tsx       # 卡片组件
│       └── input.tsx      # 输入框组件
├── lib/
│   └── utils.ts           # 工具函数（八字、五格、运势计算等）
├── public/                # 静态资源
├── .gitignore            # Git 忽略文件
├── next.config.mjs       # Next.js 配置
├── package.json          # 依赖配置
├── postcss.config.mjs    # PostCSS 配置
├── tailwind.config.ts    # Tailwind CSS 配置
└── tsconfig.json         # TypeScript 配置
```

## 🎨 设计特色

- **中国风主题** - 采用传统配色和书法字体
- **渐变与动画** - 流畅的过渡效果和优雅的动画
- **响应式设计** - 完美适配移动端和桌面端
- **八卦图腾** - 传统文化元素融入现代设计
- **祥云装饰** - 中国传统装饰纹样

## 📚 核心功能说明

### 生辰八字

基于天干地支系统，计算年柱、月柱、日柱、时柱，分析五行属性和生肖属相。

### 姓名测试

采用五格剖象法，计算天格、人格、地格、外格、总格，解读姓名数理。

### 每日运势

为十二生肖提供当日综合运势、爱情运、事业运、财运、健康运以及幸运色和幸运数字。

### 黄历查询

提供传统黄历信息，包括：
- 农历日期
- 干支纪日
- 宜忌事项
- 冲煞方位
- 吉神凶煞
- 彭祖百忌

## ⚠️ 免责声明

本应用仅供娱乐和文化传承目的，展示中国传统命理文化知识。所有推算结果不应作为人生重大决策的依据。

## 📄 开源协议

本项目为个人学习项目，仅供参考学习使用。

## 🙏 致谢

- 感谢 [lunar-javascript](https://github.com/6tail/lunar-javascript) 提供的农历和黄历计算支持
- 感谢所有开源项目的贡献者

---

**传承千年智慧 · 探索命运奥秘**
