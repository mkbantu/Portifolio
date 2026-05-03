import { AcademicCapIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function About({ about }) {
  const bio = about?.bio || '';
  const education = about?.education || '';
  const location = about?.location || '';

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            About{' '}
            <span className="text-blue border-b-2 border-blue pb-1">Me</span>
          </h2>
          <p className="text-gray-400 text-lg">Get to know me better</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — Bio */}
          <div>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">{bio}</p>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 bg-dark-card border border-dark-border rounded-lg px-4 py-3">
                <AcademicCapIcon className="w-5 h-5 text-blue mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{education}</span>
              </div>
              <div className="flex items-center gap-3 bg-dark-card border border-dark-border rounded-lg px-4 py-3">
                <MapPinIcon className="w-5 h-5 text-blue flex-shrink-0" />
                <span className="text-gray-300 text-sm">{location}</span>
              </div>
            </div>
          </div>

          {/* Right — Code Block */}
          <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden shadow-2xl">
            {/* Code editor header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-dark border-b border-dark-border">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-2 text-gray-500 text-xs font-mono">about_me.js</span>
            </div>
            {/* Code content */}
            <div className="p-6 font-mono text-sm leading-loose overflow-x-auto">
              <p>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-blue-light">developer</span>{' '}
                <span className="text-gray-400">=</span>{' '}
                <span className="text-yellow-400">{'{'}</span>
              </p>
              <div className="ml-4">
                <p>
                  <span className="text-green-400">name</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-orange-300">&quot;Mukundabantu Mohammed&quot;</span>
                  <span className="text-gray-400">,</span>
                </p>
                <p>
                  <span className="text-green-400">alias</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-orange-300">&quot;mkbantu&quot;</span>
                  <span className="text-gray-400">,</span>
                </p>
                <p>
                  <span className="text-green-400">role</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-orange-300">&quot;CE Student &amp; Developer&quot;</span>
                  <span className="text-gray-400">,</span>
                </p>
                <p>
                  <span className="text-green-400">university</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-orange-300">&quot;Univ. of Rwanda&quot;</span>
                  <span className="text-gray-400">,</span>
                </p>
                <p>
                  <span className="text-green-400">location</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-orange-300">&quot;{location}&quot;</span>
                  <span className="text-gray-400">,</span>
                </p>
                <p>
                  <span className="text-green-400">passion</span>
                  <span className="text-gray-400">: [</span>
                </p>
                <div className="ml-4">
                  <p><span className="text-orange-300">&quot;IoT&quot;</span><span className="text-gray-400">,</span></p>
                  <p><span className="text-orange-300">&quot;Full-Stack Dev&quot;</span><span className="text-gray-400">,</span></p>
                  <p><span className="text-orange-300">&quot;Embedded Systems&quot;</span></p>
                </div>
                <p><span className="text-gray-400">],</span></p>
                <p>
                  <span className="text-green-400">status</span>
                  <span className="text-gray-400">: </span>
                  <span className="text-green-300">true</span>
                  <span className="text-gray-400"> // open to opportunities</span>
                </p>
              </div>
              <p><span className="text-yellow-400">{'}'}</span><span className="text-gray-400">;</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
