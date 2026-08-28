import React from 'react';
import { GraduationCap, Briefcase, BookOpen, Award } from 'lucide-react';
import { aboutData, educationData, researchInterests, skillsData } from './data/mock';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-[#0FA4AF] mb-3">Get to Know Me</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-[#003135]">About Me</h2>
          <div className="w-16 h-px bg-[#0FA4AF] mx-auto mt-6" />
        </div>

        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-lg md:text-xl text-[#024950] leading-relaxed mb-6">
            {aboutData.intro}
          </p>
          <p className="text-[#024950]/70 leading-relaxed">
            {aboutData.details}
          </p>
        </div>

        {/* Research Interests */}
        <div className="mb-20">
          <h3 className="font-serif text-2xl text-[#003135] text-center mb-10">Research Interests</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {researchInterests.map((interest, index) => (
              <div
                key={index}
                className="group p-8 bg-[#AFDDE5]/20 rounded-lg hover:bg-[#003135] transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-12 h-12 mb-6 rounded-full bg-[#0FA4AF]/20 group-hover:bg-[#0FA4AF]/30 flex items-center justify-center transition-colors duration-500">
                  <BookOpen className="w-5 h-5 text-[#0FA4AF] group-hover:text-[#AFDDE5] transition-colors duration-500" />
                </div>
                <h4 className="text-lg font-medium text-[#003135] group-hover:text-white mb-3 transition-colors duration-500">
                  {interest.title}
                </h4>
                <p className="text-[#024950]/70 group-hover:text-[#AFDDE5]/80 text-sm leading-relaxed transition-colors duration-500">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="mb-20">
          <h3 className="font-serif text-2xl text-[#003135] text-center mb-10">Education</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className="p-8 border border-[#AFDDE5] rounded-lg hover:border-[#0FA4AF] hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-[#0FA4AF]/10 flex items-center justify-center mr-4 flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-[#0FA4AF]" />
                  </div>
                  <div>
                    <h4 className="font-medium text-[#003135] mb-1">{edu.degree}</h4>
                    <p className="text-[#024950] mb-2">{edu.institution}</p>
                    <div className="flex flex-wrap gap-3 text-sm">
                      <span className="text-[#024950]/60">{edu.period}</span>
                      <span className="text-[#AFDDE5]">•</span>
                      <span className="text-[#964734] font-medium">{edu.grade}</span>
                    </div>
                    {edu.supervisor && (
                      <p className="text-sm text-[#024950]/60 mt-2">
                        Supervisor: {edu.supervisor}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h3 className="font-serif text-2xl text-[#003135] text-center mb-10">Technical Skills</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#0FA4AF]/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-[#0FA4AF]" />
              </div>
              <h4 className="font-medium text-[#003135] mb-3">Core Skills</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {skillsData.technical.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-[#AFDDE5]/30 text-[#024950] text-sm rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#0FA4AF]/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-[#0FA4AF]" />
              </div>
              <h4 className="font-medium text-[#003135] mb-3">Languages</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {skillsData.languages.map((lang, i) => (
                  <span key={i} className="px-3 py-1 bg-[#AFDDE5]/30 text-[#024950] text-sm rounded-full">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#0FA4AF]/10 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-[#0FA4AF]" />
              </div>
              <h4 className="font-medium text-[#003135] mb-3">Tools</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {skillsData.tools.map((tool, i) => (
                  <span key={i} className="px-3 py-1 bg-[#AFDDE5]/30 text-[#024950] text-sm rounded-full">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#0FA4AF]/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-[#0FA4AF]" />
              </div>
              <h4 className="font-medium text-[#003135] mb-3">Frameworks</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {skillsData.frameworks.map((fw, i) => (
                  <span key={i} className="px-3 py-1 bg-[#AFDDE5]/30 text-[#024950] text-sm rounded-full">
                    {fw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
