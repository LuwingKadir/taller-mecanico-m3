# Taller Mecánico + Exhibición de Vehículos — Modelo M3 (Rev. 1)

Proyecto para la construcción de una **nave industrial de taller mecánico** con área de exhibición
de vehículos, sobre un solar de **29,25 × 18,00 m (526,5 m²)**.

Este repositorio no es un proyecto de software. Es la carpeta del proyecto, con control de versiones:
planos, medidas, referencias, presupuesto y un **modelo 3D interactivo**. Para continuar el trabajo
con Claude, ver [CLAUDE.md](CLAUDE.md).

## Plano de distribución

![Planta de distribución – Modelo M3 Rev. 1](planos/planta-m3-rev1.svg)

*Plano esquemático actualizado: [planos/planta-m3-rev1.svg](planos/planta-m3-rev1.svg).
El plano original M3 está en [referencias/m3-planta-distribucion.jpeg](referencias/m3-planta-distribucion.jpeg).*

## Dimensiones

### Solar

| Concepto | Medida |
|---|---|
| Frente (avenida) | 29,25 m |
| Fondo | 18,00 m |
| Superficie | 526,5 m² |

### Distribución en franjas (del fondo hacia la avenida)

| Franja | Profundidad | Uso |
|---|---|---|
| 1 | 6,50 m | **Taller**, de extremo a extremo (29,25 m) |
| 2 | 3,50 m | Patio de maniobra, giro y entrega |
| 3 | 3,00 m | Vía interna de carril único, un solo sentido (izquierda → derecha) |
| 4 | 5,00 m | Entrada/salida (4,00 m) + exhibición fila 1 (20,20 m) + oficina (5,05 m) |
| | **18,00 m** | |

### Taller (nave)

| Concepto | Medida / descripción |
|---|---|
| Planta | **29,25 × 6,50 m = 190,1 m²** |
| Altura libre | 6,5 m en el alero, 7,0 m en la cumbrera (doble altura completa) |
| Cubierta | A dos aguas, aluzinc, con franjas translúcidas (lucernarios) |
| Cerramiento | Aluzinc en el fondo y en ambos laterales; frente abierto hacia el patio |
| Estructura | 6 pórticos metálicos @ 5,85 m (uno cada 2 puestos) |
| Piso | Concreto pulido |
| **Capacidad** | **10 vehículos: 10 puestos iguales de 2,925 m** |
| P1 | Fosa de inspección de 1,00 × 4,50 m |
| P2 | Elevador de 2 columnas |
| P3 – P10 | 8 puestos de trabajo |
| Iluminación | Luminarias colgantes LED de alto montaje (HB) |

### Exhibición

| Concepto | Medida |
|---|---|
| Plaza | 2,525 × 5,00 m, sobre grava |
| Fila 1 | 8 plazas (20,20 m), junto a la avenida |
| Total | **8 plazas** |

### Oficina (existente)

| Concepto | Medida / descripción |
|---|---|
| Planta | 5,05 × 6,40 m |
| Nivel 1 | Oficina existente |
| Nivel 2 | Estructura metálica con cristales hacia la vía y el patio |
| Acceso | Escalera metálica exterior por el lado del patio |

### Linderos, accesos y servicios

| Elemento | Descripción |
|---|---|
| Frente | Portón bajo de 4,00 m + verja baja h = 0,80 m (nuevos) |
| Lindero izquierdo | Cerca de aluzinc negra (nueva); el render usa h = 2,50 m de forma provisional |
| Lindero derecho | Muro existente h = 0,60 m + baranda h = 1,10 m |
| Fondo | Muro de fondo del taller (aluzinc) |
| Luminarias exteriores | L1 (entrada) y L2 (junto a la oficina) |
| Agua | A2 (oficina) |

## Modelo 3D

Para verlo, abrir `render/index.html` en Chrome o Edge (requiere internet), o ejecutar:

```powershell
python -m http.server 8000 --directory render
```

y abrir <http://localhost:8000>.

- Girar con el clic izquierdo, desplazar con el clic derecho y hacer zoom con la rueda.
- El panel de la derecha permite cambiar las medidas del taller, el número de puestos y la posición
  de la fosa y del elevador, y mostrar u ocultar la cubierta, las cercas, los autos y las cotas.
- Vistas predefinidas: aérea, perspectiva, planta, taller, interior y desde la calle.
- **Descargar PNG** guarda una imagen del render.
- Las medidas del modelo están en [render/config.js](render/config.js).

## Estructura del repositorio

```
.
├── README.md               Este documento: resumen, plano y dimensiones
├── CLAUDE.md               Contexto e instrucciones para trabajar el proyecto con Claude
├── planos/
│   └── planta-m3-rev1.svg  Planta de distribución actualizada (Rev. 1)
├── referencias/            Plano original M3 y renders de muestra (M2, M3, esquemas A y C)
├── render/
│   ├── index.html          Modelo 3D interactivo (Three.js)
│   └── config.js           Medidas y parámetros del modelo 3D
├── docs/
│   ├── dimensiones.md      Tabla detallada de medidas
│   └── programa-de-necesidades.md   Zonas, instalaciones y trámites
└── presupuesto/            Cotizaciones (pendiente)
```

## Historial de revisiones

| Revisión | Fecha | Cambios |
|---|---|---|
| M3 | 03-12-2026 | Plano original: taller de 14,10 m con 3 bahías (fosa, elevador, lavado) y 14 plazas de exhibición |
| M3 Rev. 1 | 12-2026 | Taller de extremo a extremo (29,25 m) con 10 puestos iguales; se eliminan el lavado, la fila 2 de exhibición y las luminarias L3 y L4 |

## Pendiente

- [ ] Cálculo estructural del taller (perfiles, cimentaciones, anclajes)
- [ ] Verificar que los puestos de 2,925 m son suficientes para trabajar, en especial en el elevador
- [ ] Altura de la cerca de aluzinc
- [ ] Profundidad y drenaje de la fosa
- [ ] Niveles de piso y drenaje pluvial
- [ ] Instalación eléctrica (trifásica) e iluminación
- [ ] Refuerzo de la oficina existente para el nivel 2
- [ ] Permisos municipales
- [ ] Presupuesto
