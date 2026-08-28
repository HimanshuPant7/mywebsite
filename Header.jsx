import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { Button } from './components/ui/button';
import { profileData } from './data/mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Research', href: '#research' },
    { label: 'Experience', href: '#experience' },
    { label: 'Publications', href: '#publications' },
    { label: 'Blog', href: '#blog' },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo/Name */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="font-serif text-xl font-medium text-[#003135] hover:text-[#0FA4AF] transition-colors"
          >
            HP
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="text-sm text-[#024950] hover:text-[#0FA4AF] transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#0FA4AF] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Resume Button & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <a
              href={profileData.resumeUrl}
              download="Himanshu_Pant_Resume.pdf"
              className="hidden sm:inline-flex"
            >
              <Button
                variant="outline"
                size="sm"
                className="border-[#003135] text-[#003135] hover:bg-[#003135] hover:text-white transition-all duration-300"
              >
                <Download className="w-4 h-4 mr-2" />
                Resume
              </Button>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#003135]"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isMobileMenuOpen ? 'max-h-96 pb-6' : 'max-h-0'
          }`}
        >
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="text-[#024950] hover:text-[#0FA4AF] transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
            <a
              href={profileData.resumeUrl}
              download="Himanshu_Pant_Resume.pdf"
              className="inline-flex sm:hidden"
            >
              <Button
                variant="outline"
                size="sm"
                className="border-[#003135] text-[#003135] w-full justify-center"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Resume
              </Button>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
