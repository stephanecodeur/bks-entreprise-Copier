
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Home,
  KeyRound,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";

const properties = [
  {
    title: "Villa contemporaine de standing",
    location: "Cocody, Abidjan",
    type: "VILLA",
    price: "Sur demande",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
    description:
      "Une architecture moderne, des espaces généreux et un cadre de vie exceptionnel.",
  },
  {
    title: "Résidence élégante et moderne",
    location: "Riviera, Abidjan",
    type: "APPARTEMENT",
    price: "Sur demande",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description:
      "Un intérieur raffiné avec des finitions soignées et un confort optimal.",
  },
  {
    title: "Maison familiale avec jardin",
    location: "Angré, Abidjan",
    type: "MAISON",
    price: "Sur demande",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    description:
      "Un espace chaleureux et fonctionnel pensé pour votre bien-être.",
  },
];

const services = [
  {
    icon: Home,
    title: "Vente immobilière",
    description:
      "Nous vous accompagnons dans la recherche et l'acquisition de votre futur bien immobilier.",
  },
  {
    icon: KeyRound,
    title: "Location immobilière",
    description:
      "Trouvez un logement ou un espace professionnel adapté à vos besoins.",
  },
  {
    icon: Building2,
    title: "Gestion immobilière",
    description:
      "Bénéficiez d'un accompagnement dans la gestion et le suivi de vos biens.",
  },
];

export default function ImmobilierPage() {
  return (
    <main className="overflow-hidden bg-white text-[#071936]">

      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center bg-[#071936]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071936]/95 via-[#071936]/75 to-[#071936]/20" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#D99B26]" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#E8B64F]">
                BKS ENTREPRISE · IMMOBILIER
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              Trouvez le lieu
              <br />
              <span className="text-[#D99B26]">qui vous ressemble.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Votre projet immobilier mérite un accompagnement de confiance.
              BKS ENTREPRISE vous accompagne dans vos projets de vente,
              d'achat et de location en Côte d'Ivoire.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-[#D99B26] px-7 py-4 text-sm font-bold text-[#071936] transition hover:bg-white"
              >
                Parlons de votre projet
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <a
                href="#biens"
                className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D99B26] hover:bg-white/10"
              >
                Découvrir nos biens
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden bg-[#D99B26] px-10 py-7 text-[#071936] md:block">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">
            Votre partenaire immobilier
          </p>
          <p className="mt-1 text-2xl font-bold">BKS ENTREPRISE</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              L'immobilier autrement
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#071936] sm:text-5xl">
              Votre projet,
              <br />
              <span className="text-[#D99B26]">notre engagement.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              Chez BKS ENTREPRISE, nous savons que chaque projet immobilier
              représente une étape importante. C'est pourquoi nous mettons
              notre disponibilité et notre sens du service à votre disposition.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Que vous souhaitiez acheter, vendre, louer ou faire gérer un bien,
              notre objectif est de vous proposer un accompagnement sérieux,
              transparent et adapté à vos attentes.
            </p>

            <Link
              href="/a-propos"
              className="mt-8 inline-flex items-center gap-3 font-bold text-[#071936] transition hover:text-[#D99B26]"
            >
              En savoir plus sur BKS
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div
              className="h-[420px] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85')",
              }}
            />
            <div className="absolute -bottom-7 -left-5 hidden border-l-4 border-[#D99B26] bg-[#071936] p-8 text-white shadow-xl sm:block">
              <p className="text-3xl font-bold text-[#D99B26]">BKS</p>
              <p className="mt-2 text-sm tracking-widest">
                CONFIANCE · QUALITÉ · ENGAGEMENT
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NOS SERVICES */}
      <section className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Nos prestations
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Des solutions pour chaque projet
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Des services immobiliers pensés pour vous accompagner à chaque
              étape de votre parcours.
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
                    Nous contacter <ArrowRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BIENS IMMOBILIERS */}
      <section id="biens" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
                Notre sélection
              </span>
              <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
                Découvrez nos biens
              </h2>
              <p className="mt-4 text-gray-500">
                Quelques exemples de biens qui illustrent notre univers immobilier.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 font-bold text-[#071936] hover:text-[#D99B26]"
            >
              Trouver mon bien <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <article
                key={property.title}
                className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <div
                    className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url('${property.image}')`,
                    }}
                  />
                  <span className="absolute left-5 top-5 bg-[#D99B26] px-4 py-2 text-[10px] font-bold tracking-widest text-[#071936]">
                    {property.type}
                  </span>
                </div>

                <div className="p-7">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} className="text-[#D99B26]" />
                    {property.location}
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#071936]">
                    {property.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {property.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <div>
                      <p className="text-xs text-gray-400">Prix</p>
                      <p className="mt-1 font-bold text-[#D99B26]">
                        {property.price}
                      </p>
                    </div>

                    <Link
                      href="/contact"
                      className="flex h-11 w-11 items-center justify-center bg-[#071936] text-white transition hover:bg-[#D99B26] hover:text-[#071936]"
                      aria-label={`Demander des informations sur ${property.title}`}
                    >
                      <ArrowRight size={19} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            Visuels illustratifs : les biens présentés sont des exemples de présentation,
            et non des annonces immobilières vérifiées.
          </p>
        </div>
      </section>

      {/* NOS ENGAGEMENTS */}
      <section className="bg-[#071936] px-6 py-24 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Pourquoi BKS ?
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              La confiance au cœur de nos engagements
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Fiabilité",
                text: "Un accompagnement sérieux à chaque étape.",
              },
              {
                icon: CheckCircle2,
                title: "Transparence",
                text: "Des échanges clairs et un suivi attentif.",
              },
              {
                icon: Star,
                title: "Excellence",
                text: "Une attention particulière à la qualité du service.",
              },
              {
                icon: Building2,
                title: "Proximité",
                text: "Une équipe à l'écoute de vos besoins.",
              },
            ].map((item) => {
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
              Votre prochain projet commence ici
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Parlons de votre projet immobilier.
            </h2>
            <p className="mt-5 leading-7 text-[#071936]/75">
              Faites confiance à BKS ENTREPRISE pour vous accompagner dans
              votre prochaine étape.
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
