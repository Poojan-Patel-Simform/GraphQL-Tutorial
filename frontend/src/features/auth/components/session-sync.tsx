"use client";

import { useEffect } from "react";
import { useUserQuery } from "@/gql/generated";
import { toSessionUser, useSessionStore } from "../stores/session-store";

// Loads the signed-in user once on app start. Login, register and logout update the store directly.
export const SessionSync = () => {
  const setUser = useSessionStore((state) => state.setUser);
  const { data, error, loading } = useUserQuery({
    fetchPolicy: "network-only",
  });

  useEffect(() => {
    if (loading) return;
    if (error) console.warn("Failed to load session", error.message);
    setUser(data?.me ? toSessionUser(data.me) : null);
  }, [data, error, loading, setUser]);

  return null;
};
