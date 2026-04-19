import { z } from "zod";

const CharacterStatusSchema = z.enum(["Alive", "Dead", "unknown"]);
const CharacterGenderSchema = z.enum([
  "Female",
  "Male",
  "Genderless",
  "unknown",
]);

const CharacterLocationSchema = z.object({
  name: z.string(),
  url: z.string(),
});

export const CharacterSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: CharacterStatusSchema,
  species: z.string(),
  type: z.string(),
  gender: CharacterGenderSchema,
  origin: CharacterLocationSchema,
  location: CharacterLocationSchema,
  image: z.string().url(),
  episode: z.array(z.string()),
  url: z.string().url(),
  created: z.string(),
});

export const ApiInfoSchema = z.object({
  count: z.number(),
  pages: z.number(),
  next: z.string().url().nullable(),
  prev: z.string().url().nullable(),
});

export const CharacterListResponseSchema = z.object({
  info: ApiInfoSchema,
  results: z.array(CharacterSchema),
});