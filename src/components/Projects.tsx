import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'MK Jain Industries',
    description: 'Scalable full-stack business website with React.js frontend and Node.js/Express.js backend, serving 100+ product listings with dynamic filtering, WhatsApp Business API integration, and fully responsive UI/UX across all devices.',
    image: '/mk.png',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    github: 'https://github.com/ShrivastavAbhishek2004/MK-Jain-Website',
    demo: 'https://mkjainindustries.com/'
  },
  {
    title: 'Arogya AI',
    description: 'Healthcare chatbot using a RAG pipeline with LangChain and FAISS vector database to retrieve contextually accurate medical information, improving response relevance by 35% over keyword-based retrieval.',
    image: '/download.jpeg',
    tags: ['Python', 'LangChain', 'FAISS', 'RAG', 'LLM Integration'],
    github: 'https://github.com/ShrivastavAbhishek2004/ArogyaAI',
    demo: ''
  }
];

function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl font-poppins font-bold text-center mb-12">Featured Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <motion.div
                key={project.title}
                className="bg-white dark:bg-dark rounded-xl overflow-hidden shadow-lg"
                whileHover={{ y: -5 }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 dark:bg-dark/50 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-600 dark:text-gray-300 hover:text-primary"
                    >
                      <Github className="w-5 h-5 mr-1" />
                      Code
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-600 dark:text-gray-300 hover:text-primary"
                      >
                        <ExternalLink className="w-5 h-5 mr-1" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;