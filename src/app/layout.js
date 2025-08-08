import '../app/globals.css'

export const metadata = {
  title: 'Stressometer App',
  description: 'Professional stress assessment tool',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
