import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './components/layout';
import {
  Overview,
  Agents,
  ProductsRules,
  OrdersCheckout,
  SafetyLimits,
  Analytics,
  Integrations,
  Settings,
} from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="agents" element={<Agents />} />
          <Route path="products" element={<ProductsRules />} />
          <Route path="orders" element={<OrdersCheckout />} />
          <Route path="safety" element={<SafetyLimits />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="integrations" element={<Integrations />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
