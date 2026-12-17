"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { ROUTES } from "@/constants/routes";
import { getErrorMessage } from "@/lib/errors";
import { loginSchema, type LoginInput } from "../schemas/login.schema";
import { ROLE } from "@/types/domain";
import type { FormHookResult } from "@/types/form";
import { useLoginMutation } from "@/gql/generated";
import { toSessionUser, useSessionStore } from "../stores/session-store";

export function useLoginForm(): FormHookResult<LoginInput> {
  const router = useRouter();
  const nextPath = useSearchParams().get("next");
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const [loginMutation] = useLoginMutation();
  const setUser = useSessionStore((state) => state.setUser);

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      const { data, error } = await loginMutation({
        variables: {
          input: {
            email: values.email,
            password: values.password,
          },
        },
      });

      if (!error && data) {
        setUser(toSessionUser(data.login));
        const fallback =
          data.login.role === ROLE.ADMIN ? ROUTES.adminJobs : ROUTES.jobs;
        router.replace(
          nextPath?.startsWith("/") && !nextPath.startsWith("//")
            ? nextPath
            : fallback,
        );
      } else {
        toast.error(getErrorMessage(error));
      }
    } catch (error) {
      const message = getErrorMessage(error);
      setFormError(message);
      toast.error(message);
    }
  });

  return { form, formError, handleSubmit };
}
