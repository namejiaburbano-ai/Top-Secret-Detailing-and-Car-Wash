/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Star, 
  ChevronRight,
  Droplets,
  ShieldCheck,
  Zap,
  Sparkles
} from 'lucide-react';

const SERVICES = [
  {
    id: '01',
    tag: 'Básico',
    title: 'LAVADO EXTERIOR',
    desc: 'Limpieza completa de la carrocería con espuma activa, enjuague a presión y secado manual con microfibras premium.',
    price: 'Desde $8',
    img: 'https://images.unsplash.com/photo-1563557572165-cc16f6f7cdef?w=600&q=80'
  },
  {
    id: '02',
    tag: 'Interior',
    title: 'DETAILING INTERIOR',
    desc: 'Aspirado profundo, limpieza de tablero, acondicionamiento de plásticos, limpieza de tapizado y cristales interiores.',
    price: 'Desde $25',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80'
  },
  {
    id: '03',
    tag: 'Premium',
    title: 'FULL DETAILING',
    desc: 'Servicio completo de exterior e interior. Corrección de pintura, descontaminación, brillo y protección total.',
    price: 'Desde $80',
    img: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&q=80'
  },
  {
    id: '04',
    tag: 'Protección',
    title: 'CERAMIC COATING',
    desc: 'Protección cerámica de larga duración para la pintura. Repele agua, polvo y rayos UV. Brillo tipo espejo garantizado.',
    price: 'Desde $150',
    img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80'
  },
  {
    id: '05',
    tag: 'Corrección',
    title: 'PULIDO Y CORRECCIÓN',
    desc: 'Eliminación de rayones finos, oxidación y remolinos. Proceso de una o dos etapas según el estado de la pintura.',
    price: 'Desde $60',
    img: 'https://images.unsplash.com/photo-1594535182308-8ffbef3f7078?w=600&q=80'
  }
];

const REVIEWS = [
  {
    name: 'Carlos Rodríguez',
    initials: 'CR',
    text: 'Llevé mi Hilux y quedó como nueva. El trabajo de cerámica fue impresionante, la pintura tiene un brillo que no había visto antes. 100% recomendado, muy profesionales y atentos.',
    date: 'Hace 2 semanas'
  },
  {
    name: 'Andrea Morales',
    initials: 'AM',
    text: 'Excelente servicio de detailing interior. Removieron manchas que pensé que eran permanentes. El equipo es muy amable y el precio súper justo para la calidad que ofrecen.',
    date: 'Hace 1 mes'
  },
  {
    name: 'Diego Pacheco',
    initials: 'DP',
    text: 'Llevé mi BMW para pulido y corrección de pintura. El resultado superó todas mis expectativas. Se nota que saben lo que hacen, usan buenos productos y cuidan cada detalle.',
    date: 'Hace 3 semanas'
  }
];

