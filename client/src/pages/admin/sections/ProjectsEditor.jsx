import { useState } from 'react';
import {
  PlusIcon,
  TrashIcon,
  PencilIcon,
  XMarkIcon,
  CheckIcon,
  PhotoIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../../../api/axios';

const emptyForm = {
  title: '',
  description: '',
  techStack: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
  order: 0
};

function ProjectForm({ initial, onClose, onSaved, editing }) {
  const [form, setForm] = useState(
    editing
      ? {
          ...initial,
          techStack: Array.isArray(initial.techStack)
            ? initial.techStack.join(', ')
            : initial.techStack || ''
        }
      : { ...emptyForm }
  );
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(editing ? initial?.image || '' : '');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title) {
      toast.error('Project title is required.');
      return;
    }
    setSaving(true);
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === 'techStack') {
          formData.append(key, value);
        } else {
          formData.append(key, value);
        }
      });
      if (imageFile) {
        formData.append('image', imageFile);
      }

      let res;
      if (editing) {
        res = await api.put(`/projects/${initial._id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Project updated!');
      } else {
        res = await api.post('/projects', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Project created!');
      }
      onSaved(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-dark-card border border-dark-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <h3 className="text-lg font-bold text-white">
            {editing ? 'Edit Project' : 'Add New Project'}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Title *</label>
            <input type="text" name="title" value={form.title} onChange={handleChange} className="input-field" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="input-field resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Tech Stack (comma-separated)</label>
            <input type="text" name="techStack" value={form.techStack} onChange={handleChange} placeholder="React, Node.js, MongoDB" className="input-field" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Live URL</label>
              <input type="text" name="liveUrl" value={form.liveUrl} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">GitHub URL</label>
              <input type="text" name="githubUrl" value={form.githubUrl} onChange={handleChange} className="input-field" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-1.5">Order</label>
              <input type="number" name="order" value={form.order} onChange={handleChange} className="input-field" min={0} />
            </div>
            <div className="flex items-end pb-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={form.featured}
                  onChange={handleChange}
                  className="w-4 h-4 accent-blue-500"
                />
                <span className="text-gray-300 text-sm font-medium">Featured project</span>
              </label>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Project Image</label>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden border border-dark-border bg-dark flex items-center justify-center flex-shrink-0">
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <PhotoIcon className="w-7 h-7 text-gray-600" />
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="text-sm text-gray-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:bg-blue/10 file:text-blue hover:file:bg-blue/20 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
              <CheckIcon className="w-4 h-4" />
              {saving ? 'Saving...' : editing ? 'Update' : 'Create'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ProjectsEditor({ projects: initialProjects, onProjectsChange }) {
  const [projects, setProjects] = useState(initialProjects || []);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const handleSaved = (project) => {
    let updated;
    if (editingProject) {
      updated = projects.map((p) => (p._id === project._id ? project : p));
    } else {
      updated = [...projects, project];
    }
    setProjects(updated);
    if (onProjectsChange) onProjectsChange(updated);
    setShowForm(false);
    setEditingProject(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.delete(`/projects/${id}`);
      const updated = projects.filter((p) => p._id !== id);
      setProjects(updated);
      if (onProjectsChange) onProjectsChange(updated);
      toast.success('Project deleted.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete project.');
    }
  };

  const openEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingProject(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Projects</h2>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          <PlusIcon className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-4">
        {projects.length === 0 ? (
          <div className="bg-dark-card border border-dark-border rounded-xl p-12 text-center">
            <p className="text-gray-500">No projects yet. Add your first project!</p>
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project._id}
              className="bg-dark-card border border-dark-border rounded-xl p-5 flex items-start gap-4"
            >
              {/* Image thumbnail */}
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-dark border border-dark-border flex-shrink-0">
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl text-gray-600">
                    {project.title?.[0] || '?'}
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-white font-semibold text-sm truncate">{project.title}</h3>
                  {project.featured && (
                    <span className="text-xs bg-blue/10 text-blue border border-blue/20 px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-xs line-clamp-2 mb-2">{project.description}</p>
                <div className="flex flex-wrap gap-1">
                  {(project.techStack || []).slice(0, 4).map((t, i) => (
                    <span key={i} className="text-xs bg-dark border border-dark-border text-blue-light px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                  {project.techStack?.length > 4 && (
                    <span className="text-xs text-gray-500">+{project.techStack.length - 4}</span>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => openEdit(project)}
                  className="p-2 text-gray-400 hover:text-blue hover:bg-blue/10 rounded-lg transition-colors"
                  title="Edit"
                >
                  <PencilIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(project._id)}
                  className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  title="Delete"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Form Modal */}
      {showForm && (
        <ProjectForm
          initial={editingProject}
          editing={Boolean(editingProject)}
          onClose={closeForm}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
