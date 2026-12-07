import { useState, useEffect } from 'react';
import {
  getClients,
  addClient,
  updateClient,
  deleteClient,
} from '../../utils/storage';
import { sectors } from '../../data/sectors';

const emptyForm = {
  name: '',
  sector: '',
  projectType: '',
  displayOrder: 1,
  published: true,
  logo: '',
};

export default function AdminClients() {
  const [clients, setClients] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const refresh = () => setClients(getClients());

  useEffect(() => { refresh(); }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm, displayOrder: clients.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (c) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      sector: c.sector || '',
      projectType: c.projectType || '',
      displayOrder: c.displayOrder,
      published: c.published,
      logo: c.logo || '',
    });
    setModalOpen(true);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm(f => ({ ...f, logo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateClient(editingId, form);
    } else {
      addClient(form);
    }
    setModalOpen(false);
    refresh();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      deleteClient(id);
      refresh();
    }
  };

  return (
    <div>
      <div className="admin-content-card">
        <div className="admin-content-card__header">
          <h2>Clients</h2>
          <button className="btn btn--primary btn--sm" onClick={openAdd}>
            + Add Client
          </button>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Logo</th>
              <th>Company Name</th>
              <th>Sector</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr key={c.id}>
                <td>{c.displayOrder}</td>
                <td>
                  {c.logo ? (
                    <img src={c.logo} alt="" style={{ height: 28, width: 28, objectFit: 'contain', borderRadius: 4 }} />
                  ) : (
                    <span style={{ color: 'var(--neutral-gray-light)', fontSize: '0.8rem' }}>—</span>
                  )}
                </td>
                <td style={{ fontWeight: 600 }}>{c.name}</td>
                <td>{c.sector}</td>
                <td>
                  <span className={`status-badge ${c.published ? 'status-badge--published' : 'status-badge--draft'}`}>
                    {c.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>
                  <button className="admin-action-btn admin-action-btn--edit" onClick={() => openEdit(c)}>
                    Edit
                  </button>
                  <button className="admin-action-btn admin-action-btn--delete" onClick={() => handleDelete(c.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {clients.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: 'var(--neutral-gray)' }}>
                  No clients yet. Click "Add Client" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="admin-modal" onClick={() => setModalOpen(false)}>
          <div className="admin-modal__content" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h3>{editingId ? 'Edit Client' : 'Add Client'}</h3>
              <button className="admin-modal__close" onClick={() => setModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSave}>
              <div className="admin-modal__body">
                <div className="form-group">
                  <label className="form-label">Company Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Sector / Industry</label>
                  <select
                    className="form-select"
                    value={form.sector}
                    onChange={e => setForm(f => ({ ...f, sector: e.target.value }))}
                  >
                    <option value="">Select a sector</option>
                    {sectors.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Project Type (optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.projectType}
                    onChange={e => setForm(f => ({ ...f, projectType: e.target.value }))}
                    placeholder="e.g. Electrical Fit-Out"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Logo (optional)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="form-input"
                  />
                  {form.logo && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <img src={form.logo} alt="Preview" style={{ height: 40, objectFit: 'contain' }} />
                    </div>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label">Display Order</label>
                  <input
                    type="number"
                    className="form-input"
                    value={form.displayOrder}
                    onChange={e => setForm(f => ({ ...f, displayOrder: parseInt(e.target.value) || 1 }))}
                    min={1}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ marginBottom: '0.5rem' }}>Published</label>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={form.published}
                      onChange={e => setForm(f => ({ ...f, published: e.target.checked }))}
                    />
                    <span className="toggle-switch__slider" />
                  </label>
                </div>
              </div>
              <div className="admin-modal__footer">
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn--primary btn--sm">
                  {editingId ? 'Save Changes' : 'Add Client'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
