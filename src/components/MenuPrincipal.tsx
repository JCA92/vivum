const secciones = [
  { id: 'hogar', nombre: 'Hogar', color: '#8A9A5B' },
  { id: 'familia', nombre: 'Familia', color: '#C4A96B' },
  { id: 'tiempo', nombre: 'Tiempo', color: '#6B8A7A' },
  { id: 'economia', nombre: 'Economía', color: '#A07850' },
  { id: 'ocio', nombre: 'Ocio', color: '#5B7A6B' },
  { id: 'documentos', nombre: 'Docs', color: '#7A6B5B' },
];

interface Props {
  onSeleccionar: (id: string) => void;
}

function MenuPrincipal({ onSeleccionar }: Props) {
  return (
    <div className="menu-principal">
      <div className="menu-centro">
        <span className="menu-titulo">Vivum</span>
        <span className="menu-subtitulo">Tu hogar</span>
      </div>

      <div className="menu-secciones">
        {secciones.map((seccion) => (
          <button
            key={seccion.id}
            className="seccion-btn"
            style={{ borderColor: seccion.color }}
            onClick={() => onSeleccionar(seccion.id)}
          >
            <span className="seccion-nombre">{seccion.nombre}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default MenuPrincipal;
