import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  const [content, setContent] = useState(null);
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contentRes, projectsRes, expRes] = await Promise.all([
          api.get('/content'),
          api.get('/projects'),
          api.get('/experiences')
        ]);
        const data = contentRes.data;
        setContent(data);
        setProjects(projectsRes.data);
        setExperiences(expRes.data);
        if (data?.favicon) {
          let link = document.querySelector("link[rel~='icon']");
          if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
          link.href = data.favicon;
        }
      } catch (err) {
        toast.error('Failed to load portfolio data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      <Navbar />
      <Hero hero={content?.hero} social={content?.social} />
      <About about={content?.about} />
      <Experience experiences={experiences} />
      <Skills skills={content?.skills} />
      <Projects projects={projects} />
      <Contact social={content?.social} />
      <Footer social={content?.social} />
    </div>
  );
}
