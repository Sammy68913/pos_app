import { useState } from 'react';
import { createMenuItem } from '../services/api';

const initialForm = {
  name: '',
  category: 'Pizza',
  price: '',
  availableCustomizations: ''
};

function ItemCreationForm({ onCreated }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('Saving item...');
    try {
      const payload = {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        availableCustomizations: form.availableCustomizations
          .split(',')
          .map((value) => value.trim())
          .filter(Boolean)
      };
      await createMenuItem(payload);
      setForm(initialForm);
      setStatus('Item created successfully.');
      onCreated();
    } catch (error) {
      setStatus(`Error: ${error.message}`);
    }
  };

  return (
    <section className="panel">
      <h2>Item Creation</h2>
      <form onSubmit={handleSubmit} className="grid-form">
        <input
          required
          placeholder="Item name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
        />
        <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
          <option>Pizza</option>
          <option>Pasta</option>
        </select>
        <input
          required
          type="number"
          min="0"
          step="0.01"
          placeholder="Price"
          value={form.price}
          onChange={(event) => setForm({ ...form, price: event.target.value })}
        />
        <input
          required
          placeholder="Customizations (comma separated)"
          value={form.availableCustomizations}
          onChange={(event) => setForm({ ...form, availableCustomizations: event.target.value })}
        />
        <button type="submit">Add Item</button>
      </form>
      <p>{status}</p>
    </section>
  );
}

export default ItemCreationForm;
