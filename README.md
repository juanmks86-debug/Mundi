# 🍽️ MUNDI — Descubrí dónde comer

MUNDI es una plataforma gastronómica web orientada a consumidores que permite descubrir opciones para comer, explorar categorías, conocer promociones y encontrar establecimientos de la ciudad de **Perico, Jujuy, Argentina**.

El proyecto busca reunir la oferta gastronómica local en una experiencia digital sencilla, visual y adaptable a celulares, tablets y computadoras.

## 🎯 Objetivo

Facilitar el descubrimiento de establecimientos y propuestas gastronómicas, acercando a los consumidores información útil sobre dónde comer y qué opciones tienen disponibles.

## ✨ Funcionalidades

- **Inicio:** promociones destacadas, ofertas, recomendaciones y selecciones gastronómicas.
- **Categorías:** exploración por tipo de comida y establecimiento.
- **Búsqueda:** búsqueda de locales y productos, también en lenguaje natural.
- **Detalle de producto:** precio, descuento, cantidad, favorito y compartir.
- **Mapa:** consulta de ubicaciones y descubrimiento de establecimientos.
- **Comunidad:** espacio de interacción y contenido para usuarios.
- **Favoritos:** locales y productos guardados, y listas propias.
- **Perfil y configuración:** datos de la cuenta de demostración y cierre de sesión.
- **Notificaciones:** acceso a avisos y novedades.
- **Carrito:** de demostración; no cobra ni envía pedidos.

## 🤖 Funciones inteligentes

Las tres funcionan en el navegador, sin backend.

### 1. Búsqueda en lenguaje natural

Ejemplo: `algo económico en el centro que no sea pizza`. Reconoce categorías, exclusiones, “económico”, precio máximo y “centro”. Usa **reglas propias** (no es un modelo entrenado). Si se pide algo sobre ingredientes o alérgenos (por ejemplo, “sin gluten”), avisa que no tiene esos datos.

Las etiquetas y zonas de `src/ai/catalog.js` son ilustrativas.

### 2. “Recomendado para vos”

**Filtrado basado en contenido** con similitud del coseno. Usa favoritos, carrito, búsquedas y productos vistos en el navegador, y explica cada sugerencia. El historial de búsquedas y vistas se puede borrar. No usa datos de otros usuarios.

### 3. Análisis de opiniones (experimental)

En Comunidad, estima si una opinión es **positiva, neutral o negativa** con un clasificador **Naive Bayes** entrenado con 651 frases **generadas con IA**. El tema (precio, atención o calidad) se detecta con palabras clave.

| Evaluación con frases no usadas al entrenar | Aciertos |
|---|---|
| Validación cruzada de 5 partes (651 frases) | 74 % |
| División de la prueba automática | 71 % (91 de 129) |

Al azar sería cerca del 33 %. Las variantes del modelo se compararon con estos mismos datos y **todavía no se evaluó con opiniones de personas**, por lo que en uso real el resultado puede ser menor. Falla aproximadamente una de cada cuatro veces o más, así que no debe usarse para calificar locales.

### Pendiente

- Evaluar el análisis con opiniones reales, recolectadas con permiso.
- Tendencias gastronómicas, cuando haya datos de uso suficientes.

## 🛠️ Tecnologías

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- JavaScript (ES Modules)
- CSS3
- [React Router](https://reactrouter.com/) 7
- [Lucide React](https://lucide.dev/) para iconografía

## 📱 Diseño

MUNDI sigue un enfoque **Mobile First**: prioriza la experiencia en celulares y adapta su interfaz a tablets y computadoras mediante un diseño responsive.

## 🚀 Instalación y ejecución

### Requisitos

- Node.js
- npm

### Pasos

```bash
# Clonar el repositorio
git clone https://github.com/juanmks86-debug/Mundi.git

# Entrar en la carpeta
cd Mundi

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador.

### Comandos disponibles

```bash
npm run dev      # Inicia el entorno de desarrollo
npm run lint     # Ejecuta ESLint
npm run build    # Genera la versión de producción
npm run preview  # Previsualiza la compilación
node --test tests/unit/*.test.js  # Pruebas de las funciones inteligentes
```

## 🗂️ Estructura general

```text
Mundi/
├── public/          # Recursos estáticos e imágenes
├── src/
│   ├── ai/          # Búsqueda, recomendaciones y análisis de opiniones
│   ├── components/  # Componentes reutilizables
│   ├── pages/       # Vistas y secciones de la aplicación
│   ├── styles/      # Estilos de la interfaz
│   └── utils/       # Funciones auxiliares
├── tests/           # Pruebas del proyecto
├── index.html
├── package.json
└── vite.config.js
```

## 🧪 Estado del proyecto

MUNDI se encuentra en desarrollo. Algunas promociones, establecimientos, imágenes, precios y contenidos pueden ser ilustrativos y formar parte de los datos de demostración (**DEMO**). No deben interpretarse como ofertas comerciales vigentes ni como valoraciones verificadas de establecimientos.

Las funcionalidades y el alcance pueden modificarse a medida que avance el desarrollo.

## 📍 Alcance inicial

La primera etapa del proyecto está enfocada en **Perico, Jujuy, Argentina**.

Demostración en línea: https://mundi-three.vercel.app

## 👨‍💻 Autoría

Proyecto desarrollado por **Juan Israel Flores**.

---

**MUNDI — Descubrí dónde comer.**
