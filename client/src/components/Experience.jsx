import { useNavigate } from 'react-router-dom';
import { MapPinIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const typeColors = {
  'Internship': 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Full-time': 'bg-green-500/10 text-green-400 border-green-500/20',
  'Part-time': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  'Freelance': 'bg-blue/10 text-blue border-blue/20',
};

export default function Experience({ experiences }) {
  const navigate = useNavigate();
  if (!experiences || experiences.length === 0) return null;

  return (
    <section id="experience" className="py-24 bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Work{' '}
            <span className="text-blue border-b-2 border-blue pb-1">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg">My professional journey</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-dark-border hidden md:block" />

          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp._id} className="relative md:pl-20">
                {/* Timeline dot */}
                <div className="absolute left-6 top-8 w-4 h-4 rounded-full border-2 border-blue bg-dark hidden md:block" />

                <div
                  onClick={() => navigate(`/experience/${exp._id}`)}
                  className="bg-dark-card border border-dark-border hover:border-blue/40 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue/5 group"
                >
                  <div className="flex items-start gap-4">
                    {/* Logo */}
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-dark-border bg-dark flex items-center justify-center flex-shrink-0">
                      {exp.logo ? (
                        <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain p-1" />
                      ) : (
                        <span className="text-lg font-black text-white/30">{exp.company?.[0]}</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${typeColors[exp.type] || typeColors['Full-time']}`}>
                          {exp.type}
                        </span>
                        {exp.current && (
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                            Current
                          </span>
                        )}
                      </div>

                      <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                      <p className="text-blue font-medium">{exp.company}</p>

                      <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
                        {exp.duration && <span>{exp.duration}</span>}
                        {exp.location && (
                          <span className="flex items-center gap-1">
                            <MapPinIcon className="w-3 h-3" />{exp.location}
                          </span>
                        )}
                      </div>

                      {exp.description && (
                        <p className="text-gray-400 text-sm mt-3 line-clamp-2">{exp.description}</p>
                      )}

                      {exp.skills && exp.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {exp.skills.slice(0, 4).map((s, i) => (
                            <span key={i} className="text-xs bg-dark border border-dark-border text-gray-400 px-2 py-0.5 rounded">{s}</span>
                          ))}
                          {exp.skills.length > 4 && <span className="text-xs text-gray-500">+{exp.skills.length - 4}</span>}
                        </div>
                      )}
                    </div>

                    <ArrowRightIcon className="w-5 h-5 text-gray-600 group-hover:text-blue group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
