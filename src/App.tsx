import { useState } from "react";
import styles from "./App.module.css";

function App() {
  const [height, setHeight] = useState<number | "">("");
  const [weight, setWeight] = useState<number | "">("");
  const [bmi, setBmi] = useState<number | null>(null);
  const [classification, setClassification] = useState<string>("");

  const calculateBMI = () => {
    // Antes de calcular, limpa mensagens e resultados anteriores
    setBmi(null);
    setClassification("");

    if (!height || !weight || height <= 0 || weight <= 0) {
      setClassification("Por favor, insira valores válidos.");
      return;
    }

    const heightInMeters = height / 100;
    const bmiValue = weight / (heightInMeters * heightInMeters);
    const roundedBmi = Number(bmiValue.toFixed(2));

    setBmi(roundedBmi);

    if (bmiValue < 18.5) setClassification("Abaixo do peso");
    else if (bmiValue < 24.9) setClassification("Peso normal");
    else if (bmiValue < 29.9) setClassification("Sobrepeso");
    else if (bmiValue < 34.9) setClassification("Obesidade grau I");
    else if (bmiValue < 39.9) setClassification("Obesidade grau II");
    else setClassification("Obesidade grau III");
  };

  const clearCalc = () => {
    setHeight("");
    setWeight("");
    setClassification("");
    setBmi(null);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Calculadora de IMC</h1>

      <div className={styles.inputGroup}>
        <label htmlFor="height">Altura (cm)</label>
        <input
          id="height"
          type="number"
          value={height}
          onChange={(e) =>
            setHeight(e.target.value === "" ? "" : Number(e.target.value))
          }
          className={styles.input}
          placeholder="Ex: 175"
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="weight">Peso (kg)</label>
        <input
          id="weight"
          type="number"
          value={weight}
          onChange={(e) =>
            setWeight(e.target.value === "" ? "" : Number(e.target.value))
          }
          className={styles.input}
          placeholder="Ex: 70"
        />
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={calculateBMI} className={styles.button}>
          Calcular IMC
        </button>
        <button onClick={clearCalc} className={styles.button}>
          Novo Cálculo
        </button>
      </div>

      {bmi && (
        <div className={styles.result}>
          <p>
            <strong>IMC:</strong> {bmi}
          </p>
          <p>
            <strong>Classificação:</strong> {classification}
          </p>
        </div>
      )}

      {!bmi && classification && (
        <p style={{ color: "red", marginTop: "10px" }}>{classification}</p>
      )}
    </div>
  );
}

export default App;
