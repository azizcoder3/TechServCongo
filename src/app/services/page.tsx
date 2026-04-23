/* eslint-disable */
"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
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

const services = [
  {
    id: "electricite",
    title: "Électricité",
    desc: "Installation haute et basse tension, réseaux industriels et solutions sécurisées.",
    icon: "solar:bolt-linear",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCWr6ewzczJaX5rArMkE0vB1EBhC98aRJaz8gH-Na1_SL1mmzJcAkAuePDHvrYKsg60I8MZofLJbLuNcR3PIlWVA12pEJL_pP5gaHNMaGb05TxDq3tgSZxCQyZPTjTn2Ow2tWCXpSi9MCCQc0kRme_vsduuT7rRXteyG0ERIVh5_w3xbJqMoW6qoivu8cHlM8sydUwlEcNlgmnx2TxMHWRgHXFQedqPq7TZK3rajq-AV0u1k6YBUcnSYL62or1FCvw7coKYh8aIiCN",
    features: ["Postes de transformation", "Câblage structuré"],
    partners: ["SCHNEIDER", "ABB"]
  },
  {
    id: "climatisation",
    title: "Climatisation",
    desc: "Systèmes HVAC complexes pour bureaux et environnements industriels.",
    icon: "solar:snowflake-linear",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRlVCP1QdraIzfZm2aO16P7kmBV4Bw_TDABgJxM-2YU1ddTCJOpmjKPeM0iDaeX6HS9WLKSNScvIdWH2TDGdROYRvNzqZxUCK0nk-xEgMANhrW-9dB1Q0RAhtE7OohrL2mA_14fvDkyOj6n6gaC1lW2gs3Q4_tqU8UBEaAo8JL51piXHT4XAWIQvpsjfE_KuKVpvXYOzJQqQgfsL1-xdAxptMyXkOLMmJwpFp5stRZUP0OoMC-2JIMjP2farF_ElXO4mi6idEpKkIV",
    features: ["Froid industriel", "Ventilation forcée"],
    partners: ["CARRIER", "DAIKIN"]
  },
  {
    id: "genie-civil",
    title: "Génie Civil",
    desc: "Conception de structures métalliques et infrastructures de support.",
    icon: "solar:buildings-linear",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2cI4bc4vuQH9AbhJukD3zqKuL8ojDIVXQ-tcQmWQy2vPjY3XL2Bu52puQpVCQ9M9P9yf_MkNKKpWtQikDT5W7yVUZP3aKVEkny0omdYJnI4JQuBr7vL0pIEgCmbhI6faa3ip4QUv38Hx_ufAdsDi4qhCsRp3YJrx7EBEN1tyCCyC2G5z00JWgyxMLUdzanUjUy_TJK69uyfgwc-PT2Hx955-4TuCxCMomLZcz58JwnbKujuDnmCbZuNt_qWJWrABkDMsgyiNRYYpc",
    features: ["Charpente métallique", "Gros œuvre industriel"],
    certs: ["ISO 9001"]
  },
  {
    id: "informatique",
    title: "Informatique Industrielle",
    desc: "Automatisation, supervision (SCADA) et systèmes de contrôle intelligents.",
    icon: "solar:cpu-linear",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3Nt3Smus6AVKashQIAfvXGa1L82teWy8licdpfkRDgD8FSP9nIBldm9M69T7Kw5e3dGqKTMj75EziPR-yGXj_gYrM9UkglIw5TqUE0MojAnbuFb7yurojxTHvi4Ex8gQYwegFf1zhigkSq0UoyK5Kcsvi2M8DXuWALERPJbIqsKbwQuyNUj-DtHOZ14T8DbvBKNevsVoCv_EFTf3KUF98jPRYZ0P3A3Q2OdPNeiyXfxqnOSlrJZYpZ4mPEcJNJui0Y7NyQK572hcH",
    features: ["Programmation PLC", "Réseaux OT"],
    tech: ["SIEMENS", "CISCO"]
  },
  {
    id: "maintenance",
    title: "Maintenance",
    desc: "Programmes de maintenance préventive et curative pour vos opérations.",
    icon: "solar:settings-minimalistic-linear",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVLJatfyCU73MrMAOtVDPbvSejq74Kw14ygseprtPrQQA-an12CMUze2-hgOHPntguUCdp7xFyKMU8aYf-LbAVCBHGnf24yi99UYmxlk_OTvQtdFzEMsJTI_PsS0lyY79mCV0gevis45eXjKtnCGaUXKRW96cydRnEt4ztUWoSPfQFLXrzWeH6FvUSPvDzKjiUBhMC2s4uWNk6RAlzch64l8a6ukf2UGPpx9qo6bxAY2QQolocgtcs6mrwi28I2jKy5dZlBUJTrYOj",
    features: ["Contrats annuels", "Audit technique"],
    service: ["24/7 SUPPORT"]
  },
  {
    id: "sav",
    title: "SAV",
    desc: "Service après-vente réactif avec pièces d'origine et assistance technique.",
    icon: "solar:headset-linear",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBifuKwQj4f43rni8K25kM1tqTVWC7PWcPVvp4YSyNMX-esBMgOVvrGPWbdY9W30Uk1QdSWpEvyV0yaQGyYDhaG9HD6p7Yq9Noa3CIr3hK-_k_VYuz-ZN4s-gitYe1oM2SMq175cb38yqF_EeSZj9q3HtEjNBwmCXh1SJqc2wKO2CDidOfXn9CFXxt-VRH1lzzHDGqml6OpwkuJDTi6-VbObyMEg2qaiVH4YdmxTjTuRBAkjM6pNqagPgCX8Yx6r4cRDasLflawuLcX",
    features: ["Intervention rapide", "Pièces d'origine"],
    guarantee: ["EXTENDED CARE"]
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-primary py-24 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Ingénierie industrielle" className="w-full h-full object-cover opacity-20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCMGnFB289AmO4qYuyHjhSJhzTD5r-4qhDY9QkTpa2ATTF6jBoZqgfigGbAb5cIkBsdYYJdNCXXohM3k8Xcq9Hny72CCkYuSgo7Sn3o3RRxrHJgRpxI6sy_tiziYXQ32Ub95T4Zb86Ep3DHm3Nl8CS0qUTPcQPRhiskz12zp2P3TbjrqYDVWFCBv8txfuMGYTLtj3vlTOSlmwMvhk6_j1zkZ3zBp6fhadFsHi3rifHLvGmyekVKQ9jNdhLnqNhfmaM6UcE_GI974qH" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 mb-8 font-medium text-sm text-[#a9c9f2]">
            <Link className="hover:text-white transition-colors" href="/">Accueil</Link>
            <span className="text-tech-orange font-bold">›</span>
            <span className="text-white">Services</span>
          </nav>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-h1 text-h1 text-white mb-6"
          >
            Expertise Technique & <br /><span className="text-tech-orange">Excellence Industrielle</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body-lg text-body-lg text-slate-300 max-w-2xl"
          >
            Nous fournissons des solutions d'ingénierie de pointe adaptées aux défis du développement en République Démocratique du Congo.
          </motion.p>
        </div>
      </section>

      {/* Intro Text */}
      <section className="py-16 px-6">
        <div className="max-w-[720px] mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-body-lg text-[18px] text-[#43474e] leading-relaxed"
          >
            Chez TechServ Congo, nous allions savoir-faire technique et connaissance du terrain pour accompagner la croissance industrielle de la Congo-Brazzaville. De la conception à la maintenance, nos services sont conçus pour garantir la fiabilité, la sécurité et la performance de vos infrastructures.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id} 
              id={service.id}
              variants={fadeUp}
              className="bg-white rounded-lg overflow-hidden border border-slate-200 hover:shadow-xl transition-all group"
            >
              <div className="relative aspect-video">
                <img alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={service.img} />
                <div className="absolute inset-0 bg-[#002645]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Icon icon={service.icon} className="text-white text-5xl" />
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-h3 text-h3 text-primary mb-4">{service.title}</h3>
                <p className="text-slate-600 font-body-md mb-6">{service.desc}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f, i) => (
                    <li key={i} className="flex items-center space-x-2 text-sm font-medium">
                      <Icon icon="solar:check-circle-bold" className="text-tech-orange w-5 h-5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mb-8 opacity-60">
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    {service.partners ? "Partenaires :" : service.certs ? "Certifications :" : service.tech ? "Techno :" : service.service ? "Service :" : "Garantie :"}
                  </span>
                  {(service.partners || service.certs || service.tech || service.service || service.guarantee)?.map((item, i) => (
                    <span key={i} className="px-2 py-0.5 bg-slate-100 rounded text-[11px] font-bold text-[#002645]">{item}</span>
                  ))}
                </div>
                <a className="text-tech-orange font-bold flex items-center space-x-2 group/link" href={`/contact?service=${service.id}`}>
                  <span>Demander une étude</span>
                  <Icon icon="solar:arrow-right-linear" className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Stats Banner */}
      <section className="bg-primary py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { val: "6", label: "Expertises" },
              { val: "300+", label: "Projets livrés" },
              { val: "15", label: "Années d'expérience" },
              { val: "24/7", label: "Support Technique" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeUp} className="flex flex-col text-center">
                <span className="font-h1 text-4xl md:text-5xl text-tech-orange font-bold mb-2">{stat.val}</span>
                <span className="text-white/70 font-semibold text-[10px] md:text-[12px] uppercase tracking-widest font-inter">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-h2 text-primary mb-12">Secteurs que nous servons</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { icon: "solar:factory-linear", name: "Industrie" },
              { icon: "solar:gas-station-linear", name: "Pétrole & Gaz" },
              { icon: "solar:buildings-linear", name: "BTP" },
              { icon: "solar:bolt-linear", name: "Énergie" },
              { icon: "solar:hammer-linear", name: "Mines" },
              { icon: "solar:server-linear", name: "Data Centers" }
            ].map((sector, i) => (
              <div key={i} className="flex items-center space-x-3 bg-white px-6 py-4 rounded-xl shadow-sm border border-slate-200 hover:border-tech-orange transition-all cursor-default group">
                <Icon icon={sector.icon} className="text-tech-orange w-6 h-6" />
                <span className="font-bold text-[#002645]">{sector.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 px-6 lg:px-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white p-8 md:p-16 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-8">
            <div className="max-w-2xl">
              <h2 className="font-h2 text-primary mb-4 text-3xl md:text-4xl">Un projet industriel en tête ?</h2>
              <p className="text-body-lg text-slate-600">Nos experts sont prêts à vous accompagner dans l'élaboration de vos projets les plus complexes, de l'étude de faisabilité à la mise en service.</p>
            </div>
            <a href="/contact" className="bg-primary text-white px-10 py-4 rounded-[4px] font-bold text-lg hover:bg-primary/90 active:scale-95 transition-all shadow-md whitespace-nowrap">
              Contactez un expert
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
