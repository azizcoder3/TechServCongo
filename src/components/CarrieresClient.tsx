/* eslint-disable */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Icon } from "@iconify/react";

const positions = [
  { id: 1, title: "Ingénieur Civil Senior", dept: "Infrastructures", loc: "Brazzaville", type: "CDI", color: "bg-secondary-container text-on-secondary-container" },
  { id: 2, title: "Technicien en Électromécanique", dept: "Maintenance Industrielle", loc: "Pointe-Noire", type: "CDI", color: "bg-secondary-container text-on-secondary-container" },
  { id: 3, title: "Chef de Projet Construction", dept: "Grands Projets", loc: "Brazzaville", type: "Projet", color: "bg-tertiary-fixed text-on-tertiary-fixed-variant" },
  { id: 4, title: "Responsable HSE", dept: "Sécurité & Environnement", loc: "Brazzaville", type: "CDI", color: "bg-secondary-container text-on-secondary-container" }
];

const testimonials = [
  {
    name: "Didier Mukendi",
    role: "Ingénieur Structure",
    years: "5 ANS",
    text: "TechServ m'a permis de travailler sur les plus grands projets du pays. L'autonomie et la confiance accordée sont uniques.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmnlxq7oy-IebHLsLOLm38BkwSsAv5FJdd9R_RI5jrmLI7tKDCzIBuGeaBEq2x52Pl_IIFr4LwCxOgQW4pNUbIDu5U70fb2h_Hd5cKiHtZ1fHlbbkI2nCOdaTXtkVC2Fax6Q3nyJBr5JZPIjb1v_BcYMoRhFcCQeu9_7XGZO8WZhiAPb5_PcEBfsHRRCP5D33OSB7lishW2WEw5sU412uuGKTdwknSTOVY5rVpHnxaPJs_8zai8LO-MxDSldaZRKf7Ourl9XJ3L5rZ"
  },
  {
    name: "Fatoumata Londa",
    role: "Chef de Projet HSE",
    years: "3 ANS",
    text: "Ici, la sécurité n'est pas une option, c'est notre culture. J'ai pu certifier nos sites aux normes les plus strictes.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmnlxq7oy-IebHLsLOLm38BkwSsAv5FJdd9R_RI5jrmLI7tKDCzIBuGeaBEq2x52Pl_IIFr4LwCxOgQW4pNUbIDu5U70fb2h_Hd5cKiHtZ1fHlbbkI2nCOdaTXtkVC2Fax6Q3nyJBr5JZPIjb1v_BcYMoRhFcCQeu9_7XGZO8WZhiAPb5_PcEBfsHRRCP5D33OSB7lishW2WEw5sU412uuGKTdwknSTOVY5rVpHnxaPJs_8zai8LO-MxDSldaZRKf7Ourl9XJ3L5rZ"
  },
  {
    name: "Thierry Banza",
    role: "Expert Électromécano",
    years: "8 ANS",
    text: "L'innovation est constante. On utilise des outils de diagnostic qu'on ne trouve nulle part ailleurs au Congo.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtFid5XtSjuVGKuTx8iR0Ym7Z8vdB8-aqWe7V0LzapvJ5-i-RNhbra_NW0TdGgH0aUJDk-8-RGF-O3ifggx6lv0mgsPYZyRYiMcMrhV9hNOFl9ujDw1F6WkrfjbjZQPFwNsVDFRwCmtl2qvsdTkHObgHZy0OpIBhva_fcm3jHOVavvFF8qKAvklFJSQO2z1dxmeD8623a5O2qxaqsVyZ_7WXmgSD1ce-B_blYZ6wuVQcy20JoCImNQjeTda5aN43W8NOMqsPWsZ0Pi"
  }
];

