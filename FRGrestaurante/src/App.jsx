import { useState } from "react";
import "./App.css";
import ImgRestaurante from "./assets/FRGrestaurante.webp";//importando a imagem do restaurante
import Cards from "./components/Cards";
import Navegacao from "./components/Navegacao";

function App() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(0);

  return (
    <>
      <div className="container">
        <div className="banner">
          <img src={ImgRestaurante} alt="Imagem do FRGrestaurante" /> 
        </div>

        <Navegacao
          categoriaSelecionada={categoriaSelecionada}
          setCategoriaSelecionada={setCategoriaSelecionada}
        />

        <Cards categoriaSelecionada={categoriaSelecionada} />
      </div>
    </>
  );
}

export default App;
