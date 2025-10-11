import './App.css';
import Analytics from './pages/Analytics';
import OrderMoreInfo from './pages/OrderMoreInfo';
import OrdersManagement from './pages/OrdersManagement';
import {BrowserRouter, Route, Routes} from "react-router-dom";
import ProductManagementLocal from './pages/ProductManagementLocal';
import ProductManagementInProduction from './pages/ProductManagementInProduction';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' Component={Analytics}/>
        <Route path='/orders/management' Component={OrdersManagement}/>
        <Route path='/products/management/local' Component={ProductManagementLocal}/>
        <Route path='/products/management/in-production' Component={ProductManagementInProduction}/>
        <Route path='/order/:id' Component={OrderMoreInfo}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
