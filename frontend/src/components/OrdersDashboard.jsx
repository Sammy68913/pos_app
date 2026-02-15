import { markOrderReady } from '../services/api';

function OrdersDashboard({ orders, onStatusChanged }) {
  const handleReady = async (orderId) => {
    await markOrderReady(orderId);
    onStatusChanged();
  };

  return (
    <section className="panel">
      <h2>Current Orders Dashboard</h2>
      {orders.length === 0 && <p>No orders yet.</p>}
      <div className="orders-grid">
        {orders.map((order) => (
          <article key={order.id} className="order-card">
            <header>
              <h3>Order #{order.id?.slice(-6)}</h3>
              <span className={order.status === 'READY' ? 'badge ready' : 'badge progress'}>{order.status}</span>
            </header>
            <p><strong>Date:</strong> {order.date}</p>
            <p><strong>Taken at:</strong> {order.orderTakenAt?.replace('T', ' ')}</p>
            <p><strong>Phone:</strong> {order.customerPhoneNumber}</p>
            <p><strong>Waiter ID:</strong> {order.waiterId}</p>
            <p><strong>Order Type:</strong> {order.orderType}</p>
            <p><strong>Comments:</strong> {order.comments || 'None'}</p>
            <ul>
              {order.items.map((item, index) => (
                <li key={`${item.menuItemId}-${index}`}>
                  {item.itemName} x {item.quantity} — {item.selectedCustomizations?.join(', ') || 'No customization'}
                </li>
              ))}
            </ul>
            {order.status !== 'READY' && (
              <button className="primary" type="button" onClick={() => handleReady(order.id)}>
                Order Ready
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default OrdersDashboard;
