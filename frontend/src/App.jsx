import { useEffect, useState } from 'react';
import ItemCreationForm from './components/ItemCreationForm';
import OrderCreationForm from './components/OrderCreationForm';
import OrdersDashboard from './components/OrdersDashboard';
import { fetchMenuItems, fetchOrders } from './services/api';

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [orders, setOrders] = useState([]);

  const loadMenuItems = async () => {
    const data = await fetchMenuItems();
    setMenuItems(data);
  };

  const loadOrders = async () => {
    const data = await fetchOrders();
    setOrders(data);
  };

  useEffect(() => {
    loadMenuItems();
    loadOrders();
  }, []);

  return (
    <main>
      <h1>Pizza & Pasta POS</h1>
      <p>Build menu items, create orders, and manage kitchen readiness in one digital dashboard.</p>
      <div className="layout">
        <ItemCreationForm onCreated={loadMenuItems} />
        <OrderCreationForm menuItems={menuItems} onCreated={loadOrders} />
      </div>
      <OrdersDashboard orders={orders} onStatusChanged={loadOrders} />
    </main>
  );
}

export default App;
