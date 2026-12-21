import './App.css';
import Project from './Project';
import Footer from './Footer';
import Home from "./Pages/Home"
import Shop from "./Pages/Shop"
import Category from "./Pages/Category"
import AddProduct from './Pages/AddProduct';
import Login from './Login';
import {Routes,Route} from 'react-router'


function App() {
  return (
    <div className='back'>
      <Project/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/category" element={<Category/>} />
        <Route path="/AddProduct" element={<AddProduct/>} />
        <Route path="/Login" element={<Login/>} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;