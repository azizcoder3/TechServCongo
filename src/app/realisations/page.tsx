/* eslint-disable */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Icon } from "@iconify/react";

const projects = [
  {
    id: 1,
    title: "Sous-station Pointe-Noire",
    sector: "Énergie",
    year: "2023",
    location: "Pointe-Noire",
    duration: "14 semaines",
    desc: "Installation et mise en service d'une nouvelle sous-station pour l'expansion du réseau électrique portuaire.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNng9L507R_JfXAiiSYCOxTgU2BKYLNhLEyP-LWNbQ9H6gBnem5cdWavx9qGqbYdffXZQ3mn2lTUVFsH5LL0jeSBABtQ556NU7t_WYTEjyiuhA8wthjJ7qOyo2K4nYR0_vSpNzijOrFfZTd_TGITONTKcX5GqewWh3B-9zsFYp_VX2T2uRTjThfHIf6_9rNTB3ugrqLURbIpvktjhYQZ0xnTSSENfrRSkfA5yu6KKRqZv2s7WlkzXH_8nab1qboDO6yIKSxTzsMqor",
    tags: ["HTA 220kV", "Schneider"]
  },
  {
    id: 2,
    title: "Optimisation Usine Oyo",
    sector: "Industrie",
    year: "2023",
    location: "Oyo",
    duration: "8 semaines",
    desc: "Maintenance prédictive et automatisation des lignes de production agro-industrielles.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBT5yUvzWCKMvO0ONUlCZ3ZbXdhnfeSjutZIqxUpFsS5qzJOABys2vcVnWT_0yyFwIIXDHFN_t33IrkPNHM1jY0VQNvfc_2PUtrwUvQ4zcdQ4GNRn03nFpcpswTWwnfAeBAhOew2z-Rw324RAvHBRVII2zDiildELReqmnKDZDuk0KwKrV_w1tKsZv1uGxbt35wbiShuYRLRt0pIWQGu98b_tOmiFTbxAfbpguglYEe33BD6s4UDB2zifE4QWnK94-Nfj3RwK_mz9Mq",
    tags: ["Siemens S7", "Automatisme"]
  },
  {
    id: 3,
    title: "Pont de Liaison Djambala",
    sector: "Infrastructures",
    year: "2022",
    location: "Djambala",
    duration: "24 mois",
    desc: "Étude de faisabilité et supervision technique pour la construction du nouveau pont routier.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkLCG577H7Vsq5PxpGFltD8Qh4sbQwXpmvksRBhL6S-P2Iev02GsdAIbESjZLlRRrUthTXjTc4EyVOV27LgDOZNEK-IczQPigWjfcPm-8t0_9vdWiP72i5zTaVrJ4KWwE1Bz7gWCOBfulSVuTbsyI3WUK5RygnilDl2pqRa5br--oNwoBvnqZ5yei3ZGbIwCc-iA4tcr4qdpttHEY1n4Ug9aXpJGMPl80TBKA5seiw9pV33CxdIb2c6nNxns42VUygWM0NJwQ6ivGq",
    tags: ["Génie Civil", "Ouvrage d'Art"]
  },
  {
    id: 4,
    title: "Parc Solaire Rural Dolisie",
    sector: "Énergie",
    year: "2022",
    location: "Dolisie",
    duration: "12 semaines",
    desc: "Installation de 500kW de panneaux photovoltaïques pour l'électrification rurale.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOwvXcdhE3UUjjv2ytylf-rJsAA995qAMcHSmrLyBclq6OOmBB2NDv0LvMN7nSlMKdM0c78T1nYNKdiKexkfgvi2zxy2R4p8ThjIBrr4brVLLqmw_95eKhfjWRI26dq-45VkJIslP5ECay_fN6SGjY6VOkq0hCMlU_-LSZLrHIWH08dAOkdEYqQRvs-0rjwwfIYwmyznkE03A6xesVFbce4JekBNAQEdJq2dKjtfFJIoN2lNR37AA6_WAd-Ic2Dw5sXWrbBi_ararq",
    tags: ["Photovoltaïque", "Off-grid"]
  },
  {
    id: 5,
    title: "Fibre Brazzaville-Pointe-Noire",
    sector: "Telecom",
    year: "2021",
    location: "Congo-Brazzaville",
    duration: "18 mois",
    desc: "Déploiement de l'infrastructure dorsale en fibre optique pour les opérateurs locaux.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUqb_Og1Xqf_9SUP6-QpF-QDUzL9leyNrTb0Pj_whtr2EXOgUItID7MetPcr1iP-ZHHAeR3M3_uXknRrmlWCLVUS6mgVDghSRhF6gJmt56aRJPE16Kv6AoOtf9racdQC2NbIcbmS4esqPrhD-7IZPYkpVDZeAYemYKGAv7ilcP9iJ45EFcntEyT-hfz5YM1LLAGpZiGnioTEVNXhE2VpTerMxa_nNwC3c5a1gY_h7TXJHm4fFIQzgYp8yQ3brcqmJ_zvj0D9jvRN9t",
    tags: ["Fibre Optique", "Infrastructures"]
  },
  {
    id: 6,
    title: "Maintenance Sites Industriels",
    sector: "Mines",
    year: "2021",
    location: "Pointe-Noire",
    duration: "Permanent",
    desc: "Programme de maintenance intensive pour une flotte d'engins de chantier.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCITVZd79QhpoDXuOFkV2JQ_B8h3Tko0oe6mjJKppcUtb2NQMtnURNPs9Mh6R_fvTvnsV2AzQ3kojVCzzc2Z8AVJH_7zEAVJvaWqsDqzORL_a-IE2AqOhWDQvy3mExVR7zTKZiDu-VgbsLS2UuLXFENv6dRDSv1KRqxTprafWDonZffAY27LxFEXD1WEQqToDw3wlhuv8v1zs7Wi1pQH_gdL6SjSQkTFr-G8rz3WV1ParH06o5olTjuGpXyJHuB5ZdM-Tm33bMnMhrp",
    tags: ["Hydraulique", "Industrie"]
  }
];

