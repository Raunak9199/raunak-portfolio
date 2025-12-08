"use client";

import { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Smartphone,
  Code2,
  Database,
  Layers,
  Terminal,
  Cpu,
  Globe,
  ExternalLink,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

export default function Portfolio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <span className="text-gradient">Raunak</span>
            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 hidden sm:inline-block">
              Amit 🔥
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {["About", "Experience", "Projects", "Skills", "Contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-medium hover:text-primary transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
                </button>
              )
            )}
            <a
              href="mailto:contact@raunakraj94543@gmail.com"
              className="px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all text-sm font-medium"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4">
            {["About", "Experience", "Projects", "Skills", "Contact"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-left text-lg font-medium hover:text-primary transition-colors"
                >
                  {item}
                </button>
              )
            )}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-1000"></div>
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="inline-block mb-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary/80 animate-fade-in-up">
            Software Developer & UI/UX Enthusiast
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            Hello, I'm <span className="text-gradient">Raunak</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Flutter & Android Developer building clean, scalable & real-time
            apps. Turning complex problems into smooth digital experiences.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-4 rounded-full bg-primary text-background font-bold hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-medium backdrop-blur-sm"
            >
              Contact Me
            </button>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative aspect-square rounded-2xl bg-card border border-white/10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 mix-blend-overlay"></div>
                {/* Placeholder for profile image */}
                <div className="w-full h-full flex items-center justify-center bg-muted/30 text-muted-foreground">
                  <span className="text-6xl">Raunak 🔥</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                <span className="text-primary">01.</span> About Me
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  I am a software developer with strong experience in{" "}
                  <span className="text-foreground font-medium">
                    Flutter, Jetpack Compose, Kotlin, Node.js, MongoDB, React,
                    KMP, Firebase
                  </span>
                  .
                </p>
                <p>
                  With over 2.5 years of experience in Flutter and 6 months in
                  Jetpack Compose, I have worked on multiple real-time apps
                  including chat applications, taxi booking services, and
                  complex document management tools.
                </p>
                <p>
                  I completed my master's degree from{" "}
                  <span className="text-foreground font-medium">
                    Central University of Rajasthan (CURAJ)
                  </span>
                  . Originally from Bihar, India, I am passionate about building
                  powerful UI/UX-focused apps and solving hard problems with
                  scalable architecture.
                </p>
                <p>
                  Currently exploring KMP, Unity game development and Azure
                  DevOps while planning my future startup journey.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <span className="text-primary">02.</span> Experience
          </h2>

          <div className="space-y-12">
            {/* Experience Item 1 */}
            <div className="relative pl-8 border-l-2 border-white/10 hover:border-primary transition-colors group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-white/10 group-hover:border-primary group-hover:bg-primary transition-colors"></div>
              <div className="mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="text-2xl font-bold text-foreground">
                  Mobile App Developer
                </h3>
                <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                  2023 - Present
                </span>
              </div>
              <h4 className="text-lg text-muted-foreground mb-4">
                Binary Dots Pvt Ltd • Full Time
              </h4>
              <p className="text-muted-foreground mb-4">
                Leading development of cross-platform mobile applications using
                Flutter and Android. Architected scalable solutions for
                real-time data processing and user management.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Flutter",
                  "Dart",
                  "Kotlin",
                  "Compose",
                  "Firebase",
                  "REST APIs",
                  "MQTT + Flutter",
                  "Clean Architecture",
                  "Azure",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-2 py-1 rounded bg-white/5 text-muted-foreground border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Experience Item 2 */}
            <div className="relative pl-8 border-l-2 border-white/10 hover:border-primary transition-colors group">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-background border-2 border-white/10 group-hover:border-primary group-hover:bg-primary transition-colors"></div>
              <div className="mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="text-2xl font-bold text-foreground">
                  Application Developer
                </h3>
                <span className="text-sm font-mono text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                  2023
                </span>
              </div>
              <h4 className="text-lg text-muted-foreground mb-4">
                Unvoiced Media & Entertainment Pvt Ltd • Internship
              </h4>
              <p className="text-muted-foreground mb-4">
                Delivered a full-stack social media solution with secure login,
                dynamic user feeds, media sharing, notifications, and real-time
                engagement features.
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Node.js",
                  "MongoDB",
                  "React",
                  "Flutter",
                  "Firebase",
                  "REST APIs",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium px-2 py-1 rounded bg-white/5 text-muted-foreground border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <span className="text-primary">03.</span> Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Real-time Chat App",
                desc: "A high-performance chat application with voice/video calls, media sharing, and end-to-end encryption.",
                tech: [
                  "Flutter",
                  "Socket.IO",
                  "Node.js",
                  "Stream",
                  "MongoDB",
                  "Clerk (OAuth)",
                ],
                icon: <Smartphone className="w-10 h-10 text-primary mb-4" />,
              },
              {
                title: "Taxi Booking Platform",
                desc: "Complete ride-hailing solution with driver/rider apps, live tracking, and payment integration.",
                tech: ["Flutter", "Google Maps API", "Firebase", "Stripe"],
                icon: <Globe className="w-10 h-10 text-secondary mb-4" />,
              },
              {
                title: "PDF Editor & Scanner",
                desc: "Mobile utility app for scanning documents, editing PDFs, and digital signatures.",
                tech: ["Kotlin", "Jetpack Compose", "OpenCV", "Room"],
                icon: <Layers className="w-10 h-10 text-primary mb-4" />,
              },
              {
                title: "Paint App using Flutter and Jetpack",
                desc: "Custom paint app for utilising Jetpack Canvas and Flutter Canvas.",
                tech: ["Dart", "Flutter Animation", "Jetpack Compose"],
                icon: <Code2 className="w-10 h-10 text-secondary mb-4" />,
              },
              {
                title: "Investor Dashboard",
                desc: "Web-based dashboard for managing investment portfolios and tracking market trends.",
                tech: ["Angular", "TypeScript", "Chart.js", "Node.js"],
                icon: <Database className="w-10 h-10 text-primary mb-4" />,
              },
              {
                title: "Maid Booking Service",
                desc: "On-demand service booking app connecting homeowners with domestic helpers.",
                tech: ["Flutter", "MongoDB", "Express", "AWS"],
                icon: <Cpu className="w-10 h-10 text-secondary mb-4" />,
              },
            ].map((project, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-2xl bg-card border border-white/10 hover:border-primary/50 transition-all hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    {project.icon}
                    <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono text-primary/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-white/5">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <span className="text-primary">04.</span> Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                category: "Mobile Dev",
                skills: [
                  "Flutter",
                  "Dart",
                  "Jetpack Compose",
                  "Kotlin",
                  "KMP",
                  "Android SDK",
                ],
              },
              {
                category: "Frontend",
                skills: [
                  "Angular",
                  "React",
                  "Next.js",
                  "Tailwind CSS",
                  "HTML/CSS",
                  "TypeScript",
                ],
              },
              {
                category: "Backend",
                skills: [
                  "Node.js",
                  "Express",
                  "MongoDB",
                  "Socket.IO",
                  "Firebase",
                  "REST APIs",
                ],
              },
              {
                category: "Tools & Others",
                skills: [
                  "Git",
                  "Azure DevOps",
                  "Unity",
                  "Figma",
                  "CI/CD",
                  "Agile",
                ],
              },
            ].map((group, index) => (
              <div key={index} className="space-y-4">
                <h3 className="text-xl font-bold text-foreground border-b border-white/10 pb-2">
                  {group.category}
                </h3>
                <ul className="space-y-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Terminal className="w-4 h-4 text-secondary" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-primary font-mono mb-4">05. What's Next?</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h3>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            I'm currently looking for new opportunities and open to discussing
            startup ideas. Whether you have a question or just want to say hi,
            I'll try my best to get back to you!
          </p>

          <div className="flex justify-center gap-6 mb-12">
            <a
              href="https://github.com/Raunak9199"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:text-primary transition-all border border-white/10"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/raunak-raj-2771b11a0/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:text-primary transition-all border border-white/10"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="mailto:raunakraj94543@gmail.com"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:text-primary transition-all border border-white/10"
            >
              <Mail className="w-6 h-6" />
            </a>
          </div>

          <a
            href="mailto:raunakraj94543@gmail.com"
            className="inline-block px-8 py-4 rounded-full bg-transparent border-2 border-primary text-primary font-bold hover:bg-primary/10 transition-all"
          >
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10 bg-background text-center text-sm text-muted-foreground">
        <div className="container mx-auto px-6">
          <p className="mb-2">Designed & Built by Raunak (Amit 🔥)</p>
          <p className="text-xs opacity-50">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
