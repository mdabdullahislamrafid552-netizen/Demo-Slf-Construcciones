import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Ruler, Sparkles, Hammer, ArrowRight, ChevronRight, Quote } from 'lucide-react';
import { useRef } from 'react';

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const services = [
    {
      title: "Instalación de Sheetrock",
      desc: "Precisión milimétrica en paredes y techos con acabados de nivel superior.",
      icon: <Ruler className="text-primary" size={32} />,
      image: "https://img.freepik.com/free-photo/front-view-man-working-wearing-protection-gear_23-2148784098.jpg"
    },
    {
      title: "Construcción Ligera",
      desc: "Estructuras eficientes y modernas para espacios que requieren agilidad y estética.",
      icon: <Hammer className="text-primary" size={32} />,
      image: "https://www.arcus-global.com/wp/wp-content/uploads/2017/06/Construcci%C3%B3n-en-seco-Arcus-Global-1.jpg"
    },
    {
      title: "Remodelaciones Elite",
      desc: "Transformación integral de interiores con un enfoque en el diseño contemporáneo.",
      icon: <Sparkles className="text-primary" size={32} />,
      image: "https://eliteatelier.com/wp-content/uploads/2026/03/IMAGEN-PRINCIPAL-1-1024x594.jpg"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section - High End Split Layout */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-black">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" 
            alt="Luxury Interior" 
            className="w-full h-full object-cover opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-6"
            >
              <span className="inline-flex items-center gap-3 text-primary-light text-xs font-bold tracking-[0.4em] uppercase">
                <span className="w-12 h-[1px] bg-primary"></span>
                Santo Domingo, RD
              </span>
              <h1 className="heading-display text-white">
                La <span className="italic font-serif text-primary">Excelencia</span> en Construcción Ligera
              </h1>
              <p className="text-xl text-slate-300 font-light leading-relaxed max-w-xl">
                Especialistas en Sheetrock y acabados de alta gama. Transformamos visiones arquitectónicas en realidades tangibles con precisión quirúrgica.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Link to="/contacto" className="btn-premium text-sm uppercase tracking-widest px-10 py-5">
                Iniciar Proyecto
              </Link>
              <Link to="/proyectos" className="btn-outline text-white border-white/20 hover:bg-white/10 text-sm uppercase tracking-widest px-10 py-5">
                Explorar Portafolio
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Vertical Rail Text */}
        <div className="absolute right-10 top-1/2 -translate-y-1/2 hidden lg:block">
          <span className="writing-mode-vertical-rl rotate-180 text-[10px] uppercase tracking-[0.8em] text-black/30 font-bold">
            Sheetrock • Drywall • Remodelaciones • SLF
          </span>
        </div>
      </section>

      {/* Intro Section - Minimalist & Elegant */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="heading-section text-slate-900">
                Donde la <span className="italic">precisión</span> se encuentra con el <span className="text-primary">diseño</span>.
              </h2>
              <p className="text-lg text-muted">
                En SLF Construcciones, no solo instalamos paneles; esculpimos espacios. Nuestra especialización en Sheetrock nos permite ofrecer un nivel de detalle que las constructoras generales simplemente no pueden igualar.
              </p>
              <div className="pt-4">
                <Link to="/nosotros" className="group inline-flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-primary">
                  Nuestra Filosofía <ArrowRight size={20} className="transition-transform group-hover:translate-x-2" />
                </Link>
              </div>
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6 pt-12">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                  <img src="https://instagram.fdac2-1.fna.fbcdn.net/v/t51.71878-15/469736130_896393189375722_8334521001750527625_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=108&ig_cache_key=MzUyMTgzMzM4ODY5MzY3MjEzNg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjY0MHgxMTQwLnNkci5DMyJ9&_nc_ohc=Zf4zxVCbg7UQ7kNvwH38CCH&_nc_oc=AdpsIyqY_ncsVdxpTufRay1hTb4OeZ8j6TrPPm-XD-wJX9O-3Qyd-g9pk5T9EorQL_Q&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=pG2r-1Y9mvbaNIY7YzCOhw&_nc_ss=7a32e&oh=00_Af3deqPTuyrOtHaTKEmnHkQhM5Jumx0u1OxhuTs6fAk8Yg&oe=69DED4D8" alt="Work 1" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <img src="https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/442409836_17976462749694157_5371157106888900700_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=100&ig_cache_key=MzM2NTY3NzI1MjE1MjkzNTA1OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5oZHIuQzMifQ%3D%3D&_nc_ohc=n_voU9Jl88MQ7kNvwFqSOHt&_nc_oc=AdrWNFx3l_VOMRog3Qp2VageBRYd4_XCGBnhavSWAFO_qyEeNpLKMH1d4DmqNdbuU_U&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=pG2r-1Y9mvbaNIY7YzCOhw&_nc_ss=7a32e&oh=00_Af0BsNGVhKmtDdmuxxp70O326rBp1IE1KCuQMfBTcc7LPg&oe=69DEE77D" alt="Work 2" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
              <div className="space-y-6">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <img src="https://instagram.fdac2-1.fna.fbcdn.net/v/t51.71878-15/504454991_2523708624660631_3920004166041921950_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=109&ig_cache_key=MzMzMTg3NzY1MjIzNzgyNDkyMw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHgxMjgwLnNkci5DMyJ9&_nc_ohc=b_lnYNaAL5MQ7kNvwH8Z5iS&_nc_oc=Adphmx0cDK8MK_lCTbP2lHyL-dPmIXEjJnOJgUaG8ceAtYCrnm-Fni3cQnxp65mkIEQ&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=pG2r-1Y9mvbaNIY7YzCOhw&_nc_ss=7a32e&oh=00_Af1HKa7q0TGposvZG2xq1KT08FgVUeP2zHTFII3ZhwTuWg&oe=69DEB8D0" alt="Work 3" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                  <img src="https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/469037508_18002438570694157_5201057079082462781_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzMxMTQ5ODAwMjM1NDE4NTkxMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=0kyJ_w95YBEQ7kNvwGVZp-0&_nc_oc=AdrREZHgb8Bboi7At_zuyCfhK9pYOP3zwLy7H6Nv7Kv8sZgZOUhl74HSZsOLNt2goD0&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af1zfgN9kIqrJwJxJZYmw69927QZG3S1xna-a-TDFuOotA&oe=69DEDB65" alt="Work 4" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services - High End Cards */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-6">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Servicios Elite</span>
            <h2 className="heading-section text-slate-900">Nuestra Especialización</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-10 space-y-6">
                  <div className="w-16 h-16 bg-primary-light text-primary flex items-center justify-center rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-slate-900">{service.title}</h3>
                  <p className="text-muted leading-relaxed">{service.desc}</p>
                  <Link to="/servicios" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary group-hover:gap-4 transition-all">
                    Detalles <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section - High End Editorial */}
      <section className="section-padding bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-center space-y-12">
          <Quote size={80} className="mx-auto text-white/20" />
          <h2 className="heading-section italic font-light leading-tight">
            "La construcción ligera no es solo una técnica, es un arte que requiere paciencia, visión y un compromiso inquebrantable con la perfección."
          </h2>
          <div className="space-y-2">
            <p className="text-xl font-serif font-bold tracking-widest uppercase">SLF Construcciones</p>
            <p className="text-sm text-primary-light/60 uppercase tracking-[0.3em]">Líderes en Sheetrock</p>
          </div>
        </div>
      </section>

      {/* Projects Grid - Masonry Style */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-xs">Portafolio</span>
              <h2 className="heading-section text-slate-900">Obras Maestras</h2>
            </div>
            <Link to="/proyectos" className="btn-outline text-sm uppercase tracking-widest">
              Ver Todo el Trabajo
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 aspect-[16/10] rounded-3xl overflow-hidden relative group">
              <img src="https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/469171890_18002436734694157_7835980347880855912_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=MzI4MDA2MzU5MTk4OTU4MjI4MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=UgvP0f9-UHEQ7kNvwFREyWp&_nc_oc=Adr4G6Z2PWGGhzF7Bh-SNOQSRIbQ8DoYj01vMr8gge5oOJM9OrFxZsQJSnD5GuJY1Qk&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af2vL0-lWP3VKAjeLwY9f5o_a6Rd31q1J7F9s9z6lkWKgw&oe=69DEE073" alt="P1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs">Ver Proyecto</span>
              </div>
            </div>
            <div className="md:col-span-5 aspect-square rounded-3xl overflow-hidden relative group">
              <img src="https://instagram.fdac2-2.fna.fbcdn.net/v/t51.71878-15/624754474_874808521957383_2771244721697263235_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=107&ig_cache_key=MzI5ODIzODcxNjU2MzI0MzU5Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHg5MDAuc2RyLkMzIn0%3D&_nc_ohc=htCR3Xbd4wEQ7kNvwE7JiQg&_nc_oc=Adocbet8mXv65xxqWr6ofpE7JpcEqJ4rHQMOf8OP03G8hn_dtMIYxv4zUMinMjFv0ck&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af0JBKISyhJosuYYvimiAAqR6SJymwW-vV7HSu4xTEsAPw&oe=69DEDD37" alt="P2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs">Ver Proyecto</span>
              </div>
            </div>
            <div className="md:col-span-5 aspect-square rounded-3xl overflow-hidden relative group">
              <img src="https://instagram.fdac2-1.fna.fbcdn.net/v/t51.71878-15/501981310_725499913471212_7875631740303750177_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=111&ig_cache_key=MzI1NzY3MDY5MTc3MDgwMjQ4MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHgxMjgwLnNkci5DMyJ9&_nc_ohc=RIZRo2LHIT4Q7kNvwFWffmA&_nc_oc=Adqb-s4IeXo1bKk7AYl9VYBKt5JSBAeRbSElJwgVsGDUPbfJfwfs-xK3uC38I9lkXzE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af0pT5RV3yg56krGpho2XKzksECj6T0DAnsgxjSWMfKl4w&oe=69DEE645" alt="P3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs">Ver Proyecto</span>
              </div>
            </div>
            <div className="md:col-span-7 aspect-[16/10] rounded-3xl overflow-hidden relative group">
              <img src="https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/468757786_18002339243694157_7668222468014326564_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzI0NDkyMDQ5MDIzMjU5MTk1Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=HHR8n3eilvUQ7kNvwH3Yfan&_nc_oc=AdqmdTgSJBYcF-3TrP_Y-00UrCljVPYYKtTqMXntgqPxTa7PB7ISLGkBIm9lq1YndEc&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af1hL8BPcWI4G06WQ2XZTkDzQNuTBfYLwAYvXTZt3B5ZdQ&oe=69DEE61C" alt="P4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs">Ver Proyecto</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Immersive */}
      <section className="py-40 px-6 bg-slate-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2000" alt="BG" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-slate-900/80"></div>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="heading-display">¿Elevamos su próximo <span className="italic text-primary">espacio</span>?</h2>
            <p className="text-xl text-slate-300 font-light max-w-2xl mx-auto">
              Estamos listos para aportar nuestra maestría técnica a su visión. Solicite una consulta privada hoy mismo.
            </p>
          </motion.div>
          <div className="flex justify-center">
            <Link to="/contacto" className="btn-premium text-sm uppercase tracking-widest px-12 py-6">
              Solicitar Cotización Elite
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
