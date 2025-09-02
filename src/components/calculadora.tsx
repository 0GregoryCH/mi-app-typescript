// Calculadora.tsx
import React, { useState } from "react";

//  Funciones de conversión tipadas
function convertirDolaresAColones(monto: number, tasaCambio: number = 540): number {
  return monto * tasaCambio;
}

function convertirColonesADolares(monto: number, tasaCambio: number = 540): number {
  return monto / tasaCambio;
}

// ⚙️ Función genérica con parámetros opcionales y predeterminados
function convertir(
  monto: number,
  moneda: "USD" | "CRC" = "USD",
  tasaCambio?: number
): number {
  const tipoCambio = tasaCambio ?? 505;
  return moneda === "USD"
    ? convertirDolaresAColones(monto, tipoCambio)
    : convertirColonesADolares(monto, tipoCambio);
}


/* 
 Ejemplo de Sobrecarga de funciones (solo como demostración didáctica):

function calcular(monto: number, moneda: "USD"): number;
function calcular(monto: number, moneda: "CRC"): number;
function calcular(monto: number, moneda: "USD" | "CRC"): number {
  return convertir(monto, moneda);
}

👉 Esto es válido en TypeScript, pero en este componente 
nos daba error al usar `moneda` como estado ("USD" | "CRC"). 
Por eso, lo dejamos solo como ejemplo comentado.
*/


//  Implementación final (sin sobrecarga, compatible con el estado)
function calcular(monto: number, moneda: "USD" | "CRC"): number {
  return convertir(monto, moneda);
}

//  Componente React
const Calculadora: React.FC = () => {
  const [monto, setMonto] = useState<number>(0);
  const [moneda, setMoneda] = useState<"USD" | "CRC">("USD");
  const [resultado, setResultado] = useState<number | null>(null);

  const handleConvertir = () => {
    const res = calcular(monto, moneda);
    setResultado(res);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid gray", borderRadius: "8px" }}>
      <h2>💱 Calculadora de Conversión</h2>

      <div style={{ marginBottom: "10px" }}>
        <label>Monto: </label>
        <input
          type="number"
          value={monto}
          onChange={(e) => setMonto(Number(e.target.value))}
          style={{ marginLeft: "5px" }}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label>Convertir desde: </label>
        <select
          value={moneda}
          onChange={(e) => setMoneda(e.target.value as "USD" | "CRC")}
          style={{ marginLeft: "5px" }}
        >
          <option value="USD">Dólares a Colones</option>
          <option value="CRC">Colones a Dólares</option>
        </select>
      </div>

      <button onClick={handleConvertir}>Convertir</button>

      {resultado !== null && (
        <p style={{ marginTop: "15px" }}>
          Resultado: <strong>{resultado}</strong> {moneda === "USD" ? "CRC" : "USD"}
        </p>
      )}
    </div>
  );
};

export default Calculadora;
