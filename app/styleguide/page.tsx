import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  Input,
} from "@/components/ui";

export const metadata = {
  title: "Design system · Arabic",
};

/** A single colour-token preview. */
function Swatch({
  name,
  className,
  ring,
}: {
  name: string;
  className: string;
  ring?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={`rounded-token h-16 ${className} ${ring ? "border-border border" : ""}`}
      />
      <code className="text-muted text-xs">{name}</code>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-muted text-sm font-semibold tracking-wide uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleGuide() {
  return (
    <Container width="lg" className="flex flex-col gap-12 py-16">
      <header className="flex flex-col gap-2">
        <h1 className="text-ink text-3xl font-semibold tracking-tight">
          Design system
        </h1>
        <p className="text-muted">
          Every colour is a token in{" "}
          <code className="text-ink">app/globals.css</code>; every element below
          is a reusable component in{" "}
          <code className="text-ink">components/ui</code>. Change a token once
          and it updates everywhere.
        </p>
      </header>

      <Section title="Surfaces & text">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          <Swatch name="canvas" className="bg-canvas" ring />
          <Swatch name="surface" className="bg-surface" ring />
          <Swatch name="border" className="bg-border" />
          <Swatch name="ink" className="bg-ink" />
          <Swatch name="muted" className="bg-muted" />
        </div>
      </Section>

      <Section title="Primary · teal (focus)">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Swatch name="primary" className="bg-primary" />
          <Swatch name="primary-hover" className="bg-primary-hover" />
          <Swatch name="primary-subtle" className="bg-primary-subtle" />
        </div>
      </Section>

      <Section title="Secondary · orange (motivation)">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Swatch name="secondary" className="bg-secondary" />
          <Swatch name="secondary-hover" className="bg-secondary-hover" />
          <Swatch name="secondary-subtle" className="bg-secondary-subtle" />
        </div>
      </Section>

      <Section title="Feedback">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Swatch name="success" className="bg-success" />
          <Swatch name="error" className="bg-error" />
          <Swatch name="warning" className="bg-warning" />
          <Swatch name="info" className="bg-info" />
        </div>
      </Section>

      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section title="Badges (domains & review grades)">
        <div className="flex flex-wrap gap-3">
          <Badge tone="primary">Ṣarf</Badge>
          <Badge tone="secondary">Naḥw</Badge>
          <Badge tone="info">vocab</Badge>
          <Badge tone="neutral">neutral</Badge>
        </div>
        <div className="flex flex-wrap gap-3">
          <Badge tone="error">Again</Badge>
          <Badge tone="warning">Hard</Badge>
          <Badge tone="success">Good</Badge>
          <Badge tone="info">Easy</Badge>
        </div>
      </Section>

      <Section title="Input (typed active recall)">
        <div className="max-w-sm">
          <Input placeholder="Type the answer…" dir="rtl" lang="ar" />
        </div>
      </Section>

      <Section title="Card (sample review prompt)">
        <Card className="max-w-md">
          <CardHeader>
            <Badge tone="primary">Ṣarf</Badge>
            <CardTitle dir="rtl" lang="ar" className="mt-2 text-2xl">
              كَتَبَ
            </CardTitle>
            <CardDescription>
              Produce the past-tense third-person feminine singular.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button size="sm">Reveal answer</Button>
          </CardFooter>
        </Card>
      </Section>
    </Container>
  );
}
