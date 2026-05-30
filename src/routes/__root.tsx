import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'


import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    title: 'Work Portfolio',
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'description',
        content:
          'A portfolio website featuring selected projects, technical writing, and professional experience.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur-sm">
          <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4">
            <a href="/" className="text-sm font-semibold tracking-wide text-slate-900">
              Work Portfolio
            </a>
            <nav className="flex items-center gap-5 text-sm text-slate-600">
              <a href="/" className="hover:text-slate-900 transition-colors">
                Home
              </a>
              <a href="/projects" className="hover:text-slate-900 transition-colors">
                Projects
              </a>
              <a href="/resume" className="hover:text-slate-900 transition-colors">
                Resume
              </a>
              <a href="/contact" className="hover:text-slate-900 transition-colors">
                Contact
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-slate-500">
            Built to help visitors quickly find relevant work and experience.
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
