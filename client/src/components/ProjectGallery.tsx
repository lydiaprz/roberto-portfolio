import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';

interface Project {
  id: string;
  title: string;
  category: string;
  images: string[];
  description: string;
  techniques: string[];
}

const projects: Project[] = [
  {
    id: 'cordones',
    title: 'Cordones de Soldadura',
    category: 'Técnica Fundamental',
    images: ['/images/cordon-1.jpg', '/images/cordon-2.jpg', '/images/cordon-3.jpg'],
    description: 'Demostración de técnica de cordones rectos con acabado profesional. Precisión en la deposición de material.',
    techniques: ['MIG/MAG', 'Electrodo']
  },
  {
    id: 'cordones-placas',
    title: 'Cordones en Placas',
    category: 'Aplicación Industrial',
    images: ['/images/cordon-placas-1.jpg', '/images/cordon-placas-2.jpg'],
    description: 'Soldadura de cordones en placas metálicas con diferentes espesores y posiciones.',
    techniques: ['MIG/MAG', 'TIG']
  },
  {
    id: 'cordones-tacos',
    title: 'Cordones en Tacos',
    category: 'Soldadura Estructural',
    images: ['/images/cordon-tacos-1.jpg', '/images/cordon-tacos-2.jpg', '/images/cordon-tacos-3.jpg', '/images/cordon-tacos-4.jpg', '/images/cordon-tacos-5.jpg'],
    description: 'Soldadura de cordones en tacos de acero. Trabajo de precisión con control de temperatura.',
    techniques: ['Electrodo', 'MIG/MAG']
  },
  {
    id: 'estribera',
    title: 'Estribera de Vehículo',
    category: 'Fabricación Mecánica',
    images: ['/images/estribera-1.jpg', '/images/estribera-2.jpg'],
    description: 'Fabricación y soldadura de estribo para vehículo. Trabajo de precisión con acabado profesional.',
    techniques: ['MIG/MAG', 'Electrodo']
  },
  {
    id: 'pala',
    title: 'Reparación de Pala',
    category: 'Restauración y Reparación',
    images: ['/images/pala-antes.jpg', '/images/pala-durante.jpg', '/images/pala-despues.jpg'],
    description: 'Proceso completo de reparación de pala: antes, durante y después. Restauración estructural con soldadura de precisión.',
    techniques: ['Electrodo', 'MIG/MAG']
  },
  {
    id: 'rejilla',
    title: 'Rejilla Metálica',
    category: 'Fabricación a Medida',
    images: ['/images/rejilla-1.jpg', '/images/rejilla-2.jpg', '/images/rejilla-3.jpg'],
    description: 'Fabricación de rejilla metálica con soldadura de precisión. Trabajo de detalle con acabado profesional.',
    techniques: ['MIG/MAG', 'TIG']
  },
  {
    id: 'tacos',
    title: 'Tacos de Acero',
    category: 'Soldadura Industrial',
    images: ['/images/tacos-1.jpg', '/images/tacos-2.jpg'],
    description: 'Soldadura de tacos de acero con control de calidad. Trabajo estructural de alta precisión.',
    techniques: ['Electrodo', 'MIG/MAG']
  },
  {
    id: 'coche',
    title: 'Trabajo Automotriz',
    category: 'Sector Automotriz',
    images: ['/images/coche-miguel-angel.jpg'],
    description: 'Trabajo de soldadura en sector automotriz. Precisión y acabado profesional en componentes de vehículos.',
    techniques: ['MIG/MAG', 'TIG']
  }
];

export default function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
        {projects.map((project) => (
          <div
            key={project.id}
            className="group cursor-pointer"
            onClick={() => {
              setSelectedProject(project);
              setSelectedImageIndex(0);
            }}
          >
            <div className="relative overflow-hidden bg-gray-200 rounded-lg h-64 md:h-72">
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-display font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.title}
                </h3>
                <p className="text-orange-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.category}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-2">
                  {selectedProject.title}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-accent font-semibold">{selectedProject.category}</span>
                  <div className="h-0.5 flex-1 bg-accent/30"></div>
                </div>
              </div>

              <div className="space-y-4">
                <img
                  src={selectedProject.images[selectedImageIndex]}
                  alt={`${selectedProject.title} - Imagen ${selectedImageIndex + 1}`}
                  className="w-full h-auto rounded-lg object-cover max-h-96"
                />

                {selectedProject.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {selectedProject.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 transition-all ${
                          idx === selectedImageIndex
                            ? 'border-accent'
                            : 'border-gray-300 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p className="text-foreground/80 leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="space-y-2">
                <h4 className="font-semibold text-foreground">Técnicas utilizadas:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techniques.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-accent/10 text-accent font-medium rounded text-sm border border-accent/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
