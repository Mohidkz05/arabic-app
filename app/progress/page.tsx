import { Container } from "@/components/ui";
import { ProgressView } from "@/components/progress/progress-view";

export const metadata = { title: "Progress · Arabic" };

export default function ProgressPage() {
  return (
    <Container
      width="lg"
      className="flex flex-1 flex-col gap-8 py-8 sm:py-10 lg:py-14"
    >
      <h1 className="text-ink text-2xl font-semibold tracking-tight sm:text-3xl">
        Progress
      </h1>
      <ProgressView />
    </Container>
  );
}
