/* eslint-disable */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { Icon } from "@iconify/react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const TestimonialSlider = () => {
  const [index, setIndex] = useState(0);
  const testimonials = [
    { text: "\"L'expertise de TechServ sur nos systèmes HVAC a été déterminante pour le confort de nos passagers.\"", name: "Jean-Baptiste M.", role: "Resp. Infra, AERCO", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
    { text: "\"Un travail soigné, conforme aux standards IEC les plus stricts. Une référence en Congo-Brazzaville.\"", name: "Marie-Claire O.", role: "Dir. Tech, GECAMINES", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
    { text: "\"Leurs solutions d'automatisation SCADA ont révolutionné notre gestion de site. Réactivité exemplaire.\"", name: "Didier K.", role: "Chef de Projet, SNEL", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuABv-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
    { text: "\"TechServ est notre partenaire privilégié pour la maintenance électrique de nos usines.\"", name: "Alain B.", role: "Responsable Usine, BRACICO", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
    { text: "\"Une équipe professionnelle et rigoureuse. Les délais sont toujours respectés.\"", name: "Sarah L.", role: "Gestionnaire, Port de Pointe-Noire", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
    { text: "\"Le service après-vente est exceptionnel. On sent l'engagement envers le client.\"", name: "Michel T.", role: "Directeur, SIBE Congo", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" }
  ];

  const next = () => setIndex((i) => (i + 1) % (testimonials.length - 2));
  const prev = () => setIndex((i) => (i - 1 + (testimonials.length - 2)) % (testimonials.length - 2));

  return (
    <div className="relative overflow-hidden">
      <motion.div 
        className="flex gap-8 transition-all duration-500 ease-out"
        animate={{ x: `calc(-${index * (100 / 3)}% - ${index * 21.3}px)` }}
        style={{ width: "100%" }}
      >
        {testimonials.map((test, i) => (
          <div key={i} className="min-w-[100%] md:min-w-[calc(33.333%-22px)] bg-slate-50 p-8 rounded-xl border border-slate-100 shadow-sm flex flex-col h-full">
            <Icon icon="solar:quote-right-linear" className="text-tech-orange w-8 h-8 mb-6" />
            <p className="text-body-md italic text-slate-600 mb-6 flex-grow">{test.text}</p>
            <div className="flex gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((_, starIdx) => (
                <Icon key={starIdx} icon="solar:star-bold" className="w-4 h-4 text-yellow-400" />
              ))}
            </div>
            <div className="flex items-center gap-4 pt-6 border-t border-slate-200 mt-auto">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm bg-slate-200 flex-shrink-0">
                <img className="w-full h-full object-cover" alt={test.name} src={test.img} />
              </div>
              <div>
                <div className="font-bold text-primary text-sm">{test.name}</div>
                <div className="text-[11px] text-slate-500 font-semibold uppercase">{test.role}</div>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
      
      <div className="flex justify-center gap-4 mt-12">
        <button 
          onClick={prev}
          className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all group"
        >
          <Icon icon="solar:alt-arrow-left-linear" className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
        </button>
        <div className="flex items-center gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-300 ${index === i ? "w-8 bg-tech-orange" : "w-2 bg-slate-200"}`}
            />
          ))}
        </div>
        <button 
          onClick={next}
          className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all group"
        >
          <Icon icon="solar:alt-arrow-right-linear" className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default function Home() {
  const [activeSection, setActiveSection] = useState("accueil");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["accueil", "services", "apropos", "projets", "contact"];
      let current = "accueil";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: Math.max(0, el.offsetTop - 80), behavior: "smooth" });
    }
  };

  return (
    <div className="pt-20">
      <section id="accueil" className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover" alt="Modern high-tech industrial complex" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYCerbTjdCjTL6zQbIzgTpxq1hjGBy4vrd88gyzqKzXfwJsVkAqrdATEDTDM-5PkoiT1i3Xc69AN_Akr7AsFs2Qc7u9wtgUub9DuNCzgsYW4V6cHpVCLF1j0S5KAHT8zIDdcTRgJSu3asgg5v8DLze5W-3RGjsgWq5RNaMzmlpHi3gu8zAbSUsgBFPfb21IbU7_eFmWMvdN8tTfkiv3Q4H-2GTKrpsG98MYxk5GRU0AvMc8m0zDMhdQi4W-yn3VW-jZHTxg6hY5Wih" />
          <div className="absolute inset-0 bg-primary/70 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/50 to-transparent"></div>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full"
        >
          <div className="max-w-3xl">
            <motion.span variants={fadeUp} className="inline-block px-4 py-1 rounded-full bg-tech-orange/20 text-white font-inter text-[12px] font-semibold uppercase tracking-widest mb-6">Ingénierie d'Excellence pour l'Afrique</motion.span>
            <motion.h1 variants={fadeUp} className="font-h1 text-white mb-6">L'expertise technique au service de votre développement</motion.h1>
            <motion.p variants={fadeUp} className="text-body-lg text-slate-200 mb-8 max-w-[36rem]">Solutions industrielles intégrées pour les secteurs de l'énergie, du bâtiment et des infrastructures en République Démocratique du Congo.</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <button className="bg-tech-orange hover:bg-[#D1661D] text-white px-8 py-4 rounded-lg font-semibold transition-all flex items-center gap-2">
                Découvrir nos services
                <Icon icon="solar:arrow-right-linear" className="w-5 h-5" />
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg font-semibold transition-all">
                Demander un devis
              </button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 items-center justify-center"
          >
            {[
              { icon: "solar:history-linear", num: "15+", text: "Années d'expérience" },
              { icon: "solar:sledgehammer-linear", num: "300+", text: "Projets livrés" },
              { icon: "solar:hand-shake-linear", num: "150+", text: "Clients actifs" },
              { icon: "solar:settings-linear", num: "6", text: "Expertises" },
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center p-4">
                <Icon icon={stat.icon} className="text-tech-orange w-8 h-8 mb-4" />
                <div className="font-h2 text-3xl md:text-5xl text-white font-bold leading-tight mb-2">{stat.num}</div>
                <div className="text-slate-400 font-semibold text-[10px] md:text-[12px] uppercase tracking-wider font-inter">{stat.text}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="services" className="py-20 max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
          <h2 className="font-h2 text-primary mb-4">Nos Domaines d'Expertise</h2>
          <div className="w-20 h-1 bg-tech-orange mx-auto"></div>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
        >
          {[
            { icon: "solar:bolt-linear", title: "Électricité", desc: "Installations industrielles haute tension, maintenance réseau et solutions énergétiques durables." },
            { icon: "solar:snowflake-linear", title: "Climatisation", desc: "Systèmes de climatisation centralisés, HVAC pour complexes industriels et commerciaux." },
            { icon: "solar:buildings-linear", title: "Génie Civil", desc: "Conception et réalisation d'infrastructures robustes adaptées au climat équatorial." },
            { icon: "solar:cpu-linear", title: "Informatique Industrielle", desc: "Automatisation des processus, systèmes SCADA et intégration technologique avancée." },
            { icon: "solar:settings-minimalistic-linear", title: "Maintenance", desc: "Maintenance préventive et curative pour assurer la continuité de vos opérations." },
            { icon: "solar:headphones-round-sound-linear", title: "SAV", desc: "Assistance technique réactive et pièces de rechange d'origine certifiée." }
          ].map((service, i) => (
            <motion.div key={i} variants={fadeUp} className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition-all group hover:-translate-y-1">
              <div className="w-14 h-14 bg-slate-50 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <Icon icon={service.icon} className="w-8 h-8" />
              </div>
              <h3 className="font-h3 text-primary mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.desc}</p>
              <Link className="text-tech-orange font-semibold flex items-center gap-1 hover:gap-2 transition-all" href="/services">
                Voir plus <Icon icon="solar:arrow-right-linear" className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="bg-primary-container text-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-4 gap-12"
          >
            {[
              { icon: "solar:shield-check-linear", title: "Certifications", desc: "Normes ISO et standards internationaux de sécurité industrielle." },
              { icon: "solar:spedometer-max-linear", title: "Réactivité 24h", desc: "Une équipe d'intervention d'urgence disponible à tout moment." },
              { icon: "solar:users-group-rounded-linear", title: "Équipe qualifiée", desc: "Ingénieurs et techniciens formés aux dernières technologies." },
              { icon: "solar:box-linear", title: "Stock permanent", desc: "Accès immédiat aux composants critiques et pièces détachées." }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col items-center text-center">
                <Icon icon={feature.icon} className="w-12 h-12 text-tech-orange mb-4" />
                <h4 className="font-h3 text-xl mb-2">{feature.title}</h4>
                <p className="text-slate-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="apropos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="aspect-[4/3] rounded-lg border-2 border-primary overflow-hidden shadow-2xl">
                <img className="w-full h-full object-cover" alt="Team of African engineers" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBHVY2e0M-XedMHdPrWA73Bh-EryswI0nCV-Ayo2AqD9HD9F6Xy20Lts5MxJFoi63dkufrqcnLAfmP93T8C3U2tasIdZvvOKBwFWgZX52wAFCTCvuOe7g-6JA_8CiNtmdTcL7LkWmxf_9W_XQeAe46JnuDWX9lj4CnFJEulb0cnlwYlpfL7HVBOxXaqpDwzKNrFxCmC2boA3D_AHP5B21lyErkShU0jrsBlgKKkNGW6NZQTsNIGTYcWFoWMbz1hOuwvv5jBGKkWFJm" />
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="flex flex-col">
              <motion.span variants={fadeUp} className="text-tech-orange font-semibold text-[12px] uppercase tracking-widest mb-4">QUI SOMMES-NOUS</motion.span>
              <motion.h2 variants={fadeUp} className="font-h2 text-primary mb-8">15 ans d'excellence technique au cœur de l'Afrique centrale</motion.h2>
              <motion.div variants={fadeUp} className="space-y-6 text-slate-600 mb-10">
                <p className="text-body-lg">Fondée avec la vision de transformer le paysage industriel de la Congo-Brazzaville, TechServ Congo s'est imposée comme le partenaire privilégié des plus grandes entreprises du pays. Notre approche combine rigueur technique internationale et expertise du terrain local.</p>
                <p className="text-body-lg">Nous ne nous contentons pas de fournir des services ; nous bâtissons des infrastructures durables qui soutiennent la croissance économique et sociale de la nation pour les générations à venir.</p>
              </motion.div>
              <motion.div variants={fadeUp}>
                <Link className="text-tech-orange font-bold text-lg flex items-center gap-2 hover:translate-x-2 transition-transform" href="/a-propos">
                  Découvrir notre histoire <Icon icon="solar:arrow-right-linear" className="w-6 h-6" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="projets" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-h2 text-primary mb-2">Projets Phares</h2>
              <p className="text-slate-600">Découvrez nos réalisations majeures à travers le Congo.</p>
            </div>
            <Link href="/realisations" className="text-primary font-bold border-b-2 border-tech-orange pb-1 hover:text-tech-orange transition-colors">Tous les projets</Link>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { tag: "Énergie", title: "Centrale Hydroélectrique de Inga", desc: "Réhabilitation des tableaux de commande basse tension.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA64RZYRBCrdIMgSxR4g3ZN_oQVGEmxsNrT3WFETyPZxS2DSVbTZPTh6vg7sfzsOo9RQVm7B0VKP78VgDEW9xTkw_xn-5ZS1QE2eoJW-F42jSlwDi7nGqbMx-HrYlYT_dn3AH06t35YxwwKyvnMgdRGRnkJ0zLR-F1iFMt8LgbsoSiCdcD9D8Dm6Yz008B-CpDGqCgwuCYxJ-FtZJrjBsZDmVTrrW8R5CNLmSmOPx_WIeurcLoW2FBbulIZgO6jNj4YSBkqpA747CK2" },
              { tag: "Infrastructures", title: "Aéroport de N'Djili", desc: "Installation du système centralisé de climatisation (HVAC).", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCDEsFwD0diauHLdBz0UV2D70bZKL2XDBONRyz0riJpyNuL_drDDGSAe6Yck8hSsCJGxjMpod8aSnVn6KmUuAXH1J-56PlXaRkTCd-P2_OXX-uAkSO19wnKhV7ZbiQwZMoljwqSz96--wTfEpQySn1EZXxBGxct6NA0Y9c2LbI8QBADVCSc8ahSzy1Un9rEaUeCwE6nD5Wd6Qwp6CyQw0_2EVmjIic4xvso56S4zCv6RiPgdkAP80svC7j-dzrePhTFX3xjKrlCj9w" },
              { tag: "Mines", title: "Site Minier de Kolwezi", desc: "Déploiement d'une solution d'automatisation SCADA.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQ3szY7NfOySHFc2RIW7yXWEnXSX3dfdfhNxKceWubqpHpsXtPisuxiMO_YHFxXL_GMLvXkqrzV3q1mrGGPMOrvu0S-oVoL_RBr4CKTKfgcUk_tpxQTjViRR_SoJoWNUL-1PhpiemTYTHQx7Y_-hyLEV32uHVAoq3HnXwmHZ8rF1jxyBl744dcgH2yg9ZDRPa2bxr1mjalzLCoNwlOWcyL7dGe6bdb4tbNHAcs1qUc4DEBflaLslR0ysW_luLmo7jAcZCdGU7QzRJz" }
            ].map((proj, i) => (
              <motion.div key={i} variants={fadeUp} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="h-64 overflow-hidden relative">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={proj.title} src={proj.img} />
                  <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">{proj.tag}</span>
                </div>
                <div className="p-6">
                  <h4 className="font-h3 text-lg mb-2">{proj.title}</h4>
                  <p className="text-slate-500 text-sm">{proj.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-[#F0EDED]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:w-1/3">
              <h2 className="font-h2 text-primary mb-4">Obtenez un devis en 24h</h2>
              <p className="text-body-lg text-slate-600">Décrivez votre besoin, notre équipe vous répond rapidement avec une proposition adaptée à vos enjeux techniques.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="lg:w-2/3">
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-8 rounded-xl shadow-sm border border-slate-100">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nom complet</label>
                  <input className="w-full px-4 py-3 rounded border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="Votre nom" type="text" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Téléphone</label>
                  <input className="w-full px-4 py-3 rounded border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all" placeholder="+242 06 XXX XXXX" type="tel" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Service souhaité</label>
                  <select className="w-full px-4 py-3 rounded border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all appearance-none bg-white">
                    <option>Électricité Industrielle</option>
                    <option>Climatisation &amp; HVAC</option>
                    <option>Génie Civil</option>
                    <option>Maintenance &amp; SAV</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Votre message</label>
                  <textarea className="w-full px-4 py-3 rounded border border-slate-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all h-32" placeholder="Détaillez votre projet..."></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="button" className="w-full md:w-auto bg-tech-orange hover:bg-[#D1661D] text-white px-10 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
                    Envoyer ma demande <Icon icon="solar:arrow-right-linear" className="w-5 h-5" />
                  </button>
                </div>
              </form>
              <div className="flex flex-wrap gap-8 mt-8">
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Icon icon="solar:shield-check-linear" className="w-5 h-5 text-green-600" /> Réponse sous 24h
                </div>
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Icon icon="solar:shield-check-linear" className="w-5 h-5 text-green-600" /> Devis gratuit
                </div>
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Icon icon="solar:shield-check-linear" className="w-5 h-5 text-green-600" /> Sans engagement
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-tech-orange font-semibold text-[12px] uppercase tracking-widest mb-4 inline-block">TÉMOIGNAGES</span>
            <h2 className="font-h2 text-primary">Confiance & Excellence</h2>
          </div>
          
          <TestimonialSlider />
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <h2 className="font-h2 text-primary mb-12 text-center">Actualités &amp; Insights</h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { date: "12 OCT 2023", title: "La transition énergétique en Congo-Brazzaville : Nos nouvelles solutions solaires", desc: "TechServ lance une gamme complète de solutions photovoltaïques pour le secteur minier...", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBc0N-o81RUhhXZ0hM84rYQp1awwl-ioc-iBWrtP5teTQNXXmbXQUTOe5YPGtMwHFdmHWyT2tqYf6_OgBjTUvN5fUiq69YsMgtYL88LiJrVW1SmXrh2hS1yRbmvDE9Yn2cFkhl_R8jrYMSB8__T-RGio2v8gFK5WZ4v2-2581-S2z27xZWtFlOg8pv0LWHLtVWf6PrIqEMge0RLVVb0I4s_Hm1QwJ1cfMYREeaNO8ltzXPzNwvmbBAfdvuaQn02yuRjkGUBuxF_Zl5-" },
              { date: "05 SEP 2023", title: "Formation continue : 20 techniciens certifiés aux normes IEC", desc: "Nous investissons dans l'expertise locale pour garantir un service de classe mondiale...", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4JAdZpAavkm95r5F6lqtnQKE-qzwx8sx7TNZRhYlbc1OFeJ9zondGvPmgdA27jloCxwJYbz1yYpndvt00SNsIddyzY5s9q58uEYgHHgFSGaGhjcY9RH_VY5cXkiBdk1nXk_ANvM-UtbSdUyxCH9KowtiqfhobrVXtYVL6MMb2oYJiG_9YEwKT-ZoxZdfzwv5FLgAf7Rj9R_kdrbqwbyUtbQyfGaG7_LGx9lpJNE-iSo7QAsQ1X8aGIFk-G6pnAj0cpAyh6KVGopIW" },
              { date: "20 AOÛ 2023", title: "Nouveau partenariat stratégique avec Siemens", desc: "TechServ devient distributeur agréé des composants d'automatisation Siemens en Congo-Brazzaville...", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlWgozHB8lCk8olTeDNqELTokU8Ng_XeeFtwijvX0ADoMvIZ1J3cS1NQ5lIn4BmfGrXoNJufodvzuznKWnJYYbpIFiohZpO5mTsG_kDQsioFc9Y3cYcD7c7o5arnQtSqdfVJJLuzHZecYvpy6zqZ8Ua9iB2msUcb01unC_pJBAX-g0hfGzodYf34CYzucP0fT0tgE3wbM33PuPBlK4Pi0-ZdCzEUMVHKsnQNDBBIHLoZUk1xWQIoQfOj4K0vjBfhnRNPMEg6JjJUPR" }
            ].map((news, i) => (
              <motion.article key={i} variants={fadeUp} className="flex flex-col group cursor-pointer">
                <div className="h-48 rounded-lg overflow-hidden mb-6">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={news.title} src={news.img} />
                </div>
                <time className="text-label-sm text-tech-orange uppercase mb-2">{news.date}</time>
                <h4 className="font-h3 text-xl mb-3 group-hover:text-tech-orange transition-colors">{news.title}</h4>
                <p className="text-slate-600 text-sm mb-4">{news.desc}</p>
                <Link className="mt-auto text-primary font-bold text-sm inline-flex items-center gap-1 group-hover:text-tech-orange transition-colors" href="/actualites">
                  Lire l'article <Icon icon="solar:arrow-right-up-linear" className="w-4 h-4" />
                </Link>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-[#F6F3F2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <span className="text-tech-orange font-semibold text-[12px] uppercase tracking-widest mb-4 inline-block">QUALITÉ &amp; CONFORMITÉ</span>
          <h3 className="font-h2 text-3xl text-primary mb-12">Certifications &amp; Accréditations</h3>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "ISO 9001:2015", desc: "Management de la qualité certifié pour l'ingénierie.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAu5al16229FaWi3JKvNnlOtvTVEWdNFBUUiCLf253Ql-uxuyt22eK4UMmZr5tJNRAaRD6q4QVubuBXH0pn-KNPVUJe34J8kb2mjbBytX3W00ZApsJVRrZpBzZ-9Qeu_bnrPGZo8Jui98cv-jHIbI_EF_F_DXGm4Ddfr36-gI7kvgqZa0yv8dmkjgVEWNf4pcBBuoa-pfDrNsizwMI0szsXvVBXt6rDpdWjl7smTekH8XasONZ5iHhuKHNdKOIglw5XBkstjXKmTLlj" },
              { title: "ISO 45001", desc: "Santé et sécurité au travail pour nos interventions.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0cA4o5Kz3ydlx48QfcxiU_4h2J0S6gBAqbHD7NFbUe3cGnCha8W-oC21JdanZmCa99hJw2nT69NW3AMkeCwYb_C59xp-SZlwCB0Yx0DdG6mlvvqa2XXxrQiDeLxj8QWjg2xTR8_1v9-yBVHu4siV-GeSHcFeBNcDzr3FVeuv-Xawhgu1XSTwnjbJdfs1GG0F1K4Qt7Eaaq7o3-mx6JBdwkQVTLmKgYnv3ynysAlM-q3jhVVivNy3Suo2Y5-BwqlKcQfJ6Pw2N71h3" },
              { title: "Certification IEC", desc: "Conformité aux standards électrotechniques internationaux.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-av9cNVSS3mGm3wh737S355v1TXrcHl42UKUzIE0NiHP4aVoqwG9Uzs336fvIBYplmqN2qlYtBAROruOdQMGSy-B33JFij9h2TDuiofrWyWcXhDqgGXjWRibqlV06rLf1SY-6xdT_4R76w_-PjX2n8yIba7I-iBhN7UlXuRa25GBXXK8PfdEt1uNpRMqg3rP84taeApi6PHtCTkMUDsQ1po18uO7URNkaFoOEdfpNH_s0VBayQV94UWHJkOZzAHU5TBAylp0pRqeB" },
              { title: "Accréditation Étatique", desc: "Agréé par les autorités techniques de la Congo-Brazzaville.", icon: "solar:medal-ribbons-star-linear" }
            ].map((cert, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 mb-4 flex items-center justify-center">
                  {cert.img ? <img className="max-h-full" src={cert.img} alt={cert.title} /> : <Icon icon={cert.icon!} className="w-10 h-10 text-slate-400" />}
                </div>
                <div className="font-bold text-primary mb-2">{cert.title}</div>
                <div className="text-xs text-slate-500">{cert.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-8">
            <span className="text-slate-400 font-bold text-xs uppercase tracking-widest">NOS MARQUES PARTENAIRES</span>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-12 grayscale opacity-60">
            {["SIEMENS", "SCHNEIDER", "ABB", "CATERPILLAR", "LEGRAND"].map((partner) => (
              <div key={partner} className="text-2xl font-black text-slate-400 hover:grayscale-0 hover:text-slate-700 transition-all cursor-pointer">{partner}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
