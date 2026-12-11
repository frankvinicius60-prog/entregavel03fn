import { NavLink } from 'react-router-dom'

// NavLink passa { isActive } pro className, assim dá pra estilizar o link da rota atual
const classe = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition sm:text-base ${
    isActive ? 'bg-white text-ink' : 'text-white/80 hover:bg-white/15 hover:text-white'
  }`

export default function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 bg-ink shadow-md">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 px-4 py-3" aria-label="Principal">
        <span className="font-display text-lg font-bold text-white sm:text-xl">Mini Pokédex</span>
        <div className="flex gap-1">
          <NavLink to="/" end className={classe}>
            Home
          </NavLink>
          <NavLink to="/listagem" className={classe}>
            Listagem
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
