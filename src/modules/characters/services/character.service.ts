import { apiClient } from "../../../core/api/api-client";
import {
  CharacterListResponseSchema,
  CharacterSchema,
} from "../schemas/character.schema";
import type { Character, CharacterFilters, CharacterListResponse } from "../types";

export async function getCharacterList(
  filters: CharacterFilters = {}
): Promise<CharacterListResponse> {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, v]) => v !== "" && v !== undefined)
  );

  const response = await apiClient.get("/character", { params });
  const validated = CharacterListResponseSchema.safeParse(response.data);

  if (!validated.success) {
    throw new Error("La respuesta de la API no tiene el formato esperado.");
  }

  return validated.data;
}

export async function getCharacterById(id: number): Promise<Character> {
  const response = await apiClient.get(`/character/${id}`);
  const validated = CharacterSchema.safeParse(response.data);

  if (!validated.success) {
    throw new Error("El personaje recibido no tiene el formato esperado.");
  }

  return validated.data;
}