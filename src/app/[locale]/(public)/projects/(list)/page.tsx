import { setRequestLocale } from "next-intl/server";

import { redirect } from "@/i18n/navigation";
import { ProjectGrid } from "@/features/projects";
import { getFilteredProject } from "@/features/projects/services";
import { getPageMetadata } from "@/lib";
import type { Locale } from "@/shared";
import type { Enums } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return getPageMetadata({
    locale: locale,
    namespace: "projects",
  });
}

async function ProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { locale } = await params;
  const rawSearchParams = await searchParams;

  setRequestLocale(locale);

  const search =
    typeof rawSearchParams.q === "string" ? rawSearchParams.q : undefined;
  const type =
    typeof rawSearchParams.type === "string"
      ? (rawSearchParams.type as Enums<"project_type">)
      : undefined;
  const area =
    typeof rawSearchParams.area === "string"
      ? (rawSearchParams.area as Enums<"project_area">)
      : undefined;
  const featured = rawSearchParams.featured === "true" || undefined;
  const parsedPage =
    typeof rawSearchParams.page === "string"
      ? parseInt(rawSearchParams.page, 10)
      : 1;

  const page = Number.isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;

  const { data, totalPages } = await getFilteredProject(locale as Locale, {
    type,
    area,
    featured,
    search,
    page: isNaN(parsedPage) ? 1 : parsedPage,
  });

  if (totalPages > 0 && page > totalPages) {
    redirect({
      href: {
        pathname: "/projects",
        query: {
          ...(search && { q: search }),
          ...(type && { type }),
          ...(area && { area }),
          ...(featured && { featured: "true" }),
          page: totalPages,
        },
      },
      locale,
    });
  }

  return <ProjectGrid project={data} totalPages={totalPages} />;
}

export default ProjectPage;
