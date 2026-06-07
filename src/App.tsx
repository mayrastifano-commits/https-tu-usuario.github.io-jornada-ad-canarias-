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
  ChevronLeft,
  ChevronRight, 
  Instagram, 
  Linkedin, 
  Mail, 
  Zap,
  Briefcase,
  FileText,
  MessageSquare,
  Award,
  Coffee,
  CheckCircle,
  GraduationCap,
  HelpCircle,
  Menu,
  X,
  Compass,
  ArrowRight,
  Download,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { jsPDF } from 'jspdf';

// @ts-ignore
import carolinaPerezImg from './assets/images/carolina_perez_1780835830092.png';
// @ts-ignore
import manuelHernandezImg from './assets/images/manuel_hernandez_1780836019012.png';
// @ts-ignore
import heroStudentLaptopImg from './assets/images/hero_student_laptop_1780836517269.png';
// @ts-ignore
import iesLogoImg from './assets/images/ies_ab_logo_1780837308873.png';

// --- Constants & Data matching the real flyer ---

const OBJECTIVES = [
  {
    icon: <HelpCircle className="w-10 h-10 text-[#E27E12]" />,
    title: "Aclarar Dudas",
    description: "Aclara todas tus dudas y descubre salidas profesionales para encaminar tu carrera con éxito y confianza."
  },
  {
    icon: <Users className="w-10 h-10 text-[#E27E12]" />,
    title: "Conocer Profesionales",
    description: "Conecta y aprende directamente de profesionales en activo de Recursos Humanos y Emprendimiento local."
  },
  {
    icon: <Zap className="w-10 h-10 text-[#E27E12]" />,
    title: "Talleres Prácticos",
    description: "Aprende competencias clave, habilidades blandas y dinámicas para destacar en entrevistas laborales."
  },
  {
    icon: <Target className="w-10 h-10 text-[#E27E12]" />,
    title: "Orientación Personalizada",
    description: "Recibe orientación clara y enfocada en maximizar tu inserción en el mercado laboral y turístico de Canarias."
  }
];

const SCHEDULE = [
  { 
    time: "09:00", 
    event: "Acreditación y recepción de asistentes", 
    icon: <Users className="w-5 h-5" />, 
    detail: "Entrega de acreditaciones oficiales y bienvenida en el hall principal." 
  },
  { 
    time: "09:30", 
    event: "Inauguración oficial", 
    icon: <Award className="w-5 h-5" />, 
    detail: "Apertura institucional a cargo del equipo directivo del IES Agustín de Betancourt." 
  },
  { 
    time: "10:00", 
    event: "Ponencia: Recursos Humanos y empleabilidad", 
    icon: <Briefcase className="w-5 h-5" />, 
    detail: "A cargo de Carolina Pérez: 'Competencias profesionales más demandadas en Canarias'." 
  },
  { 
    time: "10:45", 
    event: "Ponencia: Servicio Canario de Empleo", 
    icon: <Zap className="w-5 h-5" />, 
    detail: "A cargo de Manuel Hernández: 'Cómo mejorar la empleabilidad y destacar en entrevistas.'" 
  },
  { 
    time: "11:30", 
    event: "Coffee Break", 
    icon: <Coffee className="w-5 h-5" />, 
    detail: "Café de cortesía, descanso, networking y revitalización." 
  },
  { 
    time: "12:00", 
    event: "Mesa redonda", 
    icon: <MessageSquare className="w-5 h-5" />, 
    detail: "Sección de debate abierto sobre los retos y el futuro del sector de la Asistencia a la Dirección." 
  },
  { 
    time: "13:00", 
    event: "Networking profesional", 
    icon: <Users className="w-5 h-5" />, 
    detail: "Intercambio de contactos, resolución de dudas y mentorías de empleo." 
  },
  { 
    time: "14:00", 
    event: "Clausura y encuesta de satisfacción", 
    icon: <CheckCircle className="w-5 h-5" />, 
    detail: "Valoración final del evento por parte de los asistentes y cierre de la jornada." 
  }
];

const SPEAKERS = [
  {
    name: "Carolina Pérez",
    role: "Responsable de Recursos Humanos",
    topic: "“Competencias profesionales más demandadas en Canarias”",
    badge: "Recursos Humanos",
    image: carolinaPerezImg,
    color: "from-orange-500 to-[#E27E12]"
  },
  {
    name: "Manuel Hernández",
    role: "Técnico del Servicio Canario de Empleo",
    topic: "“Cómo mejorar la empleabilidad y destacar en entrevistas”",
    badge: "Servicio de Empleo",
    image: manuelHernandezImg,
    color: "from-[#0B2144] to-blue-900"
  }
];

const QR_HUBS = [
  { icon: <FileText className="w-6 h-6" />, label: "Inscripción rápida", desc: "Asegura tu plaza gratis en segundos", key: "registration" },
  { icon: <QrCode className="w-6 h-6" />, label: "Programa Digital", desc: "Explora horas y ponencias detalladas", key: "programme" },
  { icon: <Linkedin className="w-6 h-6" />, label: "LinkedIn Connect", desc: "Red de contactos profesionales de la jornada", key: "linkedin" },
  { icon: <MessageSquare className="w-6 h-6" />, label: "Encuesta de Calidad", desc: "Valora y mejora el evento educativo", key: "survey" }
];

const FAQS = [
  {
    question: "¿Quién puede asistir a la jornada y cuál es el coste?",
    answer: "La asistencia es completamente gratuita. Está dirigida principalmente a alumnos de Formación Profesional de Asistencia a la Dirección, Bachillerato, Universitarios y profesionales o tutores implicados con el IES Agustín de Betancourt. Por limitaciones de aforo del Salón de Actos del Centro, es recomendable e indispensable realizar la inscripción online previa de forma gratuita para asegurar tu plaza."
  },
  {
    question: "¿Dónde se ubica exactamente y cómo se accede al Salón de Actos del Centro?",
    answer: "La jornada se llevará a cabo íntegramente en el Salón de Actos de nuestro centro educativo, el IES Agustín de Betancourt, ubicado en la Calle Polígono El Tejar, s/n, en el Puerto de la Cruz, Santa Cruz de Tenerife. Una vez dentro de las instalaciones, encontrarás una señalización clara y alumnos coordinadores que te indicarán el camino directo."
  },
  {
    question: "¿Hay zonas de aparcamiento disponibles o transporte público recomendado?",
    answer: "Sí, el Polígono Industrial El Tejar cuenta con múltiples zonas colindantes de aparcamiento público gratuito de fácil acceso en las inmediaciones del instituto. Si prefieres utilizar el transporte público, la Estación de Guaguas del Puerto de la Cruz (con líneas TITSA interurbanas) se encuentra a pocos minutos a pie de nuestro centro."
  },
  {
    question: "¿Se entregará un certificado oficial de asistencia?",
    answer: "¡Sí! Todos los asistentes registrados que asistan a las ponencias y completen la encuesta de valoración digital al finalizar la jornada recibirán en su correo electrónico un Certificado Digital de Participación expedido oficialmente por la directiva del IES Agustín de Betancourt, ideal para enriquecer tu formación académica y currículum profesional."
  },
  {
    question: "¿Qué debo presentar para la entrada de acreditación el día del evento?",
    answer: "Al realizar la preinscripción, habrás recibido un correo de confirmación de plaza. Recomendamos traer tu teléfono móvil para mostrar el código QR asignado o indicar tu nombre en la mesa de entrada. Sugerimos llegar con un margen de 15 minutos (a partir de las 08:45 h) para agilizar el registro y facilitar el inicio puntual de la inauguración."
  }
];

