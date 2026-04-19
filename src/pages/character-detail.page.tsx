import { useParams, Link } from "react-router-dom";
import { useCharacterDetail } from "../modules/characters/hooks/use-character-detail";
import { Badge } from "../design/atoms/badge";

export function CharacterDetailPage() {
  const { id } = useParams<{ id: string }>();
  const parsedId = id ? parseInt(id, 10) : null;
  const isValidId = parsedId !== null && !isNaN(parsedId);

  const { data, isLoading, isError, error } = useCharacterDetail(
    isValidId ? parsedId : null
  );

  if (!isValidId) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-xl font-semibold mb-4">
            ID de personaje inválido
          </p>
          <Link to="/" className="text-green-400 hover:underline">
            ← Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-400">Cargando personaje...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-xl font-semibold mb-4">
            {error instanceof Error ? error.message : "Error al cargar"}
          </p>
          <Link to="/" className="text-green-400 hover:underline">
            ← Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Botón volver */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-green-400 transition-colors mb-8"
        >
          ← Volver al listado
        </Link>

        <div className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700">
          <div className="md:flex">
            {/* Imagen */}
            <div className="md:w-80 flex-shrink-0">
              <img
                src={data.image}
                alt={data.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="p-8 flex flex-col gap-6 flex-1">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-white">{data.name}</h1>
                  <Badge status={data.status} />
                </div>
                <p className="text-gray-400 text-lg">{data.species}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <InfoBlock label="Género" value={data.gender} />
                <InfoBlock label="Tipo" value={data.type || "N/A"} />
                <InfoBlock label="Origen" value={data.origin.name} />
                <InfoBlock label="Ubicación" value={data.location.name} />
              </div>

              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wide mb-2">
                  Aparece en
                </p>
                <p className="text-green-400 font-semibold text-2xl">
                  {data.episode.length}{" "}
                  <span className="text-gray-300 text-base font-normal">
                    episodios
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-900 rounded-xl p-4">
      <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">
        {label}
      </p>
      <p className="text-white font-medium">{value}</p>
    </div>
  );
}