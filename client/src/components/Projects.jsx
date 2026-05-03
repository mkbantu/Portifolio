import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';

function GithubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function ProjectCard({ project, featured }) {
  const gradients = [
    'from-blue/20 to-purple-500/20',
    'from-green-500/20 to-blue/20',
    'from-orange-500/20 to-red-500/20',
    'from-pink-500/20 to-purple-500/20'
  ];
  const gradient = gradients[Math.floor(Math.random() * gradients.length)];

  return (
    <div
      className={`bg-dark-card border border-dark-border rounded-xl overflow-hidden hover:border-blue/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue/10 flex flex-col ${
        featured ? 'ring-1 ring-blue/30' : ''
      }`}
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
            <div className="text-4xl opacity-50">
              {project.title?.[0] || '?'}
            </div>
          </div>
        )}
        {featured && (
          <div className="absolute top-3 right-3 bg-blue text-white text-xs font-bold px-2 py-1 rounded-full">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

        {/* Tech Stack */}
        {project.techStack && project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="text-xs bg-dark border border-dark-border text-blue-light px-2.5 py-1 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto">
          {project.githubUrl && (
            <a
              href={project.githubUrl.startsWith('http') ? project.githubUrl : `https://${project.githubUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white border border-dark-border hover:border-blue/50 rounded-lg px-3 py-2 transition-all duration-200"
            >
              <GithubIcon />
              Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl.startsWith('http') ? project.liveUrl : `https://${project.liveUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-white bg-blue hover:bg-blue-hover rounded-lg px-3 py-2 transition-all duration-200"
            >
              <ArrowTopRightOnSquareIcon className="w-4 h-4" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects({ projects }) {
  if (!projects || projects.length === 0) return null;

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            My{' '}
            <span className="text-blue border-b-2 border-blue pb-1">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg">Things I&apos;ve built</p>
        </div>

        {/* Featured Projects */}
        {featured.length > 0 && (
          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-4">
              Featured
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featured.map((project) => (
                <ProjectCard key={project._id} project={project} featured={true} />
              ))}
            </div>
          </div>
        )}

        {/* Other Projects */}
        {rest.length > 0 && (
          <div>
            {featured.length > 0 && (
              <h3 className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-4 mt-8">
                Other Projects
              </h3>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((project) => (
                <ProjectCard key={project._id} project={project} featured={false} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
