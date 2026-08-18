import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./assets/pages/home/Home"
import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"
import Cadastro from "./assets/pages/cadastro/Cadastro"
import Login from "./assets/pages/login/Login"


function App() {


  return (
    <>
    <BrowserRouter>
    <Navbar />
      <div className="min-h-[80vh]">
      <Routes>
        <Route path = '/' element = {<Home />} />
        <Route path = '/cadastro' element = {<Cadastro />} />
        <Route path = '/login' element = {<Login />} />
    </Routes>
      </div>
    <Footer />
    </BrowserRouter>
    </>

  )
}

export default App
