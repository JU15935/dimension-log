import { Link } from "react-router-dom";
import { Badge } from "../atoms/badge";
import type { Character } from "../../modules/characters/types";

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  return (
    <Link
      to={`/character/${character.id}`}
      className="group block bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/10 hover:-translate-y-1"
    >
      <div className="relative overflow-hidden">
        <img
          src={character.image}
          alt={character.name}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute top-2 right-2">
          <Badge status={character.status} />
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold text-lg leading-tight mb-1 group-hover:text-green-400 transition-colors">
          {character.name}
        </h3>
        <p className="text-gray-400 text-sm mb-3">{character.species}</p>

        <div className="border-t border-gray-700 pt-3 space-y-2">
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide">
              Última ubicación
            </p>
            <p className="text-gray-300 text-sm truncate">
              {character.location.name}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-xs uppercase tracking-wide">
              Origen
            </p>
            <p className="text-gray-300 text-sm truncate">
              {character.origin.name}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}