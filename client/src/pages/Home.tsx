import { Mail, Phone, MapPin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProjectGallery from '@/components/ProjectGallery';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="container py-4 flex items-center justify-between">
          <div className="font-display font-bold text-2xl text-foreground">
            Roberto <span className="text-accent">Velo</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-foreground/70 hover:text-accent transition-colors">Sobre mí</a>
            <a href="#projects" className="text-foreground/70 hover:text-accent transition-colors">Proyectos</a>
            <a href="#experience" className="text-foreground/70 hover:text-accent transition-colors">Experiencia</a>
            <a href="#contact" className="text-foreground/70 hover:text-accent transition-colors">Contacto</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[700px]">
          {/* Image Side - Asymmetric */}
          <div className="relative hidden lg:block order-2">
            <img
              src="/images/hero-industrial.jpg"
              alt="Soldadura profesional"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
          </div>

          {/* Content Side */}
          <div className="flex flex-col justify-center px-6 py-12 lg:py-0 lg:px-12 bg-gradient-to-br from-gray-50 to-white order-1">
            <div className="space-y-6 max-w-xl">
              <div className="space-y-2">
                <p className="text-accent font-semibold text-lg tracking-wide">SOLDADOR PROFESIONAL</p>
                <h1 className="text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight">
                  Roberto Velo
                </h1>
                <p className="text-lg text-foreground/70">
                  Especialista en soldadura MIG/MAG, TIG y Electrodo
                </p>
              </div>

              <div className="h-1 w-16 bg-gradient-to-r from-accent to-accent/50"></div>

              <p className="text-foreground/80 leading-relaxed text-base">
                Con formación profesional en Soldadura y Calderería, ofrezco trabajos de precisión en proyectos industriales, estructurales y de fabricación a medida. Responsable, proactivo y comprometido con la calidad.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  className="bg-accent hover:bg-accent/90 text-white font-semibold"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Contactar
                </Button>
                <Button
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent/10"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Descargar CV
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-2xl font-bold text-accent">3+</p>
                  <p className="text-sm text-foreground/60">Años de experiencia</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-accent">3</p>
                  <p className="text-sm text-foreground/60">Técnicas de soldadura</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-accent">50+</p>
                  <p className="text-sm text-foreground/60">Proyectos completados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-display font-bold text-foreground mb-2">Sobre mí</h2>
              <div className="h-1 w-20 bg-accent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Perfil Profesional</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Soy una persona seria y responsable, con actitud proactiva y habilidades para trabajar tanto de forma individual como en equipo. Mi formación profesional en Soldadura y Calderería me ha permitido desarrollar competencias en distintos oficios y técnicas de soldadura.
                </p>
                <p className="text-foreground/80 leading-relaxed">
                  Especializado en soldadura industrial con énfasis en precisión, calidad y seguridad. Disponibilidad inmediata para proyectos nuevos.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Habilidades Técnicas</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Técnicas de Soldadura</p>
                    <div className="flex flex-wrap gap-2">
                      {['MIG/MAG', 'TIG', 'Electrodo'].map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-accent/10 text-accent font-medium rounded text-sm border border-accent/30"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Posiciones</p>
                    <p className="text-foreground/80">Todas las posiciones de soldadura</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interpersonal Skills */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: 'Responsable', icon: '✓' },
                { title: 'Proactivo', icon: '✓' },
                { title: 'Resolutivo', icon: '✓' },
                { title: 'Trabajo en equipo', icon: '✓' }
              ].map((skill) => (
                <div key={skill.title} className="text-center p-4 bg-white rounded-lg border border-gray-200">
                  <p className="text-2xl text-accent font-bold mb-2">{skill.icon}</p>
                  <p className="text-foreground font-semibold">{skill.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="container">
          <div className="mb-16">
            <h2 className="text-4xl font-display font-bold text-foreground mb-2">Proyectos Destacados</h2>
            <div className="h-1 w-20 bg-accent"></div>
            <p className="text-foreground/70 mt-4 max-w-2xl">
              Galería de trabajos realizados demostrando precisión, técnica y profesionalismo en diferentes tipos de soldadura industrial.
            </p>
          </div>

          <ProjectGallery />
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-display font-bold text-foreground mb-2">Experiencia Laboral</h2>
              <div className="h-1 w-20 bg-accent"></div>
            </div>

            <div className="space-y-8">
              {[
                {
                  title: 'Soldador/Montador',
                  company: 'Castrosur',
                  period: '12 Febrero 2025 - 28 Noviembre 2025',
                  description: 'Soldadura industrial y montaje de estructuras metálicas'
                },
                {
                  title: 'Soldador',
                  company: 'Tuberías y Montajes Orgaz',
                  period: '17 Septiembre 2024 - 20 Enero 2025',
                  description: 'Soldadura de tuberías y estructuras metálicas'
                },
                {
                  title: 'Prácticas Laborales FP Grado Medio',
                  company: 'ATALAYA (Minas de Riotinto)',
                  period: '1 de abril - 12 de junio',
                  description: '410 horas de formación práctica en soldadura industrial'
                },
                {
                  title: 'Prácticas Laborales FP Básica',
                  company: 'ALUMEL',
                  period: '2022',
                  description: '240 horas de formación en técnicas de soldadura y fabricación'
                }
              ].map((job, idx) => (
                <div key={idx} className="relative pl-8 pb-8 border-l-2 border-accent/30 last:pb-0">
                  <div className="absolute -left-3.5 top-0 w-5 h-5 bg-accent rounded-full border-4 border-white"></div>
                  <h3 className="text-xl font-semibold text-foreground">{job.title}</h3>
                  <p className="text-accent font-medium">{job.company}</p>
                  <p className="text-sm text-foreground/60 mb-2">{job.period}</p>
                  <p className="text-foreground/80">{job.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-display font-bold text-foreground mb-2">Formación</h2>
              <div className="h-1 w-20 bg-accent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Técnico Grado Medio de Soldadura y Calderería',
                  school: 'IES Don Bosco',
                  year: '2024'
                },
                {
                  title: 'FPB Técnico de Fabricación y Montaje',
                  school: 'IES Don Bosco',
                  year: '2022'
                }
              ].map((edu, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:border-accent transition-colors">
                  <h3 className="text-lg font-semibold text-foreground mb-1">{edu.title}</h3>
                  <p className="text-accent font-medium mb-2">{edu.school}</p>
                  <p className="text-sm text-foreground/60">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other Data Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-display font-bold text-foreground mb-2">Otros Datos de Interés</h2>
              <div className="h-1 w-20 bg-accent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Carnet de conducir', value: 'Disponible' },
                { label: 'Vehículo propio', value: 'Sí' },
                { label: 'Disponibilidad', value: 'Inmediata' }
              ].map((item, idx) => (
                <div key={idx} className="p-6 bg-white rounded-lg border border-gray-200">
                  <p className="text-sm text-foreground/60 mb-2">{item.label}</p>
                  <p className="text-lg font-semibold text-accent">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-display font-bold text-foreground mb-2">Contacto</h2>
              <div className="h-1 w-20 bg-accent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <a
                href="tel:643661975"
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg hover:bg-accent/5 transition-colors group"
              >
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Teléfono</p>
                  <p className="text-lg font-semibold text-foreground">643 661 975</p>
                </div>
              </a>

              <a
                href="mailto:rvelorodriguez@gmail.com"
                className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg hover:bg-accent/5 transition-colors group"
              >
                <div className="p-3 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Email</p>
                  <p className="text-lg font-semibold text-foreground break-all">rvelorodriguez@gmail.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-lg">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Ubicación</p>
                  <p className="text-lg font-semibold text-foreground">España</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
              <h3 className="text-2xl font-semibold text-foreground mb-6">Enviar mensaje</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                  <input
                    type="email"
                    placeholder="Tu email"
                    className="px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Asunto"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
                <textarea
                  placeholder="Mensaje"
                  rows={5}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 resize-none"
                ></textarea>
                <Button className="w-full bg-accent hover:bg-accent/90 text-white font-semibold py-3">
                  Enviar Mensaje
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-gray-800">
              <div>
                <h4 className="text-white font-semibold mb-4">Roberto Velo</h4>
                <p className="text-sm">Soldador profesional especializado en técnicas industriales de alta precisión.</p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#about" className="hover:text-accent transition-colors">Sobre mí</a></li>
                  <li><a href="#projects" className="hover:text-accent transition-colors">Proyectos</a></li>
                  <li><a href="#experience" className="hover:text-accent transition-colors">Experiencia</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Contacto</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="tel:643661975" className="hover:text-accent transition-colors">643 661 975</a></li>
                  <li><a href="mailto:rvelorodriguez@gmail.com" className="hover:text-accent transition-colors">Email</a></li>
                </ul>
              </div>
            </div>
            <div className="text-center text-sm">
              <p>&copy; 2025 Roberto Velo. Todos los derechos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
