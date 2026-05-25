export const metadata = {
  title: 'Health Platform',
  description: 'Healthcare PWA Platform'
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body>{children}</body>
    </html>
  )
}