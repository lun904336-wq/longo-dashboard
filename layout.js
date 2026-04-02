export const metadata = {
  title: '龍哥團購｜專案管理系統',
  description: '龍哥嚴選團購案件追蹤平台',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-TW">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
