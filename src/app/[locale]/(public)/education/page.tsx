import { setRequestLocale } from "next-intl/server";

import { redirect } from "@/i18n/navigation";
import { EducationGrid } from "@/features/education";
import { getFilteredEducation } from "@/features/education/services";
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
    namespace: "education",
  });
}

export default async function EducationPage({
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
      ? (rawSearchParams.type as Enums<"education_type">)
      : undefined;
  const area =
    typeof rawSearchParams.area === "string"
      ? (rawSearchParams.area as Enums<"education_area">)
      : undefined;
  const featured = rawSearchParams.featured === "true" || undefined;
  const parsedPage =
    typeof rawSearchParams.page === "string"
      ? parseInt(rawSearchParams.page, 10)
      : 1;

  const page = isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage;

  const { data, totalPages } = await getFilteredEducation(locale as Locale, {
    type,
    area,
    featured,
    search,
    page,
  });

  if (totalPages > 0 && page > totalPages) {
    redirect({
      href: {
        pathname: "/education",
        query: {
          page: totalPages,
          ...(search && { q: search }),
          ...(type && { type }),
          ...(area && { area }),
          ...(featured && { featured: "true" }),
        },
      },
      locale,
    });
  }

  return <EducationGrid education={data} totalPages={totalPages} />;
}
