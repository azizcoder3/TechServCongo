# PRD — TechServ Congo
## Site Web Institutionnel — Services Techniques & Ingénierie
**Version :** 1.0 | **Date :** Avril 2026 | **Statut :** Draft

| Champ | Valeur |
|---|---|
| Projet | TechServ Congo — Site Web Institutionnel |
| Version | 1.0 |
| Date | Avril 2026 |
| Statut | Draft — En cours de validation |
| Audience | Équipe Produit, Design, Développement |

---

## Table des Matières

1. [Vue d'ensemble du projet](#1-vue-densemble-du-projet)
2. [Objectifs & Indicateurs de succès](#2-objectifs--indicateurs-de-succès)
3. [Public cible & Personas](#3-public-cible--personas)
4. [Architecture de l'information](#4-architecture-de-linformation)
5. [Spécifications par page](#5-spécifications-par-page)
   - 5.1 [Page d'accueil (Home)](#51-page-daccueil-home)
   - 5.2 [Services](#52-page-services)
   - 5.3 [Réalisations / Projets](#53-page-réalisations--projets)
   - 5.4 [À propos](#54-page-à-propos)
   - 5.5 [Actualités / Blog](#55-page-actualités--blog)
   - 5.6 [Contact & Devis](#56-page-contact--devis)
6. [Charte graphique & Design System](#6-charte-graphique--design-system)
7. [Fonctionnalités transversales](#7-fonctionnalités-transversales)
8. [Exigences techniques](#8-exigences-techniques)
9. [Contenu & SEO](#9-contenu--seo)
10. [Livrables & Planning](#10-livrables--planning)

---

## 1. Vue d'ensemble du Projet

### 1.1 Présentation de l'entreprise

TechServ Congo est une entreprise spécialisée dans les services techniques et d'ingénierie, opérant en République du Congo depuis plus de 15 ans. Positionnée comme un acteur de référence sur le marché B2B et B2C, la société intervient dans plusieurs domaines d'expertise : maintenance industrielle, installations électriques, climatisation, génie civil, informatique industrielle et services après-vente.

Dans un contexte de transformation digitale croissante en Afrique centrale, TechServ Congo souhaite renforcer sa présence en ligne à travers une refonte complète de son site web institutionnel.

### 1.2 Problème actuel

- Site web vieillissant, non responsive sur mobile
- Identité visuelle inconsistante et peu professionnelle
- Absence de formulaire de demande de devis en ligne
- Contenu statique, sans actualisation régulière
- Mauvais référencement naturel (SEO faible)
- Absence de présentation structurée des services et réalisations

### 1.3 Vision du nouveau site

Créer un site web moderne, performant et représentatif de l'expertise de TechServ Congo, capable d'attirer de nouveaux clients, de valoriser les réalisations de l'entreprise et de générer des demandes de devis qualifiées.

### 1.4 Périmètre du projet

| ✅ Inclus dans le périmètre | ❌ Hors périmètre |
|---|---|
| Site institutionnel multi-pages | Application mobile native |
| Version française (prioritaire) | Portail client / Espace connecté |
| Formulaire de contact & devis | E-commerce / boutique en ligne |
| Blog / Actualités | ERP / CRM intégration Phase 1 |
| Optimisation SEO on-page | Version anglaise (Phase 2) |
| Responsive mobile & tablette | Système de réservation en ligne |

---

## 2. Objectifs & Indicateurs de Succès

### 2.1 Objectifs stratégiques

- Renforcer la crédibilité et la notoriété de TechServ Congo en ligne
- Générer des leads qualifiés (demandes de devis, contacts commerciaux)
- Améliorer le référencement naturel sur les moteurs de recherche
- Valoriser le portefeuille de projets et les certifications de l'entreprise
- Faciliter la communication institutionnelle (actualités, offres d'emploi)

### 2.2 Indicateurs Clés de Performance (KPIs)

| Indicateur | Objectif à 3 mois | Objectif à 12 mois |
|---|---|---|
| Visites mensuelles | > 500 visites | > 2 000 visites |
| Demandes de devis / mois | > 5 demandes | > 25 demandes |
| Taux de rebond | < 65% | < 50% |
| Durée moyenne / session | > 1 min 30s | > 2 min 30s |
| Score Core Web Vitals | 75+ | 90+ |
| Positions SEO (mots-clés cibles) | Top 20 | Top 5 |

---

## 3. Public Cible & Personas

### 3.1 Segments d'audience

| Segment | Profil | Besoin principal |
|---|---|---|
| B2B — Grands Comptes | Directeurs techniques, Responsables achats de sociétés pétrolières, minières, télécoms | Maintenance industrielle, contrats de service, conformité réglementaire |
| B2B — PME | Gérants de PME locales, responsables de chantiers | Devis rapides, interventions ponctuelles, fiabilité |
| B2C — Particuliers | Propriétaires, locataires cherchant des services à domicile | Installation électrique, climatisation, plomberie, informatique |
| Institutionnel | Administrations, ONG, ambassades | Appels d'offres, prestations globales |

### 3.2 Personas

#### Persona 1 — Jean-Baptiste M., Directeur Technique

| Attribut | Détail |
|---|---|
| Âge & lieu | 42 ans, Pointe-Noire |
| Contexte | Gère la maintenance d'une usine de transformation. Cherche un prestataire fiable pour contrats annuels. |
| Motivations | Certifications, références clients, réactivité, rapport qualité/prix |
| Frustrations | Prestataires peu professionnels, manque de transparence sur les tarifs |
| Comportement web | Utilise LinkedIn, consulte sur desktop, compare 3–4 prestataires avant décision |

#### Persona 2 — Marie-Claire O., Propriétaire

| Attribut | Détail |
|---|---|
| Âge & lieu | 35 ans, Brazzaville |
| Contexte | Propriétaire d'une villa. Cherche un électricien ou technicien clim pour dépannage rapide. |
| Motivations | Rapidité, disponibilité, prix clairs, recommandations |
| Frustrations | Difficultés à trouver des techniciens fiables, absence de tarifs affichés |
| Comportement web | Cherche sur smartphone via Google, valorise les avis clients et photos de réalisations |

---

## 4. Architecture de l'Information

### 4.1 Arborescence du site

| Page | Sous-pages | URL suggérée |
|---|---|---|
| Accueil | — | `/` |
| Services | Électricité · Climatisation · Génie Civil · Informatique Industrielle · Maintenance · SAV | `/services/[slug]` |
| Réalisations | Galerie projets par secteur | `/realisations/` |
| À propos | Notre histoire · Notre équipe · Certifications · Partenaires | `/a-propos/[slug]` |
| Actualités | Articles, Communiqués de presse | `/actualites/[slug]` |
| Contact & Devis | Formulaire de contact · Demande de devis | `/contact/` |
| Carrières | Offres d'emploi, candidature spontanée | `/carrieres/` |

### 4.2 Navigation principale

- Menu horizontal fixe (sticky) en desktop — Logo à gauche, liens à droite
- Menu hamburger en mobile avec navigation plein écran
- Barre supérieure (topbar) : numéro de téléphone, email, horaires d'ouverture
- CTA permanent : bouton **« Demander un devis »** mis en évidence (couleur accent)
- Footer complet avec liens rapides, réseaux sociaux et coordonnées

---

## 5. Spécifications par Page

---

### 5.1 Page d'Accueil (Home)

La page d'accueil est la vitrine principale de TechServ Congo. Elle doit immédiatement communiquer l'expertise, la crédibilité et les services clés, tout en orientant l'utilisateur vers une action (demande de devis ou découverte des services).

#### Section Hero

- **Titre H1 :** « L'expertise technique au service de votre développement »
- **Sous-titre :** Description courte des domaines d'intervention
- **CTA primaire :** `[Découvrir nos services]`
- **CTA secondaire :** `[Demander un devis]`
- **Visuel :** Slider ou vidéo de fond illustrant des chantiers / interventions réelles
- **Indicateurs de confiance** en bas du hero (compteurs animés)

#### Bandeau Chiffres Clés

| 15+ ans | 300+ projets | 150+ clients | 6 domaines |
|---|---|---|---|
| d'expérience | réalisés | fidèles | d'expertise |

#### Section Services (aperçu)

- Grille de **6 cards** : icône + titre + description courte + lien « Voir plus »
- Services : Électricité · Climatisation · Génie Civil · Informatique Industrielle · Maintenance · SAV

#### Section « Pourquoi nous choisir »

- 3 à 4 arguments différenciants avec icônes illustratives
- Arguments : Certifications reconnues · Réactivité 24h · Équipe qualifiée · Stock permanent

#### Réalisations en vedette

- Slider ou grille de **3 projets récents** : photo + titre + secteur + année
- Bouton → « Voir toutes nos réalisations »

#### Section Témoignages clients

- 2 à 3 citations clients avec nom, poste et entreprise
- Design sobre avec icône guillemets ou étoiles de satisfaction

#### Section Actualités récentes

- 3 derniers articles : miniature + titre + date + extrait (80 mots)
- Lien → « Voir toutes les actualités »

#### Bandeau Partenaires & Certifications

- Logos défilants des marques distribuées et certifications obtenues

#### Footer

- 4 colonnes : Navigation rapide · Services · Informations · Réseaux sociaux
- Coordonnées complètes + carte Google Maps
- Liens : Mentions légales · Politique de confidentialité · Plan du site

---

### 5.2 Page Services

Page listant l'ensemble des services avec accès aux fiches détaillées. Chaque service dispose de sa propre sous-page.

#### Page liste des services

- Hero secondaire : titre de la page + breadcrumb
- Texte d'introduction (2–3 phrases) sur l'approche de TechServ Congo
- Grille de cards services avec image, titre, résumé et CTA
- Sidebar ou bandeau avec formulaire rapide de contact

#### Fiche service détaillée (template)

| Section | Contenu |
|---|---|
| Hero | Image pleine largeur + Titre du service + Breadcrumb |
| Description | Présentation détaillée, domaines d'application, types d'interventions |
| Prestations incluses | Liste des sous-prestations avec icônes |
| Processus d'intervention | Timeline : Contact → Diagnostic → Devis → Intervention → Réception |
| Matériel & Marques | Logos des marques utilisées pour ce service |
| Projets liés | 2–3 réalisations associées à ce service |
| FAQ | 3–5 questions fréquentes spécifiques au service |
| CTA | Formulaire de demande de devis ancré |

#### Services détaillés à créer

1. **Installations & Maintenance Électrique** — résidentiel, industriel, tertiaire
2. **Climatisation & Froid** — installation, maintenance, dépannage
3. **Génie Civil & Bâtiment** — construction, rénovation, finition
4. **Informatique Industrielle & Réseaux** — câblage, supervision, automatisation
5. **Maintenance Industrielle** — mécanique, hydraulique, pneumatique
6. **Service Après-Vente (SAV)** — multimarques, pièces détachées, garantie

---

### 5.3 Page Réalisations / Projets

Galerie valorisant le portfolio de projets réalisés. Essentielle pour établir la crédibilité auprès des prospects B2B.

#### Page liste

- **Filtres par secteur :** Industriel · Résidentiel · Tertiaire · Institutionnel
- **Filtres par service :** Électricité · Climatisation · Génie Civil · etc.
- Grille masonry ou carrée : photo + titre + secteur + année
- Pagination ou chargement progressif (« Voir plus »)

#### Fiche projet (template)

- Galerie photos / vidéo du projet
- Informations clés : Client (anonymisé si nécessaire), Lieu, Durée, Équipe
- Description de la problématique et de la solution apportée
- Résultats mesurables (réduction coûts, délai, performance)
- Services mobilisés avec liens vers fiches services concernées

---

### 5.4 Page À Propos

#### Notre histoire

- Frise chronologique interactive des dates clés de l'entreprise
- Texte narratif de la genèse à aujourd'hui
- Photos d'archives et actuelles

#### Notre équipe

- Grille de cards : photo ronde, prénom/nom, poste, courte bio
- Mise en avant des fondateurs et de la direction
- Option : liens LinkedIn individuels

#### Nos certifications

- Affichage des certifications : logo officiel + organisme + date de validité
- Bouton de téléchargement PDF du certificat (si communicable)

#### Nos partenaires & marques

- Bandeau logos partenaires commerciaux et fournisseurs agréés
- Distinction visuelle : partenaires stratégiques / fournisseurs certifiés

---

### 5.5 Page Actualités / Blog

#### Page liste articles

- Article vedette (le plus récent) en grand format
- Grille d'articles : miniature + catégorie + titre + date + extrait (150 mots)
- **Filtres par catégorie :** Actualités entreprise · Projets · Conseils techniques · Offres
- Barre de recherche
- Encart inscription newsletter

#### Article détaillé (template)

- Breadcrumb + date + catégorie + temps de lecture estimé
- Image d'en-tête pleine largeur
- Corps structuré H2/H3 avec images et encadrés
- Photo et nom de l'auteur
- **Boutons de partage :** Facebook · LinkedIn · WhatsApp · Copier le lien
- Articles similaires (3 suggestions automatiques)

---

### 5.6 Page Contact & Devis

#### Formulaire de contact général

| Champ | Type | Obligatoire |
|---|---|---|
| Prénom & Nom | Texte (max 100 car.) | ✅ |
| Téléphone | Format +242 XXXXXXXXX | ✅ |
| Email | Validation format email | ✅ |
| Entreprise | Texte libre | ❌ |
| Service concerné | Liste déroulante | ❌ |
| Message | Texte multi-lignes (max 1000 car.) | ✅ |
| Pièce jointe | PDF/Image, max 5 Mo | ❌ |
| Consentement RGPD | Case à cocher | ✅ |

#### Formulaire demande de devis (étendu)

Champs supplémentaires au-dessus du formulaire de contact :
- Localisation du chantier
- Niveau d'urgence : Normal / Urgent / Très urgent
- Description détaillée des travaux
- Date souhaitée d'intervention

> **Automatisation :** confirmation email à l'expéditeur + notification interne vers l'équipe commerciale.

#### Informations de contact

- Adresse siège + agences (si applicable)
- Numéros de téléphone segmentés par service
- Horaires d'ouverture
- Carte Google Maps interactive avec itinéraire
- Liens réseaux sociaux

---

## 6. Charte Graphique & Design System

### 6.1 Palette de couleurs

| Rôle | Code Hex | Nom | Usage |
|---|---|---|---|
| Primaire | `#1A3C5E` | Bleu Marine | En-têtes, navigation, fond hero, footer |
| Secondaire | `#2E8B57` | Vert Forêt | Accents positifs, validation, badges |
| Accent / CTA | `#E87722` | Orange Tech | Bouton devis, alertes, notifications |
| Fond clair | `#F0F4F8` | Gris Bleuté | Sections alternées, backgrounds |
| Texte principal | `#2D2D2D` | Anthracite | Corps de texte, labels |
| Texte secondaire | `#6B7280` | Gris | Dates, catégories, méta |
| Blanc | `#FFFFFF` | Blanc | Fond principal, texte sur foncé |

### 6.2 Typographie

| Usage | Police | Taille desktop | Style |
|---|---|---|---|
| H1 — Titre principal | Montserrat | 48–56px | Bold 700 |
| H2 — Titre section | Montserrat | 32–40px | Semi-bold 600 |
| H3 — Sous-titre | Montserrat | 22–26px | Semi-bold 600 |
| Corps de texte | Inter / Open Sans | 16–18px | Regular 400, interligne 1.6 |
| Boutons / Labels | Montserrat | 14–16px | Semi-bold 600, majuscules |
| Méta / Légendes | Inter | 12–14px | Regular 400 |

### 6.3 Composants UI

#### Boutons

| Type | Style |
|---|---|
| **Primaire** | Fond `#1A3C5E`, texte blanc, border-radius 4px, padding 14px 28px |
| **Secondaire** | Contour `#1A3C5E`, texte bleu, fond transparent |
| **Accent CTA Devis** | Fond `#E87722`, texte blanc — toujours visible |
| **États** | Hover (assombri 10%), Focus (anneau visible), Disabled (opacité 0.5) |

#### Cards

```
box-shadow: 0 2px 12px rgba(0,0,0,0.08)
border-radius: 8px
hover: translateY(-4px) + ombre accrue
```

#### Formulaires

- Labels toujours visibles (pas de placeholders seuls)
- États d'erreur en rouge `#DC2626` avec message explicite
- Champs obligatoires marqués par astérisque `*`

### 6.4 Iconographie

- **Bibliothèque :** Lucide Icons ou Heroicons (open source)
- **Style :** Outline pour interface, filled pour statuts/indicateurs
- **Tailles :** 24px (interface) · 48px (cards services) · 64px (sections vedettes)

### 6.5 Images & Médias

- Photos réelles de chantiers et d'équipes TechServ Congo (pas de stock photos)
- **Format :** WebP prioritaire avec fallback JPEG
- **Compression :** max 200 Ko par image + lazy loading obligatoire
- **Ratios :** 16:9 (hero, articles) · 1:1 (portraits équipe) · 4:3 (cards)
- **Alt text :** obligatoire pour chaque image (accessibilité & SEO)

---

## 7. Fonctionnalités Transversales

### 7.1 Header & Navigation

- **Topbar :** téléphone principal, email, réseaux sociaux
- Navigation sticky avec logo, liens et CTA « Demander un devis »
- Mega-menu sur Services avec aperçu des sous-services
- Indicateur de page active (underline ou couleur)
- Mobile : menu hamburger avec animation fluide

### 7.2 Footer

- 4 colonnes : Notre groupe · Services · Informations · Contact & Réseaux
- Logo + tagline
- Coordonnées complètes avec icônes
- Mentions légales · Politique de confidentialité · Plan du site
- Copyright dynamique avec année en cours

### 7.3 Bouton d'action flottant

- **Bouton WhatsApp** flottant en bas à droite (toutes les pages)
- Numéro pré-rempli avec message type : *« Bonjour, je souhaite un devis pour… »*

### 7.4 SEO on-page

- Balises `<title>` et `<meta description>` uniques par page
- Open Graph + Twitter Card
- Schema.org : `LocalBusiness`, `Service`, `BreadcrumbList`, `FAQPage`
- Sitemap XML auto-généré
- `robots.txt` configuré
- URLs propres : `/services/electricite/`, `/realisations/nom-projet/`

### 7.5 Analytics & Tracking

- **Google Analytics 4** avec objectifs de conversion
- **Google Tag Manager** pour centraliser les tags
- Suivi des clics CTA (boutons devis, téléphone, WhatsApp)
- Heatmaps via Microsoft Clarity (outil gratuit)

### 7.6 Accessibilité

- Conformité WCAG 2.1 niveau AA
- Contraste texte/fond minimum 4.5:1
- Navigation au clavier complète
- Attributs ARIA sur composants interactifs
- Textes alternatifs sur toutes les images

---

## 8. Exigences Techniques

### 8.1 Stack technologique recommandée

| Couche | Technologie | Justification |
|---|---|---|
| CMS | WordPress 6.x + Elementor Pro | Gestion facile, large écosystème |
| Hébergement | VPS Linux (LWS, Infomaniak ou OVH) | Latence optimisée Afrique centrale |
| CDN | Cloudflare (plan gratuit ou Pro) | Accélération globale, protection DDoS |
| SSL | Let's Encrypt | HTTPS obligatoire |
| Formulaires | Contact Form 7 ou WPForms | Validation, anti-spam, email |
| Optimisation images | Imagify ou ShortPixel | Compression automatique WebP |
| SEO | Rank Math SEO | Meta, schema.org, sitemap |
| Cache | WP Rocket ou LiteSpeed Cache | Performance, Core Web Vitals |
| Sécurité | Wordfence Security | Firewall, protection intrusions |

### 8.2 Performance cible (Core Web Vitals)

| Métrique | Cible |
|---|---|
| Lighthouse Score | 90+ (Performance, Accessibilité, SEO) |
| Largest Contentful Paint (LCP) | < 2.5 secondes |
| Interaction to Next Paint (INP) | < 100 ms |
| Cumulative Layout Shift (CLS) | < 0.1 |
| Time To First Byte (TTFB) | < 600 ms |

### 8.3 Compatibilité

- **Navigateurs :** Chrome, Firefox, Safari, Edge (2 dernières versions)
- **Mobile :** Android 8+ (Chrome), iOS 14+ (Safari)
- **Résolutions testées :** 320px · 768px · 1024px · 1440px+

### 8.4 Sécurité

- HTTPS partout, redirection automatique HTTP → HTTPS
- En-têtes de sécurité : CSP, HSTS, X-Frame-Options
- Protection formulaires : reCAPTCHA v3 ou Honeypot
- Sauvegardes quotidiennes automatiques (rétention 30 jours)
- Mises à jour WordPress & plugins : procédure mensuelle documentée

---

## 9. Contenu & SEO

### 9.1 Stratégie de contenu

Trois piliers :

1. **Contenu institutionnel** — pages fixes (services, équipe, certifications), mise à jour trimestrielle
2. **Contenu éditorial** — articles de blog, minimum 2 publications par mois
3. **Contenu commercial** — fiches projets enrichies après chaque réalisation majeure

### 9.2 Mots-clés SEO prioritaires

| Mot-clé cible | Volume estimé | Priorité |
|---|---|---|
| entreprise électricité Brazzaville | Moyen | 🔴 Haute |
| maintenance industrielle Congo | Faible–Moyen | 🔴 Haute |
| climatisation Pointe-Noire | Moyen | 🔴 Haute |
| entreprise BTP Congo-Brazzaville | Faible–Moyen | 🟡 Moyenne |
| services techniques entreprise Congo | Faible | 🟡 Moyenne |
| devis électricité Brazzaville | Faible | 🔴 Haute (conversion) |

### 9.3 Plan de contenu initial (lancement)

- **Page d'accueil :** ~800 mots optimisés, H1 unique, meta description 155 caractères
- **6 fiches services :** 600–1000 mots chacune, FAQ intégrée (5 questions min.)
- **Page À propos :** ~600 mots, incluant historique et valeurs
- **5 études de cas / réalisations** avec photos et résultats chiffrés
- **4 articles de blog** pré-publiés au lancement (guides pratiques, conseils d'entretien)

---

## 10. Livrables & Planning

### 10.1 Phases du projet

| Phase | Nom | Activités principales | Durée |
|---|---|---|---|
| 1 | Discovery & Stratégie | Audit site existant · Personas · Architecture · Benchmark concurrents | 2 semaines |
| 2 | Design UI/UX | Wireframes · Maquettes Figma · Prototype interactif · Validation client | 4 semaines |
| 3 | Développement | Intégration CMS · Développement front · Formulaires · Optimisation | 6 semaines |
| 4 | Contenu & SEO | Rédaction des pages · Import contenu · Configuration SEO · Médias | 3 semaines |
| 5 | Tests & Recette | QA multi-appareils · Tests performance · Corrections · Validation finale | 2 semaines |
| 6 | Lancement & Suivi | Mise en production · Formation CMS · Monitoring · Rapport 30 jours | 1 semaine + suivi |

> **Durée totale estimée : 18 semaines (4,5 mois)**

### 10.2 Livrables attendus

- [ ] PRD validé et signé (ce document)
- [ ] Wireframes de toutes les pages principales (Figma)
- [ ] Maquettes UI haute-fidélité (desktop + mobile)
- [ ] Prototype interactif cliquable
- [ ] Site développé et intégré sous CMS
- [ ] Guide de style (Design System documenté)
- [ ] Formation équipe CMS (2h)
- [ ] Documentation technique (hébergement, plugins, sauvegardes)
- [ ] Rapport SEO initial post-lancement

### 10.3 Équipe projet

| Rôle | Responsabilités | Côté client |
|---|---|---|
| Chef de projet | Coordination, planning, communication | Décisionnaire principal, validation |
| UX/UI Designer | Wireframes, maquettes, Design System | Validation design |
| Développeur WordPress | Intégration, plugins, performance | Accès hébergement |
| Rédacteur SEO | Textes pages, articles blog | Validation contenu métier |
| Référent technique TechServ | Validation contenu, fourniture médias | Photos, logos, textes bruts |

---

*— Fin du document PRD — TechServ Congo v1.0 — Avril 2026 —*
