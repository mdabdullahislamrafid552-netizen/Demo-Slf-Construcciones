import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Header */}
      <section className="py-32 px-6 md:px-12 lg:px-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-8">
            <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">Consulta Privada</span>
            <h1 className="heading-display text-slate-900">Inicie su <span className="italic">Transformación</span></h1>
            <p className="text-xl text-muted font-light leading-relaxed">
              Estamos listos para aportar nuestra maestría técnica a su visión. Complete el formulario a continuación para una consulta detallada sobre su proyecto.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            {/* Info */}
            <div className="lg:col-span-5 space-y-16">
              <div className="space-y-12">
                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 bg-slate-50 text-primary flex items-center justify-center rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Phone size={28} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400">Línea Directa</h4>
                    <p className="text-2xl font-serif italic text-slate-900">+1 (809) 000-0000</p>
                    <p className="text-sm text-slate-500">Atención personalizada de Lunes a Viernes</p>
                  </div>
                </div>

                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 bg-slate-50 text-primary flex items-center justify-center rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Mail size={28} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400">Correspondencia</h4>
                    <p className="text-2xl font-serif italic text-slate-900">proyectos@slf.com.do</p>
                  </div>
                </div>

                <div className="flex items-start gap-8 group">
                  <div className="w-16 h-16 bg-slate-50 text-primary flex items-center justify-center rounded-2xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <MapPin size={28} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-slate-400">Sede Central</h4>
                    <p className="text-2xl font-serif italic text-slate-900">Santo Domingo, RD</p>
                    <p className="text-sm text-slate-500">Servicio exclusivo en el Gran Santo Domingo</p>
                  </div>
                </div>
              </div>

              {/* Decorative Map Placeholder */}
              <div className="aspect-video rounded-[40px] bg-slate-100 overflow-hidden relative group shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                  alt="Map" 
                  className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold text-[10px] uppercase tracking-widest text-slate-900">
                    <MapPin className="text-primary" size={16} />
                    Localizar Estudio
                  </div>
                </div>
              </div>
            </div>

            {/* Form - High End Refined */}
            <div className="lg:col-span-7">
              <div className="bg-slate-50 p-12 md:p-16 rounded-[48px] border border-slate-100 shadow-sm">
                <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 ml-1">Nombre Completo</label>
                      <input 
                        type="text" 
                        placeholder="Su nombre"
                        className="w-full px-0 py-4 border-b border-slate-200 focus:border-primary outline-none transition-all bg-transparent text-lg font-serif italic"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 ml-1">Teléfono</label>
                      <input 
                        type="tel" 
                        placeholder="809-000-0000"
                        className="w-full px-0 py-4 border-b border-slate-200 focus:border-primary outline-none transition-all bg-transparent text-lg font-serif italic"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 ml-1">Correo Electrónico</label>
                    <input 
                      type="email" 
                      placeholder="email@ejemplo.com"
                      className="w-full px-0 py-4 border-b border-slate-200 focus:border-primary outline-none transition-all bg-transparent text-lg font-serif italic"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 ml-1">Naturaleza del Proyecto</label>
                    <select className="w-full px-0 py-4 border-b border-slate-200 focus:border-primary outline-none transition-all bg-transparent text-lg font-serif italic appearance-none cursor-pointer">
                      <option>Residencial de Lujo</option>
                      <option>Espacio Corporativo</option>
                      <option>Local Comercial Premium</option>
                      <option>Techos y Detalles Arquitectónicos</option>
                    </select>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400 ml-1">Visión del Proyecto</label>
                    <textarea 
                      rows={4}
                      placeholder="Describa brevemente sus requerimientos..."
                      className="w-full px-0 py-4 border-b border-slate-200 focus:border-primary outline-none transition-all bg-transparent text-lg font-serif italic resize-none"
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full btn-premium py-6 flex items-center justify-center gap-4 text-sm uppercase tracking-[0.2em]">
                    Enviar Solicitud de Consulta <ArrowRight size={20} />
                  </button>
                  
                  <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest leading-relaxed">
                    Su información será tratada con absoluta confidencialidad por nuestro equipo técnico.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
