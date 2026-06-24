import { useState } from 'react';
import './App.css';
import MenuPrincipal from './components/MenuPrincipal';
import Hogar from './secciones/Hogar';
import Economia from './secciones/Economia';

function App() {
  const [seccionActiva, setSeccionActiva] = useState<string | null>(null);

  function renderContenido() {
    if (seccionActiva === 'hogar') {
      return <Hogar onVolver={() => setSeccionActiva(null)} />;
    }
    if (seccionActiva === 'economia') {
      return <Economia onVolver={() => setSeccionActiva(null)} />;
    }
    return <MenuPrincipal onSeleccionar={(id) => setSeccionActiva(id)} />;
  }

  return <div className="contenedor">{renderContenido()}</div>;
}

export default App;
