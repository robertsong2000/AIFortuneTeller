import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '天机阁 - 中国传统算命',
  description: '探索中国传统算命文化，包括八字命理、面相手相、姓名学、周易占卜等，传承千年智慧，解读命运密码。',
  keywords: '八字算命,面相分析,手相解读,姓名测试,周易占卜,紫微斗数,中国传统文化,命理学',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
