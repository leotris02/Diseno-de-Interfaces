# Guía de estilo del proyecto de pádel

**Leandro Trista Hernández · UT5 · C5**

## Tipografía y contraste

Uso Montserrat para los títulos y Open Sans para el texto, con Arial como alternativa. El contraste mínimo es de 4,5:1 para texto normal y 3:1 para texto grande.

| Elemento | Texto | Fondo | Contraste |
| --- | --- | --- | --- |
| Texto general | #1E1E1E | #F4F6F9 | 15,40:1 |
| Texto de tarjetas | #1E1E1E | #FFFFFF | 16,67:1 |
| Títulos y enlaces | #0A192F | #F4F6F9 | 16,26:1 |
| Cabecera, pie y título sobre la foto | #F4F6F9 | #0A192F | 16,26:1 |
| Botón de reserva | #0A192F | #BFFF00 | 14,68:1 |
| Botón con foco o puntero encima | #0A192F | #DFFF80 | 15,72:1 |

Revisé el Inicio de la C4 con WAVE y obtuve **0 errores de contraste**. Calculé las relaciones de la tabla a partir de los colores del CSS. Mantuve la paleta y el moodboard porque todas estas combinaciones cumplen.

## Navegación con teclado

Al pulsar Tab, el primer enlace permite saltar al contenido. Para identificar el elemento activo añadí un contorno de 3 px con `:focus-visible`, separado otros 3 px del elemento. Uso azul marino sobre fondos claros y verde lima en la cabecera, el pie y el enlace de salto.

La cabecera se desplaza con la página, así que no hace falta añadir `scroll-padding-top`.
