import { Link } from '@tanstack/react-router'
import { buttonVariants } from '../ui/button'
import { ThemeToggle } from './theme-toggle'
import { authClient } from '@/lib/auth-client'
import { Button } from '@base-ui/react'
import { toast } from 'sonner'

export function Navbar() {
  const { data: session, isPending } = authClient.useSession()
  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success('Logged out successfully')
        },
        onError: ({ error }) => {
          toast.error(error.message)
        },
      },
    })
  }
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
          {isPending ? null : session ? (
            <>
              <Button onClick={handleLogout}>Logout</Button>
              <Link to="/dashboard" className={buttonVariants()}>
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link className={buttonVariants()} to="/login">
                Login
              </Link>
              <Link
                className={buttonVariants({ variant: 'secondary' })}
                to="/signup"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
