# KIDS

Experiencia interactiva experimental para Android, desarrollada inicialmente como prototipo web modular.

## Estado: vertical slice 0.4 — IA social
Incluye movimiento táctil, personajes autónomos, memoria temporal de eventos, relaciones individuales, conductas de acercamiento y huida, reacciones de testigos y decisiones calculadas desde una instantánea común del grupo.

## Probar
Abrir mediante un servidor estático o GitHub Pages. En celular, joystick a la izquierda; acciones a la derecha cuando alguien esté cerca. El botón TERMINAR permite cerrar la experiencia en cualquier momento.

## Diseño
Minimalismo monocromático, figuras sin rostro, sin puntuación moral ni mensajes que juzguen las decisiones. Los personajes tienen movimiento, estados, recuerdos y vínculos propios. Los finales describen consecuencias, no califican al jugador.

## Sistemas implementados
- Memoria individual con duración limitada y registro de eventos.
- Afinidad entre personajes, que cambia según experiencias compartidas.
- Testigos que recuerdan acciones hostiles o de cuidado y pueden reaccionar.
- Personajes que buscan compañía, consuelan, se alejan o vuelven gradualmente a su rutina.
- Actualización en dos fases para que el orden de la lista no determine quién piensa primero.
- Acción EMPUJAR con dirección calculada desde la posición del jugador.

## Próximos módulos
1. Escenas conectadas y progresión de 10–20 minutos.
2. Objetivos ambientales y eventos emergentes sin tutorial invasivo.
3. Animación 2D dibujada a mano y diseño sonoro original.
4. Pruebas reales en Android y posterior migración a Godot.

No se utilizan assets del videojuego de referencia.