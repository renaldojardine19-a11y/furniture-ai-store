import './globals.css'
export const metadata = { title: process.env.NEXT_PUBLIC_SITE_NAME || 'Furniture', description: 'AI-powered furniture shopping' }
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="container">
          <a href="/" className="logo">{process.env.NEXT_PUBLIC_SITE_NAME || 'Furniture'}</a>
          <nav>
            <a href="/products">Products</a>
            <a href="/policies">Policies</a>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="container">© {new Date().getFullYear()} {process.env.NEXT_PUBLIC_SITE_NAME || 'Furniture'}</footer>
        <script async src="/sw.js"></script>
      </body>
    </html>
  )
}
