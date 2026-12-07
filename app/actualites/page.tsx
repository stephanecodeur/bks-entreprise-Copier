
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Newspaper,
  Search,
  Tag,
  TrendingUp,
  Building2,
  CarFront,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

const categories = [
  "Toutes",
  "Entreprise",
  "Immobilier",
  "Automobile",
  "Recrutement",
];

const articles = [
  {
    category: "Entreprise",
    date: "Actualité BKS",
    title: "BKS ENTREPRISE : une vision multiservices au service de vos projets",
    description:
      "Découvrez notre vision, nos domaines d'intervention et notre engagement à accompagner particuliers et professionnels.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    readTime: "5 min de lecture",
    featured: true,
  },
  {
    category: "Immobilier",
    date: "Conseils immobiliers",
    title: "Les points essentiels à vérifier avant de louer un logement",
    description:
      "Quelques conseils pratiques pour mieux préparer votre projet de location et faire un choix adapté à vos besoins.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    readTime: "4 min de lecture",
  },
  {
    category: "Automobile",
    date: "Conseils automobiles",
    title: "Comment bien préparer son projet d'achat automobile ?",
    description:
      "Budget, utilisation et critères de sélection : les éléments à considérer avant de choisir votre prochain véhicule.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
    readTime: "4 min de lecture",
  },
  {
    category: "Recrutement",
    date: "Carrières",
    title: "Les qualités qui font la différence dans le monde professionnel",
    description:
      "Découvrez pourquoi le savoir-être, la motivation et l'adaptabilité sont des atouts importants dans une carrière.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
    readTime: "3 min de lecture",
  },
  {
    category: "Entreprise",
    date: "Conseils professionnels",
    title: "L'importance d'un accompagnement professionnel de qualité",
    description:
      "Un accompagnement adapté peut faciliter la réalisation de vos projets et vous aider à prendre les bonnes décisions.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=85",
    readTime: "5 min de lecture",
  },
  {
    category: "Immobilier",
    date: "Conseils immobiliers",
    title: "Achat immobilier : comment définir ses priorités ?",
    description:
      "Emplacement, budget, surface et environnement : organisez vos critères pour mieux orienter votre recherche.",
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
    readTime: "4 min de lecture",
  },
];

const domains = [
  {
    icon: Building2,
    title: "Immobilier",
    description: "Nos conseils et informations autour de l'immobilier.",
    href: "/immobilier",
  },
  {
    icon: CarFront,
    title: "Automobile",
    description: "Les actualités et conseils liés à la mobilité.",
    href: "/automobile",
  },
  {
    icon: Users,
    title: "Recrutement",
    description: "Les informations concernant les talents et les carrières.",
    href: "/recrutement",
  },
  {
    icon: BriefcaseBusiness,
    title: "Entreprise",
    description: "Découvrez la vie et les activités de BKS ENTREPRISE.",
    href: "/a-propos",
  },
];

