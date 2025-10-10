import './App.css';
import Analytics from './pages/Analytics';
import OrderMoreInfo from './pages/OrderMoreInfo';
import OrdersManagement from './pages/OrdersManagement';
import ProductManagement from './pages/ProductManagement';
import {useEffect} from 'react';
import {BrowserRouter, Route, Routes} from "react-router-dom";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={Analytics}/>
        <Route path='/orders/management' Component={OrdersManagement}/>
        <Route path='/products/management/local' Component={ProductManagement}/>
        <Route path='/order/:id' Component={OrderMoreInfo}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
