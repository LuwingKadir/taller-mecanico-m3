# Brief del proyecto – Taller Mecánico + Exhibición de Vehículos (Modelo M3)

Documento de contexto para el **arquitecto** y para cualquier colaborador (o asistente de IA) que
trabaje en este repositorio. Resume qué se quiere construir, las medidas acordadas y lo que falta definir.

## 1. Objetivo

Construir en un solar de **29,25 × 18,00 m (526,5 m²)** un conjunto formado por:

1. Una **nave industrial para taller mecánico** de doble altura y extremo a extremo del solar,
   con capacidad para **10 vehículos** (estructura metálica, cubierta de aluzinc).
2. Un **área de exhibición de vehículos** (8 plazas sobre grava).
3. Circulación interna (vía de un sentido y patio de maniobra).
4. La **oficina existente**, ampliada a un segundo nivel.

La distribución elegida es el **Modelo M3** (`referencias/m3-planta-distribucion.jpeg`, escala 1:100, A3, 03-12-2026),
con la **revisión 1**: el taller se amplía a todo el frente del solar con 10 puestos iguales, y se eliminan
el lavado y la fila 2 de exhibición.

## 2. Programa y medidas

### Distribución por franjas (del fondo hacia la avenida)

| Franja | Profundidad | Uso |
|---|---|---|
| 1 | 6,50 m | Taller de extremo a extremo (29,25 m) |
| 2 | 3,50 m | Patio de maniobra, giro y entrega |
| 3 | 3,00 m | Vía interna de carril único, un sentido (izquierda → derecha) |
| 4 | 5,00 m | Entrada/salida (4,00 m) + exhibición fila 1 (8 plazas) + oficina (5,05 m) |

### Taller (nave)

- **Planta:** 29,25 × 6,50 m (190,1 m²), ocupando toda la franja del fondo del solar.
- **Capacidad:** 10 vehículos en **10 puestos iguales de 2,925 m**. La fosa y el elevador ocupan cada
  uno un puesto del mismo tamaño que el de un auto:
  - **P1 Fosa:** fosa de inspección de 1,00 × 4,50 m.
  - **P2 Elevador:** elevador de 2 columnas, dentro del ancho del puesto.
  - **P3 – P10:** puestos de trabajo para 8 vehículos.
- **Sin área de lavado.**
- **Estructura:** 6 pórticos cada 5,85 m (uno cada 2 puestos).
- **Altura libre:** 6,5 – 7,0 m (doble altura, completa de extremo a extremo).
- **Cerramiento:** aluzinc en el fondo y en ambos laterales; frente abierto hacia el patio.
- **Cubierta:** a dos aguas con franjas translúcidas (lucernarios).
- **Piso:** concreto pulido.
- **Iluminación:** luminarias altas LED (HB).

### Exhibición

- Plazas de **2,525 × 5,00 m** sobre grava.
- **Fila 1:** 8 plazas (20,20 m), junto a la avenida, detrás de una verja baja de 0,80 m.
- **Fila 2:** eliminada; esa franja la ocupa ahora el taller.

### Oficina (existente)

- Planta de **5,05 × 6,40 m**.
- **Nivel 1:** oficina.
- **Nivel 2:** nueva estructura metálica con cristales hacia la vía y el patio.
- Escalera metálica exterior por el lado del patio.

### Linderos y accesos

| Lado | Cerramiento |
|---|---|
| Frente (avenida) | Portón bajo de 4,00 m (nuevo) + verja baja h = 0,80 m (nueva) + fachada de la oficina |
| Izquierdo | Cerca de aluzinc negra (nueva) |
| Fondo | Muro de fondo del taller (aluzinc) |
| Derecho | Muro existente h = 0,60 m + baranda h = 1,10 m (nueva) |

### Servicios señalados en el plano

- **Luminarias exteriores:** L1 – L4.
- **Puntos de agua:** A2 (oficina). El punto A1 del lavado se elimina.

## 3. Pendiente de definir (para el arquitecto)

- [ ] Cálculo estructural del taller: perfiles, cimentaciones y anclajes.
- [ ] Altura de la cerca de aluzinc (el render usa 2,50 m de forma provisional).
- [ ] Forma de la cubierta del taller. El render supone dos aguas con la cumbrera paralela al frente del taller.
- [ ] Profundidad, escalera y drenaje de la fosa.
- [ ] Niveles de piso, pendientes y drenaje pluvial.
- [ ] Verificar que los puestos de 2,925 m son suficientes para trabajar, en especial el elevador de 2 columnas.
- [ ] Pórticos de 5,85 m de luz longitudinal y su relación con el muro existente del lindero derecho.
- [ ] Instalación eléctrica (trifásica para elevador y compresor) e iluminación.
- [ ] Refuerzo de la oficina existente para el segundo nivel.
- [ ] Permisos municipales y uso de suelo.

## 4. Contenido del repositorio

| Ruta | Contenido |
|---|---|
| `referencias/` | Planta M3 y renders de muestra (M2, M3, esquema A con detalle de la fosa y esquema C) |
| `docs/dimensiones.md` | Tabla completa de medidas (fuente de verdad) |
| `docs/programa-de-necesidades.md` | Zonas, instalaciones y trámites |
| `render/index.html` | Modelo 3D interactivo del conjunto; se abre en el navegador |
| `render/config.js` | Parámetros del modelo 3D (medidas en metros) |
| `planos/` | Planos y croquis del arquitecto |
| `presupuesto/` | Cotizaciones |

Para ver el modelo 3D, abrir `render/index.html` en Chrome o Edge (requiere internet) o ejecutar:

```
python -m http.server 8000 --directory render
```

y después abrir <http://localhost:8000>.

## 5. Convenciones (para quien edite el repositorio)

- Todas las medidas se expresan en **metros**.
- Si cambia una medida, se actualizan **a la vez** `docs/dimensiones.md` y `render/config.js`.
- Los planos nuevos van en `planos/`, con fecha en el nombre, por ejemplo `2026-12-10-planta-estructural.pdf`.
- Las imágenes de referencia van en `referencias/`, con nombres descriptivos.
- Idioma del proyecto: **español**.
