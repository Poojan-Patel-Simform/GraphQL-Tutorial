"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { ROUTES } from "@/constants/routes";
import { ValidationError, getErrorMessage } from "@/lib/errors";
import { registerSchema, type RegisterInput } from "../schemas/register.schema";
import type { FormHookResult } from "@/types/form";
import { useRegisterMutation, UserRole } from "@/gql/generated";
import { toSessionUser, useSessionStore } from "../stores/session-store";

export function useRegisterForm(): FormHookResult<RegisterInput> {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  const [registerMutation] = useRegisterMutation();
  const setUser = useSessionStore((state) => state.setUser);

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      const { data, error } = await registerMutation({
        variables: {
          input: {
            name: values.name,
            email: values.email,
            password: values.password,
            role: UserRole.User,
          },
        },
      });

      if (!error && data) {
        setUser(toSessionUser(data.register));
        router.replace(ROUTES.jobs);
      } else {
        toast.error(getErrorMessage(error));
      }
    } catch (error) {
      if (error instanceof ValidationError) {
        Object.entries(error.fieldErrors).forEach(([field, message]) =>
          form.setError(field as keyof RegisterInput, { message }),
        );
        return;
      }
      const message = getErrorMessage(error);
      setFormError(message);
      toast.error(message);
    }
  });

  return { form, formError, handleSubmit };
}
