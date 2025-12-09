import { useEffect, useState } from "react";
import { fetchCharacters } from "../services/rickAndMortyApi";
import CharacterCard from "../components/CharacterCard";

function Home() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadCharacters() {
      try {
        setLoading(true);
        const data = await fetchCharacters();
        setCharacters(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCharacters();
  }, []);

  if (loading) return <p>Cargando personajes...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
  <div className="py-3">
    <h1 className="mb-3">Personajes de Rick & Morty</h1>
    <div className="row g-3">
      {characters.map((char) => (
        <div key={char.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
          <CharacterCard character={char} />
        </div>
      ))}
    </div>
  </div>
);
}

export default Home;