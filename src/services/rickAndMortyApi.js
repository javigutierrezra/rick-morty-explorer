const BASE_URL = "https://rickandmortyapi.com/api";

export async function fetchCharacters(page = 1) {
  const res = await fetch(`${BASE_URL}/character?page=${page}`);
  if (!res.ok) throw new Error("Error al obtener personajes");
  return res.json();
}

export async function fetchCharacterById(id) {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) throw new Error("Error al obtener personaje");
  return res.json();
}

export async function searchCharactersByName(name) {
  const res = await fetch(`${BASE_URL}/character?name=${name}`);
  if (!res.ok) throw new Error("No se encontraron personajes");
  return res.json();
}