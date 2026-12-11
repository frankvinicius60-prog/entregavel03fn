import { Link } from 'react-router-dom'
import { pokemons } from '../data'

export default function Listagem() {
  return (
    <section>
      <h1 className="font-display text-3xl font-bold">Listagem</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pokemons.map((p) => (
          <li key={p.id}>
            <Link
              to={`/item/${p.id}`}
              className="block rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md focus-visible:ring-4 focus-visible:ring-ink/30"
            >
              <p className="text-sm font-semibold text-ink/60">#{p.id}</p>
              <h2 className="text-xl font-bold">{p.nome}</h2>
              <p className="mt-1 text-sm text-moss">{p.tipo}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
