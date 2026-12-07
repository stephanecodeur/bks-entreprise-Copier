
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CarFront,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  KeyRound,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const vehicles = [
  {
    name: "Berline de prestige",
    category: "BERLINE",
    description:
      "Un véhicule élégant qui associe confort, raffinement et performance.",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
    location: "Abidjan, Côte d'Ivoire",
  },
  {
    name: "SUV haut de gamme",
    category: "SUV",
    description:
      "Un design imposant et un espace intérieur pensé pour votre confort.",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
    location: "Abidjan, Côte d'Ivoire",
  },
  {
    name: "Coupé sportif",
    category: "SPORT",
    description:
      "Une silhouette dynamique et une expérience de conduite distinctive.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
    location: "Abidjan, Côte d'Ivoire",
  },
];

const services = [
  {
    icon: CarFront,
    title: "Vente et achat",
    description:
      "Nous vous accompagnons dans votre recherche et vos démarches d'achat ou de vente de véhicules.",
  },
  {
    icon: KeyRound,
    title: "Location de véhicules",
    description:
      "Des solutions de location adaptées à vos déplacements personnels et professionnels.",
  },
  {
    icon: ClipboardCheck,
    title: "Accompagnement",
    description:
      "Un accompagnement dans vos démarches et la recherche d'un véhicule adapté à vos besoins.",
  },
];

const commitments = [
  {
    icon: ShieldCheck,
    title: "Confiance",
    text: "Un accompagnement attentif et une relation transparente.",
  },
  {
    icon: BadgeCheck,
    title: "Sérieux",
    text: "Une attention particulière portée à chaque demande.",
  },
  {
    icon: Sparkles,
    title: "Qualité",
    text: "Une expérience orientée vers votre satisfaction.",
  },
  {
    icon: Gauge,
    title: "Réactivité",
    text: "Une équipe disponible pour vous accompagner.",
  },
];

export default function AutomobilePage() {
  return (
    <main className="overflow-hidden bg-white text-[#071936]">

      {/* HERO */}
      <section className="relative flex min-h-[650px] items-center bg-[#071936]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=90')",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071936]/95 via-[#071936]/75 to-[#071936]/20" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#D99B26]" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#E8B64F]">
                BKS ENTREPRISE · AUTOMOBILE
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              L'excellence
              <br />
              <span className="text-[#D99B26]">sur chaque route.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Découvrez l'univers automobile de BKS ENTREPRISE.
              Nous vous accompagnons dans vos projets d'achat,
              de vente et de location de véhicules.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-[#D99B26] px-7 py-4 text-sm font-bold text-[#071936] transition hover:bg-white"
              >
                Découvrir nos solutions
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#vehicules"
                className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D99B26] hover:bg-white/10"
              >
                Explorer les véhicules
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden bg-[#D99B26] px-10 py-7 text-[#071936] md:block">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">
            Votre mobilité, notre priorité
          </p>
          <p className="mt-1 text-2xl font-bold">BKS AUTOMOBILE</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div
              className="h-[430px] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1200&q=85')",
              }}
            />
            <div className="absolute -bottom-7 -right-5 hidden border-r-4 border-[#D99B26] bg-[#071936] p-8 text-white shadow-xl sm:block">
              <p className="text-3xl font-bold text-[#D99B26]">BKS</p>
              <p className="mt-2 text-sm tracking-widest">
                MOBILITÉ · QUALITÉ · CONFIANCE
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Notre univers automobile
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#071936] sm:text-5xl">
              Bien plus qu'un véhicule,
              <br />
              <span className="text-[#D99B26]">une expérience.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              Chez BKS ENTREPRISE, nous plaçons vos besoins au centre
              de nos solutions automobiles. Nous souhaitons rendre
              vos démarches plus simples grâce à un accompagnement
              adapté à votre projet.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Que vous recherchiez un véhicule pour vos déplacements
              quotidiens, vos activités professionnelles ou un besoin
              ponctuel, notre équipe est à votre écoute.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Un accompagnement adapté à votre besoin",
                "Des solutions pour particuliers et professionnels",
                "Une relation basée sur la confiance",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 text-[#D99B26]"
                  />
                  <span className="text-sm font-medium text-[#071936]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 bg-[#071936] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#D99B26] hover:text-[#071936]"
            >
              Échanger avec notre équipe
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Nos prestations
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Nos solutions automobiles
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              Des services conçus pour répondre à vos besoins
              de mobilité et vous accompagner dans vos projets.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="group border border-gray-100 bg-white p-9 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center bg-[#071936] text-[#D99B26] transition group-hover:bg-[#D99B26] group-hover:text-[#071936]">
                    <Icon size={30} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[#071936]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {service.description}
                  </p>

                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#D99B26]"
                  >
                    En savoir plus <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* VEHICULES */}
      <section id="vehicules" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
                Notre sélection
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
                Un univers de possibilités
              </h2>

              <p className="mt-4 text-gray-500">
                Découvrez quelques catégories de véhicules illustrant
                notre offre automobile.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 font-bold text-[#071936] transition hover:text-[#D99B26]"
            >
              Faire une demande <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
              <article
                key={vehicle.name}
                className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${vehicle.image}')`,
                    }}
                  />

                  <span className="absolute left-5 top-5 bg-[#D99B26] px-4 py-2 text-[10px] font-bold tracking-widest text-[#071936]">
                    {vehicle.category}
                  </span>
                </div>

                <div className="p-7">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} className="text-[#D99B26]" />
                    {vehicle.location}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#071936]">
                    {vehicle.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {vehicle.description}
                  </p>

                  <div className="mt-6 border-t border-gray-100 pt-5">
                    <Link
                      href="/contact"
                      className="inline-flex w-full items-center justify-between bg-[#071936] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#D99B26] hover:text-[#071936]"
                    >
                      Demander des informations
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            Visuels illustratifs. Les véhicules affichés ne constituent
            pas des annonces de disponibilité ou de prix.
          </p>
        </div>
      </section>

      {/* ENGAGEMENTS */}
      <section className="bg-[#071936] px-6 py-24 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Nos engagements
            </span>

            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              Votre satisfaction, notre priorité
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center border border-[#D99B26]/50 text-[#D99B26]">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden bg-[#D99B26] px-6 py-20 lg:px-10">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border-[50px] border-[#071936]/5" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#071936]/70">
              Donnons vie à votre projet
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Votre prochain véhicule vous attend.
            </h2>

            <p className="mt-5 leading-7 text-[#071936]/75">
              Contactez BKS ENTREPRISE et échangeons sur votre besoin automobile.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-[#071936] px-8 py-5 font-bold text-white transition hover:bg-white hover:text-[#071936]"
          >
            <Phone size={19} />
            Nous contacter
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