const faqs = [
  { q: "Quel est le délai moyen de réponse ?", a: "Nous nous engageons à répondre à toutes les candidatures dans un délai de 7 à 14 jours ouvrables après réception de votre dossier complet." },
  { q: "Recrutez-vous hors de Brazzaville ?", a: "Absolument. Nos projets couvrent l'ensemble du territoire national, notamment Pointe-Noire et les zones industrielles." },
  { q: "Quelles sont les opportunités de formation ?", a: "Chaque collaborateur bénéficie d'un plan de formation personnalisé incluant des certifications internationales." },
  { q: "Comment se déroule le test technique ?", a: "C'est une évaluation pratique en situation réelle pour tester vos réflexes d'ingénieur et votre logique de résolution de problèmes." }
];

export default function CarrieresClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-20 bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-24 overflow-hidden bg-primary px-6">
        <div className="absolute inset-0 opacity-20">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8_dhMWEhcmpWf-slCT2Ti2KggyEhfcKV-xyqKaP-FvcAcFA4NFittr09fJwh9I3hlpF7q2yZbt95QT6N3iUOTE-wR8AViEoTJq-t0shvFaG55WuF_YC4W17ChU1fa2o_AneI2xNFOhyEuOcPl-SUXo-Eocaw_gWK-RvV1jTtlRGQ1xomVx-y-uifAnKPAER-pvmEx_rZALG52I4w-AW_VDgmlPQdLayQeTMPy5g9pidMIHjkt8MCi85nClPe5PhwhrfEHQ0QPHPcj"
            alt="Industrial Engineering"
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-white">
          <div className="mb-8 flex items-center gap-2 font-medium text-sm text-[#a9c9f2]">
            <Link className="hover:text-white transition-colors" href="/">Accueil</Link>
            <span className="text-tech-orange font-bold">›</span>
            <span className="text-white">Carrières</span>
          </div>
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-h1 text-5xl md:text-6xl font-bold mb-10 leading-tight tracking-tight w-full"
            >
              Construisez l'avenir industriel <br /> <span className="text-tech-orange">du Congo</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-body-lg text-white/80 mb-14 leading-relaxed w-full max-w-3xl"
            >
              Rejoignez une équipe d'ingénieurs passionnés et d'experts techniques dédiés à l'excellence industrielle en République du Congo.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <a href="#positions" className="inline-flex items-center gap-4 bg-tech-orange text-white px-10 py-5 rounded-[4px] font-bold hover:shadow-2xl hover:shadow-tech-orange/30 transition-all active:scale-95 group/btn text-lg">
                Voir les postes ouverts
                <Icon icon="solar:alt-arrow-down-linear" className="text-2xl group-hover/btn:translate-y-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-primary py-16 border-y border-white/10 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {[
            { val: "50+", label: "Collaborateurs" },
            { val: "3", label: "Villes d'implantation" },
            { val: "6", label: "Domaines d'expertise" },
            { val: "80%", label: "Promotion interne" }
          ].map((s, i) => (
            <div key={i} className="text-center md:border-r border-white/10 last:border-0">
              <div className="font-space text-5xl font-bold text-white mb-2 leading-none">{s.val}</div>
              <div className="text-[11px] text-[#a9c9f2] uppercase tracking-[0.2em] font-bold">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Values Bento Grid */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 bg-white p-12 rounded-2xl border border-slate-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.08)] flex flex-col justify-between group overflow-hidden">
            <div>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="bg-slate-50 text-primary text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-slate-100">Équipements certifiés</span>
                <span className="bg-slate-50 text-primary text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-slate-100">Normes ISO</span>
              </div>
              <Icon icon="solar:settings-bold-duotone" className="text-6xl text-tech-orange mb-8" />
              <h3 className="font-h3 text-3xl text-primary mb-6 font-bold tracking-tight">Excellence Technique</h3>
              <p className="text-slate-500 text-body-lg leading-relaxed mb-10 w-full max-w-2xl">Nous ne faisons aucun compromis sur la qualité. Chaque projet est une opportunité de démontrer notre précision mathématique et notre rigueur ingénieriale.</p>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-xl mt-auto">
              <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmnlxq7oy-IebHLsLOLm38BkwSsAv5FJdd9R_RI5jrmLI7tKDCzIBuGeaBEq2x52Pl_IIFr4LwCxOgQW4pNUbIDu5U70fb2h_Hd5cKiHtZ1fHlbbkI2nCOdaTXtkVC2Fax6Q3nyJBr5JZPIjb1v_BcYMoRhFcCQeu9_7XGZO8WZhiAPb5_PcEBfsHRRCP5D33OSB7lishW2WEw5sU412uuGKTdwknSTOVY5rVpHnxaPJs_8zai8LO-MxDSldaZRKf7Ourl9XJ3L5rZ" alt="Values" />
            </div>
          </div>

          <div className="bg-primary p-12 rounded-2xl flex flex-col justify-center text-center text-white relative overflow-hidden group border border-white/5 shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-tech-orange/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <div className="flex flex-wrap gap-3 mb-10 justify-center relative z-10">
              <span className="border border-white/20 text-white text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest bg-white/5">Projets nationaux</span>
            </div>
            <Icon icon="solar:global-bold-duotone" className="text-8xl mb-10 mx-auto relative z-10 text-tech-orange group-hover:scale-110 transition-transform duration-500" />
            <h3 className="font-h3 text-4xl mb-6 relative z-10 font-bold tracking-tight">Impact Local</h3>
            <p className="text-slate-300 text-body-lg relative z-10 leading-relaxed w-full">Participer au développement des infrastructures vitales de la République du Congo.</p>
          </div>

          <div className="bg-surface p-12 rounded-2xl border border-slate-100 group shadow-sm flex flex-col justify-center">
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="bg-white text-primary text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-slate-200">Équipes pluridisciplinaires</span>
            </div>
            <Icon icon="solar:users-group-rounded-bold-duotone" className="text-6xl text-primary mb-8" />
            <h3 className="font-h3 text-3xl text-primary mb-6 font-bold tracking-tight">Collaboration</h3>
            <p className="text-slate-500 text-body-lg leading-relaxed w-full">Une culture d'équipe soudée où le partage de connaissances est au cœur de notre succès quotidien.</p>
          </div>

          <div className="md:col-span-2 bg-white p-12 rounded-2xl border border-slate-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.08)] grid grid-cols-1 sm:grid-cols-2 gap-12 group overflow-hidden">
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="bg-slate-50 text-primary text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-slate-100">Technologies récentes</span>
              </div>
              <h3 className="font-h3 text-3xl text-primary mb-6 font-bold tracking-tight">Innovation Durable</h3>
              <p className="text-slate-500 text-body-lg leading-relaxed w-full">Nous intégrons les dernières technologies industrielles pour créer des solutions pérennes adaptées au contexte africain.</p>
            </div>
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl">
              <img className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtFid5XtSjuVGKuTx8iR0Ym7Z8vdB8-aqWe7V0LzapvJ5-i-RNhbra_NW0TdGgH0aUJDk-8-RGF-O3ifggx6lv0mgsPYZyRYiMcMrhV9hNOFl9ujDw1F6WkrfjbjZQPFwNsVDFRwCmtl2qvsdTkHObgHZy0OpIBhva_fcm3jHOVavvFF8qKAvklFJSQO2z1dxmeD8623a5O2qxaqsVyZ_7WXmgSD1ce-B_blYZ6wuVQcy20JoCImNQjeTda5aN43W8NOMqsPWsZ0Pi" alt="Innovation" />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-24 bg-surface border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-24">
            <span className="text-tech-orange font-black uppercase tracking-[0.3em] text-[11px] bg-tech-orange/10 px-6 py-2 rounded-full">VOS AVANTAGES</span>
            <h2 className="font-h2 text-4xl md:text-5xl text-primary mt-8 font-bold tracking-tight">Ce que TechServ Congo vous offre</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Benefices items */}
            {[
              { icon: "solar:dollar-bold-duotone", title: "Rémunération Compétitive", desc: "Des salaires attractifs alignés sur les standards internationaux de l'ingénierie." },
              { icon: "solar:notebook-bold-duotone", title: "Formation Continue", desc: "Programmes de montée en compétences et certifications techniques régulières." },
              { icon: "solar:t-shirt-bold-duotone", title: "Avantages Terrain", desc: "Équipements de protection premium et logistique de mission optimisée." },
              { icon: "solar:graph-up-bold-duotone", title: "Évolution Rapide", desc: "Possibilités réelles de promotion interne basées sur la performance." },
              { icon: "solar:health-bold-duotone", title: "Couverture Santé", desc: "Assurance santé complète pour vous et votre famille proche." },
              { icon: "solar:planet-bold-duotone", title: "Impact Continental", desc: "Travaillez sur des projets structurants pour l'avenir de l'Afrique." }
            ].map((b, i) => (
              <div key={i} className="flex flex-col items-center text-center p-12 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-2 group">
                <div className="w-20 h-20 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-8 group-hover:bg-tech-orange group-hover:text-white transition-all">
                  <Icon icon={b.icon} className="text-4xl" />
                </div>
                <h4 className="font-bold text-2xl text-primary mb-4 tracking-tight">{b.title}</h4>
                <p className="text-slate-500 text-body-md leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Timeline */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-24">
            <h2 className="font-h2 text-4xl md:text-5xl text-primary font-bold tracking-tight">Processus de Recrutement</h2>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-12 left-0 w-full h-[2px] bg-slate-100"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8">
              {[
                { step: "01", icon: "solar:file-send-bold-duotone", title: "Candidature", time: "J+0", desc: "Dépôt du dossier en ligne" },
                { step: "02", icon: "solar:checklist-bold-duotone", title: "Présélection", time: "J+5", desc: "Revue des compétences" },
                { step: "03", icon: "solar:chat-round-dots-bold-duotone", title: "Entretien RH", time: "J+10", desc: "Fit culturel et vision", active: true },
                { step: "04", icon: "solar:settings-minimalistic-bold-duotone", title: "Test Technique", time: "J+15", desc: "Évaluation pratique" },
                { step: "05", icon: "solar:letter-opened-bold-duotone", title: "Offre", time: "J+20", desc: "Proposition finale" }
              ].map((s, i) => (
                <div key={i} className="relative flex flex-col items-center text-center z-10">
                  <div className={`w-24 h-24 ${s.active ? 'bg-tech-orange text-white ring-8 ring-tech-orange/10' : 'bg-white text-primary border-2 border-slate-100'} rounded-2xl flex items-center justify-center mb-8 shadow-xl transition-all`}>
                    <Icon icon={s.icon} className="text-4xl" />
                  </div>
                  <div className="flex flex-col items-center">
                    <span className={`text-[10px] font-black px-4 py-1 rounded-full mb-4 uppercase tracking-widest ${s.active ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>{s.time}</span>
                    <h4 className="font-bold text-xl text-primary mb-2 tracking-tight">{s.title}</h4>
                    <p className="text-sm text-slate-400 font-medium">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 md:py-24 bg-surface" id="positions">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-12">
            <div className="w-full lg:w-3/5">
              <span className="text-tech-orange font-black uppercase tracking-[0.3em] text-[11px] bg-tech-orange/10 px-6 py-2 rounded-full inline-block mb-6">OPPORTUNITÉS</span>
              <h2 className="font-h2 text-4xl md:text-5xl text-primary font-bold tracking-tight w-full">Postes Ouverts</h2>
            </div>
            <p className="text-slate-500 text-body-lg w-full lg:w-2/5 leading-relaxed">Découvrez nos opportunités actuelles à Brazzaville, Pointe-Noire et sur nos sites de projets.</p>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-primary text-white uppercase text-[10px] font-bold tracking-[0.25em]">
                  <tr>
                    <th className="px-10 py-8">Rôle & Département</th>
                    <th className="px-10 py-8">Localisation</th>
                    <th className="px-10 py-8">Type de Contrat</th>
                    <th className="px-10 py-8 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {positions.map((pos) => (
                    <tr key={pos.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-10 py-10">
                        <div className="font-bold text-xl text-primary group-hover:text-tech-orange transition-colors mb-2 tracking-tight">{pos.title}</div>
                        <div className="text-sm text-slate-400 font-medium uppercase tracking-widest">{pos.dept}</div>
                      </td>
                      <td className="px-10 py-10">
                        <span className="flex items-center gap-3 text-slate-600 font-medium">
                          <Icon icon="solar:map-point-bold-duotone" className="text-tech-orange text-2xl" />
                          {pos.loc}
                        </span>
                      </td>
                      <td className="px-10 py-10">
                        <span className={`px-5 py-2 ${pos.color} rounded-[4px] text-[10px] font-black uppercase tracking-widest shadow-sm`}> {pos.type}</span>
                      </td>
                      <td className="px-10 py-10 text-right">
                        <button className="bg-primary text-white px-10 py-4 rounded-[4px] font-bold text-sm hover:bg-tech-orange transition-all shadow-lg active:scale-95">Postuler</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Employee Testimonials */}
      <section className="py-20 md:py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-tech-orange/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-24">
            <h2 className="font-h2 text-4xl md:text-5xl text-white mb-6 font-bold tracking-tight">Ils construisent TechServ</h2>
            <p className="text-slate-400 text-body-lg">Découvrez le quotidien de nos collaborateurs sur le terrain.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-2xl p-12 rounded-2xl border border-white/10 flex flex-col justify-between group hover:bg-white/10 transition-all">
                <div>
                  <div className="flex items-center gap-6 mb-10">
                    <div className="w-20 h-20 rounded-full ring-4 ring-tech-orange/20 p-1 group-hover:ring-tech-orange transition-all overflow-hidden">
                      <img alt={t.name} className="w-full h-full object-cover rounded-full" src={t.img} />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-white tracking-tight">{t.name}</h4>
                      <p className="text-sm text-slate-400 font-medium uppercase tracking-widest mt-1">{t.role}</p>
                      <span className="inline-block mt-3 text-[10px] bg-tech-orange text-white px-4 py-1 rounded-full font-black tracking-widest">{t.years}</span>
                    </div>
                  </div>
                  <p className="italic text-slate-300 text-body-lg leading-relaxed">"{t.text}"</p>
                </div>
                <div className="mt-10 flex justify-end">
                  <Icon icon="solar:double-alt-arrow-right-bold-duotone" className="text-tech-orange text-4xl opacity-30" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spontaneous Application */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        <div className="w-full">
          <h2 className="font-h2 text-4xl md:text-5xl text-primary mb-10 font-bold tracking-tight">Candidature Spontanée</h2>
          <p className="text-body-lg text-slate-500 mb-16 leading-relaxed w-full max-w-3xl">
            Vous ne trouvez pas de poste correspondant à votre profil ? Nous sommes toujours à la recherche de talents exceptionnels pour renforcer nos équipes. Envoyez-nous votre CV.
          </p>
          <div className="space-y-6">
            <div className="flex items-center gap-8 p-10 bg-surface border border-slate-100 rounded-2xl group hover:bg-white hover:shadow-2xl transition-all">
              <div className="w-16 h-16 rounded-xl bg-tech-orange/10 flex items-center justify-center text-tech-orange group-hover:bg-tech-orange group-hover:text-white transition-all">
                <Icon icon="solar:rocket-bold-duotone" className="text-4xl" />
              </div>
              <div>
                <p className="font-bold text-2xl text-primary mb-2 tracking-tight">Croissance Accélérée</p>
                <p className="text-body-md text-slate-500">Évoluez au sein d'une structure en pleine expansion nationale.</p>
              </div>
            </div>
            <div className="flex items-center gap-8 p-10 bg-surface border border-slate-100 rounded-2xl group hover:bg-white hover:shadow-2xl transition-all">
              <div className="w-16 h-16 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                <Icon icon="solar:medal-star-bold-duotone" className="text-4xl" />
              </div>
              <div>
                <p className="font-bold text-2xl text-primary mb-2 tracking-tight">Formation Continue</p>
                <p className="text-body-md text-slate-500">Accès à des certifications et formations techniques de pointe.</p>
              </div>
            </div>
          </div>
        </div>

        <form className="bg-white p-12 md:p-16 rounded-2xl border border-slate-100 shadow-[0_30px_100px_-30px_rgba(0,0,0,0.1)] space-y-10 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="font-black text-primary uppercase text-[10px] tracking-widest ml-1">Nom Complet</label>
              <input className="w-full bg-surface border-transparent rounded-[4px] focus:ring-8 focus:ring-tech-orange/5 focus:bg-white focus:border-tech-orange px-8 py-5 outline-none transition-all text-base font-medium shadow-sm" placeholder="Jean Dupont" type="text" />
            </div>
            <div className="space-y-4">
              <label className="font-black text-primary uppercase text-[10px] tracking-widest ml-1">Email professionnel</label>
              <input className="w-full bg-surface border-transparent rounded-[4px] focus:ring-8 focus:ring-tech-orange/5 focus:bg-white focus:border-tech-orange px-8 py-5 outline-none transition-all text-base font-medium shadow-sm" placeholder="jean@exemple.com" type="email" />
            </div>
          </div>
          <div className="space-y-4">
            <label className="font-black text-primary uppercase text-[10px] tracking-widest ml-1">Spécialité / Domaine d'expertise</label>
            <select className="w-full bg-surface border-transparent rounded-[4px] focus:ring-8 focus:ring-tech-orange/5 focus:bg-white focus:border-tech-orange px-8 py-5 outline-none transition-all text-base font-medium shadow-sm appearance-none cursor-pointer">
              <option>Ingénierie Civile</option>
              <option>Électromécanique</option>
              <option>Logistique & Supply Chain</option>
              <option>Administration & RH</option>
              <option>Autre</option>
            </select>
          </div>
          <div className="space-y-4">
            <label className="font-black text-primary uppercase text-[10px] tracking-widest ml-1">Message de motivation</label>
            <textarea className="w-full bg-surface border-transparent rounded-[4px] focus:ring-8 focus:ring-tech-orange/5 focus:bg-white focus:border-tech-orange px-8 py-5 outline-none transition-all text-base font-medium shadow-sm" placeholder="Parlez-nous de vos projets et de votre vision..." rows={4}></textarea>
          </div>
          <div className="space-y-4">
            <label className="font-black text-primary uppercase text-[10px] tracking-widest ml-1">Curriculum Vitae (PDF)</label>
            <div className="border-4 border-dashed border-slate-100 rounded-xl p-12 text-center hover:border-tech-orange transition-all cursor-pointer group bg-surface">
              <Icon icon="solar:upload-minimalistic-bold-duotone" className="text-5xl text-slate-300 group-hover:text-tech-orange mb-4 mx-auto transition-all" />
              <p className="text-sm text-slate-400 font-bold uppercase tracking-widest group-hover:text-primary">Téléverser mon CV</p>
            </div>
          </div>
          <button className="w-full bg-primary text-white py-6 rounded-[4px] font-black hover:bg-tech-orange transition-all shadow-2xl shadow-primary/20 hover:shadow-tech-orange/30 text-lg uppercase tracking-[0.2em] active:scale-95" type="submit">
            Envoyer ma candidature
          </button>
        </form>
      </section>

      {/* Young Talent Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 md:py-24">
        <div className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm border border-slate-200 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 relative z-10 items-center">
            {/* Content side - 60% */}
            <div className="lg:col-span-7 p-12 md:p-24 flex flex-col justify-center bg-white">
              <span className="text-tech-orange font-black uppercase tracking-[0.3em] text-[11px] mb-6">FUTURS LEADERS</span>
              <h2 className="font-h2 text-4xl md:text-5xl text-primary mb-10 font-bold tracking-tight leading-[1.2] w-full">Stagiaires & <br /> Jeunes Diplômés</h2>
              <p className="text-slate-600 text-body-lg mb-14 leading-relaxed w-full">Nous croyons au potentiel de la jeunesse congolaise. Découvrez nos programmes d'immersion professionnelle et de mentorat pour débuter votre carrière avec excellence.</p>
              <ul className="space-y-8 mb-16">
                {[
                  "Accompagnement personnalisé par des seniors expérimentés sur le terrain",
                  "Immersion directe sur sites de projets majeurs à travers le pays",
                  "Indemnité de stage ultra-compétitive alignée sur les standards du secteur"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-6 text-primary">
                    <div className="w-10 h-10 rounded-xl bg-tech-orange/10 flex items-center justify-center border border-tech-orange/20 shrink-0 mt-1">
                      <Icon icon="solar:check-circle-bold" className="text-tech-orange text-2xl" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-body-lg font-bold leading-snug">{item}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <button className="bg-tech-orange text-white px-12 py-6 rounded-[4px] font-black w-fit hover:brightness-110 transition-all shadow-2xl shadow-tech-orange/40 uppercase tracking-[0.2em] active:scale-95 text-lg">Découvrir les programmes</button>
            </div>
            
            {/* Stats side - 40% */}
            <div className="lg:col-span-5 bg-slate-50 p-12 md:p-20 grid grid-cols-1 gap-8 content-center border-l border-slate-200">
              {[
                { val: "12", title: "Stagiaires par an", desc: "Recrutés dans les universités nationales" },
                { val: "60%", title: "Taux d'embauche", desc: "À l'issue de la période de stage" },
                { val: "3-6", title: "Mois de mission", desc: "Durée flexible selon le cursus" }
              ].map((item, i) => (
                <div key={i} className="flex items-center bg-white p-8 rounded-xl border border-slate-100 transition-all group">
                  <span className="font-space text-5xl font-bold text-primary group-hover:text-tech-orange transition-colors min-w-[80px]">{item.val}</span>
                  <div className="ml-6 border-l border-slate-100 pl-6">
                    <p className="text-primary font-black uppercase tracking-widest mb-1 text-xs whitespace-nowrap">{item.title}</p>
                    <p className="text-[11px] text-slate-500 font-medium leading-tight">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="font-h2 text-4xl md:text-5xl text-primary text-center mb-24 font-bold tracking-tight">Questions Fréquentes</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-10 text-left text-primary group"
                >
                  <span className="text-xl font-bold tracking-tight group-hover:text-tech-orange transition-colors">{faq.q}</span>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${openFaq === i ? 'bg-primary text-white rotate-180' : 'bg-surface text-slate-400 group-hover:text-tech-orange group-hover:bg-tech-orange/5'}`}>
                    <Icon icon="solar:alt-arrow-down-linear" className="text-2xl" />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-10 pb-10 text-slate-500 text-body-lg leading-relaxed border-t border-slate-50 pt-8 mx-10">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 md:py-24 relative overflow-hidden bg-primary px-6">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tech-orange rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white rounded-full blur-[150px] translate-y-1/2 -translate-x-1/2" />
        </div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="font-h2 text-4xl md:text-6xl text-white mb-16 max-w-4xl mx-auto font-bold tracking-tight leading-tight">Bâtissons l'Afrique de demain, <span className="text-tech-orange">ensemble.</span></h2>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <a className="bg-tech-orange text-white px-12 py-6 rounded-[4px] font-black hover:shadow-[0_20px_50px_-15px_rgba(232,119,34,0.5)] transition-all flex items-center gap-4 uppercase tracking-[0.2em] text-lg active:scale-95" href="#positions">
              Rejoindre l'équipe
              <Icon icon="solar:user-plus-bold-duotone" className="text-3xl" />
            </a>
            <a className="bg-white/5 text-white border border-white/20 px-12 py-6 rounded-[4px] font-black hover:bg-white/10 transition-all flex items-center gap-4 uppercase tracking-[0.2em] text-lg active:scale-95 backdrop-blur-xl" href="#">
              Suivre sur LinkedIn
              <Icon icon="solar:square-share-line-bold-duotone" className="text-3xl" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
