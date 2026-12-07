
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CarFront,
  Users,
  Palette,
  Printer,
  BriefcaseBusiness,
  ShieldCheck,
  Headset,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const services = [
  {
    title: "Immobilier",
    description:
      "Nous vous accompagnons dans vos projets immobiliers : achat, vente, location et recherche de biens adaptés à vos besoins.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    icon: Building2,
    features: ["Achat et vente", "Location", "Conseil immobilier"],
    link: "/immobilier",
  },
  {
    title: "Automobile",
    description:
      "Découvrez nos solutions automobiles pour trouver le véhicule idéal, avec un accompagnement personnalisé.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
    icon: CarFront,
    features: ["Vente de véhicules", "Location", "Accompagnement"],
    link: "/automobile",
  },
  {
    title: "Recrutement",
    description:
      "Nous aidons les entreprises à trouver les profils adaptés et accompagnons les candidats dans leur carrière.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85",
    icon: Users,
    features: ["Recherche de talents", "Sélection", "Emploi"],
    link: "/recrutement",
  },
  {
    title: "Services graphiques",
    description:
      "Donnez vie à vos idées grâce à des créations graphiques professionnelles adaptées à votre identité.",
    image:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=85",
    icon: Palette,
    features: ["Création graphique", "Communication visuelle", "Supports publicitaires"],
    link: "/contact",
  },
  {
    title: "Bureautique",
    description:
      "Profitez de solutions bureautiques efficaces pour vos travaux administratifs, documents et impressions.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85",
    icon: Printer,
    features: ["Impression", "Traitement de documents", "Assistance bureautique"],
    link: "/contact",
  },
  {
    title: "Autres services",
    description:
      "Une gamme de prestations complémentaires pensée pour répondre à vos besoins personnels et professionnels.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=85",
    icon: BriefcaseBusiness,
    features: ["Conseil", "Accompagnement", "Solutions sur mesure"],
    link: "/contact",
  },
];

const advantages = [
  {
    icon: ShieldCheck,
    title: "Fiabilité",
    description: "Des prestations sérieuses et un accompagnement de qualité.",
  },
  {
    icon: Users,
    title: "Proximité",
    description: "Une équipe attentive à vos besoins et à vos attentes.",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    description: "Un engagement permanent pour votre satisfaction.",
  },
  {
    icon: Headset,
    title: "Accompagnement",
    description: "Nous restons à vos côtés à chaque étape de votre projet.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-[#071936]">

      {/* HERO */}
      <section
        className="relative flex min-h-[340px] items-center overflow-hidden bg-[#071936] bg-cover bg-center md:min-h-[420px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#071936]/95 via-[#071936]/80 to-[#071936]/35" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#071936]/50 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:px-12 lg:px-16">

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D99B26]/50 bg-[#D99B26]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8B64D]">
            <Sparkles size={15} />
            BKS ENTREPRISE
          </span>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white md:text-6xl">
            Nos <span className="text-[#D99B26]">services</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-200 md:text-lg">
            Des solutions complètes, un accompagnement de confiance
            et une expertise au service de tous vos projets.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/80">
            <Link href="/" className="transition hover:text-[#D99B26]">
              Accueil
            </Link>
            <span className="text-[#D99B26]">/</span>
            <span className="font-medium text-[#D99B26]">Services</span>
          </div>
        </div>

        {/* Décoration */}
        <div className="absolute bottom-0 right-0 h-1.5 w-1/3 bg-[#D99B26]" />
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">

          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D99B26]">
            Notre expertise
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
            Des solutions adaptées
            <br />
            <span className="text-[#D99B26]">à vos ambitions</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#D99B26]" />

          <p className="mt-6 leading-8 text-gray-600">
            BKS ENTREPRISE est votre partenaire de confiance pour
            différents domaines d'activité. Nous mettons notre expertise,
            notre professionnalisme et notre engagement à votre disposition
            afin de vous proposer des solutions adaptées à chaque besoin.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F7F9FC] px-6 py-16 md:px-12 lg:px-16">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D99B26]">
                Nos domaines d'activité
              </span>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Découvrez nos prestations
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-gray-600 md:text-base">
              Une diversité de services pour les particuliers,
              les professionnels et les entreprises.
            </p>
          </div>

          {/* Grille de services */}
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#071936]/10"
                >

                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">

                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071936]/80 via-transparent to-transparent" />

                    {/* Numéro */}
                    <span className="absolute left-4 top-4 rounded-lg bg-[#071936]/80 px-3 py-1 text-xs font-semibold text-[#D99B26] backdrop-blur">
                      0{index + 1}
                    </span>

                    {/* Icône */}
                    <div className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D99B26]/40 bg-[#D99B26] text-[#071936] shadow-lg">
                      <Icon size={23} />
                    </div>
                  </div>

                  {/* Contenu */}
                  <div className="p-6">

                    <h3 className="text-xl font-bold transition group-hover:text-[#B77A0B]">
                      {service.title}
                    </h3>

                    <p className="mt-3 min-h-[80px] text-sm leading-7 text-gray-600">
                      {service.description}
                    </p>

                    {/* Prestations */}
                    <ul className="mt-4 space-y-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <CheckCircle2
                            size={16}
                            className="shrink-0 text-[#D99B26]"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Bouton */}
                    <Link
                      href={service.link}
                      className="mt-6 inline-flex items-center gap-2 border-t border-gray-100 pt-4 text-sm font-bold text-[#071936] transition hover:text-[#D99B26]"
                    >
                      En savoir plus
                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </Link>

                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* NOS ENGAGEMENTS */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-12 lg:px-16">

        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D99B26]">
            Pourquoi nous choisir ?
          </span>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Nos engagements envers vous
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#D99B26]" />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {advantages.map((advantage) => {
            const Icon = advantage.icon;

            return (
              <div
                key={advantage.title}
                className="rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-sm transition hover:border-[#D99B26]/40 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071936] text-[#D99B26]">
                  <Icon size={26} />
                </div>

                <h3 className="mt-5 text-lg font-bold">
                  {advantage.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {advantage.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#071936] px-6 py-16 md:px-12 lg:px-16">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#D99B26]/10" />
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#D99B26]/10" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">

          <div className="max-w-2xl">

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D99B26]">
              Parlons de votre projet
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-4xl">
              Besoin d'un service ?
              <br />
              <span className="text-[#D99B26]">
                Nous sommes à votre écoute.
              </span>
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-gray-300">
              Contactez notre équipe pour bénéficier de conseils,
              d'informations ou d'un accompagnement personnalisé.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D99B26] px-7 py-4 font-bold text-[#071936] transition hover:bg-[#F0BB52] hover:shadow-lg"
          >
            Contactez-nous
            <ArrowRight size={20} />
          </Link>

        </div>
      </section>

    </main>
  );
}
