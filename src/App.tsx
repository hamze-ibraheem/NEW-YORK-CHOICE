import { motion } from "motion/react";
import { useState } from "react";
import { Phone, MapPin, Star, Building2, Home, Key, Clock, ShieldCheck, HeartHandshake, Users, Menu, X, ArrowRight, Search } from "lucide-react";

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-brand-navy overflow-x-hidden selection:bg-brand-coral selection:text-white flex flex-col pt-[88px]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 px-6 lg:px-10 py-4 lg:py-6 flex items-center justify-between">
        <div 
          className="flex flex-col cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <h1 className="text-xl md:text-2xl font-black text-brand-navy tracking-tight font-heading leading-none">
            NEW YORK CHOICE
          </h1>
          <span className="text-[9px] md:text-[10px] tracking-[0.2em] font-bold text-brand-coral mt-1 uppercase leading-none">
            Real Estate Inc. • Flushing, Queens
          </span>
        </div>

        <nav className="hidden xl:flex items-center space-x-8">
          {['Services', 'About', 'Reviews', 'Landlords'].map((item) => (
            <button 
              key={item} 
              onClick={() => scrollToSection(item.toLowerCase() === 'about' ? 'about-us' : item.toLowerCase())}
              className="font-bold text-sm text-brand-navy hover:text-brand-coral transition-colors"
            >
              {item}
            </button>
          ))}
          <div className="flex flex-col items-end border-l border-slate-200 pl-8 ml-2">
            <a href="tel:+17185076000" className="text-lg font-bold text-brand-navy hover:text-brand-coral transition-colors leading-none mb-1">+1 (718) 507-6000</a>
            <span className="text-[10px] text-slate-500 uppercase font-semibold leading-none">Mon–Fri 9AM–6PM • Hablamos Español</span>
          </div>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-brand-navy text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg shadow-blue-900/20 active:scale-95 transition-transform"
          >
            Contact Us
          </button>
        </nav>

        <button 
          className="xl:hidden p-2 rounded-md text-brand-navy transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="xl:hidden fixed top-[80px] left-0 right-0 bg-white border-b border-slate-200 shadow-2xl z-40"
        >
          <div className="px-6 py-8 flex flex-col space-y-4">
            {['Services', 'About', 'Reviews', 'Landlords', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase() === 'about' ? 'about-us' : item.toLowerCase())}
                className="text-left font-bold font-heading text-brand-navy text-xl py-3 border-b border-slate-100"
              >
                {item}
              </button>
            ))}
            <div className="pt-4">
              <a href="tel:+17185076000" className="flex items-center justify-center space-x-2 bg-brand-navy text-white p-4 rounded-xl font-bold text-base shadow-lg">
                <Phone size={18} />
                <span>Call (718) 507-6000</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}

      <main className="flex-grow flex flex-col gap-6 p-4 sm:p-6 lg:p-10 max-w-[1440px] mx-auto w-full">
        
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 flex flex-col gap-6">
            
            <div className="relative bg-brand-navy rounded-3xl p-8 md:p-12 overflow-hidden text-white shadow-2xl flex flex-col justify-center min-h-[400px]">
              <div className="absolute -right-16 -top-16 w-64 h-64 bg-brand-coral opacity-20 rounded-full blur-3xl"></div>
              <div className="absolute -left-10 -bottom-10 w-48 h-48 bg-blue-400 opacity-10 rounded-full blur-2xl"></div>
              
              <div className="relative z-10 w-full">
                <FadeIn>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6 font-heading tracking-tight">
                    Queens' Trusted <br className="hidden sm:block"/><span className="text-brand-coral">Real Estate Team.</span>
                  </h2>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <p className="text-lg text-slate-300 max-w-xl mb-8 font-light leading-relaxed">
                    Family-owned and community-rooted in Flushing. We help you rent, buy, and sell with the local expertise you deserve.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => scrollToSection('contact')}
                      className="bg-brand-coral text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-orange-900/30 hover:bg-brand-coral-dark transition-colors text-center w-full sm:w-auto"
                    >
                      Find My Apartment
                    </button>
                    <button 
                      onClick={() => scrollToSection('landlords')}
                      className="border border-slate-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-colors text-center w-full sm:w-auto"
                    >
                      List Your Property
                    </button>
                  </div>
                </FadeIn>
              </div>
            </div>

            <div id="services" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { icon: "🏠", title: "Rent Faster", desc: "Fast, stress-free rental process driven by local results.", bg: "bg-orange-100" },
                { icon: "🏡", title: "Buy with Confidence", desc: "Guided steps through the best neighborhoods in Queens.", bg: "bg-blue-100" },
                { icon: "🔑", title: "Landlord Success", desc: "We specialize in filling your units quickly with quality tenants.", bg: "bg-green-100" }
              ].map((srv, i) => (
                <FadeIn key={i} delay={i * 0.1} className="h-full">
                  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col hover:border-slate-300 transition-colors">
                    <div className={`w-12 h-12 ${srv.bg} rounded-lg flex items-center justify-center mb-4 text-2xl`}>
                      {srv.icon}
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-brand-navy font-heading block">{srv.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed flex-grow">{srv.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm py-5 px-6 flex items-center justify-center md:justify-between flex-wrap gap-4">
                 <div className="flex items-center font-bold text-sm text-brand-navy"><Star className="text-orange-400 fill-current mr-2" size={18}/> 4.2★ Google Rating</div>
                 <div className="flex items-center font-bold text-sm text-brand-navy"><Home className="text-blue-500 mr-2" size={18}/> Family-Owned</div>
                 <div className="flex items-center font-bold text-sm text-brand-navy"><MapPin className="text-slate-400 mr-2" size={18}/> Flushing, Queens</div>
                 <div className="flex items-center font-bold text-sm text-brand-navy"><Users className="text-brand-coral mr-2" size={18}/> Community Rooted</div>
              </div>
            </FadeIn>

          </div>

          <aside className="xl:col-span-4 flex flex-col gap-6">
            <FadeIn className="flex-1 min-h-[auto] flex">
               <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl flex flex-col gap-5 w-full justify-between">
                 <div>
                   <div className="flex items-center gap-4 mb-4">
                     <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-brand-coral text-2xl flex-shrink-0">
                       👨💼
                     </div>
                     <div>
                       <h4 className="font-bold text-lg font-heading text-brand-navy">Dennis Mingrino</h4>
                       <p className="text-[10px] font-bold text-brand-coral uppercase tracking-widest mt-0.5">Featured Expert Agent</p>
                     </div>
                   </div>
                   <p className="text-sm leading-relaxed text-slate-600 italic">
                     "Dennis is one of Queens' most trusted agents. Known for his responsiveness and ability to make the rental process perfectly smooth from start to finish."
                   </p>
                 </div>
                 <a href="tel:+17185076000" className="w-full mt-2 py-3.5 bg-slate-50 text-center rounded-xl font-bold text-sm text-brand-navy hover:bg-brand-navy hover:text-white transition-all flex justify-center items-center gap-2 border border-slate-200 hover:border-transparent">
                   <Phone size={16} /> Contact Dennis
                 </a>
               </div>
            </FadeIn>

            <FadeIn delay={0.1} className="flex-1 min-h-[auto] flex">
               <div id="reviews" className="bg-brand-coral p-8 rounded-3xl text-white shadow-xl flex flex-col w-full relative overflow-hidden group">
                 <div className="absolute right-0 bottom-0 w-32 h-32 bg-white opacity-[0.08] rounded-tl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
                 <h4 className="font-bold font-heading text-xl mb-6 flex items-center gap-2 relative z-10">
                   <span className="bg-white/20 p-1.5 rounded-lg text-lg">💬</span> Client Praise
                 </h4>
                 <div className="space-y-5 flex-grow relative z-10">
                   <div className="border-b border-white/20 pb-4">
                     <p className="text-sm font-medium leading-relaxed">"Best realtor in town! Helped rent out my 2nd floor apartment extremely quickly."</p>
                     <span className="text-xs opacity-90 mt-2 block font-semibold">— Abidur R.</span>
                   </div>
                   <div className="border-b border-white/20 pb-4">
                     <p className="text-sm font-medium italic leading-relaxed">"Excelente, personas comprometidas y responsables. Muy recomendados. 🇪🇸"</p>
                     <span className="text-xs opacity-90 mt-2 block font-semibold">— Liliana M.</span>
                   </div>
                   <div>
                     <p className="text-sm font-medium leading-relaxed">"One of the best realtors in Queens. Understood what we needed."</p>
                     <span className="text-xs opacity-90 mt-2 block font-semibold">— Gisele D.</span>
                   </div>
                 </div>
               </div>
            </FadeIn>
          </aside>
        </div>

        <div id="about-us" className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-2">
            <FadeIn className="h-full">
              <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl h-full flex flex-col justify-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.02] text-brand-navy">
                  <Building2 size={160} />
                </div>
                <div className="relative z-10">
                  <h3 className="text-3xl md:text-4xl font-heading font-black text-brand-navy mb-4 tracking-tight leading-tight">We Don't Just Work in Queens.<br/>We Belong Here.</h3>
                  <p className="text-slate-600 mb-8 font-medium">Real estate in NYC moves fast, but it doesn't have to be stressful. We built our family business on a foundation of trust and local expertise.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
                    <div className="flex gap-4">
                       <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-brand-coral flex-shrink-0"><Clock size={20}/></div>
                       <div><h4 className="font-bold text-brand-navy mb-1 text-sm md:text-base tracking-tight">Fast Results</h4><p className="text-xs text-slate-500 leading-relaxed">Your unit won't sit vacant.</p></div>
                    </div>
                    <div className="flex gap-4">
                       <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-brand-coral flex-shrink-0"><ShieldCheck size={20}/></div>
                       <div><h4 className="font-bold text-brand-navy mb-1 text-sm md:text-base tracking-tight">Stress-Free</h4><p className="text-xs text-slate-500 leading-relaxed">We handle every single detail.</p></div>
                    </div>
                    <div className="flex gap-4">
                       <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-brand-coral flex-shrink-0"><MapPin size={20}/></div>
                       <div><h4 className="font-bold text-brand-navy mb-1 text-sm md:text-base tracking-tight">Local Experts</h4><p className="text-xs text-slate-500 leading-relaxed">We know every block.</p></div>
                    </div>
                    <div className="flex gap-4">
                       <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center text-brand-coral flex-shrink-0"><HeartHandshake size={20}/></div>
                       <div><h4 className="font-bold text-brand-navy mb-1 text-sm md:text-base tracking-tight">Family Values</h4><p className="text-xs text-slate-500 leading-relaxed">Treated like a neighbor.</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="h-full">
              <div id="landlords" className="bg-brand-navy p-8 md:p-12 rounded-3xl shadow-2xl h-full flex flex-col justify-center relative overflow-hidden group">
                 <div className="absolute right-0 top-0 w-80 h-80 bg-brand-coral opacity-10 rounded-bl-full pointer-events-none group-hover:scale-105 transition-transform duration-700"></div>
                 <div className="relative z-10 w-full flex flex-col h-full justify-center">
                   <div className="inline-block bg-white/10 text-white font-bold text-[10px] px-3 py-1 rounded-full mb-6 uppercase tracking-widest w-fit border border-white/20">Property Owners</div>
                   <h3 className="text-3xl md:text-4xl font-heading font-black text-white mb-6 tracking-tight leading-tight">Own a Property in Queens?<br/>We'll Fill It Fast.</h3>
                   <p className="text-slate-300 font-normal mb-8 max-w-md leading-relaxed">We specialize in helping busy landlords rent out their units quickly. From marketing to rigorous tenant screening, we handle the hassle.</p>
                   <button 
                    onClick={() => {
                      const el = document.getElementById('contact-reason');
                      if (el instanceof HTMLSelectElement) el.value = "List My Property (Landlord)";
                      scrollToSection('contact');
                    }}
                    className="bg-white text-brand-navy px-8 py-4 rounded-xl font-bold hover:bg-brand-coral hover:text-white transition-all self-start flex items-center shadow-lg w-full sm:w-auto justify-center"
                   >
                     List My Property <ArrowRight size={18} className="ml-2" />
                   </button>
                 </div>
              </div>
            </FadeIn>
        </div>

        <FadeIn className="mt-2">
          <div id="contact" className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden min-h-[500px]">
            <div className="grid md:grid-cols-5 h-full">
               <div className="md:col-span-2 p-8 md:p-12 bg-slate-50 border-r border-slate-200 flex flex-col justify-center h-full">
                  <div className="inline-block bg-brand-coral/10 text-brand-coral font-bold text-[10px] px-3 py-1 rounded-full mb-4 uppercase tracking-widest w-fit">Get In Touch</div>
                  <h3 className="text-3xl font-heading font-black text-brand-navy mb-10 tracking-tight leading-tight">Let's Find Your<br/>Next Home.</h3>
                  
                  <div className="space-y-8">
                    <div className="flex items-start">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center mr-5 text-brand-coral flex-shrink-0 shadow-sm"><MapPin size={20} /></div>
                      <div>
                        <h4 className="font-bold text-brand-navy mb-1 tracking-tight">Our Office</h4>
                        <p className="text-sm text-slate-600 leading-relaxed font-medium">80-09 Northern Blvd<br/>Flushing, NY 11372</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center mr-5 text-brand-coral flex-shrink-0 shadow-sm"><Phone size={20} /></div>
                      <div>
                        <h4 className="font-bold text-brand-navy mb-1 tracking-tight">Call Us</h4>
                        <a href="tel:+17185076000" className="text-sm text-slate-600 hover:text-brand-coral transition-colors font-medium block">+1 (718) 507-6000</a>
                        <p className="text-xs text-brand-coral font-bold mt-1 uppercase tracking-wider">Hablamos Español 🇪🇸</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex flex-col items-center justify-center mr-5 text-brand-coral flex-shrink-0 shadow-sm"><Clock size={20} /></div>
                      <div>
                        <h4 className="font-bold text-brand-navy mb-1 tracking-tight">Hours</h4>
                        <p className="text-sm text-slate-600 leading-relaxed font-medium">Mon–Fri: 9:00 AM – 6:00 PM<br/>Sat–Sun: By Appointment</p>
                      </div>
                    </div>
                  </div>
               </div>

               <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center h-full">
                  <h4 className="text-xl font-bold font-heading text-brand-navy mb-6">Send a Message</h4>
                  <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Thanks for reaching out! We will be in touch shortly."); }}>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Full Name</label>
                        <input type="text" required className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-brand-coral focus:bg-white focus:ring-4 focus:ring-brand-coral/10 outline-none transition-all text-sm font-medium placeholder-slate-400" placeholder="Jane Doe" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Phone</label>
                        <input type="tel" required className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-brand-coral focus:bg-white focus:ring-4 focus:ring-brand-coral/10 outline-none transition-all text-sm font-medium placeholder-slate-400" placeholder="(718) 555-0123" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Email</label>
                      <input type="email" className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-brand-coral focus:bg-white focus:ring-4 focus:ring-brand-coral/10 outline-none transition-all text-sm font-medium placeholder-slate-400" placeholder="jane@example.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">I'm looking to...</label>
                      <select id="contact-reason" required className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-brand-coral focus:bg-white focus:ring-4 focus:ring-brand-coral/10 outline-none transition-all text-sm font-medium cursor-pointer appearance-none">
                        <option>Rent an Apartment</option>
                        <option>Buy a Home</option>
                        <option>Sell a Home</option>
                        <option>List My Property (Landlord)</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wide">Message</label>
                      <textarea rows={4} className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:border-brand-coral focus:bg-white focus:ring-4 focus:ring-brand-coral/10 outline-none transition-all resize-none text-sm font-medium placeholder-slate-400" placeholder="How can we help you?"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-brand-navy hover:bg-[#111c33] active:scale-[0.99] text-white py-4 rounded-xl font-bold text-sm transition-all shadow-md mt-2">
                       Submit Inquiry
                    </button>
                  </form>
               </div>
            </div>
          </div>
        </FadeIn>

      </main>

      <footer className="bg-white border-t border-slate-200 py-6 px-6 lg:px-10 mt-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-8">
          <div className="flex items-center gap-2 text-brand-navy">
            <Star className="text-orange-500 fill-current" size={16}/>
            <span className="text-xs font-bold">4.2 Google Rating</span>
          </div>
          <div className="flex items-center gap-2 text-brand-navy">
            <Home className="text-blue-500" size={16}/>
            <span className="text-xs font-bold">Family-Owned Business</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <MapPin className="text-slate-400" size={16}/>
            <span className="text-xs font-medium">80-09 Northern Blvd, Flushing, NY</span>
          </div>
        </div>
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center md:text-right">
          © {new Date().getFullYear()} New York Choice Real Estate Inc.<br className="md:hidden" /> <span className="hidden md:inline">•</span> Serving Queens Since Day One
        </div>
      </footer>

      <div className="md:hidden fixed bottom-6 right-6 z-50">
         <a 
            href="tel:+17185076000"
            className="w-14 h-14 bg-brand-coral text-white rounded-full shadow-[0_8px_20px_rgb(232,97,58,0.4)] flex items-center justify-center active:scale-95 transition-transform border border-white/20"
          >
            <Phone size={24} className="fill-current" />
         </a>
      </div>
    </div>
  );
}
