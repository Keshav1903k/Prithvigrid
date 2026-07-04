import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 'the-obsidian-house',
    title: 'The Obsidian House',
    category: 'Turnkey Construction',
    year: '2023',
    location: 'Portland, OR',
    scope: 'Foundations, Concrete Structure & Facade',
    area: '5,200 sq ft',
    desc: 'A structural marvel built on a steep basalt slope. This project features high-precision exposed black concrete, structural steel reinforcements, and floor-to-ceiling performance glazing. Engineered to blend organically with the surrounding landscape while meeting strict seismic specifications.',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80'
  },
  {
    id: 'pavilion-no-4',
    title: 'Pavilion No. 4',
    category: 'Bespoke Residential',
    year: '2022',
    location: 'Austin, TX',
    scope: 'General Contracting & Masonry',
    area: '3,800 sq ft',
    desc: 'An architectural pavilion exploring the boundaries between interior comfort and nature. Built using custom local limestone masonry cores, steel girders, and cantilevered roof slabs. The open-plan design maximizes thermal efficiency and natural ventilation.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80'
  },
  {
    id: 'alpine-retreat',
    title: 'Alpine Retreat',
    category: 'Commercial Hospitality',
    year: '2024',
    location: 'Aspen, CO',
    scope: 'Timber Framing & Geothermal Integration',
    area: '12,500 sq ft',
    desc: 'A multi-story mountain lodge engineered for sub-zero climates. Featuring structural mass-timber framing (laminated veneer lumber), triple-pane insulation, and deep-well geothermal heating. Every joint is precision-cut to withstand heavy alpine snow loads.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80'
  }
];

const ProjectPreview = () => {
  return (
    <section className="py-32 bg-brand-black overflow-hidden border-t border-brand-white/5">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8 border-b border-brand-white/10 pb-12">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gold font-medium block mb-4">
              Selected Portfolios
            </span>
            <h2 className="text-5xl md:text-6xl font-serif text-white">Featured Builds</h2>
          </div>
          <Link 
            to="/projects" 
            className="text-[11px] uppercase tracking-[0.2em] text-brand-gold hover:text-white transition-colors flex items-center gap-2 mb-2 font-medium"
          >
            View All Projects
          </Link>
        </div>

        {/* Project List */}
        <div className="flex flex-col gap-32 lg:gap-40">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center"
              >
                {/* Image Section - Takes 7 columns on desktop */}
                <div 
                  className={`lg:col-span-7 ${!isEven ? 'lg:order-last' : ''}`}
                >
                  <Link to={`/projects/${project.id}`} className="group block relative overflow-hidden rounded-sm">
                    <div className="aspect-[16/10] w-full overflow-hidden bg-brand-white/10">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                    </div>
                  </Link>
                </div>

                {/* Text Content - Takes 5 columns on desktop */}
                <div className="lg:col-span-5 space-y-8">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-brand-gold font-medium">
                      <span>{project.category}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-gold/40" />
                      <span className="text-brand-concrete">{project.year}</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-serif text-white hover:text-brand-gold transition-colors inline-block">
                      <Link to={`/projects/${project.id}`}>{project.title}</Link>
                    </h3>
                  </div>

                  <p className="text-brand-concrete text-base leading-relaxed font-light">
                    {project.desc}
                  </p>

                  {/* Project Specs Table */}
                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-t border-b border-brand-white/10 py-6">
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-concrete font-medium mb-1">Location</span>
                      <span className="text-sm text-white font-medium">{project.location}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-concrete font-medium mb-1">Built Area</span>
                      <span className="text-sm text-white font-medium">{project.area}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-concrete font-medium mb-1">Construction Scope</span>
                      <span className="text-sm text-white font-medium">{project.scope}</span>
                    </div>
                  </div>

                  <div>
                    <Link
                      to={`/projects/${project.id}`}
                      className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-brand-gold hover:text-white font-semibold transition-colors"
                    >
                      View Project Specs
                      <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ProjectPreview;
