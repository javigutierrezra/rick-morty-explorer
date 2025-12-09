import { useState } from "react";
import { searchCharactersByName } from "../services/rickAndMortyApi";
import CharacterCard from "../components/CharacterCard";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError(null);
      const data = await searchCharactersByName(query);
      setResults(data.results);
    } catch (err) {
      setError(err.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
  <div className="py-3">
    <h1 className="mb-3">Buscar personajes</h1>

    <form onSubmit={handleSubmit} className="mb-3 d-flex">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Ej: Rick, Morty…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">
        Buscar
      </button>
    </form>

    {loading && <p>Buscando…</p>}
    {error && <p className="text-danger">Error: {error}</p>}

    <div className="row g-3">
      {results.map((char) => (
        <div key={char.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
          <CharacterCard character={char} />
        </div>
      ))}
    </div>
  </div>
);
}

export default Search;