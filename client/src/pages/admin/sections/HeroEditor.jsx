import { useState } from 'react';
import { PhotoIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../../../api/axios';

function applyFavicon(url) {
  let link = document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = url;
}

export default function HeroEditor({ content, onUpdate }) {
  const [heroForm, setHeroForm] = useState({
    name: content?.hero?.name || '',
    tagline: content?.hero?.tagline || '',
    subTagline: content?.hero?.subTagline || '',
    resumeUrl: content?.hero?.resumeUrl || ''
  });
  const [socialForm, setSocialForm] = useState({
    github: content?.social?.github || '',
    linkedin: content?.social?.linkedin || '',
    instagram: content?.social?.instagram || '',
    youtube: content?.social?.youtube || '',
    whatsapp: content?.social?.whatsapp || '',
    email: content?.social?.email || ''
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(content?.hero?.photo || '');
  const [faviconFile, setFaviconFile] = useState(null);
  const [faviconPreview, setFaviconPreview] = useState(content?.favicon || '');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadingFavicon, setUploadingFavicon] = useState(false);

  const handleHeroChange = (e) => {
    setHeroForm({ ...heroForm, [e.target.name]: e.target.value });
  };

  const handleSocialChange = (e) => {
    setSocialForm({ ...socialForm, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleFaviconChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFaviconFile(file);
      setFaviconPreview(URL.createObjectURL(file));
    }
  };

  const handleFaviconUpload = async () => {
    if (!faviconFile) { toast.error('Please select a favicon file first.'); return; }
    setUploadingFavicon(true);
    try {
      const formData = new FormData();
      formData.append('favicon', faviconFile);
      const res = await api.post('/content/favicon', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      applyFavicon(res.data.favicon);
      toast.success('Favicon updated!');
      setFaviconFile(null);
      if (onUpdate) onUpdate(res.data.content);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload favicon.');
    } finally {
      setUploadingFavicon(false);
    }
  };

  const handlePhotoUpload = async () => {
    if (!photoFile) {
      toast.error('Please select a photo first.');
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('photo', photoFile);
      const res = await api.post('/content/hero/photo', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Photo uploaded successfully!');
      setPhotoFile(null);
      if (onUpdate) onUpdate(res.data.content);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload photo.');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveHero = async () => {
    setSaving(true);
    try {
      const res = await api.put('/content/hero', heroForm);
      toast.success('Hero section saved!');
      if (onUpdate) onUpdate(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save hero.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSocial = async () => {
    setSaving(true);
    try {
      const res = await api.put('/content/social', socialForm);
      toast.success('Social links saved!');
      if (onUpdate) onUpdate(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save social links.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-white">Hero Section</h2>

      {/* Photo Upload */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Profile Photo</h3>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-dark-border bg-dark flex items-center justify-center flex-shrink-0">
            {photoPreview ? (
              <img src={photoPreview} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <PhotoIcon className="w-10 h-10 text-gray-600" />
            )}
          </div>
          <div className="flex-1">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue/10 file:text-blue hover:file:bg-blue/20 cursor-pointer mb-3"
            />
            <button
              onClick={handlePhotoUpload}
              disabled={uploading || !photoFile}
              className="btn-primary text-sm py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? 'Uploading...' : 'Upload Photo'}
            </button>
          </div>
        </div>
      </div>

      {/* Favicon Upload */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-1">Favicon</h3>
        <p className="text-gray-500 text-sm mb-4">The small icon shown in browser tabs. Use a square image (PNG, ICO) — 32×32 or 64×64 px recommended.</p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-dark-border bg-dark flex items-center justify-center flex-shrink-0">
            {faviconPreview ? (
              <img src={faviconPreview} alt="Favicon" className="w-full h-full object-contain p-1" />
            ) : (
              <span className="text-2xl">🌐</span>
            )}
          </div>
          <div className="flex-1">
            <input
              type="file"
              accept="image/png,image/x-icon,image/jpeg,image/svg+xml,image/webp"
              onChange={handleFaviconChange}
              className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue/10 file:text-blue hover:file:bg-blue/20 cursor-pointer mb-3"
            />
            <button
              onClick={handleFaviconUpload}
              disabled={uploadingFavicon || !faviconFile}
              className="btn-primary text-sm py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploadingFavicon ? 'Uploading...' : 'Upload Favicon'}
            </button>
          </div>
        </div>
      </div>

      {/* Hero Text */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Hero Text</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Name</label>
            <input
              type="text"
              name="name"
              value={heroForm.name}
              onChange={handleHeroChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Tagline</label>
            <input
              type="text"
              name="tagline"
              value={heroForm.tagline}
              onChange={handleHeroChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Sub Tagline</label>
            <input
              type="text"
              name="subTagline"
              value={heroForm.subTagline}
              onChange={handleHeroChange}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Resume URL</label>
            <input
              type="url"
              name="resumeUrl"
              value={heroForm.resumeUrl}
              onChange={handleHeroChange}
              placeholder="https://drive.google.com/..."
              className="input-field"
            />
          </div>
          <button
            onClick={handleSaveHero}
            disabled={saving}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save Hero'}
          </button>
        </div>
      </div>

      {/* Social Links */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Social Links</h3>
        <div className="space-y-4">
          {[
            { key: 'github', label: 'GitHub URL' },
            { key: 'linkedin', label: 'LinkedIn URL' },
            { key: 'instagram', label: 'Instagram URL' },
            { key: 'youtube', label: 'YouTube URL' },
            { key: 'whatsapp', label: 'WhatsApp Number' },
            { key: 'email', label: 'Email Address' }
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">{label}</label>
              <input
                type="text"
                name={key}
                value={socialForm[key]}
                onChange={handleSocialChange}
                className="input-field"
              />
            </div>
          ))}
          <button
            onClick={handleSaveSocial}
            disabled={saving}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save Social Links'}
          </button>
        </div>
      </div>
    </div>
  );
}
