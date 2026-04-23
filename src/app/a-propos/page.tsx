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
      staggerChildren: 0.15
    }
  }
};

const stats = [
  { label: "Année de fondation", value: "2015" },
  { label: "Années d'expérience", value: "10+" },
  { label: "Projets réalisés", value: "18+" },
  { label: "Techniciens certifiés", value: "50+" },
  { label: "Provinces couvertes", value: "5" }
];

const team = [
  { 
    name: "Jean-Paul Kabila", 
    role: "Directeur Général", 
    specialty: "Energy / HTA", 
    exp: "20 ans d'expérience", 
    desc: "Plus de 20 ans d'expérience dans les infrastructures énergétiques.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBs6WdKJHFBfBFZm27OtXkMrHo0xdLPJnmg4X_KxsB9lokSgkzU9LcRiFUnxG8wZGJmsTtEhywi-EVyGUbi_ocO1ftANnZFHmJ5IO3E8YKalHeptZWaIzhjcLrYtkpTQFb7LSvLxd2X1a3Rmzh3gFU8fwlsPcolt4iUeOjjQ3_DyRnvjVsgMnt0MpmOr4w84JoLNogFM_qC8VyEN7uswpCKaQKKi73yS_AVpySLsrI4hkbCvDkZMzrRHPY2t9GRoRBKNPBgGN8GAlHK" 
  },
  { 
    name: "Sarah Mutombo", 
    role: "Chef des Opérations", 
    specialty: "Project Mgmt", 
    exp: "12 ans d'expérience", 
    desc: "Experte en logistique industrielle et gestion de projets complexes.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlZ7C2_fTwyutY9th2i0OciFB8n3UM9qgaTrJWYgRFuToRclc_tMJe0RG1ZYtmOfOROqqlbxCKiNDeegpz6vSyJmQEMeTK7ztGjaXY5_cQfCn-Db5Yghe1hcyVy7AyNbxKEUGvKibrFRbH56rxGEiwXXfGkntk7W1jHonXflSu2p7lAmIGASaOaN5VZ_YwEiDH_YD6ss9tzVurnPrrKytE0uYgj5j69oNuSMyBWHRT3Jz_6_U3PS6V_svfCOeG2enHqTu31Ii8NZow" 
  },
  { 
    name: "Marc Luvambo", 
    role: "Directeur Technique", 
    specialty: "Mechanical", 
    exp: "15 ans d'expérience", 
    desc: "Spécialiste en génie mécanique et maintenance préventive.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoft9Wq_jf52giIbOAHSMAB3DmfJfYgJsFbPkn8v_1CBcnteUNZ3TD2h4PM3sey1uUUrR6Ob7F3a1YUGP4iZqJ_pTCRcasUl6h94_OsfjKeoZNtYY6a3j1wF8chh2j9vcCDkaptBu397rjadJjwcO11Ku_5GMNBN6hDX_Pk1aBQWPsQIbMBDjH9q_QRNTKc3cRc2x2T8DEwu29_pw1Atnw8XVvaNN3gxlwaWOEUBNHAukkYramRrde7lRCk_S5VeR6ztPo3mQuRcnJ" 
  },
  { 
    name: "Elena Tshisekedi", 
    role: "Responsable QHSE", 
    specialty: "QHSE", 
    exp: "10 ans d'expérience", 
    desc: "Garanti du respect des normes internationales de sécurité.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoQEAQTzV_ymEFc6BLB87UwZVauCIqkL0TeNrlmtBW6k0OdosMv9rve_4A56p4pcHlneLSjUqS8_ynIvJxISYRi6XHl8sNngHPGYuFupNXdHjfkhHQHIY25Vkk0g5KbrB4T5ZI_B5qW7uazq1NNwtFI1JhFihIYIseGQdurECIErAMKKW6DULuHWobf50BPhHLXE2cuXWSDS4f8Xn7Q1m1yA4d63aTZrkvovsjB_rrQjwLedAW7JjhNCOCink5lDSE_vXxVoaiFDCq" 
  }
];

