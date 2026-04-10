import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-slate-400 py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-24">
          {/* Brand & Mission */}
          <div className="lg:col-span-5 space-y-10">
            <Link to="/" className="inline-block bg-white/10 p-4 rounded-2xl backdrop-blur-md">
              <img 
                src="https://i.imgur.com/BP7EZOF.png" 
                alt="SLF Construcciones Logo" 
                className="h-24 md:h-32 w-auto"
                referrerPolicy="no-referrer"
              />
            </Link>
            <p className="text-lg font-light leading-relaxed max-w-md">
              Redefiniendo el paisaje interior de Santo Domingo a través de la precisión técnica y la excelencia estética en construcción ligera.
            </p>
            <div className="flex gap-6">
              <a href="#" className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-full hover:bg-primary hover:text-white transition-all duration-500"><Instagram size={20} /></a>
              <a href="#" className="w-12 h-12 bg-white/5 flex items-center justify-center rounded-full hover:bg-primary hover:text-white transition-all duration-500"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em]">Navegación</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><Link to="/" className="hover:text-primary transition-colors">Inicio</Link></li>
              <li><Link to="/servicios" className="hover:text-primary transition-colors">Servicios</Link></li>
              <li><Link to="/proyectos" className="hover:text-primary transition-colors">Portafolio</Link></li>
              <li><Link to="/nosotros" className="hover:text-primary transition-colors">Nuestra Esencia</Link></li>
              <li><Link to="/contacto" className="hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-8">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em]">Especialidades</h4>
            <ul className="space-y-4 text-sm font-light">
              <li className="hover:text-primary transition-colors cursor-default">Instalación de Sheetrock</li>
              <li className="hover:text-primary transition-colors cursor-default">Techos Arquitectónicos</li>
              <li className="hover:text-primary transition-colors cursor-default">Divisiones Elite</li>
              <li className="hover:text-primary transition-colors cursor-default">Remodelaciones</li>
              <li className="hover:text-primary transition-colors cursor-default">Construcción Ligera</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-8">
            <h4 className="text-white font-bold text-[10px] uppercase tracking-[0.4em]">Contacto</h4>
            <ul className="space-y-6 text-sm font-light">
              <li className="flex items-start gap-4">
                <MapPin size={18} className="text-primary shrink-0" />
                <span>Santo Domingo, República Dominicana</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-primary shrink-0" />
                <a href="tel:+18090000000" className="hover:text-primary transition-colors">+1 (809) 000-0000</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-primary shrink-0" />
                <a href="mailto:proyectos@slf.com.do" className="hover:text-primary transition-colors">proyectos@slf.com.do</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-40">
            © {new Date().getFullYear()} Slf Construcciones. Excelencia en cada junta.
          </p>
          <div className="flex gap-12 text-[10px] uppercase tracking-[0.2em] font-medium opacity-40">
            <a href="#" className="hover:opacity-100 transition-opacity">Privacidad</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
