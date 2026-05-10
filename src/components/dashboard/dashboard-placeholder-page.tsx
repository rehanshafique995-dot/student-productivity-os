import { DashboardCard } from "@/components/core/dashboard-card";
import { EmptyState } from "@/components/core/empty-state";
import { PageHeader } from "@/components/core/page-header";
import { SectionHeader } from "@/components/core/section-header";
import { StatCard } from "@/components/core/stat-card";
import { Button } from "@/components/ui/button";

type PlaceholderStat = {
  title: string;
  value: string;
  description: string;
  trend?: string;
  tone?: "default" | "success" | "warning" | "danger";
};

type DashboardPlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryActionLabel: string;
  secondaryActionLabel?: string;
  stats: PlaceholderStat[];
  previewTitle: string;
  previewDescription: string;
  checklist: string[];
  emptyTitle: string;
  emptyDescription: string;
  emptyActionLabel: string;
};

export function DashboardPlaceholderPage({
  eyebrow,
  title,
  description,
  primaryActionLabel,
  secondaryActionLabel = "View Docs",
  stats,
  previewTitle,
  previewDescription,
  checklist,
  emptyTitle,
  emptyDescription,
  emptyActionLabel
}: DashboardPlaceholderPageProps) {
  return (
    <div className="space-y-8">
      <PageHeader
        actions={
          <>
            <Button variant="outline">{secondaryActionLabel}</Button>
            <Button>{primaryActionLabel}</Button>
          </>
        }
        description={description}
        eyebrow={eyebrow}
        title={title}
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            description={stat.description}
            key={stat.title}
            title={stat.title}
            tone={stat.tone}
            trend={stat.trend}
            value={stat.value}
          />
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
        <DashboardCard
          accent="primary"
          action={<Button size="sm">Preview Structure</Button>}
          description={previewDescription}
          interactive
          title={previewTitle}
        >
          <div className="space-y-4">
            <SectionHeader
              description="This section is intentionally static until feature logic is wired in."
              title="Ready For Next Build Step"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {checklist.map((item) => (
                <div
                  className="rounded-[16px] border border-border bg-accent/55 p-4"
                  key={item}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                      <svg
                        aria-hidden="true"
                        className="size-3.5"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="m5.75 12.5 4 4 8.5-9"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>
                    <p className="text-sm leading-6 text-foreground">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DashboardCard>

        <EmptyState
          action={<Button>{emptyActionLabel}</Button>}
          description={emptyDescription}
          title={emptyTitle}
        />
      </section>
    </div>
  );
}
