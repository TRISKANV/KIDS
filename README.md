# KIDS

Experiencia interactiva experimental para Android. Se desarrolla primero como prototipo web modular y luego se evaluará su migración a Godot.

## Concepto
KIDS explora convivencia, libertad de decisión y consecuencias. No hay puntuaciones morales ni mensajes que juzguen al jugador. Los personajes secundarios tienen autonomía y reaccionan al contexto.

## Estado
**Prototipo 0.2 — estructura modular inicial.** Incluye movimiento táctil, personajes secundarios, interacciones contextuales y un cierre provisional. No es todavía el juego completo.

## Probar
Abrí `index.html` en un navegador moderno. En celular, usá el joystick izquierdo para moverte y los botones de la derecha para interactuar cuando estés cerca de alguien.

## Estructura
- `src/core`: ciclo principal y estado.
- `src/player`: control del jugador.
- `src/characters`: personajes secundarios.
- `src/interactions`: acciones contextuales.
- `src/crowd`: comportamiento colectivo.
- `src/endings`: selección del cierre.
- `styles`: presentación visual.
- `assets`: recursos visuales y sonoros.
- `docs`: diseño y hoja de ruta.

## Dirección visual
Minimalismo monocromático: fondo claro, figuras oscuras dibujadas a mano, sin rostros ni interfaz invasiva. Los recursos originales se incorporarán en `assets/`; no se reutilizan recursos del juego de referencia.

## Próximas etapas
1. Probar controles y rendimiento en Android.
2. Mejorar movimiento, animaciones y autonomía.
3. Incorporar escenas y consecuencias persistentes.
4. Diseñar finales variables sin etiquetar caminos como buenos o malos.
5. Evaluar migración a Godot.

## Tecnología
HTML, CSS y JavaScript modular (ES modules).