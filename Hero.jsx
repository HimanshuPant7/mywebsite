import React from 'react';
import { ArrowDown, Mail, Github, Linkedin } from 'lucide-react';
import { Button } from './components/ui/button';
import { profileData } from './data/mock';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#AFDDE5]/30 to-white pt-20"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-[#0FA4AF]/30 animate-pulse" style={{ transform: 'scale(1.1)' }} />
              
              {/* Profile image container */}
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#AFDDE5] to-[#0FA4AF]/30 flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
                {profileData.profileImage ? (
                  <img
                    src={profileData.profileImage}
                    alt={profileData.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[#024950]/20 flex items-center justify-center">
                      <span className="text-4xl font-serif text-[#003135]">HP</span>
                    </div>
                    <p className="text-sm text-[#024950]">Profile Photo</p>
                  </div>
                )}
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#964734] rounded-full opacity-60" />
              <div className="absolute -bottom-6 -left-6 w-12 h-12 border-2 border-[#0FA4AF] rounded-full" />
            </div>
          </div>

          {/* Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <p className="text-sm uppercase tracking-widest text-[#0FA4AF] mb-4 font-medium">
              Scientific ML Researcher
            </p>
            
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-[#003135] mb-6 leading-tight">
              {profileData.name}
            </h1>
            
            <p className="text-xl md:text-2xl text-[#024950] font-light mb-8 leading-relaxed">
              {profileData.tagline}
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start space-x-4 mb-10">
              <a
                href={`mailto:${profileData.email}`}
                className="p-3 rounded-full border border-[#AFDDE5] text-[#024950] hover:border-[#0FA4AF] hover:text-[#0FA4AF] hover:bg-[#0FA4AF]/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-[#AFDDE5] text-[#024950] hover:border-[#0FA4AF] hover:text-[#0FA4AF] hover:bg-[#0FA4AF]/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-[#AFDDE5] text-[#024950] hover:border-[#0FA4AF] hover:text-[#0FA4AF] hover:bg-[#0FA4AF]/10 transition-all duration-300 hover:-translate-y-1"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href={profileData.resumeUrl} download="Himanshu_Pant_Resume.pdf">
                <Button
                  size="lg"
                  className="bg-[#003135] text-white hover:bg-[#024950] px-8 transition-all duration-300"
                >
                  Download Resume
                </Button>
              </a>
              <Button
                variant="outline"
                size="lg"
                onClick={scrollToAbout}
                className="border-[#0FA4AF] text-[#024950] hover:bg-[#0FA4AF]/10 hover:text-[#003135] px-8 transition-all duration-300"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-16 lg:mt-24">
          <button
            onClick={scrollToAbout}
            className="animate-bounce text-[#0FA4AF] hover:text-[#024950] transition-colors"
            aria-label="Scroll to about section"
          >
            <ArrowDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
