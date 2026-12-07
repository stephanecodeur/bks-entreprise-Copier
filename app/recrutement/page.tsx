
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  GraduationCap,
  Handshake,
  MapPin,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";

const advantages = [
  {
    icon: GraduationCap,
    title: "Développement des compétences",
    description:
      "Valorisez vos talents et développez votre expérience professionnelle.",
  },
  {
    icon: Handshake,
    title: "Accompagnement",
    description:
      "Bénéficiez d'un accompagnement adapté à votre parcours et à vos ambitions.",
  },
  {
    icon: Users,
    title: "Opportunités",
    description:
      "Découvrez des possibilités professionnelles correspondant à votre profil.",
  },
  {
    icon: ShieldCheck,
    title: "Professionnalisme",
    description:
      "Une approche sérieuse et transparente dans le processus de recrutement.",
  },
];

const steps = [
  {
    number: "01",
    title: "Consultez les opportunités",
    description:
      "Découvrez les offres et identifiez celles qui correspondent à votre profil.",
  },
  {
    number: "02",
    title: "Soumettez votre candidature",
    description:
      "Présentez votre parcours, vos compétences et votre motivation.",
  },
  {
    number: "03",
    title: "Étude du dossier",
    description:
      "Votre candidature est examinée selon les critères du poste.",
  },
  {
    number: "04",
    title: "Échange avec notre équipe",
    description:
      "Si votre profil est retenu, nous vous contacterons pour la suite.",
  },
];

const opportunities = [
  {
    title: "Assistant administratif",
    department: "Administration",
    contract: "Selon le besoin",
    location: "Abidjan",
    description:
      "Participer au suivi administratif et à l'organisation des activités de l'entreprise.",
  },
  {
    title: "Commercial",
    department: "Développement commercial",
    contract: "Selon le besoin",
    location: "Abidjan",
    description:
      "Contribuer au développement des activités et à la relation avec les clients.",
  },
  {
    title: "Agent polyvalent",
    department: "Services généraux",
    contract: "Selon le besoin",
    location: "Abidjan",
    description:
      "Participer à différentes missions opérationnelles selon les besoins de l'entreprise.",
  },
];

export default function RecrutementPage() {
  return (
    <main className="overflow-hidden bg-white text-[#071936]">

      {/* HERO */}
      <section className="relative flex min-h-[620px] items-center bg-[#071936]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071936]/95 via-[#071936]/80 to-[#071936]/25" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#D99B26]" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#E8B64F]">
                BKS ENTREPRISE · RECRUTEMENT
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              Votre talent,
              <br />
              <span className="text-[#D99B26]">notre ambition.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Vous êtes à la recherche d'une nouvelle opportunité
              professionnelle ? Découvrez notre univers et explorez
              les possibilités de collaboration avec BKS ENTREPRISE.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#opportunites"
                className="group inline-flex items-center gap-3 bg-[#D99B26] px-7 py-4 text-sm font-bold text-[#071936] transition hover:bg-white"
              >
                Voir les opportunités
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
            Construisons ensemble
          </p>
          <p className="mt-1 text-2xl font-bold">VOTRE AVENIR</p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Rejoindre BKS
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#071936] sm:text-5xl">
              Les talents font
              <br />
              <span className="text-[#D99B26]">la différence.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              Chez BKS ENTREPRISE, nous considérons les compétences,
              l'engagement et le potentiel humain comme des éléments
              essentiels à la réussite de nos activités.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              Nous souhaitons rencontrer des personnes motivées,
              professionnelles et désireuses de contribuer à des projets
              porteurs de valeur.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 font-bold text-[#071936] transition hover:text-[#D99B26]"
            >
              Échanger avec notre équipe
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div
              className="h-[420px] bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85')",
              }}
            />
            <div className="absolute -bottom-7 -left-5 hidden border-l-4 border-[#D99B26] bg-[#071936] p-8 text-white shadow-xl sm:block">
              <p className="text-3xl font-bold text-[#D99B26]">BKS</p>
              <p className="mt-2 text-sm tracking-widest">
                TALENT · ENGAGEMENT · AVENIR
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Notre vision
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Pourquoi rejoindre notre univers ?
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Nous accordons une place importante à la collaboration,
              à la compétence et à la qualité du travail.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center bg-[#071936] text-[#D99B26] transition group-hover:bg-[#D99B26] group-hover:text-[#071936]">
                    <Icon size={29} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-7 text-lg font-bold text-[#071936]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OPPORTUNITES */}
      <section id="opportunites" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
                Carrières et opportunités
              </span>

              <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
                Nos opportunités
              </h2>

              <p className="mt-4 max-w-xl text-gray-500">
                Consultez les exemples de postes présentés ci-dessous
                et contactez-nous pour connaître les besoins actuels.
              </p>
            </div>

            <div className="flex items-center gap-3 text-sm font-semibold text-[#D99B26]">
              <BriefcaseBusiness size={20} />
              Espace carrières BKS
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {opportunities.map((job) => (
              <article
                key={job.title}
                className="group flex flex-col border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center bg-[#071936] text-[#D99B26]">
                    <BriefcaseBusiness size={23} />
                  </div>
                  <span className="bg-[#D99B26]/10 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#9B6B12]">
                    Opportunité indicative
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#071936]">
                  {job.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-gray-500">
                  {job.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-gray-100 pt-5 text-sm text-gray-500">
                  <div className="flex items-center gap-3">
                    <BriefcaseBusiness size={16} className="text-[#D99B26]" />
                    {job.department}
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-[#D99B26]" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-[#D99B26]" />
                    {job.contract}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="mt-7 inline-flex items-center justify-between bg-[#071936] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#D99B26] hover:text-[#071936]"
                >
                  Se renseigner
                  <ArrowRight size={18} />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 border border-[#D99B26]/30 bg-[#FDFBF6] p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-bold text-[#071936]">
                  Vous ne trouvez pas le poste recherché ?
                </h3>
                <p className="mt-2 text-sm leading-7 text-gray-500">
                  Vous pouvez également nous transmettre une candidature spontanée.
                </p>
              </div>

              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-3 bg-[#D99B26] px-7 py-4 text-sm font-bold text-[#071936] transition hover:bg-[#071936] hover:text-white"
              >
                Candidature spontanée
                <Send size={17} />
              </Link>
            </div>
          </div>

          <p className="mt-7 text-center text-xs text-gray-400">
            Les postes présentés sont des exemples de présentation et ne constituent
            pas des offres d'emploi actuellement ouvertes ou confirmées.
          </p>
        </div>
      </section>

      {/* PROCESSUS */}
      <section className="bg-[#071936] px-6 py-24 text-white lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Comment postuler ?
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-5xl">
              Votre candidature en 4 étapes
            </h2>
            <p className="mt-5 leading-7 text-white/60">
              Un parcours simple pour nous faire découvrir votre profil.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <span className="text-5xl font-bold text-[#D99B26]">
                  {step.number}
                </span>
                <div className="mb-5 mt-5 h-[2px] w-12 bg-[#D99B26]" />
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden bg-[#D99B26] px-6 py-20 lg:px-10">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border-[50px] border-[#071936]/5" />

        <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#071936]/70">
              Le prochain talent, c'est peut-être vous
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Construisons votre avenir ensemble.
            </h2>
            <p className="mt-5 leading-7 text-[#071936]/75">
              Faites le premier pas et présentez votre profil à BKS ENTREPRISE.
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
