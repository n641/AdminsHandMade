import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/InputField";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { FormError } from "@/components/ui/FormError";
import { AuthLayout } from "../components/AuthLayout";
import { AuthCard } from "../components/AuthCard";
import { useLogin } from "../hooks/useLogin";
import illustration from "@/assets/auth/maker-illustration.png";
import brush from "@/assets/auth/login-brush.svg";
import decor from "@/assets/auth/login-decor.svg";
import logo from "@/assets/auth/login-logo.jpg";

function LoginAside() {
  const { t } = useTranslation("auth");
  return (
    <>
      <img
        src={brush}
        alt=""
        aria-hidden
        className="absolute start-10 top-9 w-16 rotate-12"
      />
      <img
        src={decor}
        alt=""
        aria-hidden
        className="absolute bottom-20 end-10 w-14"
      />
      <div className="flex max-w-sm flex-col items-center gap-6 text-center">
        <img src={illustration} alt="" className="size-80 object-contain" />
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-ink">
            {t("login.aside.title")}
          </h2>
          <p className="italic text-ink-muted/80">
            {t("login.aside.subtitle")}
          </p>
        </div>
      </div>
    </>
  );
}

export function LoginPage() {
  const { t } = useTranslation("auth");
  const { form, onSubmit, formError, isSubmitting } = useLogin();
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <AuthLayout aside={<LoginAside />} footerVariant="love">
      <AuthCard className="rounded-card-lg p-8 shadow-card-sm sm:p-12">
        <img
          src={logo}
          alt="HandMade"
          className="mx-auto size-24 rounded-2xl object-contain"
        />

        <div className="mt-7 text-center">
          <h1 className="text-[32px] font-bold leading-10 text-ink">
            {t("login.title")}
          </h1>
          <p className="mt-2 text-ink-muted">{t("login.subtitle")}</p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="mt-8 flex flex-col gap-4"
        >
          {formError && <FormError message={formError} />}

          <InputField
            label={t("fields.email.label")}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={t("fields.email.placeholder")}
            error={errors.email?.message ? t(errors.email.message) : undefined}
            {...register("email")}
          />

          <PasswordInput
            label={t("fields.password.label")}
            autoComplete="current-password"
            placeholder={t("fields.password.placeholder")}
            labelAction={
              <Link
                to="/forgot-password"
                className="text-xs font-bold text-teal transition-colors hover:text-teal/80"
              >
                {t("links.forgot")}
              </Link>
            }
            error={
              errors.password?.message ? t(errors.password.message) : undefined
            }
            {...register("password")}
          />

          <Button
            type="submit"
            isLoading={isSubmitting}
            className="mt-2"
            trailingIcon={
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            }
          >
            {t("login.submit")}
          </Button>
        </form>
      </AuthCard>
    </AuthLayout>
  );
}
