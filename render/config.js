// =====================================================================
//  PARÁMETROS DEL PROYECTO – MODELO M3   (todas las medidas en METROS)
//  Fuente: referencias/m3-planta-distribucion.jpeg
//  Mantener sincronizado con docs/dimensiones.md
// =====================================================================
window.NAVE_CONFIG = {
  proyecto: 'Dealer de vehículos + Taller – Modelo M3',

  solar: { frente: 29.25, fondo: 18.0 },

  // Nave del taller: doble altura de extremo a extremo del solar (franja del fondo),
  // techo a dos aguas, frente abierto hacia el patio
  taller: {
    largo: 29.25,        // = frente del solar
    profundidad: 6.50,
    alturaAlero: 6.5,
    alturaCumbrera: 7.0,
    cerrarFondo: true,
    cerrarLateralIzq: true,
    cerrarLateralDer: true,
    lucernarios: true,
  },
  // 10 puestos iguales (ancho = largo / puestos). Fosa y elevador ocupan un puesto cada uno.
  puestos: 10,
  puestoFosa: 1,         // número de puesto (1 = extremo izquierdo)
  puestoElevador: 2,
  puestosPorPortico: 2,  // separación de pórticos = 2 puestos
  fosa: { ancho: 1.0, largo: 4.5 },

  // Exhibición de vehículos
  plaza: { ancho: 2.525, fondo: 5.0 },
  fila1: 8,            // junto a la avenida
  fila2: 0,            // eliminada: el taller ocupa la franja del fondo

  via: 3.0,            // vía interna de carril único
  porton: 4.0,         // portón de entrada / salida

  oficina: { ancho: 5.05, fondo: 6.40, alturaNivel: 3.0 },

  cercas: {
    aluzinc: 2.5,      // altura cerca aluzinc negra (POR DEFINIR)
    verja: 0.8,
    muroExistente: 0.6,
    baranda: 1.1,
  },
};
