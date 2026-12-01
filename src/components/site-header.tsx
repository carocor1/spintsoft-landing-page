import Link from "next/link";
import Image from "next/image";
import { SendIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEnglish = locale === "en";
  const home = isEnglish ? "/en" : "/";
  const section = (spanish: string, english: string) => `${home}#${isEnglish ? english : spanish}`;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl shadow-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 lg:px-8">
        <Link href={home} className="flex items-center gap-1 font-bold tracking-tight text-foreground group">
          <Image
            src="/resources/logo-spintsoft.png"
            alt={isEnglish ? "Spintsoft logo" : "Logo de Spintsoft"}
            width={52}
            height={52}
            className="size-[52px] object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
          <div className="flex flex-col">
            <span className="text-lg leading-tight font-extrabold text-foreground tracking-tight">
              Spint<span className="text-[#f08a4b]">soft</span>
            </span>
            <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest -mt-0.5">
              {isEnglish ? "Custom Software" : "Software a Medida"}
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a href={section("demos", "work")} className="transition-colors hover:text-foreground">
            {isEnglish ? "Demos" : "Demos"}
          </a>
          <a href={section("sintomas", "workflow-review")} className="transition-colors hover:text-foreground">
            {isEnglish ? "Why custom software?" : "¿Por qué un sistema?"}
          </a>
          <a href={section("soluciones", "services")} className="transition-colors hover:text-foreground">
            {isEnglish ? "Services" : "Soluciones"}
          </a>
          <a href={section("nosotros", "about")} className="transition-colors hover:text-foreground">
            {isEnglish ? "About us" : "Quiénes Somos"}
          </a>
          <a href={section("contacto", "contact")} className="transition-colors hover:text-foreground">
            {isEnglish ? "Contact" : "Contacto"}
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href={isEnglish ? "/" : "/en"} lang={isEnglish ? "es" : "en"} className="rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-muted-foreground hover:text-foreground" aria-label={isEnglish ? "Switch to Spanish" : "View site in English"}>
            {isEnglish ? "ES" : "EN"}
          </Link>
          <ThemeToggle />
          <Button size="sm" className="rounded-full bg-[#577590] hover:bg-[#435b71] text-white shadow-sm" asChild>
            <a href={section("contacto", "contact")}>
              <SendIcon className="size-3.5 mr-1" />
              {isEnglish ? "Get in touch" : "Escribinos"}
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
