const { useState, useEffect } = React;

const DEFAULT_TECNOLOGIAS = [
  { nombre: "Inteligencia Artificial", favorito: false },
  { nombre: "Blockchain", favorito: false },
  { nombre: "Internet de las Cosas (IoT)", favorito: false },
  { nombre: "Computación en la Nube", favorito: false }
];

function App() {
  const inicial = () => {
    try {
      const raw = localStorage.getItem("tecnologias");
      if (!raw) return DEFAULT_TECNOLOGIAS;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_TECNOLOGIAS;
    } catch (e) {
      return DEFAULT_TECNOLOGIAS;
    }
  };

  const [tecnologias, setTecnologias] = useState(inicial);
  const [nuevaTecnologia, setNuevaTecnologia] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("tecnologias", JSON.stringify(tecnologias));
    } catch (e) {
      // Ignore localStorage errors in small demo
    }
  }, [tecnologias]);

  const agregarTecnologia = (e) => {
    e.preventDefault();
    const nombre = nuevaTecnologia.trim();
    if (nombre === "") return;

    setTecnologias([
      ...tecnologias,
      { nombre, favorito: false }
    ]);

    setNuevaTecnologia("");
  };

  const marcarFavorito = (index) => {
    const copia = [...tecnologias];
    copia[index].favorito = !copia[index].favorito;
    setTecnologias(copia);
  };

  return (
    <div className="container">
      <h1>Panel de Tecnologías Emergentes</h1>

      <form onSubmit={agregarTecnologia}>
        <input
          type="text"
          placeholder="Nueva tecnología"
          aria-label="Nueva tecnología"
          value={nuevaTecnologia}
          onChange={(e) => setNuevaTecnologia(e.target.value)}
        />
        <button
          type="submit"
          className="btn-principal"
          disabled={nuevaTecnologia.trim() === ""}
          aria-label="Agregar tecnología"
        >
          Agregar
        </button>
      </form>

      <ul>
        {tecnologias.map((tec, index) => (
          <li key={index} className={tec.favorito ? "favorito" : ""}>
            {tec.nombre}
            <button
              className="btn-star"
              onClick={() => marcarFavorito(index)}
              aria-label={tec.favorito ? "Quitar favorito" : "Marcar favorito"}
            >
              {tec.favorito ? "★" : "☆"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
