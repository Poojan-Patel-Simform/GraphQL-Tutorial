import type { DbState, SessionUser, StoredUser } from '@/types/domain';
import { buildSeedState } from '@/lib/mock-db-seed';

// TEMPORARY: a browser-only stand-in for the backend. Replace with the GraphQL
// client; the backend's httpOnly cookie will then own the session.
const STORAGE_KEY = 'job-board.mock-db.v1';

type Listener = () => void;

const listeners = new Set<Listener>();
let cachedRaw: string | null = null;
let cachedState: DbState | null = null;

function readRaw(): string {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored) return stored;
  const seeded = JSON.stringify(buildSeedState());
  window.localStorage.setItem(STORAGE_KEY, seeded);
  return seeded;
}

export function getDbSnapshot(): DbState {
  const raw = readRaw();
  if (raw !== cachedRaw || !cachedState) {
    cachedRaw = raw;
    cachedState = JSON.parse(raw) as DbState;
  }
  return cachedState;
}

export function getServerDbSnapshot(): null {
  return null;
}

export function subscribeToDb(listener: Listener): () => void {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

export function updateDb(update: (state: DbState) => DbState): void {
  const next = update(getDbSnapshot());
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  listeners.forEach((listener) => listener());
}

export function toSessionUser(user: StoredUser): SessionUser {
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}

export function findSessionUser(state: DbState): SessionUser | null {
  const user = state.users.find((candidate) => candidate.id === state.sessionUserId);
  return user ? toSessionUser(user) : null;
}
