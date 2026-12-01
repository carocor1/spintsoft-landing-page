import Link from "next/link";
import Image from "next/image";
import { MailIcon, ShieldCheckIcon } from "lucide-react";
import { SiInstagram, SiWhatsapp } from "react-icons/si";

import { siteConfig } from "@/lib/site-config";

export function SiteFooter({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEnglish = locale === "en";
  const home = isEnglish ? "/en" : "/";
  const section = (spanish: string, english: string) => `${home}#${isEnglish ? english : spanish}`;
  return (
    <footer className="border-t border-border/60 bg-muted/20 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.6fr_1fr_1.4fr] lg:px-8">
        <div>
          <Link href={home} className="flex items-center gap-2.5 font-bold tracking-tight text-foreground">
            <Image
              src="/resources/logo-spintsoft.png"
              alt={isEnglish ? "Spintsoft logo" : "Logo de Spintsoft"}
              width={40}
              height={40}
              className="size-10 object-contain"
            />
            <span className="text-lg font-extrabold">
              Spint<span className="text-[#f08a4b]">soft</span>
            </span>
          </Link>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground leading-relaxed">
            {isEnglish ? "We build custom software and management tools to help organizations streamline their work." : "Desarrollamos software a medida y sistemas de gestión para transformar y automatizar organizaciones."}
          </p>
          <p className="mt-4 text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <ShieldCheckIcon className="size-4 text-[#577590]" />
            {isEnglish ? "Software built around your needs" : "Software para tu negocio"}
          </p>
        </div>

        <nav aria-label={isEnglish ? "Navigation" : "Navegación"}>
          <h4 className="text-sm font-bold text-foreground">{isEnglish ? "Navigation" : "Navegación"}</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <a href={section("demos", "work")} className="transition-colors hover:text-foreground">
                {isEnglish ? "Project demos" : "Demos de Sistemas"}
              </a>
            </li>
            <li>
              <a href={section("sintomas", "workflow-review")} className="transition-colors hover:text-foreground">
                {isEnglish ? "Why custom software?" : "¿Por qué un sistema?"}
              </a>
            </li>
            <li>
              <a href={section("soluciones", "services")} className="transition-colors hover:text-foreground">
                {isEnglish ? "Services" : "Soluciones"}
              </a>
            </li>
            <li>
              <a href={section("nosotros", "about")} className="transition-colors hover:text-foreground">
                {isEnglish ? "About us" : "Quiénes Somos"}
              </a>
            </li>
            <li>
              <a href={section("contacto", "contact")} className="transition-colors hover:text-foreground">
                {isEnglish ? "Contact" : "Contacto"}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h4 className="text-sm font-bold text-foreground">{isEnglish ? "Get in touch" : "Canales Oficiales"}</h4>
          <p className="mt-4 text-sm text-muted-foreground">
            {isEnglish ? "Email us or follow our work:" : "Escribinos o seguinos en nuestras redes:"}
          </p>
          <div className="mt-3 flex flex-col gap-2.5">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 px-4 py-2 text-xs font-semibold text-[#25D366] shadow-xs hover:bg-[#25D366]/20 hover:border-[#25D366] transition-colors w-fit"
            >
              <SiWhatsapp className="size-4" />
              +54 9 3385 44-2387
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#577590]/30 bg-[#577590]/10 px-4 py-2 text-xs font-semibold text-[#577590] shadow-xs hover:bg-[#577590]/20 hover:border-[#577590] transition-colors w-fit"
            >
              <MailIcon className="size-4 text-[#577590]" />
              {siteConfig.email}
            </a>

            <a
              href="https://instagram.com/spintsoft"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#f08a4b]/30 bg-[#f08a4b]/10 px-4 py-2 text-xs font-semibold text-[#f08a4b] shadow-xs hover:bg-[#f08a4b]/20 hover:border-[#f08a4b] transition-colors w-fit"
            >
              <SiInstagram className="size-4 text-[#f08a4b]" />
              @spintsoft
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-border/50 px-4 pt-6 text-xs text-muted-foreground md:flex-row lg:px-8">
        <span>© {new Date().getFullYear()} Spintsoft. {isEnglish ? "All rights reserved." : "Todos los derechos reservados."}</span>
        <span>{isEnglish ? "Villa María, Córdoba, Argentina · Custom software" : "Villa María, Córdoba · Software a Medida"}</span>
      </div>
    </footer>
  );
}
