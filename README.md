# Taller Mecánico + Exhibición de Vehículos – Modelo M3

Proyecto personal para planificar la construcción de una **nave industrial para taller mecánico**,
junto con un área de exhibición de vehículos, sobre un solar de **29,25 × 18,00 m (526,5 m²)**.
No es un proyecto de software: el repositorio sirve como carpeta organizada y versionada para
referencias, dimensiones, planos, presupuestos y un **render 3D paramétrico**.

## Resumen del Modelo M3

| Elemento | Medida |
|---|---|
| Solar | 29,25 × 18,00 m |
| Taller (nave, esquina fondo-izq.) | 14,10 × 6,50 m · 3 bahías de 4,70 m · altura libre 6,5–7,0 m |
| Bahías | B1 Fosa (1,00 × 4,50 m) · B2 Elevador · B3 Lavado |
| Exhibición | 14 plazas de 2,525 × 5,00 m (fila 1: 8 · fila 2: 6), sobre grava |
| Vía interna | 3,00 m, carril único, un sentido |
| Oficina (existente) | 5,05 × 6,40 m, 2 niveles, escalera metálica |
| Accesos y cercas | Portón 4,00 m · verja baja 0,80 m · cerca aluzinc negra · muro existente + baranda |

Detalle completo en [docs/dimensiones.md](docs/dimensiones.md).

## Estructura

```
.
├── render/
│   ├── index.html          Visor 3D interactivo (Three.js)
│   └── config.js           ⇦ MEDIDAS Y PARÁMETROS del modelo (editar aquí)
├── referencias/            Planta M3, renders de muestra (M2, M3, esquemas A y C)
├── planos/                 Planos y croquis (pendiente)
├── presupuesto/            Cotizaciones y costos (pendiente)
└── docs/
    ├── dimensiones.md
    └── programa-de-necesidades.md
```

## Ver el render 3D

```powershell
python -m http.server 8000 --directory render
```

Abrir <http://localhost:8000> (también funciona con doble clic en `render/index.html`; requiere internet
para cargar la librería 3D).

- Girar: clic izquierdo · Desplazar: clic derecho · Zoom: rueda.
- Panel derecho: medidas del taller, plazas, altura de cerca, mostrar/ocultar cubierta, cercas, autos, cotas.
- Vistas predefinidas: aérea, perspectiva, planta, taller, interior, desde la calle.
- **Descargar PNG** guarda una imagen del render; **Copiar config** copia los valores para pegarlos en `config.js`.

## Estado

- [x] Base del proyecto
- [x] Referencias y medidas del Modelo M3
- [x] Render 3D paramétrico del Modelo M3
- [ ] Definir altura de cerca, niveles, pluvial y profundidad de fosa
- [ ] Planos constructivos y estructura del taller
- [ ] Presupuesto
