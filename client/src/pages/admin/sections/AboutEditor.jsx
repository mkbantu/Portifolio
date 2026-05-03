import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../../api/axios';

export default function AboutEditor({ content, onUpdate }) {
  const [form, setForm] = useState({
    bio: content?.about?.bio || '',
    education: content?.about?.education || '',
    location: content?.about?.location || ''
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.put('/content/about', form);
      toast.success('About section saved!');
      if (onUpdate) onUpdate(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save about section.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">About Section</h2>

      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">
              Bio
            </label>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              rows={6}
              className="input-field resize-none"
              placeholder="Write your bio..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">
              Education
            </label>
            <input
              type="text"
              name="education"
              value={form.education}
              onChange={handleChange}
              className="input-field"
              placeholder="Degree — University"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={form.location}
              onChange={handleChange}
              className="input-field"
              placeholder="City, Country"
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save About'}
          </button>
        </div>
      </div>
    </div>
  );
}
