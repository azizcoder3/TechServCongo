/* eslint-disable */
import Link from "next/link";
import { Icon } from "@iconify/react";

export default function Footer() {
  return (
    <footer className="w-full bg-primary-container text-white font-space-grotesk text-sm">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 lg:px-12 py-16 max-w-7xl mx-auto">
        <div>
          <img 
            src="/logo-techserv.png" 
            alt="Logo TechServ Congo - Ingénierie et Services Techniques" 
            className="h-16 w-auto object-contain mb-6"
          />
          <p className="text-slate-300 leading-relaxed">Le leader de l'ingénierie et des services techniques en Congo-Brazzaville. Excellence opérationnelle et innovation au service de l'industrie.</p>
          <div className="mt-6 flex space-x-4">
            <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-tech-orange hover:border-tech-orange transition-all" href="#">
              <Icon icon="solar:chart-linear" className="w-5 h-5" />
            </a>
            <a className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-tech-orange hover:border-tech-orange transition-all" href="#">
              <Icon icon="solar:letter-linear" className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div>
          <h5 className="text-white font-bold mb-6 text-lg">Navigation</h5>
          <ul className="space-y-4">
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/">Accueil</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/services">Services</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/realisations">Réalisations</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/a-propos">À Propos</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/actualites">Actualités</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/carrieres">Carrières</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-6 text-lg">Services</h5>
          <ul className="space-y-4">
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/services#electricite">Électricité</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/services#climatisation">Climatisation</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/services#genie-civil">Génie Civil</Link></li>
            <li><Link className="text-slate-300 hover:text-white hover:underline underline-offset-4" href="/services#maintenance">Maintenance</Link></li>
          </ul>
        </div>
        <div>
          <h5 className="text-white font-bold mb-6 text-lg">Contact</h5>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Icon icon="solar:map-point-linear" className="w-5 h-5 text-tech-orange mt-0.5" />
              <span className="text-slate-300">Avenue du Commerce, Centre-Ville, Brazzaville, Congo-Brazzaville</span>
            </li>
            <li className="flex items-center gap-3">
              <Icon icon="solar:phone-linear" className="w-5 h-5 text-tech-orange" />
              <span className="text-slate-300">+242 81 000 0000</span>
            </li>
            <li className="flex items-center gap-3">
              <Icon icon="solar:letter-linear" className="w-5 h-5 text-tech-orange" />
              <span className="text-slate-300">contact@techservcongo.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 lg:px-12 py-8 max-w-7xl mx-auto text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-400">© 2026 TechServ Congo. Engineering Excellence for Africa.</p>
        <div className="flex gap-8">
          <Link className="text-slate-400 hover:text-white transition-colors" href="/mentions-legales">Mentions Légales</Link>
          <Link className="text-slate-400 hover:text-white transition-colors" href="/politique-confidentialite">Politique de Confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}
