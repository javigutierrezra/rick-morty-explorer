import { Link } from "react-router-dom";

function CharacterCard({ character }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={character.image}
        alt={character.name}
        className="card-img-top"
      />
      <div className="card-body text-center">
        <h5 className="card-title">{character.name}</h5>
        <p className="card-text text-muted">{character.species}</p>
        <Link to={`/character/${character.id}`} className="btn btn-primary">
          Ver detalles
        </Link>
      </div>
    </div>
  );
}

export default CharacterCard;