import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { SocialLinksItem } from "@/shared";
import { Separator, SpinningText } from "@/components";

export function Footer() {
  const t = useTranslations("shared.footer");

  const FOOTER_LINKS = [
    { label: t("home"), href: "/" },
    { label: t("education"), href: "/education" },
    { label: t("experience"), href: "/experience" },
    { label: t("projects"), href: "/projects" },
    { label: t("contact"), href: "/contact" },
  ];

  return (
    <footer className="border-t border-border/50 bg-background overflow-x-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5 py-8">
          <div className="flex flex-col gap-4 lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-semibold w-fit transition-opacity hover:opacity-80"
            >
              <span className="w-7 h-4.5">
                <Image
                  src="/e-logo.avif"
                  alt="Emmanuel Cruz Logo"
                  width={28}
                  height={18}
                  className="object-contain dark:hidden"
                  priority
                />
                <Image
                  src="/e-logo-white.avif"
                  alt="Emmanuel Cruz Logo"
                  width={28}
                  height={18}
                  className="object-contain hidden dark:block"
                  priority
                />
              </span>
              <span>Emmanuel Cruz</span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-104">
              {t("description")}
            </p>

            <SocialLinksItem />
          </div>

          <div className="lg:col-span-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {t("title1")}
            </p>
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3">
              {FOOTER_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:mr-2 group-hover:w-3" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:block lg:col-span-1">
            <article className="h-full flex justify-center">
              <SpinningText>{t("spinningText")}</SpinningText>
            </article>
          </div>
        </div>

        <Separator />

        <div className="flex items-center justify-center py-6">
          <p className="text-xs text-muted-foreground">{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
