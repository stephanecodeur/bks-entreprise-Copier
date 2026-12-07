
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Building2,
  CarFront,
  BriefcaseBusiness,
  Headset,
  CheckCircle2,
  UserRound,
  KeyRound,
  MessageCircle,
  Sparkles,
} from "lucide-react";

export default function EspaceClientPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Veuillez renseigner votre adresse e-mail et votre mot de passe.");
      return;
    }

    setMessage(
      "L'interface est prête. La connexion réelle sera activée après la mise en place du système d'authentification."
    );
  };

  return (
    <main className="min-h-screen bg-[#F5F6F8] text-[#071936]">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#071936]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D99B26]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">

          <div className="text-white">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D99B26]/40 bg-white/5 px-4 py-2 text-sm text-[#E8B64F]">
              <Sparkles size={16} />
              Votre espace personnel BKS
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Bienvenue dans votre
              <span className="mt-2 block text-[#D99B26]">
                espace client.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-white/70 md:text-lg">
              Retrouvez vos demandes, suivez vos dossiers et échangez
              facilement avec notre équipe. BKS ENTREPRISE vous accompagne
              à chaque étape.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D99B26]/15 text-[#D99B26]">
                  <ShieldCheck size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Accès sécurisé</p>
                  <p className="text-xs text-white/50">Espace personnel</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D99B26]/15 text-[#D99B26]">
                  <Headset size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Assistance dédiée</p>
                  <p className="text-xs text-white/50">Équipe à votre écoute</p>
                </div>
              </div>
            </div>
          </div>

          {/* FORMULAIRE DE CONNEXION */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white/20 bg-white p-7 shadow-2xl md:p-9">

              <div className="mb-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#071936] text-[#D99B26] shadow-lg">
                  <UserRound size={30} />
                </div>

                <h2 className="text-2xl font-bold text-[#071936]">
                  Connexion
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Accédez à votre compte BKS ENTREPRISE
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#071936]">
                    Adresse e-mail
                  </label>

                  <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-[#D99B26] focus-within:bg-white">
                    <Mail size={19} className="text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="exemple@email.com"
                      className="w-full bg-transparent px-3 py-4 text-sm outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#071936]">
                    Mot de passe
                  </label>

                  <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-[#D99B26] focus-within:bg-white">
                    <LockKeyhole size={19} className="text-gray-400" />

                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Votre mot de passe"
                      className="w-full bg-transparent px-3 py-4 text-sm outline-none"
                      required
                    />

                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-gray-400 transition hover:text-[#D99B26]"
                      aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                    >
                      {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm">
                  <label className="flex cursor-pointer items-center gap-2 text-gray-600">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-4 w-4 accent-[#D99B26]"
                    />
                    Se souvenir de moi
                  </label>

                  <Link
                    href="/contact"
                    className="font-semibold text-[#B77B13] hover:underline"
                  >
                    Mot de passe oublié ?
                  </Link>
                </div>

                {message && (
                  <div className="rounded-xl border border-[#D99B26]/30 bg-[#D99B26]/10 p-3 text-sm leading-6 text-[#071936]">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#071936] px-6 py-4 font-semibold text-white shadow-lg transition hover:bg-[#102D53]"
                >
                  Se connecter
                  <ArrowRight size={19} />
                </button>
              </form>

              <div className="my-7 flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-xs text-gray-400">OU</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              <p className="text-center text-sm text-gray-600">
                Vous n'avez pas encore de compte ?
              </p>

              <Link
                href="/contact"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#D99B26] px-5 py-3.5 font-semibold text-[#071936] transition hover:bg-[#D99B26] hover:text-white"
              >
                Demander la création d'un compte
                <ArrowRight size={17} />
              </Link>

              <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400">
                <ShieldCheck size={15} />
                Votre espace personnel BKS ENTREPRISE
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES ACCESSIBLES */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B77B13]">
            Nos services
          </span>

          <h2 className="mt-3 text-3xl font-bold text-[#071936] md:text-4xl">
            Un seul espace, plusieurs services
          </h2>

          <p className="mt-4 leading-7 text-gray-500">
            Retrouvez les différents domaines d'intervention de BKS
            ENTREPRISE et bénéficiez d'un accompagnement adapté à vos besoins.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              icon: Building2,
              title: "Immobilier",
              description: "Vos projets immobiliers et demandes de logements.",
              href: "/immobilier",
            },
            {
              icon: CarFront,
              title: "Automobile",
              description: "Nos prestations et accompagnements automobiles.",
              href: "/automobile",
            },
            {
              icon: BriefcaseBusiness,
              title: "Recrutement",
              description: "Vos démarches et opportunités professionnelles.",
              href: "/recrutement",
            },
            {
              icon: Headset,
              title: "Assistance",
              description: "Une équipe disponible pour répondre à vos besoins.",
              href: "/contact",
            },
          ].map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D99B26]/50 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071936] text-[#D99B26] transition group-hover:bg-[#D99B26] group-hover:text-[#071936]">
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold text-[#071936]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#B77B13]">
                  Découvrir
                  <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* AVANTAGES */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-10">

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B77B13]">
              Pourquoi choisir BKS ?
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#071936] md:text-4xl">
              Votre satisfaction au cœur de nos priorités.
            </h2>

            <p className="mt-5 leading-8 text-gray-500">
              Nous mettons notre savoir-faire et notre disponibilité à
              votre service afin de vous offrir une expérience simple,
              transparente et professionnelle.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Un accompagnement personnalisé",
                "Une équipe à votre écoute",
                "Des services adaptés à vos besoins",
                "Un interlocuteur pour vos différentes demandes",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-[#D99B26]"
                  />
                  <span className="font-medium text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl bg-[#071936] p-9 text-white md:p-12">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#D99B26]/15 blur-2xl" />

            <div className="relative">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D99B26] text-[#071936]">
                <KeyRound size={30} />
              </div>

              <h3 className="text-2xl font-bold md:text-3xl">
                Besoin d'un accompagnement ?
              </h3>

              <p className="mt-4 leading-7 text-white/65">
                Notre équipe est disponible pour vous orienter et vous
                accompagner dans vos différents projets.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#D99B26] px-6 py-4 font-bold text-[#071936] transition hover:bg-white"
              >
                Contacter BKS
                <ArrowRight size={19} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT WHATSAPP */}
      <section className="bg-[#F5F6F8] px-6 py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-7 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:flex-row md:p-10">
          <div>
            <span className="text-sm font-semibold text-[#B77B13]">
              BESOIN D'AIDE ?
            </span>

            <h2 className="mt-2 text-2xl font-bold text-[#071936]">
              Parlons de votre projet.
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Contactez directement notre équipe pour obtenir des informations.
            </p>
          </div>

          <a
            href="https://wa.me/2250707070707?text=Bonjour%20BKS%20ENTREPRISE%2C%20je%20souhaite%20obtenir%20des%20informations."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#071936] px-6 py-4 font-semibold text-white transition hover:bg-[#D99B26] hover:text-[#071936]"
          >
            <MessageCircle size={21} />
            Écrire sur WhatsApp
          </a>
        </div>
      </section>

    </main>
  );
}
