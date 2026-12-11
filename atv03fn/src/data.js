// Dados locais usados na Listagem e nos Detalhes.
export const pokemons = [
  { id: 1, nome: 'Bulbasaur', tipo: 'Planta', descricao: 'Carrega uma semente nas costas desde que nasce. Ela cresce junto com ele.' },
  { id: 4, nome: 'Charmander', tipo: 'Fogo', descricao: 'A chama na ponta da cauda mostra o humor e a saúde dele.' },
  { id: 7, nome: 'Squirtle', tipo: 'Água', descricao: 'Se esconde no casco e lança jatos de água com muita precisão.' },
  { id: 25, nome: 'Pikachu', tipo: 'Elétrico', descricao: 'Guarda eletricidade nas bochechas e solta choques quando se assusta.' },
  { id: 39, nome: 'Jigglypuff', tipo: 'Fada', descricao: 'Canta uma melodia que faz quem escuta cair no sono.' },
  { id: 133, nome: 'Eevee', tipo: 'Normal', descricao: 'Tem uma genética instável e pode evoluir para várias formas diferentes.' },
]

export function buscarPorId(id) {
  return pokemons.find((p) => p.id === Number(id))
}
