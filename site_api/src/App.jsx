import './App.css'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import HomePage from './pages/HomePage'
import Cadastropage from './pages/Cadastropage'
import ListaApiPage from './pages/ListaApiPage'
import SobreApiPage from './pages/SobreApiPage'


function App() {

  return (
    <>
            <BrowserRouter>
      <Header/>
      <main>
        <Routes>
          <Route path='/'  element={<HomePage />}/>
          <Route path='/cadastrar' element={<Cadastropage />} />
          <Route path='/clientes' element={<ListaApiPage />} />
          <Route path='/sobre' element={<SobreApiPage />} />

        </Routes>

      </main>
      <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
