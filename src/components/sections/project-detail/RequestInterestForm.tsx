"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ParallaxImage from "@/components/ParallaxImage";
import { Reveal } from "@/components/Reveal";
import ActionButton from "@/components/ActionButton";
import { MultiSelectField, TextField, TextareaField, type SelectOption, PhoneField } from "@/components/FormField";
import { FeatureIcon, type FeatureIconName } from "./icons";
import { PREFILL_INTEREST, PREFILL_UNIT } from "./ProjectActions";
import { useT } from "@/i18n/LocaleProvider";
import KeepCase from "@/components/KeepCase";

/**
 * Request Interest — where every "Request interest" button on the project
 * page lands (#request-interest). A full-bleed project photo drifts behind
 * (parallax) under a dark wash; the pitch sits on the left and a white form
 * card on the right. No backend yet: a valid submit shows a thank-you state.
 */
// "Interested in" options, each with its line icon: the home types (as on
// the unit cards) and, for commercial projects, the asset classes.
const OPTION_ICON: Record<string, FeatureIconName> = {
  Apartment: "apartment",
  Duplex: "duplex",
  Penthouse: "penthouse",
  Townhouse: "townhouse",
  "Twin House": "twinhouse",
  Villa: "villa",
  "Office Space": "office",
  Retail: "retail",
  Dining: "dining",
  "Hospitality & Leisure": "hospitality",
  "Sports & Wellness": "fitness",
};
const CONTACT_BY = ["Phone", "WhatsApp", "Email"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "firstName" | "lastName" | "phone" | "email";

export default function RequestInterestForm({
  projectName,
  image,
  units = [],
  unitOptions = [],
  commercial = false,
}: {
  projectName: string;
  image: string;
  /** Unit types ticked to start with (e.g. the unit page's own type). */
  units?: string[];
  /** What the visitor can tick under "Interested in" — the page's own unit
   *  types (or a commercial project's asset classes); none hides the field. */
  unitOptions?: string[];
  /** Offices and shops, not homes: the heading doesn't say "home". */
  commercial?: boolean;
}) {
  const t = useT();
  const options: SelectOption[] = unitOptions.map((o) => ({
    value: o,
    label: t(o, { _noPage: 1 }),
    icon: <FeatureIcon name={OPTION_ICON[o] ?? "leisure"} />,
  }));
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    units,
    contactBy: "Phone" as (typeof CONTACT_BY)[number],
    message: "",
  });
  const [country, setCountry] = useState("EG");
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  // Other buttons (e.g. the brochure) can pre-fill the message.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const message = (e as CustomEvent<string>).detail;
      setSent(false);
      setValues((v) => ({ ...v, message }));
    };
    // A unit card's "Request interest" ticks its type.
    const onUnit = (e: Event) => {
      const unit = (e as CustomEvent<string>).detail;
      setSent(false);
      setValues((v) => ({ ...v, units: v.units.includes(unit) ? v.units : [...v.units, unit] }));
    };
    window.addEventListener(PREFILL_INTEREST, onPrefill);
    window.addEventListener(PREFILL_UNIT, onUnit);
    return () => {
      window.removeEventListener(PREFILL_INTEREST, onPrefill);
      window.removeEventListener(PREFILL_UNIT, onUnit);
    };
  }, []);

  const setValue = (key: Exclude<keyof typeof values, "units">, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };
  const set = (key: Exclude<keyof typeof values, "units">) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setValue(key, e.target.value);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    if (!values.firstName.trim()) next.firstName = t("Please enter your first name");
    if (!values.lastName.trim()) next.lastName = t("Please enter your last name");
    if (values.phone.replace(/\D/g, "").length < 8) next.phone = t("Please enter a valid phone number");
    if (!EMAIL_RE.test(values.email)) next.email = t("Please enter a valid email");
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <section
      id="request-interest"
      data-nav-theme="dark"
      className="relative isolate overflow-hidden px-6 py-20 md:px-16 md:py-32"
    >
      <div className="absolute inset-0 -z-10">
        <ParallaxImage src={image} sizes="100vw" quality={85} strength={14} />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/25 rtl:bg-gradient-to-l" />

      <div className="flex flex-col gap-12 md:flex-row md:items-center md:justify-between md:gap-16">
        {/* Pitch */}
        <Reveal className="flex flex-col gap-6 text-white md:w-[40%]">
          <p className="font-sans text-sm font-medium uppercase tracking-[0.12em] text-white/70 md:text-base">
            {t("Request Interest")}
          </p>
          <h2 className="font-serif font-light uppercase leading-[1.02] tracking-[-0.02em] [font-size:clamp(2.25rem,4.4vw,4.75rem)]">
            <KeepCase
              text={
                commercial
                  ? t("Find your space at {name}", { name: t(projectName) })
                  : t("Find your home at {name}", { name: t(projectName) })
              }
            />
          </h2>
          <p className="max-w-[460px] font-sans text-lg leading-[1.5] text-white/85">
            {t(
              "Tell us what you’re looking for and a HAP sales advisor will get back to you with availability, payment plans and a private viewing.",
            )}
          </p>
        </Reveal>

        {/* Form card */}
        <Reveal delay={0.1} className="w-full md:w-[52%] md:max-w-[720px]">
          <div className="rounded-[2px] bg-brand-white p-5 text-brand-black shadow-[0_30px_80px_rgba(0,0,0,0.35)] md:p-12">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[420px] flex-col items-start justify-center gap-6"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-brand-black text-brand-white">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                      <path d="M4 10.5l4 4 8-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <h3 className="font-serif text-4xl font-light uppercase leading-none tracking-[-0.02em]">
                    {t("Thank you, {name}", { name: values.firstName })}
                  </h3>
                  <p className="max-w-[420px] font-sans text-base leading-[1.5] text-brand-black/70">
                    {t("Your request for {name} is in. An advisor will reach you by {method} within one working day.", {
                      name: t(projectName),
                      method: t(values.contactBy.toLowerCase()),
                    })}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  noValidate
                  onSubmit={submit}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}
                  className="flex flex-col gap-5 md:gap-7"
                >
                  {/* Names share a row at every size; phone + email go
                      full width on phones. */}
                  <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:gap-x-8 sm:gap-y-6">
                    <TextField size="md" label={t("First name")} value={values.firstName} onChange={set("firstName")} status={errors.firstName ? "error" : "idle"} message={errors.firstName} autoComplete="given-name" />
                    <TextField size="md" label={t("Last name")} value={values.lastName} onChange={set("lastName")} status={errors.lastName ? "error" : "idle"} message={errors.lastName} autoComplete="family-name" />
                    <PhoneField size="md" wrapperClassName="col-span-2 sm:col-span-1" label={t("Phone")} country={country} onCountryChange={setCountry} value={values.phone} onChange={set("phone")} status={errors.phone ? "error" : "idle"} message={errors.phone} autoComplete="tel-national" />
                    <TextField size="md" wrapperClassName="col-span-2 sm:col-span-1" label={t("Email")} type="email" value={values.email} onChange={set("email")} status={errors.email ? "error" : "idle"} message={errors.email} autoComplete="email" />
                  </div>

                  {options.length > 0 && (
                    <MultiSelectField
                      size="md"
                      label={t("Interested in")}
                      value={values.units}
                      onValueChange={(v) => setValues((s) => ({ ...s, units: v }))}
                      options={options}
                    />
                  )}

                  <fieldset className="flex flex-col gap-2 md:gap-3">
                    <legend className="mb-2 font-sans text-sm text-brand-black/60 md:mb-3">{t("Preferred contact")}</legend>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_BY.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setValues((v) => ({ ...v, contactBy: c }))}
                          aria-pressed={values.contactBy === c}
                          className={`rounded-full border px-4 py-1.5 font-sans md:py-2 text-sm font-medium transition-colors duration-300 ${
                            values.contactBy === c
                              ? "border-brand-black bg-brand-black text-brand-white"
                              : "border-brand-black/15 text-brand-black/70 hover:border-brand-black"
                          }`}
                        >
                          {t(c)}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <TextareaField size="md" label={t("Message (optional)")} rows={4} className="max-md:!h-[76px]" value={values.message} onChange={set("message")} />

                  <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between sm:pt-2">
                    <ActionButton label={t("Send request")} type="submit" variant="solid" look="arrow" className="w-full justify-center sm:w-auto" />
                    <p className="max-w-[260px] font-sans text-xs leading-[1.4] text-brand-black/50 sm:text-end">
                      {t("By sending, you agree to be contacted by Hassan Allam Properties about this project.")}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
