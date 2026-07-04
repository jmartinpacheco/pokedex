# Pokédex

Aplicación Expo / React Native que consume [PokeAPI](https://pokeapi.co/) para listar Pokémon y ver su detalle (tipos, estadísticas y habilidades), con caché local offline-first en SQLite.

## Requisitos previos

- Node.js 20 LTS o superior
- npm 10+ (viene con Node)
- Para correr en dispositivo/emulador nativo: [Expo Go](https://expo.dev/go) en el teléfono, o Android Studio / Xcode configurados localmente
- Para correr en el navegador no se necesita nada adicional

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start        # abre el menú interactivo de Expo (elegir web / Android / iOS / Expo Go)
npm run web       # abre directamente en el navegador
npm run android   # build + run en un emulador/dispositivo Android
npm run ios       # build + run en un simulador/dispositivo iOS
```

La URL base de la API (`https://pokeapi.co/api/v2/`) está configurada en [app.config.ts](app.config.ts) vía `extra.apiUrl`, y se lee en runtime con `expo-constants` desde [src/api/client.ts](src/api/client.ts).

### Linting y formateo

```bash
npm run lint          # ESLint (eslint-config-expo)
npm run lint:fix       # ESLint con autofix
npm run format        # Prettier --write sobre todo el repo
npm run format:check   # Prettier --check (para CI)
```

### Type-checking

```bash
npx tsc --noEmit
```

## Arquitectura

El proyecto sigue **MVVM** con una separación adicional de capa de negocio (casos de uso) y acceso a datos, inspirada en Clean Architecture:

```
Vista (app/)  →  ViewModel (src/hooks/)  →  Usecase (src/usecases/)  →  Repositorio (src/repositories/)  →  API / SQLite
                        ↓
              Navegación (src/navigation/) — puerto inyectado, no expo-router directo
```

| Capa | Carpeta | Responsabilidad |
|---|---|---|
| Vistas | `app/` | Pantallas de Expo Router (file-based routing). Solo arman el árbol de UI y conectan ViewModels con sus dependencias concretas. |
| ViewModels | `src/hooks/` | Estado de UI (loading/error/data) y traducción de eventos de usuario a llamadas a usecases. No conocen la API ni la base de datos. |
| Casos de uso | `src/usecases/` | Reglas de negocio: política *offline-first* (cache antes que red) y armado del modelo de dominio a partir de las respuestas crudas de la API. |
| Repositorios | `src/repositories/` | Acceso a datos puro (API + SQLite), sin lógica de negocio — solo expone operaciones CRUD/fetch de bajo nivel. |
| API | `src/api/` | Cliente HTTP (`axios`), DTOs de la respuesta de PokeAPI y el servicio que llama a cada endpoint. |
| Base de datos | `src/database/` | Persistencia local con `expo-sqlite` (cache de detalle de Pokémon ya resueltos). |
| Navegación | `src/navigation/` | Puerto `IAppNavigation` + adaptador sobre `expo-router`, para que los ViewModels no dependan del router concreto. |
| Modelos | `src/models/` | Entidades de dominio (`Pokemon`, `TypesPoke`, etc.), independientes de la forma de la API. |
| Constantes | `src/constants/` | Estilos (`StyleSheet`) y rutas centralizadas. |

## Decisiones técnicas principales

- **Inversión de dependencias vía interfaces (puertos):** `IPokemonRepository`, `IPokemonDataSource`, `IPokemonApiService` e `IAppNavigation` desacoplan las capas superiores de sus implementaciones concretas. Cada implementación real se construye con una *factory* (`createPokemonRepository(...)`) que recibe sus dependencias por parámetro con la implementación real como valor por defecto — permite inyectar mocks/otras implementaciones en tests sin tocar el código de producción.
- **Offline-first:** el caso de uso `getPokemonDetail` consulta primero SQLite (`getCachedPokemon`); solo si no existe arma el detalle desde la API y lo persiste. La lista reutiliza este mismo caso de uso por cada Pokémon.
- **Mitigación de N+1:** `getPokemonList` resuelve el detalle de cada Pokémon con concurrencia limitada (`mapWithConcurrency`, máx. 5 a la vez) en lugar de disparar todas las peticiones en paralelo, y el repositorio memoriza en memoria las respuestas de `/type/{id}` (catálogo pequeño y estable) para no repetir requests cuando varios Pokémon comparten tipo.
- **ESLint + Prettier:** se usa la configuración oficial de Expo (`eslint-config-expo`, flat config) más `eslint-config-prettier` para evitar conflictos de reglas de estilo. Se prioriza el linter oficial del framework antes que armar uno desde cero, para mantenerse alineado a las reglas específicas de React Native/Expo (hooks, JSX, plataformas).
- **Metro config para SQLite en web:** se agregó [metro.config.js](metro.config.js) (assetExt `wasm` + headers COOP/COEP) siguiendo la [documentación oficial de expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/#usage-on-web), requerido para que el mismo código de persistencia funcione también en el target web (usado para las capturas de este README).

## Librerías utilizadas

| Librería | Uso | Justificación |
|---|---|---|
| [`expo`](https://docs.expo.dev/) / [`expo-router`](https://docs.expo.dev/router/introduction/) | Runtime y ruteo por archivos | Estándar actual del ecosistema RN; `expo-router` da navegación declarativa basada en la estructura de `app/` sin configurar manualmente un stack navigator. |
| [`axios`](https://axios-http.com/) | Cliente HTTP | API de promesas simple, `baseURL`/headers configurables en un solo punto (`src/api/client.ts`), más ergonómico que `fetch` para este caso. |
| [`expo-sqlite`](https://docs.expo.dev/versions/latest/sdk/sqlite/) | Persistencia local | Habilita la estrategia offline-first (cache de detalle de Pokémon) sin depender de un backend propio. |
| [`expo-image`](https://docs.expo.dev/versions/latest/sdk/image/) | Renderizado de imágenes | Cache de imágenes y mejor rendimiento que el `Image` core de RN para los sprites de Pokémon. |
| [`@expo/vector-icons`](https://icons.expo.fyi/) | Iconografía | Set de íconos (Ionicons) ya integrado con Expo, usado para el botón de cerrar el detalle. |
| [`react-native-safe-area-context`](https://github.com/th3rdwave/react-native-safe-area-context) / [`react-native-screens`](https://github.com/software-mansion/react-native-screens) | Soporte de navegación | Dependencias peer requeridas por `expo-router`/React Navigation para manejo de safe areas y screens nativos. |
| [`react-native-web`](https://necolas.github.io/react-native-web/) | Target web | Permite correr y probar la misma base de código en el navegador (usado para verificar y capturar evidencia). |
| `typescript` | Tipado estático | Contratos explícitos entre capas (DTOs, modelos de dominio, interfaces de puertos). |
| `eslint` + `eslint-config-expo` | Linting | Reglas oficiales de Expo/React Native/React Hooks, evita que se acumulen inconsistencias a medida que crece el proyecto. |
| `prettier` + `eslint-config-prettier` | Formateo | Formato consistente automático; `eslint-config-prettier` apaga las reglas de estilo de ESLint que chocarían con Prettier. |

No se agregaron librerías de validación de esquemas (p. ej. `zod`) ni de manejo de estado global (Redux/Zustand): el árbol de estado es local a cada pantalla y se resuelve bien con hooks + `useState`, así que se evitó la dependencia adicional.

## Evidencia de funcionamiento

> Las capturas fueron tomadas corriendo `npm run web` contra la API real de PokeAPI.

**Lista de Pokémon** (`app/index.tsx`): carga los primeros 21 Pokémon con su imagen y nombre.

![Lista de Pokémon](docs/screenshots/list-view.png)

**Detalle de Pokémon** (`app/pokemon/[id].tsx`): tipos, experiencia, altura, peso, habilidades y estadísticas.

![Detalle de Pokémon](docs/screenshots/detail-view.png)
