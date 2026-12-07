import { useState, useEffect } from 'react';
import {
  getTestimonials,
  addTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from '../../utils/storage';

const emptyForm = {
  clientName: '',
  company: '',
  role: '',
  quote: '',
  rating: 5,
  displayOrder: 1,
  published: true,
};

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const refresh = () => setTestimonials(getTestimonials());

  useEffect(() => { refresh(); }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm({ ...emptyForm, displayOrder: testimonials.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (t) => {
    setEditingId(t.id);
    setForm({
      clientName: t.clientName,
      company: t.company,
      role: t.role || '',
      quote: t.quote,
      rating: t.rating || 5,
      displayOrder: t.displayOrder,
      published: t.published,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) {
      updateTestimonial(editingId, form);
    } else {
      addTestimonial(form);
    }
    setModalOpen(false);
    refresh();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this testimonial?')) {
      deleteTestimonial(id);
      refresh();
    }
  };

  return (
    <div>
      <div className="admin-content-card">
        <div className="admin-content-card__header">
          <h2>Testimonials</h2>
          <button className="btn btn--primary btn--sm" onClick={openAdd}>
            + Add Testimonial
          </button>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Client</th>
              <th>Company</th>
              <th>Quote</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map((t) => (
              <tr key={t.id}>
                <td>{t.displayOrder}</td>
                <td style={{ fontWeight: 600 }}>{t.clientName}</td>
                <td>{t.company}</td>
                <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {t.quote}
                </td>
                <td>{'★'.repeat(t.rating || 0)}</td>
                <td>
                  <span className={`status-badge ${t.published ? 'status-badge--published' : 'status-badge--draft'}`}>
                    {t.published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td>
                  <button className="admin-action-btn admin-action-btn--edit" onClick={() => openEdit(t)}>
                    Edit
                  </button>
                  <button className="admin-action-btn admin-action-btn--delete" onClick={() => handleDelete(t.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {testimonials.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--neutral-gray)' }}>
                  No testimonials yet. Click "Add Testimonial" to get started.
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
              <h3>{editingId ? 'Edit Testimonial' : 'Add Testimonial'}</h3>
              <button className="admin-modal__close" onClick={() => setModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSave}>
              <div className="admin-modal__body">
                <div className="form-group">
                  <label className="form-label">Client Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.clientName}
                    onChange={e => setForm(f => ({ ...f, clientName: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Company *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.company}
                    onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Role / Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={form.role}
                    onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                    placeholder="e.g. Facilities Director"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Quote *</label>
                  <textarea
                    className="form-textarea"
                    value={form.quote}
                    onChange={e => setForm(f => ({ ...f, quote: e.target.value }))}
                    required
                    rows={3}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Rating</label>
                  <div className="star-rating">
                    {[1, 2, 3, 4, 5].map(n => (
                      <span
                        key={n}
                        className={`star-rating__star ${n <= form.rating ? 'star-rating__star--active' : ''}`}
                        onClick={() => setForm(f => ({ ...f, rating: n }))}
                      >
                        ★
                      </span>
                    ))}
                  </div>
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
                  {editingId ? 'Save Changes' : 'Add Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
