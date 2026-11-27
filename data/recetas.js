import { RECETAS_OTONO } from './otono.js';
import { RECETAS_INVIERNO } from './invierno.js';
import { RECETAS_PRIMAVERA } from './primavera.js';
import { RECETAS_VERANO } from './verano.js';

export const ESTACIONES = {
  otono: {
    id: 'otono',
    nombre: 'Otoño',
    meses: 'Octubre · Noviembre · Diciembre',
    lema: 'Fuego lento, azúcares caramelizados y aroma a bosque.',
    imagen: 'assets/otono.jpg',
    despensa: [
      'Calabaza violín', 'Boletus y setas', 'Boniato', 'Higos',
      'Granada', 'Uvas negras', 'Salvia fresca', 'Manzana reineta', 'Chalotas'
    ],
    acento: '#b8532a',
    fondoSuave: '#f7ece4'
  },
  invierno: {
    id: 'invierno',
    nombre: 'Invierno',
    meses: 'Enero · Febrero · Marzo',
    lema: 'Tuestes profundos, cítricos vibrantes y platos que abrigan.',
    imagen: 'assets/invierno.jpg',
    despensa: [
      'Alcachofas', 'Puerros de invierno', 'Coliflor', 'Naranja sanguina',
      'Espinacas frescas', 'Apionabo', 'Peras conferencia', 'Avellanas', 'Cebolla dulce'
    ],
    acento: '#3f5a4a',
    fondoSuave: '#e9efeb'
  },
  primavera: {
    id: 'primavera',
    nombre: 'Primavera',
    meses: 'Abril · Mayo · Junio',
    lema: 'Cocciones relámpago, verde brillante y acidez fresca.',
    imagen: 'assets/primavera.jpg',
    despensa: [
      'Espárragos verdes', 'Guisantes frescos', 'Habas tiernas', 'Fresas',
      'Patatas nuevas', 'Cebolleta', 'Menta y albahaca', 'Lubina', 'Limón de flor'
    ],
    acento: '#5a7a3a',
    fondoSuave: '#edf3e6'
  },
  verano: {
    id: 'verano',
    nombre: 'Verano',
    meses: 'Julio · Agosto · Septiembre',
    lema: 'Producto en su cúspide, fuego vivo y mínima intervención.',
    imagen: 'assets/verano.jpg',
    despensa: [
      'Tomate pera y heirloom', 'Melocotón de viña', 'Berenjena', 'Calabacín',
      'Sandía', 'Pimientos de Padrón', 'Bonito del norte', 'Albahaca', 'Burrata'
    ],
    acento: '#c4452b',
    fondoSuave: '#faece8'
  }
};

export const RECETAS = [
  ...RECETAS_OTONO,
  ...RECETAS_INVIERNO,
  ...RECETAS_PRIMAVERA,
  ...RECETAS_VERANO
];
