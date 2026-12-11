import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <section>
      <h1 className="font-display text-3xl font-bold">Página não encontrada</h1>
      <p className="mt-2">O endereço que você digitou não existe.</p>
      <Link to="/" className="mt-5 inline-block font-semibold underline">
        Ir para a Home
      </Link>
    </section>
  )
}
