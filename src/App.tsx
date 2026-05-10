/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { 
  Calendar, 
  MapPin, 
  QrCode, 
  Users, 
  Target, 
  Clock, 
  ChevronRight, 
  Instagram, 
  Linkedin, 
  Mail, 
  ExternalLink,
  Zap,
  Briefcase,
  FileText,
  MessageSquare,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Constants & Data ---

const OBJECTIVES = [
  {
    icon: <Briefcase className="w-8 h-8 text-blue-600" />,
    title: "Vínculo Empresarial",
    description: "Conectar a los futuros profesionales con el tejido empresarial real de las Islas Canarias."
  },
  {
    icon: <Zap className="w-8 h-8 text-amber-500" />,
    title: "Habilidades Digitales",
    description: "Potenciar competencias tecnológicas clave para la gestión administrativa moderna."
  },
  {
    icon: <Target className="w-8 h-8 text-emerald-600" />,
    title: "Networking Estratégico",
    description: "Fomentar relaciones profesionales entre alumnos, docentes y expertos del sector servicios."
  }
];

const SCHEDULE = [
  { time: "09:00 - 09:30", event: "Recepción y Acreditación", icon: <Users className="w-5 h-5" /> },
  { time: "09:30 - 10:00", event: "Apertura Institucional", icon: <Award className="w-5 h-5" /> },
  { time: "10:00 - 11:30", event: "Ponencia: El Rol del Asistente a Dirección en el Sector Turístico Canario", icon: <MessageSquare className="w-5 h-5" /> },
  { time: "11:30 - 12:00", event: "Pausa Café & Networking Hub", icon: <Clock className="w-5 h-5" /> },
  { time: "12:00 - 13:30", event: "Mesa Redonda: Transformación Digital y Soft Skills", icon: <Zap className="w-5 h-5" /> },
  { time: "13:30 - 14:00", event: "Clausura y Sorteo de Mentorías", icon: <ChevronRight className="w-5 h-5" /> }
];

const SPEAKERS = [
  {
    name: "Elena Rodríguez",
    role: "Directora de Operaciones, Lopesan Group",
    badge: "Empresa local",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=400&auto=format&fit=crop"
  },
  {
    name: "Marco Santana",
    role: "Estratega de Transformación Digital",
    badge: "Innovación",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&h=400&auto=format&fit=crop"
  },
  {
    name: "Sofía Martínez",
    role: "Consultora de Protocolo y RR.HH.",
    badge: "Empresa local",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&h=400&auto=format&fit=crop"
  }
];

const QR_HUBS = [
  { icon: <FileText className="w-10 h-10" />, label: "Inscripción", color: "bg-blue-50 text-blue-600", link: "#", isRegistration: true },
  { icon: <QrCode className="w-10 h-10" />, label: "Programa Digital", color: "bg-amber-50 text-amber-600", link: "#programa" },
  { icon: <Linkedin className="w-10 h-10" />, label: "Networking LinkedIn", color: "bg-blue-50 text-blue-600", link: "https://www.linkedin.com" },
  { icon: <MessageSquare className="w-10 h-10" />, label: "Encuesta Final", color: "bg-green-50 text-emerald-700", link: "#", isSurvey: true }
];

// --- Components ---

const SurveyModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [rating, setRating] = useState(0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white rounded-[2rem] p-8 md:p-10 max-w-xl w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-900 mb-4">¡Gracias por tu participación!</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Tus respuestas nos ayudan a mejorar la inserción laboral en Canarias y a ofrecer mejores jornadas en el futuro.
                </p>
                <button
                  onClick={onClose}
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                >
                  Cerrar
                </button>
              </motion.div>
            ) : (
              <>
                <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <Clock className="w-6 h-6 rotate-45" />
                </button>
                <h3 className="text-3xl font-extrabold text-slate-900 mb-2">Encuesta de Satisfacción</h3>
                <p className="text-slate-500 mb-8">Tu feedback es vital para nosotros.</p>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Valoración General</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className={`p-2 rounded-lg transition-colors ${rating >= star ? 'text-amber-500 bg-amber-50' : 'text-slate-300 bg-slate-50'}`}
                        >
                          <Target className="w-6 h-6" />
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">¿Qué ponencia te resultó más útil?</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Nombre de la charla o ponente"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">¿Cómo valoras el uso de herramientas digitales (QR)?</label>
                    <select 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none bg-white"
                    >
                      <option value="">Selecciona una opción</option>
                      <option value="muy_mala">Muy mala</option>
                      <option value="mala">Mala</option>
                      <option value="regular">Regular</option>
                      <option value="buena">Buena</option>
                      <option value="excelente">Excelente</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Comentarios adicionales</label>
                    <textarea 
                      placeholder="Cuéntanos más..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all outline-none resize-none"
                    />
                  </div>

                  <button
                    disabled={isSubmitting || rating === 0}
                    type="submit"
                    className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 ${
                      isSubmitting || rating === 0 ? 'bg-emerald-300 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700 hover:shadow-emerald-500/25 active:scale-[0.98]'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      'Enviar Feedback'
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const RegistrationModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white rounded-[2rem] p-8 md:p-10 max-w-xl w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-extrabold text-slate-900 mb-4">¡Inscripción realizada!</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Te esperamos el 15 de mayo. Recibirás un correo electrónico con tu código QR de acceso y el programa completo en unos minutos.
                </p>
                <button
                  onClick={onClose}
                  className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  Entendido
                </button>
              </motion.div>
            ) : (
              <>
                <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <Clock className="w-6 h-6 rotate-45" />
                </button>
                <h3 className="text-3xl font-extrabold text-slate-900 mb-2">Formulario de Inscripción</h3>
                <p className="text-slate-500 mb-8">Completa tus datos para reservar tu plaza en la jornada.</p>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Nombre y Apellidos</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Ej: María González Pérez"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Correo electrónico</label>
                    <input 
                      required
                      type="email" 
                      placeholder="usuario@ejemplo.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Perfil</label>
                    <select 
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none bg-white"
                    >
                      <option value="">Selecciona tu perfil</option>
                      <option value="alumno">Alumno</option>
                      <option value="empresa">Empresa</option>
                      <option value="ponente">Ponente</option>
                      <option value="antiguo_alumno">Antiguo Alumno</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      ¿Necesidades alimenticias? <span className="font-normal text-slate-400">(Opcional)</span>
                    </label>
                    <textarea 
                      placeholder="Alergias, intolerancias, dieta vegetariana..."
                      rows={2}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none resize-none"
                    />
                  </div>

                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 ${
                      isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-blue-500/25 active:scale-[0.98]'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Procesando...
                      </>
                    ) : (
                      'Enviar Inscripción'
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Navbar = ({ onOpenRegistration }: { onOpenRegistration: () => void }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Briefcase className="text-white w-6 h-6" />
          </div>
          <span className={`font-bold text-xl tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>AD Canarias</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Programa', 'Ponentes', 'QR Hub'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className={`${scrolled ? 'text-slate-600' : 'text-white/90'} hover:text-blue-500 transition-colors cursor-pointer`}
            >
              {item}
            </a>
          ))}
          <button 
            onClick={onOpenRegistration}
            className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/20"
          >
            Inscripción
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [showQR, setShowQR] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1540575861501-7c00117fb3f9?q=80&w=2000&auto=format&fit=crop" 
          alt="Conference Hall" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-blue-500/20 border border-blue-400/30 px-4 py-1.5 rounded-full text-blue-300 text-sm font-semibold uppercase tracking-wider mb-6">
            Ciclo: Asistencia a la Dirección
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold max-w-4xl mx-auto leading-tight mb-8">
            Jornada de Orientación Profesional
          </h1>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-10 text-lg md:text-xl text-slate-200">
            <div className="flex items-center gap-2">
              <Calendar className="w-6 h-6 text-blue-400" />
              <span>15 de Mayo, 2026</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-blue-400" />
              <span>Salón de Actos - Edificio Central</span>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowQR(true)}
            className="group flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-full font-bold text-lg shadow-2xl transition-all hover:bg-slate-50 mx-auto"
          >
            <QrCode className="w-6 h-6 group-hover:rotate-12 transition-transform" />
            Generar mi Acreditación (QR)
          </motion.button>
        </motion.div>
      </div>

      {/* Modal for QR Placeholder */}
      <AnimatePresence>
        {showQR && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/90 backdrop-blur-md"
            onClick={() => setShowQR(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-10 max-w-sm w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full aspect-square bg-slate-100 rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=Acreditacion_AD_Canarias" 
                  alt="QR Code" 
                  className="w-48 h-48"
                />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Tu Acreditación</h3>
              <p className="text-slate-600 text-sm mb-6">Muestra este código en la entrada del Salón de Actos para registrar tu asistencia.</p>
              <button 
                onClick={() => setShowQR(false)}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                Cerrar
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default function App() {
  const [showRegistration, setShowRegistration] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-700 scroll-smooth">
      <Navbar onOpenRegistration={() => setShowRegistration(true)} />
      
      <RegistrationModal 
        isOpen={showRegistration} 
        onClose={() => setShowRegistration(false)} 
      />

      <SurveyModal
        isOpen={showSurvey}
        onClose={() => setShowSurvey(false)}
      />
      <main>
        <Hero />

        {/* Objectives Section */}
        <section id="objetivos" className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Nuestra Meta</h2>
              <h3 className="text-4xl font-extrabold text-slate-900 mb-4">Objetivos de la Jornada</h3>
              <p className="text-slate-600 text-lg">Impulsando la excelencia y la profesionalización del sector servicios en Canarias.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {OBJECTIVES.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-3xl bg-slate-50 border border-slate-100 shadow-sm transition-all"
                >
                  <div className="mb-6">{item.icon}</div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Schedule Section */}
        <section id="programa" className="py-24 bg-slate-50">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4">Cronograma de Actividades</h2>
              <p className="text-slate-600">Planificación detallada para una mañana de alto impacto profesional.</p>
            </div>
            <div className="space-y-4">
              {SCHEDULE.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="w-32 flex-shrink-0 text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full text-center">
                    {item.time}
                  </div>
                  <div className="flex-1 flex items-center gap-4">
                    <div className="text-slate-400 p-2 bg-slate-50 rounded-lg group-hover:text-blue-500 transition-colors">
                      {item.icon}
                    </div>
                    <span className="text-lg font-semibold text-slate-800">{item.event}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Speakers Section */}
        <section id="ponentes" className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h3 className="text-4xl font-bold text-slate-900 mb-2">Expertos Invitados</h3>
              <p className="text-slate-600">Líderes que están redefiniendo el sector en el archipiélago.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-10">
              {SPEAKERS.map((speaker, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="relative group bg-slate-50 rounded-[2.5rem] overflow-hidden shadow-sm border border-slate-100"
                >
                  <div className="aspect-square overflow-hidden">
                    <img 
                      src={speaker.image} 
                      alt={speaker.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-8 text-center">
                    <span className="inline-block px-3 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-tighter rounded-full mb-4">
                      {speaker.badge}
                    </span>
                    <h4 className="text-2xl font-extrabold text-slate-900 leading-tight mb-1">{speaker.name}</h4>
                    <p className="text-slate-500 text-sm font-medium">{speaker.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* QR Hub Panel */}
        <section id="qr-hub" className="py-24 bg-slate-900 text-white overflow-hidden">
          <div className="container mx-auto px-6 relative">
            {/* Background pattern */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
              <QrCode className="w-[800px] h-[800px]" />
            </div>

            <div className="max-w-4xl mx-auto text-center mb-16 relative z-10">
              <h3 className="text-4xl font-extrabold mb-4">Digital Access Hub</h3>
              <p className="text-slate-400 text-lg">Accede a todos los recursos del evento de forma instantánea.</p>
              <div className="mt-4 flex items-center justify-center gap-2 text-amber-400 font-medium">
                <QrCode className="w-5 h-5" />
                <span>Escanea los códigos QR físicos durante el evento</span>
              </div>
            </div>

            <div id="inscripción" className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto relative z-10">
              {QR_HUBS.map((hub, idx) => (
                <motion.a
                  key={idx}
                  href={hub.link}
                  target={hub.link.startsWith('http') ? "_blank" : undefined}
                  rel={hub.link.startsWith('http') ? "noopener noreferrer" : undefined}
                  onClick={(e) => {
                    if (hub.isRegistration) {
                      e.preventDefault();
                      setShowRegistration(true);
                    } else if (hub.isSurvey) {
                      e.preventDefault();
                      setShowSurvey(true);
                    }
                  }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`${hub.color} p-8 rounded-[2rem] flex flex-col items-center justify-center text-center transition-all group cursor-pointer`}
                >
                  <div className="mb-4 transform group-hover:scale-110 transition-transform">
                    {hub.icon}
                  </div>
                  <span className="font-bold text-sm leading-tight">{hub.label}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/CTA */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-6 text-center max-w-2xl">
            <h3 className="text-3xl font-bold mb-6">¿Dudas sobre el evento?</h3>
            <p className="text-blue-100 mb-10">Nuestro equipo de coordinación está disponible para resolver todas tus consultas sobre la jornada y el proceso de acreditación.</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a href="mailto:info@jornadasadcanarias.es" className="flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors">
                <Mail className="w-5 h-5" /> Contactar ahora
              </a>
              <div className="flex items-center justify-center gap-6 px-4">
                <a href="#" className="hover:text-blue-200 transition-colors"><Instagram className="w-6 h-6" /></a>
                <a href="#" className="hover:text-blue-200 transition-colors"><Linkedin className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2 opacity-50">
              <Briefcase className="w-5 h-5" />
              <span className="font-bold tracking-tight">AD Canarias 2026</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-500 font-medium">
              <a href="#" className="hover:text-blue-600">Aviso Legal</a>
              <a href="#" className="hover:text-blue-600">Política de Privacidad (RGPD)</a>
              <a href="#" className="hover:text-blue-600">Cookies</a>
            </div>
          </div>
          <div className="mt-8 text-center text-slate-400 text-[10px] uppercase tracking-widest">
            Diseñado para la formación profesional de Canarias • © 2026
          </div>
        </div>
      </footer>
    </div>
  );
}
