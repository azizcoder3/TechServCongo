/* eslint-disable */
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Icon } from "@iconify/react";

export default function AproposClient() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary py-24 text-white overflow-hidden relative px-6">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-2 mb-8 font-medium text-sm text-[#a9c9f2]">
            <Link className="hover:text-white transition-colors" href="/">Accueil</Link>
            <span className="text-tech-orange">›</span>
            <span>À Propos</span>
          </div>
          <div className="max-w-4xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-h1 text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
            >
              Plus de 15 ans au service de l'excellence industrielle
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-[#a9c9f2] max-w-2xl leading-relaxed"
            >
              De nos modestes débuts à notre position de leader actuel, découvrez le parcours d'une entreprise passionnée par le développement de la République Démocratique du Congo.
            </motion.p>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-tech-orange/5 -skew-x-12 translate-x-1/4"></div>
      </section>

      {/* Story & History - Bento Grid Style */}
      <section className="py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Mission */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-8 bg-white p-10 rounded-3xl shadow-xl border border-slate-100 flex flex-col justify-between group overflow-hidden relative"
          >
            <div className="relative z-10">
                <Icon icon="solar:target-bold" className="text-5xl text-tech-orange mb-8" />
                <h3 className="font-h3 text-3xl text-primary mb-6">Notre Mission</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-2xl">
                    Fournir des solutions techniques d'ingénierie de pointe qui garantissent la performance, la sécurité et la durabilité des infrastructures industrielles et civiles en Congo-Brazzaville.
                </p>
            </div>
            <img 
              className="rounded-2xl h-64 w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBHVY2e0M-XedMHdPrWA73Bh-EryswI0nCV-Ayo2AqD9HD9F6Xy20Lts5MxJFoi63dkufrqcnLAfmP93T8C3U2tasIdZvvOKBwFWgZX52wAFCTCvuOe7g-6JA_8CiNtmdTcL7LkWmxf_9W_XQeAe46JnuDWX9lj4CnFJEulb0cnlwYlpfL7HVBOxXaqpDwzKNrFxCmC2boA3D_AHP5B21lyErkShU0jrsBlgKKkNGW6NZQTsNIGTYcWFoWMbz1hOuwvv5jBGKkWFJm" 
              alt="Mission" 
            />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-tech-orange/5 rounded-full"></div>
          </motion.div>

          {/* Core Values Quick Card */}
          <div className="md:col-span-4 bg-primary p-10 rounded-3xl shadow-xl text-white flex flex-col justify-center">
            <h3 className="font-h3 text-2xl mb-8">Nos Valeurs</h3>
            <ul className="space-y-6">
                {[
                    { icon: "solar:medal-ribbon-bold", label: "Intégrité" },
                    { icon: "solar:bolt-bold", label: "Réactivité" },
                    { icon: "solar:settings-bold", label: "Précision" },
                    { icon: "solar:users-group-rounded-bold", label: "Esprit d'équipe" }
                ].map((v, i) => (
                    <li key={i} className="flex items-center gap-4 group cursor-default">
                        <div className="p-2 bg-white/10 rounded-lg group-hover:bg-tech-orange transition-colors">
                            <Icon icon={v.icon} className="text-xl" />
                        </div>
                        <span className="font-bold tracking-wide">{v.label}</span>
                    </li>
                ))}
            </ul>
          </div>

          {/* History Timeline */}
          <div className="md:col-span-12 mt-12 bg-slate-50 p-10 rounded-3xl border border-slate-100">
            <h3 className="font-h3 text-2xl text-primary mb-12 text-center uppercase tracking-widest">Dates Clés</h3>
            <div className="relative">
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-200 -translate-x-1/2 hidden md:block"></div>
                <div className="space-y-12 relative z-10">
                    {[
                        { year: "2009", title: "Fondation", desc: "Création de TechServ Congo à Brazzaville avec 3 experts passionnés." },
                        { year: "2014", title: "Expansion Katanga", desc: "Ouverture de notre antenne à Pointe-Noire pour servir le secteur minier." },
                        { year: "2018", title: "Certification ISO", desc: "Obtention de nos premières accréditations internationales de qualité." },
                        { year: "2024", title: "Leader National", desc: "Plus de 150 clients actifs et une présence sur tout le territoire." }
                    ].map((step, i) => (
                        <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                            <div className="md:w-1/2 flex flex-col items-center md:items-end text-center md:text-right px-8">
                                <div className="text-tech-orange font-black text-3xl mb-2">{step.year}</div>
                                <h4 className="font-bold text-primary text-xl mb-2">{step.title}</h4>
                                <p className="text-slate-500 text-sm max-w-sm">{step.desc}</p>
                            </div>
                            <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-white relative z-20"></div>
                            <div className="md:w-1/2"></div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership / Team */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <span className="text-tech-orange font-bold uppercase tracking-[0.2em] text-xs">NOTRE ÉQUIPE</span>
                <h2 className="font-h2 text-4xl text-primary mt-4">Les Experts Derrière Votre Succès</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                {[
                    { name: "Marc Luvambo", role: "Directeur Général", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHZz-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
                    { name: "Sophie Cibamba", role: "Directrice Commerciale", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
                    { name: "Jean-Paul Mukendi", role: "Chef de Projets Sénior", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuABv-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" },
                    { name: "Arlette Kalala", role: "Resp. Maintenance & SAV", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAn-T7mG7i8v6_1q9Z5h1uE7-Kx9Wv7z_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_Y_LzY3mB8Q7_" }
                ].map((member, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -10 }}
                        className="group text-center"
                    >
                        <div className="relative mb-6 inline-block">
                            <div className="w-48 h-48 rounded-3xl overflow-hidden bg-slate-100 ring-4 ring-slate-50 shadow-xl mx-auto">
                                <img className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src={member.img} alt={member.name} />
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-tech-orange text-white p-3 rounded-2xl shadow-lg transform rotate-6 group-hover:rotate-0 transition-transform">
                                <Icon icon="solar:link-bold" />
                            </div>
                        </div>
                        <h4 className="font-bold text-xl text-primary">{member.name}</h4>
                        <p className="text-slate-400 font-medium text-sm mt-1">{member.role}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Certifications Row */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <h3 className="text-center text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-12">Nos Certifications & Partenariats</h3>
            <div className="flex flex-wrap justify-center items-center gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                <div className="text-3xl font-black">ISO 9001</div>
                <div className="text-3xl font-black">SCHNEIDER</div>
                <div className="text-3xl font-black">SIEMENS</div>
                <div className="text-3xl font-black">ABB</div>
                <div className="text-3xl font-black">LEGRAND</div>
            </div>
        </div>
      </section>
    </div>
  );
}
