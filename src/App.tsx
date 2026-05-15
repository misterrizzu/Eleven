import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { 
  Menu, X, MapPin, Phone, Clock, ChevronRight, 
  Dumbbell, Activity, Flame, Users, Instagram, 
  Facebook, Target, Trophy, Play, Quote, Star
} from 'lucide-react';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Services', 'Zones', 'Membership', 'Gallery', 'Trainers', 'Contact'];

  return (
    <div className="bg-matte-black text-white min-h-screen selection:bg-crimson selection:text-white relative font-sans">
      {/* Ambient glass orbs */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] rounded-full bg-red-900/20 blur-[120px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-100px] right-[-100px] w-[600px] h-[600px] rounded-full bg-red-950/30 blur-[150px] pointer-events-none z-0"></div>

      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="font-bebas text-3xl tracking-wider text-white">
              ELEVEN <span className="text-crimson glow-text">PALACE</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link} 
                href={`#${link.toLowerCase()}`}
                className="font-oswald text-sm uppercase tracking-widest text-silver hover:text-white transition-colors relative group"
              >
                {link}
                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-crimson transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a href="#membership" className="font-oswald uppercase tracking-wider text-sm px-6 py-2 border border-crimson text-crimson hover:bg-crimson hover:text-white transition-all duration-300 glow-box rounded-sm">
              Join Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-ink pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 items-center">
              {navLinks.map((link) => (
                <a 
                  key={link} 
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-anton text-4xl uppercase tracking-wider text-silver hover:text-crimson transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000" 
            alt="Gym Atmosphere" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-matte-black/60 to-transparent mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-matte-black/80 via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex flex-col items-center md:items-start text-center md:text-left mt-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="font-oswald text-crimson tracking-[0.3em] uppercase text-sm md:text-base font-semibold mb-4 block glow-text">
              Elite Training Environment
            </span>
            <h1 className="font-anton text-7xl md:text-[10rem] leading-[0.85] uppercase tracking-normal text-white mb-6">
              BUILT <br/> 
              <span className="text-transparent" style={{ WebkitTextStroke: '2px #E60000' }}>DIFFERENT.</span>
            </h1>
            <p className="font-montserrat font-light text-silver text-lg md:text-xl max-w-xl mb-10 border-l-2 border-crimson pl-4">
              For serious transformations. Step into Srinagar's premier performance gym where discipline meets luxury.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#membership" className="bg-crimson text-white font-oswald uppercase tracking-widest px-8 py-4 text-sm font-semibold hover:bg-white hover:text-ink transition-colors flex items-center justify-center gap-2 glow-box">
                Join The Palace <ChevronRight size={18} />
              </a>
              <a href="https://wa.me/911234567890" target="_blank" rel="noopener noreferrer" className="border border-white/30 text-white font-oswald uppercase tracking-widest px-8 py-4 text-sm font-semibold hover:border-white hover:bg-white/5 transition-all backdrop-blur-sm flex items-center justify-center gap-2">
                WhatsApp Inquiry <Phone size={16} />
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
        >
          <span className="font-oswald text-xs uppercase tracking-widest text-silver writing-vertical">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-crimson to-transparent"></div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-ink relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-crimson/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
               initial="hidden"
               whileInView="show"
               viewport={{ once: true, margin: "-100px" }}
               variants={staggerContainer}
               className="order-2 md:order-1 relative"
            >
              <div className="absolute -inset-4 bg-crimson/20 border border-crimson/30 -skew-x-6 z-0 hidden md:block"></div>
              <img 
                src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000" 
                alt="Elite Athlete Training" 
                className="relative z-10 w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 -right-6 bg-crimson text-white p-6 z-20 font-oswald uppercase hidden md:block">
                <span className="block text-4xl font-bold">100%</span>
                <span className="text-sm tracking-widest">Discipline</span>
              </div>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-1 md:order-2"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-4 mb-6">
                <div className="w-12 h-1 bg-crimson"></div>
                <span className="font-oswald uppercase tracking-widest text-crimson text-sm">Our Philosophy</span>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-bebas text-5xl md:text-7xl mb-6 leading-[0.9]">
                Forging Elite <br/>
                <span className="text-silver">Athletes</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-silver font-light leading-relaxed mb-6">
                ELEVEN THE FITNESS PALACE is not just a gym; it’s a discipline-driven sanctuary located in the heart of Srinagar. We've built an international performance environment for those who are serious about their transformation.
              </motion.p>
              <motion.p variants={fadeUp} className="text-silver font-light leading-relaxed mb-10">
                With cinematic lighting, premium equipment imports, and an atmosphere that demands greatness, we push you beyond typical limits. This is where serious people train.
              </motion.p>
              
              <motion.div variants={fadeUp} className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                <div>
                  <span className="block font-anton text-4xl text-crimson mb-2">4.7<span className="text-lg">★</span></span>
                  <span className="font-montserrat text-xs uppercase tracking-widest text-silver">Premium Rating</span>
                </div>
                <div>
                  <span className="block font-anton text-4xl text-crimson mb-2">11<span className="text-lg">PM</span></span>
                  <span className="font-montserrat text-xs uppercase tracking-widest text-silver">Open Late</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 bg-matte-black">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
             <span className="font-oswald uppercase tracking-widest text-crimson text-sm block mb-4">Elite Capabilities</span>
             <h2 className="font-bebas text-5xl md:text-7xl">Training Disciplines</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Strength Training", icon: <Dumbbell size={32} />, img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800" },
              { title: "Powerlifting", icon: <Target size={32} />, img: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800" },
              { title: "Bodybuilding", icon: <Trophy size={32} />, img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800" },
              { title: "Functional", icon: <Activity size={32} />, img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800" }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group relative h-[400px] overflow-hidden bg-ink cursor-pointer"
              >
                <img src={service.img} alt={service.title} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500 grayscale group-hover:grayscale-0 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-matte-black via-transparent to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="text-crimson mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="font-oswald text-2xl uppercase tracking-wider mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{service.title}</h3>
                  <div className="h-1 w-0 bg-crimson group-hover:w-16 transition-all duration-300 mt-2"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Zones Section (Parallax) */}
      <section id="zones" className="relative py-32 bg-fixed bg-cover bg-center" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=2000)' }}>
         <div className="absolute inset-0 bg-matte-black/85"></div>
         <div className="container mx-auto px-6 max-w-7xl relative z-10">
            <div className="flex justify-between items-end border-b border-white/20 pb-8 mb-16">
              <div>
                <span className="font-oswald uppercase tracking-widest text-crimson text-sm block mb-4 glow-text">The Environment</span>
                <h2 className="font-anton text-5xl md:text-7xl">PREMIUM <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>ZONES</span></h2>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {[
                { name: "Strength Arena", desc: "Heavy iron, deadlift platforms, and power racks. No excuses." },
                { name: "Cardio Deck", desc: "Top-tier self-powered treadmills, rowers, and assault bikes." },
                { name: "Functional Floor", desc: "Turf track, sleds, kettlebells, and gymnastics rings." },
                { name: "Recovery Lounge", desc: "Post-workout relaxation, stretching, and mobility gear." }
              ].map((zone, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="font-anton text-5xl text-white/10 group-hover:text-crimson transition-colors duration-300">
                    0{i + 1}
                  </div>
                  <div>
                    <h3 className="font-bebas text-3xl tracking-wide mb-2">{zone.name}</h3>
                    <p className="font-montserrat text-silver font-light text-sm">{zone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
         </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="py-32 bg-ink">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-20">
            <h2 className="font-bebas text-5xl md:text-7xl mb-4">Commit to the <span className="text-crimson">Process</span></h2>
            <p className="font-montserrat text-silver uppercase tracking-widest text-sm">Transparent Access to Excellence</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Standard */}
            <div className="bg-matte-black border border-white/10 p-8 flex flex-col items-center text-center relative overflow-hidden group hover:border-crimson/50 transition-colors">
              <h3 className="font-oswald text-xl uppercase tracking-widest text-silver mb-2 mt-4">Quarterly</h3>
              <div className="font-anton text-5xl mb-6">3<span className="text-2xl text-silver ml-1 font-montserrat">Months</span></div>
              <ul className="text-sm font-light text-silver space-y-4 mb-10 w-full">
                <li className="border-b border-white/5 pb-2">Full VIP Access</li>
                <li className="border-b border-white/5 pb-2">Diet Consultation</li>
                <li className="border-b border-white/5 pb-2">Locker Availability</li>
              </ul>
              <button className="mt-auto w-full border border-white/20 py-3 font-oswald uppercase tracking-widest text-sm hover:bg-white hover:text-ink transition-colors">Select Plan</button>
            </div>
            
            {/* Premium */}
            <div className="bg-ink border border-crimson/50 p-10 flex flex-col items-center text-center relative overflow-hidden group transform md:-translate-y-4 shadow-[0_0_20px_rgba(220,38,38,0.2)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-crimson text-white font-oswald text-[10px] uppercase tracking-widest px-4 py-1">Most Dedicated</div>
              <div className="absolute inset-0 bg-gradient-to-b from-crimson/10 to-transparent pointer-events-none"></div>
              
              <h3 className="font-oswald text-xl uppercase tracking-widest text-white mb-2 mt-4">Annual</h3>
              <div className="font-anton text-6xl mb-6 text-crimson">12<span className="text-2xl text-silver ml-1 font-montserrat">Months</span></div>
              <ul className="text-sm font-medium text-silver space-y-4 mb-10 w-full relative z-10">
                <li className="border-b border-white/10 pb-2">Elite Palace Access</li>
                <li className="border-b border-white/10 pb-2">2x Personal Training Sessions</li>
                <li className="border-b border-white/10 pb-2">Advanced Nutrition Plan</li>
                <li className="border-b border-white/10 pb-2">Guest Pass (Monthly)</li>
              </ul>
              <button className="mt-auto w-full bg-crimson text-white py-4 font-oswald uppercase tracking-widest text-sm hover:bg-white hover:text-ink transition-colors relative z-10 shadow-[0_0_20px_rgba(255,0,51,0.4)]">Become Elite</button>
            </div>

            {/* Half Yearly */}
            <div className="bg-matte-black border border-white/10 p-8 flex flex-col items-center text-center relative overflow-hidden group hover:border-crimson/50 transition-colors">
              <h3 className="font-oswald text-xl uppercase tracking-widest text-silver mb-2 mt-4">Half Yearly</h3>
              <div className="font-anton text-5xl mb-6">6<span className="text-2xl text-silver ml-1 font-montserrat">Months</span></div>
              <ul className="text-sm font-light text-silver space-y-4 mb-10 w-full">
                <li className="border-b border-white/5 pb-2">Full VIP Access</li>
                <li className="border-b border-white/5 pb-2">Diet & Supplement Plan</li>
                <li className="border-b border-white/5 pb-2">Locker Availability</li>
              </ul>
              <button className="mt-auto w-full border border-white/20 py-3 font-oswald uppercase tracking-widest text-sm hover:bg-white hover:text-ink transition-colors">Select Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* Transformations / Quote */}
      <section className="py-32 bg-matte-black border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl text-center opacity-5 pointer-events-none">
          <span className="font-anton text-[15vw] leading-none text-white whitespace-nowrap">RESULTS ONLY</span>
        </div>
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <Flame className="mx-auto text-crimson mb-8" size={48} />
          <h2 className="font-bebas text-4xl md:text-6xl mb-8 leading-tight">
            "Your body is a reflection of your lifestyle. We provide the tools, you provide the dedication."
          </h2>
          <div className="w-20 h-1 bg-crimson mx-auto mb-6"></div>
          <span className="font-oswald uppercase tracking-widest text-silver">Eleven Founder</span>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 bg-ink">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <span className="font-oswald uppercase tracking-widest text-crimson text-sm block mb-4">Inside the Palace</span>
            <h2 className="font-bebas text-5xl md:text-7xl">The <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Facility</span></h2>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {[
              "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800",
              "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800",
              "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=800",
              "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800",
              "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800",
              "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800"
            ].map((src, i) => (
              <div key={i} className="relative overflow-hidden group mb-4 inline-block w-full">
                <img src={src} alt="Gym Gallery" className="w-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 hover:scale-105" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-crimson/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-matte-black relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-bebas text-5xl md:text-7xl">Iron <span className="text-crimson">Testimonials</span></h2>
          </div>
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x hide-scrollbar">
            {[
              { text: "This isn't a gym, it's a statement. Best equipment in Kashmir.", name: "Danish B.", tag: "Powerlifter" },
              { text: "The atmosphere alone pushes you to lift 10% heavier. Elite.", name: "Sajid R.", tag: "Athlete" },
              { text: "Finally, a place in Srinagar that feels like a true performance center.", name: "Faisal M.", tag: "Member" }
            ].map((t, i) => (
              <div key={i} className="min-w-[300px] md:min-w-[400px] bg-ink p-8 border border-white/5 snap-center relative">
                <Quote className="text-crimson/20 absolute top-4 right-4" size={48} />
                <div className="flex text-crimson mb-6">
                  {Array(5).fill(0).map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="font-montserrat font-light text-silver mb-8 min-h-[80px]">"{t.text}"</p>
                <div className="border-t border-white/10 pt-4">
                  <h4 className="font-oswald uppercase tracking-widest text-white">{t.name}</h4>
                  <span className="font-montserrat text-xs text-crimson">{t.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section id="trainers" className="py-32 bg-ink">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between shrink-0 mb-16 gap-8">
            <h2 className="font-Anton text-5xl md:text-7xl font-anton uppercase">The <span className="text-crimson">Architects</span></h2>
            <p className="font-montserrat text-silver font-light max-w-sm">
              Our elite coaching staff holds international certifications and real-world athletic experience. They build champions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Tariq Malik", spec: "Head Coach / Powerlifting" },
              { name: "Zaid Ahmad", spec: "Bodybuilding Specialist" },
              { name: "Imran Khan", spec: "Functional & Fat Loss" }
            ].map((trainer, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-matte-black">
                  <div className="absolute inset-0 border border-white/10 group-hover:border-crimson z-20 transition-colors m-4"></div>
                  <img src={`https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop&sig=${i}`} alt={trainer.name} className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-matte-black to-transparent z-10"></div>
                </div>
                <h3 className="font-bebas text-3xl tracking-wide text-white group-hover:text-crimson transition-colors">{trainer.name}</h3>
                <span className="font-oswald uppercase tracking-widest text-xs text-silver">{trainer.spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-matte-black relative">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-anton text-5xl md:text-7xl mb-8 uppercase">Locate the <span className="text-transparent" style={{ WebkitTextStroke: '1px #E60000' }}>Palace</span></h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center shrink-0">
                    <MapPin className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h4 className="font-oswald uppercase tracking-widest text-sm mb-2">Address</h4>
                    <p className="font-montserrat text-silver font-light">90 Feet Road, Ahmad Nagar<br/>Srinagar, Jammu & Kashmir 190020</p>
                  </div>
                </div>
                
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center shrink-0">
                    <Clock className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h4 className="font-oswald uppercase tracking-widest text-sm mb-2">Training Hours</h4>
                    <p className="font-montserrat text-silver font-light">Mon - Sat: 6:00 AM - 11:00 PM<br/>Sunday: Closed</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center shrink-0">
                    <Phone className="text-crimson" size={20} />
                  </div>
                  <div>
                    <h4 className="font-oswald uppercase tracking-widest text-sm mb-2">Contact</h4>
                    <p className="font-montserrat text-silver font-light">+91 98765 43210</p>
                  </div>
                </div>
              </div>

              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="bg-white text-ink font-oswald uppercase tracking-widest px-8 py-4 text-sm font-semibold hover:bg-crimson hover:text-white transition-colors inline-block">
                Open in Maps
              </a>
            </div>

            {/* Faux Map / Brand Visual */}
            <div className="relative h-[400px] md:h-auto bg-ink border border-white/5 p-4 flex flex-col items-center justify-center text-center group overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
               <div className="w-24 h-24 border border-crimson rounded-full flex items-center justify-center mb-6 relative z-10 shadow-[0_0_20px_rgba(220,38,38,0.4)]">
                  <div className="w-16 h-16 bg-crimson rounded-full flex items-center justify-center animate-pulse">
                    <MapPin className="text-white" size={24} />
                  </div>
               </div>
               <h3 className="font-bebas text-3xl mb-2 relative z-10">Srinagar's Premier Hub</h3>
               <p className="font-montserrat text-silver text-sm relative z-10 max-w-xs">Located strategically for the elite athletes of the city.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-white/10 pt-16 pb-8">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <span className="font-bebas text-4xl tracking-wider text-white">
              ELEVEN <span className="text-crimson opacity-80">PALACE</span>
            </span>
            <div className="flex gap-6">
              <a href="#" className="text-silver hover:text-crimson transition-colors"><Instagram size={24} /></a>
              <a href="#" className="text-silver hover:text-crimson transition-colors"><Facebook size={24} /></a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs font-montserrat text-silver/50">
            <p>&copy; {new Date().getFullYear()} Eleven The Fitness Palace. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

