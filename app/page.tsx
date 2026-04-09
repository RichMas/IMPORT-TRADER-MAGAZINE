'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Truck, 
  FileText, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  ChevronRight, 
  Download, 
  Menu, 
  X,
  ArrowRight,
  CheckCircle2,
  Calendar,
  Layers,
  Zap
} from 'lucide-react';
import Image from 'next/image';

const GOLD_GRADIENT = "linear-gradient(135deg, #D4AF37 0%, #F9E29C 50%, #B8860B 100%)";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Magazine', href: '#magazine' },
    { name: 'Distribution', href: '#distribution' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    {
      title: "Advertising",
      description: "Get premium exposure with Cover, Inner, and Double Page spreads in our monthly publication.",
      icon: <FileText className="w-8 h-8 text-gold-400" />,
    },
    {
      title: "Cross-Border Distribution",
      description: "10,000+ copies distributed monthly across key Southern African borders.",
      icon: <Globe className="w-8 h-8 text-gold-400" />,
    },
    {
      title: "Courier Services",
      description: "Reliable and fast courier solutions for your business needs across borders.",
      icon: <Truck className="w-8 h-8 text-gold-400" />,
    },
    {
      title: "Forwarding & Clearing",
      description: "Expert handling of customs and logistics to ensure smooth cross-border trade.",
      icon: <ShieldCheck className="w-8 h-8 text-gold-400" />,
    },
  ];

  const borders = [
    "Botswana Border",
    "Lesotho Border",
    "Mozambique Border",
    "Zimbabwe Border",
    "Maputo Border",
  ];

  const pricing = [
    { name: "Cover Page", price: "R4500", featured: true },
    { name: "Inner Page", price: "R2500", featured: false },
    { name: "Double Page", price: "R4000", featured: false },
    { name: "3 Months Package", price: "R5500", featured: false, note: "Best Value" },
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-gold-500 selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
                <Layers className="text-black w-6 h-6" />
              </div>
              <span className="text-xl font-display font-bold tracking-tighter">
                IMPORT TRADER <span className="text-gold-400">MAGAZINE</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-sm font-medium text-gray-400 hover:text-gold-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact"
                className="px-5 py-2.5 rounded-full gold-gradient text-black text-sm font-bold hover:scale-105 transition-transform"
              >
                GET FEATURED
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-gray-400">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-zinc-900 border-b border-white/10 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-lg font-medium text-gray-300"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full py-3 text-center rounded-xl gold-gradient text-black font-bold"
                >
                  GET FEATURED
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gold-500/10 blur-[120px] rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full border border-gold-500/30 bg-gold-500/5 text-gold-400 text-xs font-bold tracking-widest uppercase mb-6">
                Southern Africa&apos;s Premier Trade Publication
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] mb-8">
                Advertise Across Borders. <br />
                <span className="gold-text-gradient">Grow Without Limits.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                Connecting businesses through strategic cross-border advertising and distribution. 
                We specialize across all borders.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="#contact" className="w-full sm:w-auto px-8 py-4 rounded-full gold-gradient text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all">
                  Get Featured Now
                </a>
                <a href="#magazine" className="w-full sm:w-auto px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 transition-all font-bold text-lg flex items-center justify-center gap-2">
                  View Latest Issue <ChevronRight className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-950 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
                Your Bridge to <span className="text-gold-400">Southern African Markets</span>
              </h2>
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                <p>
                  Import Trader Magazine is more than just a publication; it&apos;s a strategic partner for businesses looking to expand their reach across Southern Africa. We understand the complexities of cross-border trade and the importance of visibility.
                </p>
                <p>
                  With a distribution network that spans key border posts and a readership of thousands of SMEs and entrepreneurs, we provide the platform you need to grow your brand where it matters most.
                </p>
                <div className="grid grid-cols-2 gap-8 pt-6">
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">10,000+</div>
                    <div className="text-sm text-gold-500 font-bold uppercase tracking-wider">Copies Monthly</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">5+</div>
                    <div className="text-sm text-gold-500 font-bold uppercase tracking-wider">Major Borders</div>
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 relative">
                <Image 
                  src="https://picsum.photos/seed/trade/800/1000" 
                  alt="Trade and Logistics" 
                  fill 
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="p-6 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl">
                    <p className="italic text-white font-medium">
                      &quot;We specialize across all borders, ensuring your message reaches the right hands at the right time.&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Comprehensive Solutions</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Beyond advertising, we provide the logistics and support needed for successful cross-border operations.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-gold-500/30 transition-all group"
              >
                <div className="mb-6 p-3 rounded-xl bg-white/5 w-fit group-hover:bg-gold-500/10 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Monthly Magazine Section */}
      <section id="magazine" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1">
              <span className="text-gold-500 font-bold uppercase tracking-widest text-sm mb-4 block">Latest Issue</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">March 2026 Edition</h2>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Our latest issue is packed with premium advertisers and business opportunities across Southern Africa. From automotive exports to industrial logistics, we connect you with the best in the business.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-10">
                {[
                  "Windmotors Used Parts",
                  "MIS Distributors",
                  "Amazing Milton Trailers",
                  "Jazmax Estate Agents",
                  "Jakes Auto Exports",
                  "Haggie Distribution",
                  "RE/MAX Pretoria",
                  "CTS Trailers"
                ].map((advertiser) => (
                  <div key={advertiser} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="text-gold-500 w-4 h-4 flex-shrink-0" />
                    <span>{advertiser}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button className="px-8 py-4 rounded-xl gold-gradient text-black font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                  <Download className="w-5 h-5" /> View / Download Magazine
                </button>
                <button className="px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-all font-bold">
                  Browse Archive
                </button>
              </div>
            </div>
            <div className="w-full lg:w-[450px]">
              <div className="relative aspect-[3/4] bg-zinc-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                <Image 
                  src="https://picsum.photos/seed/magazine-march/600/800" 
                  alt="March 2026 Issue Cover" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-6 right-6">
                  <div className="px-4 py-2 rounded-lg bg-gold-500 text-black font-bold text-sm shadow-xl">
                    NEW RELEASE
                  </div>
                </div>
                <div className="absolute bottom-8 left-8">
                  <p className="text-2xl font-display font-bold text-white">March 2026</p>
                  <p className="text-gold-400 font-medium">Issue #48</p>
                </div>
              </div>
            </div>
          </div>

          {/* Digital Preview Gallery */}
          <div className="mt-24">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h3 className="text-2xl font-bold mb-2">Inside This Issue</h3>
                <p className="text-gray-400">A sneak peek at our featured advertisers</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { title: "Automotive", seed: "car-parts" },
                { title: "Logistics", seed: "truck-logistics" },
                { title: "Real Estate", seed: "modern-house" },
                { title: "Industrial", seed: "factory-steel" }
              ].map((item, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-[3/4] relative rounded-xl overflow-hidden mb-4 border border-white/5">
                    <Image 
                      src={`https://picsum.photos/seed/${item.seed}/300/400`} 
                      alt={item.title} 
                      fill 
                      className="object-cover grayscale group-hover:grayscale-0 transition-all"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  </div>
                  <p className="font-bold text-gray-300 group-hover:text-gold-400 transition-colors">
                    {item.title} Section
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Distribution Section */}
      <section id="distribution" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-900 rounded-3xl p-8 md:p-16 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 blur-[100px] -mr-48 -mt-48" />
            
            <div className="grid lg:grid-cols-2 gap-16 relative z-10">
              <div>
                <h2 className="text-4xl font-display font-bold mb-6">Strategic Distribution Reach</h2>
                <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                  We ensure your brand is seen at the most critical points of trade. Our physical distribution network covers the busiest border posts in Southern Africa.
                </p>
                <div className="space-y-4">
                  {borders.map((border) => (
                    <div key={border} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                      <MapPin className="text-gold-500 w-5 h-5" />
                      <span className="font-medium text-gray-200">{border}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-center items-center text-center p-8 rounded-2xl bg-gold-500/5 border border-gold-500/10">
                <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(212,175,55,0.2)]">
                  <Zap className="text-black w-10 h-10" />
                </div>
                <div className="text-6xl font-display font-bold mb-2">10,000+</div>
                <p className="text-xl text-gold-400 font-bold uppercase tracking-widest mb-4">Copies Monthly</p>
                <p className="text-gray-400 max-w-sm">
                  Hand-delivered to decision-makers, traders, and businesses at every major crossing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Transparent Pricing</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Choose the placement that best suits your brand&apos;s growth strategy.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pricing.map((item) => (
              <div 
                key={item.name} 
                className={`p-8 rounded-2xl border transition-all ${
                  item.featured 
                    ? 'bg-gold-500/10 border-gold-500 shadow-[0_0_30px_rgba(212,175,55,0.1)] scale-105' 
                    : 'bg-zinc-900 border-white/5 hover:border-white/20'
                }`}
              >
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                {item.note && <span className="text-xs font-bold text-gold-500 uppercase tracking-widest">{item.note}</span>}
                <div className="mt-6 mb-8">
                  <span className="text-4xl font-display font-bold">{item.price}</span>
                  <span className="text-gray-500 text-sm ml-2">/ issue</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="w-4 h-4 text-gold-500" /> Full Color Print
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="w-4 h-4 text-gold-500" /> Digital Copy Inclusion
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 className="w-4 h-4 text-gold-500" /> Border Distribution
                  </li>
                </ul>
                <a 
                  href="#contact" 
                  className={`block w-full py-3 text-center rounded-xl font-bold transition-all ${
                    item.featured 
                      ? 'gold-gradient text-black' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Book Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-4xl font-display font-bold mb-6">Why Partner With Us?</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                We combine industry expertise with an unmatched distribution network to deliver real results for our advertisers.
              </p>
            </div>
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl bg-zinc-900 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
                  <ShieldCheck className="text-gold-500 w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">Proven Trust</h4>
                <p className="text-gray-400">Years of experience in cross-border trade and media distribution.</p>
              </div>
              <div className="p-8 rounded-2xl bg-zinc-900 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
                  <Globe className="text-gold-500 w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">Unmatched Reach</h4>
                <p className="text-gray-400">The only publication with dedicated physical presence at all major borders.</p>
              </div>
              <div className="p-8 rounded-2xl bg-zinc-900 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
                  <Zap className="text-gold-500 w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">Affordability</h4>
                <p className="text-gray-400">Competitive rates designed to provide maximum ROI for SMEs.</p>
              </div>
              <div className="p-8 rounded-2xl bg-zinc-900 border border-white/5">
                <div className="w-12 h-12 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
                  <Calendar className="text-gold-500 w-6 h-6" />
                </div>
                <h4 className="text-xl font-bold mb-3">Consistency</h4>
                <p className="text-gray-400">Reliable monthly publication schedule ensuring continuous exposure.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-display font-bold mb-6">Get in Touch</h2>
              <p className="text-lg text-gray-400 mb-10">
                Ready to take your business across borders? Contact our team today for a consultation or to book your advertising space.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <Phone className="text-gold-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-bold tracking-wider mb-1">Call Us</p>
                    <a href="tel:0785604781" className="block text-xl font-bold hover:text-gold-400 transition-colors">078 560 4781</a>
                    <a href="tel:0724050207" className="block text-xl font-bold hover:text-gold-400 transition-colors">072 405 0207</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <Mail className="text-gold-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 uppercase font-bold tracking-wider mb-1">Email Us</p>
                    <a href="mailto:ben.importtrader@gmail.com" className="block text-xl font-bold hover:text-gold-400 transition-colors">ben.importtrader@gmail.com</a>
                    <a href="mailto:annie.importtrader@gmail.com" className="block text-xl font-bold hover:text-gold-400 transition-colors">annie.importtrader@gmail.com</a>
                  </div>
                </div>

                <div className="pt-6">
                  <a 
                    href="https://wa.me/27785604781" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#25D366] text-white font-bold hover:scale-105 transition-transform shadow-lg"
                  >
                    <MessageCircle className="w-6 h-6" /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
            
            <div className="bg-zinc-900 p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 focus:border-gold-500 outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 focus:border-gold-500 outline-none transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Company Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 focus:border-gold-500 outline-none transition-colors" placeholder="Your Company Ltd" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Service Interested In</label>
                  <select className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 focus:border-gold-500 outline-none transition-colors appearance-none">
                    <option>Advertising</option>
                    <option>Distribution</option>
                    <option>Courier Services</option>
                    <option>Forwarding & Clearing</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-black border border-white/10 focus:border-gold-500 outline-none transition-colors" placeholder="How can we help you grow?"></textarea>
                </div>
                <button type="submit" className="w-full py-4 rounded-xl gold-gradient text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-all">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gold-gradient rounded flex items-center justify-center">
                <Layers className="text-black w-5 h-5" />
              </div>
              <span className="text-lg font-display font-bold tracking-tighter">
                IMPORT TRADER <span className="text-gold-400">MAGAZINE</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 Import Trader Magazine. All rights reserved.
            </p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service'].map((item) => (
                <a key={item} href="#" className="text-sm text-gray-500 hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/27785604781" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
      >
        <MessageCircle className="w-8 h-8 text-white" />
        <span className="absolute right-full mr-4 px-4 py-2 rounded-lg bg-black/80 backdrop-blur-md text-white text-sm font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10">
          Chat with us
        </span>
      </a>
    </div>
  );
}
