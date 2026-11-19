import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function QuoteForm() {
  const { lang } = useLang();
  const isGerman = lang === "de";
  const [submitted, setSubmitted] = useState(false);

  const labels = {
    title: isGerman ? "Erzählen Sie uns von Ihrem Projekt" : "Tell us about your project",
    name: isGerman ? "Name" : "Name",
    email: isGerman ? "E-Mail-Adresse" : "Email address",
    phone: isGerman ? "Telefon (optional)" : "Phone (optional)",
    message: isGerman ? "Nachricht" : "Message",
    placeholder: isGerman ? "Worum geht es bei Ihrem Projekt?" : "What would you like help with?",
    notice: isGerman
      ? "Das Formular ist noch nicht mit einem E-Mail- oder CRM-System verbunden. Es werden keine Daten versendet."
      : "This form is not connected to an email or CRM system yet. No data will be sent.",
    submit: isGerman ? "Anfrage vorbereiten" : "Prepare enquiry",
    successTitle: isGerman ? "Formular ausgefüllt" : "Form completed",
    successText: isGerman
      ? "Ihre Angaben wurden nicht versendet, da der Formularversand noch nicht eingerichtet ist."
      : "Your details have not been sent because form delivery has not been set up yet.",
    required: isGerman ? "Bitte füllen Sie dieses Feld aus." : "Please fill out this field.",
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8">
      {submitted ? (
        <div className="py-12 text-center" role="status">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-primary-foreground">
            <Check className="h-8 w-8" strokeWidth={3} />
          </div>
          <h3 className="mt-5 text-2xl font-bold text-foreground">{labels.successTitle}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{labels.successText}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2 className="text-xl font-bold text-foreground">{labels.title}</h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{labels.notice}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label={labels.name} name="name" required />
            <Field label={labels.email} name="email" type="email" required />
            <Field label={labels.phone} name="phone" type="tel" />
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                {labels.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder={labels.placeholder}
                className="mt-2 w-full resize-y rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-105 sm:w-auto"
          >
            {labels.submit} <Send className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: "text" | "email" | "tel";
  required?: boolean;
}) {
  const { lang } = useLang();

  return (
    <div>
      <label
        htmlFor={name}
        className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={required ? (lang === "de" ? "Erforderlich" : "Required") : undefined}
        className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </div>
  );
}
