import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

const renderEm = (rota) =>
  render(
    <MemoryRouter initialEntries={[rota]}>
      <App />
    </MemoryRouter>,
  )

test('Home renderiza dentro do Layout (NavBar + footer via Outlet)', () => {
  renderEm('/')
  expect(screen.getByRole('heading', { name: /bem-vindo/i })).toBeInTheDocument()
  expect(screen.getByRole('navigation', { name: /principal/i })).toBeInTheDocument()
  expect(screen.getByText(/atividade 03/i)).toBeInTheDocument()
})

test('NavLink marca só o link da rota atual como ativo', () => {
  renderEm('/listagem')
  expect(screen.getByRole('link', { name: 'Listagem' })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
})

test('navega da Listagem para Detalhes sem recarregar e useParams mostra o ID', async () => {
  renderEm('/listagem')
  await userEvent.click(screen.getByRole('link', { name: /pikachu/i }))
  expect(screen.getByRole('heading', { name: 'Pikachu' })).toBeInTheDocument()
  expect(screen.getByText(/ID da URL: 25/)).toBeInTheDocument()
})

test('rota dinâmica com ID inexistente mostra mensagem', () => {
  renderEm('/item/999')
  expect(screen.getByRole('heading', { name: /item não encontrado/i })).toBeInTheDocument()
})

test('rota desconhecida mostra página 404', () => {
  renderEm('/qualquer-coisa')
  expect(screen.getByRole('heading', { name: /página não encontrada/i })).toBeInTheDocument()
})

test('Home -> Listagem pelo botão e volta pelo NavLink', async () => {
  renderEm('/')
  await userEvent.click(screen.getByRole('link', { name: /ver a listagem/i }))
  expect(screen.getByRole('heading', { name: 'Listagem' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('link', { name: 'Home' }))
  expect(screen.getByRole('heading', { name: /bem-vindo/i })).toBeInTheDocument()
})
