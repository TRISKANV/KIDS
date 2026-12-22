# KIDS

Experiencia interactiva experimental para Android, desarrollada inicialmente como prototipo web modular.

## Estado: vertical slice 0.5 — recorrido de tres escenas
KIDS ahora tiene un recorrido jugable por tres espacios conectados: patio, pasillo y calle. Cada espacio tiene una identidad visual, un acontecimiento ambiental temporizado y una salida que conduce al siguiente escenario. El recorrido termina cuando el jugador alcanza la salida final; también puede terminarlo antes con el botón TERMINAR.

## Probar
Abrir mediante GitHub Pages. En celular, joystick a la izquierda; acciones a la derecha cuando alguien esté cerca. Para avanzar, explorá el escenario y buscá la salida lateral cuando el propio ritmo de la escena permita continuar.

## Sistemas implementados
- Personajes autónomos con memoria temporal y relaciones.
- Testigos que reaccionan a acciones cercanas.
- Tres escenarios conectados con fondos diferenciados.
- Acontecimientos ambientales que ocurren sin intervención del jugador: una pelota en el patio, una puerta en el pasillo y una sirena distante en la calle.
- Transiciones visuales y progresión hacia un cierre.
- Sin puntuación moral, misiones obligatorias ni mensajes que juzguen las decisiones.

## Próximos módulos
1. Mejorar la puesta en escena y los acontecimientos emergentes.
2. Dar más identidad y variación a los personajes.
3. Crear un desenlace visual y sonoro según las relaciones que quedaron.
4. Pruebas en Android y posterior migración a Godot.

No se utilizan assets del videojuego de referencia.