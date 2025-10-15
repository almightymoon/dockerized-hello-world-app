import './globals.css'

export const metadata = {
  title: 'Hello World',
  description: 'A simple hello world Next.js app',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

