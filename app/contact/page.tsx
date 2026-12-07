
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CarFront,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Users,
} from "lucide-react";

// IMPORTANT : remplace ce numéro par le véritable numéro WhatsApp de BKS.
// Format international sans +, sans espace et sans tiret.
const WHATSAPP_NUMBER = "2250707070707";

const contactInfo = [
  {
    icon: Phone,
    title: "Téléphone",
    value: "+225 07 07 07 07 07",
    description: "Contactez directement notre équipe.",
  },
  {
    icon: Mail,
    title: "Adresse e-mail",
    value: "contact@bksentreprise.ci",
    description: "Écrivez-nous pour vos demandes.",
  },
  {
    icon: MapPin,
    title: "Localisation",
    value: "Abidjan, Côte d'Ivoire",
    description: "Nous sommes à votre écoute.",
  },
  {
    icon: Clock3,
    title: "Disponibilité",
    value: "Sur demande",
    description: "Contactez-nous pour connaître nos horaires.",
  },
];

const departments = [
  {
    icon: Building2,
    name: "Immobilier",
    description: "Achat, vente, location et gestion immobilière.",
    href: "/immobilier",
  },
  {
    icon: CarFront,
    name: "Automobile",
    description: "Vente, achat et location de véhicules.",
    href: "/automobile",
  },
  {
    icon: Users,
    name: "Recrutement",
    description: "Candidatures et opportunités professionnelles.",
    href: "/recrutement",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Demande générale",
    message: "",
  });

  const whatsappMessage = `Bonjour BKS ENTREPRISE,

Je souhaite vous contacter.

Nom : ${form.name}
E-mail : ${form.email}
Téléphone : ${form.phone}
Objet : ${form.subject}

Message :
${form.message}`;

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      return;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const directWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Bonjour BKS ENTREPRISE, je souhaite obtenir des renseignements sur vos services."
  )}`;

  return (
    <main className="overflow-hidden bg-white text-[#071936]">

      {/* HERO */}
      <section className="relative flex min-h-[540px] items-center bg-[#071936]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=90')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071936]/95 via-[#071936]/80 to-[#071936]/30" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-[#D99B26]" />
              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#E8B64F]">
                BKS ENTREPRISE · CONTACT
              </span>
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
              Parlons de
              <br />
              <span className="text-[#D99B26]">votre projet.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              Une question, un besoin ou un projet à concrétiser ?
              Notre équipe est disponible pour vous écouter,
              vous renseigner et vous accompagner.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#25D366] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#1DA851]"
              >
                <MessageCircle size={20} />
                Écrire sur WhatsApp
                <ArrowRight size={18} />
              </a>

              <a
                href="#formulaire"
                className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D99B26] hover:bg-white/10"
              >
                Envoyer une demande
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden bg-[#D99B26] px-10 py-7 text-[#071936] md:block">
          <p className="text-xs font-bold uppercase tracking-[0.2em]">
            Nous sommes à votre écoute
          </p>
          <p className="mt-1 text-2xl font-bold">CONTACT BKS</p>
        </div>
      </section>

      {/* COORDONNEES */}
      <section className="px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Nos coordonnées
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Comment nous joindre ?
            </h2>

            <p className="mt-5 leading-7 text-gray-500">
              Retrouvez ici les différents moyens de contacter
              BKS ENTREPRISE pour toutes vos demandes.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center bg-[#071936] text-[#D99B26] transition group-hover:bg-[#D99B26] group-hover:text-[#071936]">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-6 font-bold text-[#071936]">
                    {item.title}
                  </h3>

                  <p className="mt-3 break-words font-semibold text-[#D99B26]">
                    {item.value}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORMULAIRE */}
      <section id="formulaire" className="bg-[#F7F8FA] px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* TEXTE GAUCHE */}
          <div className="flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Écrivez-nous
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight text-[#071936] sm:text-5xl">
              Votre demande
              <br />
              <span className="text-[#D99B26]">nous intéresse.</span>
            </h2>

            <p className="mt-7 leading-8 text-gray-600">
              Remplissez le formulaire avec vos informations et votre
              message. En cliquant sur le bouton d'envoi, WhatsApp
              s'ouvrira avec votre message déjà préparé.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "Présentez clairement votre besoin.",
                "Indiquez un numéro auquel vous joindre.",
                "Vérifiez votre message avant de l'envoyer.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-[#D99B26]"
                  />
                  <span className="text-sm text-gray-600">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 border-l-4 border-[#D99B26] bg-[#071936] p-7 text-white">
              <MessageCircle size={28} className="text-[#25D366]" />
              <h3 className="mt-4 text-xl font-bold">
                Besoin d'une réponse rapide ?
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/65">
                Contactez directement notre équipe sur WhatsApp.
              </p>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-bold text-[#25D366] hover:text-white"
              >
                Ouvrir WhatsApp <ArrowRight size={17} />
              </a>
            </div>
          </div>

          {/* FORMULAIRE DROIT */}
          <div className="bg-white p-7 shadow-xl sm:p-10">
            <div className="mb-8 border-b border-gray-100 pb-6">
              <h3 className="text-2xl font-bold text-[#071936]">
                Envoyez-nous un message
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Les champs marqués d'un * sont obligatoires.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#071936]">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className="w-full border border-gray-200 bg-[#FAFAFA] px-4 py-4 text-sm outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/15"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#071936]">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+225 07 XX XX XX XX"
                    className="w-full border border-gray-200 bg-[#FAFAFA] px-4 py-4 text-sm outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/15"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#071936]">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="exemple@email.com"
                  className="w-full border border-gray-200 bg-[#FAFAFA] px-4 py-4 text-sm outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/15"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#071936]">
                  Objet de votre demande *
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 bg-[#FAFAFA] px-4 py-4 text-sm outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/15"
                >
                  <option>Demande générale</option>
                  <option>Demande immobilière</option>
                  <option>Demande automobile</option>
                  <option>Recrutement / Candidature</option>
                  <option>Services graphiques et bureautique</option>
                  <option>Partenariat professionnel</option>
                  <option>Autre demande</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#071936]">
                  Votre message *
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Expliquez-nous votre besoin ou votre projet..."
                  className="w-full resize-y border border-gray-200 bg-[#FAFAFA] px-4 py-4 text-sm outline-none transition focus:border-[#D99B26] focus:ring-2 focus:ring-[#D99B26]/15"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-[#25D366] px-7 py-5 text-sm font-bold text-white transition hover:bg-[#1DA851]"
              >
                <MessageCircle size={20} />
                Envoyer ma demande sur WhatsApp
                <ArrowRight size={18} />
              </button>

              <p className="text-center text-xs leading-6 text-gray-400">
                Vous serez redirigé vers WhatsApp pour vérifier et envoyer
                votre message. L'envoi final se fait depuis WhatsApp.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* NOS SERVICES */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D99B26]">
              Nos domaines d'activité
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[#071936] sm:text-5xl">
              Comment pouvons-nous vous aider ?
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {departments.map((department) => {
              const Icon = department.icon;

              return (
                <Link
                  key={department.name}
                  href={department.href}
                  className="group border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center bg-[#071936] text-[#D99B26] transition group-hover:bg-[#D99B26] group-hover:text-[#071936]">
                    <Icon size={29} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold">
                    {department.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {department.description}
                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-bold text-[#D99B26]">
                    Découvrir <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* LOCALISATION */}
      <section className="bg-[#071936] px-6 py-20 text-white lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div>
            <div className="flex items-center gap-3 text-[#D99B26]">
              <MapPin size={22} />
              <span className="text-xs font-bold uppercase tracking-[0.3em]">
                Notre présence
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">
              BKS ENTREPRISE à Abidjan
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-white/60">
              Pour toute demande d'information, notre équipe est à votre
              disposition. Contactez-nous pour organiser vos échanges.
            </p>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Abidjan+Cote+d%27Ivoire"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 border border-[#D99B26] px-7 py-5 font-bold text-[#D99B26] transition hover:bg-[#D99B26] hover:text-[#071936]"
          >
            <MapPin size={19} />
            Voir Abidjan sur la carte
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="bg-[#D99B26] px-6 py-16 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-3xl font-bold text-[#071936] sm:text-4xl">
              Parlons directement sur WhatsApp.
            </h2>
            <p className="mt-3 text-[#071936]/75">
              BKS ENTREPRISE est à votre écoute pour concrétiser vos projets.
            </p>
          </div>

          <a
            href={directWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-3 bg-[#071936] px-8 py-5 font-bold text-white transition hover:bg-white hover:text-[#071936]"
          >
            <MessageCircle size={21} />
            Discuter sur WhatsApp
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
