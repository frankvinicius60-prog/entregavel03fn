import { Link, useParams } from 'react-router-dom'
import { buscarPorId } from '../data'

export default function Detalhes() {
  // useParams captura o :id da URL (/item/:id)
  const { id } = useParams()
  const pokemon = buscarPorId(id)

  if (!pokemon) {
    return (
      <section>
        <h1 className="font-display text-3xl font-bold">Item não encontrado</h1>
        <p className="mt-2">Não existe item com o ID “{id}”.</p>
        <Link to="/listagem" className="mt-5 inline-block font-semibold underline">
          Voltar para a listagem
        </Link>
      </section>
    )
  }

  return (
    <article className="rounded-2xl bg-white p-6 shadow-md">
      <p className="text-sm font-semibold text-ink/60">ID da URL: {id}</p>
      <h1 className="font-display text-3xl font-bold">{pokemon.nome}</h1>
      <p className="mt-1 font-semibold text-moss">{pokemon.tipo}</p>
      <p className="mt-4 max-w-prose">{pokemon.descricao}</p>
      <Link to="/listagem" className="mt-6 inline-block font-semibold underline">
        ← Voltar para a listagem
      </Link>
    </article>
  )
}
