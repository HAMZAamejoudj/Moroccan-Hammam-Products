"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import type { ContactFormState } from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import { getContactUi } from "@/lib/i18n/messages";

const initial: ContactFormState = { ok: false, message: "" };

export function QuoteForm({
  locale,
  whatsappHref,
  web3formsKey,
}: {
  locale: Locale;
  whatsappHref: string;
  web3formsKey?: string;
}) {
  const ui = getContactUi(locale);
  const [state, setState] = useState<ContactFormState>(initial);
  const [pending, setPending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Prefill from catalog / product CTAs: ?product=<slug>, ?type=samples or ?samples=true.
  // Writes to the uncontrolled inputs directly, so no re-render is triggered.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("product");
    const wantsSamples = params.get("type") === "samples" || params.get("samples") === "true";
    const map: Record<string, string> = {
      "moroccan-black-soap": "black soap",
      "ghassoul-clay": "ghassoul clay",
      "kessa-exfoliating-gloves": "kessa gloves",
      "argan-oil": "argan oil",
      "prickly-pear-seed-oil": "prickly pear oil",
      "rose-water": "rose water",
      "orange-blossom-water": "rose water",
      "nila-powder": "other",
      "aker-fassi": "other",
      "hammam-kits": "kits",
    };
    if (slug && /^[a-z0-9-]+$/.test(slug)) {
      const value = map[slug] ?? "other";
      const box = form.querySelector<HTMLInputElement>(`input[name="products"][value="${value}"]`);
      if (box) box.checked = true;
      const msg = form.querySelector<HTMLTextAreaElement>("textarea[name='message']");
      if (msg && !msg.value) msg.value = `${slug.replace(/-/g, " ")}: `;
    }
    if (wantsSamples) {
      const sel = form.querySelector<HTMLSelectElement>("select[name='needType']");
      if (sel) sel.value = "Samples";
    }
  }, []);

  const productOptions = [
    { value: "black soap", label: ui.productBlackSoap },
    { value: "ghassoul clay", label: ui.productGhassoul },
    { value: "kessa gloves", label: ui.productKessa },
    { value: "argan oil", label: ui.productArgan },
    { value: "prickly pear oil", label: ui.productPricklyPear },
    { value: "rose water", label: ui.productRoseWater },
    { value: "kits", label: ui.productKits },
    { value: "other", label: ui.productOther },
  ];

  if (state.ok) {
    return (
      <div className="rounded-lg border border-primary/30 bg-surface/80 p-8 text-center">
        <p className="text-lg text-ink">
          <PlaceholderText text={state.message} />
        </p>
        <div className="mt-6">
          <Button href={whatsappHref} external>
            {ui.whatsAppUs}
          </Button>
        </div>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const schema = z.object({
      name: z.string().min(1, ui.errorNameRequired),
      company: z.string().optional(),
      country: z.string().min(1, ui.errorCountryRequired),
      email: z.string().email(ui.errorEmailRequired),
      whatsapp: z.string().optional(),
      buyerType: z.string().min(1),
      needType: z.string().min(1),
      products: z.array(z.string()).min(1, ui.errorProductsRequired),
      quantity: z.string().optional(),
      message: z.string().optional(),
    });

    const products = formData.getAll("products").map(String);
    const parsed = schema.safeParse({
      name: formData.get("name"),
      company: formData.get("company"),
      country: formData.get("country"),
      email: formData.get("email"),
      whatsapp: formData.get("whatsapp"),
      buyerType: formData.get("buyerType"),
      needType: formData.get("needType"),
      products,
      quantity: formData.get("quantity"),
      message: formData.get("message"),
    });

    if (!parsed.success) {
      setState({
        ok: false,
        message: ui.fixErrors,
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      });
      return;
    }

    const accessKey = web3formsKey || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setState({ ok: false, message: ui.sendError });
      return;
    }

    const data = parsed.data;
    const body = [
      `Name: ${data.name}`,
      `Company: ${data.company || "—"}`,
      `Country: ${data.country}`,
      `Email: ${data.email}`,
      `WhatsApp: ${data.whatsapp || "—"}`,
      `Buyer type: ${data.buyerType}`,
      `Need: ${data.needType}`,
      `Products: ${data.products.join(", ")}`,
      `Quantity: ${data.quantity || "—"}`,
      `Locale: ${locale}`,
      "",
      data.message || "",
    ].join("\n");

    setPending(true);
    setState(initial);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Quote request from ${data.name} (${data.country})`,
          from_name: "Moroccan Hammam Products website",
          name: data.name,
          email: data.email,
          company: data.company || "",
          country: data.country,
          whatsapp: data.whatsapp || "",
          buyer_type: data.buyerType,
          need: data.needType,
          products: data.products.join(", "),
          quantity: data.quantity || "",
          locale,
          message: body,
        }),
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;
      if (!res.ok || !json?.success) {
        setState({ ok: false, message: ui.sendError });
      } else {
        setState({ ok: true, message: ui.successMessage });
      }
    } catch {
      setState({ ok: false, message: ui.sendError });
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="space-y-5 rounded-lg border border-gold/15 bg-white p-6 shadow-sm ring-1 ring-ink/5 md:p-8"
    >
      <input type="hidden" name="locale" value={locale} />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label={ui.name} name="name" required error={state.fieldErrors?.name} />
        <Field label={ui.company} name="company" />
        <Field
          label={ui.country}
          name="country"
          required
          error={state.fieldErrors?.country}
        />
        <Field
          label={ui.emailField}
          name="email"
          type="email"
          required
          error={state.fieldErrors?.email}
        />
        <Field label={ui.whatsAppField} name="whatsapp" className="md:col-span-2" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="buyerType" className="text-sm font-medium text-ink">
            {ui.iAmA}
          </label>
          <select
            id="buyerType"
            name="buyerType"
            required
            className="mt-1 w-full rounded-md border border-gold/30 bg-white px-3 py-2 text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              {ui.selectPlaceholder}
            </option>
            <option value="Spa or hammam">{ui.buyerSpa}</option>
            <option value="Retailer">{ui.buyerRetailer}</option>
            <option value="Beauty brand">{ui.buyerBrand}</option>
            <option value="Distributor">{ui.buyerDistributor}</option>
            <option value="Other">{ui.buyerOther}</option>
          </select>
        </div>
        <div>
          <label htmlFor="needType" className="text-sm font-medium text-ink">
            {ui.iNeed}
          </label>
          <select
            id="needType"
            name="needType"
            required
            className="mt-1 w-full rounded-md border border-gold/30 bg-white px-3 py-2 text-sm"
            defaultValue=""
          >
            <option value="" disabled>
              {ui.selectPlaceholder}
            </option>
            <option value="Bulk">{ui.needBulk}</option>
            <option value="Private label">{ui.needPrivateLabel}</option>
            <option value="Samples">{ui.needSamples}</option>
          </select>
        </div>
      </div>
      <fieldset>
        <legend className="text-sm font-medium text-ink">{ui.products}</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-4">
          {productOptions.map((p) => (
            <label key={p.value} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="products"
                value={p.value}
                className="rounded border-gold/40"
              />
              {p.label}
            </label>
          ))}
        </div>
        {state.fieldErrors?.products ? (
          <p className="mt-1 text-sm text-accent">{state.fieldErrors.products[0]}</p>
        ) : null}
      </fieldset>
      <Field label={ui.quantity} name="quantity" />
      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink">
          {ui.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="mt-1 w-full rounded-md border border-gold/30 bg-white px-3 py-2 text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={pending}
        className={cn(
          "w-full rounded-md bg-primary px-5 py-3 text-sm font-medium text-cream",
          pending && "opacity-70",
        )}
      >
        {pending ? ui.submitting : ui.submit}
      </button>
      <p className="text-xs text-ink/80">
        {ui.privacyNote}{" "}
        <Link href="/privacy-policy" className="link-underline text-primary">
          {ui.privacyPolicyLink}
        </Link>
        .
      </p>
      {!state.ok && state.message ? (
        <p className="text-sm text-accent" role="alert">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
  className,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string[];
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-sm font-medium text-ink">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-md border border-gold/30 bg-white px-3 py-2 text-sm"
      />
      {error ? <p className="mt-1 text-sm text-accent">{error[0]}</p> : null}
    </div>
  );
}
