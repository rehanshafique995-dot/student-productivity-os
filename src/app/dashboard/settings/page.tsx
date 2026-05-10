import { PageHeader } from "@/components/core/page-header";
import { StatCard } from "@/components/core/stat-card";
import { SettingsForm } from "@/components/settings/settings-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getOrCreateStudentProfile } from "@/lib/auth/student-profile";
import { getInitialSettingsActionState } from "@/lib/settings/validation";

export default async function SettingsPage() {
  const profile = await getOrCreateStudentProfile();
  const profileCompletion = getProfileCompletion(profile);

  return (
    <div className="space-y-8">
      <PageHeader
        description="Manage your student profile, academic defaults, and appearance preferences."
        eyebrow="Preferences"
        title="Settings"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          description="Saved appearance mode."
          title="Theme"
          value={formatThemePreference(profile.themePreference)}
        />
        <StatCard
          description="Used as your academic default."
          title="Semester"
          value={profile.defaultSemester ?? "Not set"}
        />
        <StatCard
          description="Optional school context."
          title="University"
          value={profile.university ? "Saved" : "Not set"}
        />
        <StatCard
          description="Profile and academic fields completed."
          title="Profile State"
          tone={profileCompletion >= 75 ? "success" : "warning"}
          value={`${profileCompletion}%`}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <SettingsForm initialState={getInitialSettingsActionState(profile)} />

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Information</CardTitle>
              <p className="text-sm leading-6 text-muted-foreground">
                Sign-in details are managed by your authentication provider.
              </p>
            </CardHeader>
            <CardContent className="space-y-3">
              <AccountFact label="Email" value={profile.email ?? "Unavailable"} />
              <AccountFact label="Account ID" value={profile.clerkUserId} />
              <AccountFact
                label="Profile Updated"
                value={formatDateTime(profile.updatedAt)}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>What This Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-muted-foreground">
              <p>
                Profile and academic info personalize this app only. It does not
                change your login identity.
              </p>
              <p>
                Theme preference is stored locally in your browser by the theme
                system and saved in your student profile for consistency.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

function AccountFact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-border bg-accent/55 p-3">
      <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1 break-all text-sm font-semibold text-foreground">
        {value}
      </p>
    </div>
  );
}

function getProfileCompletion(profile: Awaited<ReturnType<typeof getOrCreateStudentProfile>>) {
  const fields = [
    profile.fullName,
    profile.university,
    profile.degree,
    profile.defaultSemester
  ];
  const completedFields = fields.filter(Boolean).length;

  return Math.round((completedFields / fields.length) * 100);
}

function formatThemePreference(value: string) {
  if (value === "LIGHT") {
    return "Light";
  }

  if (value === "DARK") {
    return "Dark";
  }

  return "System";
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(value));
}
