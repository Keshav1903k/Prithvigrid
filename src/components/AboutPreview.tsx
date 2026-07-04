import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const metrics = [
  { value: '20+ Years', label: 'Construction Excellence', desc: 'Over two decades of precision building and structural engineering.' },
  { value: '150+ Projects', label: 'Commissions Executed', desc: 'Premium residential, high-rise, and bespoke commercial spaces.' },
  { value: '100% Safe', label: 'Zero-Accident Record', desc: 'Strict safety standards and rigorous site supervision.' },
  { value: '50+ Team', label: 'Engineers & Builders', desc: 'A dedicated team of licensed structural planners and craftsmen.' },
];

const AboutPreview = () => {
  return (
    <section className="py-32 bg-brand-black border-t border-brand-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-brand-gold font-medium block">
                Overview & Capabilities
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">
                Engineered to Endure, <br />
                <span className="italic font-light">Built for Generations</span>
              </h2>
            </div>
            
            <p className="text-brand-concrete text-lg leading-relaxed font-light">
              Founded on the principles of architectural restraint and structural integrity, PrithviGrid delivers world-class construction services. We translate sophisticated architectural drawings into physical landmarks, blending the raw honesty of industrial concrete and steel with refined craftsmanship.
            </p>
            
            <p className="text-brand-concrete text-lg leading-relaxed font-light">
              Every detail—from foundation soil compaction to structural joint welding—is overseen by our certified engineering team. We prioritize safety, structural performance, and acoustic insulation, ensuring our builds remain enduring legacies.
            </p>

            <div className="pt-4">
              <Link 
                to="/about" 
                className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-brand-gold hover:text-white font-medium transition-colors"
              >
                Our Company Profile
                <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>

          {/* Metrics Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                viewport={{ once: true }}
                className="p-8 border border-brand-white/10 rounded-sm hover:border-brand-gold/30 transition-all duration-500 bg-brand-white/5"
              >
                <div className="text-3xl md:text-4xl font-serif text-brand-gold mb-2">
                  {metric.value}
                </div>
                <div className="text-xs uppercase tracking-[0.15em] text-white font-semibold mb-3">
                  {metric.label}
                </div>
                <p className="text-brand-concrete text-xs leading-relaxed font-light">
                  {metric.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
