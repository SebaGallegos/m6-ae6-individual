/**
 * Lógica de conversión de temperaturas.
 * 
 * @author Sebastián Gallegos Frías
 */

function convert(temp, unidad) {
	if (unidad === 'c') {
		// celsius a fahrenheit
		return (temp * 9) / 5 + 32;
	} else {
		// fahrenheit a celsius
    // por como está hecha la validación
    // se entiende que lo único que entra en este bloque
    // es si la unidad es 'f'
		return ((temp - 32) * 5) / 9;
	} 
}

export default convert;