import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1 className="font-display text-3xl font-bold sm:text-4xl">Bem-vindo à Mini Pokédex</h1>
      <p className="mt-3 max-w-prose text-ink/75">
        Esse é um app de várias páginas feito com React Router. Navegue entre as telas sem a página recarregar.
      </p>
      <Link
        to="/listagem"
        className="mt-6 inline-block rounded-lg bg-ink px-5 py-3 font-semibold text-white hover:bg-ink/85 focus-visible:ring-4 focus-visible:ring-ink/30"
      >
        Ver a listagem
      </Link>
    </section>
  )
}
