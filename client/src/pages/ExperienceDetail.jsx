import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, MapPinIcon, CalendarIcon, BriefcaseIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Navbar from '../components/Navbar';

export default function ExperienceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [exp, setExp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/experiences/${id}`)
      .then(res => setExp(res.data))
      .catch(() => { toast.error('Experience not found.'); navigate('/'); })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!exp) return null;

  const typeColors = {
    'Internship': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    'Full-time': 'bg-green-500/10 text-green-400 border-green-500/20',
    'Part-time': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    'Freelance': 'bg-blue/10 text-blue border-blue/20',
  };

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">

        {/* Back */}
        <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
          <ArrowLeftIcon className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        {/* Header Card */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-8 mb-8">
          <div className="flex items-start gap-6">
            {/* Logo */}
            <div className="w-16 h-16 rounded-xl overflow-hidden border border-dark-border bg-dark flex items-center justify-center flex-shrink-0">
              {exp.logo ? (
                <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain p-1" />
              ) : (
                <span className="text-2xl font-black text-white/20">{exp.company?.[0]}</span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${typeColors[exp.type] || typeColors['Full-time']}`}>
                  {exp.type}
                </span>
                {exp.current && (
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                    Current
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{exp.role}</h1>
              <p className="text-blue text-lg font-semibold mt-1">{exp.company}</p>

              <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-400">
                {exp.duration && (
                  <span className="flex items-center gap-1.5"><CalendarIcon className="w-4 h-4" />{exp.duration}</span>
                )}
                {exp.location && (
                  <span className="flex items-center gap-1.5"><MapPinIcon className="w-4 h-4" />{exp.location}</span>
                )}
                {exp.type && (
                  <span className="flex items-center gap-1.5"><BriefcaseIcon className="w-4 h-4" />{exp.type}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-3">About this role</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {exp.detailedDescription || exp.description}
              </p>
            </div>

            {/* Highlights */}
            {exp.highlights && exp.highlights.length > 0 && (
              <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-4">Key Achievements</h2>
                <ul className="space-y-3">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircleIcon className="w-5 h-5 text-blue flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Skills Used */}
            {exp.skills && exp.skills.length > 0 && (
              <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
                <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Skills Used</h2>
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((s, i) => (
                    <span key={i} className="bg-dark border border-dark-border text-blue-light text-sm px-3 py-1 rounded-lg">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
