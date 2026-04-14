import { z } from "zod";

// Proxy settings schema
export const proxySchema = z.object({
  provider: z.string().min(1, "Proxy provider is required"),
  apiKey: z.string().min(1, "API key is required"),
});

// CAPTCHA settings schema
export const captchaSchema = z.object({
  service: z.string().min(1, "CAPTCHA service is required"),
  apiKey: z.string().min(1, "API key is required"),
});

// Combined settings schema
export const settingsSchema = z.object({
  proxy: proxySchema,
  captcha: captchaSchema,
});

export type ProxySettings = z.infer<typeof proxySchema>;
export type CaptchaSettings = z.infer<typeof captchaSchema>;
export type Settings = z.infer<typeof settingsSchema>;