const GALLERY = [
  { title: 'CERAMIC COATING', img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=900&q=80' },
  { title: 'INTERIOR', img: 'https://images.unsplash.com/photo-1606577924006-27d39b132ae2?w=500&q=80' },
  { title: 'EXTERIOR WASH', img: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=500&q=80' },
  { title: 'FULL DETAIL', img: 'https://images.unsplash.com/photo-1567037702233-3a44e1ee1f28?w=500&q=80' },
  { title: 'PAINT CORRECTION', img: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=500&q=80' },
  { title: 'PREMIUM DETAIL', img: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=500&q=80' }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => setFormStatus('idle'), 5000);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F3EE] font-['DM_Sans'] selection:bg-[#C9A84C] selection:text-[#080808]">
      
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 py-5 ${isScrolled ? 'bg-[#080808]/92 backdrop-blur-xl border-b border-[#252525] py-3.5' : ''}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#inicio" className="flex flex-col gap-0.5">
            <span className="font-['Bebas_Neue'] text-2xl tracking-[4px] text-[#C9A84C] leading-none">TOP SECRET</span>
            <span className="text-[10px] tracking-[3px] text-[#888888] uppercase">Car Wash & Detailing</span>
          </a>
          
          <ul className="hidden md:flex items-center gap-9">
            {['Inicio', 'Nosotros', 'Servicios', 'Galería', 'Reseñas', 'Contacto'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="text-[12.5px] font-medium tracking-[2px] uppercase text-[#F5F3EE]/70 hover:text-[#F5F3EE] transition-colors relative group">
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C9A84C] transition-all duration-300 group-hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a href="https://wa.me/593998362284" target="_blank" rel="noopener" className="hidden md:flex btn btn-primary px-6 py-2.5 text-[12px]">
              Reservar
            </a>
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-1 text-[#F5F3EE]">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-[#080808] z-[1100] flex flex-col items-center justify-center gap-10"
          >
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-6 right-6 text-[#F5F3EE]">
              <X size={32} />
            </button>
            {['Inicio', 'Nosotros', 'Servicios', 'Galería', 'Reseñas', 'Contacto'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-['Bebas_Neue'] text-5xl tracking-[4px] text-[#F5F3EE] hover:text-[#C9A84C] transition-colors"
              >
                {item}
              </a>
            ))}
            <a href="https://wa.me/593998362284" target="_blank" rel="noopener" className="btn btn-primary mt-5 text-lg">
              <MessageCircle size={20} className="mr-2" /> WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,8,8,0.95)_40%,rgba(8,8,8,0.4)_100%),url('https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=1600&q=80')] bg-center bg-cover"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(201,168,76,0.06)_0%,transparent_60%)]"></div>
        
        <div className="container mx-auto px-6 relative z-10 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-10 h-[1px] bg-[#C9A84C]"></div>
            <span className="text-[11px] tracking-[4px] uppercase text-[#C9A84C]">Quito, Ecuador · El Morlán</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-['Bebas_Neue'] text-[clamp(4rem,10vw,9rem)] leading-[0.9] tracking-[2px] mb-2"
          >
            TOP<br />SECRET
            <span className="block mt-1 font-['Playfair_Display'] italic text-[clamp(2rem,5vw,4.5rem)] text-[#C9A84C]">Car Wash & Detailing</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-[clamp(1rem,2vw,1.2rem)] text-[#F5F3EE]/65 max-w-[460px] my-8 leading-[1.7] font-light"
          >
            Tu vehículo merece un trato de primera. Lavado profesional, detailing completo y protección de pintura con los mejores productos del mercado.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <a href="https://wa.me/593998362284" target="_blank" rel="noopener" className="btn btn-primary">
              <MessageCircle size={18} className="mr-2" /> Reservar Ahora
            </a>
            <a href="#servicios" className="btn btn-outline">Ver Servicios</a>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute right-0 bottom-15 hidden lg:flex flex-col gap-6 p-8 bg-[#080808]/70 border border-[#252525] border-right-0 backdrop-blur-md"
        >
          {[
            { num: '5★', label: 'Calificación' },
            { num: '500+', label: 'Clientes satisfechos' },
            { num: '100%', label: 'Garantía de calidad' }
          ].map((stat, i) => (
            <div key={i}>
              <div className="font-['Bebas_Neue'] text-4xl text-[#C9A84C] leading-none">{stat.num}</div>
              <div className="text-[11px] tracking-[2px] uppercase text-[#888888]">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[10px] tracking-[3px] uppercase text-[#888888]">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#C9A84C] to-transparent animate-pulse"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="nosotros" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=800&q=80" 
                alt="Detailing profesional" 
                className="w-full h-[560px] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500" 
              />
              <div className="absolute top-5 left-5 right-[-20px] bottom-[-20px] border border-[#252525] -z-10"></div>
              <div className="absolute -bottom-5 -right-5 bg-[#C9A84C] text-[#080808] p-5 text-center hidden md:block">
                <div className="font-['Bebas_Neue'] text-4xl leading-none">5★</div>
                <div className="text-[10px] font-bold tracking-[2px] uppercase">Rating Google</div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="section-tag">Sobre Nosotros</span>
              <h2 className="section-title">La excelencia en cada <span className="text-[#C9A84C]">detalle</span></h2>
              <div className="divider"></div>
              <p className="section-subtitle mb-4">En Top Secret Car Wash & Detailing somos apasionados del mundo automotriz. Nuestro equipo de especialistas trabaja con los mejores productos y técnicas para devolver y mantener la belleza original de tu vehículo.</p>
              <p className="text-[#888888] text-sm leading-[1.7] mb-9">Ubicados en El Morlán, Quito, ofrecemos un servicio personalizado y de calidad premium. Desde un lavado básico hasta un detailing completo de alta gama, tu auto queda en las mejores manos.</p>
              
              <div className="grid grid-cols-2 gap-5">
                {[
                  { icon: <Droplets size={20} />, title: 'Productos Premium', text: 'Marcas de renombre internacional' },
                  { icon: <ShieldCheck size={20} />, title: 'Técnica Profesional', text: 'Procesos certificados' },
                  { icon: <Zap size={20} />, title: 'Garantía Total', text: 'Satisfacción garantizada' },
                  { icon: <Sparkles size={20} />, title: 'Servicio Rápido', text: 'Entrega puntual' }
                ].map((item, i) => (
                  <div key={i} className="p-5 bg-[#161616] border border-[#252525] border-l-2 border-l-[#C9A84C] hover:bg-[#C9A84C]/5 transition-all">
                    <div className="text-[#C9A84C] mb-2">{item.icon}</div>
                    <div className="text-[12px] font-bold tracking-[1px] uppercase mb-1">{item.title}</div>
                    <div className="text-[12px] text-[#888888]">{item.text}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 md:py-32 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="section-tag">Nuestros Servicios</span>
            <h2 className="section-title">Lo que hacemos por tu <span className="text-[#C9A84C]">vehículo</span></h2>
            <p className="section-subtitle mx-auto text-center">Cada servicio está diseñado para maximizar la apariencia y protección de tu auto.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0.5">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden aspect-[4/5] cursor-pointer"
              >
                <img src={service.img} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-50 group-hover:brightness-[0.35]" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="font-['Bebas_Neue'] text-6xl text-[#C9A84C]/20 leading-none mb-2 transition-colors group-hover:text-[#C9A84C]/50">{service.id}</div>
                  <div className="text-[10px] tracking-[3px] uppercase text-[#C9A84C] mb-2">{service.tag}</div>
                  <h3 className="font-['Bebas_Neue'] text-3xl tracking-[2px] mb-3">{service.title}</h3>
                  <p className="text-[13px] text-[#F5F3EE]/65 leading-[1.6] max-h-0 opacity-0 group-hover:max-h-32 group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    {service.desc}
                  </p>
                  <span className="inline-block mt-3 font-['Bebas_Neue'] text-xl text-[#C9A84C] tracking-[1px] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    {service.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galería" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <span className="section-tag">Galería</span>
            <h2 className="section-title">Nuestro <span className="text-[#C9A84C]">trabajo</span> habla solo</h2>
          </div>

          <div className="grid grid-cols-12 auto-rows-[280px] gap-2">
            {GALLERY.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group relative overflow-hidden ${
                  i === 0 ? 'col-span-12 md:col-span-5' : 
                  i === 1 ? 'col-span-12 md:col-span-3' : 
                  i === 2 ? 'col-span-12 md:col-span-4' : 
                  i === 3 ? 'col-span-12 md:col-span-4' : 
                  i === 4 ? 'col-span-12 md:col-span-4' : 
                  'col-span-12 md:col-span-4'
                }`}
              >
                <img src={item.img} alt={item.title} className="w-full h-full object-cover brightness-75 transition-all duration-700 group-hover:scale-105 group-hover:brightness-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <span className="font-['Bebas_Neue'] text-lg tracking-[2px] text-[#C9A84C]">{item.title}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reseñas" className="py-24 md:py-32 bg-[#111111]">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-5">
            <div>
              <span className="section-tag">Opiniones</span>
              <h2 className="section-title">Lo que dicen nuestros <span className="text-[#C9A84C]">clientes</span></h2>
            </div>
            <div className="text-left md:text-right">
              <div className="font-['Bebas_Neue'] text-8xl text-[#C9A84C] leading-none">5.0</div>
              <div className="flex md:justify-end gap-1 my-1 text-[#C9A84C]">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <div className="text-[12px] tracking-[2px] uppercase text-[#888888]">Google Reviews</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#161616] border border-[#252525] p-8 hover:border-[#C9A84C] transition-all duration-300 relative overflow-hidden group"
              >
                <div className="text-[#C9A84C] text-8xl absolute -top-2 right-5 opacity-10 font-serif pointer-events-none">"</div>
                <div className="flex gap-1 mb-4 text-[#C9A84C]">
                  {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <p className="text-[14px] text-[#F5F3EE]/75 leading-[1.7] mb-6 italic">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#C9A84C]/15 flex items-center justify-center font-['Bebas_Neue'] text-[#C9A84C] border border-[#C9A84C]">
                    {review.initials}
                  </div>
                  <div>
                    <div className="text-[13px] font-bold">{review.name}</div>
                    <div className="text-[11px] text-[#888888] tracking-[1px]">{review.date}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="mb-14">
            <span className="section-tag">Contacto</span>
            <h2 className="section-title">Agenda tu <span className="text-[#C9A84C]">servicio</span> hoy</h2>
            <p className="section-subtitle">Escríbenos o llámanos. Estamos listos para darte el mejor trato que tu vehículo merece.</p>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16">
            <div className="flex flex-col gap-8">
              {[
                { icon: <MapPin size={20} />, label: 'Ubicación', value: 'El Morlán, Quito 170502, Pichincha, Ecuador' },
                { icon: <Phone size={20} />, label: 'Teléfono / WhatsApp', value: '099 836 2284', link: 'https://wa.me/593998362284' },
                { icon: <Mail size={20} />, label: 'Correo Electrónico', value: 'info@topsecretdetailing.ec', link: 'mailto:info@topsecretdetailing.ec' },
                { icon: <Clock size={20} />, label: 'Horario', value: 'Lun – Sáb: 8am – 5pm | Dom: 9am – 2pm' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-11 h-11 bg-[#C9A84C]/15 border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[2px] uppercase text-[#C9A84C] mb-1">{item.label}</div>
                    {item.link ? (
                      <a href={item.link} className="text-[15px] hover:text-[#C9A84C] transition-colors">{item.value}</a>
                    ) : (
                      <div className="text-[15px]">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="h-[220px] border border-[#252525] overflow-hidden grayscale invert-[0.9] opacity-80 mt-2">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.7979019720367!2d-78.47985!3d-0.21600!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d59a5b6d7f7f7f%3A0x0!2zTop+Secret+Car+Wash!5e0!3m2!1ses!2sec!4v1700000000000"
                  className="w-full h-full border-none"
                  loading="lazy"
                ></iframe>
              </div>
            </div>

            <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] tracking-[2px] uppercase text-[#888888]">Nombre</label>
                  <input required type="text" className="bg-[#161616] border border-[#252525] p-3.5 text-sm outline-none focus:border-[#C9A84C] transition-all" placeholder="Tu nombre" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[11px] tracking-[2px] uppercase text-[#888888]">Teléfono</label>
                  <input type="tel" className="bg-[#161616] border border-[#252525] p-3.5 text-sm outline-none focus:border-[#C9A84C] transition-all" placeholder="0999 000 000" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] tracking-[2px] uppercase text-[#888888]">Correo Electrónico</label>
                <input required type="email" className="bg-[#161616] border border-[#252525] p-3.5 text-sm outline-none focus:border-[#C9A84C] transition-all" placeholder="tu@email.com" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] tracking-[2px] uppercase text-[#888888]">Servicio de Interés</label>
                <select className="bg-[#161616] border border-[#252525] p-3.5 text-sm outline-none focus:border-[#C9A84C] transition-all appearance-none cursor-pointer">
                  <option value="">Selecciona un servicio...</option>
                  <option>Lavado Exterior</option>
                  <option>Detailing Interior</option>
                  <option>Full Detailing</option>
                  <option>Ceramic Coating</option>
                  <option>Pulido y Corrección</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] tracking-[2px] uppercase text-[#888888]">Mensaje</label>
                <textarea className="bg-[#161616] border border-[#252525] p-3.5 text-sm outline-none focus:border-[#C9A84C] transition-all h-32 resize-none" placeholder="Cuéntanos sobre tu vehículo..."></textarea>
              </div>
              
              {formStatus === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#C9A84C]/10 border border-[#C9A84C] p-4 text-center text-sm text-[#C9A84C]"
                >
                  ✅ ¡Mensaje enviado! Te contactaremos pronto.
                </motion.div>
              )}

              <div className="flex flex-wrap gap-3 mt-2">
                <button type="submit" className="btn btn-primary flex-1 min-w-[180px] justify-center">Enviar Mensaje</button>
                <a href="https://wa.me/593998362284" target="_blank" rel="noopener" className="btn btn-outline flex-1 min-w-[180px] justify-center">
                  <MessageCircle size={18} className="mr-2" /> WhatsApp Directo
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080808] border-t border-[#252525] pt-16 pb-6">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#252525]">
            <div>
              <div className="font-['Bebas_Neue'] text-3xl tracking-[4px] text-[#C9A84C] mb-2">TOP SECRET</div>
              <div className="text-[10px] tracking-[3px] text-[#888888] uppercase mb-4">Car Wash & Detailing</div>
              <p className="text-[13px] text-[#888888] leading-[1.7] max-w-[260px]">El mejor cuidado automotriz de Quito. Porque tu vehículo merece lo mejor, cada vez.</p>
              <div className="flex gap-3 mt-5">
                {[<Instagram size={18} />, <Facebook size={18} />, <MessageCircle size={18} />].map((icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-[#161616] border border-[#252525] flex items-center justify-center hover:bg-[#C9A84C]/15 hover:border-[#C9A84C] transition-all hover:-translate-y-1">
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] tracking-[3px] uppercase text-[#C9A84C] mb-5">Servicios</div>
              <ul className="flex flex-col gap-2.5">
                {['Lavado Exterior', 'Detailing Interior', 'Full Detailing', 'Ceramic Coating', 'Pulido y Corrección'].map(item => (
                  <li key={item}><a href="#servicios" className="text-[13.5px] text-[#888888] hover:text-[#F5F3EE] hover:pl-1.5 transition-all">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[11px] tracking-[3px] uppercase text-[#C9A84C] mb-5">Horario</div>
              <div className="flex flex-col gap-2">
                {[
                  { day: 'Lun – Vie', time: '8am – 5pm' },
                  { day: 'Sábado', time: '8am – 5pm' },
                  { day: 'Domingo', time: '9am – 2pm' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between text-[13px]">
                    <span className="text-[#888888]">{item.day}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] tracking-[3px] uppercase text-[#C9A84C] mb-5">Contacto</div>
              <ul className="flex flex-col gap-2.5">
                <li><a href="tel:0998362284" className="text-[13.5px] text-[#888888] hover:text-[#F5F3EE]">099 836 2284</a></li>
                <li><a href="mailto:info@topsecretdetailing.ec" className="text-[13.5px] text-[#888888] hover:text-[#F5F3EE]">info@topsecretdetailing.ec</a></li>
                <li className="text-[13.5px] text-[#888888]">El Morlán, Quito, Ecuador 🇪🇨</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-[#888888]">
            <span>© 2025 Top Secret Car Wash & Detailing. Todos los derechos reservados.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#C9A84C]">Privacidad</a>
              <a href="#" className="hover:text-[#C9A84C]">Términos</a>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <div className="fixed bottom-8 right-8 z-[998] flex flex-col items-end gap-2 group">
        <span className="bg-[#111111] border border-[#252525] px-3.5 py-2 text-[12px] tracking-[1px] opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">¡Escríbenos ahora!</span>
        <a href="https://wa.me/593998362284" target="_blank" rel="noopener" className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center text-2xl shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_12px_40px_rgba(37,211,102,0.6)] transition-all">
          <MessageCircle size={28} />
        </a>
      </div>

    </div>
  );
}
