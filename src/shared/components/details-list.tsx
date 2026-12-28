import { LucideIcon } from "lucide-react";

interface DetailsListProps {
  title: string;
  content: string[];
  Icon: LucideIcon;
}

export function DetailsList({ title, content, Icon }: DetailsListProps) {
  return (
    <section className="space-y-4">
      <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight">
        <span className="p-2 rounded-lg bg-brand-accent/10">
          <Icon className="h-5 w-5 text-sky-700 dark:text-brand-accent" />
        </span>
        {title}
      </h2>
      <ul className="space-y-3 pl-4">
        {content.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 text-muted-foreground leading-relaxed"
          >
            <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-sky-700 dark:bg-brand-accent shrink-0" />
            <p>{item}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
