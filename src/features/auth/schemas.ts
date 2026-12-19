import { z } from "zod";

import { REGIONS } from "@/config/roles";
import { SECTORS } from "@/types/offers";

/**
 * Validation schemas for the public auth screens.
 *
 * Messages are French and live here rather than in fr.json: zod needs them at
 * schema-definition time, and they are error strings for a single feature
 * rather than reusable UI copy.
 */

const PASSWORD_RULES = {
  length: (value: string) => value.length >= 8,
  upper: (value: string) => /[A-Z]/.test(value),
  lower: (value: string) => /[a-z]/.test(value),
  digit: (value: string) => /\d/.test(value),
};

export function checkPasswordRules(value: string) {
  return {
    length: PASSWORD_RULES.length(value),
    upper: PASSWORD_RULES.upper(value),
    lower: PASSWORD_RULES.lower(value),
    digit: PASSWORD_RULES.digit(value),
  };
}

const password = z
  .string()
  .min(1, "Ce champ est obligatoire.")
  .refine(
    (value) => Object.values(checkPasswordRules(value)).every(Boolean),
    "Le mot de passe ne respecte pas les règles.",
  );

const email = z
  .string()
  .min(1, "Ce champ est obligatoire.")
  .email("Adresse e-mail invalide.");

/** Niger numbers are +227 followed by 8 digits; spacing is tolerated. */
const phone = z
  .string()
  .min(1, "Ce champ est obligatoire.")
  .refine(
    (value) => /^(\+?227)?[\s.-]?\d{2}[\s.-]?\d{2}[\s.-]?\d{2}[\s.-]?\d{2}$/.test(value.trim()),
    "Numéro de téléphone invalide.",
  );

const regionCodes = REGIONS.map((region) => region.code) as [
  string,
  ...string[],
];

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Ce champ est obligatoire."),
  remember: z.boolean().optional(),
});
export type LoginValues = z.infer<typeof loginSchema>;

export const jobSeekerRegistrationSchema = z
  .object({
    nom: z.string().min(2, "Au moins 2 caractères."),
    prenom: z.string().min(2, "Au moins 2 caractères."),
    date_naissance: z.string().min(1, "Ce champ est obligatoire."),
    sexe: z.enum(["masculin", "feminin"], {
      message: "Ce champ est obligatoire.",
    }),
    telephone: phone,
    email,
    region_code: z.enum(regionCodes, { message: "Ce champ est obligatoire." }),
    password,
    password_confirmation: z.string().min(1, "Ce champ est obligatoire."),
    accept_terms: z.literal(true, {
      message: "Vous devez accepter les conditions générales.",
    }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["password_confirmation"],
  });
export type JobSeekerRegistrationValues = z.infer<
  typeof jobSeekerRegistrationSchema
>;

const sectorCodes = SECTORS as unknown as [string, ...string[]];

export const employerRegistrationSchema = z
  .object({
    raison_sociale: z.string().min(2, "Au moins 2 caractères."),
    rccm: z.string().min(4, "Au moins 4 caractères."),
    // The agency identifies a company by both numbers: its trade
    // register entry and its tax identification.
    nif: z.string().min(4, "Au moins 4 caractères."),
    secteur: z.enum(sectorCodes, { message: "Ce champ est obligatoire." }),
    region_code: z.enum(regionCodes, { message: "Ce champ est obligatoire." }),
    representant: z.string().min(2, "Au moins 2 caractères."),
    email,
    telephone: phone,
    password,
    password_confirmation: z.string().min(1, "Ce champ est obligatoire."),
    accept_terms: z.literal(true, {
      message: "Vous devez accepter les conditions générales.",
    }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["password_confirmation"],
  });
export type EmployerRegistrationValues = z.infer<
  typeof employerRegistrationSchema
>;

/** Activation codes look like K7P2-QX9M. */
export const activationCodeSchema = z.object({
  code: z
    .string()
    .min(1, "Ce champ est obligatoire.")
    .regex(/^[A-Z0-9]{4}-[A-Z0-9]{4}$/i, "Format attendu : XXXX-XXXX."),
});
export type ActivationCodeValues = z.infer<typeof activationCodeSchema>;

export const activationPasswordSchema = z
  .object({
    password,
    password_confirmation: z.string().min(1, "Ce champ est obligatoire."),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["password_confirmation"],
  });
export type ActivationPasswordValues = z.infer<
  typeof activationPasswordSchema
>;
