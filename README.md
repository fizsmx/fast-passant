# FAST PASSANT — Plataforma de Gestión de Pasantías Universitarias (UNIFRANZ)

Repositorio oficial del proyecto **FAST PASSANT**, estructurado bajo **Clean Architecture** (`domain`, `use-cases`, `infrastructure`, `presentation`) con **React 18 + Vite + TypeScript + Tailwind CSS + Vitest**.

## Historias implementadas en el Sprint 1

1. **`SCRUM-44` — Registrar Usuario (`EP-01 Configurar cuenta`)**
   - Registro de nuevos estudiantes con datos académicos (nombre, código estudiantil, carrera, semestre) y generación de enlace de activación.
   - Validación estricta del dominio oficial `@unifranz.edu.bo` (`"Solo se permiten correos institucionales válidos"`).
   - Prevención de cuentas duplicadas (`"Este correo ya tiene una cuenta asociada"`).

2. **`SCRUM-13` — Cambio a Modo Oscuro de la Interfaz (`EP-06 Optimizar plataforma`)**
   - Interruptor de Modo Oscuro / Modo Claro en la barra de navegación.
   - Persistencia de la preferencia visual entre sesiones mediante `localStorage`.
   - Detección automática del tema del sistema operativo (`prefers-color-scheme: dark`) al abrir por primera vez.

3. **`SCRUM-9` — Visualización de Ofertas Compatibles por Perfil (`EP-02 Tramitar postulaciones`)**
   - Filtrado automático del catálogo de ofertas según la carrera y semestre actual del estudiante.
   - Visualización de cupos disponibles actualizados en tiempo real.
   - Alerta informativa cuando no existen vacantes para el nivel académico (`"Actualmente no hay convenios disponibles para tu nivel académico"`).

## Comandos

```bash
npm install
npm test        # Ejecuta la suite de pruebas unitarias de los 3 tickets (Vitest)
npm run build   # Compila para producción
npm run dev     # Levanta el servidor de desarrollo
```
