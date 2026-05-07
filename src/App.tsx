import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Droplets, 
  Zap, 
  ShieldCheck, 
  Smartphone, 
  Waves, 
  Settings, 
  Layers, 
  Target, 
  CheckCircle2, 
  Cpu, 
  Battery, 
  Bluetooth,
  ArrowRight,
  ShoppingCart,
  X,
  Plus,
  Minus,
  Trash2
} from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  packSize: number;
}

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (pack: { id: string, name: string, price: number, size: number }) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === pack.id);
      if (existing) {
        return prev.map(item => item.id === pack.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: pack.id, name: pack.name, price: pack.price, quantity: 1, packSize: pack.size }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { 
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    },
    viewport: { once: true }
  };

  const pricingPacks = [
    { id: 'single', name: 'Pack Individual', price: 30000, size: 1, desc: 'Ideal para probar en tu canilla principal.' },
    { id: 'trio', name: 'Pack Hogar', price: 75000, size: 3, desc: 'Equipa cocina y baños principales. Ahorro del 16%.', popular: true },
    { id: 'family', name: 'Pack Premium', price: 200000, size: 10, desc: 'Protección total para toda la casa o pyme. Ahorro del 33%.' },
  ];

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">DropStop <span className="text-blue-600">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 uppercase tracking-wider">
            <a href="#ecosistema" className="hover:text-blue-600 transition-colors">Ecosistema</a>
            <a href="#beneficios" className="hover:text-blue-600 transition-colors">Beneficios</a>
            <a href="#tecnologia" className="hover:text-blue-600 transition-colors">Tecnología</a>
            <a href="#precios" className="hover:text-blue-600 transition-colors">Precios</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="bg-gray-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-all cursor-pointer">
              Pre-ordenar
            </button>
          </div>
        </div>
      </nav>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-600" />
                  <h2 className="font-display font-bold text-xl">Tu Carrito</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <ShoppingCart className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="text-gray-500 font-medium">Tu carrito está vacío</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 text-blue-600 font-bold text-sm"
                    >
                      Volver a la tienda
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                        <Droplets className="w-8 h-8 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-gray-900">{item.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mb-3">Pack de {item.packSize} unidades</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-gray-100 rounded-lg overflow-hidden">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1.5 hover:bg-gray-50 transition-colors text-gray-500"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-bold text-gray-900">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1.5 hover:bg-gray-50 transition-colors text-gray-500"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-bold text-blue-600">${(item.price * item.quantity).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-gray-500 text-sm font-medium">Total estimado</span>
                    <span className="text-2xl font-display font-bold text-gray-900">${cartTotal.toLocaleString()}</span>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200">
                    Finalizar Compra
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-gray-400 px-4">
                    Envío gratuito en todos los pedidos de preventa. Entrega estimada: Julio 2026.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/Gemini_Generated_Image_xn1bsmxn1bsmxn1b.png" 
            alt="Nature conservation background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-b from-slate-50 via-transparent to-slate-50"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Zap className="w-3.5 h-3.5" />
            El futuro del ahorro hídrico
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.1]"
          >
            Siente la pureza, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 underline decoration-blue-100 underline-offset-8">protege el flujo</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-gray-500 mb-12 leading-relaxed"
          >
            DropStop AI fusiona tecnología de punta con la preservación de lo más básico: nuestra agua. Ahorra hasta un 40% de forma invisible y elegante.
          </motion.p>
        </div>
      </header>

      {/* Ecosystem Section */}
      <section id="ecosistema" className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-8 tracking-tight">
                El Ecosistema DropStop AI
              </h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Nuestra arquitectura de dos componentes crea un campo de detección invisible que monitorea el uso del agua en tiempo real, garantizando precisión absoluta.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors group">
                  <div className="bg-white p-3 rounded-2xl shadow-sm h-fit group-hover:scale-110 transition-transform">
                    <Layers className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Anillo Emisor</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">Se enrosca en la boca de cualquier canilla estándar. Contiene el emisor láser de baja potencia y la micro-válvula solenoide.</p>
                  </div>
                </div>
                
                <div className="flex gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors group">
                  <div className="bg-white p-3 rounded-2xl shadow-sm h-fit group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Anillo Reflector</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">Se posiciona en el desagüe de la bacha. Actúa como receptor fotovoltaico de alta sensibilidad cerrando el campo de detección.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              {...fadeIn}
              className="relative aspect-square rounded-[4rem] overflow-hidden group shadow-2xl shadow-blue-900/10"
            >
              <img 
                src="/dropstop_clean_2.png" 
                alt="DropStop AI Technology in Faucet" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors"></div>
              
              {/* Overlay labels */}
              <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full px-12 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-blue-600 shadow-sm border border-blue-100">EMISOR LÁSER</div>
              </div>
              <div className="absolute bottom-12 left-12 bg-white/90 backdrop-blur p-4 rounded-2xl border border-blue-100 shadow-lg scale-90 group-hover:scale-100 transition-transform">
                <p className="text-[10px] font-black tracking-widest text-blue-600 uppercase mb-1">Detección</p>
                <p className="text-sm font-bold">LASER PULSE RETURN</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact / Nature Visual Section */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn} className="order-2 lg:order-1">
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="/dropstop_clean_1.png" 
                  alt="Pure water conservation" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-900/10"></div>
                <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl">
                  <p className="text-white text-lg font-medium leading-relaxed italic">
                    "El agua es la fuerza motriz de toda la naturaleza. Protegerla no es una opción, es nuestra misión."
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeIn} className="order-1 lg:order-2">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                Inspirado por la naturaleza, <span className="text-blue-600">perfeccionado por la IA.</span>
              </h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Cada gota cuenta. Hemos diseñado un sistema que entiende el valor de los recursos naturales y utiliza la inteligencia artificial para maximizar cada mililitro.
              </p>
              <ul className="space-y-4">
                {[
                  "Sin falsas activaciones por luz solar.",
                  "Resistencia extrema al sarro y minerales.",
                  "Integración profunda con ecosistemas Smart Home.",
                  "Alertas preventivas de fugas silenciosas."
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium text-gray-700">
                    <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-blue-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display text-4xl font-bold mb-6 tracking-tight">El desperdicio pasivo de agua termina hoy.</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              El flujo innecesario mientras nos enjabonamos o cepillamos genera una pérdida de miles de litros al año. DropStop AI actúa cuando tú te olvidas.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-5xl font-display font-bold text-blue-400 mb-4">40%</div>
              <p className="font-bold text-lg mb-2">Reducción Real</p>
              <p className="text-gray-400 text-sm leading-relaxed">Corte inmediato del flujo improductivo mediante micro-solenoide de respuesta ultra-rápida.</p>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-5xl font-display font-bold text-blue-400 mb-4">0.2s</div>
              <p className="font-bold text-lg mb-2">Tiempo de Respuesta</p>
              <p className="text-gray-400 text-sm leading-relaxed">Detección instantánea de obstrucción física real, evitando activaciones falsas de sensores tradicionales.</p>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-5xl font-display font-bold text-blue-400 mb-4">6 meses</div>
              <p className="font-bold text-lg mb-2">Batería de Litio</p>
              <p className="text-gray-400 text-sm leading-relaxed">Autonomía prolongada con un sistema eficiente de bajo consumo y carga vía USB-C.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl font-bold mb-6 tracking-tight">Beneficios Principales</h2>
              <p className="text-gray-500 text-lg">Diseñado para ser invisible en tu rutina, pero notable en tu factura.</p>
            </div>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              { icon: <CheckCircle2 className="w-6 h-6" />, title: "Ahorro Automático", text: "Corte inteligente sin intervención del usuario.", img: "/dropstop_clean_6.png" },
              { icon: <Zap className="w-6 h-6" />, title: "Instalación No-Invasiva", text: "Sin herramientas ni plomeros. En segundos.", img: "/dropstop_clean_3.png" },
              { icon: <Waves className="w-6 h-6" />, title: "Higiene Touchless", text: "Convierte cualquier canilla en automática.", img: "/dropstop_clean_4.png" },
              { icon: <Smartphone className="w-6 h-6" />, title: "Monitoreo vía App", text: "Visualiza el ahorro y recibe alertas de fugas.", img: "/dropstop_clean_5.png" }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                variants={fadeIn}
                className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all overflow-hidden flex flex-col"
              >
                <div className="aspect-video w-full overflow-hidden">
                  <img src={benefit.img} alt={benefit.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8">
                  <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center text-blue-600 mb-6 font-bold">
                    {benefit.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{benefit.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Tech Dashboard Section */}
      <section id="tecnologia" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <h2 className="font-display text-3xl font-bold mb-6 tracking-tight">Tecnología & Materiales</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Ingeniería de grado quirúrgico aplicada al uso doméstico.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <Cpu className="w-4 h-4 text-blue-600" />
                  Laser-Pulse Return Tech
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  Acero Grado Quirúrgico
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <Bluetooth className="w-4 h-4 text-blue-600" />
                  Bluetooth Low Energy (BLE)
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-gray-600">
                  <Battery className="w-4 h-4 text-blue-600" />
                  USB-C / 6 Months Battery
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid gap-8">
              <div className="bg-white p-10 rounded-3xl border border-gray-200">
                <p className="text-[10px] font-black tracking-widest text-blue-600 uppercase mb-4">Sensor de Precisión</p>
                <h4 className="font-bold text-2xl mb-4">Retorno de Pulso Láser</h4>
                <p className="text-gray-500 leading-relaxed">A diferencia de los sensores IR, solo permite el flujo cuando detecta una obstrucción física real entre los anillos.</p>
              </div>
              <div className="bg-white sm:col-span-2 p-6 rounded-3xl border border-gray-200">
                <h4 className="font-bold mb-4">Construcción Robusta</h4>
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-xs font-bold mb-1">Cuerpo</p>
                    <p className="text-xs text-gray-500">Inox 316L + Polímeros reforzados.</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold mb-1">Resistencia</p>
                    <p className="text-xs text-gray-500">Tratamiento anti-sarro integral.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="font-display text-4xl font-bold mb-8 tracking-tight">Tu ahorro en la palma de tu mano</h2>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Nuestra aplicación móvil te permite ver exactamente cuánta agua has salvado. Recibe estadísticas en tiempo real y gestiona la configuración de tus canillas desde cualquier lugar.
              </p>
              <div className="bg-blue-50 border border-blue-100 p-8 rounded-[2.5rem]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-blue-600 p-2 rounded-xl">
                    <Smartphone className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-bold">Sync Low Energy</h4>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Conexión Bluetooth Low Energy (BLE) que no consume la batería de tu teléfono, manteniendo los datos siempre actualizados.
                </p>
              </div>
            </motion.div>
            <motion.div {...fadeIn} className="relative">
              <div className="bg-gradient-to-tr from-blue-100 to-cyan-50 absolute -inset-10 rounded-full blur-3xl opacity-50"></div>
              <div className="relative aspect-[9/16] max-w-[320px] mx-auto rounded-[3.5rem] border-[12px] border-gray-900 overflow-hidden shadow-2xl bg-slate-900">
                <img 
                  src="/dropstop_clean_5.png" 
                  alt="DropStop AI App Interface" 
                  className="w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-blue-900/40 flex flex-col items-center justify-center text-white text-center p-8 backdrop-blur-[2px]">
                  <p className="text-[10px] font-black tracking-widest uppercase mb-2">Smart Dashboard</p>
                  <p className="text-3xl font-display font-bold mb-6">452L</p>
                  <p className="text-sm font-medium opacity-80">Ahorrados este mes en Cocina Principal</p>
                  <div className="mt-8 w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="w-[70%] h-full bg-blue-400"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="precios" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Decorative Piggy Bank */}
        <div className="absolute right-0 bottom-0 w-1/3 opacity-10 pointer-events-none translate-x-1/4">
          <img src="/Gemini_Generated_Image_xbr41mxbr41mxbr4.png" alt="Savings concept" className="w-full grayscale" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 tracking-tight">Elige tu plan de ahorro</h2>
            <p className="text-gray-500 text-lg">Protege tu hogar y el planeta con nuestras soluciones escalables.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-end">
            {pricingPacks.map((pack) => (
              <motion.div 
                key={pack.id}
                {...fadeIn}
                className={`relative bg-white rounded-[2.5rem] p-10 border transition-all hover:shadow-2xl hover:shadow-blue-900/10 ${pack.popular ? 'border-blue-600 ring-4 ring-blue-50 lg:scale-105 z-10' : 'border-gray-100'}`}
              >
                {pack.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest leading-none">
                    Más popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="font-display font-bold text-2xl mb-2">{pack.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{pack.desc}</p>
                </div>
                <div className="mb-8 flex items-baseline gap-1">
                  <span className="text-4xl font-display font-bold">${pack.price.toLocaleString()}</span>
                  <span className="text-gray-400 text-sm">ARS</span>
                </div>
                <button 
                  onClick={() => addToCart(pack)}
                  className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${pack.popular ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-50 text-gray-900 hover:bg-gray-100'}`}
                >
                  Agregar al carrito
                  <Plus className="w-4 h-4" />
                </button>
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    {pack.size} Dispositivo(s) DropStop AI
                  </div>
                  <div className="flex items-center gap-3 text-xs font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    App Sync Ilimitado
                  </div>
                  <div className="flex items-center gap-3 text-xs font-medium text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    Garantía oficial de 1 año
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audiences */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl font-bold mb-4">Para quién es DropStop AI</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <Droplets />, label: "Hogares Sustentables", desc: "Reducción de huella ambiental." },
              { icon: <Settings />, label: "Smart Home Users", desc: "Domótica avanzada e integrada." },
              { icon: <Target />, label: "Ahorradores", desc: "Zonas con facturas elevadas." },
              { icon: <ShieldCheck />, label: "Sectores Públicos", desc: "Hoteles y oficinas corporativas." }
            ].map((target, i) => (
              <div key={i} className="group cursor-default">
                <div className="border border-gray-100 p-8 rounded-3xl transition-all group-hover:bg-blue-600 group-hover:border-blue-600">
                  <div className="mb-4 text-blue-600 group-hover:text-white transition-colors">
                    {target.icon}
                  </div>
                  <h4 className="font-bold mb-1 group-hover:text-white transition-colors">{target.label}</h4>
                  <p className="text-xs text-gray-500 group-hover:text-blue-100 transition-colors uppercase tracking-widest">{target.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Newsletter */}
      <section className="pb-24 px-6 pt-24">
        <motion.div 
          {...fadeIn}
          className="max-w-7xl mx-auto bg-gradient-to-br from-blue-600 to-cyan-600 rounded-[3rem] p-12 md:p-20 text-white text-center relative overflow-hidden"
        >
          {/* Abstract particles/shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <h2 className="relative z-10 font-display text-4xl md:text-5xl font-bold mb-6 tracking-tight">Únete a la revolución del agua.</h2>
          <p className="relative z-10 text-blue-50 text-lg mb-10 max-w-xl mx-auto">Sé el primero en saber cuando lanzamos. Regístrate para recibir una oferta exclusiva de pre-lanzamiento.</p>
          <form className="relative z-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Tu email corporativo o personal" 
              className="grow bg-white/10 border border-white/20 rounded-2xl px-6 py-4 placeholder:text-blue-200 outline-none focus:bg-white/20 transition-all"
            />
            <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:shadow-lg transition-all hover:scale-105 active:scale-95">
              Notificarme
            </button>
          </form>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1 rounded-lg">
              <Droplets className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold tracking-tight">DropStop <span className="text-blue-600">AI</span></span>
          </div>
          <p className="text-gray-400 text-sm">© 2026 DropStop AI. Todos los derechos reservados. Proyecto Facultad.</p>
          <div className="flex gap-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-blue-600">Twitter</a>
            <a href="#" className="hover:text-blue-600">Instagram</a>
            <a href="#" className="hover:text-blue-600">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
