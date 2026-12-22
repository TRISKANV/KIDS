# KIDS

Experiencia interactiva experimental para Android, desarrollada como aplicación web progresiva (PWA).

## Estado: actualización 0.8 — misiones y mundo reactivo

La rama `development` incorpora un recorrido de tres escenarios, una estructura inicial de pruebas, objetos recogibles, inventario, reacciones sociales persistentes y una primera interacción de riesgo abstracta. La interfaz está adaptada a pantallas táctiles y puede instalarse desde el navegador compatible.

## Probar
Abrir GitHub Pages: https://triskanv.github.io/KIDS/ . En Android, usar el menú del navegador y elegir **Añadir a pantalla de inicio**. La primera carga requiere conexión; luego el shell y los módulos principales pueden abrirse sin conexión.

## Sistemas
- Joystick táctil y acciones contextuales.
- Personajes autónomos con estados, memoria temporal y relaciones.
- Testigos que registran y responden a sucesos cercanos.
- Tres escenarios conectados: patio, pasillo y calle.
- Sistema de misiones con instrucciones institucionales que pueden ignorarse.
- Objetos de escenario e inventario.
- Un objeto de riesgo aparece en la calle; su uso produce una interrupción abstracta, sin representación gráfica explícita, y altera las reacciones del grupo.
- Cierres narrativos que consideran los acontecimientos.
- PWA con manifest y caché de recursos esenciales.

## Controles
Joystick a la izquierda. Acciones sociales y botones contextuales a la derecha. Acercate a un objeto para recogerlo. El botón de uso cambia a **DISPARAR** al recoger el objeto correspondiente.

## Desarrollo
El trabajo se realiza en `development`; `main` permanece separada hasta validar la versión. La actualización todavía requiere pruebas reales de navegación, rendimiento y controles en Android. No se presenta como versión final.
