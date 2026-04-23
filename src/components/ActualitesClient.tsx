/* eslint-disable */
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Icon } from "@iconify/react";

const articles = [
  {
    id: 1,
    category: "INFRASTRUCTURE",
    date: "14 Oct. 2024",
    author: "L'équipe TechServ",
    title: "Modernisation des ponts routiers à Pointe-Noire",
    desc: "TechServ Congo mène un projet stratégique pour renforcer la sécurité et la fluidité du transport industriel dans la région de Pointe-Noire et du Kouilou.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTCOCSVKRlOQ_Y9p1DNnWP4bLxQgcM7lRJ-sk-ULCPjUpip0d0jgfmW9LaoKUUj3o9ijFryn69NdbwN_favtxMrlYvY8GFZbj-yxlmiyfJMV3vTEO77Rj3kkIR6aLpm88CLuFlJ6D0C5x2GVkr72VpHaqWOFMOClUHUW2J4BlPAsXtRK5saT4VwV0STF6GvOwlFJi4tO-1igHhdfnwmhz9kYSz-rrheE1EGrvo9B0EPtowYbOJN_Ms5dQOP4v4iu6aMdoKOi-h6H-p",
    readTime: "5 min",
    tags: ["#Infrastructure", "#PointeNoire"]
  },
  {
    id: 2,
    category: "ÉNERGIE",
    date: "12 Oct. 2024",
    author: "L'équipe TechServ",
    title: "Le Solaire : Solution durable pour l'industrie",
    desc: "L'hybridation énergétique devient la norme pour réduire les coûts opérationnels et l'empreinte carbone des sites pétroliers et miniers isolés au Congo-Brazzaville.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf7C6kr4nzzbqmXydElRFw9FRz_jq0oosdnAAnEXokNxMMYxeXbl0AdgA0C0-jmh6yMhA2ru5QnmJuCDsu1lV0zGUGzix9LNsHFRNee45f8HpIIpGh-t06bizrh2v8Rm_HUgQNP5QR2CfSjcobAnRmvbeUlJbYT3yEQDjib1bk_DmSzPsOHRr1Mrl38oBN8i1H1P6VirCXhUIJRuVStuNQKcaT8O5h3aSWm4GYRbJyZW_gVR3fJbop2iJgZlgwBxykSS6ifMVkTV42",
    readTime: "8 min",
    tags: ["#Solaire", "#Energie"]
  },
  {
    id: 3,
    category: "MAINTENANCE",
    date: "10 Oct. 2024",
    author: "L'équipe TechServ",
    title: "Optimiser la durée de vie des équipements",
    desc: "Nos experts partagent 5 conseils essentiels pour maintenir vos engins de chantier dans l'environnement tropical exigeant du bassin du Congo.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5Z1FXMH48WggN_H_N5HlR8afpUyLIMkeA-7kW4n0mnPY41z_0Nj6lwew4owQ25VGQF6g7qEsko8NtW8E8Z9zpfAbjYbqpcQVWCY0EUr2QyzyDz4mL7EmKKGb25JSnmoNH4FG_-UIL-3uekOZV-Vuhu7dyvWKpBC8OuYABjc1R2tS2cxsMre9Rf9Nma9AUN50MXToksgIYbDRRN8f4fCZFYPlrSWO63y3NgIDsHqxgETaXG9MfQ_d8yh-PhjwJUFYtIM1GekkPyzr_",
    readTime: "4 min",
    tags: ["#Maintenance", "#Technique"]
  },
  {
    id: 4,
    category: "INGÉNIERIE",
    date: "08 Oct. 2024",
    author: "L'équipe TechServ",
    title: "Transformation Numérique : Le BIM au Congo",
    desc: "L'adoption du Building Information Modeling (BIM) révolutionne la conception et la gestion des projets à Brazzaville.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfdRM76IPZnX444oRGerTvRC3pSiKNx2AXaBaCMztstjtODvqp9n6zrby1OI-XuJ7Ih2LBcA5Gqj4sVnA3myJc3w1DMRkTWxOGcLd3AeFYDuNDz47NydoIeEie_DryL5q675OWOFRqA6JDiAm6xiBCpIo2Dko6SXgIHHnNkqfu6InDO7ScQAV-lBE0ZlTisDuG3_MK44AdI0Ot66atEEin3PK_FCa8veIzDrAYVZkaeNF0vMw3LMWclPWKt3O7o9N8oXcGT_BiN9uV",
    readTime: "6 min",
    tags: ["#Digital", "#BIM"]
  },
  {
    id: 5,
    category: "CARRIÈRE",
    date: "05 Oct. 2024",
    author: "L'équipe TechServ",
    title: "Former la prochaine génération d'ingénieurs",
    desc: "TechServ Congo lance son programme de mentorat pour les jeunes diplômés des universités congolaises à travers tout le pays.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8WSGWdx0A5VC4pyxguD8c_Acw9fjy7UIsTRqc4jhCXFNehTM-e2zlBHEy4N3BBEz6HxfNd0LhLYVubV79U3L_KBbvPwaQ-qEAPPeH7OtRuBfXNzhM9U3HCilTe8gw38yyEgIaOB3yPpi3OquzdFFNfi9L66XXx6008uK6AdWZ3v8OhPxYd3I0F9JkUFxK_jpWYAXvXUZeAEZd6bS2OeAMDw8fmAUaOfYK4x1nBSlMV97qpWBbYSzfcJFLitbj0xfII7YVakQOiclO",
    readTime: "10 min",
    tags: ["#Education", "#Congo"]
  }
];

