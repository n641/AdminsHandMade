import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { loginSchema, type LoginValues } from "../schemas";
import { getUserRole, signIn, signOut } from "../api/authApi";
import { getAuthErrorKey } from "../lib/authErrors";
import { isAdminRole, ROLE_HOME } from "../types";

interface LoginLocationState {
  authError?: string;
}

export function useLogin() {
  const { t } = useTranslation("auth");
  const navigate = useNavigate();
  const location = useLocation();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // Rejecting a buyer signs them out, which flips the auth guard to its loading
  // state and remounts this page — wiping local error state. The rejection is
  // therefore passed via navigation state and *derived* into the visible error,
  // so it survives the remount without an effect.
  const navState = location.state as LoginLocationState | null;
  const formError =
    submitError ?? (navState?.authError ? t(navState.authError) : null);

  const clearNavError = () => {
    if (navState?.authError)
      navigate(location.pathname, { replace: true, state: null });
  };

  const onSubmit = form.handleSubmit(async ({ email, password }) => {
    setSubmitError(null);
    clearNavError();
    try {
      const session = await signIn(email, password);
      const role = await getUserRole(session.user.id);

      // Buyers (and unknown roles) are not allowed in the admin app.
      if (!isAdminRole(role)) {
        await signOut();
        navigate("/login", {
          replace: true,
          state: { authError: "errors.notAuthorized" },
        });
        return;
      }

      navigate(ROLE_HOME[role], { replace: true });
    } catch (err) {
      setSubmitError(t(getAuthErrorKey(err)));
    }
  });

  return {
    form,
    onSubmit,
    formError,
    isSubmitting: form.formState.isSubmitting,
  };
}
