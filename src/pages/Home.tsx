import { Link } from 'react-router-dom';
import { catalog } from '../data/catalog';
import { ShieldCheck, Truck, Clock, FileText, Percent, MapPin, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

const fadeUpText = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="flex flex-col lg:flex-row items-center justify-between gap-12 py-8 lg:py-16 mx-auto max-w-7xl"
      >
        <div className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
          <motion.div variants={fadeUpText} className="inline-flex items-center gap-2 px-3 py-1 mb-8 text-xs font-bold tracking-widest text-slate-800 uppercase bg-amber-200 border border-amber-300 rounded-full">
            <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></span>
            Soy Yoshua Soto, tu Intermediario Comercial
          </motion.div>
          <motion.h1 variants={fadeUpText} className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight text-slate-900">
            Conecto <span className="text-blue-700 italic">grandes inventarios</span> con tus necesidades.
          </motion.h1>
          <motion.p variants={fadeUpText} className="text-slate-600 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
            Gestionamos tus compras directamente con proveedores mayoristas. Tú pagas, nosotros nos encargamos del almacén, la logística y el envío a la puerta de tu casa.
          </motion.p>
          <motion.div variants={fadeUpText} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <a
               href="#categorias"
               className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-slate-900 uppercase tracking-wider bg-amber-500 rounded-xl hover:bg-amber-400 shadow-xl shadow-amber-500/20 border border-amber-600 transition-all hover:-translate-y-0.5 w-full sm:w-auto"
            >
              Ver Catálogo
            </a>
            <a
               href="#como-funciona"
               className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold text-slate-700 uppercase tracking-wider bg-white border-2 border-slate-200 rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-all w-full sm:w-auto"
            >
              ¿Cómo funciona?
            </a>
          </motion.div>
          
          <motion.div variants={fadeUpText} className="flex flex-wrap items-center gap-6 mt-12 justify-center lg:justify-start text-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white border border-slate-200 shadow-sm rounded-full flex items-center justify-center text-blue-700">
                <MapPin size={18} />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">Entregas</span>
                <span className="text-slate-500 text-xs">Guarenas y Guatire</span>
              </div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-slate-200"></div>
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 bg-white border border-slate-200 shadow-sm rounded-full flex items-center justify-center text-blue-700">
                <Percent size={18} />
              </div>
               <div className="flex flex-col text-left">
                <span className="font-bold text-slate-800 text-xs uppercase tracking-wider">Comisión fija</span>
                <span className="text-slate-500 text-xs">Solo 15% del valor</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={fadeUpText} className="flex flex-wrap items-center gap-4 mt-8 justify-center lg:justify-start">
            <a 
              href="https://www.instagram.com/yoshuasoto033/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm group"
              aria-label="Instagram"
            >
              <Instagram size={22} className="text-pink-600 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="https://wa.me/584220331995" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm group"
              aria-label="WhatsApp"
            >
              <MessageCircle size={22} className="text-green-600 group-hover:scale-110 transition-transform" />
            </a>
          </motion.div>
        </div>

        <motion.div 
          variants={fadeUpText}
          className="flex-1 w-full flex justify-center lg:justify-end relative"
        >
          <div className="relative w-full max-w-[440px]">
            {/* Visual background shapes */}
            <div className="absolute top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full opacity-60 mix-blend-multiply filter blur-2xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-100 rounded-full opacity-60 mix-blend-multiply filter blur-2xl"></div>
            
            {/* Front Card Element */}
            <div className="relative z-10 w-full bg-white border border-slate-200 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] p-8 flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Resumen de Stock</span>
                <span className="px-2 py-1 bg-amber-100 text-amber-800 text-[10px] uppercase font-bold rounded ring-1 ring-amber-300">+500 Ítems</span>
              </div>
              
              <div className="space-y-3">
                {[
                  {name: 'Alimentos Básicos', qty: '150+'},
                  {name: 'Carnicería & Aves', qty: '50+'},
                  {name: 'Medicinas Básicas', qty: '200+'},
                  {name: 'Productos Higiene', qty: '120+'}
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2 px-3 hover:bg-slate-50 rounded-lg transition-colors">
                    <span className="font-bold text-sm text-slate-700">{item.name}</span>
                    <span className="text-xs font-mono text-blue-800 font-bold px-2 py-1 bg-blue-50 rounded">{item.qty} ítems</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 bg-slate-900 text-white rounded-xl p-6 text-center relative overflow-hidden">
                <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white opacity-5 rounded-full"></div>
                <div className="absolute -left-4 -top-4 w-12 h-12 bg-blue-600 opacity-20 rounded-full"></div>
                <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-2">Accesos Exclusivos</p>
                <p className="text-xl font-extrabold tracking-tight uppercase">Tarifas Mayorista</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Features */}
      <motion.section 
        id="como-funciona"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="scroll-mt-24 space-y-8"
      >
        <motion.div variants={fadeUpText} className="text-center px-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-800">¿Cómo funciona?</h2>
          <p className="mt-2 text-slate-500">Nuestro proceso de compra y envío simplificado.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {[
            { icon: Truck, title: 'Logística a tu Puerta', desc: 'Realizamos las entregas directamente a tu domicilio en Guarenas y Guatire.' },
            { icon: FileText, title: 'Factura Personalizada', desc: 'Entregamos factura detallada con todas tus compras. Transparencia total.' },
            { icon: Percent, title: 'Solo 15% de Comisión', desc: 'Nuestra gestión de compra, manejo y envío tiene un cargo único del 15%.' }
          ].map((feature, i) => (
            <motion.div variants={fadeUpText} key={i} className="flex flex-col items-center p-6 text-center bg-white rounded-xl border border-slate-200">
              <div className="p-3 mb-4 text-blue-700 bg-blue-50 rounded-lg">
                <feature.icon size={28} />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-800">{feature.title}</h3>
              <p className="text-sm text-slate-500">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Partners / Comercios */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="py-8 border-y border-slate-200 bg-slate-50"
      >
        <motion.div variants={fadeUpText} className="text-center px-4 mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">Comercios Aliados</h2>
          <p className="mt-2 text-slate-500 text-sm">Gestionamos tus compras en los principales mayoristas del país.</p>
        </motion.div>
        <motion.div variants={fadeUpText} className="flex flex-wrap justify-center items-center gap-8 md:gap-16 px-4">
          <div className="flex items-center gap-3 text-xl font-extrabold text-blue-800 tracking-tight">
             <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                <span className="text-xl">R</span>
             </div>
             RedVital
          </div>
          <div className="flex items-center gap-3 text-xl font-extrabold text-red-600 tracking-tight">
             <div className="w-10 h-10 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                <span className="text-xl">M</span>
             </div>
             Makro
          </div>
        </motion.div>
      </motion.section>

      {/* Categories Grid */}
      <motion.section 
        id="categorias" 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={staggerContainer}
        className="scroll-mt-24 space-y-6"
      >
        <motion.div variants={fadeUpText} className="flex flex-col md:flex-row justify-between items-end gap-4 px-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-800">Catálogo de Servicios</h2>
            <p className="mt-1 text-slate-500 text-sm">Explora nuestras categorías exclusivas para encargos al detal y mayor.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {catalog.map((cat, index) => {
            // Apply theme colors to icons
            const colorClasses = [
              "bg-orange-100 text-orange-600",
              "bg-red-100 text-red-600",
              "bg-blue-100 text-blue-600",
              "bg-teal-100 text-teal-600",
              "bg-emerald-100 text-emerald-600",
              "bg-purple-100 text-purple-600",
              "bg-amber-100 text-amber-600"
            ];
            const colorClass = colorClasses[index % colorClasses.length];

            return (
            <motion.div variants={fadeUpText} key={cat.id} className="h-full">
              <Link
                to={`/categoria/${cat.id}`}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-500 group min-h-[220px] h-full"
              >
                <div>
                  <div className={`w-12 h-12 ${colorClass} rounded-lg flex items-center justify-center mb-4`}>
                    <cat.icon size={24} />
                  </div>
                  <h3 className="font-bold text-lg text-slate-800">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {cat.description}
                  </p>
                </div>
                <span className="text-blue-700 text-sm font-bold flex items-center gap-2 mt-4">
                  Explorar &rarr;
                </span>
              </Link>
            </motion.div>
          )})}

          {/* Support Card */}
          <motion.div variants={fadeUpText} className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-xl p-6 flex flex-col justify-center items-center text-center min-h-[220px]">
            <p className="text-sm text-slate-700 font-bold italic">¿No encuentras lo que buscas?</p>
            <p className="text-xs text-slate-500 mt-2 px-4">Pregunta por disponibilidad de otros rubros mayoristas.</p>
            <div className="mt-4 text-2xl">📦</div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
