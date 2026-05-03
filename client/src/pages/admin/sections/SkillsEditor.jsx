import { useState } from 'react';
import { PlusIcon, TrashIcon, CheckIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../../../api/axios';

const levels = ['Beginner', 'Intermediate', 'Advanced'];
const categories = ['Frontend', 'Backend', 'Embedded', 'Tools'];

const levelColors = {
  Advanced: 'bg-green-500',
  Intermediate: 'bg-yellow-500',
  Beginner: 'bg-blue'
};

export default function SkillsEditor({ content, onUpdate }) {
  const [skills, setSkills] = useState(content?.skills || []);
  const [newSkill, setNewSkill] = useState({ name: '', level: 'Intermediate', category: 'Frontend' });
  const [saving, setSaving] = useState(false);

  const handleAddSkill = () => {
    if (!newSkill.name.trim()) {
      toast.error('Skill name is required.');
      return;
    }
    const updated = [...skills, { ...newSkill, name: newSkill.name.trim() }];
    setSkills(updated);
    setNewSkill({ name: '', level: 'Intermediate', category: 'Frontend' });
  };

  const handleDeleteSkill = (index) => {
    const updated = skills.filter((_, i) => i !== index);
    setSkills(updated);
  };

  const handleSkillChange = (index, field, value) => {
    const updated = skills.map((s, i) => (i === index ? { ...s, [field]: value } : s));
    setSkills(updated);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await api.put('/content/skills', { skills });
      toast.success('Skills saved!');
      if (onUpdate) onUpdate(res.data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save skills.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Skills</h2>
        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <CheckIcon className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save All Skills'}
        </button>
      </div>

      {/* Add New Skill */}
      <div className="bg-dark-card border border-dark-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Add New Skill</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Skill Name</label>
            <input
              type="text"
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
              placeholder="e.g. TypeScript"
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Level</label>
            <select
              value={newSkill.level}
              onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
              className="input-field"
            >
              {levels.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1.5">Category</label>
            <select
              value={newSkill.category}
              onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
              className="input-field"
            >
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <button
          onClick={handleAddSkill}
          className="btn-secondary mt-4"
        >
          <PlusIcon className="w-4 h-4" />
          Add Skill
        </button>
      </div>

      {/* Skills List */}
      <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-dark-border">
          <h3 className="text-lg font-semibold text-white">
            All Skills
            <span className="ml-2 text-sm text-gray-500 font-normal">({skills.length})</span>
          </h3>
        </div>
        <div className="divide-y divide-dark-border">
          {skills.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No skills yet. Add some above.</p>
          ) : (
            skills.map((skill, index) => (
              <div key={index} className="flex items-center gap-4 px-6 py-3 hover:bg-dark/30 transition-colors">
                <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${levelColors[skill.level] || 'bg-gray-500'}`} />

                <input
                  type="text"
                  value={skill.name}
                  onChange={(e) => handleSkillChange(index, 'name', e.target.value)}
                  className="flex-1 bg-transparent text-white text-sm border-b border-transparent hover:border-dark-border focus:border-blue outline-none py-1 transition-colors"
                />

                <select
                  value={skill.level}
                  onChange={(e) => handleSkillChange(index, 'level', e.target.value)}
                  className="bg-dark border border-dark-border text-gray-300 text-xs rounded px-2 py-1 focus:outline-none focus:border-blue"
                >
                  {levels.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>

                <select
                  value={skill.category}
                  onChange={(e) => handleSkillChange(index, 'category', e.target.value)}
                  className="bg-dark border border-dark-border text-gray-300 text-xs rounded px-2 py-1 focus:outline-none focus:border-blue"
                >
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>

                <button
                  onClick={() => handleDeleteSkill(index)}
                  className="text-gray-600 hover:text-red-400 transition-colors p-1"
                  title="Delete skill"
                >
                  <TrashIcon className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
