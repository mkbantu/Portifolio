import { useState } from 'react';
import { KeyIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../../../api/axios';

export default function SettingsEditor() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [show, setShow] = useState({ current: false, new: false, confirm: false });
  const [saving, setSaving] = useState(false);

  const toggle = (field) => setShow(s => ({ ...s, [field]: !s[field] }));

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }
    setSaving(true);
    try {
      await api.put('/auth/password', {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword
      });
      toast.success('Password updated successfully!');
      setForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-lg">
      <h2 className="text-2xl font-bold text-white">Settings</h2>

      <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 rounded-lg bg-blue/10 flex items-center justify-center">
            <KeyIcon className="w-5 h-5 text-blue" />
          </div>
          <h3 className="text-white font-semibold text-lg">Change Password</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { field: 'current', name: 'currentPassword', label: 'Current Password' },
            { field: 'new', name: 'newPassword', label: 'New Password' },
            { field: 'confirm', name: 'confirmPassword', label: 'Confirm New Password' }
          ].map(({ field, name, label }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">{label}</label>
              <div className="relative">
                <input
                  type={show[field] ? 'text' : 'password'}
                  name={name}
                  value={form[name]}
                  onChange={handleChange}
                  required
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  onClick={() => toggle(field)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                  {show[field] ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}

          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50 mt-2">
            {saving ? 'Saving...' : 'Update Password'}
          </button>
        </form>
      </div>
    </div>
  );
}
