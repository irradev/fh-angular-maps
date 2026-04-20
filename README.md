# MapsApp

MapsApp es una aplicación web desarrollada en Angular cuyo objetivo principal es la exploración y manipulación interactiva de mapas. El proyecto fue construido aplicando principios de arquitectura limpia y diseño modular, con énfasis en la organización del código, separación de responsabilidades y uso de las últimas características del framework.

Más allá de la funcionalidad, este proyecto sirve como práctica sólida de arquitectura basada en componentes standalone, gestión de estado con la nueva reactividad y enrutamiento en Angular, integrando librerías de terceros robustas.

## 🧠 Arquitectura
La aplicación sigue una estructura modular separando claramente las responsabilidades:

- **Pages / Layouts**: Contienen la estructura principal de las vistas, definiendo el contenedor de UI y la lógica de enrutamiento a nivel página.
- **Components**: Widgets y piezas de UI delgadas y reutilizables, que reciben datos y emiten eventos sin conocer el entorno general.
- **Services / API**: Implementaciones concretas de lógica de negocio y comunicación con las librerías de mapas subyacentes.
- **Models / Types**: Definición estricta de interfaces que dictan las estructuras de datos dentro de la app.

Esta estructura permite:
- Mejor mantenibilidad y escalabilidad.
- Código altamente cohesivo y testeable.
- Facilidad para escalar y evolucionar la aplicación.

## 🔄 Gestión de estado
La reactividad se maneja integrando las primitivas modernas de Angular, lo que permite:

- Estado predecible y altamente optimizado en la UI.
- Mejor control del ciclo de vida y rendimiento gracias a la detección de cambios granular, interactuando eficientemente con los eventos asíncronos del mapa.

## 🧭 Navegación
El enrutamiento está implementado con el Angular Router estándar en su modalidad standalone, aprovechando un enfoque moderno para:

- Definir rutas modulares de forma clara.
- Soportar navegación fluida estilo SPA (Single Page Application).

## 🗄️ Mapas y Datos
La aplicación se apoya en librerías profesionales para la renderización de mapas:
- Manipulación avanzada de coordenadas, marcadores y vistas en pantalla completa.
- Estilización y manejo de eventos directamente integrados con el ciclo de vida de los componentes de Angular.

## ✨ UI y experiencia visual
La interfaz está pensada para dar protagonismo total a la vista del mapa:
- Controles de UI superpuestos usando CSS moderno.
- El enfoque principal fue lograr una UI funcional y rápida para las interacciones geográficas del usuario.

## 🛠️ Tecnologías utilizadas
- Angular (v19+) y Standalone Components
- Mapbox GL JS / Librería de renderizado de Mapas
- CSS nativo para layouts fluidos

## 🚀 Instalación y ejecución

### Levantar el proyecto en Dev

1. Clonar el repositorio
2. Instalar dependencias
3. Generar el archivo `.env` basado en el `.env.template`
4. Ejecutar el comando `npm run set-envs` para crear los archivos `environment.ts` y `environment.development.ts`
5. Ejecutar el comando `ng serve` para iniciar el proyecto

Abre tu navegador en `http://localhost:4200/`.

## 📝 Notas finales
Este proyecto está enfocado en buenas prácticas de arquitectura interactuando con APIS de mapas y el uso de las últimas funcionalidades estructurales en Angular. Sirve como base metodológica sólida para aplicaciones frontend que requieren de geolocalización o manejo de datos espaciales.