export default function RealisationsPage() {
  const [activeSector, setActiveSector] = useState("Tous");

  const sectors = ["Tous", "Énergie", "Industrie", "Infrastructures", "Mines", "Telecom"];

  const filteredProjects = activeSector === "Tous" 
    ? projects 
    : projects.filter(p => p.sector === activeSector);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary py-24 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <nav className="flex items-center gap-2 mb-8 font-medium text-sm text-[#a9c9f2]">
            <Link className="hover:text-white transition-colors" href="/">Accueil</Link>
            <span className="text-tech-orange font-bold">›</span>
            <span className="text-white">Réalisations</span>
          </nav>
          <div className="max-w-3xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-label-sm text-tech-orange tracking-widest uppercase mb-4 block"
            >
              NOTRE PORTFOLIO
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-h1 text-white mb-6 text-4xl md:text-5xl lg:text-6xl"
            >
              Nos Réalisations en Congo-Brazzaville
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-body-lg text-slate-300 text-lg md:text-xl"
            >
              Découvrez comment TechServ Congo transforme les infrastructures régionales grâce à une expertise technique de précision et une excellence opérationnelle durable.
            </motion.p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-tech-orange/10 skew-x-12 translate-x-1/2"></div>
      </section>

      {/* Stats Banner */}
      <section className="bg-[#f0eded] border-t-4 border-tech-orange py-10 relative z-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: "18+", label: "Projets réalisés" },
              { val: "5", label: "Provinces couvertes" },
              { val: "6", label: "Secteurs d'activité" },
              { val: "2015", label: "Année de création" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold text-primary">{stat.val}</div>
                <div className="text-sm text-slate-500 font-medium uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mt-12 mb-32 relative z-30">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-slate-100"
        >
          <div className="md:w-1/2 aspect-video md:aspect-auto">
            <img className="w-full h-full object-cover" src={projects[0].img} alt={projects[0].title} />
          </div>
          <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
            <div className="flex justify-between items-center mb-4">
              <span className="bg-tech-orange text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Projet Phare</span>
              <span className="text-slate-400 font-bold">{projects[0].year}</span>
            </div>
            <h2 className="font-h2 text-primary mb-4 text-3xl">{projects[0].title}</h2>
            <p className="text-slate-600 mb-6 text-lg leading-relaxed">{projects[0].desc}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-sm text-primary font-medium flex items-center gap-2">
                <Icon icon="solar:map-point-linear" className="text-tech-orange" /> {projects[0].location}
              </span>
              <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-sm text-primary font-medium flex items-center gap-2">
                <Icon icon="solar:clock-circle-linear" className="text-tech-orange" /> {projects[0].duration}
              </span>
              <span className="bg-slate-50 px-3 py-1.5 rounded-lg text-sm text-primary font-medium flex items-center gap-2">
                <Icon icon="solar:bolt-linear" className="text-tech-orange" /> {projects[0].tags[0]}
              </span>
            </div>
            <button className="bg-primary text-white px-8 py-4 rounded-[4px] font-bold w-fit hover:bg-[#003a6b] transition-all flex items-center gap-2 active:scale-95 shadow-lg shadow-primary/20">
              Voir l'étude de cas <Icon icon="solar:alt-arrow-right-linear" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Project Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-24">
        <div className="flex justify-between items-center mb-12">
            <h2 className="font-h2 text-primary text-3xl">Nos Réalisations Récentes</h2>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {sectors.map((s) => (
                    <button 
                        key={s}
                        onClick={() => setActiveSector(s)}
                        className={`px-6 py-2 rounded-full font-semibold transition-all whitespace-nowrap ${
                            activeSector === s ? "bg-primary text-white shadow-lg" : "border border-slate-200 text-slate-600 hover:border-primary"
                        }`}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
        <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((p, i) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={p.id}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={p.img} alt={p.title} />
                  <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur shadow-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase">{p.sector}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-slate-400 font-bold text-xs">{p.year}</span>
                  </div>
                  <h3 className="font-h3 text-primary mb-2 text-xl group-hover:text-tech-orange transition-colors leading-tight">{p.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-medium mb-4">
                    <span className="flex items-center gap-1"><Icon icon="solar:map-point-linear" /> {p.location}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Icon icon="solar:clock-circle-linear" /> {p.duration}</span>
                  </div>
                  <p className="text-slate-600 text-sm line-clamp-2 mb-6">{p.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tags.map((tag, j) => (
                      <span key={j} className="bg-slate-50 px-2 py-1 rounded text-[10px] font-bold text-primary border border-slate-100">{tag}</span>
                    ))}
                  </div>
                  <a className="inline-flex items-center text-tech-orange font-bold hover:gap-3 transition-all duration-300" href="#">
                      Détails du projet <Icon icon="solar:alt-arrow-right-linear" className="ml-2" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="bg-slate-50 py-24 px-6">
        <div className="max-w-7xl mx-auto">
            <h2 className="font-h2 text-primary text-center mb-16 text-3xl md:text-4xl">Ce que disent nos partenaires</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { text: "Une expertise technique remarquable. L'équipe a su gérer les contraintes locales avec brio pour la sous-station de Pointe-Noire.", author: "Jean-Pierre Kabila", role: "Directeur Technique, SNE" },
                    { text: "Professionnalisme et respect des délais. L'automatisation de notre usine à Oyo a considérablement augmenté notre productivité.", author: "Amara Diallo", role: "Chef d'Exploitation, Bralima" },
                    { text: "Leur programme de maintenance préventive sur nos sites industriels nous a permis d'éviter des arrêts de production coûteux.", author: "Marc Tshilombo", role: "Manager Opérationnel, Socar Congo" }
                ].map((t, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -5 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative"
                    >
                        <Icon icon="solar:quotation-mark-bold" className="text-tech-orange/20 text-5xl absolute top-4 right-6" />
                        <p className="text-slate-600 italic mb-8 relative z-10 leading-relaxed">"{t.text}"</p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                                {t.author.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                                <div className="font-bold text-primary">{t.author}</div>
                                <div className="text-xs text-slate-400 font-medium">{t.role}</div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="bg-primary rounded-3xl p-8 lg:p-16 flex flex-col md:flex-row items-center justify-between gap-8 text-white relative overflow-hidden shadow-2xl">
          <div className="md:w-2/3 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Vous avez un projet similaire ?</h2>
            <p className="text-slate-300 text-lg">Confiez vos défis d'ingénierie à nos experts pour des solutions sur-mesure, durables et performantes partout en Congo-Brazzaville.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto relative z-10">
            <a href="/contact" className="bg-tech-orange text-white px-10 py-4 rounded-[4px] font-bold hover:scale-105 transition-all text-center shadow-lg shadow-tech-orange/20">Demander un devis</a>
            <a href="/services" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-4 rounded-[4px] font-bold hover:bg-white/20 transition-all text-center">Nos services</a>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        </div>
      </section>
    </div>
  );
}
