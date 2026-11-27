export const RECETAS_INVIERNO = [
  {
    id: 'puerros-confitados-vinagreta-avellanas',
    titulo: 'Puerros a la plancha con vinagreta tibia de avellanas, mostaza antigua y huevo mollet',
    subtitulo: 'Un clásico de bistró parisino: humilde, barato y absolutamente irresistible.',
    estacion: 'invierno',
    categoria: 'Entrante',
    tiempo: 30,
    tiempoActivo: 18,
    dificultad: 'Muy fácil',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Puerros de invierno', 'Avellanas tostadas', 'Chalota', 'Huevos camperos'],
    porQueFunciona: 'El puerro de invierno, dulce por las heladas, se vuelve mantecoso al cocerse suavemente y adquiere notas ahumadas al marcarlo en sartén. La vinagreta tibia con mostaza y avellanas se funde con la yema líquida del huevo mollet formando una salsa instantánea.',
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
        texto: 'Corta los puerros en cilindros de 12 cm, lava bien la tierra y colócalos en una sartén honda cubiertos a mitad de altura con agua con sal y mantequilla. Tapa y cuece a fuego medio 10-12 minutos hasta que una brocheta los atraviese sin esfuerzo.',
        minutos: 12,
        clave: 'Tiernos pero enteros para poder dorarlos después.'
      },
      {
        titulo: 'Huevos mollet de 6 minutos y medio',
        texto: 'Introduce los huevos en agua hirviendo suave y cuece exactamente 6 minutos y 30 segundos. Pásalos de inmediato a agua con hielo durante 3 minutos.',
        minutos: 7,
        clave: 'A los 6 min 30 s la clara está firme y la yema queda cremosa como miel.'
      },
      {
        titulo: 'Emulsiona la vinagreta de avellanas',
        texto: 'Deja la chalota con el vinagre y sal 3 minutos. Añade la mostaza antigua, bate mientras incorporas el aceite en hilo y suma las avellanas picadas y pimienta.',
        minutos: 4
      },
      {
        titulo: 'Dora los puerros y emplata',
        texto: 'Seca bien los puerros, pártelos a lo largo y márcalos boca abajo en sartén caliente con un hilo de aceite 3 minutos hasta caramelizar. Báñalos con la vinagreta, pon los huevos abiertos encima y termina con cebollino y sal en escamas.',
        minutos: 3
      }
    ],
    trucoChef: 'Guarda el agua de cocción de los puerros: es un caldo dulcísimo para tu próxima crema o arroz.',
    variante: 'Cambia las avellanas por nueces tostadas y añade lascas de queso Comté o Idiazábal.',
    maridaje: 'Un Albariño con algo de botella o un Chenin Blanc seco.'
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
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Alcachofas de invierno', 'Limón', 'Ajo', 'Queso curado de oveja'],
    porQueFunciona: 'La doble cocción (primero tiernas y luego aplastadas y doradas en sartén) convierte las puntas en pétalos crujientes mientras el corazón queda tierno. La ralladura de limón al final equilibra el amargor elegante de la alcachofa.',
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
        texto: 'Retira las hojas exteriores duras hasta que aparezca color verde pálido, corta 2 cm de puntas, pela el tallo y sumérgelas en agua fría con medio limón.',
        minutos: 8,
        clave: 'Si dudas si una hoja está dura, quítala.'
      },
      {
        titulo: 'Cuece hasta que el corazón ceda',
        texto: 'Cuece las alcachofas en agua hirviendo con sal (o al vapor) 12-14 minutos hasta que un cuchillo entre suave en la base. Escúrrelas boca abajo sobre un paño 3 minutos.',
        minutos: 14
      },
      {
        titulo: 'Aplasta en flor y dora en aceite de ajo',
        texto: 'Perfuma el aceite con los ajos a fuego medio-bajo 2 minutos y retira los ajos. Sube el fuego, abre cada alcachofa en flor presionándola boca abajo sobre la tabla y dóralas boca abajo 3-4 minutos hasta que las puntas crujan.',
        minutos: 5,
        clave: 'Sécalas bien antes de tocar el aceite para conseguir el crujido.'
      },
      {
        titulo: 'Remata con frescura',
        texto: 'Coloca las flores boca arriba, reparte el aceite tibio, los ajos dorados, sal en escamas, ralladura de limón, perejil y lascas de queso.'
      }
    ],
    trucoChef: 'No tires los tallos: pelados son la parte más dulce y tierna de la alcachofa.',
    variante: 'Sustituye el queso por virutas de jamón ibérico o un par de anchoas picadas en el aceite tibio.',
    maridaje: 'Manzanilla de Sanlúcar o Fino bien frío.'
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
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Coliflor', 'Espinacas frescas', 'Garbanzos', 'Almendras tostadas'],
    porQueFunciona: 'Dorar la coliflor a fuego vivo antes de guisarla desarrolla notas dulces a fruto seco. La picada rápida de almendra tostada liga el caldo con cuerpo sin harinas ni horas de cocción.',
    ingredientes: [
      { cantidad: 450, unidad: 'g', nombre: 'coliflor', nota: 'en ramilletes pequeños de bocado' },
      { cantidad: 500, unidad: 'g', nombre: 'garbanzos cocidos de buena calidad', nota: 'enjuagados y escurridos' },
      { cantidad: 150, unidad: 'g', nombre: 'espinacas frescas de invierno' },
      { cantidad: 1, unidad: 'ud', nombre: 'cebolla dulce picada fina' },
      { cantidad: 3, unidad: 'dientes', nombre: 'ajo', nota: '2 sofrito, 1 picada' },
      { cantidad: 2, unidad: 'cdas', nombre: 'tomate triturado natural o concentrado' },
      { cantidad: 1.5, unidad: 'cdtas', nombre: 'pimentón ahumado de la Vera' },
      { cantidad: 600, unidad: 'ml', nombre: 'caldo de verduras o ave' },
      { cantidad: 35, unidad: 'g', nombre: 'almendras tostadas con piel', grupo: 'Picada' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de Jerez', grupo: 'Picada' },
      { cantidad: 4, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Perejil fresco, sal y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Tuesta la coliflor primero',
        texto: 'Dora los ramilletes de coliflor en una cazuela con 2 cucharadas de aceite y sal 5-6 minutos a fuego medio-alto hasta que tengan manchas bien tostadas. Retira a un plato.',
        minutos: 6,
        clave: 'Elimina el olor sulfuroso y aporta un dulzor increíble.'
      },
      {
        titulo: 'Construye un sofrito concentrado',
        texto: 'Pocha la cebolla con 2 cucharadas de aceite 8 minutos hasta dorar. Añade 2 ajos 30 segundos, el tomate 3 minutos, aparta del fuego y mezcla el pimentón.',
        minutos: 12
      },
      {
        titulo: 'Guisado corto y picada',
        texto: 'Añade garbanzos, coliflor y caldo; cuece 10 minutos suave. Maja las almendras con el ajo restante, perejil, sal y dos cucharadas del caldo caliente.',
        minutos: 10
      },
      {
        titulo: 'Liga y añade espinacas',
        texto: 'Vierte la picada y cuece 3 minutos hasta que el caldo espese. Apaga, mezcla las espinacas (se hacen con el calor residual) y remata con vinagre de Jerez.',
        minutos: 4
      }
    ],
    trucoChef: 'Machacar 2 cucharadas de los propios garbanzos con tenedor da aún más cuerpo al caldo.',
    variante: 'Corona cada plato con huevo escalfado o lascas de bacalao desalado.',
    maridaje: 'Garnacha joven de Gredos o un oloroso seco.'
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
    sabor: 9.5,
    imprescindible: true,
    raciones: 8,
    ingredientesEstrella: ['Naranja sanguina', 'AOVE suave', 'Yogur griego', 'Cardamomo'],
    porQueFunciona: 'El aceite de oliva mantiene el bizcocho húmedo durante días. Frotar la ralladura de naranja con el azúcar antes de empezar libera todos los aceites esenciales de la piel.',
    ingredientes: [
      { cantidad: 3, unidad: 'ud', nombre: 'huevos L a temperatura ambiente' },
      { cantidad: 180, unidad: 'g', nombre: 'azúcar blanco o de caña claro' },
      { cantidad: 2, unidad: 'ud', nombre: 'naranjas sanguinas (ralladura de 2 y 90 ml zumo)' },
      { cantidad: 120, unidad: 'ml', nombre: 'AOVE suave (arbequina)' },
      { cantidad: 125, unidad: 'g', nombre: 'yogur griego natural' },
      { cantidad: 220, unidad: 'g', nombre: 'harina de trigo común' },
      { cantidad: 10, unidad: 'g', nombre: 'levadura química' },
      { cantidad: 0.5, unidad: 'cdta', nombre: 'cardamomo verde molido (o canela)' },
      { cantidad: 0.5, unidad: 'cdta', nombre: 'sal fina' }
    ],
    pasos: [
      {
        titulo: 'Infusiona el azúcar con los dedos',
        texto: 'Horno a 175 °C, molde de 20-22 cm forrado. Frota el azúcar con la ralladura de las dos naranjas entre los dedos 1 minuto hasta que parezca arena húmeda y aromática.',
        minutos: 3,
        clave: 'Este gesto de 60 segundos multiplica el perfume cítrico.'
      },
      {
        titulo: 'Emulsiona los líquidos',
        texto: 'Añade los huevos y bate 2 minutos. Incorpora el aceite en hilo, el yogur y los 90 ml de zumo.',
        minutos: 3
      },
      {
        titulo: 'Integra los secos',
        texto: 'Tamiza harina, levadura, cardamomo y sal; mezcla con suavidad justo hasta integrar.',
        minutos: 2
      },
      {
        titulo: 'Hornea y reposa',
        texto: 'Hornea 35-38 minutos hasta que una brocheta salga limpia. Deja templar 15 minutos en el molde antes de desmoldar.',
        minutos: 37
      }
    ],
    trucoChef: 'El AOVE arbequina aporta frutado delicado sin el amargor de un picual.',
    variante: 'Glasea en frío con 60 g de azúcar glas y 2 cdas de zumo de naranja sanguina (color rubí precioso).',
    maridaje: 'Espresso recién molido o infusión de manzanilla y miel.'
  },
  {
    id: 'sopa-cebolla-caramelizada-comte',
    titulo: 'Sopa de cebolla caramelizada con tomillo, pan tostado y queso Comté gratinado',
    subtitulo: 'Profundidad absoluta de invierno con un truco inteligente para caramelizar sin eternizarse.',
    estacion: 'invierno',
    categoria: 'Cuchara',
    tiempo: 45,
    tiempoActivo: 25,
    dificultad: 'Sencilla',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Cebolla dulce de invierno', 'Queso Comté o Gruyère', 'Tomillo fresco', 'Pan rústico'],
    porQueFunciona: 'Tapar la cebolla los primeros 10 minutos con sal libera su humedad rápido; luego destapada con una pizca mínima de azúcar o bicarbonato acelera la reacción de Maillard hasta un color caoba lleno de dulzor umami.',
    ingredientes: [
      { cantidad: 1, unidad: 'kg', nombre: 'cebollas dulces o amarillas', nota: 'en juliana fina' },
      { cantidad: 40, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: 1, unidad: 'cda', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 100, unidad: 'ml', nombre: 'vino blanco seco o brandy (o jerez seco)' },
      { cantidad: 1, unidad: 'l', nombre: 'caldo oscuro de carne o verduras tostadas' },
      { cantidad: 3, unidad: 'ramas', nombre: 'tomillo fresco y 1 hoja de laurel' },
      { cantidad: 4, unidad: 'rebanadas', nombre: 'pan de barra rústico tostado' },
      { cantidad: 140, unidad: 'g', nombre: 'queso Comté, Gruyère o Emmental rallado' },
      { cantidad: null, unidad: '', nombre: 'Sal y pimienta negra recién molida' }
    ],
    pasos: [
      {
        titulo: 'Suda y carameliza la cebolla',
        texto: 'En una olla ancha, funde mantequilla y aceite a fuego medio. Añade la cebolla con 1 cucharadita de sal, tapa y cocina 10 minutos para que ablande. Destapa, sube a medio-alto y cocina 18-20 minutos removiendo a menudo (si se pega el fondo, añade 1 cucharada de agua y raspa) hasta lograr color caramelo oscuro.',
        minutos: 28,
        clave: 'Ese fondo oscuro que raspas de la olla es oro puro de sabor.'
      },
      {
        titulo: 'Desglasa y hierve suave',
        texto: 'Vierte el vino blanco y deja evaporar 2 minutos. Añade el caldo, el tomillo y el laurel y cuece a fuego suave 12 minutos. Rectifica de sal y pimienta.',
        minutos: 14
      },
      {
        titulo: 'Gratina hasta burbujear',
        texto: 'Reparte la sopa en boles aptos para horno, coloca una rebanada de pan tostado encima, cubre generosamente con el queso rallado y gratina bajo el grill 3-4 minutos hasta que burbujee y se dore.',
        minutos: 4
      }
    ],
    trucoChef: 'Frotar la rebanada de pan tostado con medio diente de ajo antes de poner el queso le da un aroma increíble.',
    variante: 'Si no tienes boles de horno, gratina las tostas con queso en una bandeja y colócalas sobre el bol caliente al servir.',
    maridaje: 'Un tinto ligero de Borgoña o un blanco seco con cuerpo.'
  },
  {
    id: 'salmon-lacado-naranja-mostaza-miel',
    titulo: 'Salmón al horno lacado con naranja sanguina, mostaza antigua, miel y eneldo',
    subtitulo: '12 minutos de horno para un pescado ultra jugoso con costra cítrica brillante.',
    estacion: 'invierno',
    categoria: 'Principal',
    tiempo: 20,
    tiempoActivo: 8,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Naranja sanguina', 'Salmón fresco', 'Mostaza antigua', 'Eneldo fresco'],
    porQueFunciona: 'La acidez y el aroma de la naranja de invierno cortan la grasa natural del salmón, mientras la mostaza en grano y la miel crean un glaseado que carameliza en apenas 12 minutos sin secar el interior.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'lomos de salmón fresco con piel (160-180 g c/u)' },
      { cantidad: 1, unidad: 'ud', nombre: 'naranja sanguina (ralladura, 3 cdas de zumo y rodajas finas)' },
      { cantidad: 2, unidad: 'cdas', nombre: 'mostaza antigua en grano' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'miel' },
      { cantidad: 1, unidad: 'cda', nombre: 'salsa de soja o aceite de oliva' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo rallado fino' },
      { cantidad: null, unidad: '', nombre: 'Eneldo fresco (o cebollino), sal y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Mezcla el lacado cítrico',
        texto: 'Precalienta el horno a 200 °C. Mezcla en un bol la mostaza antigua, miel, salsa de soja, ajo rallado, la ralladura de naranja y 3 cucharadas de su zumo.',
        minutos: 3
      },
      {
        titulo: 'Coloca sobre rodajas de naranja y hornea',
        texto: 'Pon finas rodajas de naranja en una bandeja con papel de horno, coloca los lomos de salmón salpimentados encima con la piel hacia abajo y pincela generosamente con el lacado. Hornea 11-13 minutos según grosor.',
        minutos: 12,
        clave: 'Sácalo cuando las lascas apenas empiecen a separarse y el centro siga rosado jugoso.'
      },
      {
        titulo: 'Remata en caliente',
        texto: 'Baña con los jugos caramelizados de la bandeja, espolvorea eneldo fresco picado y sirve al momento con arroz blanco o brócoli salteado.'
      }
    ],
    trucoChef: 'Dale 1 minuto final de grill si quieres la superficie ligeramente tostada.',
    variante: 'Funciona igual de bien con trucha asalmonada o merluza gruesa.',
    maridaje: 'Un Chardonnay sin exceso de madera o un rosado gastronómico.'
  },
  {
    id: 'coliflor-asada-romesco-almendras',
    titulo: 'Coliflor asada al horno con salsa romesco casera rápida y almendras crujientes',
    subtitulo: 'Bordes dorados y crujientes mojados en la salsa catalana más adictiva del Mediterráneo.',
    estacion: 'invierno',
    categoria: 'Principal',
    tiempo: 35,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Coliflor', 'Almendras tostadas', 'Pimiento asado', 'Ajo'],
    porQueFunciona: 'Asar la coliflor a alta temperatura (220 °C) concentra sus azúcares y tuesta los bordes. El romesco rápido de pimiento asado, almendras, ajo y vinagre de Jerez aporta humo, acidez y textura cremosa en 5 minutos de batidora.',
    ingredientes: [
      { cantidad: 1, unidad: 'ud', nombre: 'coliflor mediana', nota: 'cortada en filetes gruesos o ramilletes grandes' },
      { cantidad: 4, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 200, unidad: 'g', nombre: 'pimientos rojos asados de buena calidad (escurridos)', grupo: 'Romesco rápido' },
      { cantidad: 60, unidad: 'g', nombre: 'almendras y avellanas tostadas', grupo: 'Romesco rápido' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo pequeño sin germen', grupo: 'Romesco rápido' },
      { cantidad: 1, unidad: 'rebanada', nombre: 'pan tostado pequeño (30 g)', grupo: 'Romesco rápido' },
      { cantidad: 1, unidad: 'cdta', nombre: 'pimentón ahumado de la Vera', grupo: 'Romesco rápido' },
      { cantidad: 2, unidad: 'cdas', nombre: 'vinagre de Jerez', grupo: 'Romesco rápido' },
      { cantidad: 80, unidad: 'ml', nombre: 'aceite de oliva virgen extra', grupo: 'Romesco rápido' },
      { cantidad: null, unidad: '', nombre: 'Perejil fresco, almendras picadas, sal y pimienta' }
    ],
    pasos: [
      {
        titulo: 'Asa la coliflor a fuego fuerte',
        texto: 'Horno a 220 °C. Mezcla la coliflor con 4 cucharadas de aceite, sal y pimienta y extiéndela sin amontonar. Hornea 25-28 minutos dando la vuelta a mitad de cocción hasta que esté bien tostada en los bordes.',
        minutos: 26,
        clave: 'El calor alto es la clave: la coliflor debe salir dorada, casi crujiente en las puntas.'
      },
      {
        titulo: 'Prepara el romesco en 3 minutos',
        texto: 'Tritura los pimientos asados, frutos secos, ajo, pan tostado, pimentón, vinagre, los 80 ml de AOVE y sal hasta una salsa espesa pero con ligera textura rústica.',
        minutos: 3
      },
      {
        titulo: 'Sirve sobre cama de romesco',
        texto: 'Extiende una capa generosa de romesco en una fuente, coloca encima la coliflor humeante y termina con almendras picadas, perejil fresco y un hilo de AOVE.'
      }
    ],
    trucoChef: 'Si sobra romesco, aguanta 5 días en la nevera y convierte cualquier pescado, pollo o bocadillo en un festín.',
    variante: 'Usa brócoli o bimi siguiendo exactamente la misma receta (18 minutos de horno).',
    maridaje: 'Un Xarel·lo catalán o un tinto ligero del Penedès.'
  },
  {
    id: 'espinacas-catalana-pasas-pinones-huevo',
    titulo: 'Espinacas a la catalana con pasas al Pedro Ximénez, piñones tostados y huevo poché',
    subtitulo: 'Salteado relámpago de 15 minutos que convierte la verdura de invierno en plato festivo.',
    estacion: 'invierno',
    categoria: 'Entrante',
    tiempo: 15,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Espinacas frescas', 'Piñones del país', 'Uvas pasas', 'Huevos camperos'],
    porQueFunciona: 'Hidratar las pasas en vino dulce y tostar los piñones antes despierta su aroma. Las espinacas apenas tocan el calor 2 minutos para mantener su textura carnosa y color verde intenso.',
    ingredientes: [
      { cantidad: 450, unidad: 'g', nombre: 'espinacas frescas de hoja tierna', nota: 'lavadas y escurridas' },
      { cantidad: 40, unidad: 'g', nombre: 'piñones nacionales' },
      { cantidad: 50, unidad: 'g', nombre: 'pasas sultanas', nota: 'remojadas 10 min en 2 cdas de Pedro Ximénez o agua tibia' },
      { cantidad: 2, unidad: 'dientes', nombre: 'ajo laminados' },
      { cantidad: 4, unidad: 'ud', nombre: 'huevos camperos' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Sal en escamas y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Tuesta los piñones y perfuma con ajo',
        texto: 'En una sartén amplia con el aceite a fuego medio-bajo, dora los piñones 2 minutos sin quemarlos y añade los ajos laminados 1 minuto más.',
        minutos: 3
      },
      {
        titulo: 'Saltea las espinacas en 2 minutos',
        texto: 'Sube a fuego medio-alto, añade las pasas escurridas y las espinacas por tandas. Remueve 2 minutos justo hasta que se ablanden sin soltar agua en exceso. Salpimienta.',
        minutos: 2,
        clave: 'Retira del fuego en cuanto pierdan volumen para que no queden lacias.'
      },
      {
        titulo: 'Corona con huevo escalfado o a la plancha',
        texto: 'Escalfe los huevos 3 minutos en agua hirviendo suave con una gota de vinagre (o hazlos a la plancha con yema líquida) y sírvelos sobre las espinacas con sal en escamas y pimienta.'
      }
    ],
    trucoChef: 'Secar bien las espinacas tras lavarlas evita que se cuezan al vapor en la sartén.',
    variante: 'Añade unas lascas de jamón ibérico o bacalao ahumado al emplatar.',
    maridaje: 'Un blanco seco de Garnacha Blanca (Terra Alta).'
  },
  {
    id: 'crema-apionabo-puerro-avellana',
    titulo: 'Crema aterciopelada de apionabo y puerro con aceite de avellana y picatostes de ajo',
    subtitulo: 'Cuatro ingredientes humildes y una textura de seda con aroma elegante de invierno.',
    estacion: 'invierno',
    categoria: 'Cuchara',
    tiempo: 30,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Apionabo', 'Puerro', 'Avellana tostada', 'Pan de hogaza'],
    porQueFunciona: 'El apionabo tiene un sabor delicado entre apio y nuez que, al pocharse suavemente en mantequilla con puerro y triturarse bien caliente, ofrece una cremosidad de restaurante sin necesitar nata.',
    ingredientes: [
      { cantidad: 700, unidad: 'g', nombre: 'apionabo', nota: 'pelado y en dados de 2 cm' },
      { cantidad: 2, unidad: 'ud', nombre: 'puerros (parte blanca en rodajas)' },
      { cantidad: 1, unidad: 'ud', nombre: 'patata mediana pelada en dados' },
      { cantidad: 850, unidad: 'ml', nombre: 'caldo suave de ave o verduras' },
      { cantidad: 30, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: 100, unidad: 'g', nombre: 'pan de hogaza en dados pequeños', nota: 'para picatostes' },
      { cantidad: 2, unidad: 'cdas', nombre: 'aceite de oliva o de avellana tostada' },
      { cantidad: null, unidad: '', nombre: 'Avellanas picadas, cebollino, sal y pimienta blanca' }
    ],
    pasos: [
      {
        titulo: 'Pocha sin dorar',
        texto: 'Funde la mantequilla en una olla a fuego medio-bajo y suda el puerro con sal 6 minutos sin que coja color. Añade el apionabo y la patata y rehoga 2 minutos.',
        minutos: 8
      },
      {
        titulo: 'Cuece y tritura muy fino',
        texto: 'Cubre con el caldo caliente y cuece 18 minutos hasta que el apionabo esté muy blando. Tritura 2 minutos a potencia máxima hasta textura de seda. Rectifica de sal y pimienta.',
        minutos: 20
      },
      {
        titulo: 'Picatostes crujientes y servicio',
        texto: 'Dora los dados de pan en sartén con 1 cucharada de aceite y una pizca de sal 3 minutos. Sirve la crema con picatostes, avellanas picadas, cebollino y un hilo de aceite.',
        minutos: 3
      }
    ],
    trucoChef: 'Unas gotas de zumo de limón justo al final realzan la frescura del apionabo.',
    variante: 'Si tienes aceite de trufa blanca o negra, unas gotas al servir la convierten en entrante navideño.',
    maridaje: 'Un Cava Reserva Brut Nature o un blanco de Borgoña.'
  },
  {
    id: 'peras-pochadas-vino-tinto-mascarpone',
    titulo: 'Peras pochadas en vino tinto especiado con naranja, canela y mascarpone frío',
    subtitulo: 'Un postre de invierno ligero, aromático y espectacular que mejora tras unas horas en frío.',
    estacion: 'invierno',
    categoria: 'Postre',
    tiempo: 30,
    tiempoActivo: 10,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Peras conferencia firmes', 'Naranja', 'Canela en rama', 'Vino tinto'],
    porQueFunciona: 'Pochar las peras a hervor mínimo las tiñe de rubí y las impregna de cítricos y especias sin deshacerlas. Reducir después el vino en un jarabe brillante crea una salsa intensa que contrasta con el mascarpone frío.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'peras conferencia firmes', nota: 'peladas enteras conservando el rabito' },
      { cantidad: 500, unidad: 'ml', nombre: 'vino tinto joven frutado' },
      { cantidad: 90, unidad: 'g', nombre: 'azúcar' },
      { cantidad: 1, unidad: 'ud', nombre: 'naranja (piel sin parte blanca y su zumo)' },
      { cantidad: 1, unidad: 'rama', nombre: 'canela y 1 estrella de anís (o 2 clavos)' },
      { cantidad: 180, unidad: 'g', nombre: 'mascarpone o yogur griego frío', nota: 'para acompañar' }
    ],
    pasos: [
      {
        titulo: 'Infusiona el vino y pocha suave',
        texto: 'En un cazo estrecho donde quepan las peras de pie, calienta el vino, azúcar, piel y zumo de naranja y especias hasta disolver el azúcar. Introduce las peras y cuece a fuego muy bajo 20-25 minutos (dándoles la vuelta si no quedan cubiertas) hasta que un cuchillo entre suave.',
        minutos: 22,
        clave: 'Hervor muy suave para que las peras queden enteras y sedosas.'
      },
      {
        titulo: 'Reduce el vino a jarabe',
        texto: 'Retira las peras a un plato. Sube el fuego del cazo y hierve el líquido 8 minutos hasta que reduzca a un jarabe brillante y ligero.',
        minutos: 8
      },
      {
        titulo: 'Sirve tibias o frías',
        texto: 'Sirve cada pera sobre una cucharada generosa de mascarpone frío, bañada con el jarabe especiado.'
      }
    ],
    trucoChef: 'Recorta 2 milímetros la base de cada pera para que se mantengan de pie con elegancia en el plato.',
    variante: 'Usa vino blanco dulce con vainilla y cardamomo si prefieres una versión dorada.',
    maridaje: 'El mismo vino tinto especiado o un Oporto Tawny.'
  }
];
