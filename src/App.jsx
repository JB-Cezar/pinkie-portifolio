import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './componentes/Header'
import NaveBar from './componentes/NaveBar'
import Footer from './componentes/Footer'
import MainPage from './componentes/pages/MainPage'
import AboutMe from './componentes/pages/AboutMe'
import Galery from './componentes/pages/Galery'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <NaveBar />
      <main className="content">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/sobre" element={<AboutMe />} />
          <Route path="/projetos" element={<Galery />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
