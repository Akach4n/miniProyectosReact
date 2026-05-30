import "../styles/Pokemon.css";
import { useState, useEffect } from 'react';

export default function Pokemons() {
  const [pokemon, setPokemon] = useState(null);
  const [lista, setLista] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarIniciales = async () => {
      try {
        const resp = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const datos = await resp.json();
        setLista(datos.results);
      } catch (err) {
        console.error(err);
      }
    };
    cargarIniciales();
  }, []);

  const buscarPokemon = async (nombre) => {
    if (!nombre || !nombre.trim()) return;
    setError(null);

    try {
      const resp = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase().trim()}`);
      if (!resp.ok) throw new Error(`¡El Pokémon "${nombre}" no existe!`);

      const datos = await resp.json();
      setPokemon(datos);
      setBusqueda("");
    } catch (error) {
      setPokemon(null);
      setError(error.message);
    }
  };

  const manejarKeyDown = (e) => {
    if (e.key === 'Enter') {
      buscarPokemon(busqueda);
    }
  };

  return (
    <div className="app-container">
      <h1>PokeBuscador React</h1>

      <div className="buscador">
        <input
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          onKeyDown={manejarKeyDown}
          placeholder="Nombre del pokemon..."
        />
        <button onClick={() => buscarPokemon(busqueda)}>Buscar</button>
      </div>

      {error && <p style={{ color: '#ff4d4d', fontWeight: 'bold' }}>{error}</p>}

      {pokemon && (
        <div id="resultado">
          <h3>{pokemon.name}</h3>
          <img
            src={pokemon.sprites?.front_default || "https://via.placeholder.com/150?text=No+Image"}
            alt={pokemon.name}
          />
        </div>
      )}

      <hr />

      <h3>Sugerencias:</h3>
      <ul className="ul-pokemons">
        {lista.map((poki) => (
          <li key={poki.name} onClick={() => buscarPokemon(poki.name)}>
            {poki.name}
          </li>
        ))}
      </ul>
    </div>
  );
}