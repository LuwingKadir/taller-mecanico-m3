# Dimensiones – Modelo M3

Fuente: `referencias/m3-planta-distribucion.jpeg` (Planta de distribución, escala 1:100 A3, 03-12-2026).
Cotas en metros. Cuando cambie algo, actualizar también `render/config.js`.

> **Revisión 1 (diciembre 2026):** el taller pasa a ocupar todo el frente del solar (29,25 m) con
> 10 puestos iguales. Se eliminan el lavado y la fila 2 de exhibición.

## Solar

| Concepto          | Valor              | Notas |
|-------------------|--------------------|-------|
| Frente            | 29,25 m            | Hacia la avenida (tránsito izq. → der.) |
| Fondo             | 18,00 m            | |
| Superficie        | 526,5 m²           | |

## Franjas (de fondo hacia la avenida)

| Franja                                   | Profundidad | Notas |
|------------------------------------------|-------------|-------|
| Taller (de extremo a extremo)            | 6,50 m      | Ocupa todo el frente de 29,25 m |
| Patio de maniobra                        | 3,50 m      | Círculo de giro / entrega |
| Vía de carril único                      | 3,00 m      | Un solo sentido (izq. → der.), uso interno |
| Exhibición fila 1 + entrada + oficina    | 5,00 m      | Oficina 6,40 m de fondo |

## Taller (nave)

| Concepto              | Valor                     | Notas |
|-----------------------|---------------------------|-------|
| Largo × profundidad   | 29,25 × 6,50 m (190,1 m²) | Doble altura completa de extremo a extremo del solar |
| Puestos               | 10 × 2,925 m              | Todos del mismo ancho, capacidad total 10 vehículos |
| Puesto P1             | Fosa                      | Fosa de 1,00 × 4,50 m dentro del puesto |
| Puesto P2             | Elevador de 2 columnas    | Columnas dentro del ancho del puesto |
| Puestos P3 – P10      | 8 vehículos               | |
| Pórticos              | 6 pórticos @ 5,85 m       | 1 pórtico cada 2 puestos |
| Altura libre          | 6,5 – 7,0 m               | Doble altura |
| Cerramiento           | Aluzinc                   | Fondo y ambos laterales cerrados; frente abierto hacia el patio |
| Piso                  | Concreto pulido           | |
| Lavado                | Eliminado                 | |

## Exhibición

| Concepto   | Valor                          | Notas |
|------------|--------------------------------|-------|
| Plaza      | 2,525 × 5,00 m                 | Grava |
| Fila 1     | 8 plazas (20,20 m)             | Junto a la avenida, tras verja baja |
| Fila 2     | Eliminada                      | Su franja la ocupa ahora el taller |
| Total      | 8 plazas                       | |

## Accesos, cercas y oficina

| Concepto                 | Valor                         | Notas |
|--------------------------|-------------------------------|-------|
| Portón de entrada/salida | 4,00 m                        | Nuevo, bajo |
| Verja frontal            | h = 0,80 m (20,20 m)          | Nueva |
| Cerca lateral izq. y fondo | Aluzinc negra               | Nueva; altura por definir (render: 2,50 m) |
| Lindero derecho          | Muro existente h = 0,60 m + baranda h = 1,10 m | |
| Oficina (existente)      | 5,05 × 6,40 m                 | Nivel 1 oficina; nivel 2 estructura metálica con cristales |
| Escalera metálica        | Lado patio de la oficina      | |
| Luminarias               | L1 y L2 (+ HB alta LED en taller) | L3 y L4 eliminadas |
| Puntos de agua           | A2 (oficina)                  | A1 del lavado, eliminado |

## Pendiente de definir

- Altura exacta de cerca aluzinc
- Niveles de piso y drenaje pluvial
- Profundidad de la fosa
- Estructura (perfiles) del taller