const trends = [
  { id: 2, title: "Le Solaire : solution durable pour l'industrie", date: "12 Oct. 2024", category: "ÉNERGIE", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoudZyb-Pil6-9HsYZYZPAxuBSDhWdTnF9RAeS9mjbI1UnmqpxmwqiVK3E2-1JBSIHG4k2Xqr8m7HRP2E3ZbKHzRu4qpNsKUvXzwuUWKz3-j2k9oomRSkXXyqifpRd9t6rsvMiI63RxCUTFkdUynzUwE7yyKjju_GOXv-QuM_JnGBuI4xF2hY2CC-90o50FYMFP8l2sxRK1rB-fIbpiSTK04MURKhFBFx55HArI3c5wHxPQjTcN_ZlsrlzjVknKb1DUAkSC9144ATS" },
  { id: 3, title: "Optimiser la durée de vie des équipements", date: "10 Oct. 2024", category: "MAINTENANCE", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhoy6sPaHMhEPlc3KG7HKzSjLrOW-1hAIWAZkcSHy16gatoIyOdKQZ8BnT4hCE_1Qn_NohzVxz_MnuEqVs5Al6nry3CMahvkE50LqnYxCWYkP1pX631nAo2woQLo1gI4MPxRUiI4iMZoHsgySILG5nzP7m0cbLanIk_EUHfXtQOpQePi-RJvVY4_XuaZR3gV2xFG26W1rKje_gabDQNXXBmw6RvgaRRcAl04juosv8eIHHcSSTHAx77U4TBP7ZUsVmMIJJ9FiTF7Tb" },
  { id: 4, title: "Transformation Numérique : Le BIM au Congo", date: "05 Oct. 2024", category: "INGÉNIERIE", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdiDpN7GgE0Rbih1ewGVkGq3OOmCjcVVX4JX-iLWqeDHw6Ncxv_fn-dKIIaFQVgX0pItoeJ4k56sKf6dxwOcT7BdOikxdU5qQdCM9DdC7IH3VD3PDKEDvAH_Kv6ZxpLMaJsP8pt70GWsK44JxpES5CIJqEzoRHGyr0gyznsXhbkFlVkzB7qevkWG7CgHjp0pAOj_3vw8TujSDxsaJGx2eRMBeXjre27x-bmQVK2ggxyjy7xxUZz5a-burLXxmU9Ca9y7AbD_09u7l5" }
];

const contributors = [
  { name: "Jean-Paul Kabila", role: "Directeur Énergie", category: "ÉNERGIE", articles: 3, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBkBUw4egPBSUhxioNlds1kHxRcHnYSbEemNYpoQpFbduVm3Op_Dp4tOU0GOQZf0jFvPxDu5hD19Q_7T1FB86lX6SKka0uv2_d2lmKNaG6AneIS8pPEDN8jeMeYplEXRw6DNhFF_IdkhelVIEvqLu1uYjG-ddsELP_WgyexTtN0GUQf6NRAJSpJuE6pcEFQmiWUkODRZgnMOhys02c7xXGwYLXo8u3hDA-dSKE8uDyaxWud8mutHAsyEQpRto6f6sh4v7vMy9qNSeQJ" },
  { name: "Sarah Mutombo", role: "Chef de Projets", category: "INFRASTRUCTURE", articles: 5, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyj61iiQsb-t3_b1fvH1TpmI8FZK4QftUFf8FbRM9QZlyYBqE_8IdYyjdArpotBb37bmnMY_NYuUWJK4HXimTuMS__urcxomQxxZsCXkILAiDVX201PHhaZ4QuQOuG1M0H490WeBDTQZGnexo-0IwaVm0pkSXnyE2Alv5LOWbLnTnpKzXeVNxEmwsohis4H67Aikz6ltcp-mnjKtlARMhBfjTXHYGRoYTMShO4iDqhdvPtkiA45yTe5HpQhwGskCTkCZjD0Oxmhk0m" },
  { name: "Marc Luvambo", role: "Ingénieur Mécanique", category: "MAINTENANCE", articles: 2, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCvAWUo_kwI4QE4zrXqI7wguZDzSdkQU1cejfWYW6uXm1R_OnA7zVJa5eRxVfmexDqLt22Arq7lErjYzBukXfgszGMdf9AY7SzN88n0ZfEn7PGtfJ7xnU6V5ftZ2bqqXrISEqNC7H-jZPdjUwIzoGoUqjTLp_I3YddCjaGAwUlZ_VNxOUkyzQVYrl5o2MA0Pz-Mz8p4ArFp45pXpcgpyFj6VWPjm3zroiZS1WS7l6adq4xVLkmd2Py_yvque7U9JHota5W8p1lm7qx4" },
  { name: "Elena Tshisekedi", role: "Resp. QHSE", category: "SÉCURITÉ", articles: 4, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgqWGNis5v8YhupVxJ-i8Y9amlgz5dNwtLa1_jxpiiF0DuK0FfirbwSZymLZRT2mCJeF8vL45C6VCFfEdXroFMqpJKgvkEv_XiF1sgz4Hf5jBoZcS4GUWsFbVpTfeHyvlMnm5bjf7YJYpkBCsDxqc6xNkWdC_vnzDtEXK0EQ666zwnOQ8ESn7wGehZrzjwRfdFt7ZRRmr3LgQKAM4tmPeQ3m2O0brtIbwKHOekDrblmxOzl_gSzp9n22IaQ-SR89ucRkV6yAAqcj45" }
];

export default function ActualitesClient() {
  const [activeCategory, setActiveCategory] = useState("TOUS");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { label: "Tous", count: 12 },
    { label: "Ingénierie", count: 3 },
    { label: "Maintenance", count: 2 },
    { label: "Infrastructure", count: 2 },
    { label: "Énergie", count: 2 },
    { label: "Carrière", count: 1 },
    { label: "Communauté", count: 2 }
  ];

  const filteredArticles = articles.filter(art => {
    const matchesCategory = activeCategory === "TOUS" || art.category === activeCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 bg-white min-h-screen">
      {/* Breadcrumb - Tightened */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-10 pb-6">
        <nav className="flex items-center gap-2 font-medium text-sm text-slate-400">
          <Link className="hover:text-primary transition-colors" href="/">Accueil</Link>
          <span className="text-tech-orange font-bold">›</span>
          <span className="text-primary font-medium">Actualités</span>
        </nav>
      </div>

      {/* Hero Section - Improved Widths & Ratios */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[2.5rem] overflow-hidden shadow-2xl bg-primary border border-white/5 min-h-[600px]">
          {/* Content Side - 60% Width */}
          <div className="lg:col-span-7 p-10 md:p-16 lg:p-24 flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 w-full"
            >
              <div className="flex items-center gap-4 mb-10">
                <span className="bg-tech-orange text-white text-[11px] font-bold px-5 py-2 rounded-full uppercase tracking-[0.2em] shadow-xl shadow-tech-orange/20">
                  À LA UNE
                </span>
                <div className="h-[1px] w-16 bg-white/20" />
                <span className="text-white/40 text-[11px] font-bold uppercase tracking-widest">Octobre 2024</span>
              </div>
              
              <h1 className="font-h1 text-white mb-10 leading-[1.05] text-4xl md:text-6xl xl:text-8xl font-bold tracking-tight w-full">
                L'Innovation <br className="hidden md:block" /> 
                <span className="text-tech-orange">au Congo</span>
              </h1>
              
              <p className="text-slate-300 text-xl md:text-2xl mb-14 leading-relaxed font-light w-full max-w-4xl">
                Découvrez comment les nouvelles technologies de maintenance prédictive et les infrastructures durables transforment le paysage industriel du Congo-Brazzaville.
              </p>
              
              <div className="flex flex-wrap items-center gap-12">
                <Link href="#" className="bg-white text-primary px-12 py-6 rounded-2xl font-bold hover:bg-tech-orange hover:text-white transition-all flex items-center gap-4 shadow-2xl active:scale-95 group/btn text-lg">
                  Lire l'article <Icon icon="solar:round-alt-arrow-right-bold" className="text-3xl group-hover/btn:translate-x-1 transition-transform" />
                </Link>
                <div className="flex items-center gap-4 text-slate-400">
                  <div className="w-12 h-12 rounded-full border border-slate-700 flex items-center justify-center">
                    <Icon icon="solar:calendar-linear" className="text-tech-orange text-xl" />
                  </div>
                  <span className="uppercase tracking-[0.2em] text-[12px] font-bold">14.10.2024</span>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Image Side - 40% Width */}
          <div className="lg:col-span-5 relative h-[400px] lg:h-auto group">
            <img 
              alt="Engineering Congo" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-110" 
              src={articles[0].img} 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-transparent lg:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent lg:hidden block" />
          </div>
        </div>
      </section>

      {/* Filters Section - Spacing breathing */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-16">
        <div className="flex flex-col xl:flex-row justify-between items-center gap-10">
          <div className="flex flex-wrap gap-3 w-full xl:w-auto">
            {categories.map((cat) => (
              <button 
                key={cat.label} 
                onClick={() => setActiveCategory(cat.label.toUpperCase())}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-[12px] font-bold transition-all border ${activeCategory === cat.label.toUpperCase() ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/20' : 'text-slate-500 border-slate-100 hover:border-tech-orange hover:text-tech-orange bg-slate-50'}`}
              >
                {cat.label} 
                <span className={`w-6 h-6 flex items-center justify-center rounded-full text-[10px] ${activeCategory === cat.label.toUpperCase() ? 'bg-tech-orange text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
          <div className="relative w-full xl:w-[450px] group">
            <input 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-5 bg-slate-50 border border-slate-100 rounded-2xl focus:border-tech-orange focus:bg-white focus:ring-8 focus:ring-tech-orange/5 outline-none transition-all text-base font-medium shadow-sm" 
              placeholder="Rechercher une actualité..." 
              type="text"
            />
            <Icon icon="solar:magnifer-linear" className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 text-2xl group-focus-within:text-tech-orange transition-colors" />
          </div>
        </div>
      </section>

      {/* Article Grid - Increased spacing and widths */}
      <section className="py-24 bg-slate-50/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatePresence mode="popLayout">
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 xl:gap-16"
            >
              {filteredArticles.map((art, i) => (
                <motion.article 
                  key={art.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] transition-all group flex flex-col hover:-translate-y-3"
                >
                  <div className="h-72 overflow-hidden relative">
                    <img alt={art.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src={art.img} />
                    <div className="absolute top-6 left-6">
                      <span className="bg-white/95 backdrop-blur px-4 py-2 rounded-xl text-[11px] font-black text-primary uppercase shadow-lg border border-slate-50 tracking-[0.1em]">{art.category}</span>
                    </div>
                  </div>
                  <div className="p-10 flex-1 flex flex-col">
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-slate-400 text-[11px] font-bold flex items-center gap-2 uppercase tracking-widest">
                          <Icon icon="solar:calendar-linear" className="text-tech-orange text-xl" /> {art.date}
                      </span>
                      <span className="text-slate-400 text-[11px] font-bold flex items-center gap-2 uppercase tracking-widest">
                          <Icon icon="solar:clock-circle-linear" className="text-tech-orange text-xl" /> {art.readTime}
                      </span>
                    </div>
                    <h3 className="font-h3 text-primary text-2xl mb-6 group-hover:text-tech-orange transition-colors leading-[1.2] font-bold w-full">{art.title}</h3>
                    <p className="text-slate-500 text-base mb-10 line-clamp-3 leading-relaxed flex-1 font-light w-full">{art.desc}</p>
                    <div className="flex flex-wrap gap-2.5 mb-10">
                      {art.tags.map((tag, j) => (
                        <span key={j} className="text-[10px] font-bold text-slate-400 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 uppercase tracking-widest">{tag}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-50 pt-10 mt-auto">
                      <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full bg-primary/5 flex items-center justify-center text-tech-orange">
                            <Icon icon="solar:user-circle-linear" className="text-2xl" />
                          </div>
                          <span className="text-sm font-bold text-primary tracking-tight">{art.author}</span>
                      </div>
                      <Icon icon="solar:round-alt-arrow-right-bold" className="text-tech-orange group-hover:translate-x-2 transition-transform text-3xl" />
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Service Bridge Banner - Fixed Text crushing & Ratio */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="bg-primary rounded-[3rem] p-12 lg:p-24 flex flex-col lg:flex-row items-center justify-between gap-16 shadow-2xl relative overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tech-orange/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="flex flex-col md:flex-row items-center gap-12 relative z-10 w-full lg:w-3/5">
            <div className="bg-white/10 w-28 h-28 flex-shrink-0 rounded-[2rem] flex items-center justify-center border border-white/10 shadow-2xl">
              <Icon icon="solar:lightbulb-bold" className="text-tech-orange text-6xl" />
            </div>
            <div className="text-center md:text-left w-full">
              <h4 className="text-white font-bold text-4xl mb-6 tracking-tight w-full">Projets Industriels au Congo ?</h4>
              <p className="text-slate-400 text-xl leading-relaxed w-full font-light">Contactez nos experts pour une analyse personnalisée de vos enjeux techniques et industriels en République du Congo.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center lg:justify-end gap-6 relative z-10 lg:w-2/5">
            {["Maintenance", "Énergie", "Ingénierie"].map((label) => (
              <button key={label} className="px-10 py-5 border border-white/20 bg-white/5 hover:bg-tech-orange hover:border-tech-orange text-white font-bold rounded-[1.25rem] transition-all text-xs uppercase tracking-[0.25em] shadow-2xl backdrop-blur-sm active:scale-95">
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pagination */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-24 flex justify-center items-center gap-5">
        <button className="w-16 h-16 border border-slate-100 rounded-2xl hover:bg-white hover:border-tech-orange transition-all group shadow-sm">
          <Icon icon="solar:alt-arrow-left-linear" className="group-hover:-translate-x-1 transition-transform mx-auto text-2xl text-slate-300 group-hover:text-tech-orange" />
        </button>
        <button className="w-16 h-16 bg-primary text-white rounded-2xl font-black shadow-2xl shadow-primary/30 text-lg">1</button>
        <button className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-400 hover:border-tech-orange transition-colors">2</button>
        <button className="w-16 h-16 border border-slate-100 rounded-2xl hover:bg-white hover:border-tech-orange transition-all group shadow-sm">
          <Icon icon="solar:alt-arrow-right-linear" className="group-hover:translate-x-1 transition-transform mx-auto text-2xl text-slate-300 group-hover:text-tech-orange" />
        </button>
      </div>

      {/* Discover Also - Fixed spacing */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 border-t border-slate-100">
        <div className="flex items-center gap-6 mb-16">
          <h2 className="font-h2 text-4xl text-primary font-bold tracking-tight">À lire aussi</h2>
          <div className="h-[2px] w-24 bg-tech-orange/20" />
          <span className="px-5 py-2 bg-tech-orange text-white text-[11px] font-black rounded-xl uppercase tracking-[0.2em] shadow-xl shadow-tech-orange/30">MAGAZINE</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {trends.map((item) => (
            <div key={item.id} className="flex items-center gap-8 bg-white p-8 border border-slate-100 rounded-[2.5rem] hover:border-tech-orange hover:shadow-2xl transition-all cursor-pointer group">
              <div className="w-36 h-28 overflow-hidden rounded-2xl flex-shrink-0 shadow-xl">
                <img alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src={item.img} />
              </div>
              <div className="w-full">
                <span className={`text-[11px] font-bold block mb-3 uppercase tracking-widest ${item.category === 'ÉNERGIE' ? 'text-green-600' : item.category === 'MAINTENANCE' ? 'text-tech-orange' : 'text-primary'}`}>
                  {item.category}
                </span>
                <h4 className="text-primary font-bold text-lg leading-snug line-clamp-2 mb-4 group-hover:text-tech-orange transition-colors">{item.title}</h4>
                <div className="text-slate-400 text-[11px] font-bold uppercase flex items-center gap-2 tracking-widest">
                  <Icon icon="solar:calendar-linear" className="text-tech-orange text-lg" />
                  {item.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contributors Section - Breathing space and width */}
      <section className="py-32 bg-slate-50/50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-24">
            <h3 className="font-h3 text-5xl text-primary mb-6 font-bold tracking-tight">Nos contributeurs experts</h3>
            <p className="text-slate-500 max-w-4xl mx-auto text-xl leading-relaxed font-light w-full">Rencontrez les ingénieurs et spécialistes qui façonnent l'industrie en République du Congo par leur expertise et leur vision terrain.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {contributors.map((c, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center group bg-white p-12 rounded-[4rem] shadow-sm hover:shadow-2xl transition-all border border-slate-50 hover:-translate-y-2"
              >
                <div className="w-32 h-32 rounded-full border-4 border-white ring-8 ring-tech-orange/5 p-1 mb-10 group-hover:ring-tech-orange transition-all relative">
                  <img alt={c.name} className="w-full h-full object-cover rounded-full relative z-10 shadow-2xl" src={c.img} />
                </div>
                <h4 className="font-bold text-primary text-2xl mb-2 group-hover:text-tech-orange transition-colors">{c.name}</h4>
                <p className="text-slate-400 text-[12px] font-bold mb-8 uppercase tracking-[0.25em]">{c.role}</p>
                <div className="flex flex-col gap-4 w-full">
                  <span className="bg-primary/5 text-primary border border-primary/5 px-6 py-3 rounded-2xl text-[11px] font-bold tracking-[0.15em] uppercase">{c.category}</span>
                  <span className="text-tech-orange text-[12px] font-black uppercase flex items-center justify-center gap-2 mt-2 tracking-[0.2em]">
                    <Icon icon="solar:document-text-bold" className="text-xl" />
                    {c.articles} articles
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section - Fixed Text Flow & Ratio (60/40) */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="bg-primary rounded-[5rem] p-16 md:p-24 xl:p-32 flex flex-col lg:flex-row items-center justify-between gap-20 shadow-2xl relative overflow-hidden border border-white/5">
             <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
             
             {/* Text side - 60% Width */}
             <div className="w-full lg:w-3/5 text-center lg:text-left text-white relative z-10">
                <h2 className="font-h2 text-4xl md:text-6xl xl:text-7xl mb-10 font-bold leading-[1.1] tracking-tight w-full">Innovons ensemble au Congo-Brazzaville</h2>
                <p className="text-slate-400 text-2xl mb-14 leading-relaxed font-light w-full max-w-4xl">
                  Rejoignez notre réseau de plus de 500 professionnels du secteur industriel pour recevoir nos analyses techniques hebdomadaires.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-12">
                  {["1 article expert / semaine", "Webinaires techniques VIP", "Veille sectorielle Congo"].map((text, i) => (
                    <div key={i} className="flex items-center gap-4 group/item">
                      <div className="w-10 h-10 rounded-full bg-tech-orange/10 flex items-center justify-center border border-tech-orange/20 group-hover/item:bg-tech-orange/30 transition-all">
                        <Icon icon="solar:check-circle-bold" className="text-tech-orange text-xl" />
                      </div>
                      <span className="text-[12px] font-bold uppercase text-slate-300 tracking-[0.2em] whitespace-nowrap">{text}</span>
                    </div>
                  ))}
                </div>
             </div>

             {/* Form side - 40% Width */}
             <div className="w-full lg:w-2/5 relative z-10">
                <div className="bg-white/5 backdrop-blur-3xl p-12 xl:p-16 rounded-[4rem] border border-white/10 shadow-2xl">
                  <form className="flex flex-col gap-8">
                    <div className="relative group">
                      <input 
                        className="px-10 py-7 bg-white/5 border border-white/10 text-white placeholder:text-white/30 rounded-3xl outline-none focus:ring-4 focus:ring-tech-orange/50 focus:bg-white/10 w-full transition-all text-xl shadow-2xl" 
                        placeholder="E-mail professionnel" 
                        type="email" 
                      />
                      <Icon icon="solar:letter-linear" className="absolute right-10 top-1/2 -translate-y-1/2 text-white/20 text-3xl group-focus-within:text-tech-orange transition-colors" />
                    </div>
                    <button className="px-12 py-7 bg-tech-orange text-white font-black rounded-3xl hover:brightness-110 active:scale-95 transition-all shadow-2xl shadow-tech-orange/40 text-xl uppercase tracking-[0.25em]">
                      S'abonner
                    </button>
                  </form>
                  <p className="text-slate-500 text-xs text-center mt-10 flex items-center justify-center gap-4 font-bold uppercase tracking-[0.3em]">
                    <Icon icon="solar:lock-password-linear" className="text-tech-orange text-2xl" /> 
                    Respect de la vie privée
                  </p>
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
