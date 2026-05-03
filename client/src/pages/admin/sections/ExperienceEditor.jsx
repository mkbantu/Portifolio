import { useState, useEffect } from 'react';
import { PlusIcon, TrashIcon, PencilIcon, XMarkIcon, CheckIcon, BriefcaseIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../../../api/axios';

const emptyForm = {
  company: '', role: '', type: 'Internship', duration: '', location: '',
  current: false, description: '', detailedDescription: '', skills: '', highlights: '', order: 0
};

const types = ['Internship', 'Full-time', 'Part-time', 'Freelance'];

function ExpForm({ initial, editing, onClose, onSaved }) {
  const [form, setForm] = useState(editing ? {
    ...initial,
    skills: Array.isArray(initial.skills) ? initial.skills.join(', ') : '',
    highlights: Array.isArray(initial.highlights) ? initial.highlights.join('\n') : ''
  } : { ...emptyForm });
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(editing ? initial?.logo || '' : '');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) { setLogoFile(file); setLogoPreview(URL.createObjectURL(file)); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.company || !form.role) { toast.error('Company and role are required.'); return; }
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (logoFile) fd.append('logo', logoFile);
      let res;
      if (editing) {
        res = await api.put(`/experiences/${initial._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Experience updated!');
      } else {
        res = await api.post('/experiences', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        toast.success('Experience added!');
      }
      onSaved(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-dark-card border border-dark-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <h3 className="text-lg font-bold text-white">{editing ? 'Edit Experience' : 'Add Experience'}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors"><XMarkIcon className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Company *</label>
              <input name="company" value={form.company} onChange={handleChange} className="input-field" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Role / Title *</label>
              <input name="role" value={form.role} onChange={handleChange} className="input-field" required />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Type</label>
              <select name="type" value={form.type} onChange={handleChange} className="input-field">
                {types.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Duration</label>
              <input name="duration" value={form.duration} onChange={handleChange} placeholder="Jan 2024 - Mar 2024" className="input-field" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Location</label>
              <input name="location" value={form.location} onChange={handleChange} placeholder="Remote / Kigali, Rwanda" className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Order</label>
              <input type="number" name="order" value={form.order} onChange={handleChange} className="input-field" min={0} />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input type="checkbox" name="current" checked={form.current} onChange={handleChange} className="w-4 h-4 accent-blue-500" id="current" />
            <label htmlFor="current" className="text-sm text-gray-300 cursor-pointer">Currently working here</label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Short Description (for card)</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={2} className="input-field resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Detailed Description (for detail page)</label>
            <textarea name="detailedDescription" value={form.detailedDescription} onChange={handleChange} rows={4} className="input-field resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Skills (comma-separated)</label>
            <input name="skills" value={form.skills} onChange={handleChange} placeholder="C++, React, Node.js" className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Key Achievements (one per line)</label>
            <textarea name="highlights" value={form.highlights} onChange={handleChange} rows={4} placeholder={"Built a school management system\nImplemented data structures"} className="input-field resize-none" />
          </div>
          {/* Logo */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Company Logo</label>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl border border-dark-border bg-dark flex items-center justify-center flex-shrink-0 overflow-hidden">
                {logoPreview ? <img src={logoPreview} alt="Logo" className="w-full h-full object-contain p-1" /> : <BriefcaseIcon className="w-6 h-6 text-gray-600" />}
              </div>
              <input type="file" accept="image/*" onChange={handleLogoChange}
                className="text-sm text-gray-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-blue/10 file:text-blue hover:file:bg-blue/20 cursor-pointer" />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
              <CheckIcon className="w-4 h-4" />{saving ? 'Saving...' : editing ? 'Update' : 'Add'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ExperienceEditor() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    api.get('/experiences')
      .then(res => setExperiences(res.data))
      .catch(() => toast.error('Failed to load experiences.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSaved = (exp) => {
    if (editing) {
      setExperiences(prev => prev.map(e => e._id === exp._id ? exp : e));
    } else {
      setExperiences(prev => [...prev, exp]);
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this experience?')) return;
    try {
      await api.delete(`/experiences/${id}`);
      setExperiences(prev => prev.filter(e => e._id !== id));
      toast.success('Deleted.');
    } catch { toast.error('Failed to delete.'); }
  };

  if (loading) return <div className="flex items-center justify-center h-40"><div className="w-8 h-8 border-4 border-blue border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Experience</h2>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary">
          <PlusIcon className="w-4 h-4" /> Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {experiences.length === 0 ? (
          <div className="bg-dark-card border border-dark-border rounded-xl p-12 text-center">
            <p className="text-gray-500">No experience entries yet. Add your first one!</p>
          </div>
        ) : (
          experiences.map(exp => (
            <div key={exp._id} className="bg-dark-card border border-dark-border rounded-xl p-5 flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl border border-dark-border bg-dark flex items-center justify-center flex-shrink-0 overflow-hidden">
                {exp.logo ? <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain p-1" /> : <span className="font-black text-white/30">{exp.company?.[0]}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold">{exp.role}</h3>
                <p className="text-blue text-sm">{exp.company}</p>
                <p className="text-gray-500 text-xs mt-0.5">{exp.duration} {exp.location && `· ${exp.location}`}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => { setEditing(exp); setShowForm(true); }}
                  className="p-2 text-gray-400 hover:text-blue hover:bg-blue/10 rounded-lg transition-colors">
                  <PencilIcon className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(exp._id)}
                  className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showForm && (
        <ExpForm
          initial={editing}
          editing={Boolean(editing)}
          onClose={() => { setShowForm(false); setEditing(null); }}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
