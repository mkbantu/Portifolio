import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeftIcon, ArrowTopRightOnSquareIcon, CodeBracketIcon, CalendarIcon, ClockIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Navbar from '../components/Navbar';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(null);

  useEffect(() => {
    api.get(`/projects/${id}`)
      .then(res => { setProject(res.data); setActiveImg(res.data.image || null); })
      .catch(() => { toast.error('Project not found.'); navigate('/'); })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-blue border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!project) return null;

  const allImages = [project.image, ...(project.screenshots || [])].filter(Boolean);

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">

        {/* Back */}
        <Link to="/#projects" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 group">
          <ArrowLeftIcon className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              {project.featured && (
                <span className="text-xs bg-blue/10 text-blue border border-blue/20 px-3 py-1 rounded-full font-semibold mb-3 inline-block">Featured Project</span>
              )}
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">{project.title}</h1>
            </div>
            <div className="flex gap-3 flex-wrap">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-dark-border hover:border-blue/50 text-gray-300 hover:text-white px-4 py-2 rounded-lg text-sm transition-all">
                  <CodeBracketIcon className="w-4 h-4" /> GitHub
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue hover:bg-blue-hover text-white px-4 py-2 rounded-lg text-sm transition-all font-semibold">
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" /> Live Demo
                </a>
              )}
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-sm text-gray-400">
            {project.duration && (
              <span className="flex items-center gap-1.5"><ClockIcon className="w-4 h-4" />{project.duration}</span>
            )}
            {project.createdAt && (
              <span className="flex items-center gap-1.5"><CalendarIcon className="w-4 h-4" />{new Date(project.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
            )}
          </div>
        </div>

        {/* Image Gallery */}
        {allImages.length > 0 && (
          <div className="mb-10">
            <div className="rounded-2xl overflow-hidden border border-dark-border bg-dark-card aspect-video flex items-center justify-center mb-3">
              {activeImg ? (
                <img src={activeImg} alt={project.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue/20 to-purple-500/20 flex items-center justify-center">
                  <span className="text-5xl font-black text-white/10">{project.title?.[0]}</span>
                </div>
              )}
            </div>
            {allImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {allImages.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(img)}
                    className={`flex-shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all ${activeImg === img ? 'border-blue' : 'border-dark-border hover:border-blue/50'}`}>
                    <img src={img} alt={`Screenshot ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <h2 className="text-lg font-bold text-white mb-3">About this project</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                {project.detailedDescription || project.description}
              </p>
            </div>

            {/* Challenges */}
            {project.challenges && (
              <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-3">Challenges</h2>
                <p className="text-gray-300 leading-relaxed whitespace-pre-line">{project.challenges}</p>
              </div>
            )}

            {/* Outcomes */}
            {project.outcomes && (
              <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
                <h2 className="text-lg font-bold text-white mb-3">Outcomes</h2>
                <p className="text-gray-300 leading-relaxed whitespace-pre-line">{project.outcomes}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tech Stack */}
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {(project.techStack || []).map((t, i) => (
                  <span key={i} className="bg-dark border border-dark-border text-blue-light text-sm px-3 py-1 rounded-lg">{t}</span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6 space-y-3">
              <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Links</h2>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue hover:text-blue-light text-sm transition-colors">
                  <ArrowTopRightOnSquareIcon className="w-4 h-4" /> Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors">
                  <CodeBracketIcon className="w-4 h-4" /> Source Code
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
