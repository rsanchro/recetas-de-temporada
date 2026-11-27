export const RECETAS_PRIMAVERA = [
  {
    id: 'guisantes-salteados-jamon-yema-curada',
    titulo: 'Guisantes frescos salteados con jamón ibérico, cebolleta tierna y yema curada en soja',
    subtitulo: 'Cocción relámpago de primavera: dulzor puro, crujido verde y una yema que actúa de salsa.',
    estacion: 'primavera',
    categoria: 'Entrante',
    tiempo: 20,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Guisantes frescos desgranados', 'Cebolleta tierna', 'Jamón ibérico', 'Menta fresca'],
    porQueFunciona: 'Un salteado de apenas 3 minutos conserva todo el dulzor y crujido del guisante de primavera. La yema reposada 15 minutos en soja adquiere textura de pomada salada y, al romperse en la mesa, envuelve cada guisante.',
    ingredientes: [
      { cantidad: 500, unidad: 'g', nombre: 'guisantes frescos desgranados', nota: 'o extrafinos de alta calidad' },
      { cantidad: 4, unidad: 'ud', nombre: 'yemas de huevo campero muy frescas' },
      { cantidad: 4, unidad: 'cdas', nombre: 'salsa de soja baja en sal', nota: 'para curar las yemas' },
      { cantidad: 2, unidad: 'ud', nombre: 'cebolletas tiernas picadas finas' },
      { cantidad: 80, unidad: 'g', nombre: 'jamón ibérico en virutas finas' },
      { cantidad: 60, unidad: 'ml', nombre: 'caldo suave de jamón o ave' },
      { cantidad: 2, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 15, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: null, unidad: '', nombre: 'Hojas de menta fresca, sal y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Cura las yemas en 15 minutos',
        texto: 'Coloca las 4 yemas en un recipiente pequeño cubiertas con la salsa de soja durante 15 minutos, volteándolas con cuidado a mitad de tiempo.',
        minutos: 15,
        clave: 'No te pases de 20 minutos: superficie ligeramente cuajada e interior fluido.'
      },
      {
        titulo: 'Pocha la cebolleta',
        texto: 'Pocha la cebolleta en sartén con aceite y mantequilla 5 minutos a fuego suave sin dorar.',
        minutos: 5
      },
      {
        titulo: 'Saltea los guisantes en 3 minutos',
        texto: 'Sube el fuego, añade guisantes y el chorrito de caldo. Saltea 2-3 minutos hasta que estén tiernos pero tersos. Apaga el fuego y añade el jamón para que solo se temple.',
        minutos: 3,
        clave: 'El jamón nunca se fríe: con el calor residual libera todo su aroma.'
      },
      {
        titulo: 'Corona con la yema y menta',
        texto: 'Sirve en platos hondos, coloca la yema escurrida en el centro, añade menta fresca picada y pimienta negra.'
      }
    ],
    trucoChef: 'Cuece las vainas vacías 15 minutos en agua para hacer un caldo verde dulcísimo.',
    variante: 'Versión vegetal: cambia el jamón por piñones tostados y ralladura de limón.',
    maridaje: 'Txakoli joven o Cava Brut Nature.'
  },
  {
    id: 'pasta-al-limone-esparragos-ricotta',
    titulo: 'Pasta al limone con espárragos verdes salteados, albahaca y ricotta fresca',
    subtitulo: 'Luminosa, cremosa sin una gota de nata y lista en 20 minutos exactos.',
    estacion: 'primavera',
    categoria: 'Principal',
    tiempo: 20,
    tiempoActivo: 18,
    dificultad: 'Muy fácil',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Espárragos verdes', 'Limón ecológico', 'Albahaca fresca', 'Ricotta'],
    porQueFunciona: 'Emulsionar el agua almidonada de cocción con mantequilla, ralladura de limón y parmesano fuera del fuego crea una salsa brillante que abraza los espárragos crujientes y la ricotta fría.',
    ingredientes: [
      { cantidad: 360, unidad: 'g', nombre: 'tagliatelle, linguine o espaguetis de bronce' },
      { cantidad: 300, unidad: 'g', nombre: 'espárragos verdes frescos', nota: 'cortados al bies en 3 cm' },
      { cantidad: 2, unidad: 'ud', nombre: 'limones ecológicos', nota: 'ralladura de 2 y zumo de 1' },
      { cantidad: 60, unidad: 'g', nombre: 'Parmigiano Reggiano recién rallado fino' },
      { cantidad: 40, unidad: 'g', nombre: 'mantequilla sin sal fría' },
      { cantidad: 120, unidad: 'g', nombre: 'ricotta fresca escurrida' },
      { cantidad: 2, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo entero aplastado' },
      { cantidad: null, unidad: '', nombre: 'Albahaca fresca, sal y abundante pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Cuece la pasta y guarda el agua',
        texto: 'Cuece la pasta en agua bien salada 2 minutos menos de lo que indica el paquete. Reserva siempre 200 ml del agua de cocción.',
        minutos: 8,
        clave: 'El almidón de esa agua es el secreto de la cremosidad.'
      },
      {
        titulo: 'Saltea los espárragos a fuego vivo',
        texto: 'Perfuma el aceite con el ajo 1 minuto y retíralo. Saltea los espárragos 3-4 minutos con sal hasta dorar ligeramente manteniendo el crujido.',
        minutos: 4
      },
      {
        titulo: 'Emulsiona al limone',
        texto: 'Baja el fuego al mínimo, añade la mantequilla, la ralladura de los 2 limones, medio cucharón de agua de la pasta y la pasta escurrida. Remueve 1 minuto.',
        minutos: 2
      },
      {
        titulo: 'Liga fuera del fuego',
        texto: 'Retira del fuego, incorpora el parmesano poco a poco, zumo de limón al gusto y chorritos de agua hasta salsa brillante. Sirve con ricotta fría, pimienta y albahaca.',
        minutos: 2
      }
    ],
    trucoChef: 'Ralla el parmesano muy fino para que se funda al instante en la emulsión sin grumos.',
    variante: 'Añade guisantes frescos en el último minuto de cocción de la pasta.',
    maridaje: 'Pinot Grigio fresco o Sauvignon Blanc mineral.'
  },
  {
    id: 'lubina-piel-crujiente-crema-habas-menta',
    titulo: 'Lubina a la plancha con piel crujiente sobre crema fresca de habas y menta',
    subtitulo: 'Pescado jugoso con piel de cristal sobre un puré verde vibrante de primavera.',
    estacion: 'primavera',
    categoria: 'Principal',
    tiempo: 25,
    tiempoActivo: 18,
    dificultad: 'Sencilla',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Lubina fresca', 'Habas tiernas', 'Menta fresca', 'Limón'],
    porQueFunciona: 'Piel completamente seca + presión de 25 segundos contra la sartén caliente = piel crujiente perfecta. Pelar las habas escaldadas da un puré verde neón sedoso y dulce.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'lomos de lubina (o dorada) con piel y sin espinas' },
      { cantidad: 400, unidad: 'g', nombre: 'habas tiernas desgranadas' },
      { cantidad: 1, unidad: 'ud', nombre: 'cebolleta tierna picada' },
      { cantidad: 12, unidad: 'hojas', nombre: 'menta fresca' },
      { cantidad: 0.5, unidad: 'ud', nombre: 'limón (zumo y ralladura)' },
      { cantidad: 5, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 15, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: null, unidad: '', nombre: 'Sal fina, sal en escamas y pimienta' }
    ],
    pasos: [
      {
        titulo: 'Escalda y pela las habas',
        texto: 'Cuece las habas 3 minutos en agua hirviendo con sal, enfría en agua con hielo y retira la piel gris exterior apretando suavemente con los dedos.',
        minutos: 6,
        clave: 'Pelarlas transforma una textura harinosa en un puré de terciopelo.'
      },
      {
        titulo: 'Tritura la crema de habas y menta',
        texto: 'Pocha la cebolleta 4 minutos con 2 cucharadas de aceite. Tritura las habas peladas con la cebolleta, menta, 2 cucharadas de AOVE, limón y 3-4 cucharadas de agua caliente.',
        minutos: 5
      },
      {
        titulo: 'Marca la lubina por la piel',
        texto: 'Seca muy bien la piel y sala. Coloca los lomos piel abajo en sartén caliente con 1 cucharada de aceite y presiona con espátula 25 segundos. Cocina 3-4 minutos sin moverlos.',
        minutos: 4,
        clave: 'Cocina el 80 % del tiempo por el lado de la piel.'
      },
      {
        titulo: 'Voltea 30 segundos y sirve',
        texto: 'Añade la mantequilla, voltea solo 30-45 segundos y sirve piel crujiente hacia arriba sobre la crema tibia, ralladura de limón y sal en escamas.',
        minutos: 1
      }
    ],
    trucoChef: 'Haz dos cortes superficiales en la piel si los lomos son gruesos para que no se curven.',
    variante: 'Si no encuentras habas, usa guisantes frescos (sin necesidad de pelarlos).',
    maridaje: 'Blanco atlántico fresco y salino (Rías Baixas o Ribeiro).'
  },
  {
    id: 'fresas-balsamico-pimienta-crema-vainilla',
    titulo: 'Fresas maceradas al vinagre balsámico envejecido, pimienta negra y crema ligera de vainilla',
    subtitulo: 'El truco italiano de 3 ingredientes que hace que las fresas sepan al doble de fresa.',
    estacion: 'primavera',
    categoria: 'Postre',
    tiempo: 15,
    tiempoActivo: 8,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Fresas de primavera', 'Vinagre balsámico', 'Pimienta negra', 'Albahaca o menta'],
    porQueFunciona: 'El vinagre balsámico amplifica los aromas florales de la fresa y la pimienta negra recién molida despierta las papilas gustativas sin picar.',
    ingredientes: [
      { cantidad: 500, unidad: 'g', nombre: 'fresas maduras en cuartos' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'azúcar blanquilla o de caña' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'vinagre balsámico de Módena denso' },
      { cantidad: 1, unidad: 'pizca', nombre: 'pimienta negra recién molida (3-4 vueltas)' },
      { cantidad: 200, unidad: 'g', nombre: 'yogur griego o crème fraîche', grupo: 'Crema ligera' },
      { cantidad: 100, unidad: 'ml', nombre: 'nata líquida para montar fría', grupo: 'Crema ligera' },
      { cantidad: 1, unidad: 'cdta', nombre: 'extracto natural de vainilla', grupo: 'Crema ligera' },
      { cantidad: null, unidad: '', nombre: 'Hojas tiernas de albahaca o menta' }
    ],
    pasos: [
      {
        titulo: 'Macera a temperatura ambiente',
        texto: 'Mezcla suavemente las fresas con el azúcar, balsámico y pimienta negra. Deja reposar 15-20 minutos fuera de la nevera hasta que suelten almíbar rubí.',
        minutos: 15,
        clave: 'El frío de la nevera apaga el aroma de la fresa.'
      },
      {
        titulo: 'Monta la crema ligera',
        texto: 'Bate la nata fría con el yogur y la vainilla hasta picos suaves.',
        minutos: 3
      },
      {
        titulo: 'Sirve con hierba fresca',
        texto: 'Coloca crema en copas, reparte las fresas con todo su jugo y termina con albahaca o menta picada.'
      }
    ],
    trucoChef: 'Lava las fresas enteras con el rabito puesto antes de cortarlas para que no absorban agua.',
    variante: 'Desmenuza galletas de mantequilla encima justo al servir.',
    maridaje: 'Moscato d’Asti o té verde frío con menta.'
  },
  {
    id: 'tortilla-jugosa-esparragos-cebolleta',
    titulo: 'Tortilla jugosa de espárragos trigueros, cebolleta tierna y queso tierno',
    subtitulo: 'Cena de primavera en 15 minutos: espárragos crujientes y corazón cremoso.',
    estacion: 'primavera',
    categoria: 'Principal',
    tiempo: 15,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Espárragos trigueros', 'Cebolleta tierna', 'Huevos camperos', 'Queso tierno o Arzúa'],
    porQueFunciona: 'Saltear los espárragos a fuego vivo antes de mezclarlos con el huevo ligeramente batido evita que suelten agua. Un queso fundente de vaca (tipo Arzúa-Ulloa o tetilla) en el centro eleva una tortilla sencilla a plato inolvidable.',
    ingredientes: [
      { cantidad: 6, unidad: 'ud', nombre: 'huevos camperos' },
      { cantidad: 250, unidad: 'g', nombre: 'espárragos trigueros verdes', nota: 'sin base leñosa y en trozos de 2 cm' },
      { cantidad: 2, unidad: 'ud', nombre: 'cebolletas tiernas picadas' },
      { cantidad: 80, unidad: 'g', nombre: 'queso cremoso gallego (Arzúa-Ulloa) o mozzarella fresca en dados' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Sal y pimienta negra recién molida' }
    ],
    pasos: [
      {
        titulo: 'Saltea cebolleta y espárragos',
        texto: 'Pocha la cebolleta 3 minutos con 2 cucharadas de aceite. Sube el fuego, añade los espárragos con una pizca de sal y saltea 3 minutos más hasta que estén dorados pero tersos.',
        minutos: 6
      },
      {
        titulo: 'Mezcla con huevo poco batido',
        texto: 'Bate los huevos solo 15 segundos (sin espumar demasiado) con sal y pimienta. Mezcla dentro los espárragos templados y los dados de queso.',
        minutos: 2
      },
      {
        titulo: 'Cuaja a fuego medio-alto',
        texto: 'Calienta 1 cucharada de aceite en sartén antiadherente de 22 cm, vierte la mezcla, mueve suavemente 20 segundos y cuaja 1 minuto por cada lado para dejarla jugosa por dentro.',
        minutos: 3,
        clave: 'Sácala 15 segundos antes de lo que crees: el calor residual termina de cuajarla.'
      }
    ],
    trucoChef: 'Dobla los espárragos con la mano hasta que se partan solos: siempre rompen justo donde termina la parte fibrosa.',
    variante: 'Añade unos ajos tiernos (ajetes) junto a la cebolleta.',
    maridaje: 'Un vino blanco joven fresco o una cerveza rubia ligera.'
  },
  {
    id: 'patatas-nuevas-crujientes-salsa-verde',
    titulo: 'Patatas nuevas machacadas y crujientes con salsa verde fresca de hierbas y anchoa',
    subtitulo: 'Piel crujiente como cristal, interior tierno y una salsa verde vibrante que lo levanta todo.',
    estacion: 'primavera',
    categoria: 'Entrante',
    tiempo: 35,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Patatas nuevas pequeñas', 'Perejil y menta', 'Alcaparras', 'Limón'],
    porQueFunciona: 'Aplastar las patatas nuevas cocidas multiplica las grietas de la superficie para que se doren crujientes en el horno. La salsa verde picada a cuchillo con anchoa, alcaparras y limón aporta una explosión fresca y salina.',
    ingredientes: [
      { cantidad: 700, unidad: 'g', nombre: 'patatas nuevas pequeñas de piel fina', nota: 'bien lavadas' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 1, unidad: 'manojo', nombre: 'perejil fresco y unas hojas de menta o albahaca', grupo: 'Salsa verde' },
      { cantidad: 3, unidad: 'filetes', nombre: 'anchoas en aceite picadas', grupo: 'Salsa verde' },
      { cantidad: 1, unidad: 'cda', nombre: 'alcaparras escurridas y picadas', grupo: 'Salsa verde' },
      { cantidad: 1, unidad: 'ud', nombre: 'limón (ralladura y medio zumo)', grupo: 'Salsa verde' },
      { cantidad: 6, unidad: 'cdas', nombre: 'aceite de oliva virgen extra', grupo: 'Salsa verde' },
      { cantidad: null, unidad: '', nombre: 'Sal en escamas y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Cuece las patatas con piel',
        texto: 'Cuece las patatas enteras en agua con sal generosa 15 minutos hasta que un cuchillo entre sin resistencia. Escurre y deja secar 2 minutos al vapor.',
        minutos: 15
      },
      {
        titulo: 'Aplasta y dora hasta crujir',
        texto: 'Horno a 220 °C. Pon las patatas en bandeja con papel, aplástalas con la base de un vaso hasta dejarlas de 1,5 cm de grosor, rocía con 3 cucharadas de aceite y sal, y hornea 18-20 minutos hasta que los bordes estén bien crujientes.',
        minutos: 19,
        clave: 'Cuanto más secos estén los bordes antes del horno, más crujientes salen.'
      },
      {
        titulo: 'Pica la salsa verde a cuchillo',
        texto: 'Pica finamente las hierbas, anchoas y alcaparras; mezcla con la ralladura y zumo de limón, los 6 cdas de AOVE y pimienta. Sirve sobre las patatas calientes.'
      }
    ],
    trucoChef: 'Picar la salsa verde a cuchillo (en vez de triturar) mantiene el color verde vivo y evita que amargue el aceite.',
    variante: 'Versión vegana: sustituye las anchoas por aceitunas verdes picadas y una cucharadita de mostaza.',
    maridaje: 'Vermut blanco seco o un blanco verdejo fresco.'
  },
  {
    id: 'pollo-sarten-limon-aceitunas-alcaparras',
    titulo: 'Pollo a la sartén con limón asado, aceitunas verdes, alcaparras y vino blanco',
    subtitulo: 'Una sola sartén, 30 minutos y una salsa mediterránea vibrante de acidez y umami.',
    estacion: 'primavera',
    categoria: 'Principal',
    tiempo: 30,
    tiempoActivo: 15,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Limón de flor', 'Aceitunas verdes', 'Alcaparras', 'Orégano o tomillo'],
    porQueFunciona: 'Dorar unas rodajas finas de limón en la misma sartén carameliza su acidez y elimina el amargor. Junto a las aceitunas, las alcaparras y el vino blanco forman una salsa ligera e irresistible en 15 minutos.',
    ingredientes: [
      { cantidad: 600, unidad: 'g', nombre: 'contramuslos de pollo deshuesados (o pechuga gruesa)' },
      { cantidad: 1, unidad: 'ud', nombre: 'limón ecológico en rodajas muy finas sin semillas' },
      { cantidad: 80, unidad: 'g', nombre: 'aceitunas verdes sin hueso (chafadas)' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'alcaparras escurridas' },
      { cantidad: 3, unidad: 'dientes', nombre: 'ajo laminados' },
      { cantidad: 120, unidad: 'ml', nombre: 'vino blanco seco' },
      { cantidad: 100, unidad: 'ml', nombre: 'caldo de ave' },
      { cantidad: 15, unidad: 'g', nombre: 'mantequilla fría' },
      { cantidad: 2, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Perejil fresco, orégano, sal y pimienta' }
    ],
    pasos: [
      {
        titulo: 'Dora el pollo a fuego vivo',
        texto: 'Salpimienta el pollo y dóralo en sartén amplia con aceite 4 minutos por lado hasta que tenga color dorado bonito. Retira a un plato.',
        minutos: 8
      },
      {
        titulo: 'Carameliza el limón y los aromáticos',
        texto: 'En la misma sartén, dora las rodajas de limón 1 minuto por lado junto con el ajo, aceitunas y alcaparras.',
        minutos: 3
      },
      {
        titulo: 'Desglasa y termina la cocción',
        texto: 'Vierte el vino blanco y el caldo raspando el fondo. Devuelve el pollo con sus jugos y cocina 10 minutos a fuego medio hasta que reduzca un tercio. Apaga, añade la mantequilla fría moviendo la sartén y perejil picado.',
        minutos: 10,
        clave: 'La nuez de mantequilla fría al final liga la salsa sin necesidad de harina.'
      }
    ],
    trucoChef: 'Sírvelo con cuscús o patatas cocidas para absorber cada gota de la salsa de limón.',
    variante: 'Añade un puñado de espárragos troceados en los últimos 4 minutos de cocción.',
    maridaje: 'Un blanco mediterráneo seco (Godello o Assyrtiko).'
  },
  {
    id: 'alcachofas-almejas-salsa-verde',
    titulo: 'Alcachofas tiernas de primavera salteadas con almejas en salsa verde',
    subtitulo: 'Mar y huerta en 25 minutos con un caldito marinero para mojar media barra de pan.',
    estacion: 'primavera',
    categoria: 'Principal',
    tiempo: 25,
    tiempoActivo: 18,
    dificultad: 'Sencilla',
    sabor: 9.5,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Alcachofas tiernas', 'Almejas frescas', 'Perejil', 'Vino blanco'],
    porQueFunciona: 'El dulzor herbáceo de la alcachofa tierna de primavera casa de maravilla con el yodo salino de las almejas. Una cucharadita de harina tostada en el ajo liga el vino blanco y el agua de las almejas en una salsa verde ligera.',
    ingredientes: [
      { cantidad: 6, unidad: 'ud', nombre: 'alcachofas tiernas', nota: 'limpias y en cuartos finos' },
      { cantidad: 500, unidad: 'g', nombre: 'almejas frescas', nota: 'purgadas 30 min en agua fría con sal' },
      { cantidad: 3, unidad: 'dientes', nombre: 'ajo picados finos' },
      { cantidad: 1, unidad: 'cdta', nombre: 'harina de trigo' },
      { cantidad: 120, unidad: 'ml', nombre: 'vino blanco seco' },
      { cantidad: 120, unidad: 'ml', nombre: 'caldo de pescado o agua' },
      { cantidad: 4, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Abundante perejil fresco picado, sal y guindilla opcional' }
    ],
    pasos: [
      {
        titulo: 'Rehoga las alcachofas con el ajo',
        texto: 'En cazuela baja con el aceite, sofríe el ajo 1 minuto sin dorar. Añade las alcachofas en cuartos y rehoga 4 minutos. Espolvorea la cucharadita de harina y remueve 30 segundos.',
        minutos: 6
      },
      {
        titulo: 'Cuece suave en vino blanco',
        texto: 'Vierte el vino blanco y el caldo; cuece tapado a fuego medio 10-12 minutos hasta que las alcachofas estén tiernas y la salsa ligeramente ligada.',
        minutos: 12
      },
      {
        titulo: 'Abre las almejas al final',
        texto: 'Incorpora las almejas escurridas y abundante perejil picado. Tapa 2-3 minutos moviendo la cazuela en vaivén justo hasta que se abran todas. Sirve al instante.',
        minutos: 3,
        clave: 'No cuezas de más las almejas o quedarán gomosas: en cuanto se abran, a la mesa.'
      }
    ],
    trucoChef: 'No añadas sal al final sin probar antes: el jugo de las almejas ya aporta salinidad marina.',
    variante: 'Añade un puñado de guisantes frescos 2 minutos antes de echar las almejas.',
    maridaje: 'Albariño joven o Txakoli bien frío.'
  },
  {
    id: 'tosta-ricotta-limon-guisantes-menta',
    titulo: 'Tosta de ricotta batida con limón, guisantes aplastados, menta y AOVE',
    subtitulo: 'Cena ligera o brunch de primavera en 12 minutos con frescura y textura brutales.',
    estacion: 'primavera',
    categoria: 'Entrante',
    tiempo: 12,
    tiempoActivo: 10,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Guisantes frescos', 'Ricotta fresca', 'Menta', 'Limón'],
    porQueFunciona: 'Batir la ricotta con aceite de oliva y ralladura de limón la transforma en una nube sedosa. Aplastar groseramente la mitad de los guisantes escaldados evita que rueden del pan y libera todo su dulzor.',
    ingredientes: [
      { cantidad: 4, unidad: 'rebanadas', nombre: 'pan de masa madre tostado' },
      { cantidad: 250, unidad: 'g', nombre: 'ricotta fresca escurrida' },
      { cantidad: 250, unidad: 'g', nombre: 'guisantes frescos desgranados' },
      { cantidad: 1, unidad: 'ud', nombre: 'limón (ralladura y medio zumo)' },
      { cantidad: 10, unidad: 'hojas', nombre: 'menta fresca picada' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Sal en escamas, pimienta negra y copos de chile opcionales' }
    ],
    pasos: [
      {
        titulo: 'Escalda y aplasta los guisantes',
        texto: 'Cuece los guisantes 2 minutos en agua hirviendo con sal y enfría rápido bajo el grifo. Aplástalos ligeramente con tenedor junto a 1 cucharada de AOVE, menta, sal y unas gotas de limón.',
        minutos: 4
      },
      {
        titulo: 'Bate la ricotta',
        texto: 'Bate la ricotta con 1 cucharada de AOVE, ralladura de limón, sal y pimienta 1 minuto hasta dejarla cremosa.',
        minutos: 2
      },
      {
        titulo: 'Monta y sirve',
        texto: 'Unta el pan tostado tibio con la ricotta, reparte los guisantes aplastados encima y termina con un hilo de AOVE, sal en escamas y pimienta negra.'
      }
    ],
    trucoChef: 'Unas láminas finísimas de rabanito crujiente encima aportan un contraste picante precioso.',
    variante: 'Corona cada tosta con un huevo poché o unas lascas de salmón ahumado.',
    maridaje: 'Vino espumoso seco o té verde frío.'
  },
  {
    id: 'clafoutis-fresas-limon-almendra',
    titulo: 'Clafoutis tibio de fresas con ralladura de limón y almendra laminada',
    subtitulo: 'Postre francés de 5 minutos de batidora: textura entre flan sedoso y crêpe horneada.',
    estacion: 'primavera',
    categoria: 'Postre',
    tiempo: 40,
    tiempoActivo: 8,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 6,
    ingredientesEstrella: ['Fresas de primavera', 'Limón', 'Almendra laminada', 'Vainilla'],
    porQueFunciona: 'El clafoutis no requiere técnica de pastelería: basta batir huevos, leche, azúcar y poca harina y hornearlo sobre fresas aromáticas. La fruta se confita ligeramente dentro de la crema horneada.',
    ingredientes: [
      { cantidad: 400, unidad: 'g', nombre: 'fresas frescas', nota: 'lavadas, sin rabito y partidas por la mitad' },
      { cantidad: 3, unidad: 'ud', nombre: 'huevos L' },
      { cantidad: 80, unidad: 'g', nombre: 'azúcar' },
      { cantidad: 70, unidad: 'g', nombre: 'harina de trigo común' },
      { cantidad: 250, unidad: 'ml', nombre: 'leche entera' },
      { cantidad: 1, unidad: 'cdta', nombre: 'extracto de vainilla y ralladura de medio limón' },
      { cantidad: 25, unidad: 'g', nombre: 'almendras laminadas' },
      { cantidad: 15, unidad: 'g', nombre: 'mantequilla para engrasar el molde' },
      { cantidad: null, unidad: '', nombre: 'Pizca de sal y azúcar glas para espolvorear' }
    ],
    pasos: [
      {
        titulo: 'Bate la masa en 2 minutos',
        texto: 'Horno a 180 °C. Engrasa con mantequilla una fuente de 24 cm y espolvorea un poco de azúcar. Bate huevos, azúcar, sal, vainilla y ralladura; incorpora la harina y por último la leche hasta una masa líquida lisa.',
        minutos: 4
      },
      {
        titulo: 'Hornea sobre las fresas',
        texto: 'Reparte las fresas en la fuente, vierte la masa por encima, añade las almendras laminadas y hornea 30-35 minutos hasta que suba, los bordes estén dorados y el centro apenas tiemble.',
        minutos: 33,
        clave: 'No lo hornees de más: el centro debe quedar cremoso como un flan.'
      },
      {
        titulo: 'Sirve tibio',
        texto: 'Deja templar 10 minutos (bajará ligeramente, es normal), espolvorea azúcar glas y sirve tibio.'
      }
    ],
    trucoChef: 'Sustituye 20 g de harina por almendra molida para una textura todavía más jugosa.',
    variante: 'En mayo y junio hazlo con cerezas deshuesadas (el clafoutis clásico de Limousin).',
    maridaje: 'Vino blanco dulce ligero o café con leche.'
  }
];