const timeline = [
  { 
    year: "2015", 
    title: "Fondation", 
    tag: "JOUR 1",
    desc: "Fondation de TechServ Congo à Brazzaville avec une vision d'industrialisation locale. Nos premiers pas ont été marqués par un engagement total envers la qualité et la formation.",
    icon: "solar:buildings-2-linear"
  },
  { 
    year: "2018", 
    title: "Expansion", 
    tag: "+50 PROJETS LIVRÉS",
    desc: "Expansion majeure dans le secteur minier du Katanga. Nous sommes devenus un partenaire stratégique pour les opérations industrielles à haute exigence technique.",
    icon: "solar:settings-minimalistic-linear"
  },
  { 
    year: "2021", 
    title: "Hub de Talents", 
    tag: "CENTRE DE FORMATION",
    desc: "Lancement de notre centre de formation technique interne. Ce centre garantit le transfert de compétences et la montée en puissance d'une nouvelle génération d'ingénieurs congolais.",
    icon: "solar:diploma-linear"
  },
  { 
    year: "2024", 
    title: "Leader Énergie", 
    tag: "TRANSITION DURABLE",
    desc: "Transition vers les énergies renouvelables et solutions hybrides. TechServ s'impose comme le leader régional pour une maintenance industrielle décarbonée et durable.",
    icon: "solar:leaf-linear"
  }
];

const whyUs = [
  { title: "Expertise certifiée ISO", desc: "Des processus rigoureux conformes aux standards internationaux pour chaque projet.", icon: "solar:verified-check-bold" },
  { title: "Réactivité 24h/7j", desc: "Une astreinte permanente pour garantir la continuité de vos opérations critiques.", icon: "solar:clock-circle-linear" },
  { title: "Techniciens spécialisés", desc: "Une équipe formée aux dernières technologies par nos partenaires internationaux.", icon: "solar:tuning-linear" },
  { title: "Ancrage local fort", desc: "Une connaissance parfaite du terrain et des enjeux logistiques de la Congo-Brazzaville.", icon: "solar:map-point-linear" },
  { title: "Pièces d'origine garanties", desc: "Directement sourcées auprès des constructeurs pour une fiabilité maximale.", icon: "solar:box-linear" },
  { title: "Reporting transparent", desc: "Un suivi détaillé et digitalisé de chaque intervention en temps réel.", icon: "solar:chart-linear" }
];

