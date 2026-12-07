"use server";

import { z } from "zod";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import { getContactUi } from "@/lib/i18n/messages";

export type ContactFormState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
};

function contactSchema(locale: Locale) {
  const ui = getContactUi(locale);
  return z.object({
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
}

function localeFromForm(formData: FormData): Locale {
  const raw = String(formData.get("locale") ?? "");
  return isLocale(raw) ? raw : defaultLocale;
}

export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const locale = localeFromForm(formData);
  const ui = getContactUi(locale);
  const schema = contactSchema(locale);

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
    return {
      ok: false,
      message: ui.fixErrors,
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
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

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    console.error("[contact form] Missing WEB3FORMS_ACCESS_KEY");
    return {
      ok: false,
      message: ui.sendError,
    };
  }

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
    const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (!res.ok || !json?.success) {
      console.error("[contact form] Web3Forms error:", res.status, json?.message);
      return { ok: false, message: ui.sendError };
    }
  } catch (err) {
    console.error("[contact form] Web3Forms exception:", err);
    return { ok: false, message: ui.sendError };
  }

  return {
    ok: true,
    message: ui.successMessage,
  };
}
