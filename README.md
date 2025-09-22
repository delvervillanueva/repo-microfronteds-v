# Plataforma de monitoreo académico con microfrontends

Este repositorio contiene una plataforma web pensada para que madres, padres y tutores puedan monitorear el progreso y la asistencia universitaria de sus hijos en tiempo real. La solución se construyó con **Angular 17**, **Module Federation** y **componentes standalone**, respetando principios SOLID y nomenclatura **BEM** en los estilos.

## Estructura general

```
projects/
├── per-shortcuts-mf-wc-shell-development-scb           # Contenedor (host)
├── per-shortcuts-mf-wc-onboarding-development-scb      # MFE de bienvenida
├── per-shortcuts-mf-wc-otp-development-scb             # MFE de validación OTP
├── per-shortcuts-mf-wc-monitoring-development-scb      # MFE de asistencia y reportes
├── per-shortcuts-mf-wc-identity-development-scb        # MFE de biometría
└── shared/ui                                           # Librería de UI compartida
```

Cada microfrontend se ejecuta de manera independiente, pero se integra en el shell mediante Module Federation. La librería `shared/ui` expone componentes de interfaz reutilizables (`shared-page-layout`, `shared-primary-button`, `shared-info-card`) que se comparten como singletons para evitar duplicados.

## Requisitos previos

1. **Node.js 18+** y **npm 9+**.
2. Ejecuta `npm install` en la raíz del proyecto para restaurar las dependencias.
3. Si deseas usar ESLint o pruebas unitarias, instala los navegadores necesarios (por defecto esta plantilla incluye la configuración mínima, pero no ejecuta pruebas por defecto).

## Cómo ejecutar cada microfrontend

> Consejo para principiantes: abre dos terminales. En una levanta el shell y en la otra los remotos que quieras revisar.

1. Shell (host):
   ```bash
   npm run start:shell
   ```
   Se levanta en `http://localhost:4200` y carga dinámicamente el resto de MFEs.

2. Remotos:
   ```bash
   npm run start:onboarding    # http://localhost:4201
   npm run start:otp           # http://localhost:4202
   npm run start:monitoring    # http://localhost:4203
   npm run start:identity      # http://localhost:4204
   ```

   Puedes ejecutar solo los remotos que necesites para tu sesión. El script `npm run start` arranca todos en paralelo con `concurrently`.

## Flujo de navegación

1. **Bienvenida (`/welcome`)** – Microfrontend de onboarding.
2. **Verificación OTP (`/otp`)** – Microfrontend de seguridad.
3. **Panel de asistencia (`/monitoring/attendance`)** – Selección de materia.
4. **Resumen (`/monitoring/summary`)** – Reporte de asistencia.
5. **Biometría (`/biometric`)** – Activación de factores adicionales.

El shell contiene un encabezado con los pasos y un `router-outlet` que recibe las rutas remotas.

## Comunicación entre microfrontends

- Las aplicaciones comparten únicamente contratos de rutas mediante Module Federation (`loadChildren: () => import('monitoring/Routes')`).
- Las transiciones se realizan con el **router de Angular**. Por ejemplo, la selección de una materia navega a `/monitoring/summary` pasando estado con `router.navigate(..., { state })`.
- No hay estado global; cada MFE maneja su propia lógica con señales (`signal`) o formularios reactivos.

## Module Federation y librería compartida

- Cada proyecto tiene un archivo `module-federation.config.js` donde se registran los remotos o las rutas expuestas.
- El shell declara a los remotos con alias cortos (`onboarding`, `otp`, `monitoring`, `identity`).
- `SharedMappings` se utiliza para compartir la librería `@shared/ui`, evitando duplicar componentes en memoria.

## Estilos y buenas prácticas

- Se usa **SASS (SCSS)** con la metodología **BEM** (`.attendance__card--selected`, `.otp__input--invalid`).
- Los colores y tipografías viven en `shared/ui/src/lib/styles/_tokens.scss` para mantener consistencia visual.
- Todos los componentes son *standalone* y respetan el principio de **responsabilidad única**.

## Siguientes pasos sugeridos

1. Agregar almacenamiento persistente (NgRx, signals store o servicios dedicados) para guardar la materia seleccionada entre MFEs.
2. Conectar los componentes con APIs reales de asistencia o WebSockets para actualizaciones en tiempo real.
3. Automatizar despliegues con contenedores independientes para cada microfrontend.

> **Tip:** Si es tu primer proyecto con Module Federation, comienza levantando un solo remoto (por ejemplo `onboarding`) y verifica la integración en el shell antes de añadir los demás. Esto simplifica la depuración.

## Problemas comunes y soluciones

- **Los remotos no cargan en el shell:** confirma que cada puerto (`4201-4204`) está libre y que la URL en `module-federation.config.js` coincide.
- **Error de dependencias al instalar:** asegúrate de tener acceso a npm y de usar versiones compatibles con Angular 17. Ejecuta `npm cache clean --force` si el problema persiste.
- **La navegación pierde el estado seleccionado:** el resumen de asistencia utiliza `window.history.state` como respaldo, pero considera implementar un servicio compartido si necesitas persistencia avanzada.

Con esta base podrás experimentar con MFEs en Angular y adaptar el flujo a las necesidades de tu institución educativa.
