import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import VoznePregled from './pages/voznje/VoznePregled'
import VoznaNova from './pages/voznje/VoznaNova'
import VoznaPromjena from './pages/voznje/VoznaPromjena'
import Home from './pages/Home'

function App() {

  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME} element={<Home />} />
        <Route path={RouteNames.VOZNJE} element={<VoznePregled />} />
        <Route path={RouteNames.VOZNJE_NOVA} element={<VoznaNova />} />
        <Route path={RouteNames.VOZNJE_PROMJENA} element={<VoznaPromjena />} />
      </Routes>
      <hr />
      &copy; TaxiGO | Borna Senaši
    </Container>
  )
}

export default App
