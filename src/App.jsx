import { useState } from 'react';
import Pokemons from './components/Pokemons';
import Gatos from './components/Gatos';
import Productos from './components/Productos';

function App() {
  const [seccion, setSeccion] = useState('home');

  return (
    <div className="layout-container">
      <header>
        <nav className="menu">
          <button
            className={seccion === 'gatos' ? 'active' : ''}
            onClick={() => setSeccion('gatos')}
          >
            Ver Gatitos
          </button>
          <button
            className={seccion === 'pokemons' ? 'active' : ''}
            onClick={() => setSeccion('pokemons')}
          >
            Pokémons
          </button>
          <button
            className={seccion === 'productos' ? 'active' : ''}
            onClick={() => setSeccion('productos')}
          >
            Productos
          </button>
        </nav>
      </header>
      <main>
        <section className="contenido">
          {seccion === 'gatos' && <Gatos />}
          {seccion === 'pokemons' && <Pokemons />}
          {seccion === 'productos' && <Productos />}
        </section>
      </main>
    </div>
  );
}

export default App;