import React, { useState } from 'react';
import { ChevronRight, Layers, Code, Microscope } from 'lucide-react';
import { Badge } from './components/ui/badge';
import { projectsData } from './data/mock';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(projectsData[0].id);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Research':
        return <Microscope className="w-5 h-5" />;
      case 'Course Project':
        return <Code className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  const activeProjectData = projectsData.find((p) => p.id === activeProject);

  return (
    <section id="research" className="py-24 bg-[#AFDDE5]/10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-[#0FA4AF] mb-3">My Work</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-[#003135]">
            Research Projects
          </h2>
          <div className="w-16 h-px bg-[#0FA4AF] mx-auto mt-6" />
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Project List */}
          <div className="lg:col-span-2 space-y-4">
            {projectsData.map((project) => (
              <button
                key={project.id}
                onClick={() => setActiveProject(project.id)}
                className={`w-full text-left p-6 rounded-lg transition-all duration-300 ${
                  activeProject === project.id
                    ? 'bg-[#003135] text-white shadow-xl'
                    : 'bg-white hover:bg-[#AFDDE5]/30 text-[#003135]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span
                        className={`${
                          activeProject === project.id ? 'text-[#AFDDE5]' : 'text-[#0FA4AF]'
                        }`}
                      >
                        {getCategoryIcon(project.category)}
                      </span>
                      <span
                        className={`text-xs uppercase tracking-wider ${
                          activeProject === project.id ? 'text-[#AFDDE5]/70' : 'text-[#024950]/60'
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>
                    <h3 className="font-medium mb-1">{project.title}</h3>
                    <p
                      className={`text-sm ${
                        activeProject === project.id ? 'text-[#AFDDE5]/70' : 'text-[#024950]/60'
                      }`}
                    >
                      {project.period}
                    </p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 flex-shrink-0 transition-transform ${
                      activeProject === project.id ? 'rotate-90 text-[#0FA4AF]' : 'text-[#024950]/40'
                    }`}
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Project Details */}
          <div className="lg:col-span-3">
            {activeProjectData && (
              <div className="bg-white rounded-lg p-8 shadow-sm h-full border border-[#AFDDE5]/30">
                <div className="mb-6">
                  <Badge variant="outline" className="mb-4 border-[#0FA4AF] text-[#0FA4AF]">
                    {activeProjectData.category}
                  </Badge>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#003135] mb-4">
                    {activeProjectData.title}
                  </h3>
                  <p className="text-[#024950]/60 mb-2">{activeProjectData.period}</p>
                </div>

                <p className="text-[#024950] leading-relaxed mb-6">
                  {activeProjectData.description}
                </p>

                {/* Details */}
                <div className="mb-8">
                  <h4 className="font-medium text-[#003135] mb-4">Key Highlights</h4>
                  <ul className="space-y-3">
                    {activeProjectData.details.map((detail, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-[#0FA4AF] rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-[#024950]/80">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tools */}
                <div>
                  <h4 className="font-medium text-[#003135] mb-4">Tools & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProjectData.tools.map((tool, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-[#AFDDE5]/30 text-[#024950] text-sm rounded-full"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
