# Tarea m6-ae6-individual

Desarrollar una aplicación de línea de comandos en Node.js que reciba parámetros para convertir temperaturas entre Celsius y Fahrenheit, aplicando validaciones, colores en consola, mensajes claros de error y el uso del paquete yargs. Se busca que el alumno domine la ejecución controlada de programas y la resolución de errores comunes.

## Instrucciones

1. Clonar el repositorio e instalar las dependencias necesarias con `npm install`. (Debes asegurarte que Node.js esté instalado en tu sistema)

2. Ejecutar la aplicación desde la línea de comandos utilizando Node.js. 

```bash
node app.js --temp <valor> --unidad <C|F>
```

La aplicación debe aceptar los siguientes parámetros:
   - `--temp`: La temperatura a convertir (obligatorio).
   - `--unidad`: La unidad de la temperatura proporcionada, que puede ser 'C' para Celsius o 'F' para Fahrenheit (obligatorio).