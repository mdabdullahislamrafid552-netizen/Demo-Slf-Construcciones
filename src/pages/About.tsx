import { motion } from 'motion/react';
import { Target, ShieldCheck, Award, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const stats = [
    { label: "Años de Maestría", value: "10+" },
    { label: "Obras Entregadas", value: "500+" },
    { label: "Índice de Calidad", value: "100%" },
    { label: "Especialistas", value: "15" }
  ];

  return (
    <div className="pt-24">
      {/* Hero - High End Split */}
      <section className="py-32 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">Nuestra Esencia</span>
                <h1 className="heading-display text-slate-900">Elevando el <span className="italic">Estándar</span> de la Construcción Ligera</h1>
                <p className="text-xl text-muted font-light leading-relaxed">
                  Slf Construcciones no es solo una empresa; es un compromiso con la excelencia arquitectónica en Santo Domingo. Nos especializamos en materializar visiones complejas con una limpieza y precisión sin precedentes.
                </p>
                <p className="text-lg text-muted font-light leading-relaxed">
                  Desde nuestra fundación, hemos operado bajo la premisa de que el lujo reside en el detalle. Por eso, cada junta, cada ángulo y cada superficie que entregamos es una obra de ingeniería dedicada a la estética.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-12 pt-6">
                {stats.map((stat, idx) => (
                  <div key={idx} className="space-y-2">
                    <p className="text-5xl font-serif italic text-primary">{stat.value}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
                <img 
                  src="https://instagram.fdac2-2.fna.fbcdn.net/v/t39.30808-6/468915979_18002335295694157_513732498484462285_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ig_cache_key=MzE5NzA2NjU2MTc5NjkzMjcwMg%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=a3Vyr8Y4L8AQ7kNvwE8cY_x&_nc_oc=Adp9GH0XR4n5e11885EwZWFgbHTFZtm_OvW6qL3QyBwg6YVOPUmxhqmECihmd6mtwXI&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=6UYc1PGcjXPLbuNKFp9UXA&_nc_ss=7a32e&oh=00_Af0rFbAuwIPXYUFGHTHBOrgv7RWuJmglcNEzygKREWJQBQ&oe=69DED827" 
                  alt="Craftsmanship" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Quote */}
              <div className="absolute -bottom-12 -left-12 bg-slate-900 text-white p-12 rounded-[32px] shadow-2xl hidden xl:block max-w-sm border border-white/10">
                <p className="text-xl font-serif italic leading-relaxed">"La verdadera calidad es invisible al ojo inexperto, pero se siente en la armonía del espacio."</p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="w-8 h-[1px] bg-primary"></div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary">Filosofía SLF</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values - High End Grid */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 space-y-4">
            <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">Valores Fundamentales</span>
            <h2 className="heading-section text-slate-900">Nuestros Pilares de <span className="italic">Confianza</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Target className="text-primary" size={32} />, title: "Especialización", desc: "No dispersamos nuestro talento. Somos expertos dedicados exclusivamente a la construcción ligera y acabados de alta gama." },
              { icon: <ShieldCheck className="text-primary" size={32} />, title: "Integridad", desc: "Cumplimos con rigor los plazos y especificaciones técnicas, utilizando materiales certificados de nivel superior." },
              { icon: <Award className="text-primary" size={32} />, title: "Maestría", desc: "Cada miembro de nuestro equipo es un artesano de la construcción ligera, formado en los estándares más exigentes." }
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[40px] shadow-sm border border-slate-100 space-y-8 hover:shadow-xl transition-all duration-500 group">
                <div className="w-16 h-16 bg-slate-50 flex items-center justify-center rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  {value.icon}
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif font-bold text-slate-900">{value.title}</h3>
                  <p className="text-muted font-light leading-relaxed">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture - Immersive Full Width */}
      <section className="py-40 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
            <div className="lg:col-span-5 space-y-8">
              <h2 className="heading-section text-slate-900">Compromiso con el <span className="italic">Paisaje Urbano</span> de Santo Domingo</h2>
              <p className="text-lg text-muted font-light leading-relaxed">
                Estamos orgullosos de contribuir al crecimiento y modernización de nuestra ciudad. Cada proyecto que entregamos eleva el estándar visual de Santo Domingo, brindando soluciones eficientes para hogares y negocios que buscan distinguirse.
              </p>
              <div className="pt-6">
                <Link to="/contacto" className="btn-premium text-xs uppercase tracking-widest">
                  Hablemos de su visión
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="aspect-[16/9] rounded-[40px] overflow-hidden shadow-2xl relative group">
                <img 
                  src="https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/652114118_18058254446424396_5659066958095805603_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=100&ig_cache_key=MzEwNzEyNDgxMTM1Njk4MTg2Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=PEFkMIQLF7EQ7kNvwH6ZJrk&_nc_oc=AdrdAdGQc3maTj-84TiaIYnQphUKpWphrNtGtBTEDj8TnbzVuPEJzEGuoyn7mfOG8iU&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=fWnf4_EI38cmzAIiVDx25g&_nc_ss=7a32e&oh=00_Af1E4w5o4IJr55giwjIBfrHw5jnsJEWmKtipSoUHTCOyew&oe=69DEDB8A8" 
                  alt="Santo Domingo Modernity" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
