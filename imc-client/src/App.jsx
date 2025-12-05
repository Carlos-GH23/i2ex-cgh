import { useState } from "react";
import imcController from "./modules/imc.controller";

function App() {
  const [nums, setNums] = useState({
    kg: "",
    altura: "",
  });

  const [calculoimc, setCalculo] = useState(0);

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setNums((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const calcular = async () => {
    const resultado = await imcController.calcular(nums);
    setCalculo(resultado);
  };

  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Tu nombre completo - grado y grupo
          </a>
        </div>
      </nav>

      <div className="container mt-4">
        <h2>Calculadora de IMC</h2>
        <hr />
        <div className="row">
          <div className="col-4">
            <div className="form-floating">
              <input
                type="number"
                step="0.1"
                className="form-control"
                name="kg"              
                id="inputPeso"
                placeholder="kg"
                onChange={handleChange}
              />
              <label htmlFor="inputPeso">Peso en Kg</label>
            </div>
          </div>

          <div className="col-4">
            <div className="form-floating">
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="altura"         
                id="inputAltura"
                placeholder="altura"
                onChange={handleChange}
              />
              <label htmlFor="inputAltura">Altura en m</label>
            </div>
          </div>

          <div className="col-4">
            <button
              className="btn btn-primary col-12 h-100"
              onClick={calcular}
            >
              Calcular IMC
            </button>
          </div>
        </div>

        <br />
        <h3>Resultado de IMC: {calculoimc}</h3>
      </div>
    </>
  );
}

export default App;
