/* eslint-disable */
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary py-24 text-white overflow-hidden relative px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-2 mb-8 font-medium text-sm text-[#a9c9f2]">
            <Link className="hover:text-white transition-colors" href="/">Accueil</Link>
            <span className="text-tech-orange font-bold">›</span>
            <span className="text-white">Contact</span>
          </div>
          <div className="max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-h1 text-4xl md:text-5xl lg:text-6xl font-bold mb-8"
            >
              Parlons de votre projet d'ingénierie
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-[#a9c9f2] max-w-2xl leading-relaxed mb-12"
            >
              Expertise technique et solutions industrielles sur mesure pour le développement de la République du Congo.
            </motion.p>
            <div className="flex flex-wrap gap-8 text-sm text-[#a9c9f2]">
              <div className="flex items-center gap-3">
                <Icon icon="solar:bolt-bold" className="text-tech-orange text-xl" />
                <span>Réponse sous 24h</span>
              </div>
              <div className="flex items-center gap-3">
                <Icon icon="solar:phone-calling-bold" className="text-tech-orange text-xl" />
                <span>Rappel sous 2h</span>
              </div>
              <div className="flex items-center gap-3">
                <Icon icon="solar:check-circle-bold" className="text-tech-orange text-xl" />
                <span>Devis gratuit</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-tech-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </section>

      <main className="max-w-7xl mx-auto px-6 lg:px-12 -mt-12 relative z-20 pb-24">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col h-full">
            <div className="bg-slate-50 p-4 rounded-2xl w-fit mb-6 text-primary">
              <Icon icon="solar:phone-bold" className="text-2xl" />
            </div>
            <h3 className="font-h3 text-xl mb-3 text-primary">Appelez-nous</h3>
            <p className="text-primary font-bold text-lg mb-1">+242 81 000 0000</p>
            <p className="text-slate-500 text-sm mb-8">Lun – Ven : 08:00 – 17:30</p>
            <a href="tel:+242810000000" className="mt-auto border-2 border-primary text-primary font-bold py-3 px-6 rounded-xl hover:bg-primary hover:text-white transition-all text-sm text-center">
              Appeler maintenant
            </a>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-primary p-8 rounded-2xl shadow-xl text-white flex flex-col h-full relative overflow-hidden group">
            <div className="bg-white/10 p-4 rounded-2xl w-fit mb-6">
              <Icon icon="solar:letter-bold" className="text-2xl text-tech-orange" />
            </div>
            <h3 className="font-h3 text-xl mb-3">Écrivez-nous</h3>
            <p className="text-[#a9c9f2] font-medium text-lg mb-1 break-all">contact@techservcongo.cd</p>
            <p className="text-white/60 text-sm mb-8">Réponse garantie sous 24h</p>
            <a href="mailto:contact@techservcongo.cd" className="mt-auto bg-tech-orange text-white font-bold py-3 px-6 rounded-xl hover:brightness-110 transition-all text-sm text-center flex items-center justify-center gap-2">
              Envoyer un email <Icon icon="solar:alt-arrow-right-linear" />
            </a>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="bg-[#25D366]/10 p-4 rounded-2xl w-fit text-[#25D366]">
                <Icon icon="logos:whatsapp-icon" className="text-2xl" />
              </div>
              <span className="bg-[#25D366]/10 text-[#25D366] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Live</span>
            </div>
            <h3 className="font-h3 text-xl mb-3 text-primary">WhatsApp Direct</h3>
            <p className="text-primary font-bold text-lg mb-1">+242 81 000 0000</p>
            <p className="text-slate-500 text-sm mb-8">Support technique instantané</p>
            <a href="https://wa.me/243810000000" target="_blank" className="mt-auto border-2 border-[#25D366] text-[#25D366] font-bold py-3 px-6 rounded-xl hover:bg-[#25D366] hover:text-white transition-all text-sm text-center flex items-center justify-center gap-2">
              Ouvrir WhatsApp <Icon icon="solar:chat-round-dots-linear" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-24">
          {/* Form */}
          <section className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-8"
                >
                  <h2 className="font-h3 text-2xl text-primary mb-2">Demande de Devis Détaillée</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-primary uppercase">Nom Complet</label>
                      <input className="w-full bg-slate-50 border-transparent rounded-xl focus:ring-2 focus:ring-tech-orange px-4 py-4 outline-none transition-all" placeholder="Jean Mukendi" required type="text" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-primary uppercase">Téléphone</label>
                      <input className="w-full bg-slate-50 border-transparent rounded-xl focus:ring-2 focus:ring-tech-orange px-4 py-4 outline-none transition-all" placeholder="+242 ..." required type="tel" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-primary uppercase">Email Professionnel</label>
                    <input className="w-full bg-slate-50 border-transparent rounded-xl focus:ring-2 focus:ring-tech-orange px-4 py-4 outline-none transition-all" placeholder="contact@entreprise.cd" required type="email" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-primary uppercase">Type de Service</label>
                      <select className="w-full bg-slate-50 border-transparent rounded-xl focus:ring-2 focus:ring-tech-orange px-4 py-4 outline-none cursor-pointer">
                        <option>Maintenance Industrielle</option>
                        <option>Construction Civile</option>
                        <option>Énergie & Électricité</option>
                        <option>Audit Technique</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-primary uppercase">Urgence</label>
                      <select className="w-full bg-slate-50 border-transparent rounded-xl focus:ring-2 focus:ring-tech-orange px-4 py-4 outline-none cursor-pointer">
                        <option>Normal</option>
                        <option>Urgent</option>
                        <option>Très urgent</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-primary uppercase">Description du Projet</label>
                    <textarea className="w-full bg-slate-50 border-transparent rounded-xl focus:ring-2 focus:ring-tech-orange px-4 py-4 outline-none resize-none transition-all" placeholder="Décrivez vos besoins..." required rows={4}></textarea>
                  </div>
                  <button className="w-full bg-tech-orange text-white font-bold py-5 rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-tech-orange/20 flex items-center justify-center gap-3 text-lg">
                    Envoyer ma demande <Icon icon="solar:plain-2-bold" />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
                    <Icon icon="solar:check-circle-bold" className="text-6xl" />
                  </div>
                  <h2 className="text-3xl font-bold text-primary mb-4">Message envoyé !</h2>
                  <p className="text-slate-500 mb-10 max-w-sm mx-auto">Votre demande a été transmise. Un expert TechServ reviendra vers vous sous 24h.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-tech-orange font-bold flex items-center justify-center gap-2 mx-auto hover:underline"
                  >
                    <Icon icon="solar:restart-bold" /> Envoyer une autre demande
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* Info Side */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-primary p-8 rounded-3xl text-white">
                <Icon icon="solar:map-point-bold" className="text-3xl text-tech-orange mb-4" />
                <h3 className="font-bold text-xl mb-2">Bureaux</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">124 Avenue de l'Équateur, Centre-Ville, Brazzaville, Congo-Brazzaville</p>
                <div className="space-y-3 text-xs">
                  <a href="tel:+242810000000" className="flex items-center gap-3 hover:text-tech-orange transition-colors">
                    <Icon icon="solar:phone-bold" /> +242 81 000 0000
                  </a>
                  <a href="mailto:contact@techservcongo.cd" className="flex items-center gap-3 hover:text-tech-orange transition-colors">
                    <Icon icon="solar:letter-bold" /> contact@techservcongo.cd
                  </a>
                </div>
              </div>
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <Icon icon="solar:clock-circle-bold" className="text-3xl text-primary mb-4" />
                <h3 className="font-bold text-xl text-primary mb-2">Horaires</h3>
                <div className="space-y-3 text-sm text-slate-600">
                  <p><span className="font-bold text-primary">Lun - Ven:</span> 08:00 - 17:30</p>
                  <p><span className="font-bold text-primary">Samedi:</span> 09:00 – 13:00</p>
                  <p className="text-tech-orange font-bold pt-2 flex items-center gap-2">
                    <Icon icon="solar:danger-bold" /> Urgences : 24h/7j
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border-l-4 border-tech-orange p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-start justify-between mb-4">
                    <h4 className="font-bold text-primary text-lg">Support Technique Premium</h4>
                    <span className="bg-green-500 text-white text-[10px] px-2 py-0.5 rounded font-bold">ACTIF</span>
                </div>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                    Pour les urgences critiques sur site, nos équipes d'intervention sont disponibles sans interruption pour nos partenaires.
                </p>
                <div className="flex flex-wrap gap-3">
                    <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-[10px] font-bold text-primary border border-slate-100">🚨 INTERVENTION &lt; 4H</span>
                    <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-[10px] font-bold text-primary border border-slate-100">📞 HOTLINE DÉDIÉE</span>
                </div>
            </div>

            {/* Regional Offices */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="font-bold text-primary mb-6 flex items-center gap-2 uppercase text-xs tracking-widest">
                    <Icon icon="solar:buildings-bold" /> Nos Bureaux Régionaux
                </h4>
                <div className="space-y-6">
                    {[
                        { code: "BZV", city: "Brazzaville", addr: "124 Ave de l'Équateur, Centre-Ville" },
                        { code: "PNR", city: "Pointe-Noire", addr: "Avenue de l'Indépendance, Kouilou" },
                        { code: "DLS", city: "Dolisie", addr: "Quartier Mvouti, Niari" }
                    ].map((office, i) => (
                        <div key={i} className="flex gap-4 group">
                            <div className={`font-bold text-xs pt-1 ${i === 0 ? 'text-tech-orange' : 'text-primary'}`}>{office.code}</div>
                            <div>
                                <p className="font-bold text-primary text-sm group-hover:text-tech-orange transition-colors">{office.city}</p>
                                <p className="text-slate-400 text-xs mt-0.5">{office.addr}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>

        {/* Google Maps Section */}
        <section className="mb-24">
          <h2 className="font-h2 text-3xl text-primary mb-12 text-center">Nous trouver</h2>
          <div className="flex flex-col lg:flex-row gap-8 items-stretch">
            {/* Info Panel (30%) */}
            <div className="w-full lg:w-[30%] bg-primary p-10 rounded-2xl shadow-xl flex flex-col justify-center text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-tech-orange/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <span className="text-tech-orange font-black uppercase tracking-[0.2em] text-[10px] mb-4 block">SIÈGE SOCIAL</span>
                <h3 className="font-h3 text-2xl mb-4 font-bold tracking-tight">TechServ Congo - HQ</h3>
                <p className="text-slate-300 text-body-md leading-relaxed mb-8">
                  124 Avenue de l'Équateur, <br />
                  Centre-Ville, Brazzaville <br />
                  République du Congo
                </p>
                
                <div className="space-y-4 mb-10">
                  <div className="flex items-center gap-4 text-sm">
                    <Icon icon="solar:phone-bold" className="text-tech-orange text-xl" />
                    <span>+242 81 000 0000</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <Icon icon="solar:letter-bold" className="text-tech-orange text-xl" />
                    <span>contact@techservcongo.cg</span>
                  </div>
                </div>

                <a 
                  href="https://www.google.com/maps/search/?api=1&query=124+Avenue+de+l'Équateur,+Brazzaville,+République+du+Congo" 
                  target="_blank"
                  className="bg-tech-orange text-white px-8 py-4 rounded-[4px] font-bold text-sm flex items-center justify-center gap-3 hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-tech-orange/20 w-full"
                >
                  Ouvrir dans Google Maps 
                  <Icon icon="solar:export-linear" className="text-lg" />
                </a>
              </div>
            </div>

            {/* Google Map (70%) */}
            <div className="w-full lg:w-[70%] h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-slate-100 relative group">
              <iframe 
                src="https://maps.google.com/maps?q=124%20Avenue%20de%20l'Équateur,%20Brazzaville,%20Congo&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 grayscale-[0.2] contrast-[1.1] brightness-[0.95]"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-2xl"></div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="max-w-4xl mx-auto">
            <h2 className="font-h2 text-3xl text-primary mb-12 text-center">Questions fréquentes</h2>
            <div className="space-y-4">
                {[
                    { q: "Quel est le délai habituel pour recevoir un devis ?", a: "Pour les demandes standards, nous fournissons un devis initial sous 24h ouvrées. Les projets complexes nécessitant un audit technique sur site peuvent prendre de 3 à 5 jours." },
                    { q: "Intervenez-vous en dehors de Brazzaville et Pointe-Noire ?", a: "Absolument. TechServ Congo possède la logistique nécessaire pour intervenir sur tout le territoire de la Congo-Brazzaville, y compris dans les zones minières reculées." },
                    { q: "Accompagnez-vous les entreprises pour les appels d'offres ?", a: "Oui, notre département d'ingénierie conseil assiste nos partenaires dans la réponse technique, garantissant la conformité ISO." },
                    { q: "Proposez-vous des contrats de maintenance annuelle ?", a: "C'est l'un de nos services phares. Nos contrats incluent des visites programmées, une hotline 24/7 et des délais d'intervention garantis." }
                ].map((faq, i) => (
                    <details key={i} className="group bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all">
                        <summary className="flex justify-between items-center p-6 cursor-pointer list-none font-bold text-primary">
                            <span>{faq.q}</span>
                            <Icon icon="solar:alt-arrow-down-linear" className="text-tech-orange group-open:rotate-180 transition-transform" />
                        </summary>
                        <div className="p-6 pt-0 text-slate-500 text-sm leading-relaxed border-t border-slate-50">
                            {faq.a}
                        </div>
                    </details>
                ))}
            </div>
        </section>
      </main>
    </div>
  );
}
