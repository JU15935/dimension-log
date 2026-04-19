import { useQuery } from "@tanstack/react-query";
import { getCharacterById } from "../services/character.service";
import { characterKeys } from "./query-keys";

export function useCharacterDetail(id: number | null) {
  return useQuery({
    queryKey: characterKeys.detail(id ?? 0),
    queryFn: () => getCharacterById(id!),
    enabled: id !== null && id > 0,
  });
}