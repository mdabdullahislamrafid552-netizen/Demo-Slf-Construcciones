import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState('Todos');

  const categories = ['Todos', 'Residencial', 'Comercial', 'Techos', 'Paredes'];

  const projects = [
    { id: 1, title: "Residencia Naco", category: "Residencial", img: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/469037508_18002438570694157_5201057079082462781_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=MzMxMTQ5ODAwMjM1NDE4NTkxMA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=0kyJ_w95YBEQ7kNvwGVZp-0&_nc_oc=AdrREZHgb8Bboi7At_zuyCfhK9pYOP3zwLy7H6Nv7Kv8sZgZOUhl74HSZsOLNt2goD0&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af1zfgN9kIqrJwJxJZYmw69927QZG3S1xna-a-TDFuOotA&oe=69DEDB65", size: "large" },
    { id: 2, title: "Torre Corporativa", category: "Comercial", img: "https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/469171890_18002436734694157_7835980347880855912_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=MzI4MDA2MzU5MTk4OTU4MjI4MA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=UgvP0f9-UHEQ7kNvwFREyWp&_nc_oc=Adr4G6Z2PWGGhzF7Bh-SNOQSRIbQ8DoYj01vMr8gge5oOJM9OrFxZsQJSnD5GuJY1Qk&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af2vL0-lWP3VKAjeLwY9f5o_a6Rd31q1J7F9s9z6lkWKgw&oe=69DEE073", size: "small" },
    { id: 3, title: "Techos Decorativos Piantini", category: "Techos", img: "https://instagram.fdac2-2.fna.fbcdn.net/v/t51.71878-15/624754474_874808521957383_2771244721697263235_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=107&ig_cache_key=MzI5ODIzODcxNjU2MzI0MzU5Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHg5MDAuc2RyLkMzIn0%3D&_nc_ohc=htCR3Xbd4wEQ7kNvwE7JiQg&_nc_oc=Adocbet8mXv65xxqWr6ofpE7JpcEqJ4rHQMOf8OP03G8hn_dtMIYxv4zUMinMjFv0ck&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af0JBKISyhJosuYYvimiAAqR6SJymwW-vV7HSu4xTEsAPw&oe=69DEDD37", size: "large" },
    { id: 4, title: "División de Oficinas", category: "Paredes", img: "https://instagram.fdac2-1.fna.fbcdn.net/v/t51.71878-15/501981310_725499913471212_7875631740303750177_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=111&ig_cache_key=MzI1NzY3MDY5MTc3MDgwMjQ4MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHgxMjgwLnNkci5DMyJ9&_nc_ohc=RIZRo2LHIT4Q7kNvwFWffmA&_nc_oc=Adqb-s4IeXo1bKk7AYl9VYBKt5JSBAeRbSElJwgVsGDUPbfJfwfs-xK3uC38I9lkXzE&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af0pT5RV3yg56krGpho2XKzksECj6T0DAnsgxjSWMfKl4w&oe=69DEE645", size: "small" },
    { id: 5, title: "Penthouse Anacaona", category: "Residencial", img: "https://instagram.fdac2-1.fna.fbcdn.net/v/t39.30808-6/468757786_18002339243694157_7668222468014326564_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=MzI0NDkyMDQ5MDIzMjU5MTk1Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=HHR8n3eilvUQ7kNvwH3Yfan&_nc_oc=AdqmdTgSJBYcF-3TrP_Y-00UrCljVPYYKtTqMXntgqPxTa7PB7ISLGkBIm9lq1YndEc&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af1hL8BPcWI4G06WQ2XZTkDzQNuTBfYLwAYvXTZt3B5ZdQ&oe=69DEE61C", size: "large" },
    { id: 6, title: "Local Comercial Blue Mall", category: "Comercial", img: "https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/370385134_17943254006694157_2330260881567510185_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=107&ig_cache_key=MzE4MDQzNzk4Nzk3MTEwMTM3Mg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=sBuMrGRtWv0Q7kNvwGwzkts&_nc_oc=AdppNJSMvsl3I3oTajEObZmfb-xqhI7xT02c59U96Yd9ny7vMhrmWcQ422BhKPuYUxc&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af2AYayceEJqymZNinJhDsrqz0W6vars6Tlwo7r0Q9ed8A&oe=69DEE98D", size: "small" },
  ];

  const filteredProjects = filter === 'Todos' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="py-32 px-6 md:px-12 lg:px-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-8">
            <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">Portafolio Elite</span>
            <h1 className="heading-display text-slate-900">Obras de <span className="italic">Referencia</span></h1>
            <p className="text-xl text-muted font-light leading-relaxed">
              Cada proyecto es un testimonio de nuestra búsqueda incansable de la perfección. Desde residencias de lujo hasta espacios corporativos de vanguardia.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Filter - High End Minimal */}
          <div className="flex flex-wrap justify-start gap-8 mb-20">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-xs uppercase tracking-[0.3em] font-bold transition-all relative group py-2 ${
                  filter === cat 
                    ? 'text-primary' 
                    : 'text-slate-400 hover:text-slate-900'
                }`}
              >
                {cat}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all ${filter === cat ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
          </div>

          {/* Grid - Masonry Style */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="break-inside-avoid group relative overflow-hidden rounded-[32px] bg-slate-100 cursor-pointer"
                >
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 space-y-4">
                      <div className="flex justify-between items-end">
                        <div className="space-y-2">
                          <span className="text-primary font-bold text-[10px] uppercase tracking-[0.3em]">{project.category}</span>
                          <h3 className="text-white text-2xl font-serif italic">{project.title}</h3>
                        </div>
                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-900">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Before/After - High End Comparison */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-8">
              <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">Transformación</span>
              <h2 className="heading-section">El Poder de un <span className="italic text-primary">Acabado</span> Superior</h2>
              <p className="text-lg text-muted font-light leading-relaxed">
                La diferencia entre una construcción estándar y una obra de SLF radica en los detalles invisibles. Nuestra técnica de acabado nivel 5 garantiza superficies que parecen esculpidas.
              </p>
              <div className="pt-4">
                <div className="flex items-center gap-6">
                  <div className="flex flex-col">
                    <span className="text-3xl font-serif italic text-slate-900">99%</span>
                    <span className="text-[10px] uppercase tracking-widest text-slate-400">Precisión</span>
                  </div>
                  <div className="w-[1px] h-12 bg-slate-200"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-serif italic text-slate-900">100%</span>
                    <span className="text-[10px] uppercase tracking-widest text-slate-400">Satisfacción</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl relative">
                <img src="https://picsum.photos/seed/after2/1200/1500" alt="After" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md text-slate-900 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">Resultado Final</div>
              </div>
              {/* Floating "Before" thumbnail */}
              <div className="absolute -bottom-12 -left-12 w-64 aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white hidden md:block">
                <img src="https://picsum.photos/seed/before2/800/600" alt="Before" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                <div className="absolute top-4 left-4 bg-slate-900/80 text-white px-4 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest">Estado Inicial</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
