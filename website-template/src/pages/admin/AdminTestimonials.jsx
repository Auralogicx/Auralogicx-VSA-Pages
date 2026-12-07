import { useState, useEffect } from 'react';
import { getTestimonials, addTestimonial, updateTestimonial, deleteTestimonial } from '../../utils/storage';
import './Admin.css';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    clientName: '',
    company: '',
    role: '',
    quote: '',
    rating: 5,
    published: true,
  });

  const loadData = () => {
    setTestimonials(getTestimonials(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenNew = () => {
    setEditingItem('new');
    setFormData({
      clientName: '',
      company: '',
      role: '',
      quote: '',
      rating: 5,
      published: true,
    });
  };

  const handleEdit = (item) => {
    setEditingItem(item.id);
    setFormData({
      clientName: item.clientName,
      company: item.company,
      role: item.role,
      quote: item.quote,
      rating: item.rating || 5,
      published: item.published !== false,
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this testimonial endorsement?')) {
      deleteTestimonial(id);
      loadData();
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingItem === 'new') {
      addTestimonial(formData);
    } else {
      updateTestimonial(editingItem, formData);
    }
    setEditingItem(null);
    loadData();
  };

  return (
    <div className="admin-section-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Manage Client Testimonials</h1>
          <p className="admin-page-subtitle">Add, edit, publish, or re-order reviews displayed on the website.</p>
        </div>
        <button className="btn btn--primary" onClick={handleOpenNew}>
          + Add New Testimonial
        </button>
      </div>

      {/* Editor Modal / Inline Form */}
      {editingItem && (
        <div className="admin-modal-overlay">
          <div className="admin-modal card">
            <h3 className="admin-modal-title">
              {editingItem === 'new' ? 'Add Testimonial' : 'Edit Testimonial'}
            </h3>
            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Client / Author Name</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  value={formData.clientName}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                />
              </div>

              <div className="admin-form-row">
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input
                    type="text"
                    required
                    className="form-input"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Designation / Role</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Review / Quote</label>
                <textarea
                  rows="4"
                  required
                  className="form-textarea"
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                />
              </div>

              <div className="admin-form-row">
                <div className="form-group">
                  <label className="form-label">Rating (1 to 5 Stars)</label>
                  <select
                    className="form-select"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★</option>
                    <option value={3}>3 Stars ★★★</option>
                  </select>
                </div>

                <div className="form-group" style={{ justifyContent: 'center' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginTop: '1.5rem' }}>
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    />
                    <span>Publish live on site</span>
                  </label>
                </div>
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

      {/* Testimonials Table */}
      <div className="card admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Author & Company</th>
              <th>Quote</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map((t) => (
              <tr key={t.id}>
                <td>
                  <strong>{t.clientName}</strong>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {t.role} • {t.company}
                  </div>
                </td>
                <td style={{ maxWidth: '320px' }}>
                  <span className="admin-table-quote">"{t.quote}"</span>
                </td>
                <td>{t.rating || 5} ★</td>
                <td>
                  <span className={`admin-status-pill ${t.published !== false ? 'published' : 'draft'}`}>
                    {t.published !== false ? 'Published' : 'Hidden'}
                  </span>
                </td>
                <td>
                  <div className="admin-action-buttons">
                    <button className="btn btn--sm btn--outline" onClick={() => handleEdit(t)}>
                      Edit
                    </button>
                    <button className="btn btn--sm btn--outline" onClick={() => handleDelete(t.id)}>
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
