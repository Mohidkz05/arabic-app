"use client";

import { Card, Stat } from "@/components/ui";
import { StudyCalendar } from "@/components/progress/study-calendar";
import { getAllCards } from "@/lib/content";
import { cardMastery, useAppStore } from "@/lib/store/app-store";

/** Progress dashboard, fed by the persisted store (M6). */
export function ProgressView() {
  const reviewStates = useAppStore((s) => s.reviewStates);
  const studiedDays = useAppStore((s) => s.studiedDays);

  const cards = getAllCards();
  const mastered = cards.filter(
    (c) => cardMastery(reviewStates, c.id) === "mastered",
  ).length;

  return (
    <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-8 lg:gap-10">
      <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
        <Stat label="Cards" value={cards.length} />
        <Stat label="Mastered" value={mastered} />
        <Stat label="Days studied" value={studiedDays.length} />
      </div>

      <Card className="flex flex-col gap-4 sm:p-8">
        <StudyCalendar studiedDays={new Set(studiedDays)} />
        <p className="text-muted text-sm">
          Your study days fill in here as you practise — tracking that you
          showed up, not a score.
        </p>
      </Card>
    </div>
  );
}
