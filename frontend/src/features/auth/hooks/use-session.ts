"use client";

import type { SessionUser } from "@/types/domain";
import { useSessionStore } from "../stores/session-store";

type Session = { isReady: boolean; user: SessionUser | null };

export function useSession(): Session {
  const isReady = useSessionStore((state) => state.isReady);
  const user = useSessionStore((state) => state.user);
  return { isReady, user };
}
