import { useMemo, useState } from 'react';
import { createOrder } from '../services/api';

function OrderCreationForm({ menuItems, onCreated }) {
  const [customerPhoneNumber, setCustomerPhoneNumber] = useState('');
  const [waiterId, setWaiterId] = useState('');
  const [orderType, setOrderType] = useState('DINE_IN');
  const [comments, setComments] = useState('');
  const [selectedItemId, setSelectedItemId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState([]);
  const [orderItems, setOrderItems] = useState([]);
  const [status, setStatus] = useState('');

  const selectedItem = useMemo(
    () => menuItems.find((item) => item.id === selectedItemId),
    [menuItems, selectedItemId]
  );

  const toggleCustomization = (option) => {
    setSelectedCustomizations((current) =>
      current.includes(option) ? current.filter((entry) => entry !== option) : [...current, option]
    );
  };

  const addItemToOrder = () => {
    if (!selectedItem) {
      setStatus('Select an item before adding to order.');
      return;
    }

    setOrderItems((current) => [
      ...current,
      {
        menuItemId: selectedItem.id,
        itemName: selectedItem.name,
        quantity,
        selectedCustomizations
      }
    ]);
    setSelectedCustomizations([]);
    setQuantity(1);
    setStatus('Item added to draft order.');
  };

  const handleCreateOrder = async () => {
    if (orderItems.length === 0) {
      setStatus('Add at least one item before creating order.');
      return;
    }

    setStatus('Creating order...');
    try {
      await createOrder({
        customerPhoneNumber,
        waiterId,
        orderType,
        comments,
        items: orderItems.map(({ menuItemId, quantity: itemQuantity, selectedCustomizations: customizations }) => ({
          menuItemId,
          quantity: itemQuantity,
          selectedCustomizations: customizations
        }))
      });

      setCustomerPhoneNumber('');
      setWaiterId('');
      setOrderType('DINE_IN');
      setComments('');
      setOrderItems([]);
      setStatus('Order created successfully.');
      onCreated();
    } catch (error) {
      setStatus(`Error: ${error.message}`);
    }
  };

  return (
    <section className="panel">
      <h2>Create Order</h2>
      <div className="grid-form">
        <input
          placeholder="Customer phone number"
          value={customerPhoneNumber}
          onChange={(event) => setCustomerPhoneNumber(event.target.value)}
        />
        <input placeholder="Waiter ID" value={waiterId} onChange={(event) => setWaiterId(event.target.value)} />
        <select value={orderType} onChange={(event) => setOrderType(event.target.value)}>
          <option value="DINE_IN">Dine-In</option>
          <option value="PARCEL">Parcel</option>
        </select>
      </div>

      <textarea
        placeholder="Chef instructions / comments"
        rows="3"
        value={comments}
        onChange={(event) => setComments(event.target.value)}
      />

      <div className="subpanel">
        <h3>Add Items</h3>
        <select value={selectedItemId} onChange={(event) => setSelectedItemId(event.target.value)}>
          <option value="">Select menu item</option>
          {menuItems.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.category}) - ${item.price}
            </option>
          ))}
        </select>

        {selectedItem && (
          <div>
            <label>Customization options:</label>
            <div className="chips">
              {selectedItem.availableCustomizations.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={selectedCustomizations.includes(option) ? 'chip active' : 'chip'}
                  onClick={() => toggleCustomization(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
        />
        <button type="button" onClick={addItemToOrder}>
          Add to Order
        </button>
      </div>

      <ul>
        {orderItems.map((item, index) => (
          <li key={`${item.menuItemId}-${index}`}>
            {item.itemName} x {item.quantity} ({item.selectedCustomizations.join(', ') || 'No customization'})
          </li>
        ))}
      </ul>

      <button className="primary" type="button" onClick={handleCreateOrder}>
        Create Order
      </button>
      <p>{status}</p>
    </section>
  );
}

export default OrderCreationForm;