export default function ActualitesPage() {
  return (
    <main className="overflow-hidden bg-white text-[#071936]">

      {/* HERO */}
      <section className="relative flex min-h-[540px] items-center bg-[#071936]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071936]/95 via-[#071936]/80 to-[#071936]/30" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#D99B26]" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#E8B64F]">
                BKS ENTREPRISE · ACTUALITÉS
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              L'information
              <br />
              <span className="text-[#D99B26]">au cœur de nos activités.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Retrouvez les nouvelles de BKS ENTREPRISE, nos conseils,
              nos informations et les actualités de nos différents secteurs
              d'activité.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#articles"
                className="group inline-flex items-center gap-3 bg-[#D99B26] px-7 py-4 text-sm font-bold text-[#071936] transition hover:bg-white"
              >
                Explorer les actualités
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D99B26] hover:bg-white/10"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden bg-[#D99B26] px-10 py-7 text-[#071936] md:block">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">
            Le magazine BKS
          </p>
          <p className="mt-1 text-2xl font-bold">INFORMER · INSPIRER</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Le journal BKS
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#071936] sm:text-5xl">
              Découvrez ce qui
              <br />
              <span className="text-[#D99B26]">fait notre actualité.</span>
            </h2>
          </div>

          <p className="max-w-lg leading-8 text-gray-500">
            Un espace dédié aux informations, aux conseils et aux sujets
            qui font vivre nos différents domaines d'activité.
          </p>
        </div>
      </section>

      {/* ARTICLE A LA UNE */}
      <section className="px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#D99B26]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#071936]">
              À la une
            </span>
          </div>

          <article className="grid overflow-hidden bg-[#071936] lg:grid-cols-2">
            <div className="relative min-h-[320px] overflow-hidden lg:min-h-[480px]">
              <img
                src={articles[0].image}
                alt="Espace de travail professionnel"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
              />
              <span className="absolute left-6 top-6 bg-[#D99B26] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#071936]">
                À la une
              </span>
            </div>

            <div className="flex flex-col justify-center p-8 text-white sm:p-12 lg:p-16">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
                <Tag size={15} />
                {articles[0].category}
              </div>

              <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
                {articles[0].title}
              </h2>

              <p className="mt-6 leading-8 text-white/65">
                {articles[0].description}
              </p>

              <div className="mt-8 flex items-center gap-2 text-xs text-white/45">
                <Newspaper size={15} />
                {articles[0].date}
                <span className="mx-2">•</span>
                <Clock3 size={15} />
                {articles[0].readTime}
              </div>

              <Link
                href="/a-propos"
                className="mt-9 inline-flex w-fit items-center gap-3 bg-[#D99B26] px-7 py-4 text-sm font-bold text-[#071936] transition hover:bg-white"
              >
                Découvrir BKS
                <ArrowRight size={18} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* ARTICLES */}
      <section id="articles" className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
                Nos publications
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
                Dernières actualités
              </h2>

              <p className="mt-4 text-gray-500">
                Explorez nos conseils et nos différents sujets d'intérêt.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-[#D99B26]">
              <TrendingUp size={19} />
              Le journal BKS
            </div>
          </div>

          <div className="mb-10 flex flex-wrap gap-3">
            {categories.map((category, index) => (
              <a
                key={category}
                href={
                  index === 0
                    ? "#articles"
                    : `#${category.toLowerCase()}`
                }
                className={`border px-5 py-3 text-xs font-bold transition ${
                  index === 0
                    ? "border-[#071936] bg-[#071936] text-white"
                    : "border-gray-200 bg-white text-gray-500 hover:border-[#D99B26] hover:text-[#071936]"
                }`}
              >
                {category}
              </a>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(1).map((article, index) => (
              <article
                key={article.title}
                id={article.category.toLowerCase()}
                className="group overflow-hidden border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-5 top-5 bg-[#D99B26] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#071936]">
                    {article.category}
                  </span>
                </div>

                <div className="p-7">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <CalendarDays size={15} className="text-[#D99B26]" />
                    {article.date}
                  </div>

                  <h3 className="mt-5 text-xl font-bold leading-snug text-[#071936] transition group-hover:text-[#B77D16]">
                    {article.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {article.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="flex items-center gap-2 text-xs text-gray-400">
                      <Clock3 size={14} />
                      {article.readTime}
                    </span>

                    <Link
                      href="/contact"
                      aria-label={`Demander des informations sur : ${article.title}`}
                      className="flex h-10 w-10 items-center justify-center bg-[#071936] text-white transition hover:bg-[#D99B26] hover:text-[#071936]"
                    >
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            Les publications présentées sont des exemples éditoriaux.
            Elles ne correspondent pas nécessairement à des événements réels de BKS.
          </p>
        </div>
      </section>

      {/* DOMAINES */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Nos domaines
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Toute l'actualité de BKS
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Retrouvez nos différents univers et découvrez les services
              qui correspondent à vos besoins.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {domains.map((domain) => {
              const Icon = domain.icon;

              return (
                <Link
                  key={domain.title}
                  href={domain.href}
                  className="group border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:border-[#D99B26] hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center bg-[#071936] text-[#D99B26] transition group-hover:bg-[#D99B26] group-hover:text-[#071936]">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-[#071936]">
                    {domain.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {domain.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#D99B26]">
                    Explorer <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* NEWSLETTER / CONTACT */}
      <section className="relative overflow-hidden bg-[#071936] px-6 py-24 text-white lg:px-10">
        <div className="absolute -right-24 -top-28 h-96 w-96 rounded-full border-[50px] border-white/5" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Restons en contact
            </span>

            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
              Une question sur nos activités ?
            </h2>

            <p className="mt-5 leading-8 text-white/60">
              Notre équipe reste à votre disposition pour vous renseigner
              sur BKS ENTREPRISE et ses différents services.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 bg-[#D99B26] px-8 py-5 font-bold text-[#071936] transition hover:bg-white"
          >
            Nous contacter
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
