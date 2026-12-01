"use client";

import { useRef, useState } from "react";
import { CheckIcon, SendIcon, MailIcon, CopyIcon, CheckCheckIcon } from "lucide-react";
import { SiGmail } from "react-icons/si";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { confettiBurst } from "@/components/velora/confetti";
import { siteConfig } from "@/lib/site-config";

const paletteColors = ["#577590", "#f3ca40", "#f2a541", "#f08a4b", "#d78a76"];
const MINIMUM_FORM_TIME_MS = 3_000;
const MAX_LENGTHS = { name: 120, email: 254, subject: 160, message: 5_000 };

export function ContactForm({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEnglish = locale === "en";
  const formStartedAt = useRef<number | null>(null);
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState("");
  const [copied, setCopied] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const emailSubject = formData.subject || (isEnglish ? `Project inquiry from ${formData.name || "a client"}` : `Consulta de ${formData.name || "Cliente"} para Spintsoft`);
  const emailBody = isEnglish
    ? `Hello Spintsoft,\n\nMy name is: ${formData.name}\nMy contact email: ${formData.email}\n\nProject details:\n${formData.message}\n\nBest regards!`
    : `Hola Spintsoft,\n\nMi nombre es: ${formData.name}\nMi email de contacto: ${formData.email}\n\nDetalle de la consulta / proyecto:\n${formData.message}\n\nSaludos!`;

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    siteConfig.email
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  const mailtoUrl = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyBody = () => {
    navigator.clipboard.writeText(emailBody);
    setCopiedBody(true);
    setTimeout(() => setCopiedBody(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formValues = new FormData(form);
    const honeypot = String(formValues.get("website") ?? "").trim();

    // Bots often fill every field, including this one hidden from people.
    if (honeypot) return;

    if (
      formStartedAt.current === null ||
      Date.now() - formStartedAt.current < MINIMUM_FORM_TIME_MS
    ) {
      setFormError(isEnglish ? "Please wait a few seconds before submitting the form." : "Esperá unos segundos antes de enviar el formulario.");
      return;
    }

    const fields = new FormData(form);
    const normalizedData = {
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      subject: String(fields.get("subject") ?? "").trim(),
      message: String(fields.get("message") ?? "").trim(),
    };

    if (
      !normalizedData.name ||
      normalizedData.name.length > MAX_LENGTHS.name ||
      normalizedData.email.length > MAX_LENGTHS.email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedData.email) ||
      normalizedData.subject.length > MAX_LENGTHS.subject ||
      !normalizedData.message ||
      normalizedData.message.length > MAX_LENGTHS.message
    ) {
      setFormError(isEnglish ? "Please check the form. Some fields are empty or too long." : "Revisá los campos: hay datos vacíos o que superan el largo permitido.");
      return;
    }

    setFormData(normalizedData);
    setFormError("");

    // Trigger celebratory confetti with our brand colors
    confettiBurst({
      count: 100,
      colors: paletteColors,
    });

    setSent(true);

    // Automatically attempt to open Gmail web in a new tab
    try {
      window.open(gmailWebUrl, "_blank", "noopener,noreferrer");
    } catch {
      window.location.href = mailtoUrl;
    }
  };

  if (sent) {
    return (
      <div className="flex h-full min-h-80 flex-col items-center justify-center rounded-3xl border border-border/80 bg-card p-6 md:p-8 text-center shadow-lg">
        <span className="flex size-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 shadow-xs">
          <CheckIcon className="size-7" />
        </span>
        <h3 className="mt-4 text-xl font-bold text-foreground">{isEnglish ? "Your message is ready to send!" : "¡Tu mensaje está listo para enviar!"}</h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground leading-relaxed">
          {isEnglish ? "Choose how you’d like to send your message to " : "Elegí cómo preferís despacharlo hacia "}<strong className="text-foreground">{siteConfig.email}</strong>:
        </p>

        <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 w-full max-w-md">
          <Button
            className="w-full sm:w-auto rounded-full bg-red-600 hover:bg-red-700 text-white shadow-sm font-semibold text-xs"
            onClick={() => window.open(gmailWebUrl, "_blank", "noopener,noreferrer")}
          >
            <SiGmail className="size-4 mr-2" />
            {isEnglish ? "Open in Gmail" : "Abrir en Gmail Web"}
          </Button>

          <Button
            className="w-full sm:w-auto rounded-full bg-[#577590] hover:bg-[#435b71] text-white shadow-sm font-semibold text-xs"
            onClick={() => { window.location.href = mailtoUrl; }}
          >
            <MailIcon className="size-4 mr-2" />
            {isEnglish ? "Open email app" : "Abrir en App de Correo"}
          </Button>

          <Button
            variant="outline"
            className="w-full sm:w-auto rounded-full text-xs"
            onClick={handleCopyBody}
          >
            {copiedBody ? (
              <>
                <CheckCheckIcon className="size-3.5 mr-1.5 text-emerald-600" />
                {isEnglish ? "Message copied!" : "¡Mensaje Copiado!"}
              </>
            ) : (
              <>
                <CopyIcon className="size-3.5 mr-1.5" />
                {isEnglish ? "Copy message text" : "Copiar texto del mensaje"}
              </>
            )}
          </Button>
        </div>

        <Button
          variant="ghost"
          className="mt-6 rounded-full text-xs text-muted-foreground hover:text-foreground"
          onClick={() => {
            setSent(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
          }}
        >
          {isEnglish ? "Write another message" : "Escribir otra consulta"}
        </Button>
      </div>
    );
  }

  return (
    <form
      className="rounded-3xl border border-border/80 bg-card/90 p-6 md:p-8 shadow-xl backdrop-blur-sm"
      onSubmit={handleSubmit}
      onChange={() => setFormError("")}
    >
      <div
        aria-hidden="true"
        className="absolute -left-[10000px] top-auto size-px overflow-hidden"
      >
        <label htmlFor="website">{isEnglish ? "Leave this field blank" : "Dejá este campo vacío"}</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="mb-6 flex items-center justify-between border-b border-border/50 pb-4">
        <div>
          <h3 className="text-lg font-bold text-foreground">
            {isEnglish ? "Tell us what you need" : "Contanos qué necesitás"}
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isEnglish ? "You don’t need a fully defined project. Tell us what you’d like to improve and we’ll help you explore a solution." : "No hace falta que tengas el proyecto definido. Contanos qué problema querés resolver y nosotros te ayudamos a encontrar la solución."}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name" className="text-xs font-semibold text-foreground">
            {isEnglish ? "Name / Organization" : "Nombre y Apellido / Organización"}
          </Label>
          <Input
            id="name"
            name="name"
            placeholder={isEnglish ? "e.g. Alex Morgan" : "Ej: Martín Rodríguez"}
            required
            maxLength={MAX_LENGTHS.name}
            autoComplete="name"
            onFocus={() => {
              formStartedAt.current ??= Date.now();
            }}
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="rounded-xl"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email" className="text-xs font-semibold text-foreground">
            {isEnglish ? "Your email address" : "Tu Correo Electrónico"}
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder={isEnglish ? "alex@company.com" : "martin@empresa.com"}
            required
            maxLength={MAX_LENGTHS.email}
            autoComplete="email"
            onFocus={() => {
              formStartedAt.current ??= Date.now();
            }}
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="rounded-xl"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-2">
        <Label htmlFor="subject" className="text-xs font-semibold text-foreground">
          {isEnglish ? "What are you looking for?" : "¿Qué necesitás?"}
        </Label>
        <Input
          id="subject"
          name="subject"
          placeholder={isEnglish ? "e.g. A system to manage inventory and sales" : "Ej: Quiero un sistema para gestionar stock y ventas"}
          maxLength={MAX_LENGTHS.subject}
          onFocus={() => {
            formStartedAt.current ??= Date.now();
          }}
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="rounded-xl"
        />
      </div>

      <div className="mt-4 grid gap-2">
        <Label htmlFor="message" className="text-xs font-semibold text-foreground">
          {isEnglish ? "Tell us a little more" : "Contanos un poco más"}
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder={isEnglish ? "What challenge are you facing? How do you handle it today?" : "¿Qué problema tenés actualmente? ¿Cómo lo resolvés hoy?"}
          className="min-h-32 rounded-xl text-sm leading-relaxed"
          required
          maxLength={MAX_LENGTHS.message}
          onFocus={() => {
            formStartedAt.current ??= Date.now();
          }}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>

      {formError && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {formError}
        </p>
      )}

      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
        <Button
          type="submit"
          size="lg"
          className="w-full sm:flex-1 rounded-full bg-[#577590] hover:bg-[#435b71] text-white shadow-md font-semibold text-sm transition-transform active:scale-[0.98]"
        >
          <SendIcon className="size-4 mr-2" />
          {isEnglish ? "Open email draft" : "Enviar consulta"}
        </Button>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground border-t border-border/40 pt-3">
        <span>{isEnglish ? "Prefer to email us directly? " : "¿Preferís escribirnos directamente? "}<strong className="text-foreground">{siteConfig.email}</strong></span>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="hover:text-foreground underline transition-colors cursor-pointer flex items-center gap-1"
        >
          {copied ? (isEnglish ? "Copied!" : "¡Copiado!") : (isEnglish ? "Copy address" : "Copiar dirección")}
        </button>
      </div>
    </form>
  );
}
