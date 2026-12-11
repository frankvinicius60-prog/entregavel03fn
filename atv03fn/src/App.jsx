import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'
import NaoEncontrada from './pages/NaoEncontrada'

export default function App() {
  return (
    <Routes>
      {/* Rotas aninhadas: o Layout fica fixo e o <Outlet /> troca a página */}
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="listagem" element={<Listagem />} />
        <Route path="item/:id" element={<Detalhes />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}
