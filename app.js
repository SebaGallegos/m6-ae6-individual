/**
 * Lógica principal de la aplicación de
 * conversión de temperaturas por línea de comandos.
 * 
 * @author Sebastián Gallegos Frías
 */

import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import chalk from 'chalk';

import convert from './helpers/convert.js';

yargs()
  .scriptName("conversor-temperatura")
  .usage('$0 --temp [num] --unidad [c|f]')
  .command(
    '$0',
    'Convierte unidades de temperatura entre Celsius y Fahrenheit', (yargs) => {
      yargs
        .option('temp', {
          describe: 'Valor numerico de la temperatura',
          type: 'number',
          demandOption: true
        })
        .option('unidad', {
          describe: 'Unidad de la temperatura: "c" para Celsius, "f" para Fahrenheit',
          type: 'string',
          demandOption: true
        })
    }, function (argv) {
      const { temp, unidad } = argv;
      if (!['c', 'f'].includes(unidad)) {
        console.warn(chalk.yellow('Unidad no reconocida. Use "c" para Celsius o "f" para Fahrenheit.'));
        return;
      }
      const convertedTemp = convert(temp, unidad);
      const unidadRes = unidad === 'c' ? 'F' : 'C';
      console.log(chalk.green(`La temperatura convertida es: ${convertedTemp.toFixed(2)}°${unidadRes}`));
    })
    .fail((msg, err, yargs) => {
      console.error(chalk.red(`Error: ${msg}`));
      process.exit(1);
    })
    .help()
    .parse(hideBin(process.argv));

