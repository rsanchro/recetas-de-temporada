# De Temporada — Recetario de Mercado

Un recetario doméstico de **cocina muy sabrosa, sencilla y explicada con rigor culinario**, organizado en torno a las cuatro estaciones del año: **Otoño, Invierno, Primavera y Verano**.

Cada receta está pensada para ejecutarse en casa sin complicaciones innecesarias, pero explicando **el porqué de cada técnica** (temperaturas, puntos visuales, emulsiones y contrastes de acidez y textura) para que el resultado esté siempre a la altura de una gran cocina.

## Qué incluye el proyecto

- **Aplicación web interactiva** (`index.html`, `styles.css`, `app.js`, `data/recetas.js`) en Vanilla HTML/CSS/JS sin dependencias ni paso de compilación:
  - Filtrado por estación (**Otoño, Invierno, Primavera, Verano**) con **despensa de temporada** interactiva.
  - Búsqueda instantánea por nombre o ingrediente y filtro por categoría (`Entrante`, `Cuchara`, `Principal`, `Postre`).
  - **Escalador dinámico de raciones** (1 a 12 comensales) con fracciones limpias (`½`, `¼`, `¾`).
  - **Lista de ingredientes interactiva** (checklists para compra y *mise en place*).
  - **Temporizadores integrados paso a paso** con aviso sonoro suave.
  - Guardado de **recetas favoritas** en `localStorage` y vista optimizada para **impresión**.
- **Biblioteca en Markdown** (`recetas/`): las 16 recetas individuales en formato `.md` listas para leer en GitHub, Obsidian o Notion.
- **Fotografía editorial por estación** (`assets/`).

## Índice de recetas

### Otoño
- [Crema sedosa de calabaza asada, mantequilla avellanada y salvia crujiente](recetas/otono/crema-calabaza-beurre-noisette.md)
- [Arroz meloso de boletus, tomillo limón y Parmigiano Reggiano](recetas/otono/arroz-meloso-boletus-parmesano.md)
- [Boniato asado abierto con yogur de tahini, garbanzos crujientes y granada](recetas/otono/boniato-asado-tahini-garbanzos-granada.md)
- [Higos asados al horno con miel de romero, mascarpone batido y pistachos](recetas/otono/higos-asados-miel-romero-mascarpone.md)

### Invierno
- [Puerros a la plancha con vinagreta tibia de avellanas, mostaza antigua y huevo mollet](recetas/invierno/puerros-confitados-vinagreta-avellanas.md)
- [Alcachofas crujientes en flor con aceite de ajo confitado, limón y queso curado](recetas/invierno/alcachofas-en-flor-ajo-limon.md)
- [Garbanzos guisados con coliflor tostada al pimentón, espinacas y picada de almendra](recetas/invierno/garbanzos-coliflor-tostada-pimenton.md)
- [Bizcocho jugoso de aceite de oliva virgen extra, naranja sanguina y cardamomo](recetas/invierno/bizcocho-aove-naranja-sanguina-cardamomo.md)

### Primavera
- [Guisantes frescos salteados con jamón ibérico, cebolleta tierna y yema curada en soja](recetas/primavera/guisantes-salteados-jamon-yema-curada.md)
- [Pasta al limone con espárragos verdes salteados, albahaca y ricotta fresca](recetas/primavera/pasta-al-limone-esparragos-ricotta.md)
- [Lubina a la plancha con piel crujiente sobre crema fresca de habas y menta](recetas/primavera/lubina-piel-crujiente-crema-habas-menta.md)
- [Fresas maceradas al vinagre balsámico envejecido, pimienta negra y crema ligera de vainilla](recetas/primavera/fresas-balsamico-pimienta-crema-vainilla.md)

### Verano
- [Salmorejo cordobés de tomate pera maduro con aceite de albahaca, melocotón a la plancha y jamón](recetas/verano/salmorejo-melocoton-plancha-albahaca.md)
- [Berenjenas asadas y lacadas con miso blanco, miel y sésamo sobre labneh fresco](recetas/verano/berenjenas-lacadas-miso-miel-labneh.md)
- [Ensalada tibia de tomates heirloom, melocotón de viña, burrata rota y aceite de guindilla suave](recetas/verano/ensalada-tomates-heirloom-melocoton-burrata.md)
- [Melocotones a la plancha con caramelo salado de mantequilla, tomillo fresco y helado de nata](recetas/verano/melocotones-plancha-caramelo-tomillo.md)

## Cómo usarlo en local

Al usar módulos ES (`type="module"`), basta con servir la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8000
# o
npx serve .
```
