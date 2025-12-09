import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchCharacterById } from "../services/rickAndMortyApi";

function CharacterDetail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadCharacter() {
      try {
        setLoading(true);
        const data = await fetchCharacterById(id);
        setCharacter(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCharacter();
  }, [id]);

  if (loading) return <p>Cargando personaje...</p>;
  if (error) return <p>Error: {error}</p>;

 return (
  <div className="py-3">
    <div className="row">
      <div className="col-md-4 text-center">
        <img
          src={character.image}
          alt={character.name}
          className="img-fluid rounded shadow-sm mb-3"
        />
      </div>
      <div className="col-md-8">
        <h1 className="mb-3">{character.name}</h1>
        <p>
          <strong>Estado:</strong> {character.status}
        </p>
        <p>
          <strong>Especie:</strong> {character.species}
        </p>
        <p>
          <strong>Género:</strong> {character.gender}
        </p>
        <p>
          <strong>Origen:</strong> {character.origin?.name}
        </p>
        <p>
          <strong>Ubicación actual:</strong> {character.location?.name}
        </p>
      </div>
    </div>
  </div>
);

}

export default CharacterDetail;