const TESTIMONIALS = [
  {
    initials: "DM",
    name: "David Martínez",
    role: "Graduado en Asistencia a la Dirección",
    quote: "Esta jornada de orientación profesional me ayudó a decidir mi rumbo laboral con total seguridad. Las ponencias sobre reclutamiento de personal y competencias canarias me dieron las herramientas estratégicas para conseguir mi primer empleo inmediato."
  },
  {
    initials: "LT",
    name: "Laura Torres",
    role: "Graduada en Administración y Finanzas",
    quote: "Conectar con profesionales de Recursos Humanos en este evento me abrió las puertas a mis prácticas en una gran cadena hotelera de Tenerife. Entender qué buscan hoy en día las empresas marca la diferencia absoluta para destacar."
  },
  {
    initials: "AR",
    name: "Alejandro Ramos",
    role: "Graduado en Sistemas de Telecomunicaciones e Informáticos",
    quote: "Asistir me permitió enfocar mis destrezas tecnológicas hacia el sector digital y de servicios de las islas. El taller de entrevistas y habilidades blandas me dio la seguridad necesaria para mi primera inclusión laboral de forma viable."
  }
];

// --- Sub-components ---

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
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-[#0B2144] mb-3">¡Gracias por tu valoración!</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Tus respuestas nos ayudan a mejorar las jornadas de inserción laboral año tras año. ¡Agradecemos mucho tu tiempo!
                </p>
                <button
                  onClick={onClose}
                  className="w-full bg-[#E27E12] text-white py-3 rounded-xl font-bold hover:bg-amber-700 transition-colors"
                >
                  Cerrar
                </button>
              </motion.div>
            ) : (
              <>
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="text-2xl font-black text-[#0B2144] mb-1">Encuesta de Calidad</h3>
                <p className="text-slate-500 text-sm mb-6">Comparte tu opinión para seguir impulsando el mejor talento.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">¿Cómo valoras el evento en general?</label>
                    <div className="flex justify-between items-center gap-2 mt-2">
                      {[1, 2, 3, 4, 5].map((num) => {
                        const isSelected = rating === num;
                        const colors = [
                          { bg: "hover:bg-rose-50 hover:border-rose-300", active: "bg-rose-500 text-white border-rose-500 shadow-md shadow-rose-500/20" },
                          { bg: "hover:bg-amber-50 hover:border-amber-300", active: "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20" },
                          { bg: "hover:bg-yellow-50 hover:border-yellow-400", active: "bg-yellow-500 text-slate-900 border-yellow-500 shadow-md shadow-yellow-500/20" },
                          { bg: "hover:bg-orange-50 hover:border-orange-300", active: "bg-[#E27E12] text-white border-[#E27E12] shadow-md shadow-orange-500/20" },
                          { bg: "hover:bg-emerald-50 hover:border-emerald-300", active: "bg-emerald-500 text-white border-emerald-500 shadow-md shadow-emerald-500/20" }
                        ];
                        const activeClass = colors[num - 1].active;
                        const hoverClass = colors[num - 1].bg;

                        return (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setRating(num)}
                            className={`w-11 h-11 rounded-full border flex items-center justify-center font-bold text-base transition-all duration-300 ${
                              isSelected 
                                ? activeClass
                                : `border-slate-200 text-slate-600 bg-white ${hoverClass}`
                            }`}
                          >
                            {num}
                          </button>
                        );
                      })}
                    </div>
                    {/* Low-High Indicators */}
                    <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-400 mt-2 px-0.5 uppercase tracking-wider">
                      <span>Por mejorar</span>
                      <span>Excelente</span>
                    </div>

                    {rating > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-3.5 p-2 px-3 bg-slate-50 border border-slate-100 rounded-xl text-center"
                      >
                        <span className="text-xs font-bold text-slate-705">
                          Tu valoración: {" "}
                          <span className={`font-black ${
                            rating === 1 ? 'text-rose-500' :
                            rating === 2 ? 'text-amber-500' :
                            rating === 3 ? 'text-yellow-600' :
                            rating === 4 ? 'text-orange-500' :
                            'text-emerald-600'
                          }`}>
                            {rating === 1 && "1/5 — Insuficiente 😞"}
                            {rating === 2 && "2/5 — Regular 😐"}
                            {rating === 3 && "3/5 — Bueno 🙂"}
                            {rating === 4 && "4/5 — ¡Muy bueno! 😃"}
                            {rating === 5 && "5/5 — ¡Excelente, superó expectativas! 🚀"}
                          </span>
                        </span>
                      </motion.div>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">¿Qué ponencia te resultó más valiosa?</label>
                    <select 
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#E27E12] focus:ring-2 focus:ring-orange-500/10 transition-all outline-none text-sm bg-white cursor-pointer font-semibold text-slate-800"
                    >
                      <option value="">Selecciona la ponencia...</option>
                      <option value="Carolina Pérez — Competencias profesionales más demandadas en Canarias">
                        Carolina Pérez — “Competencias profesionales más demandadas en Canarias”
                      </option>
                      <option value="Manuel Hernández — Cómo mejorar la empleabilidad y destacar en entrevistas">
                        Manuel Hernández — “Cómo mejorar la empleabilidad y destacar en entrevistas”
                      </option>
                      <option value="Ambas">Ambas ponencias por igual</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Sugerencias o comentarios adicionales</label>
                    <textarea 
                      placeholder="Escribe aquí tu opinión sobre la jornada..."
                      rows={3}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#E27E12] focus:ring-2 focus:ring-orange-500/10 transition-all outline-none resize-none text-sm"
                    />
                  </div>

                  <button
                    disabled={isSubmitting || rating === 0}
                    type="submit"
                    className={`w-full py-3 rounded-xl font-bold text-white transition-all shadow-md flex items-center justify-center gap-2 ${
                      isSubmitting || rating === 0 ? 'bg-orange-300 cursor-not-allowed' : 'bg-[#E27E12] hover:bg-amber-700 active:scale-[0.98]'
                    }`}
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar Valoración'}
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
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-[#0B2144] mb-3">¡Te has registrado con éxito!</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Te esperamos el 15 de Mayo de 2026. Recibirás tu confirmación e indicaciones por correo electrónico en los próximos minutos.
                </p>
                <button
                  onClick={onClose}
                  className="w-full bg-[#0B2144] text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                >
                  Entendido, ¡gracias!
                </button>
              </motion.div>
            ) : (
              <>
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="text-2xl font-black text-[#0B2144] mb-1">Reserva de Plaza Gratis</h3>
                <p className="text-slate-500 text-sm mb-6">Completa tus datos para registrarte en la I Jornada de Orientación Profesional.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Nombre Completo</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Ej: Sofía Pérez Ramos"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#E27E12] focus:ring-2 focus:ring-orange-500/10 transition-all outline-none text-sm"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Correo Electrónico</label>
                    <input 
                      required
                      type="email" 
                      placeholder="sofia@ejemplo.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#E27E12] focus:ring-2 focus:ring-orange-500/10 transition-all outline-none text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Nivel de estudios / Perfil</label>
                    <select 
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#E27E12] focus:ring-2 focus:ring-orange-500/10 transition-all outline-none text-sm bg-white"
                    >
                      <option value="">Selecciona tu perfil</option>
                      <option value="Grado Superior">Grado Superior Asistencia a Dirección</option>
                      <option value="Otros Grados">Otros Grados de Formación Profesional</option>
                      <option value="Bachillerato">Bachillerato / Universidad</option>
                      <option value="Profesional">Profesional del Sector / Empresa</option>
                    </select>
                  </div>

                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="w-full py-3 rounded-xl font-bold text-white bg-[#E27E12] hover:bg-amber-700 active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-2 mt-2"
                  >
                    {isSubmitting ? 'Inscribiendo...' : 'Registrarme Gratis'}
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

const AvisoLegalModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-2xl font-black text-[#0B2144] mb-1 uppercase font-serif tracking-tight">Aviso Legal</h3>
            <p className="text-[#E27E12] text-xs font-black uppercase tracking-wider mb-4">Información Legal y Obligaciones</p>
            
            <div className="text-slate-600 text-xs md:text-sm space-y-4 max-h-[50vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">1. Información General</h4>
                <p className="leading-relaxed">
                  En cumplimiento con el deber de información dispuesto en la legislación aplicable, se facilitan a continuación los siguientes datos de información general de este sitio web:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Entidad Organizadora:</strong> IES Agustín de Betancourt.</li>
                  <li><strong>Dirección:</strong> Calle Polígono El Tejar, s/n, 38400 Puerto de la Cruz, Santa Cruz de Tenerife, España.</li>
                  <li><strong>Contacto General:</strong> <a href="mailto:info@iesagustindebetancourt.es" className="text-[#E27E12] font-semibold hover:underline">info@iesagustindebetancourt.es</a></li>
                  <li><strong>Finalidad del Sitio:</strong> Difusión y gestión informativa del evento académico gratuito "I Jornada de Orientación Profesional 2026".</li>
                </ul>
              </section>

              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">2. Propiedad Intelectual y Uso del Contenido</h4>
                <p className="leading-relaxed">
                  Todos los contenidos expuestos en esta web (incluyendo textos, imágenes, logos, combinaciones de colores, estructura y diseño visual) están protegidos por derechos de propiedad intelectual e industrial del IES Agustín de Betancourt o de sus respectivos ponentes y colaboradores. Queda prohibida la reproducción, distribución o modificación pública sin consentimiento expreso por escrito de la entidad organizadora.
                </p>
              </section>

              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">3. Exención de Responsabilidad</h4>
                <p className="leading-relaxed">
                  La organización no se hace responsable de los posibles fallos en el acceso, interrupciones de red, caídas del servidor o exactitud de las informaciones externas vinculadas. El contenido de las ponencias refleja la postura u opinión de sus respectivos autores sin comprometer la política educativa u oficial de nuestro centro educativo.
                </p>
              </section>

              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">4. Legislación aplicable</h4>
                <p className="leading-relaxed">
                  Para la resolución de todas las controversias o cuestiones relacionadas con el presente sitio web o de las actividades en él desarrolladas, será de aplicación la legislación española, a la que se someten expresamente las partes.
                </p>
              </section>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full bg-[#0B2144] hover:bg-slate-800 text-white py-3 rounded-xl font-bold transition-all uppercase tracking-wider text-xs cursor-pointer"
            >
              Cerrar Aviso Legal
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const PrivacidadModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-2xl font-black text-[#0B2144] mb-1 uppercase font-serif tracking-tight">RGPD y Privacidad</h3>
            <p className="text-[#E27E12] text-xs font-black uppercase tracking-wider mb-4">Tratamiento Seguro de tus Datos Personales</p>
            
            <div className="text-slate-600 text-xs md:text-sm space-y-4 max-h-[50vh] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">1. Quién es el Responsable del Tratamiento</h4>
                <p className="leading-relaxed">
                  El responsable de la recogida y tratamiento de tus datos es la dirección de la <strong>I Jornada de Orientación Profesional 2026</strong> en representación directa del <strong>IES Agustín de Betancourt</strong>. No almacenamos datos sensibles ni los comercializamos con terceras partes.
                </p>
              </section>

              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">2. Qué Datos Solicitamos y con qué Finalidad</h4>
                <p className="leading-relaxed">
                  A través de esta plataforma digital se recogen las siguientes categorías de datos con propósitos de seguridad del evento:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><strong>Formulario de Inscripción:</strong> Nombre completo, correo electrónico y perfil/estudios para coordinar el aforo del Salón de Actos, emitir los Certificados de Asistencia y enviar avisos organizativos indispensables.</li>
                  <li><strong>Encuesta de Calidad:</strong> Valoraciones anónimas u opiniones sobre las ponencias para mejorar la calidad formativa en próximas ediciones anuales.</li>
                </ul>
              </section>

              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">3. Legitimación para el Tratamiento</h4>
                <p className="leading-relaxed">
                  La base legítima del tratamiento es el consentimiento libre, específico y explícito facilitado por el interesado al aceptar los términos y pulsar el botón correspondiente en cada submit (firmeza en el registro o envío opcional de opiniones).
                </p>
              </section>

              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">4. Conservación de los Datos</h4>
                <p className="leading-relaxed">
                  Los datos personales permanecerán en nuestros ficheros institucionales temporales únicamente hasta el fin del evento escolar y posterior generación manual de diplomas acreditación (plazo aproximado de 3 meses tras la jornada laboral). No se realizarán cesiones a agencias publicitarias de terceros bajo ningún pretexto.
                </p>
              </section>

              <section>
                <h4 className="font-extrabold text-[#0B2144] mb-1 text-xs md:text-sm uppercase">5. Tus Derechos (ARCO)</h4>
                <p className="leading-relaxed">
                  Como participante, posees plenos derechos para acceder, corregir errores, limitar o pedir el borrado completo de tus datos recopilados antes o después del evento académico. Puedes cursar tu solicitud enviando un correo a <a href="mailto:info@iesagustindebetancourt.es" className="text-[#E27E12] font-semibold hover:underline">info@iesagustindebetancourt.es</a> identificándote debidamente.
                </p>
              </section>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full bg-[#0B2144] hover:bg-slate-800 text-white py-3 rounded-xl font-bold transition-all uppercase tracking-wider text-xs cursor-pointer"
            >
              Entendido y Acepto
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export function App() {
  const [showRegistration, setShowRegistration] = useState(false);
  const [showSurvey, setShowSurvey] = useState(false);
  const [showAvisoLegal, setShowAvisoLegal] = useState(false);
  const [showPrivacidad, setShowPrivacidad] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedEventIndex, setSelectedEventIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [currentTestimonialIdx, setCurrentTestimonialIdx] = useState<number>(0);

  // Autoplay cycle for the student testimonials carousel (6 seconds interval)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // In-page form states
  const [formData, setFormData] = useState({ name: '', email: '', profile: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formLoading, setFormLoading] = useState(false);

  const handleInPageSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setTimeout(() => {
      setFormLoading(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', profile: '' });
    }, 1200);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    
    // Header Banner Background (Navy Blue)
    doc.setFillColor(11, 33, 68);
    doc.rect(0, 0, 210, 48, 'F');
    
    // Secondary Color Accent Line (Orange)
    doc.setFillColor(226, 126, 18);
    doc.rect(0, 48, 210, 3, 'F');
    
    // Header text
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('I JORNADA DE ORIENTACIÓN PROFESIONAL 2026', 15, 18);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Organiza: IES Agustín de Betancourt', 15, 26);
    doc.text('Fecha: Jueves, 15 de Mayo de 2026  |  Horario: 09:00 a 14:00 h', 15, 32);
    doc.text('Ubicacion: Salon de Actos del Centro (Calle Poligono El Tejar, s/n, Puerto de la Cruz)', 15, 38);
    
    // Add Agenda title
    doc.setTextColor(11, 33, 68);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text('PROGRAMA DE ACTIVIDADES OFICIAL', 15, 62);
    
    // Horizontal thin separator under title
    doc.setDrawColor(226, 126, 18);
    doc.setLineWidth(0.5);
    doc.line(15, 65, 195, 65);
    
    // List schedule items
    let currentY = 75;
    
    // We will iterate and render each schedule item
    SCHEDULE.forEach((item, index) => {
      // Background row focus tint for alternating rows
      if (index % 2 === 0) {
        doc.setFillColor(248, 250, 252);
        doc.rect(15, currentY - 5, 180, 21, 'F');
      }
      
      // Render Time Badge
      doc.setFillColor(11, 33, 68);
      doc.rect(17, currentY - 3, 16, 7, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(item.time, 20, currentY + 1.5);
      
      // Render Event Name
      doc.setTextColor(11, 33, 68);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(item.event, 38, currentY + 2);
      
      // Render Event Detail (Auto wrap text split)
      doc.setTextColor(80, 100, 115);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const splitDetail = doc.splitTextToSize(item.detail, 150);
      doc.text(splitDetail, 38, currentY + 6.5);
      
      currentY += 21;
    });
    
    // Draw footer block
    doc.setFillColor(248, 250, 252);
    doc.rect(15, 254, 180, 25, 'F');
    doc.setDrawColor(226, 126, 18);
    doc.setLineWidth(0.5);
    doc.line(15, 254, 195, 254);
    
    doc.setTextColor(11, 33, 68);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('I Jornada de Orientacion Profesional 2026 - Conectando con tu futuro laboral', 20, 262);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(120, 130, 140);
    doc.text('Asistencia a la Direccion - IES Agustin de Betancourt, Puerto de la Cruz, Canarias', 20, 269);
    doc.text('Para dudas o acreditaciones adicionales, acuda a la secretaria del centro.', 20, 274);
    
    // Save Document
    doc.save('IES_Agustin_Betancourt_Programa_Jornada_2026.pdf');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-100 selection:text-orange-950 scroll-smooth antialiased">
      
      {/* 1. STICKY NAVBAR - LIGHT MODEL THEME */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          
          {/* Logo Brand matching layout model exactly */}
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-11 flex items-center justify-center bg-white rounded-xl shadow-sm border border-slate-100 p-1">
              <img 
                src={iesLogoImg} 
                alt="IES Agustín de Betancourt" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 text-[11px] uppercase tracking-widest leading-none">I Jornada de</span>
              <span className="font-black text-[#E27E12] text-sm tracking-tight">Orientación Profesional</span>
              <span className="text-[9px] text-[#0B2144]/80 font-bold uppercase tracking-wider">IES Agustín de Betancourt</span>
            </div>
          </div>

          {/* Center Links */}
          <div className="hidden lg:flex items-center gap-8 text-[14px] font-bold text-slate-700">
            <a href="#inicio" className="hover:text-[#E27E12] transition-colors">Inicio</a>
            <a href="#por-que-asistir" className="hover:text-[#E27E12] transition-colors">¿Por qué asistir?</a>
            <a href="#programa" className="hover:text-[#E27E12] transition-colors">Programa</a>
            <a href="#ponentes" className="hover:text-[#E27E12] transition-colors">Ponentes</a>
            <a href="#inscripcion" className="hover:text-[#E27E12] transition-colors">Inscripción</a>
          </div>

          {/* Right Action Button -> Deep Navy Blue as requested */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setShowSurvey(true)}
              className="text-xs font-extrabold text-[#E27E12] hover:text-amber-700 transition-[#E27E12] flex items-center gap-1 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Encuesta Final
            </button>
            <button 
              onClick={() => setShowRegistration(true)}
              className="bg-[#0B2144] hover:bg-[#123060] transition-colors text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full shadow-md"
            >
              Regístrate Gratis
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 bg-slate-100 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-slate-100 mt-4 bg-white/98"
            >
              <div className="container mx-auto px-6 py-5 flex flex-col gap-4 text-sm font-bold text-slate-700">
                <a href="#inicio" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E27E12]">Inicio</a>
                <a href="#por-que-asistir" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E27E12]">¿Por qué asistir?</a>
                <a href="#programa" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E27E12]">Programa</a>
                <a href="#ponentes" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E27E12]">Ponentes</a>
                <a href="#inscripcion" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#E27E12] text-[#E27E12]">Inscripción</a>
                
                <div className="flex flex-col gap-3 pt-3 border-t border-slate-100">
                  <button 
                    onClick={() => { setMobileMenuOpen(false); setShowSurvey(true); }}
                    className="flex items-center justify-center gap-2 p-3 text-sm text-[#E27E12] font-extrabold border border-orange-200 rounded-xl"
                  >
                    <MessageSquare className="w-4 h-4" /> Encuesta de Satisfacción
                  </button>
                  <button 
                    onClick={() => { setMobileMenuOpen(false); setShowRegistration(true); }}
                    className="bg-[#0B2144] text-white p-3 rounded-xl text-center w-full shadow-sm"
                  >
                    Inscribirse Gratis
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* MODALS PERSISTENCE AS DESIRED */}
      <RegistrationModal isOpen={showRegistration} onClose={() => setShowRegistration(false)} />
      <SurveyModal isOpen={showSurvey} onClose={() => setShowSurvey(false)} />
      <AvisoLegalModal isOpen={showAvisoLegal} onClose={() => setShowAvisoLegal(false)} />
      <PrivacidadModal isOpen={showPrivacidad} onClose={() => setShowPrivacidad(false)} />

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="relative pt-36 pb-20 md:py-40 bg-gradient-to-b from-sky-50/50 via-white to-slate-50 overflow-hidden">
        {/* Soft background accents from mockup */}
        <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] rounded-full bg-[#E27E12]/10 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-[#0B2144]/5 blur-3xl pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-30 select-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column Text & Actions */}
            <div className="lg:col-span-7 text-left space-y-6 md:space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-200/50 text-[#E27E12] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                  <Compass className="w-3.5 h-3.5 animate-spin-slow text-[#E27E12]" />
                  ¡Tu futuro empieza aquí!
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] uppercase tracking-tight font-serif">
                  <span className="text-[#242121]">I JORNADA DE</span> <br className="hidden md:block" />
                  <span className="text-[#E27E12]">ORIENTACIÓN</span> <br className="hidden md:block" />
                  <span className="text-[#A31D1D]">PROFESIONAL</span> <span className="text-[#242121]">2026</span>
                </h1>
                
                <p className="text-slate-600 text-base md:text-lg lg:text-xl font-medium max-w-xl leading-relaxed">
                  Descubre tus pasiones, explora carreras y conecta con expertos de primer nivel para trazar el camino hacia tu éxito académico y laboral.
                </p>
              </motion.div>

              {/* Date, Time & Location Badges - with integrated Google Maps */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-3.5 max-w-xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#E27E12]" />
                    <div className="text-left">
                      <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Fecha</span>
                      <span className="text-xs font-extrabold text-[#0B2144]">Jueves, 15 Mayo</span>
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#0B2144]" />
                    <div className="text-left">
                      <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Horario</span>
                      <span className="text-xs font-extrabold text-[#0B2144]">09:00 a 14:00 h</span>
                    </div>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-[#E27E12]" />
                    <div className="text-left">
                      <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider block">Ubicación</span>
                      <span className="text-xs font-extrabold text-[#0B2144]">S. Actos del Centro</span>
                    </div>
                  </div>
                </div>

                {/* Elegant Miniature Embedded Google Map card */}
                <div className="bg-white p-4 rounded-2.5xl border border-slate-100 shadow-sm overflow-hidden space-y-2.5 text-left">
                  <div className="flex justify-between items-center px-0.5">
                    <div className="flex items-center gap-2">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E27E12]"></span>
                      </span>
                      <span className="text-[10.5px] font-black text-[#0B2144] uppercase tracking-wider">
                        Mapa del Salón de Actos (Google Maps)
                      </span>
                    </div>
                    <a 
                      href="https://maps.google.com/?q=IES+Agust%C3%ADn+de+Betancourt+Calle+Pol%C3%ADgono+El+Tejar+Puerto+de+la+Cruz" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[10px] font-black text-[#E27E12] uppercase hover:underline flex items-center gap-0.5"
                    >
                      Ver en grande &rarr;
                    </a>
                  </div>
                  
                  {/* Styled Google Maps iframe container */}
                  <div className="relative w-full h-[140px] rounded-2xl overflow-hidden border border-slate-100/50 shadow-inner bg-slate-100">
                    <iframe
                      title="Ubicación IES Agustín de Betancourt"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.703277332247!2d-16.551608924102927!3d28.412151775784013!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc41d1d86d5e5e3d%3A0xe67ca3efbd3a9a13!2sIES%20Agust%C3%ADn%20de%20Betancourt!5e0!3m2!1ses!2ses!4v1717765100000!5m2!1ses!2ses"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full grayscale-[12%] contrast-[104%] brightness-[99%]"
                    ></iframe>
                  </div>
                  
                  <span className="text-[10px] font-bold text-slate-400 block px-0.5 leading-relaxed">
                    Calle Polígono El Tejar, s/n, 38400 Puerto de la Cruz, Santa Cruz de Tenerife
                  </span>
                </div>
              </motion.div>

              {/* High-fidelity CTAs identical to model landing page */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <button
                  onClick={() => setShowRegistration(true)}
                  className="bg-[#E27E12] hover:bg-amber-700 transition-[#E27E12] text-white font-extrabold text-xs uppercase tracking-wider px-8 py-4.5 rounded-full shadow-lg shadow-orange-500/10 flex items-center gap-2 cursor-pointer"
                >
                  Reserva tu Plaza Gratis
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#programa"
                  className="bg-white hover:bg-slate-50 transition-colors text-slate-700 border border-slate-200 font-extrabold text-xs uppercase tracking-wider px-8 py-4.5 rounded-full shadow-sm flex items-center gap-2"
                >
                  Ver Programa
                </a>
              </motion.div>
            </div>

            {/* Right Column Student with Laptop layout with floaters */}
            <div className="lg:col-span-5 flex justify-center relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-[380px] md:max-w-[420px]"
              >
                
                {/* Modern circular container backdrop */}
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-200/40 via-sky-100/30 to-transparent rounded-[3rem] -rotate-3 transform scale-102"></div>

                {/* Main high fidelity generated photo of student from model */}
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-50/50 aspect-[4/5]">
                  <img 
                    src={heroStudentLaptopImg} 
                    alt="Orientación Profesional Estudiante" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle dark gradient overlay at bottom of image */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900/60 to-transparent pointer-events-none"></div>
                </div>

                {/* Floating Career Bubbles exactly mimicking custom float elements on the model */}
                <motion.div 
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -top-4 -left-6 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-2.5"
                >
                  <div className="p-1.5 bg-sky-50 text-sky-600 rounded-lg">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-extrabold text-slate-900 text-[11px] block text-left">Gestión</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider text-left block">Recursos</span>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.3 }}
                  className="absolute bottom-12 -right-8 bg-white p-3.5 rounded-2xl border border-slate-100 shadow-xl flex items-center gap-2.5"
                >
                  <div className="p-1.5 bg-orange-50 text-orange-600 rounded-lg">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-extrabold text-slate-900 text-[11px] block text-left">Tecnología</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold tracking-wider text-left block">Estrategia</span>
                  </div>
                </motion.div>

                <motion.div 
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-4 left-6 bg-[#0B2144] py-2 px-4 rounded-xl shadow-lg flex items-center gap-2 border border-slate-800"
                >
                  <Award className="w-4 h-4 text-amber-300" />
                  <span className="text-white text-[11px] font-black uppercase tracking-wider">Acceso Gratuito IES</span>
                </motion.div>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* --- SECTION 2: ¿POR QUÉ ASISTIR? (Interactive why attend grid) --- */}
      <section id="por-que-asistir" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          
          {/* Centered Heading */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#E27E12] font-black uppercase text-xs tracking-widest block mb-2">Descubre tu potencial</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B2144] font-serif uppercase tracking-tight">
              ¿Por qué asistir?
            </h2>
            <div className="w-16 h-1 bg-[#E27E12] mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-500 text-sm mt-4">
              Impulsa tu empleabilidad con herramientas innovadoras desarrolladas para conectar a los futuros graduados de Asistencia a la Dirección con el mercado laboral real.
            </p>
          </div>

          {/* 4 Column Cards Grid styled exactly as Mockup (clean layout, delicate line icons) */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {OBJECTIVES.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05), 0 8px 10px -6px rgb(0 0 0 / 0.05)" }}
                className="bg-[#FAFBFD] p-7 rounded-3xl border border-slate-100 shadow-sm transition-all duration-300 flex flex-col text-left items-start gap-4 hover:bg-white"
              >
                <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 flex-shrink-0 text-[#E27E12]">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-extrabold text-slate-800 text-base">{item.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- SECTION 3: PROGRAMA DESTACADO (Interactive split program schedule) --- */}
      <section id="programa" className="py-24 bg-[#F8FAFC] border-y border-slate-100">
        <div className="container mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#E27E12] font-black uppercase text-xs tracking-widest block mb-2">Agenda oficial</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B2144] font-serif uppercase tracking-tight">
              Programa Destacado
            </h2>
            <div className="w-16 h-1 bg-[#E27E12] mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-500 text-sm mt-4">
              Un cronograma exhaustivo diseñado para abarcar desde la inauguración hasta dinámicas claves de inserción laboral en Canarias. Haz clic en las actividades para ver más detalles.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-6">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadPDF}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 hover:border-[#E27E12] text-[#0B2144] hover:text-[#E27E12] font-black text-xs uppercase tracking-wider rounded-xl shadow-sm transition-all duration-300 cursor-pointer"
              >
                <Download className="w-4 h-4 text-[#E27E12]" />
                Descargar Programa (PDF)
              </motion.button>
            </div>
          </div>

          <div className="max-w-5xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left side: Timeline list */}
            <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-3xl shadow-md border border-slate-100/80 space-y-3">
              {SCHEDULE.map((item, idx) => {
                const isSelected = selectedEventIndex === idx;
                return (
                  <motion.div
                    key={idx}
                    onClick={() => setSelectedEventIndex(idx)}
                    className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all border ${
                      isSelected 
                        ? 'bg-orange-50/50 border-orange-200' 
                        : 'bg-white border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Event Time */}
                      <div className="px-3 py-1.5 rounded-lg bg-[#0B2144]/5 text-[#0B2144] text-xs font-black font-mono">
                        {item.time}
                      </div>

                      {/* Event name & brief */}
                      <div className="text-left space-y-0.5">
                        <span className={`text-sm font-extrabold block transition-colors ${isSelected ? 'text-[#E27E12]' : 'text-slate-800'}`}>
                          {item.event}
                        </span>
                        <span className="text-[11px] text-slate-400 block truncate max-w-[280px] sm:max-w-md">
                          {item.detail}
                        </span>
                      </div>
                    </div>

                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-[#E27E12] translate-x-1' : 'text-slate-300'}`} />
                  </motion.div>
                );
              })}
            </div>

            {/* Right side: Selected event card view */}
            <div className="lg:col-span-5 relative lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedEventIndex}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-[#0B2144] text-white p-8 rounded-[2rem] shadow-xl border border-slate-850 flex flex-col justify-between min-h-[400px]"
                >
                  <div className="space-y-6 text-left">
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <span className="text-[10px] text-amber-300 uppercase tracking-widest font-black">Actividad Detallada</span>
                      <div className="bg-[#E27E12] text-white text-xs font-bold px-3 py-1 rounded-full">
                        {SCHEDULE[selectedEventIndex].time} h
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-amber-300">
                        {SCHEDULE[selectedEventIndex].icon}
                      </div>
                      <h3 className="text-xl font-bold font-serif leading-snug text-white">
                        {SCHEDULE[selectedEventIndex].event}
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed font-semibold">
                        {SCHEDULE[selectedEventIndex].detail}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-300 mt-8">
                    <span>Organiza IES Betancourt</span>
                    <button 
                      onClick={() => setShowRegistration(true)}
                      className="text-amber-300 font-bold hover:underline flex items-center gap-1"
                    >
                      Inscribirme Ahora &rarr;
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </section>

      {/* --- SECTION: PREGUNTAS FRECUENTES (FAQ Accordion) --- */}
      <section id="faq" className="py-24 bg-slate-50 relative border-t border-b border-slate-100">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-10 w-[250px] h-[250px] rounded-full bg-orange-500/5 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-10 w-[250px] h-[250px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-6 max-w-4xl">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#E27E12] font-black uppercase text-xs tracking-widest block mb-2">Resolvemos tus dudas</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B2144] font-serif uppercase tracking-tight">
              Preguntas Frecuentes
            </h2>
            <div className="w-16 h-1 bg-[#E27E12] mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-500 text-sm mt-4">
              ¿Tienes preguntas sobre la jornada? Aquí tienes las respuestas a las consultas más habituales sobre accesos, inscripciones, certificados y aparcamiento.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <motion.div
                  key={idx}
                  initial={false}
                  className="bg-white rounded-2xl border border-slate-150/85 shadow-sm overflow-hidden transition-all duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-6 text-left focus:outline-none group select-none"
                  >
                    <div className="flex items-center gap-4 pr-4">
                      {/* Icon Container */}
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors flex-shrink-0 ${
                        isOpen ? 'bg-orange-50 text-[#E27E12]' : 'bg-slate-50 text-slate-400 group-hover:text-slate-600'
                      }`}>
                        <HelpCircle className="w-4.5 h-4.5" />
                      </div>
                      <span className={`font-extrabold text-sm md:text-base tracking-tight transition-colors ${
                        isOpen ? 'text-[#E27E12]' : 'text-[#0B2144] group-hover:text-slate-800'
                      }`}>
                        {faq.question}
                      </span>
                    </div>
                    
                    {/* Animated Chevron */}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`w-7 h-7 rounded-full flex items-center justify-center border flex-shrink-0 transition-colors ${
                        isOpen ? 'border-orange-200 text-[#E27E12] bg-orange-50/30' : 'border-slate-100 text-slate-400 group-hover:text-slate-600 bg-slate-50/50'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-1 text-slate-600 text-xs md:text-sm leading-relaxed border-t border-slate-50 font-medium md:pl-18 pr-12">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Quick Notice Card */}
          <div className="mt-12 p-6 bg-orange-50/40 rounded-[2rem] border border-orange-200/30 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
            <span className="text-[11px] font-black uppercase text-[#E27E12] bg-[#E27E12]/10 px-3 py-1.5 rounded-full tracking-wider flex-shrink-0">¿Aún tienes dudas?</span>
            <span className="text-[#0B2144] text-xs font-semibold">
              Escríbenos a <span className="font-extrabold text-[#E27E12]">info@iesagustindebetancourt.es</span> o contacta con el centro.
            </span>
          </div>

        </div>
      </section>

      {/* --- SECTION 4: PONENTES DESTACADOS (Warm Ochre Flyer Theme styled cards) --- */}
      <section id="ponentes" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#E27E12] font-black uppercase text-xs tracking-widest block mb-2">Ponencias Destacadas</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B2144] font-serif uppercase tracking-tight">
              Ponentes Invitados
            </h2>
            <div className="w-16 h-1 bg-[#E27E12] mx-auto mt-4 rounded-full"></div>
            <p className="text-slate-500 text-sm mt-4">
              Especialistas en la gestión de capital humano y orientación para el empleo en Canarias compartirán sus experiencias y metodologías clave.
            </p>
          </div>

          {/* Cards side by side matching flyer background styling from custom prompt images */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {SPEAKERS.map((speaker, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                className="bg-[#E27E12] text-white rounded-[2rem] overflow-hidden shadow-xl border border-amber-500/20 grid grid-cols-1 sm:grid-cols-12"
              >
                {/* Speaker Photo */}
                <div className="sm:col-span-5 h-56 sm:h-full relative bg-slate-100">
                  <img 
                    src={speaker.image} 
                    alt={speaker.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Speaker info */}
                <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between text-left space-y-4">
                  <div className="space-y-2">
                    <span className="inline-block px-3 py-1 bg-white/20 text-white rounded-full text-[10px] font-black uppercase tracking-wider">
                      {speaker.badge}
                    </span>
                    <h3 className="text-2xl font-bold font-serif leading-tight">{speaker.name}</h3>
                    <h4 className="text-xs uppercase font-extrabold tracking-wide text-amber-100">{speaker.role}</h4>
                  </div>
                  
                  <div className="pt-4 border-t border-white/20">
                    <p className="text-sm italic font-medium leading-relaxed text-amber-50">
                      {speaker.topic}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- SECTION 5: HABLAN NUESTROS ALUMNOS (Testimonials & Form split) --- */}
      <section id="inscripcion" className="py-24 bg-[#F8FAFC] overflow-hidden relative">
        <div className="container mx-auto px-6 max-w-6xl">
          
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Testimonial Block of Graduate */}
            <div className="lg:col-span-5 text-left space-y-8">
              <div className="space-y-3">
                <span className="text-[#E27E12] font-black uppercase text-xs tracking-widest block">Casos de Éxito</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B2144] font-serif uppercase tracking-tight leading-snug">
                  Hablan Nuestros Alumnos
                </h2>
                <div className="w-16 h-1 bg-[#E27E12] rounded-full"></div>
              </div>

              {/* High-fidelity Testimonial Quote wrapper - Carousel */}
              <div className="bg-white p-8 md:p-9 rounded-3xl border border-slate-150 shadow-sm relative min-h-[310px] sm:min-h-[290px] flex flex-col justify-between overflow-hidden">
                
                {/* Visual Quote Sign */}
                <span className="text-amber-100/70 font-serif text-7xl select-none absolute top-4 left-4 leading-none pointer-events-none">“</span>
                
                <div className="relative z-10 flex-grow flex flex-col justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTestimonialIdx}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6 flex flex-col justify-between h-full"
                    >
                      <p className="text-slate-600 text-sm md:text-[14.5px] italic leading-relaxed font-semibold">
                        {TESTIMONIALS[currentTestimonialIdx].quote}
                      </p>
                      
                      <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-auto">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 bg-[#0B2144] text-white rounded-full flex items-center justify-center font-extrabold flex-shrink-0 text-sm">
                            {TESTIMONIALS[currentTestimonialIdx].initials}
                          </div>
                          <div className="text-left">
                            <h4 className="font-extrabold text-xs md:text-sm text-[#0B2144] line-clamp-1">{TESTIMONIALS[currentTestimonialIdx].name}</h4>
                            <span className="text-[10px] md:text-[11px] text-[#E27E12] font-extrabold uppercase tracking-wide line-clamp-1">
                              {TESTIMONIALS[currentTestimonialIdx].role}
                            </span>
                          </div>
                        </div>

                        {/* Navigation Chevrons inside card */}
                        <div className="flex items-center gap-1.5 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setCurrentTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
                            }}
                            className="w-8 h-8 rounded-full border border-slate-150 flex items-center justify-center bg-white hover:bg-slate-50 text-slate-400 hover:text-[#E27E12] transition-colors focus:outline-none cursor-pointer"
                            aria-label="Testimonio anterior"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
                            }}
                            className="w-8 h-8 rounded-full border border-slate-150 flex items-center justify-center bg-white hover:bg-slate-50 text-slate-400 hover:text-[#E27E12] transition-colors focus:outline-none cursor-pointer"
                            aria-label="Siguiente testimonio"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
                
                {/* Carousel indicators dots at the bottom border */}
                <div className="flex justify-center gap-1.5 mt-4 pt-1 z-20">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setCurrentTestimonialIdx(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        currentTestimonialIdx === idx ? 'w-5 bg-[#E27E12]' : 'w-1.5 bg-slate-200 hover:bg-slate-300'
                      }`}
                      aria-label={`Ir al testimonio ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>

              {/* Core Slogan Graphic */}
              <div className="p-4 bg-orange-50 rounded-2xl border border-orange-200/40 text-center flex items-center justify-center gap-3">
                <span className="font-serif italic text-lg font-bold text-[#E27E12]">"Asiste Hoy, Lidera Mañana"</span>
                <div className="w-1.5 h-1.5 bg-[#0B2144] rounded-full"></div>
                <span className="text-[10px] uppercase font-black tracking-widest text-slate-500">Formación Profesional IES</span>
              </div>
            </div>

            {/* Right side: High fidelity INSCRÍBETE AHORA Section precisely like mockup */}
            <div className="lg:col-span-7">
              <div className="bg-[#0B2144] text-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden border border-slate-800">
                
                {/* Background glow lines */}
                <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-orange-500/10 blur-2xl pointer-events-none"></div>

                <div className="relative z-10 space-y-6 text-left">
                  
                  <div className="text-center md:text-left space-y-1">
                    <h3 className="text-2xl font-serif font-black leading-tight tracking-tight text-white uppercase">
                      Inscríbete Ahora
                    </h3>
                    <p className="text-slate-300 text-xs font-semibold">
                      Reserva tu lugar gratuito y asegura tu entrada para la I Jornada de Orientación Profesional.
                    </p>
                  </div>

                  {formSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/10 p-8 rounded-2xl border border-white/10 text-center space-y-4"
                    >
                      <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                        <CheckCircle className="w-6 h-6" />
                      </div>
                      <h4 className="text-lg font-extrabold text-white">¡Inscripción Recibida!</h4>
                      <p className="text-slate-200 text-xs leading-relaxed font-semibold max-w-sm mx-auto">
                        Hemos registrado tus datos correctamente. El código QR de acreditación oficial para ingresar al Salón de Actos ha sido enviado a tu buzón.
                      </p>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="text-xs text-amber-300 font-bold hover:underline"
                      >
                        Registrar otra persona
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleInPageSubmit} className="space-y-4">
                      
                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">Nombre y Apellidos</label>
                        <input
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          type="text"
                          placeholder="Ingresa tu nombre y apellidos..."
                          className="w-full bg-white/5 border border-white/15 focus:border-[#E27E12] focus:bg-white/10 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none rounded-xl px-4.5 py-3 text-sm text-white placeholder-slate-400"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">Correo Electrónico</label>
                        <input
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          type="email"
                          placeholder="Ingresa tu correo electrónico..."
                          className="w-full bg-white/5 border border-white/15 focus:border-[#E27E12] focus:bg-white/10 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none rounded-xl px-4.5 py-3 text-sm text-white placeholder-slate-400"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-black uppercase tracking-wider text-slate-300 mb-1.5">Nivel de Estudios / Relación con el Centro</label>
                        <select
                          required
                          value={formData.profile}
                          onChange={(e) => setFormData({...formData, profile: e.target.value})}
                          className="w-full bg-white/5 border border-white/15 focus:border-[#E27E12] focus:bg-white/10 focus:ring-4 focus:ring-orange-500/10 transition-all outline-none rounded-xl px-4.5 py-3 text-sm text-white bg-slate-900 placeholder-slate-400"
                        >
                          <option value="" className="text-slate-800">Selecciona tu nivel...</option>
                          <option value="Grado Superior Asistencia a Dirección" className="text-slate-800">Formación Profesional Grado Superior Asistencia a Dirección</option>
                          <option value="Grado Superior Otros" className="text-slate-800">Formación Profesional Grado Superior General</option>
                          <option value="Bachillerato" className="text-slate-800">Bachillerato / Educación Secundaria</option>
                          <option value="Universidad" className="text-slate-800">Grado Universitario / Egresado</option>
                          <option value="Profesional / Tutor" className="text-slate-800">Empresa Colaboradora / Profesional local</option>
                        </select>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          disabled={formLoading}
                          className="w-full py-4 rounded-xl bg-[#E27E12] hover:bg-amber-700 transition-[#E27E12] text-xs font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/10 flex items-center justify-center gap-2"
                        >
                          {formLoading ? 'Procesando registro...' : 'Inscríbete Ahora'}
                        </button>
                      </div>

                      <p className="text-[10px] text-slate-400 text-center leading-relaxed">
                        Al inscribirte, consientes el registro temporal de tus datos para el acceso ordenado al Salón de Actos según normativa de protección del centro educativo.
                      </p>

                    </form>
                  )}

                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* --- QR PANEL / HUB DIGITAL PANEL (Interacciones educativas) --- */}
      <section className="py-20 bg-[#0B2144] text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-5 pointer-events-none"></div>
        <div className="container mx-auto px-6 max-w-5xl">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#E27E12] font-black uppercase text-xs tracking-widest block mb-2">Panel de Enlaces Oficiales</span>
            <h3 className="text-3xl font-extrabold font-serif uppercase text-white tracking-snug">Acceso Digital</h3>
            <p className="text-slate-300 text-sm mt-3">Escanea los códigos QR del folleto físico descargado o haz clic directamente para abrir cada enlace interactivo.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QR_HUBS.map((hub, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4, borderColor: "rgba(226, 126, 18, 0.5)" }}
                onClick={() => {
                  if (hub.key === "registration") {
                    setShowRegistration(true);
                  } else if (hub.key === "programme") {
                    const el = document.getElementById("programa");
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  } else if (hub.key === "linkedin") {
                    window.open("https://www.linkedin.com", "_blank");
                  } else if (hub.key === "survey") {
                    setShowSurvey(true);
                  }
                }}
                className="bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl p-6 text-left flex items-start gap-3.5 transition-all cursor-pointer"
              >
                <div className="p-2.5 bg-orange-500/10 text-[#E27E12] rounded-xl flex-shrink-0">
                  {hub.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-white">{hub.label}</h4>
                  <p className="text-slate-300 text-[11px] leading-snug">{hub.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- CONTACT / GENERAL QUESTIONS --- */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 text-center max-w-2xl space-y-6">
          <h3 className="text-2xl font-extrabold text-[#0B2144] font-serif uppercase">
            ¿Tienes alguna consulta?
          </h3>
          <p className="text-slate-500 text-sm leading-relaxed font-semibold">
            Toda la comunidad del ciclo de Asistencia a la Dirección en el IES Agustín de Betancourt está unida para guiar tu camino. Escríbenos directamente o síguenos en redes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
            <a 
              href="mailto:info@iesagustindebetancourt.es" 
              className="flex items-center justify-center gap-2 bg-[#0B2144] text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors text-xs uppercase tracking-wider shadow-sm"
            >
              <Mail className="w-4 h-4" /> info@iesagustindebetancourt.es
            </a>
            
            <div className="flex items-center gap-4 bg-slate-50 border border-slate-150 p-2 rounded-xl">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#E27E12] transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#E27E12] transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </section>

      {/* --- ORGANIZA SECTION (AGUSTÍN DE BETANCOURT LOGO FROM FLYER) --- */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-6 flex justify-center">
          <div className="bg-white border border-slate-150 rounded-[2rem] p-6 max-w-md w-full flex items-center justify-center gap-4 shadow-sm">
            <div className="relative w-16 h-12 flex items-center justify-center bg-white rounded-xl border border-slate-200 shadow-sm p-1.5 flex-shrink-0">
              <img 
                src={iesLogoImg} 
                alt="IES Agustín de Betancourt Logo" 
                className="w-full h-full object-contain bg-transparent"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-left">
              <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block leading-none">Entidad Organizadora</span>
              <h4 className="text-base font-extrabold text-[#0B2144] leading-tight mt-1">IES Agustín de Betancourt</h4>
              <p className="text-[11px] text-[#E27E12] font-extrabold leading-none">Ciclo de Grado Superior en Asistencia a la Dirección</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 py-10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-9 flex items-center justify-center bg-white rounded-lg border border-slate-200 p-0.5 shadow-sm">
                <img 
                  src={iesLogoImg} 
                  alt="IES Agustín de Betancourt Logo" 
                  className="w-full h-full object-contain bg-transparent"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-black text-[#0B2144] text-xs uppercase tracking-wider tracking-tight">I Jornada AD • IES Agustín de Betancourt</span>
            </div>
            <div className="flex gap-6 text-slate-400 text-xs font-bold uppercase tracking-wider">
              <button 
                type="button" 
                onClick={() => setShowAvisoLegal(true)} 
                className="hover:text-[#E27E12] transition-colors cursor-pointer focus:outline-none"
              >
                Aviso Legal
              </button>
              <button 
                type="button" 
                onClick={() => setShowPrivacidad(true)} 
                className="hover:text-[#E27E12] transition-colors cursor-pointer focus:outline-none"
              >
                RGPD / Privacidad
              </button>
            </div>
          </div>
          <div className="mt-8 text-center text-[10px] uppercase tracking-widest text-slate-400 font-black">
            © 2026 IES Agustín de Betancourt • Puerto de la Cruz, Canarias • Todos los derechos reservados.
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
