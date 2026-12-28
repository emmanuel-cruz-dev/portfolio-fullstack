import type { Tables, TablesInsert, TablesUpdate } from "@/types";
import type { Translatable, TranslatableList } from "@/shared";

export type ExperienceRaw = Omit<
  Tables<"experience">,
  "description" | "responsibilities" | "highlights" | "challenges"
> & {
  description: Translatable;
  responsibilities: TranslatableList;
  highlights: TranslatableList;
  challenges: TranslatableList;
};

export type Experience = Omit<
  ExperienceRaw,
  "description" | "responsibilities" | "highlights" | "challenges"
> & {
  description: string;
  responsibilities: string[];
  highlights: string[];
  challenges: string[];
};

export type ExperienceInsert = TablesInsert<"experience">;
export type ExperienceUpdate = TablesUpdate<"experience">;
