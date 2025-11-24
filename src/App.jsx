import './App.css';
import Navbar from "./components/Navbar";
import {BrowserRouter,Route,Routes} from "react-router-dom";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from './pages/About';
import Footer  from './components/Footer';

function App() {
 

  return (
  <div className='App'>
   <BrowserRouter>
   <Navbar></Navbar>
   <Routes>
  <Route path='/' element={<Home></Home>}></Route>
  <Route path='/menu' element={<Menu></Menu>}></Route>
  <Route path='/about' element={<About></About>}></Route>
    <Route path='/contact' element={<contact></contact>}></Route>
   </Routes>
   <Footer></Footer>
   </BrowserRouter>
  </div>
  )
}

export default App
