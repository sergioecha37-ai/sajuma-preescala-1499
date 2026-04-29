/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  Leaf,
  Brain,
  Heart,
  User
} from 'lucide-react';

// --- Components ---

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
  >
    {children}
  </motion.div>
);

const CountdownTimer = ({ initialMinutes }: { initialMinutes: number }) => {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <span className="font-mono text-xl ml-1">
      {minutes.toString().padStart(2, '0')}:{seconds.toString().padStart(2, '0')}
    </span>
  );
};

const CTAButton = ({ className = "", children }: { className?: string, children: React.ReactNode }) => (
  <a 
    href="https://pay.hotmart.com/T104975551I?off=5gm0b2pg&checkoutMode=10"
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-block bg-cta-green hover:bg-opacity-90 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all transform hover:scale-105 active:scale-95 text-lg md:text-xl text-center ${className}`}
  >
    {children}
  </a>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden bg-gradient-to-br from-violet-deep via-violet-deep to-pink-soft">
    {/* Background elements */}
    <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
      <img 
        src="https://picsum.photos/seed/meditation/800/800" 
        alt="Mujer introspectiva" 
        width="800"
        height="800"
        className="object-cover w-full h-full mix-blend-overlay"
        referrerPolicy="no-referrer"
        fetchpriority="high"
      />
    </div>
    <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gold-accent opacity-20 blur-3xl rounded-full"></div>

    <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
      <FadeIn>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          ¿Cansada de Dolores que Van y Vienen Sin Explicación Médica Clara?
        </h1>
        <p className="text-lg md:text-xl text-white mb-8 leading-relaxed max-w-lg">
          Descubre el lenguaje secreto que tu cuerpo usa para pedirte ayuda... y cómo sanarlo desde casa en solo 15 minutos al día. Para mujeres que saben que su bienestar emocional es la clave de su salud física.
        </p>
        <ul className="space-y-4 mb-8">
          {[
            "Identifica la raíz emocional de tus síntomas físicos.",
            "Libera el estrés acumulado que bloquea tu energía.",
            "Recupera el control de tu salud sin depender solo de fármacos."
          ].map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-white">
              <Check className="w-5 h-5 text-gold-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <CTAButton>
          SÍ, QUIERO SANAR MI CUERPO
        </CTAButton>
        <div className="mt-6 flex flex-col gap-2 text-white/90 text-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-gold-accent" />
            <span>Compra 100% segura y acceso inmediato</span>
          </div>
          <p className="font-bold text-gold-accent">Oferta exclusiva por tiempo limitado: Solo $14.99 USD (Valor real $27.97)</p>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="relative">
          <div className="absolute inset-0 bg-gold-accent/20 blur-3xl rounded-full transform scale-110"></div>
          <img 
            src="https://i.imgur.com/gpdwB61.png" 
            alt="Mockup Ebook El Lenguaje Secreto de Tu Cuerpo" 
            width="448"
            height="580"
            className="relative z-10 w-full max-w-md mx-auto rounded-lg shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500"
            referrerPolicy="no-referrer"
            fetchpriority="high"
          />
          <div className="absolute -top-4 -right-4 bg-gold-accent text-black font-bold p-4 rounded-full shadow-lg z-20 animate-bounce">
            OFERTA <br/> $14.99
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

const Intro = () => (
  <section className="py-24 bg-white">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-bold text-violet-deep mb-12">
          Tu Cuerpo No Es Tu Enemigo, Es Tu Mensajero
        </h2>
      </FadeIn>
      
      <div className="space-y-8 text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
        <FadeIn delay={0.1}>
          <p>
            Has pasado años ignorando esa tensión en los hombros, ese nudo en el estómago o ese cansancio que el sueño no repara. Te han dicho que "es el estrés" o que "no tienes nada", pero tú sientes que algo no está bien.
          </p>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="font-bold text-violet-deep">
            La verdad es que tu cuerpo está gritando lo que tu boca calla. No estás rota, solo necesitas aprender a escuchar.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <div className="bg-pink-soft/20 p-8 rounded-3xl border border-pink-soft/30 mt-12">
            <p className="text-xl md:text-2xl font-bold text-violet-deep italic">
              "Imagina despertar sin esa pesadez, sintiendo que finalmente entiendes lo que tu cuerpo necesita. Eso es lo que 'El Lenguaje Secreto de Tu Cuerpo' hará por ti."
            </p>
          </div>
        </FadeIn>
      </div>
    </div>
  </section>
);

const Mechanism = () => (
  <section className="py-24 bg-beige-light relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-soft/10 to-transparent pointer-events-none"></div>
    <div className="max-w-6xl mx-auto px-4 relative z-10">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl font-bold text-violet-deep mb-8">
            El Método de Descodificación Emocional-Corporal
          </h2>
          <p className="text-2xl font-bold text-gray-900 mb-6 leading-tight">
            Aquí está la verdad que nadie te ha contado: Tu cuerpo no está roto. Está hablándote.
          </p>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            Cada dolor, cada tensión, cada síntoma es un MENSAJE emocional codificado que tu inconsciente envía a través de tu cuerpo.
          </p>
          <p className="text-xl font-bold text-violet-deep italic border-l-4 border-pink-soft pl-6 py-2">
            "No es terapia tradicional. No es medicina alternativa. Es comprensión directa del lenguaje que tu cuerpo ya está usando."
          </p>
        </FadeIn>
        
        <div className="grid gap-6">
          {[
            { step: "1. DESCODIFICACIÓN", desc: "Identificas qué emoción específica está detrás de cada zona de dolor", icon: <Brain className="w-6 h-6" /> },
            { step: "2. LIBERACIÓN", desc: "Usas técnicas precisas para procesar esa emoción bloqueada", icon: <Heart className="w-6 h-6" /> },
            { step: "3. INTEGRACIÓN", desc: "Reprogramas tu respuesta corporal para que no acumule tensión", icon: <User className="w-6 h-6" /> }
          ].map((item, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-pink-soft flex items-start gap-4 hover:shadow-md transition-all">
                <div className="bg-violet-deep text-white p-3 rounded-xl">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-violet-deep mb-1">{item.step}</h3>
                  <p className="text-gray-700">{item.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ProductAndBonuses = () => (
  <section className="py-24 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <FadeIn>
        <div className="text-center mb-16">
          <span className="bg-gold-accent text-violet-deep font-bold px-4 py-1 rounded-full text-sm uppercase tracking-widest mb-4 inline-block">
            Exclusivo Hoy
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-violet-deep">
            Todo lo que Recibes Hoy para Transformar Tu Salud
          </h2>
          <p className="text-gray-600 mt-4 text-lg">Llévate la guía principal y estos 6 Bonos de Regalo</p>
        </div>
      </FadeIn>
      
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <FadeIn>
          <div className="bg-beige-light p-8 rounded-3xl border-2 border-gold-accent shadow-xl">
            <h3 className="text-2xl font-bold text-violet-deep mb-4">Producto Principal:</h3>
            <p className="text-xl font-bold text-gray-900 mb-6">Guía Digital: El Lenguaje Secreto de Tu Cuerpo (PDF Interactivo)</p>
            <img 
              src="https://i.imgur.com/HCTTftL.png" 
              alt="Guía Digital" 
              width="500"
              height="500"
              loading="lazy"
              className="rounded-xl shadow-lg mb-6 w-full h-auto"
              referrerPolicy="no-referrer"
            />
            <p className="text-gray-700 leading-relaxed">
              La hoja de ruta completa para entender la conexión entre tus emociones y tus síntomas físicos, con ejercicios prácticos de aplicación inmediata.
            </p>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { 
              title: "Bono 1: Audios Theta", 
              val: "$15", 
              img: "https://i.imgur.com/nJMqVry.png",
              desc: "Para ayudarte a soltar patrones emocionales acumulados. Un espacio guiado para relajar tu mente y liberar tensión."
            },
            { 
              title: "Bono 2: 21 Afirmaciones", 
              val: "$7", 
              img: "https://i.imgur.com/R5QtOXf.png",
              desc: "Para reconectar con tu poder personal. Frases diseñadas para acompañarte en tu proceso diario."
            },
            { 
              title: "Bono 3: Sueño Reparador", 
              val: "$12", 
              img: "https://i.imgur.com/pmw6Utj.png",
              desc: "Para mejorar tu descanso emocional y físico. Prácticas simples para ayudarte a dormir mejor."
            },
            { 
              title: "Bono 4: Alimentación", 
              val: "$10", 
              img: "https://i.imgur.com/wsNuuTd.jpeg",
              desc: "Nutrición diseñada para calmar tu sistema nervioso y mejorar tu energía vital desde adentro."
            },
            { 
              title: "Bono 5: Diario Gratitud", 
              val: "$8", 
              img: "https://i.imgur.com/z03n99e.png",
              desc: "Un espacio diario estructurado para procesar tus emociones y cultivar una mentalidad de abundancia."
            },
            { 
              title: "Bono 6: Respiración", 
              val: "$9", 
              img: "https://i.imgur.com/kUApWmB.png",
              desc: "Aprende a calmar tu sistema nervioso en minutos con técnicas prácticas de respiración consciente para reducir la ansiedad."
            }
          ].map((bono, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <div className="bg-white p-6 rounded-2xl border border-pink-soft shadow-sm text-center flex flex-col h-full hover:shadow-md transition-shadow">
                <img src={bono.img} alt={bono.title} className="w-full h-32 object-contain mb-4" referrerPolicy="no-referrer" />
                <h4 className="text-sm font-bold text-violet-deep mb-2">{bono.title}</h4>
                <p className="text-xs text-gray-600 mb-4 leading-relaxed">{bono.desc}</p>
                <p className="text-sm font-bold mt-auto">
                  <span className="line-through decoration-red-600 decoration-2 text-red-600 opacity-70">Valor {bono.val}</span> <span className="text-violet-deep ml-1">GRATIS</span>
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
      
      <div className="text-center">
        <CTAButton>
          QUIERO EL PACK COMPLETO POR $14.99
        </CTAButton>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section className="py-24 bg-beige-light">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <FadeIn>
        <h2 className="text-3xl md:text-5xl font-bold text-violet-deep mb-12">
          Una Inversión en Ti Que Vale Oro
        </h2>
        <div className="bg-white border-4 border-gold-accent p-10 md:p-16 rounded-[3rem] shadow-2xl relative">
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-violet-deep text-white px-8 py-2 rounded-full font-bold uppercase tracking-widest text-sm">
            Oferta Especial
          </div>
          <p className="text-xl text-gray-600 mb-4">Si compraras todo por separado, pagarías $88.97 USD.</p>
          <p className="text-lg text-gray-500 italic mb-8">"Menos de lo que cuesta una cena fuera, para un cambio que dura toda la vida."</p>
          
          <div className="flex flex-col items-center justify-center mb-8">
            <span className="text-2xl text-red-500 line-through font-bold">$27.97 USD</span>
            <div className="text-7xl md:text-9xl font-black text-violet-deep">
              $14.99 <span className="text-3xl align-middle">USD</span>
            </div>
          </div>
          
          <div className="bg-cta-green/10 text-cta-green font-bold py-3 px-6 rounded-xl inline-block mb-10">
            ¡Ahorras más del 85% hoy mismo!
          </div>
          
          <CTAButton className="w-full mb-6">
            QUIERO EL PACK COMPLETO POR $14.99
          </CTAButton>
          
          <p className="text-red-500 font-bold animate-pulse">
            Esta oferta expira en: <CountdownTimer initialMinutes={15} />
          </p>
        </div>
      </FadeIn>
    </div>
  </section>
);

const Guarantee = () => (
  <section className="py-24 bg-white">
    <div className="max-w-4xl mx-auto px-4 text-center">
      <FadeIn>
        <div className="flex flex-col items-center">
          <ShieldCheck className="w-24 h-24 text-cta-green mb-8" />
          <h2 className="text-3xl md:text-4xl font-bold text-violet-deep mb-6">
            Cero Riesgo: Mi Promesa de Sanación
          </h2>
          <p className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto mb-10">
            Prueba el método por 7 días. Si no sientes que esta guía te abre los ojos y te da herramientas reales, te devuelvo el 100% de tu dinero. Sin preguntas, sin complicaciones.
          </p>
          <CTAButton className="scale-110">
            SÍ, QUIERO EMPEZAR SIN RIESGO
          </CTAButton>
        </div>
      </FadeIn>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-beige-light">
    <div className="max-w-6xl mx-auto px-4">
      <FadeIn>
        <h2 className="text-3xl md:text-5xl font-bold text-violet-deep mb-16 text-center">
          Lo Que Dicen Nuestras Estudiantes:
        </h2>
      </FadeIn>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { quote: "En 2 semanas mi migraña crónica desapareció. Por fin entendí que era mi perfecta forma de pedir ayuda.", name: "María González, 35 años, Chile", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200" },
          { quote: "El mapa emocional me cambió la vida. Mi dolor de espalda era frustración acumulada. Ahora sé procesarla.", name: "Ana López, 45 años, México", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200" },
          { quote: "Empecé con 15 minutos diarios. En un mes recuperé energía que no tenía desde hace años.", name: "Carmen Ruiz, 30 años, Colombia", img: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=200&h=200" }
        ].map((testimonial, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-pink-soft relative h-full flex flex-col">
              <div className="text-pink-soft mb-4">
                <Sparkles className="w-8 h-8" />
              </div>
              <p className="text-gray-700 italic mb-8 flex-grow text-lg">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.img} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-pink-soft"
                  referrerPolicy="no-referrer"
                />
                <span className="font-bold text-violet-deep">{testimonial.name}</span>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "¿Cómo recibo el contenido?", a: "Inmediatamente después del pago, recibirás un correo con el acceso a la guía y todos los bonos en formato digital (PDF y Audios)." },
    { q: "¿Necesito conocimientos previos?", a: "No, la guía está diseñada para ser simple y clara, acompañándote paso a paso sin importar tu punto de partida." },
    { q: "¿Es un pago único?", a: "Sí, es un pago único de $14.99 USD que te da acceso de por vida al contenido y futuras actualizaciones." },
    { q: "¿Qué pasa si no me gusta?", a: "Tienes 7 días de garantía. Si sientes que no es lo que buscabas, nos escribes y te devolvemos el dinero sin preguntas." }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-violet-deep mb-12 text-center">Preguntas Frecuentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-beige-light rounded-2xl overflow-hidden border border-pink-soft">
              <button 
                className="w-full p-6 text-left flex justify-between items-center font-bold text-violet-deep hover:bg-pink-soft/10 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {faq.q}
                {openIndex === i ? <ChevronUp /> : <ChevronDown />}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-6 text-gray-700 leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Deepening = () => (
  <section className="py-24 bg-white">
    <div className="max-w-3xl mx-auto px-4 text-center">
      <FadeIn>
        <div className="space-y-6 text-xl text-gray-700 leading-relaxed italic">
          <p>Has pasado años poniendo a todos primero.</p>
          <p>Postergándote.</p>
          <p>Ignorando señales.</p>
          <p>Aguantando más de lo que deberías.</p>
          <p className="font-bold text-violet-deep not-italic text-2xl mt-8">Tal vez no necesitas más información. Tal vez necesitas un espacio para ti.</p>
          <p className="text-2xl">Y una guía que te acompañe a empezar.</p>
        </div>
      </FadeIn>
    </div>
  </section>
);

const FinalCTA = () => (
  <section className="py-24 bg-gradient-to-br from-violet-deep to-pink-soft text-white text-center">
    <div className="max-w-4xl mx-auto px-4">
      <FadeIn>
        <h2 className="text-3xl md:text-5xl font-bold mb-8">Tu cuerpo no está en tu contra.</h2>
        <p className="text-xl md:text-2xl mb-12 opacity-90">Está intentando ayudarte. Solo necesita que lo escuches.</p>
        <h3 className="text-2xl md:text-3xl font-bold mb-12">Empieza hoy.</h3>
        <CTAButton className="scale-110">
          SÍ, QUIERO SANAR MI CUERPO <ArrowRight className="inline-block ml-2" />
        </CTAButton>
      </FadeIn>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 bg-violet-deep text-white/60 text-center text-sm">
    <div className="max-w-4xl mx-auto px-4">
      <p className="mb-6">© 2026 Sajuma - Consciencia y Transformación Interior. Todos los derechos reservados.</p>
      <div className="bg-white/5 p-6 rounded-xl border border-white/10">
        <p className="font-bold text-white/80 mb-2 uppercase tracking-widest text-xs">Disclaimer</p>
        <p>Este contenido es educativo y de desarrollo personal. No sustituye diagnóstico ni tratamiento médico o psicológico.</p>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-pink-soft selection:text-violet-deep">
      <main>
        <Hero />
        <Intro />
        <Mechanism />
        <ProductAndBonuses />
        <Pricing />
        <Guarantee />
        <Testimonials />
        <FAQ />
        <Deepening />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
