import React from "react"
import type { Metadata } from 'next'
import { Noto_Sans_SC } from 'next/font/google'

import './globals.css'

const _notoSansSC = Noto_Sans_SC({ subsets: ['latin'], weight: ['400', '500', '700'] })

export const metadata: Metadata = {
  title: '灵魂动物测试 - 发现你的动物人格',
  description: '通过 12 道趣味选择题，发现你内心深处的灵魂动物，了解你的性格特质、适合职业和最佳灵魂伴侣',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
