# CLAUDE.md — Taller Mecánico + Exhibición de Vehículos (Modelo M3 Rev. 1)

Este archivo da a Claude, y a quien trabaje con Claude en este repositorio (por ejemplo, el arquitecto),
el contexto del proyecto y la forma de continuar el proceso. El resumen visual, el plano y las tablas
de medidas están en [README.md](README.md).

## Qué es este proyecto

Construcción de una **nave industrial para taller mecánico** con área de exhibición de vehículos,
sobre un solar de **29,25 × 18,00 m (526,5 m²)**.

No es software. El repositorio es la carpeta del proyecto: medidas, planos, referencias, presupuesto y un
modelo 3D paramétrico que se ve en el navegador. Idioma del proyecto: **español**. Unidades: **metros**.

## Estado actual: Modelo M3, Revisión 1

### Franjas (del fondo hacia la avenida)

| Franja | Profundidad | Uso |
|---|---|---|
| 1 | 6,50 m | Taller de extremo a extremo (29,25 m) |
| 2 | 3,50 m | Patio de maniobra, giro y entrega |
| 3 | 3,00 m | Vía interna de un solo sentido (izquierda → derecha) |
| 4 | 5,00 m | Entrada/salida 4,00 m · exhibición fila 1 de 20,20 m · oficina 5,05 m |

### Taller (decisiones tomadas por el propietario)

- **Tamaño:** 29,25 × 6,50 m, con doble altura **completa de extremo a extremo** del solar
  (6,5 m en el alero y 7,0 m en la cumbrera).
- **Capacidad:** **10 vehículos en total**, en **10 puestos iguales de 2,925 m**. La fosa y el elevador
  ocupan cada uno un puesto del mismo tamaño que el de un auto:
  - **P1:** fosa de 1,00 × 4,50 m.
  - **P2:** elevador de 2 columnas.
  - **P3 a P10:** vehículos.
- **Área de lavado:** **eliminada**.
- **Cubierta:** a dos aguas, de aluzinc, con lucernarios.
- **Cerramiento:** aluzinc en el fondo y en los dos laterales; frente abierto al patio.
- **Estructura:** 6 pórticos cada 5,85 m (supuesto del modelo 3D, a validar).

### Resto del solar

- **Exhibición:** 8 plazas de 2,525 × 5,00 m sobre grava (fila 1). La fila 2 se eliminó.
- **Oficina existente:** 5,05 × 6,40 m. El nivel 2 es una estructura metálica con cristales, con
  escalera metálica por el lado del patio.
- **Frente:** portón bajo de 4,00 m y verja baja de 0,80 m.
- **Linderos:** cerca de aluzinc negra a la izquierda; muro existente de 0,60 m con baranda de 1,10 m
  a la derecha.
- **Luminarias exteriores:** solo L1 y L2. Las L3 y L4 se eliminaron.

## Pendiente (trabajo del arquitecto)

- [ ] Cálculo estructural: perfiles, cimentaciones, anclajes y luz real entre pórticos.
- [ ] Validar que los puestos de 2,925 m sirven para trabajar, en especial el elevador de 2 columnas.
- [ ] Altura de la cerca de aluzinc (el modelo usa 2,50 m de forma provisional).
- [ ] Profundidad, escalera y drenaje de la fosa.
- [ ] Niveles de piso, pendientes y drenaje pluvial.
- [ ] Instalación eléctrica trifásica e iluminación.
- [ ] Refuerzo de la oficina existente para el nivel 2.
- [ ] Planos constructivos, permisos y presupuesto.

## Mapa del repositorio

| Ruta | Qué contiene | Cuándo tocarlo |
|---|---|---|
| `README.md` | Resumen, plano, tablas de medidas, historial de revisiones | En cada cambio de diseño |
| `docs/dimensiones.md` | Tabla detallada de medidas: **fuente de verdad** | En cada cambio de medida |
| `render/config.js` | Parámetros del modelo 3D (metros) | En cada cambio de medida |
| `render/index.html` | Modelo 3D (Three.js desde CDN) | Al cambiar la geometría o agregar elementos |
| `planos/planta-m3-rev1.svg` | Planta esquemática acotada (1 m = 30 px, origen en (80, 80)) | Al cambiar la distribución |
| `referencias/` | Plano original M3 y renders de muestra | Solo para agregar archivos; no modificar |
| `docs/programa-de-necesidades.md` | Zonas, instalaciones y trámites | Al cerrar o agregar puntos |
| `planos/`, `presupuesto/` | Entregables del arquitecto y cotizaciones | Al recibir documentos nuevos |

## Cómo trabajar (instrucciones para Claude)

1. **Una medida, cuatro lugares.** Si cambia una medida o la distribución, actualizar en el mismo commit:
   - `docs/dimensiones.md`
   - `render/config.js`
   - `README.md` (tablas y tabla de historial)
   - el plano SVG de `planos/`
   - y esta sección de estado en `CLAUDE.md`.
2. **Revisiones.** Cada cambio de diseño acordado es una revisión nueva (Rev. 2, Rev. 3…):
   - Agregar una fila al historial del README.
   - Crear un plano nuevo, por ejemplo `planos/planta-m3-rev2.svg`. No sobrescribir el anterior.
3. **Verificar el modelo 3D después de cada cambio.** Ejecutar
   `python -m http.server 8000 --directory render`, abrir <http://localhost:8000> y comprobar que no
   hay errores en la consola y que la vista aérea y la del taller se ven bien.
4. **Preguntar antes de asumir.** Las decisiones de diseño son del propietario:
   - Capacidad del taller, plazas de exhibición, qué equipamiento va en cada puesto.
   - Si falta un dato, preguntar en lugar de inventarlo.
   - Si se usa un valor provisional, marcarlo como tal (como la altura de la cerca).
5. **Las medidas del plano original M3 mandan,** salvo lo que cambia cada revisión.
6. **Commits en español,** con mensajes descriptivos. Por ejemplo:
   `Rev. 2: fosa en P10 y elevador en P9`.
7. **No modificar ni borrar** los archivos de `referencias/`.

### Parámetros clave de `render/config.js`

| Parámetro | Qué controla |
|---|---|
| `taller.largo`, `taller.profundidad` | Planta del taller |
| `taller.alturaAlero`, `taller.alturaCumbrera` | Alturas del taller |
| `puestos` | Número de puestos (el ancho de cada uno es `largo / puestos`) |
| `puestoFosa`, `puestoElevador` | En qué puesto va cada uno (0 = no hay) |
| `puestosPorPortico` | Separación entre pórticos, en número de puestos |
| `fila1`, `fila2` | Plazas de exhibición por fila |
| `oficina`, `cercas`, `via`, `porton` | Resto de elementos del solar |
