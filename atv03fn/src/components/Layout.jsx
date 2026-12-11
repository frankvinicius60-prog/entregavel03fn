import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-mist font-sans text-ink">
      <NavBar />
      {/* pt-24 compensa a NavBar fixa no topo */}
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-10 pt-24">
        <Outlet />
      </main>
      <footer className="bg-ink py-4 text-center text-sm text-white/70">Atividade 03 – React Router</footer>
    </div>
  )
}
