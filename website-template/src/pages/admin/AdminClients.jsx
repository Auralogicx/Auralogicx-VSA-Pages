import { useState, useEffect } from 'react';
import { getClients, addClient, updateClient, deleteClient } from '../../utils/storage';
import { defaultSectors } from '../../data/mockData';
import './Admin.css';

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    sector: 'Industrial',
    logo: '',
    published: true,
  });

  const loadData = () => {
    setClients(getClients(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenNew = () => {
    setEditingItem('new');
    setFormData({
      name: '',
      sector: 'Industrial',
      logo: '',
      published: true,
    });
  };

  const handleEdit = (item) => {
    setEditingItem(item.id);
    setFormData({
      name: item.name,
      sector: item.sector || 'Industrial',
      logo: item.logo || '',
      published: item.published !== false,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Remove this partner entry?')) {
      deleteClient(id);
      loadData();
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingItem === 'new') {
      addClient(formData);
    } else {
      updateClient(editingItem, formData);
    }
    setEditingItem(null);
    loadData();
  };

  return (
    <div className="admin-section-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manage Clients & Partners</h1>
          <p className="admin-page-subtitle">Add new partner logos, change industry sectors, and publish/hide listings.</p>
        </div>
        <button className="btn btn--primary" onClick={handleOpenNew}>
          + Add New Partner
        </button>
      </div>

      {editingItem && (
        <div className="admin-modal-overlay">
          <div className="admin-modal card">
            <h3 className="admin-modal-title">
              {editingItem === 'new' ? 'Add Client / Partner' : 'Edit Partner'}
            </h3>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Company / Partner Name</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="admin-form-row">
                <div className="form-group">
                  <label className="form-label">Sector / Category</label>
                  <select
                    className="form-select"
                    value={formData.sector}
                    onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                  >
                    {defaultSectors.filter(s => s.id !== 'all').map((sec) => (
                      <option key={sec.id} value={sec.id}>{sec.label}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Logo Image URL (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="/clients/logo.png"
                    value={formData.logo}
                    onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  />
                  <span>Publish live in client directory</span>
                </label>
              </div>

              <div className="admin-modal-actions">
                <button type="button" className="btn btn--outline" onClick={() => setEditingItem(null)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Partner Name</th>
              <th>Sector</th>
              <th>Logo Preview</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.name}</strong></td>
                <td>{c.sector}</td>
                <td>
                  {c.logo ? (
                    <img src={c.logo} alt={c.name} style={{ height: '24px', maxWidth: '80px', objectFit: 'contain' }} />
                  ) : (
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Avatar Placeholder</span>
                  )}
                </td>
                <td>
                  <span className={`admin-status-pill ${c.published !== false ? 'published' : 'draft'}`}>
                    {c.published !== false ? 'Published' : 'Hidden'}
                  </span>
                </td>
                <td>
                  <div className="admin-action-buttons">
                    <button className="btn btn--sm btn--outline" onClick={() => handleEdit(c)}>
                      Edit
                    </button>
                    <button className="btn btn--sm btn--outline" onClick={() => handleDelete(c.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
