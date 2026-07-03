import { NavLink, Outlet } from 'react-router-dom'
import { ROUTES } from '../routes'

const getNavLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'border-b-2 px-4 py-5 text-sm font-semibold transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500',
    isActive
      ? 'border-violet-700 text-violet-700'
      : 'border-transparent text-zinc-500 hover:text-zinc-900',
  ].join(' ')

export function AppLayout() {
  return (
    <div className="min-h-screen bg-white font-sans text-zinc-950 antialiased">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex min-h-18 w-full max-w-6xl items-center gap-12 px-5 max-[560px]:min-h-0 max-[560px]:flex-col max-[560px]:items-start max-[560px]:gap-1 max-[560px]:pt-4">
          <NavLink
            className="text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
            to={ROUTES.library}
          >
            Anime Explorer
          </NavLink>

          <nav className="flex gap-2" aria-label="Primary navigation">
            <NavLink
              className={getNavLinkClassName}
              end
              to={ROUTES.library}
            >
              Library
            </NavLink>
            <NavLink className={getNavLinkClassName} to={ROUTES.genres}>
              Genres
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 py-16 max-[560px]:py-10">
        <Outlet />
      </main>
    </div>
  )
}
