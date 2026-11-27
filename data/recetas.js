export const ESTACIONES = {
  otono: {
    id: 'otono',
    nombre: 'Otoño',
    meses: 'Octubre · Noviembre · Diciembre',
    lema: 'Fuego lento, azúcares caramelizados y aroma a bosque.',
    imagen: 'assets/otono.jpg',
    despensa: [
      'Calabaza violín', 'Boletus y níscalos', 'Boniato', 'Higos',
      'Granada', 'Salvia fresca', 'Castañas', 'Chalotas', 'Uva negra'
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
      'Espinacas frescas', 'Limón', 'Acelgas', 'Avellanas', 'Legumbres'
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
      'Cebolleta', 'Menta y albahaca', 'Lubina', 'Limón de flor', 'Ricotta'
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
      'Tomate pera y heirloom', 'Melocotón de viña', 'Berenjena', 'Albahaca',
      'Calabacín', 'Pimiento verde', 'Sandía', 'AOVE picual', 'Burrata'
    ],
    acento: '#c4452b',
    fondoSuave: '#faece8'
  }
};

export const RECETAS = [
  // =========================================================================
  // OTOÑO
  // =========================================================================
  {
    id: 'crema-calabaza-beurre-noisette',
    titulo: 'Crema sedosa de calabaza asada, mantequilla avellanada y salvia crujiente',
    subtitulo: 'Asar en lugar de hervir concentra el sabor; la mantequilla tostada la lleva a nivel de bistró.',
    estacion: 'otono',
    categoria: 'Cuchara',
    tiempo: 45,
    tiempoActivo: 15,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Calabaza violín', 'Salvia fresca', 'Chalota', 'Pipas de calabaza'],
    porQueFunciona: 'Hervir calabaza diluye su dulzor. Al asarla a 210 °C con chalotas y ajo en camisa, el agua se evapora y los azúcares se caramelizan. El contraste final de la beurre noisette (mantequilla tostada con notas de avellana), la salvia frita crujiente y unas gotas de vinagre de sidra rompe el dulzor y hace que cada cucharada sea adictiva.',
    ingredientes: [
      { cantidad: 1.1, unidad: 'kg', nombre: 'calabaza violín (butternut)', nota: 'pelada, sin semillas y en dados de 3 cm' },
      { cantidad: 3, unidad: 'ud', nombre: 'chalotas', nota: 'peladas y partidas por la mitad' },
      { cantidad: 4, unidad: 'dientes', nombre: 'ajo', nota: 'enteros y con piel (en camisa)' },
      { cantidad: 700, unidad: 'ml', nombre: 'caldo de verduras o ave caliente', nota: 'y un poco más para ajustar' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 50, unidad: 'g', nombre: 'mantequilla sin sal', nota: 'para la beurre noisette' },
      { cantidad: 16, unidad: 'hojas', nombre: 'salvia fresca', nota: 'bien secas' },
      { cantidad: 3, unidad: 'cdas', nombre: 'pipas de calabaza crudas' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de sidra o zumo de limón', nota: 'el toque de acidez clave' },
      { cantidad: null, unidad: '', nombre: 'Sal fina, sal en escamas y pimienta negra recién molida' }
    ],
    pasos: [
      {
        titulo: 'Asa la calabaza hasta caramelizar',
        texto: 'Precalienta el horno a 210 °C con calor arriba y abajo. Mezcla en una bandeja amplia la calabaza, las chalotas y los ajos en camisa con el aceite de oliva, sal generosa y pimienta. Extiende todo en una sola capa sin amontonar (si se amontona, se cuece al vapor en vez de dorarse). Hornea 28-30 minutos hasta que los bordes estén bien tostados y un cuchillo entre sin resistencia.',
        minutos: 30,
        clave: 'Busca bordes oscuros y caramelizados: ahí vive el 70 % del sabor.'
      },
      {
        titulo: 'Tritura en caliente hasta textura de terciopelo',
        texto: 'Pasa la calabaza y las chalotas al vaso de la batidora. Aprieta los dientes de ajo asado desde la base para extraer su pulpa cremosa y añádela (descarta las pieles). Incorpora 600 ml de caldo caliente y tritura a máxima potencia 2 minutos completos hasta obtener una emulsión brillante y sin grumos. Ajusta el espesor con el resto del caldo.',
        minutos: 3,
        clave: 'Añade ahora la cucharada de vinagre de sidra y rectifica de sal: notarás cómo el sabor se despierta al instante.'
      },
      {
        titulo: 'Prepara la mantequilla avellanada y la salvia crujiente',
        texto: 'Derrite la mantequilla en un cazo pequeño de fondo claro a fuego medio. Primero espumará, luego sonará un chisporroteo y empezarán a aparecer motitas doradas en el fondo con un aroma inconfundible a avellana tostada (unos 3-4 minutos). Retira del fuego en ese preciso segundo, añade las hojas de salvia secas y las pipas: chisporrotearán 15 segundos y la salvia quedará crujiente como un cristal.',
        minutos: 4,
        clave: 'No te apartes del cazo: la mantequilla pasa de avellanada a quemada en 20 segundos.'
      },
      {
        titulo: 'Emplata al momento',
        texto: 'Sirve la crema bien caliente en boles templados. Dibuja un hilo generoso de mantequilla avellanada por encima, reparte la salvia crujiente, las pipas tostadas, pimienta negra recién molida y unas escamas de sal.'
      }
    ],
    trucoChef: 'Si quieres una textura de restaurante con estrella, pasa la crema triturada por un colador fino o añade 30 g de mantequilla fría al final del triturado para emulsionar y dar brillo.',
    variante: 'Añade 1 cucharadita de miso blanco al triturar para una profundidad umami brutal sin perder el perfil otoñal.',
    maridaje: 'Un blanco con crianza sobre lías (Godello o Chardonnay sin exceso de madera) o una sidra natural seca.'
  },
  {
    id: 'arroz-meloso-boletus-parmesano',
    titulo: 'Arroz meloso de boletus, tomillo limón y Parmigiano Reggiano',
    subtitulo: 'Sin nata ni trucos: pura técnica de sofrito corto, setas bien doradas y mantecado brillante.',
    estacion: 'otono',
    categoria: 'Principal',
    tiempo: 35,
    tiempoActivo: 25,
    dificultad: 'Sencilla',
    raciones: 4,
    ingredientesEstrella: ['Boletus o setas de temporada', 'Tomillo fresco', 'Chalota', 'Parmigiano Reggiano'],
    porQueFunciona: 'El error habitual con las setas es echarlas todas a la vez a fuego bajo: sueltan agua y se cuecen en gris. Dorándolas a fuego fuerte en tandas con aceite y mantequilla concentramos su umami. Añadir el caldo caliente poco a poco y mantecar fuera del fuego con mantequilla muy fría crea una emulsión sedosa natural.',
    ingredientes: [
      { cantidad: 320, unidad: 'g', nombre: 'arroz carnaroli o bomba', nota: 'carnaroli da la mejor melosidad' },
      { cantidad: 450, unidad: 'g', nombre: 'boletus frescos o mezcla de setas de otoño', nota: 'limpios con pincel o paño húmedo, en láminas gruesas' },
      { cantidad: 2, unidad: 'ud', nombre: 'chalotas', nota: 'picadas muy finas' },
      { cantidad: 2, unidad: 'dientes', nombre: 'ajo', nota: 'picados finos' },
      { cantidad: 120, unidad: 'ml', nombre: 'vino blanco seco o fino de Jerez' },
      { cantidad: 1.1, unidad: 'l', nombre: 'caldo de ave o verduras muy caliente', nota: 'mantenlo hirviendo suave al lado' },
      { cantidad: 70, unidad: 'g', nombre: 'Parmigiano Reggiano 24 meses', nota: 'recién rallado fino' },
      { cantidad: 45, unidad: 'g', nombre: 'mantequilla sin sal muy fría', nota: 'cortada en dados pequeños' },
      { cantidad: 3, unidad: 'ramas', nombre: 'tomillo fresco (o tomillo limón)' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Sal y pimienta negra recién molida' }
    ],
    pasos: [
      {
        titulo: 'Dora las setas a fuego fuerte (sin sal al principio)',
        texto: 'Calienta una sartén amplia con 2 cucharadas de aceite a fuego alto. Añade la mitad de las setas sin amontonarlas y NO las muevas durante 2 minutos para que se doren de verdad. Saltea 1 minuto más, añade un pellizco de sal, hojas de tomillo y retira a un plato. Repite con la otra tanda.',
        minutos: 6,
        clave: 'No salar al principio evita que suelten agua antes de dorarse.'
      },
      {
        titulo: 'Sofríe la base y nacara el arroz',
        texto: 'En una cazuela baja y ancha, pocha las chalotas con 1 cucharada de aceite y una pizca de sal a fuego medio-bajo 5 minutos hasta que estén translúcidas y dulces (sin tostarse). Suma el ajo 30 segundos y añade el arroz. Remueve 2 minutos hasta que los bordes del grano se vuelvan translúcidos y el centro quede blanco opaco.',
        minutos: 7
      },
      {
        titulo: 'Desglasa y cuece con el caldo caliente',
        texto: 'Vierte el vino blanco y deja que se evapore casi por completo mientras raspas el fondo. Incorpora dos tercios de las setas doradas (reserva las más bonitas para coronar) y añade caldo caliente hasta cubrir el arroz. Cuece a fuego medio-vivo 16 minutos añadiendo caldo poco a poco conforme lo pida y removiendo con suavidad para liberar el almidón.',
        minutos: 16,
        clave: 'El grano debe quedar al dente: tierno por fuera con un punto mínimo de firmeza en el centro.'
      },
      {
        titulo: 'Manteca fuera del fuego',
        texto: 'Cuando quede un dedo de caldo fluido, apaga el fuego y deja reposar 1 minuto exacto. Añade la mantequilla muy fría y el parmesano rallado. Remueve enérgicamente con movimientos envolventes durante 45 segundos hasta que ligue en una crema brillante. Sirve al instante con las setas reservadas, tomillo fresco y pimienta negra.',
        minutos: 2,
        clave: 'El reposo de 1 minuto antes de añadir el queso evita que las proteínas se fundan en hilos.'
      }
    ],
    trucoChef: 'Si usas 15 g de boletus deshidratados rehidratados en el caldo caliente, multiplicas por tres el perfume de bosque incluso usando champiñones portobello y setas de cardo del súper.',
    variante: 'Sustituye el parmesano por queso curado de oveja manchego viejo y el vino blanco por oloroso de Jerez para una versión ibérica espectacular.',
    maridaje: 'Pinot Noir ligero, Mencía de la Ribeira Sacra o un fino en rama bien fresco.'
  },
  {
    id: 'boniato-asado-tahini-garbanzos-granada',
    titulo: 'Boniato asado abierto con yogur de tahini, garbanzos crujientes y granada',
    subtitulo: 'Dulce, ácido, especiado y crujiente en un plato facilísimo que siempre sorprende.',
    estacion: 'otono',
    categoria: 'Principal',
    tiempo: 40,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Boniato', 'Granada', 'Cilantro o perejil', 'Limón'],
    porQueFunciona: 'El boniato asado boca abajo contra la bandeja caliente desarrolla una costra caramelizada increíble mientras su interior queda como una crema. El yogur griego con tahini y limón aporta frescura y untuosidad, los garbanzos especiados dan el crujido salado y la granada limpia el paladar en cada bocado.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'boniatos medianos', nota: 'lavados con piel y partidos a lo largo por la mitad' },
      { cantidad: 400, unidad: 'g', nombre: 'garbanzos cocidos', nota: 'escurridos y muy bien secados con papel de cocina' },
      { cantidad: 1, unidad: 'cdta', nombre: 'pimentón ahumado de la Vera' },
      { cantidad: 1, unidad: 'cdta', nombre: 'comino molido' },
      { cantidad: 0.5, unidad: 'cdta', nombre: 'ajo en polvo' },
      { cantidad: 200, unidad: 'g', nombre: 'yogur griego natural sin azúcar', grupo: 'Salsa de tahini' },
      { cantidad: 2, unidad: 'cdas', nombre: 'tahini (pasta de sésamo)', grupo: 'Salsa de tahini' },
      { cantidad: 1, unidad: 'ud', nombre: 'limón (zumo y ralladura)', grupo: 'Salsa de tahini' },
      { cantidad: 0.5, unidad: 'ud', nombre: 'granada desgranada', grupo: 'Para rematar' },
      { cantidad: 4, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Hojas de cilantro o perejil fresco, sal en escamas y pimienta' }
    ],
    pasos: [
      {
        titulo: 'Asa los boniatos boca abajo',
        texto: 'Precalienta el horno a 210 °C. Unta la carne de las mitades de boniato con 2 cucharadas de aceite y sal, y colócalas con el corte hacia abajo sobre papel de hornear. Hornea 30-35 minutos hasta que al pinchar la piel se noten completamente blandos.',
        minutos: 32,
        clave: 'Asarlos con el corte hacia abajo crea una caramelización uniforme y evita que se resequen.'
      },
      {
        titulo: 'Tuesta los garbanzos especiados',
        texto: 'Mezcla los garbanzos bien secos con 2 cucharadas de aceite, el pimentón, el comino, el ajo en polvo y sal. En los últimos 18 minutos de horneado de los boniatos, añádelos a la misma bandeja (o en otra) bien separados hasta que queden dorados y crujientes.',
        minutos: 18,
        clave: 'Cuanto más secos estén los garbanzos antes de entrar al horno, más crujientes saldrán.'
      },
      {
        titulo: 'Bate la crema de yogur y tahini',
        texto: 'Mezcla en un bol el yogur griego, el tahini, el zumo de medio limón, una pizca de sal y 1 o 2 cucharadas de agua fría hasta que quede una salsa fluida y sedosa.',
        minutos: 3
      },
      {
        titulo: 'Abre y monta en caliente',
        texto: 'Dale la vuelta a los boniatos humeantes, aplasta suavemente el centro con un tenedor para crear un lecho, añade una buena cucharada de crema de yogur y tahini, corona con los garbanzos crujientes, los granos de granada, la ralladura de limón, cilantro fresco y un hilo de AOVE.'
      }
    ],
    trucoChef: 'Añade una pizca de pimienta de Alepo o copos de chile a los garbanzos si te gusta un toque picante suave que contraste con el boniato.',
    variante: 'Si quieres añadir proteína extra, desmiga 80 g de queso feta por encima o acompaña con pechuga de pollo especiada a la plancha.',
    maridaje: 'Cerveza artesanal estilo Saison o un rosado seco con nervio.'
  },
  {
    id: 'higos-asados-miel-romero-mascarpone',
    titulo: 'Higos asados al horno con miel de romero, mascarpone batido y pistachos',
    subtitulo: 'El postre más elegante del otoño se prepara en 20 minutos y huele a casa de campo.',
    estacion: 'otono',
    categoria: 'Postre',
    tiempo: 20,
    tiempoActivo: 8,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Higos frescos maduros', 'Romero fresco', 'Miel cruda', 'Naranja'],
    porQueFunciona: 'El calor del horno transforma el interior del higo en una confitura tibia natural en apenas 12 minutos. El mascarpone sin azúcar (o apenas endulzado) y las escamas de sal cortan el dulzor de la miel y resaltan el perfume resinoso del romero.',
    ingredientes: [
      { cantidad: 12, unidad: 'ud', nombre: 'higos frescos maduros pero firmes' },
      { cantidad: 3, unidad: 'cdas', nombre: 'miel floral o de romero' },
      { cantidad: 2, unidad: 'ramitas', nombre: 'romero fresco' },
      { cantidad: 20, unidad: 'g', nombre: 'mantequilla sin sal', nota: 'en trocitos diminutos' },
      { cantidad: 200, unidad: 'g', nombre: 'queso mascarpone frío' },
      { cantidad: 40, unidad: 'ml', nombre: 'nata líquida para montar (o yogur griego)' },
      { cantidad: 1, unidad: 'ud', nombre: 'naranja (solo la ralladura fina)' },
      { cantidad: 40, unidad: 'g', nombre: 'pistachos tostados', nota: 'picados groseramente' },
      { cantidad: null, unidad: '', nombre: 'Un pellizco de sal en escamas' }
    ],
    pasos: [
      {
        titulo: 'Corta los higos en flor',
        texto: 'Precalienta el horno a 200 °C. Lava y seca los higos con cuidado. Haz un corte en cruz desde la punta hasta dos tercios de su altura sin llegar a separarlos del todo, y presiona suavemente la base para que se abran como una flor.',
        minutos: 4
      },
      {
        titulo: 'Asa con miel, romero y mantequilla',
        texto: 'Coloca los higos muy juntos en una fuente pequeña de horno (así sus jugos no se queman). Reparte encima un trocito diminuto de mantequilla, riega con la miel y coloca las ramitas de romero entre ellos. Hornea 12-14 minutos hasta que burbujeen y los bordes se doren ligeramente.',
        minutos: 13,
        clave: 'Si la fuente es demasiado grande, la miel se extiende y se quema. Úsala ajustada.'
      },
      {
        titulo: 'Aligera el mascarpone',
        texto: 'Mientras se asan, bate con varillas a mano el mascarpone frío con la nata (o yogur) y la mitad de la ralladura de naranja durante 1 minuto hasta que quede aireado y suave.',
        minutos: 2
      },
      {
        titulo: 'Sirve tibio contra frío',
        texto: 'Extiende una nube de mascarpone en platos individuales, coloca 3 higos tibios encima, riega con el almíbar caliente de la fuente, espolvorea los pistachos, el resto de ralladura de naranja y un pellizco minúsculo de sal en escamas.'
      }
    ],
    trucoChef: 'Un chorrito de Pedro Ximénez o vinagre balsámico envejecido en la fuente justo al salir del horno multiplica la complejidad aromática.',
    variante: 'A finales de otoño, cuando ya no hay higos, esta misma receta funciona de maravilla con peras conferencia cortadas por la mitad.',
    maridaje: 'Vino dulce de Moscatel joven o un té negro Earl Grey recién hecho.'
  },

  // =========================================================================
  // INVIERNO
  // =========================================================================
  {
    id: 'puerros-confitados-vinagreta-avellanas',
    titulo: 'Puerros a la plancha con vinagreta tibia de avellanas, mostaza antigua y huevo mollet',
    subtitulo: 'Un clásico de bistró parisino: humilde, barato y absolutamente irresistible.',
    estacion: 'invierno',
    categoria: 'Entrante',
    tiempo: 30,
    tiempoActivo: 18,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Puerros de invierno', 'Avellanas tostadas', 'Chalota', 'Huevos camperos'],
    porQueFunciona: 'El puerro de invierno, dulce por las heladas, se vuelve mantecoso al confitarse brevemente y adquiere notas ahumadas al marcarlo en sartén. La vinagreta tibia con mostaza en grano y avellanas tostadas se funde con la yema líquida del huevo mollet formando una salsa instantánea.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'puerros gruesos de invierno', nota: 'solo la parte blanca y verde clara' },
      { cantidad: 4, unidad: 'ud', nombre: 'huevos camperos a temperatura ambiente' },
      { cantidad: 50, unidad: 'g', nombre: 'avellanas tostadas peladas', nota: 'picadas gruesas', grupo: 'Vinagreta' },
      { cantidad: 1, unidad: 'ud', nombre: 'chalota pequeña', nota: 'picada muy fina', grupo: 'Vinagreta' },
      { cantidad: 1, unidad: 'cda', nombre: 'mostaza antigua (en grano)', grupo: 'Vinagreta' },
      { cantidad: 2, unidad: 'cdas', nombre: 'vinagre de Jerez reserva', grupo: 'Vinagreta' },
      { cantidad: 6, unidad: 'cdas', nombre: 'aceite de oliva virgen extra suave', grupo: 'Vinagreta' },
      { cantidad: 15, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: null, unidad: '', nombre: 'Cebollino o perejil fresco, sal en escamas y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Cuece los puerros en su punto exacto',
        texto: 'Corta los puerros en cilindros de 12 cm, hazles un corte superficial longitudinal para lavar bien la tierra bajo el grifo y átalos suavemente o ponlos ordenados en una sartén honda. Cúbrelos a mitad de altura con agua con sal y una nuez de mantequilla, tapa y cuece a fuego medio 10-12 minutos hasta que una brocheta los atraviese sin esfuerzo.',
        minutos: 12,
        clave: 'No los pases de cocción: deben estar tiernos pero enteros para poder dorarlos.'
      },
      {
        titulo: 'Prepara los huevos mollet de 6 minutos y medio',
        texto: 'Pon un cazo con agua a hervir suavemente. Introduce los huevos con cuchara y cuece exactamente 6 minutos y 30 segundos. Pásalos de inmediato a un bol con agua y hielo durante 3 minutos para cortar la cocción y facilitar el pelado.',
        minutos: 7,
        clave: 'A los 6 min 30 s la clara está cuajada firme y la yema queda cremosa como miel.'
      },
      {
        titulo: 'Emulsiona la vinagreta de avellanas',
        texto: 'En un bol mezcla la chalota picada con el vinagre de Jerez y una pizca de sal (deja reposar 3 minutos para suavizar la chalota). Añade la mostaza antigua y bate con tenedor mientras incorporas el aceite en hilo. Suma las avellanas picadas y pimienta negra.',
        minutos: 4
      },
      {
        titulo: 'Dora los puerros y emplata',
        texto: 'Seca muy bien los puerros con papel de cocina, pártelos a lo largo por la mitad y márcalos con el corte hacia abajo en una sartén caliente con un hilo de aceite 3 minutos hasta que queden bien caramelizados. Colócalos en una fuente, báñalos con la vinagreta tibia, pon los huevos pelados y abiertos encima y termina con cebollino y sal en escamas.',
        minutos: 3
      }
    ],
    trucoChef: 'Guarda el agua de cocción de los puerros: es un caldo dulce y aromático perfecto para tu próxima crema o arroz.',
    variante: 'Cambia las avellanas por nueces tostadas y añade unas lascas finas de queso Comté o Idiazábal.',
    maridaje: 'Un Albariño con algo de botella o un blanco seco del Loira (Chenin Blanc).'
  },
  {
    id: 'alcachofas-en-flor-ajo-limon',
    titulo: 'Alcachofas crujientes en flor con aceite de ajo confitado, limón y queso curado',
    subtitulo: 'Hojas exteriores crujientes como patatas chips y corazón fundente en media hora.',
    estacion: 'invierno',
    categoria: 'Entrante',
    tiempo: 30,
    tiempoActivo: 18,
    dificultad: 'Sencilla',
    raciones: 4,
    ingredientesEstrella: ['Alcachofas de invierno', 'Limón', 'Ajo', 'Queso curado de oveja'],
    porQueFunciona: 'La doble cocción (primero tiernas en agua o vapor, luego aplastadas y doradas en sartén con buen aceite) elimina la dureza fibrosa y convierte las puntas en pétalos crujientes. La ralladura de limón al final contrarresta el amargor elegante de la alcachofa.',
    ingredientes: [
      { cantidad: 8, unidad: 'ud', nombre: 'alcachofas frescas y apretadas' },
      { cantidad: 1, unidad: 'ud', nombre: 'limón (mitad para el agua, ralladura para servir)' },
      { cantidad: 4, unidad: 'dientes', nombre: 'ajo', nota: 'laminados gruesos' },
      { cantidad: 6, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 40, unidad: 'g', nombre: 'queso curado de oveja o parmesano', nota: 'en lascas con pelador' },
      { cantidad: null, unidad: '', nombre: 'Perejil fresco picado, sal en escamas y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Limpia sin miedo hasta el corazón tierno',
        texto: 'Retira las hojas exteriores duras hasta que las hojas muestren color verde pálido y amarillo en la base. Corta 2 cm de las puntas, pela el tallo con un pelador (¡es la parte más dulce!) y recorta la base para que se mantengan de pie. Sumérgelas en agua fría con el zumo de medio limón mientras terminas.',
        minutos: 8,
        clave: 'Si dudas si una hoja está dura, quítala: la diferencia entre una buena y una gran alcachofa es pelar sin timidez.'
      },
      {
        titulo: 'Cuece hasta que el corazón ceda',
        texto: 'Cuece las alcachofas enteras en agua hirviendo con sal (o al vapor) durante 12-14 minutos hasta que al pinchar la base con un cuchillo entre suavemente. Escúrrelas boca abajo sobre un paño limpio 3 minutos para que suelten toda el agua.',
        minutos: 14
      },
      {
        titulo: 'Aplasta en flor y dora en aceite de ajo',
        texto: 'Calienta el aceite de oliva a fuego medio-bajo con los ajos laminados 2 minutos hasta que perfumen el aceite sin quemarse; retira los ajos crujientes a un plato. Sube el fuego a medio-alto. Abre cada alcachofa suavemente con los dedos presionándola boca abajo sobre la tabla hasta darle forma de flor, y ponlas en la sartén boca abajo.',
        minutos: 5,
        clave: 'Presiona suavemente con una espátula y dora 3-4 minutos hasta que las puntas estén tostadas y crujientes.'
      },
      {
        titulo: 'Remata con frescura',
        texto: 'Coloca las flores boca arriba en una fuente, reparte el aceite tibio de la sartén, los ajos dorados, sal en escamas, ralladura fresca de limón, perejil y las lascas de queso curado.'
      }
    ],
    trucoChef: 'Secar las alcachofas antes de tocar la sartén es innegociable: el agua impide el crujido y hace saltar el aceite.',
    variante: 'Sustituye el queso curado por virutas de jamón ibérico o un par de anchoas de Santoña picadas en el aceite tibio.',
    maridaje: 'Manzanilla de Sanlúcar o Fino bien frío (el maridaje legendario con alcachofas).'
  },
  {
    id: 'garbanzos-coliflor-tostada-pimenton',
    titulo: 'Garbanzos guisados con coliflor tostada al pimentón, espinacas y picada de almendra',
    subtitulo: 'Cuchara de diario con sabor de guiso de domingo, lista en 35 minutos.',
    estacion: 'invierno',
    categoria: 'Cuchara',
    tiempo: 35,
    tiempoActivo: 20,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Coliflor', 'Espinacas frescas', 'Garbanzos', 'Almendras tostadas'],
    porQueFunciona: 'La coliflor hervida suele resultar insípida y olorosa; en cambio, dorada a fuego vivo en la propia cazuela desarrolla notas dulces a fruto seco. La picada rápida de almendra tostada, ajo y perejil liga el caldo con cuerpo sin necesidad de harina ni horas de cocción.',
    ingredientes: [
      { cantidad: 450, unidad: 'g', nombre: 'coliflor', nota: 'en ramilletes pequeños de bocado' },
      { cantidad: 500, unidad: 'g', nombre: 'garbanzos cocidos de buena calidad', nota: 'enjuagados y escurridos' },
      { cantidad: 150, unidad: 'g', nombre: 'espinacas frescas de invierno', nota: 'lavadas' },
      { cantidad: 1, unidad: 'ud', nombre: 'cebolla dulce', nota: 'picada fina' },
      { cantidad: 3, unidad: 'dientes', nombre: 'ajo', nota: '2 para el sofrito y 1 para la picada' },
      { cantidad: 2, unidad: 'cdas', nombre: 'tomate triturado natural o concentrado' },
      { cantidad: 1.5, unidad: 'cdtas', nombre: 'pimentón ahumado de la Vera (dulce o agridulce)' },
      { cantidad: 600, unidad: 'ml', nombre: 'caldo de verduras o ave' },
      { cantidad: 35, unidad: 'g', nombre: 'almendras tostadas con piel', grupo: 'Picada' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de Jerez (o zumo de limón)', grupo: 'Picada' },
      { cantidad: 4, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Perejil fresco, sal y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Tuesta la coliflor primero',
        texto: 'Calienta una cazuela amplia con 2 cucharadas de aceite a fuego medio-alto. Añade los ramilletes de coliflor con una pizca de sal y dóralos 5-6 minutos removiendo poco, hasta que tengan manchas bien tostadas. Retira a un plato.',
        minutos: 6,
        clave: 'Ese tueste inicial elimina el olor sulfuroso y aporta un dulzor increíble al guiso.'
      },
      {
        titulo: 'Construye un sofrito concentrado',
        texto: 'En la misma cazuela añade 2 cucharadas de aceite y pocha la cebolla con sal a fuego medio 8 minutos hasta que esté bien dorada. Añade 2 dientes de ajo picados 30 segundos, luego el tomate y sofríe 3 minutos hasta que pierda el agua. Aparta un segundo del fuego, añade el pimentón y remueve rápido para que no amargue.',
        minutos: 12
      },
      {
        titulo: 'Guisado corto y picada de almendra',
        texto: 'Devuelve la cazuela al fuego, añade los garbanzos, la coliflor tostada y el caldo. Cuece a hervor suave 10 minutos. Mientras tanto, maja en un mortero (o pica) las almendras tostadas con el diente de ajo restante, un puñado de perejil y una pizca de sal, y deslíelo con dos cucharadas del caldo caliente.',
        minutos: 10
      },
      {
        titulo: 'Liga, añade las espinacas y reposa',
        texto: 'Vierte la picada en la cazuela y cuece 3 minutos más: verás cómo el caldo se vuelve cremoso y brillante. Apaga el fuego, incorpora las espinacas frescas (se cocinarán solo con el calor residual manteniendo su verde vivo) y termina con la cucharada de vinagre de Jerez.',
        minutos: 4,
        clave: 'Un chorrito de vinagre de Jerez al final levanta todos los sabores del pimentón y la legumbre.'
      }
    ],
    trucoChef: 'Si machacas 2 cucharadas de los propios garbanzos con un tenedor antes de echarlos, el caldo gana todavía más cuerpo.',
    variante: 'Añade un huevo escalfado encima de cada plato hondo o unas lascas de bacalao desalado en los últimos 3 minutos de cocción.',
    maridaje: 'Un tinto joven con fruta fresca (Garnacha de Gredos o Rioja joven) o un oloroso seco.'
  },
  {
    id: 'bizcocho-aove-naranja-sanguina-cardamomo',
    titulo: 'Bizcocho jugoso de aceite de oliva virgen extra, naranja sanguina y cardamomo',
    subtitulo: 'Miga tierna y perfumada que está aún más buena al día siguiente.',
    estacion: 'invierno',
    categoria: 'Postre',
    tiempo: 50,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    raciones: 8,
    ingredientesEstrella: ['Naranja sanguina', 'AOVE suave', 'Yogur griego', 'Cardamomo'],
    porQueFunciona: 'El aceite de oliva mantiene el bizcocho húmedo durante días (a diferencia de la mantequilla, que solidifica en frío). Frotar la ralladura de naranja con el azúcar antes de empezar rompe las glándulas de aceite esencial de la piel y perfuma toda la masa.',
    ingredientes: [
      { cantidad: 3, unidad: 'ud', nombre: 'huevos L a temperatura ambiente' },
      { cantidad: 180, unidad: 'g', nombre: 'azúcar blanco o de caña claro' },
      { cantidad: 2, unidad: 'ud', nombre: 'naranjas sanguinas (o de zumo)', nota: 'ralladura de las 2 y 90 ml de su zumo' },
      { cantidad: 120, unidad: 'ml', nombre: 'aceite de oliva virgen extra suave (arbequina)' },
      { cantidad: 125, unidad: 'g', nombre: 'yogur griego natural' },
      { cantidad: 220, unidad: 'g', nombre: 'harina de trigo común' },
      { cantidad: 10, unidad: 'g', nombre: 'levadura química (polvo de hornear)' },
      { cantidad: 0.5, unidad: 'cdta', nombre: 'cardamomo verde molido', nota: 'o canela si prefieres' },
      { cantidad: 0.5, unidad: 'cdta', nombre: 'sal fina' }
    ],
    pasos: [
      {
        titulo: 'Infusiona el azúcar con los dedos',
        texto: 'Precalienta el horno a 175 °C y forra un molde redondo de 20-22 cm con papel de hornear. En un bol grande, pon el azúcar y la ralladura fina de las dos naranjas. Frótalos entre los dedos durante 1 minuto hasta que el azúcar parezca arena húmeda y huela intensamente a cítrico.',
        minutos: 3,
        clave: 'Este gesto de 60 segundos es el secreto de pastelería para un aroma espectacular.'
      },
      {
        titulo: 'Emulsiona los líquidos',
        texto: 'Añade los huevos al azúcar perfumado y bate con varillas 2 minutos hasta que espume ligeramente. Incorpora el aceite de oliva en hilo, el yogur griego y los 90 ml de zumo de naranja, mezclando hasta homogeneizar.',
        minutos: 3
      },
      {
        titulo: 'Integra los secos sin sobrebatir',
        texto: 'Tamiza encima la harina, la levadura, el cardamomo y la sal. Mezcla con espátula o varillas con movimientos suaves justo hasta que desaparezcan los grumos de harina.',
        minutos: 2
      },
      {
        titulo: 'Hornea y deja reposar',
        texto: 'Vierte en el molde, espolvorea opcionalmente 1 cucharada de azúcar por encima para crear una costra crujiente, y hornea 35-38 minutos hasta que al pinchar el centro con una brocheta salga limpia. Deja templar 15 minutos en el molde antes de desmoldar.',
        minutos: 37
      }
    ],
    trucoChef: 'Usa un AOVE variedad arbequina: es frutado y delicado, sin el amargor ni picor intenso de un picual.',
    variante: 'Prepara un glaseado rápido mezclando 60 g de azúcar glas con 2 cucharadas de zumo de naranja sanguina (queda de un rosa rubí precioso) y viértelo sobre el bizcocho frío.',
    maridaje: 'Un café espresso recién molido o una infusión de manzanilla y miel.'
  },

  // =========================================================================
  // PRIMAVERA
  // =========================================================================
  {
    id: 'guisantes-salteados-jamon-yema-curada',
    titulo: 'Guisantes frescos salteados con jamón ibérico, cebolleta tierna y yema curada en soja',
    subtitulo: 'Cocción relámpago de primavera: dulzor puro, crujido verde y una yema que actúa de salsa.',
    estacion: 'primavera',
    categoria: 'Entrante',
    tiempo: 20,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Guisantes frescos desgranados', 'Cebolleta tierna', 'Jamón ibérico', 'Menta fresca'],
    porQueFunciona: 'El guisante de primavera recién desgranado es pura dulzura vegetal que se arruina si se cuece de más. Un salteado de apenas 3 minutos con cebolleta tierna conserva su tersura. La yema reposada 15 minutos en soja adquiere textura de pomada salada y, al romperse en la mesa, envuelve cada guisante.',
    ingredientes: [
      { cantidad: 500, unidad: 'g', nombre: 'guisantes frescos desgranados', nota: 'o congelados extrafinos de alta calidad si no encuentras frescos' },
      { cantidad: 4, unidad: 'ud', nombre: 'yemas de huevo campero muy frescas' },
      { cantidad: 4, unidad: 'cdas', nombre: 'salsa de soja baja en sal', nota: 'para curar las yemas' },
      { cantidad: 2, unidad: 'ud', nombre: 'cebolletas tiernas', nota: 'parte blanca y verde claro picadas finas' },
      { cantidad: 80, unidad: 'g', nombre: 'jamón ibérico en taquitos o virutas finas' },
      { cantidad: 60, unidad: 'ml', nombre: 'caldo suave de jamón o ave (o agua)' },
      { cantidad: 2, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 1, unidad: 'nuez', nombre: 'mantequilla sin sal (15 g)' },
      { cantidad: null, unidad: '', nombre: 'Hojas de menta fresca, sal y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Cura las yemas en 15 minutos',
        texto: 'Separa con cuidado las 4 yemas sin romperlas y colócalas en un recipiente pequeño donde quepan justas. Cubre suavemente con la salsa de soja (puedes añadir 1 cucharada de agua si no llegan a sumergirse) y deja reposar 15 minutos a temperatura ambiente, dándoles la vuelta con una cuchara a mitad de tiempo.',
        minutos: 15,
        clave: 'No te pases de 20 minutos: buscamos que la superficie cuaje ligeramente pero el interior siga fluido.'
      },
      {
        titulo: 'Pocha la cebolleta sin que coja color',
        texto: 'En una sartén amplia, calienta el aceite con la mantequilla a fuego medio-bajo y pocha la cebolleta picada 5 minutos hasta que esté tierna y translúcida.',
        minutos: 5
      },
      {
        titulo: 'Saltea los guisantes en 3 minutos',
        texto: 'Sube el fuego a medio-alto, añade los guisantes y el chorrito de caldo. Saltea moviendo la sartén 2-3 minutos (4 si son más grandes) hasta que estén tiernos pero aún tersos y de un verde brillante. Apaga el fuego y añade el jamón ibérico para que solo se temple y funda su grasa sin resecarse.',
        minutos: 3,
        clave: 'El jamón nunca se fríe: con el calor residual libera todo su aroma sin volverse salado ni duro.'
      },
      {
        titulo: 'Corona con la yema y la menta',
        texto: 'Reparte en platos hondos templados, haz un pequeño hueco en el centro de cada uno, deposita la yema escurrida de la soja, añade unas hojas de menta picadas al momento y pimienta negra. Rompe la yema en la mesa y mezcla.'
      }
    ],
    trucoChef: 'Si usas guisantes con vaina, puedes hervir las vainas vacías 15 minutos en agua para hacer el caldo verde más dulce y aromático del mundo.',
    variante: 'Versión 100 % vegetal: sustituye el jamón por piñones tostados y un chorrito de aceite de trufa o ralladura de limón.',
    maridaje: 'Un Txakoli joven, un Verdejo de rueda sin artificios o una copa de Cava Brut Nature.'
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
    raciones: 4,
    ingredientesEstrella: ['Espárragos verdes', 'Limón', 'Albahaca fresca', 'Ricotta'],
    porQueFunciona: 'El secreto de la auténtica pasta al limone es emulsionar el almidón del agua de cocción con mantequilla, aceite, ralladura y parmesano fuera del fuego. Los espárragos verdes salteados al punto crujiente y las cucharadas de ricotta fresca fría rematan el equilibrio entre acidez, grasa y frescor.',
    ingredientes: [
      { cantidad: 360, unidad: 'g', nombre: 'tagliatelle, linguine o espaguetis de bronce' },
      { cantidad: 1, unidad: 'manojo', nombre: 'espárragos verdes frescos (unos 300 g)', nota: 'sin la base leñosa y cortados al bies en 3 cm' },
      { cantidad: 2, unidad: 'ud', nombre: 'limones ecológicos', nota: 'ralladura fina de los 2 y zumo de 1' },
      { cantidad: 60, unidad: 'g', nombre: 'Parmigiano Reggiano recién rallado' },
      { cantidad: 40, unidad: 'g', nombre: 'mantequilla sin sal fría' },
      { cantidad: 120, unidad: 'g', nombre: 'ricotta fresca escurrida', nota: 'para servir por encima' },
      { cantidad: 2, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo', nota: 'entero y aplastado' },
      { cantidad: null, unidad: '', nombre: 'Hojas de albahaca o menta, sal y abundante pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Cuece la pasta en agua bien salada (y menos agua de la habitual)',
        texto: 'Cuece la pasta en una olla con agua hirviendo bien salada (usa la justa para cubrirla holgadamente: así el agua queda más rica en almidón). Cuécela 2 minutos menos de lo que indica el paquete.',
        minutos: 8,
        clave: 'Antes de escurrir, guarda siempre una taza generosa (200 ml) del agua de cocción.'
      },
      {
        titulo: 'Saltea los espárragos a fuego vivo',
        texto: 'Mientras cuece la pasta, calienta el aceite en una sartén grande con el ajo aplastado 1 minuto. Retira el ajo, sube el fuego y saltea los espárragos 3-4 minutos con una pizca de sal hasta que tengan puntos dorados pero sigan crujientes. Retira las yemas (puntas) si quieres reservarlas para decorar.',
        minutos: 4
      },
      {
        titulo: 'Emulsiona la salsa al limone',
        texto: 'Baja el fuego al mínimo. Añade la mantequilla y la ralladura de los dos limones a la sartén con los espárragos junto con medio cucharón de agua de la pasta. Transfiere la pasta directamente con pinzas a la sartén y remueve enérgicamente 1 minuto.',
        minutos: 2
      },
      {
        titulo: 'Liga con parmesano y sirve con ricotta',
        texto: 'Retira la sartén del fuego, añade el parmesano poco a poco, el zumo de medio a un limón (prueba al gusto) y chorritos de agua de cocción hasta que la salsa quede brillante y cubra cada hebra. Sirve al instante con cucharadas de ricotta fresca, abundante pimienta negra y hojas de albahaca.',
        minutos: 2,
        clave: 'Añadir el zumo de limón al final evita que el calor apague su aroma fresco.'
      }
    ],
    trucoChef: 'El queso parmesano debe estar rallado con rallador fino tipo Microplane: se funde al instante en la emulsión sin formar grumos.',
    variante: 'Añade unos guisantes frescos en el último minuto de cocción de la pasta o unos piñones tostados al emplatar.',
    maridaje: 'Un Pinot Grigio fresco del norte de Italia o un Sauvignon Blanc mineral.'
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
    raciones: 4,
    ingredientesEstrella: ['Lubina fresca', 'Habas tiernas', 'Menta fresca', 'Limón'],
    porQueFunciona: 'La piel del pescado cruje cuando está completamente seca y se presiona los primeros 30 segundos contra la sartén caliente para que no se curve. El puré de habas peladas con menta y limón aporta dulzor herbáceo y textura sedosa sin restar protagonismo al mar.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'lomos de lubina (o dorada) con piel y sin espinas', nota: 'de unos 160 g cada uno' },
      { cantidad: 400, unidad: 'g', nombre: 'habas tiernas desgranadas', nota: 'frescas o congeladas baby' },
      { cantidad: 1, unidad: 'ud', nombre: 'cebolleta tierna', nota: 'picada' },
      { cantidad: 12, unidad: 'hojas', nombre: 'menta fresca' },
      { cantidad: 0.5, unidad: 'ud', nombre: 'limón (zumo y ralladura)' },
      { cantidad: 5, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 15, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: null, unidad: '', nombre: 'Sal fina, sal en escamas y pimienta blanca o negra' }
    ],
    pasos: [
      {
        titulo: 'Escalda y pela las habas (el toque de verde neón)',
        texto: 'Cuece las habas en agua hirviendo con sal 3 minutos (4 si son grandes). Escúrrelas y pásalas de inmediato a un bol con agua muy fría con hielo para fijar el color verde brillante. Si son grandecitas, retira la piel grisácea exterior apretándolas suavemente con los dedos.',
        minutos: 6,
        clave: 'Pelar la piel exterior de las habas transforma una textura harinosa en un puré sedoso y dulce.'
      },
      {
        titulo: 'Tritura la crema de habas y menta',
        texto: 'Sofríe la cebolleta 4 minutos con 2 cucharadas de aceite a fuego suave. Tritura las habas peladas con la cebolleta, las hojas de menta, 2 cucharadas de AOVE, un chorrito de zumo de limón y 3-4 cucharadas de agua caliente hasta lograr una crema verde vibrante y ligera. Rectifica de sal.',
        minutos: 5
      },
      {
        titulo: 'Marca la lubina con técnica de piel crujiente',
        texto: 'Seca muy bien la piel de la lubina con papel absorbente y sala por ambos lados justo antes de cocinar. Calienta una sartén antiadherente o de acero con 1 cucharada de aceite a fuego medio-alto. Coloca los lomos con la piel hacia abajo y presiónalos suavemente con una espátula durante 25 segundos para que toda la piel toque la sartén.',
        minutos: 4,
        clave: 'Cocina el 80 % del tiempo por el lado de la piel (3-4 min) sin moverlos, hasta ver que la carne blanquea casi hasta arriba.'
      },
      {
        titulo: 'Voltea 30 segundos y emplata',
        texto: 'Añade la nuez de mantequilla a la sartén, da la vuelta a los lomos y cocina solo 30-45 segundos por el lado de la carne. Sirve una base generosa de crema tibia de habas, coloca la lubina con la piel crujiente hacia arriba, ralladura de limón y sal en escamas.',
        minutos: 1
      }
    ],
    trucoChef: 'Haz dos cortes superficiales en la piel del pescado con un cuchillo muy afilado si los lomos son gruesos: evitará que se encojan al tocar el calor.',
    variante: 'Si no encuentras habas, usa guisantes frescos siguiendo exactamente el mismo proceso (sin necesidad de pelarlos).',
    maridaje: 'Un blanco atlántico fresco y salino (Rías Baixas o Ribeiro) servido a 9 °C.'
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
    raciones: 4,
    ingredientesEstrella: ['Fresas de primavera', 'Vinagre balsámico', 'Pimienta negra', 'Menta o albahaca'],
    porQueFunciona: 'El vinagre balsámico aporta acidez compleja y notas caramelizadas que amplifican los ésteres aromáticos de la fresa, mientras la piperina de la pimienta negra recién molida despierta las papilas gustativas sin picar. El resultado es un postre adulto, fresco y memorable.',
    ingredientes: [
      { cantidad: 500, unidad: 'g', nombre: 'fresas maduras y aromáticas', nota: 'lavadas, sin rabito y cortadas en cuartos' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'azúcar blanquilla o de caña' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'vinagre balsámico de Módena bueno (denso)' },
      { cantidad: 1, unidad: 'pizca', nombre: 'pimienta negra recién molida (3-4 vueltas de molinillo)' },
      { cantidad: 200, unidad: 'g', nombre: 'yogur griego natural o crème fraîche', grupo: 'Crema ligera' },
      { cantidad: 100, unidad: 'ml', nombre: 'nata líquida para montar fría', grupo: 'Crema ligera' },
      { cantidad: 1, unidad: 'cdta', nombre: 'extracto natural de vainilla (o ½ vaina)', grupo: 'Crema ligera' },
      { cantidad: null, unidad: '', nombre: 'Hojas tiernas de albahaca o menta para terminar' }
    ],
    pasos: [
      {
        titulo: 'Macera las fresas el tiempo justo',
        texto: 'Mezcla suavemente en un bol las fresas cortadas con el azúcar, el vinagre balsámico y la pimienta negra recién molida. Deja reposar a temperatura ambiente 15-20 minutos (no en la nevera: el frío apaga el aroma de la fresa). Verás cómo sueltan un almíbar rubí brillante.',
        minutos: 15,
        clave: 'Servir las fresas a temperatura fresca de cocina, nunca recién salidas de la nevera, multiplica su perfume.'
      },
      {
        titulo: 'Monta la crema ligera de vainilla',
        texto: 'Bate la nata fría con el yogur griego y la vainilla (y 1 cucharadita de azúcar si la quieres dulce) con varillas hasta que quede semimontada, sedosa y con picos suaves.',
        minutos: 3
      },
      {
        titulo: 'Sirve con hierba fresca',
        texto: 'Coloca una base generosa de crema de vainilla en copas o boles bajos, reparte las fresas maceradas con todo su jugo rubí por encima y termina con unas hojas muy picadas de albahaca fresca o menta y un giro más de pimienta negra.'
      }
    ],
    trucoChef: 'Lava las fresas siempre enteras con el rabito puesto y sécalas antes de cortarlas para que no absorban agua.',
    variante: 'Añade unas galletas de mantequilla o barquillos desmenuzados encima justo al servir para un punto crujiente.',
    maridaje: 'Un Moscato d’Asti ligero con burbuja fina o un té verde frío con menta.'
  },

  // =========================================================================
  // VERANO
  // =========================================================================
  {
    id: 'salmorejo-melocoton-plancha-albahaca',
    titulo: 'Salmorejo cordobés de tomate pera maduro con aceite de albahaca, melocotón a la plancha y jamón',
    subtitulo: 'Emulsión sedosa sin una gota de agua, con el giro veraniego del melocotón marcado al fuego.',
    estacion: 'verano',
    categoria: 'Cuchara',
    tiempo: 15,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Tomate pera maduro', 'Melocotón de viña', 'Albahaca fresca', 'AOVE picual'],
    porQueFunciona: 'La proporción clásica cordobesa (1 kg de tomate, 200 g de pan, 100 ml de AOVE) emulsionada despacio crea una textura de mayonesa ligera sin agua. El melocotón maduro marcado 1 minuto a la plancha aporta un contraste dulce y ahumado que casa de escándalo con el tomate y el jamón.',
    ingredientes: [
      { cantidad: 1, unidad: 'kg', nombre: 'tomates pera muy maduros y rojos' },
      { cantidad: 180, unidad: 'g', nombre: 'pan de hogaza del día anterior', nota: 'solo la miga, troceada' },
      { cantidad: 100, unidad: 'ml', nombre: 'aceite de oliva virgen extra (picual o hojiblanca)' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo pequeño', nota: 'sin el germen central' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de Jerez', nota: 'opcional, al gusto' },
      { cantidad: 10, unidad: 'g', nombre: 'sal fina' },
      { cantidad: 2, unidad: 'ud', nombre: 'melocotones maduros pero firmes', nota: 'en gajos finos', grupo: 'Guarnición' },
      { cantidad: 60, unidad: 'g', nombre: 'jamón ibérico en virutas', grupo: 'Guarnición' },
      { cantidad: 1, unidad: 'puñado', nombre: 'hojas de albahaca fresca', nota: 'trituradas con 3 cdas de AOVE', grupo: 'Guarnición' }
    ],
    pasos: [
      {
        titulo: 'Tritura tomate y remoja el pan',
        texto: 'Lava y trocea los tomates (sin necesidad de pelar si tienes una batidora potente). Tritúralos 1 minuto hasta que queden líquidos. Pásalos por un colador si buscas textura ultralisa, o añade directamente la miga de pan troceada y deja reposar 5 minutos para que se empape.',
        minutos: 6
      },
      {
        titulo: 'Emulsiona con el AOVE en hilo',
        texto: 'Añade el diente de ajo sin germen, la sal y el vinagre. Tritura a máxima potencia 2 minutos. Baja un poco la velocidad y vierte los 100 ml de aceite de oliva en un hilo fino y constante: verás cómo el color pasa de rojo oscuro a un naranja aterciopelado y la textura se vuelve cremosa. Refrigera al menos 1 hora.',
        minutos: 4,
        clave: 'Añadir el aceite al final en hilo es lo que emulsiona de verdad el salmorejo.'
      },
      {
        titulo: 'Marca el melocotón y prepara el aceite verde',
        texto: 'Justo antes de servir, marca los gajos de melocotón en una sartén muy caliente con una gota de aceite 45 segundos por lado hasta que se caramelicen. Tritura la albahaca con 3 cucharadas de AOVE y una pizca de sal.',
        minutos: 3
      },
      {
        titulo: 'Sirve bien frío',
        texto: 'Sirve el salmorejo muy frío en boles, corona con los gajos de melocotón tibios, las virutas de jamón ibérico y unas gotas generosas del aceite verde de albahaca.'
      }
    ],
    trucoChef: 'El ajo crudo gana intensidad con las horas en nevera: usa medio diente si lo vas a comer al día siguiente.',
    variante: 'Guarnición clásica purista: huevo duro picado y jamón ibérico con un buen chorreón de AOVE sin filtrar.',
    maridaje: 'Fino de Montilla-Moriles muy frío o un rosado seco de Navarra.'
  },
  {
    id: 'berenjenas-lacadas-miso-miel-labneh',
    titulo: 'Berenjenas asadas y lacadas con miso blanco, miel y sésamo sobre labneh fresco',
    subtitulo: 'Interior de mantequilla, costra caramelizada umami y base helada de yogur con lima.',
    estacion: 'verano',
    categoria: 'Principal',
    tiempo: 35,
    tiempoActivo: 10,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Berenjenas de verano', 'Lima', 'Cilantro fresco', 'Sésamo'],
    porQueFunciona: 'La berenjena es una esponja de sabor: con cortes en rombo profundos y un horneado inicial solo con aceite y sal se vuelve fundente por dentro. El lacado de miso blanco y miel en los últimos 5 minutos de grill crea una caramelización salada-dulce inolvidable, equilibrada por el yogur ácido frío debajo.',
    ingredientes: [
      { cantidad: 2, unidad: 'ud', nombre: 'berenjenas grandes y tersas', nota: 'partidas a lo largo por la mitad' },
      { cantidad: 2, unidad: 'cdas', nombre: 'miso blanco (shiro miso)', grupo: 'Lacado' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'miel o sirope de arce', grupo: 'Lacado' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de arroz o zumo de lima', grupo: 'Lacado' },
      { cantidad: 1, unidad: 'cdta', nombre: 'aceite de sésamo tostado (opcional)', grupo: 'Lacado' },
      { cantidad: 1, unidad: 'cda', nombre: 'agua tibia', nota: 'para aligerar el lacado', grupo: 'Lacado' },
      { cantidad: 250, unidad: 'g', nombre: 'yogur griego muy espeso o labneh', grupo: 'Base fresca' },
      { cantidad: 1, unidad: 'ud', nombre: 'lima (ralladura y medio zumo)', grupo: 'Base fresca' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 2, unidad: 'cdas', nombre: 'semillas de sésamo tostado' },
      { cantidad: null, unidad: '', nombre: 'Cebolleta picada, cilantro fresco y sal' }
    ],
    pasos: [
      {
        titulo: 'Marca en rombos y asa hasta que se fundan',
        texto: 'Precalienta el horno a 210 °C. Haz cortes diagonales profundos en la carne de las berenjenas formando rombos sin perforar la piel. Pincela generosamente con el aceite de oliva y sala bien. Hornea boca arriba 25 minutos hasta que la carne esté completamente blanda y dorada.',
        minutos: 25,
        clave: 'No pongas el miso desde el principio: el azúcar y el miso se quemarían antes de que la berenjena esté hecha.'
      },
      {
        titulo: 'Prepara el lacado y la base de yogur',
        texto: 'Mezcla en un bol pequeño el miso blanco, la miel, el vinagre de arroz, el aceite de sésamo y el agua tibia hasta tener una crema brillante. En otro bol mezcla el yogur griego frío con una pizca de sal y la mitad de la ralladura de lima.',
        minutos: 4
      },
      {
        titulo: 'Laca y gratina 5 minutos',
        texto: 'Saca las berenjenas, reparte el lacado de miso generosamente por toda la superficie dejando que entre por los cortes, y vuelve a meter al horno 5-6 minutos en la parte alta (o con grill vigilado) hasta que burbujee y se caramelice con puntos oscuros.',
        minutos: 5,
        clave: 'Vigila los últimos 2 minutos: el punto perfecto es burbujeante y color ámbar oscuro.'
      },
      {
        titulo: 'Contraste frío-caliente al emplatar',
        texto: 'Extiende el yogur frío en una fuente amplia, coloca las berenjenas humeantes encima y termina con sésamo tostado, cebolleta verde picada, cilantro fresco y el resto de ralladura de lima.'
      }
    ],
    trucoChef: 'El miso blanco (shiro miso) es suave y ligeramente dulce; si solo tienes miso rojo, usa la mitad de cantidad y añade un poco más de miel.',
    variante: 'Sírvelas junto a arroz jazmín al vapor para una cena completa de 10.',
    maridaje: 'Un Riesling alemán seco o una cerveza ligera estilo Pilsner bien fría.'
  },
  {
    id: 'ensalada-tomates-heirloom-melocoton-burrata',
    titulo: 'Ensalada tibia de tomates heirloom, melocotón de viña, burrata rota y aceite de guindilla suave',
    subtitulo: 'Cuando el tomate es de verano de verdad, el secreto está en salarlo 10 minutos antes.',
    estacion: 'verano',
    categoria: 'Entrante',
    tiempo: 15,
    tiempoActivo: 10,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Tomates heirloom / de huerta', 'Melocotón de viña', 'Burrata fresca', 'Albahaca'],
    porQueFunciona: 'Salar los tomates cortados en un colador 10 minutos antes extrae su exceso de agua (concentrando su pulpa) y nos regala un jugo aromático de tomate con el que montamos la vinagreta. Al mezclarlo con melocotón dulce, burrata cremosa y un toque sutil de guindilla, el equilibrio es perfecto.',
    ingredientes: [
      { cantidad: 700, unidad: 'g', nombre: 'tomates de temporada variados (rosa, raff, corazón de buey, cherry)', nota: 'a temperatura ambiente' },
      { cantidad: 2, unidad: 'ud', nombre: 'melocotones de viña o nectarinas maduras', nota: 'en gajos' },
      { cantidad: 2, unidad: 'ud', nombre: 'burratas frescas (de 125 g cada una)', nota: 'sacadas de la nevera 20 min antes' },
      { cantidad: 5, unidad: 'cdas', nombre: 'aceite de oliva virgen extra frutado' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de vino blanco o de Jerez suave' },
      { cantidad: 0.5, unidad: 'cdta', nombre: 'copos de guindilla suave (o pimienta de Espelette)' },
      { cantidad: 2, unidad: 'cdas', nombre: 'piñones o pistachos ligeramente tostados' },
      { cantidad: null, unidad: '', nombre: 'Hojas grandes de albahaca fresca, sal en escamas y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'El truco del colador con los tomates',
        texto: 'Corta los tomates en gajos irregulares y gruesos (los cherry por la mitad). Ponlos en un colador sobre un bol, espolvorea con una pizca generosa de sal y déjalos reposar 10 minutos. Recogerás 2-3 cucharadas de un agua de tomate llena de sabor.',
        minutos: 10,
        clave: 'Nunca metas los tomates de verano en la nevera: el frío destruye las moléculas aromáticas que les dan sabor.'
      },
      {
        titulo: 'Monta la vinagreta con el agua de tomate',
        texto: 'Bate en el bol el agua de tomate recogida con el vinagre, los copos de guindilla y el aceite de oliva virgen extra hasta emulsionar ligeramente.',
        minutos: 2
      },
      {
        titulo: 'Monta la fuente y rompe la burrata',
        texto: 'Distribuye los tomates y los gajos de melocotón en una fuente amplia y llana (nunca en bol hondo, para que no se aplasten). Coloca las burratas y rómpelas suavemente con las manos para que asome su corazón cremoso.',
        minutos: 2
      },
      {
        titulo: 'Aliña al instante',
        texto: 'Riega con la vinagreta de tomate, reparte los piñones tostados, hojas de albahaca rasgadas a mano, sal en escamas sobre la burrata y pimienta negra recién molida. Sirve con buen pan de hogaza para mojar.'
      }
    ],
    trucoChef: 'Rasga la albahaca con los dedos en lugar de cortarla con cuchillo para evitar que se ennegrezca y liberar más aroma.',
    variante: 'Si te apetece un toque ahumado, marca los gajos de melocotón 1 minuto en la plancha antes de añadirlos.',
    maridaje: 'Un rosado provenzal muy pálido y seco o un blanco joven de Rueda.'
  },
  {
    id: 'melocotones-plancha-caramelo-tomillo',
    titulo: 'Melocotones a la plancha con caramelo salado de mantequilla, tomillo fresco y helado de nata',
    subtitulo: 'Frío contra caliente en 10 minutos de sartén. Sencillo, aromático y espectacular.',
    estacion: 'verano',
    categoria: 'Postre',
    tiempo: 15,
    tiempoActivo: 10,
    dificultad: 'Muy fácil',
    raciones: 4,
    ingredientesEstrella: ['Melocotón maduro pero firme', 'Tomillo fresco', 'Limón', 'Helado de nata o vainilla'],
    porQueFunciona: 'El calor directo carameliza los azúcares naturales del melocotón en apenas 3 minutos. Desglasar la sartén con mantequilla, miel, tomillo fresco y unas gotas de limón crea una salsa tibia de caramelo salado que se funde parcialmente con el helado frío.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'melocotones maduros pero firmes', nota: 'partidos por la mitad y deshuesados (con piel)' },
      { cantidad: 30, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: 2, unidad: 'cdas', nombre: 'azúcar moreno o miel' },
      { cantidad: 4, unidad: 'ramitas', nombre: 'tomillo fresco (o albahaca)' },
      { cantidad: 1, unidad: 'cda', nombre: 'zumo de limón fresco' },
      { cantidad: 4, unidad: 'bolas', nombre: 'helado artesano de nata, vainilla o yogur' },
      { cantidad: 30, unidad: 'g', nombre: 'almendras laminadas tostadas o galleta desmenuzada' },
      { cantidad: null, unidad: '', nombre: 'Un pellizco de sal en escamas' }
    ],
    pasos: [
      {
        titulo: 'Carameliza el corte del melocotón',
        texto: 'Calienta una sartén amplia a fuego medio-alto con la mitad de la mantequilla. Coloca las mitades de melocotón con el corte hacia abajo sin moverlas durante 3-4 minutos hasta que estén bien doradas y ligeramente tiernas.',
        minutos: 4,
        clave: 'Usa melocotones que cedan un poco al tacto pero no estén blandos, o se desharán en la sartén.'
      },
      {
        titulo: 'Crea el caramelo de tomillo en la misma sartén',
        texto: 'Da la vuelta a los melocotones, baja el fuego a medio y añade el resto de la mantequilla, el azúcar moreno (o miel), las ramitas de tomillo y una pizca de sal en escamas. Deja burbujear 2 minutos bañando los melocotones con una cuchara.',
        minutos: 2
      },
      {
        titulo: 'Desglasa con limón',
        texto: 'Aparta del fuego y añade la cucharada de zumo de limón fresco (o un chorrito de ron añejo / brandy si quieres versión adulta). Mueve la sartén para ligar la salsa brillante.',
        minutos: 1
      },
      {
        titulo: 'Sirve de inmediato',
        texto: 'Coloca dos mitades tibias por plato, pon una bola de helado bien frío en el hueco del hueso, baña con el caramelo de tomillo caliente y termina con almendras tostadas y hojas frescas de tomillo.'
      }
    ],
    trucoChef: 'No peles los melocotones: la piel mantiene intacta la forma de la mitad al asarse y aporta un toque de color rubí precioso.',
    variante: 'Funciona exactamente igual con nectarinas, paraguayos o albaricoques grandes de principios de verano.',
    maridaje: 'Un vino espumoso demi-sec bien frío o un chupito de limoncello helado.'
  }
];
