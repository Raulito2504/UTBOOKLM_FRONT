"use client";

import { useEffect, useState } from "react";
import { getDashboardData } from "@/src/features/dashboard/api/service";
import type { DashboardData } from "@/src/features/dashboard/types";
import { FormAlert } from "@/src/shared/ui/form-alert";
import { Glass } from "@/src/shared/ui/glass";
import { ContinueSection } from "./continue-section";
import { DashboardHeader } from "./dashboard-header";
import { RecentActivitySection } from "./recent-activity";
import { RecentDocumentsSection } from "./recent-documents-section";
import { StudyStateSection } from "./study-state-section";

/** The first screen after login: what to resume, where the study stands, and what happened lately. */
export function DashboardView() {
  const { data, error, isLoading } = useDashboardData();

  if (isLoading) return <DashboardSkeleton />;
  if (error || !data) return <FormAlert>{error ?? "No se pudo cargar tu panel. Recarga la página."}</FormAlert>;

  return (
    <div>
      <DashboardHeader user={data.user} />
      <div className="mt-14">
        <ContinueSection chats={data.recent_chats} />
        <StudyStateSection streak={data.streak} week={data.week} library={data.library} practice={data.practice} />
        <RecentDocumentsSection documents={data.recent_documents} />
        <RecentActivitySection activities={data.recent_activity} />
      </div>
    </div>
  );
}

interface DashboardState {
  data: DashboardData | null;
  error: string | null;
  isLoading: boolean;
}

function useDashboardData(): DashboardState {
  const [state, setState] = useState<DashboardState>({ data: null, error: null, isLoading: true });

  useEffect(() => {
    let cancelled = false;

    getDashboardData()
      .then((data) => {
        if (!cancelled) setState({ data, error: null, isLoading: false });
      })
      .catch((err: unknown) => {
        const message = err instanceof Error ? err.message : "No se pudo cargar tu panel.";
        if (!cancelled) setState({ data: null, error: message, isLoading: false });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}

const SKELETON_CARDS = 4;

function DashboardSkeleton() {
  return (
    <div role="status" aria-label="Cargando tu panel" className="motion-safe:animate-pulse">
      <div className="h-12 w-full max-w-md rounded-full bg-glass-edge" />
      <div className="mt-3 h-12 w-full max-w-sm rounded-full bg-glass-edge" />
      <div className="mt-14 h-8 w-64 rounded-full bg-glass-edge" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: SKELETON_CARDS }, (_, index) => (
          <Glass key={index} className="h-40" />
        ))}
      </div>
    </div>
  );
}
