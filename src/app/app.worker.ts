/// <reference lib="webworker" />

// Este código corre en un hilo SEPARADO de la pantalla.
addEventListener('message', ({ data }) => {
  // Recibimos la lista de criptos desde el componente
  const cryptos = data;
  
  // Ejemplo de cálculo "pesado": Calcular el valor total del mercado
  const marketCapSimulado = cryptos.reduce((acc: number, curr: any) => acc + curr.precio, 0);

  // Devolvemos el resultado a la oficina principal (la UI)
  postMessage({
    totalMarket: marketCapSimulado,
    timestamp: new Date().toLocaleTimeString()
  });
});