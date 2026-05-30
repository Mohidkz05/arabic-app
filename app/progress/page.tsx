import { Card, Container, Stat } from "@/components/ui";
import { StudyCalendar } from "@/components/progress/study-calendar";
import { getAllCards } from "@/lib/content";

export const metadata = { title: "Progress · Arabic" };

export default function ProgressPage() {
  const total = getAllCards().length;

  return (
    <Container width="md" className="flex flex-1 flex-col gap-6 py-12">
      <h1 className="text-ink text-2xl font-semibold tracking-tight">
        Progress
      </h1>

      <div className="grid grid-cols-3 gap-3">
        <Stat label="Cards" value={total} />
        <Stat label="Mastered" value={0} />
        <Stat label="Days studied" value={0} />
      </div>

      <Card className="flex flex-col gap-4">
        <StudyCalendar />
        <p className="text-muted text-sm">
          Your study days fill in here as you practise. Saved progress arrives
          in the next milestone.
        </p>
      </Card>
    </Container>
  );
}
