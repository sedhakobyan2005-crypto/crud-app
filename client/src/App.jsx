import { useEffect, useState } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from './api';

const empty = { name: '', price: '', description: '' };

export default function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      setProducts(await getProducts());
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const data = { ...form, price: Number(form.price) || 0 };
    try {
      if (editingId) await updateProduct(editingId, data);
      else await createProduct(data);
      setForm(empty);
      setEditingId(null);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({ name: p.name, price: p.price, description: p.description || '' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(empty);
  };

  return (
    <div className="container">
      <h1>Products</h1>

      <form onSubmit={handleSubmit} className="form">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="price" type="number" step="0.01" placeholder="Price" value={form.price} onChange={handleChange} />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        {editingId && <button type="button" className="secondary" onClick={cancelEdit}>Cancel</button>}
      </form>

      {error && <p className="error">{error}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Price</th><th>Description</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>${Number(p.price).toFixed(2)}</td>
              <td>{p.description}</td>
              <td>
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {!products.length && (
            <tr><td colSpan="5" className="empty">No products yet</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