export default function AboutPage() {
  return (
    <div className="pt-20 bg-surface">
      {/* Hero Section (KEEPING) */}
      <section className="relative h-[614px] flex items-center overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover opacity-40" 
            alt="Modern industrial infrastructure in Congo" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN_kWRS38WKq5lQt-yWOYDPtja634e7E3cGpMywUckVWrdrWYTY2rV7L7jWNxd6rIYfKvqLy4mnewLbZ5QBcb9V4JE9BaGY_vzumMCaYbwTVpSMF1vI5MpRihoChZH11T3tX53JTV9ZJ-nlcpSC8cz79VmPAFCABw6MurnCkFE-MLhlnAxmk9AXiNoAE2pTv8YvB7LBqJZzm3F8bv_3SZqFJ9VsUtR886fNu9uVQN6vASsXoaYxj2jlanEsA0xMCYrr0THar9h-fmV"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="mb-12">
            <nav className="flex items-center gap-2 mb-8 font-medium text-sm text-[#a9c9f2]">
              <Link className="hover:text-white transition-colors" href="/">Accueil</Link>
              <span className="text-tech-orange font-bold">›</span>
              <span className="text-white font-medium">À Propos</span>
            </nav>
          </div>
          <div className="max-w-2xl">
            <motion.h1 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }}
              className="font-h1 text-white mb-6 text-5xl md:text-6xl font-bold leading-tight"
            >
              L'Excellence de l'Ingénierie pour l'Afrique
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="font-body-lg text-body-lg text-white/90"
            >
              Bâtir un avenir durable en République Démocratique du Congo grâce à l'innovation technique et un savoir-faire industriel de classe mondiale.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Section Plus de 15 ans d'engagement (KEEPING + Adding Stats) */}
      <section className="bg-surface pt-20">
        <div className="max-w-[720px] mx-auto px-6 text-center mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-body-lg text-[#43474e] leading-[1.6]"
          >
            Fondée en 2015 à Brazzaville, TechServ Congo est aujourd'hui l'un des acteurs de référence en ingénierie industrielle en République Démocratique du Congo. Nous accompagnons la croissance du pays à travers des solutions techniques innovantes et une expertise métier reconnue par les plus grands groupes internationaux.
          </motion.p>
        </div>

        {/* Stats Banner */}
        <div className="bg-[#002645] py-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-5 gap-8 text-center items-center">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col gap-1 border-r border-[#1a3c5e] last:border-0 last:md:border-0 md:border-r">
                <span className="font-h2 text-[44px] text-white font-bold leading-none">{stat.value}</span>
                <span className="font-body-md text-[11px] text-[#a9c9f2] uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ce qui nous anime */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-[#E87722] font-bold text-[12px] uppercase tracking-[0.1em]">QUI NOUS SOMMES</span>
            <h2 className="font-h2 text-[36px] text-[#002645] mt-2 font-bold">Ce qui nous anime</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {/* Mission */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <Icon icon="solar:target-linear" className="text-4xl text-[#002645]" />
              </div>
              <h3 className="font-h3 text-primary mb-4 text-2xl font-bold">Notre Mission</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Délivrer des solutions d'ingénierie fiables et durables pour soutenir l'industrialisation de la Congo-Brazzaville et l'efficacité opérationnelle de nos clients.
              </p>
            </motion.div>

            {/* Vision Highlighted */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-[#002645] p-10 rounded-xl shadow-2xl flex flex-col items-center text-center text-white transform md:scale-105 z-10"
            >
              <div className="w-16 h-16 bg-[#E87722] rounded-full flex items-center justify-center mb-6 shadow-lg shadow-tech-orange/20">
                <Icon icon="solar:eye-linear" className="text-4xl text-white" />
              </div>
              <h3 className="font-h3 text-white mb-4 text-2xl font-bold">Notre Vision</h3>
              <p className="text-[#a9c9f2] leading-relaxed text-sm">
                Devenir le leader panafricain de référence en maintenance industrielle et solutions énergétiques, reconnu pour son excellence technique et son impact local.
              </p>
            </motion.div>

            {/* Valeurs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <Icon icon="solar:shield-user-linear" className="text-4xl text-[#002645]" />
              </div>
              <h3 className="font-h3 text-primary mb-4 text-2xl font-bold">Nos Valeurs</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {["Intégrité", "Excellence", "Innovation", "Proximité"].map((val, idx) => (
                  <span key={idx} className="bg-slate-50 px-4 py-1.5 rounded-full text-primary font-semibold text-xs border border-slate-200">
                    {val}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Jalons de Notre Histoire */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-[#E87722] font-semibold tracking-widest uppercase text-xs">Notre Parcours</span>
            <h2 className="font-h2 text-4xl text-primary mt-2 font-bold font-h2">Jalons de Notre Histoire</h2>
          </div>
          
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-slate-200 hidden md:block" />
            
            <div className="space-y-20">
              {timeline.map((item, i) => (
                <div key={i} className={`relative flex flex-col md:flex-row items-center md:justify-between ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                  {/* Content for Desktop (Alternate sides) */}
                  <div className={`md:w-5/12 hidden md:block ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                    <span className="text-3xl font-bold text-primary">{item.year}</span>
                    <div className="mt-1 inline-block bg-orange-100 text-[#E87722] px-3 py-0.5 rounded-full text-[10px] font-bold">{item.tag}</div>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">{item.desc}</p>
                  </div>

                  {/* Dot icon */}
                  <div className="z-10 bg-[#002645] w-12 h-12 rounded-full flex items-center justify-center text-white ring-8 ring-white shadow-md">
                    <Icon icon={item.icon} className="text-xl" />
                  </div>

                  {/* Content for Mobile */}
                  <div className="md:w-5/12 bg-white p-6 rounded-xl border border-slate-200 shadow-sm md:hidden mt-4 text-center w-full">
                    <span className="text-2xl font-bold text-primary">{item.year}</span>
                    <div className="mt-1 inline-block bg-orange-100 text-[#E87722] px-3 py-0.5 rounded-full text-[10px] font-bold mb-3">{item.tag}</div>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>

                  {/* Empty side spacer for desktop */}
                  <div className="md:w-5/12 hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi choisir TechServ Congo? */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-[#E87722] font-bold text-[12px] uppercase tracking-[0.1em]">NOS ATOUTS</span>
            <h2 className="font-h2 text-[36px] text-[#002645] mt-2 font-bold">Pourquoi choisir TechServ Congo?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyUs.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform"
              >
                <Icon icon={v.icon} className="text-[#E87722] text-3xl mb-4" />
                <h4 className="font-h3 text-primary text-lg font-bold mb-3">{v.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Rencontrez Nos Experts */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#E87722] font-semibold tracking-widest uppercase text-xs">Notre Expertise</span>
              <h2 className="font-h2 text-4xl text-primary mt-2 font-bold font-h2">Rencontrez Nos Experts</h2>
            </div>
            <a href="/contact" className="border-2 border-primary text-primary px-8 py-3 rounded-lg font-bold hover:bg-primary hover:text-white transition-all text-sm">
              Rejoindre l'Équipe
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center group relative overflow-hidden"
              >
                <div className="mb-6 relative inline-block">
                  <div className="absolute inset-0 bg-tech-orange/10 rounded-full scale-110 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img className="w-40 h-40 rounded-full object-cover border-4 border-white shadow-lg mx-auto relative z-10" alt={member.name} src={member.img} />
                </div>
                <h4 className="text-xl font-bold text-primary mb-1">{member.name}</h4>
                <p className="text-tech-orange font-bold text-[10px] uppercase tracking-wider mb-2">{member.role}</p>
                <div className="text-[10px] text-primary bg-primary/5 px-3 py-1 rounded-full inline-block font-bold mb-4 uppercase tracking-tighter">
                  {member.specialty}
                </div>
                <p className="text-xs text-slate-500 mb-4 h-12 line-clamp-3">{member.desc}</p>
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-[#E87722] font-bold text-[10px] uppercase">{member.exp}</span>
                  <div className="flex gap-2">
                    <Icon icon="mdi:linkedin" className="text-slate-300 hover:text-[#0077B5] text-xl cursor-pointer transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Marques Partenaires */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="font-h2 text-3xl text-primary mb-2 font-bold">Nos Marques Partenaires</h2>
          <p className="text-slate-500 mb-12 max-w-2xl mx-auto text-sm">Nous installons et maintenons les équipements des leaders mondiaux de l'industrie.</p>
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <span className="text-2xl font-bold tracking-tighter text-primary">Schneider <span className="text-green-600">Electric</span></span>
            <span className="text-2xl font-black italic tracking-tight text-primary">SIEMENS</span>
            <span className="text-3xl font-bold text-primary">ABB</span>
            <span className="text-2xl font-bold tracking-tight text-blue-600">DAIKIN</span>
            <span className="text-xl font-bold text-primary">Rockwell Automation</span>
            <span className="text-2xl font-black tracking-widest text-primary">SKF</span>
          </div>
        </div>
      </section>

      {/* Nos Certifications & Standards */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-h2 text-3xl text-primary font-bold">Nos Certifications & Standards</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
              Nous adhérons aux normes les plus strictes pour garantir la qualité et la sécurité de chaque intervention.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "ISO 9001:2015", desc: "Management de la qualité et satisfaction client rigoureuse.", icon: "solar:verified-check-bold" },
              { name: "ISO 45001", desc: "Santé et sécurité au travail : notre priorité absolue.", icon: "solar:shield-check-linear" },
              { name: "ISO 14001", desc: "Management environnemental pour un avenir durable.", icon: "solar:leaf-linear" },
              { name: "ASME Certified", desc: "Conformité aux standards de génie mécanique américains.", icon: "solar:tuning-linear" }
            ].map((cert, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-xl border border-slate-200 text-center shadow-sm group"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/5 transition-colors">
                  <Icon icon={cert.icon} className="text-3xl text-primary" />
                </div>
                <h4 className="font-bold text-primary text-base mb-2">{cert.name}</h4>
                <p className="text-[11px] text-slate-500 mb-6 leading-relaxed">{cert.desc}</p>
                <a className="text-[#E87722] text-[10px] font-bold hover:underline tracking-widest uppercase" href="#">Voir le certificat →</a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#002645] to-[#1a3c5e] py-24 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-[#E87722] font-bold text-[12px] uppercase tracking-[0.2em]">PASSONS À L'ACTION</span>
          <h2 className="font-h1 text-white mt-4 mb-6 text-4xl md:text-5xl font-bold leading-tight">Travaillons ensemble sur votre prochain défi industriel</h2>
          <p className="text-[#a9c9f2] text-lg mb-10 max-w-2xl mx-auto opacity-80">Nos experts sont prêts à auditer vos installations et à vous proposer les meilleures solutions d'optimisation.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button className="bg-[#E87722] text-white px-10 py-4 rounded-lg font-bold hover:brightness-110 transition-all shadow-xl shadow-tech-orange/20">
              Demander un devis
            </button>
            <button className="border-2 border-white/20 text-white px-10 py-4 rounded-lg font-bold hover:bg-white/10 transition-all">
              Voir nos projets →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
