import { motion } from 'motion/react';
import { Ruler, Hammer, Sparkles, Layout, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Services() {
  const services = [
    {
      title: "Instalación de Sheetrock",
      icon: <Ruler size={40} />,
      desc: "Nuestra maestría en drywall se traduce en superficies impecables. Utilizamos técnicas avanzadas de encintado y lijado para lograr acabados que desafían la luz.",
      features: ["Paredes divisorias acústicas", "Techos decorativos complejos", "Molduras y cajones arquitectónicos", "Acabados nivel 5"],
      image: "https://img.freepik.com/free-photo/front-view-man-working-wearing-protection-gear_23-2148784098.jpg"
    },
    {
      title: "Divisiones Interiores",
      icon: <Layout size={40} />,
      desc: "Redefinimos la fluidez de sus espacios. Nuestras divisiones ligeras combinan funcionalidad con una estética minimalista, ideales para entornos corporativos de alto nivel.",
      features: ["Módulos de oficina premium", "Separación de ambientes fluida", "Sistemas de aislamiento termo-acústico", "Integración de iluminación oculta"],
      image: "https://www.aluminiosvalverde.es/img/ida/IDAdoors/aluminios_valverde-IDAdoors-divisiones-para-interiores-34.jpg"
    },
    {
      title: "Remodelaciones Elite",
      icon: <Sparkles size={40} />,
      desc: "Transformamos lo ordinario en extraordinario. Nuestro enfoque en remodelaciones residenciales y comerciales prioriza la coherencia visual y la calidad matérica.",
      features: ["Renovación de interiores de lujo", "Actualización de locales comerciales", "Diseño de techos suspendidos", "Optimización espacial moderna"],
      image: "https://eliteatelier.com/wp-content/uploads/2026/03/IMAGEN-PRINCIPAL-1-1024x594.jpg"
    },
    {
      title: "Construcción Ligera",
      icon: <Hammer size={40} />,
      desc: "Ingeniería rápida sin comprometer la solidez. Implementamos sistemas estructurales ligeros que permiten una ejecución ágil y una versatilidad arquitectónica total.",
      features: ["Estructuras de acero galvanizado", "Fachadas comerciales ligeras", "Sistemas de entrepiso eficientes", "Soluciones estructurales a medida"],
      image: "https://www.arcus-global.com/wp/wp-content/uploads/2017/06/Construcci%C3%B3n-en-seco-Arcus-Global-1.jpg"
    }
  ];

  return (
    <div className="pt-24">
      {/* Header - High End Minimal */}
      <section className="bg-white py-32 px-6 md:px-12 lg:px-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-8">
            <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">Nuestra Maestría</span>
            <h1 className="heading-display text-slate-900">Servicios de <span className="italic">Construcción</span> Especializada</h1>
            <p className="text-xl text-muted font-light leading-relaxed">
              En SLF, la construcción ligera es una disciplina de precisión. Nos alejamos de lo genérico para ofrecer soluciones que integran técnica superior y estética contemporánea.
            </p>
          </div>
        </div>
      </section>

      {/* Services List - Alternating Editorial Layout */}
      <section className="bg-white">
        {services.map((service, idx) => (
          <div key={idx} className={`py-32 px-6 md:px-12 lg:px-24 ${idx % 2 !== 0 ? 'bg-slate-50' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row gap-24 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 space-y-10">
                  <div className="space-y-6">
                    <div className="w-20 h-20 bg-primary text-white flex items-center justify-center rounded-full shadow-xl">
                      {service.icon}
                    </div>
                    <h2 className="heading-section text-slate-900">{service.title}</h2>
                    <p className="text-lg text-muted font-light leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-4">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-slate-700 font-medium text-sm uppercase tracking-wider">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <Link to="/contacto" className="btn-premium text-xs uppercase tracking-widest">
                      Consultar este servicio
                    </Link>
                  </div>
                </div>
                
                <div className="flex-1 w-full">
                  <div className="relative group">
                    <div className="aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl">
                      <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Decorative Element */}
                    <div className={`absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl -z-10`}></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        ))}
      </section>

      {/* Process - High End Timeline */}
      <section className="section-padding bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
            <div className="lg:col-span-1 space-y-8">
              <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">El Método SLF</span>
              <h2 className="heading-section">Un Proceso de <span className="italic">Rigor</span> Absoluto</h2>
              <p className="text-slate-400 font-light leading-relaxed">
                Nuestra metodología garantiza que cada proyecto se ejecute con la máxima eficiencia y el mínimo margen de error.
              </p>
            </div>
            
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { step: "01", title: "Diagnóstico Técnico", desc: "Evaluamos las condiciones estructurales y arquitectónicas para proponer la solución óptima." },
                { step: "02", title: "Planificación de Detalle", desc: "Definimos cronogramas estrictos y especificaciones de materiales de alta gama." },
                { step: "03", title: "Ejecución de Precisión", desc: "Nuestros especialistas operan bajo estándares de limpieza y exactitud milimétrica." },
                { step: "04", title: "Certificación de Calidad", desc: "Entrega final tras una inspección rigurosa de cada junta, ángulo y acabado." }
              ].map((item, idx) => (
                <div key={idx} className="space-y-6 p-8 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-500">
                  <span className="font-serif italic text-4xl text-primary">{item.step}</span>
                  <h3 className="text-xl font-bold tracking-widest uppercase">{item.title}</h3>
                  <p className="text-slate-400 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
