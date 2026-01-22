import { Button } from '../ui/button'
import { ThemeToggle } from './theme-toggle'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-background/50 backdrop-blur supports-backdrop-filter:bg-transparent">
      <div className="mx-auto flex h-16 items-center max-w-6xl px-4 sm:px-6 lg:px-8 justify-between">
        <div className="flex items-center gap-2">
          <img
            src="https://tanstack.com/images/logos/logo-color-banner-600.png"
            alt="Tanstack Logo"
            className="h-8 w-8"
          />
          <h1 className="text-2xl font-semibold">TanStack</h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="secondary">Login</Button>
          <Button>Get Started</Button>
        </div>
      </div>
    </nav>
  )
}
