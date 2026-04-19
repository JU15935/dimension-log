import { useState } from "react";
import { useCharacterList } from "../modules/characters/hooks/use-character-list";
import { useDebounce } from "../core/hooks/use-debounce";
import { CharacterCard } from "../design/organisms/character-card";
import { Input } from "../design/atoms/input";
import { Select } from "../design/atoms/select";
import type { CharacterStatus, CharacterGender } from "../modules/characters/types";

const statusOptions = [
  { value: "", label: "Todos los estados" },
  { value: "Alive", label: "Vivo" },
  { value: "Dead", label: "Muerto" },
  { value: "unknown", label: "Desconocido" },
];

const genderOptions = [
  { value: "", label: "Todos los géneros" },
  { value: "Female", label: "Femenino" },
  { value: "Male", label: "Masculino" },
  { value: "Genderless", label: "Sin género" },
  { value: "unknown", label: "Desconocido" },
];

function DimensionLogIcon() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="18" cy="18" r="17" stroke="#4ade80" strokeWidth="1.5" />
      <ellipse
        cx="18"
        cy="18"
        rx="17"
        ry="6"
        stroke="#4ade80"
        strokeWidth="1.2"
        strokeDasharray="3 2"
        transform="rotate(-35 18 18)"
        opacity="0.5"
      />
      <ellipse
        cx="18"
        cy="18"
        rx="6"
        ry="17"
        stroke="#4ade80"
        strokeWidth="1.2"
        strokeDasharray="3 2"
        opacity="0.3"
      />
      <circle cx="18" cy="18" r="3.5" fill="#4ade80" />
      <circle cx="18" cy="18" r="1.5" fill="#ffffff" />
      <circle cx="29" cy="14" r="2.5" fill="#4ade80" opacity="0.8" />
      <circle cx="29" cy="14" r="1" fill="#ffffff" opacity="0.6" />
      <circle cx="7" cy="22" r="1.5" fill="#4ade80" opacity="0.5" />
    </svg>
  );
}

export function CharacterListPage() {
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const [status, setStatus] = useState<CharacterStatus | "">("");
  const [gender, setGender] = useState<CharacterGender | "">("");

  const debouncedName = useDebounce(name, 400);

  const { data, isLoading, isError, error, isFetching } = useCharacterList({
    page,
    name: debouncedName,
    status,
    gender,
  });

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
    setPage(1);
  }

  function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setStatus(e.target.value as CharacterStatus | "");
    setPage(1);
  }

  function handleGenderChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setGender(e.target.value as CharacterGender | "");
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <DimensionLogIcon />
              <span className="text-2xl font-bold text-green-400 tracking-tight">
                Dimension<span className="text-white">Log</span>
              </span>
            </div>
            {isFetching && !isLoading && (
              <span className="text-xs text-gray-400 animate-pulse">
                Actualizando...
              </span>
            )}
          </div>

          {/* Filtros */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input
              label="Buscar personaje"
              placeholder="Ej: Rick, Morty..."
              value={name}
              onChange={handleNameChange}
            />
            <Select
              label="Estado"
              options={statusOptions}
              value={status}
              onChange={handleStatusChange}
            />
            <Select
              label="Género"
              options={genderOptions}
              value={gender}
              onChange={handleGenderChange}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Error */}
        {isError && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center">
            <p className="text-red-400 font-medium">
              {error instanceof Error
                ? error.message
                : "Error al cargar personajes"}
            </p>
          </div>
        )}

        {/* Loading skeleton */}
        {isLoading && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className="bg-gray-800 rounded-xl overflow-hidden animate-pulse"
              >
                <div className="aspect-square bg-gray-700" />
                <div className="p-4 space-y-2">
                  <div className="h-4 bg-gray-700 rounded w-3/4" />
                  <div className="h-3 bg-gray-700 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Grid de personajes */}
        {data && (
          <>
            <p className="text-gray-400 text-sm mb-4">
              {data.info.count} personajes encontrados — Página {page} de{" "}
              {data.info.pages}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {data.results.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>

            {/* Paginación */}
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={!data.info.prev}
                className="px-5 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm font-medium hover:border-green-500 hover:text-green-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                ← Anterior
              </button>

              <span className="text-gray-400 text-sm">
                {page} / {data.info.pages}
              </span>

              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={!data.info.next}
                className="px-5 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm font-medium hover:border-green-500 hover:text-green-400 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                Siguiente →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}