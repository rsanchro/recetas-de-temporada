export const RECETAS_VERANO = [
  {
    id: 'salmorejo-melocoton-plancha-albahaca',
    titulo: 'Salmorejo cordobés de tomate pera maduro con aceite de albahaca, melocotón a la plancha y jamón',
    subtitulo: 'Emulsión sedosa sin una gota de agua, con el giro veraniego del melocotón marcado al fuego.',
    estacion: 'verano',
    categoria: 'Cuchara',
    tiempo: 15,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Tomate pera maduro', 'Melocotón de viña', 'Albahaca fresca', 'AOVE picual'],
    porQueFunciona: 'La proporción clásica cordobesa emulsionada despacio con AOVE en hilo crea una textura de terciopelo sin agua. El melocotón marcado 1 minuto a la plancha aporta un contraste dulce y ahumado que casa de escándalo con el tomate y el jamón.',
    ingredientes: [
      { cantidad: 1, unidad: 'kg', nombre: 'tomates pera muy maduros y rojos' },
      { cantidad: 180, unidad: 'g', nombre: 'miga de pan de hogaza del día anterior' },
      { cantidad: 100, unidad: 'ml', nombre: 'AOVE (picual o hojiblanca)' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo pequeño sin germen' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de Jerez', nota: 'opcional' },
      { cantidad: 10, unidad: 'g', nombre: 'sal fina' },
      { cantidad: 2, unidad: 'ud', nombre: 'melocotones firmes en gajos', grupo: 'Guarnición' },
      { cantidad: 60, unidad: 'g', nombre: 'jamón ibérico en virutas', grupo: 'Guarnición' },
      { cantidad: 1, unidad: 'puñado', nombre: 'albahaca triturada con 3 cdas de AOVE', grupo: 'Guarnición' }
    ],
    pasos: [
      {
        titulo: 'Tritura tomate y remoja el pan',
        texto: 'Tritura los tomates 1 minuto, añade la miga de pan troceada y deja reposar 5 minutos para que se empape.',
        minutos: 6
      },
      {
        titulo: 'Emulsiona con AOVE en hilo',
        texto: 'Añade ajo, sal y vinagre; tritura 2 minutos. Vierte el AOVE en hilo fino constante mientras bates hasta textura naranja aterciopelada. Refrigera 1 hora.',
        minutos: 4,
        clave: 'Añadir el aceite al final en hilo es lo que emulsiona de verdad el salmorejo.'
      },
      {
        titulo: 'Marca el melocotón y aceite verde',
        texto: 'Marca los gajos de melocotón 45 segundos por lado en sartén muy caliente. Tritura la albahaca con 3 cucharadas de AOVE y sal.',
        minutos: 3
      },
      {
        titulo: 'Sirve bien frío',
        texto: 'Sirve muy frío en boles con el melocotón tibio, jamón ibérico y gotas del aceite verde.'
      }
    ],
    trucoChef: 'El ajo crudo gana fuerza con las horas en nevera: usa medio diente si es para el día siguiente.',
    variante: 'Guarnición purista clásica: huevo duro picado y jamón ibérico.',
    maridaje: 'Fino de Montilla-Moriles muy frío o rosado seco.'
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
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Berenjenas de verano', 'Miso blanco', 'Lima', 'Cilantro fresco'],
    porQueFunciona: 'Asar primero la berenjena con cortes en rombo solo con aceite funde su interior; el lacado de miso y miel en los últimos 5 minutos crea una costra umami caramelizada equilibrada por el yogur ácido frío debajo.',
    ingredientes: [
      { cantidad: 2, unidad: 'ud', nombre: 'berenjenas grandes partidas a lo largo' },
      { cantidad: 2, unidad: 'cdas', nombre: 'miso blanco (shiro miso)', grupo: 'Lacado' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'miel o sirope de arce', grupo: 'Lacado' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de arroz o zumo de lima', grupo: 'Lacado' },
      { cantidad: 1, unidad: 'cdta', nombre: 'aceite de sésamo tostado (opcional)', grupo: 'Lacado' },
      { cantidad: 1, unidad: 'cda', nombre: 'agua tibia', grupo: 'Lacado' },
      { cantidad: 250, unidad: 'g', nombre: 'yogur griego espeso o labneh', grupo: 'Base fresca' },
      { cantidad: 1, unidad: 'ud', nombre: 'lima (ralladura y medio zumo)', grupo: 'Base fresca' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 2, unidad: 'cdas', nombre: 'semillas de sésamo tostado' },
      { cantidad: null, unidad: '', nombre: 'Cebolleta picada, cilantro fresco y sal' }
    ],
    pasos: [
      {
        titulo: 'Marca en rombos y asa hasta fundir',
        texto: 'Horno a 210 °C. Haz cortes diagonales profundos sin perforar la piel, pincela con AOVE y sal y hornea boca arriba 25 minutos hasta que estén blandas y doradas.',
        minutos: 25,
        clave: 'No pongas el miso desde el principio o se quemará.'
      },
      {
        titulo: 'Prepara el lacado y la base fría',
        texto: 'Mezcla miso, miel, vinagre, aceite de sésamo y agua tibia. Mezcla el yogur frío con sal y media ralladura de lima.',
        minutos: 4
      },
      {
        titulo: 'Laca y gratina 5 minutos',
        texto: 'Cubre la carne con el lacado y hornea 5-6 minutos en la parte alta o grill vigilado hasta que burbujee y caramelice.',
        minutos: 5
      },
      {
        titulo: 'Emplata frío contra caliente',
        texto: 'Extiende el yogur frío en una fuente, pon las berenjenas humeantes encima y termina con sésamo, cebolleta, cilantro y lima.'
      }
    ],
    trucoChef: 'Si solo tienes miso rojo, usa la mitad y añade un poco más de miel.',
    variante: 'Acompaña con arroz jazmín al vapor para cena completa.',
    maridaje: 'Riesling alemán seco o cerveza Pilsner muy fría.'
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
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Tomates de huerta', 'Melocotón de viña', 'Burrata fresca', 'Albahaca'],
    porQueFunciona: 'Salar los tomates en un colador 10 minutos concentra su pulpa y regala un agua de tomate aromática con la que montamos la vinagreta más sabrosa del verano.',
    ingredientes: [
      { cantidad: 700, unidad: 'g', nombre: 'tomates de temporada variados a temperatura ambiente' },
      { cantidad: 2, unidad: 'ud', nombre: 'melocotones de viña maduros en gajos' },
      { cantidad: 2, unidad: 'ud', nombre: 'burratas frescas (sacadas 20 min antes)' },
      { cantidad: 5, unidad: 'cdas', nombre: 'AOVE frutado' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de vino blanco o Jerez suave' },
      { cantidad: 0.5, unidad: 'cdta', nombre: 'copos de guindilla suave' },
      { cantidad: 2, unidad: 'cdas', nombre: 'piñones o pistachos tostados' },
      { cantidad: null, unidad: '', nombre: 'Albahaca fresca, sal en escamas y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'El truco del colador',
        texto: 'Corta los tomates en gajos gruesos, ponlos en un colador sobre un bol con sal y reposa 10 minutos para recoger su jugo.',
        minutos: 10,
        clave: 'Nunca guardes tomates de verano en la nevera: el frío destruye su aroma.'
      },
      {
        titulo: 'Vinagreta de agua de tomate',
        texto: 'Bate el jugo recogido con vinagre, guindilla y AOVE.',
        minutos: 2
      },
      {
        titulo: 'Monta y rompe la burrata',
        texto: 'Distribuye tomates y melocotón en fuente llana y rompe las burratas con las manos encima.',
        minutos: 2
      },
      {
        titulo: 'Aliña al instante',
        texto: 'Riega con la vinagreta, reparte piñones, albahaca rasgada a mano, sal en escamas y pimienta.'
      }
    ],
    trucoChef: 'Rasga la albahaca con los dedos en lugar de cortarla con cuchillo para evitar que se ennegrezca.',
    variante: 'Marca los gajos de melocotón 1 minuto en la plancha para un toque ahumado.',
    maridaje: 'Rosado provenzal seco o blanco joven de Rueda.'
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
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Melocotón firme', 'Tomillo fresco', 'Limón', 'Helado de nata'],
    porQueFunciona: 'El calor directo carameliza los azúcares del melocotón en 3 minutos; desglasar con mantequilla, miel, tomillo y limón crea un caramelo salado tibio perfecto contra el helado frío.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'melocotones maduros pero firmes, por la mitad con piel' },
      { cantidad: 30, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: 2, unidad: 'cdas', nombre: 'azúcar moreno o miel' },
      { cantidad: 4, unidad: 'ramitas', nombre: 'tomillo fresco' },
      { cantidad: 1, unidad: 'cda', nombre: 'zumo de limón fresco' },
      { cantidad: 4, unidad: 'bolas', nombre: 'helado de nata, vainilla o yogur' },
      { cantidad: 30, unidad: 'g', nombre: 'almendras laminadas tostadas' },
      { cantidad: null, unidad: '', nombre: 'Pellizco de sal en escamas' }
    ],
    pasos: [
      {
        titulo: 'Carameliza el corte',
        texto: 'Marca las mitades boca abajo en sartén caliente con media mantequilla 3-4 minutos sin mover hasta dorar.',
        minutos: 4
      },
      {
        titulo: 'Caramelo de tomillo',
        texto: 'Voltea, baja a fuego medio y añade el resto de mantequilla, azúcar moreno, tomillo y sal en escamas. Baña con cuchara 2 minutos.',
        minutos: 2
      },
      {
        titulo: 'Desglasa con limón',
        texto: 'Aparta del fuego y añade el zumo de limón para ligar la salsa.',
        minutos: 1
      },
      {
        titulo: 'Sirve de inmediato',
        texto: 'Coloca dos mitades tibias por plato con helado en el hueco, caramelo caliente y almendras tostadas.'
      }
    ],
    trucoChef: 'No peles los melocotones: la piel mantiene la forma y da color rubí.',
    variante: 'Funciona igual con nectarinas, paraguayos o albaricoques.',
    maridaje: 'Espumoso demi-sec bien frío o limoncello helado.'
  },
  {
    id: 'gazpacho-sandia-tomate-hierbabuena',
    titulo: 'Gazpacho de sandía y tomate maduro con pepino crujiente y hierbabuena',
    subtitulo: 'Ultra refrescante, sedoso y listo en 10 minutos: el rey absoluto de las olas de calor.',
    estacion: 'verano',
    categoria: 'Cuchara',
    tiempo: 12,
    tiempoActivo: 10,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Sandía dulce', 'Tomate pera maduro', 'Pepino', 'Hierbabuena'],
    porQueFunciona: 'La sandía aporta dulzor limpio y frescura acuosa sin necesidad de añadir agua, suavizando la acidez del tomate y permitiendo una emulsión rubí brillantísima con el AOVE.',
    ingredientes: [
      { cantidad: 600, unidad: 'g', nombre: 'tomates pera muy maduros' },
      { cantidad: 500, unidad: 'g', nombre: 'pulpa de sandía sin pepitas fría' },
      { cantidad: 0.5, unidad: 'ud', nombre: 'pimiento rojo o verde pequeño' },
      { cantidad: 0.5, unidad: 'ud', nombre: 'pepino pelado (y un poco picado para guarnición)' },
      { cantidad: 0.5, unidad: 'diente', nombre: 'ajo pequeño sin germen' },
      { cantidad: 70, unidad: 'ml', nombre: 'aceite de oliva virgen extra suave' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'vinagre de Jerez' },
      { cantidad: null, unidad: '', nombre: 'Sal fina, hojas de hierbabuena y queso feta opcional' }
    ],
    pasos: [
      {
        titulo: 'Tritura al máximo',
        texto: 'Pon tomates, sandía, pimiento, pepino, ajo, vinagre y sal en la batidora y tritura 2 minutos a máxima potencia.',
        minutos: 2
      },
      {
        titulo: 'Emulsiona con AOVE y cuela',
        texto: 'Añade el AOVE poco a poco mientras bates 1 minuto para emulsionar. Pasa por un colador fino si quieres textura ultra sedosa y enfría bien.',
        minutos: 3,
        clave: 'Servirlo muy frío (sin hielo que lo aguache) es esencial.'
      },
      {
        titulo: 'Guarnición crujiente',
        texto: 'Sirve con daditos de pepino, sandía, hojas de hierbabuena, un hilo de AOVE y opcionalmente unas migas de queso feta.'
      }
    ],
    trucoChef: 'Unas gotas de aceite de oliva picual por encima justo al servir multiplican el contraste verde.',
    variante: 'Sustituye la sandía por cerezas maduras deshuesadas para un gazpacho de cereza espectacular.',
    maridaje: 'Agua fría con lima o un Fino muy frío.'
  },
  {
    id: 'pasta-alla-nerano-calabacin',
    titulo: 'Pasta alla Nerano (espaguetis cremosos de calabacín dorado, provolone y albahaca)',
    subtitulo: 'El mito de la Costa Amalfitana: solo calabacín muy dorado, queso y agua de cocción.',
    estacion: 'verano',
    categoria: 'Principal',
    tiempo: 25,
    tiempoActivo: 20,
    dificultad: 'Muy fácil',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Calabacín de verano', 'Albahaca fresca', 'Provolone o parmesano', 'AOVE'],
    porQueFunciona: 'Al dorar rodajas finas de calabacín hasta que caramelicen bien, su sabor pasa de neutro a dulcísimo y a nuez. Al batirse luego en la sartén con el agua de la pasta, la mantequilla y el queso, el propio calabacín se funde formando una salsa sedosa inolvidable.',
    ingredientes: [
      { cantidad: 360, unidad: 'g', nombre: 'espaguetis de bronce' },
      { cantidad: 500, unidad: 'g', nombre: 'calabacines pequeños y firmes', nota: 'en rodajas finas de 2-3 mm' },
      { cantidad: 80, unidad: 'g', nombre: 'queso Provolone dulce (o mezcla de parmesano y mozzarella seca) rallado' },
      { cantidad: 30, unidad: 'g', nombre: 'mantequilla sin sal fría' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo entero aplastado' },
      { cantidad: 5, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 1, unidad: 'manojo', nombre: 'albahaca fresca' },
      { cantidad: null, unidad: '', nombre: 'Sal y abundante pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Dora bien el calabacín',
        texto: 'Calienta el aceite en sartén amplia con el ajo a fuego medio-alto. Retira el ajo cuando dore y cocina las rodajas de calabacín en dos tandas sin sal 5-6 minutos hasta que estén bien doradas y tiernas. Escurre sobre papel y sala entonces.',
        minutos: 10,
        clave: 'El calabacín debe quedar bien dorado, nunca blanco ni cocido.'
      },
      {
        titulo: 'Cuece la pasta al dente',
        texto: 'Cuece los espaguetis en agua bien salada 2 minutos menos de lo indicado y guarda 200 ml del agua de cocción.',
        minutos: 8
      },
      {
        titulo: 'Emulsiona hasta crema brillante',
        texto: 'Pon los calabacines dorados (reserva unos pocos para decorar) en la sartén limpia con medio cucharón de agua de cocción, la pasta y la mantequilla. Remueve enérgicamente 1 minuto.',
        minutos: 2
      },
      {
        titulo: 'Manteca con queso y albahaca',
        texto: 'Retira del fuego, añade el queso poco a poco, abundantes hojas de albahaca rasgadas y más agua de cocción hasta salsa brillante. Sirve con pimienta negra.'
      }
    ],
    trucoChef: 'Si dejas reposar los calabacines dorados 15 minutos antes de hacer la pasta, se ablandan y emulsionan todavía mejor.',
    variante: 'Añade ralladura de limón al emplatar para un frescor extra de verano.',
    maridaje: 'Un blanco campano (Falanghina o Greco di Tufo) o un Verdejo fresco.'
  },
  {
    id: 'calabacines-plancha-pesto-stracciatella',
    titulo: 'Calabacines a la plancha muy dorados con pesto fresco de albahaca, piñones y stracciatella',
    subtitulo: 'Cero textura aguada: corte grueso, fuego vivo y contraste con crema de burrata fría.',
    estacion: 'verano',
    categoria: 'Entrante',
    tiempo: 18,
    tiempoActivo: 14,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Calabacín', 'Albahaca fresca', 'Piñones', 'Stracciatella o burrata'],
    porQueFunciona: 'Marcar bastones gruesos de calabacín a fuego fuerte sin sal al principio evita que suelten agua y crea un contraste espectacular entre exterior tostado e interior jugoso, abrazado por pesto recién hecho y stracciatella helada.',
    ingredientes: [
      { cantidad: 3, unidad: 'ud', nombre: 'calabacines firmes', nota: 'partidos en cuartos a lo largo' },
      { cantidad: 150, unidad: 'g', nombre: 'stracciatella o burrata desmenuzada fría' },
      { cantidad: 40, unidad: 'g', nombre: 'hojas de albahaca fresca', grupo: 'Pesto rápido' },
      { cantidad: 30, unidad: 'g', nombre: 'piñones tostados', grupo: 'Pesto rápido' },
      { cantidad: 40, unidad: 'g', nombre: 'Parmigiano Reggiano rallado', grupo: 'Pesto rápido' },
      { cantidad: 0.5, unidad: 'diente', nombre: 'ajo pequeño sin germen', grupo: 'Pesto rápido' },
      { cantidad: 80, unidad: 'ml', nombre: 'AOVE suave', grupo: 'Pesto rápido' },
      { cantidad: null, unidad: '', nombre: 'Ralladura de limón, sal en escamas y pimienta' }
    ],
    pasos: [
      {
        titulo: 'Prepara el pesto en 2 minutos',
        texto: 'Tritura a pulsos cortos (o maja) albahaca, piñones, ajo, parmesano, AOVE y una pizca de sal sin recalentar las cuchillas.',
        minutos: 3
      },
      {
        titulo: 'Marca el calabacín a fuego fuerte',
        texto: 'Unta los cuartos de calabacín con 1 cucharada de aceite (sin sal) y márcalos en plancha o sartén muy caliente 3 minutos por cada cara cortada hasta que tengan marcas oscuras y estén al dente.',
        minutos: 7,
        clave: 'No los sales hasta retirarlos de la plancha para evitar que suelten agua.'
      },
      {
        titulo: 'Sirve tibio con stracciatella fría',
        texto: 'Coloca los calabacines en fuente con sal en escamas, reparte cucharadas de stracciatella fría y pesto fresco por encima, ralladura de limón y unos piñones tostados.'
      }
    ],
    trucoChef: 'Añade un cubito de hielo pequeño al triturar el pesto si usas batidora eléctrica: mantiene el verde neón brillante.',
    variante: 'Sustituye la stracciatella por yogur griego con limón o queso ricotta.',
    maridaje: 'Un Vermentino italiano o un blanco ligero de Rueda.'
  },
  {
    id: 'bonito-marcado-pisto-verano-albahaca',
    titulo: 'Bonito del norte marcado vuelta y vuelta con pisto rápido de verano y albahaca',
    subtitulo: 'Pescado rosado y jugoso sobre verduras de huerta al dente con sabor limpio.',
    estacion: 'verano',
    categoria: 'Principal',
    tiempo: 25,
    tiempoActivo: 20,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Bonito del norte', 'Tomate maduro', 'Pimiento verde', 'Calabacín'],
    porQueFunciona: 'El bonito de verano se arruina si se sobrecocina: 1 minuto por cara en plancha muy caliente lo deja jugoso y sonrosado. El pisto rápido con verduras cortadas uniformes conserva la frescura de la huerta de agosto.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'tacos de bonito del norte o atún (160 g c/u, 2-3 cm de grosor)' },
      { cantidad: 1, unidad: 'ud', nombre: 'cebolleta o cebolla dulce en dados' },
      { cantidad: 1, unidad: 'ud', nombre: 'pimiento verde italiano en dados' },
      { cantidad: 1, unidad: 'ud', nombre: 'calabacín pequeño en dados' },
      { cantidad: 400, unidad: 'g', nombre: 'tomates maduros rallados o picados sin piel' },
      { cantidad: 1, unidad: 'diente', nombre: 'ajo picado' },
      { cantidad: 4, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Hojas de albahaca fresca, sal en escamas y pimienta' }
    ],
    pasos: [
      {
        titulo: 'Pisto rápido de verduras al dente',
        texto: 'En sartén amplia con 3 cucharadas de aceite, saltea cebolla y pimiento 5 minutos a fuego medio. Añade calabacín y ajo 4 minutos más, suma el tomate rallado con sal y cocina 8 minutos hasta que pierda el agua y quede jugoso.',
        minutos: 17,
        clave: 'Corta todas las verduras del mismo tamaño para que queden en su punto a la vez.'
      },
      {
        titulo: 'Marca el bonito vuelta y vuelta',
        texto: 'Seca muy bien el bonito, úntalo con unas gotas de aceite y márcalo en plancha muy caliente 45-60 segundos por lado (solo sellado por fuera y rosado por dentro).',
        minutos: 2,
        clave: 'Si se pasa de cocción, el bonito queda seco: menos es más.'
      },
      {
        titulo: 'Sirve al instante',
        texto: 'Pon el pisto en la base con hojas de albahaca fresca, coloca el bonito fileteado grueso encima y termina con sal en escamas y un hilo de AOVE.'
      }
    ],
    trucoChef: 'Unas gotas de vinagre de Jerez en el pisto justo al apagar equilibran el dulzor del tomate maduro.',
    variante: 'Si sobra pisto, al día siguiente con un huevo frito encima es gloria pura.',
    maridaje: 'Un rosado navarro o un tinto atlántico servido ligeramente fresco.'
  },
  {
    id: 'pimientos-padron-ajoblanco-frio',
    titulo: 'Pimientos de Padrón crujientes con sal en escamas sobre ajoblanco helado de almendra',
    subtitulo: 'Dos clásicos de verano que juntos crean un contraste de temperatura y sabor brutal.',
    estacion: 'verano',
    categoria: 'Entrante',
    tiempo: 15,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Pimientos de Padrón', 'Almendra cruda pelada', 'AOVE', 'Uva blanca'],
    porQueFunciona: 'La frescura cremosa y láctea del ajoblanco helado suaviza el punto picante sorpresa de los pimientos de Padrón recién salidos de la sartén y el crujido de la sal en escamas.',
    ingredientes: [
      { cantidad: 300, unidad: 'g', nombre: 'pimientos de Padrón frescos', nota: 'lavados y muy bien secos' },
      { cantidad: 120, unidad: 'g', nombre: 'almendra cruda marcona pelada', grupo: 'Ajoblanco' },
      { cantidad: 50, unidad: 'g', nombre: 'miga de pan blanco del día anterior', grupo: 'Ajoblanco' },
      { cantidad: 0.5, unidad: 'diente', nombre: 'ajo pequeño sin germen', grupo: 'Ajoblanco' },
      { cantidad: 350, unidad: 'ml', nombre: 'agua muy fría', grupo: 'Ajoblanco' },
      { cantidad: 70, unidad: 'ml', nombre: 'AOVE suave', grupo: 'Ajoblanco' },
      { cantidad: 1.5, unidad: 'cdas', nombre: 'vinagre de Jerez', grupo: 'Ajoblanco' },
      { cantidad: null, unidad: '', nombre: 'Sal en escamas y uvas blancas partidas opcionales' }
    ],
    pasos: [
      {
        titulo: 'Tritura el ajoblanco hasta seda',
        texto: 'Tritura almendras, pan remojado en un poco de agua, ajo, vinagre, sal y el agua muy fría 2 minutos a máxima potencia. Emulsiona añadiendo el AOVE en hilo fino y guarda en nevera.',
        minutos: 4
      },
      {
        titulo: 'Ampolla los pimientos a fuego vivo',
        texto: 'En sartén con 3 cucharadas de aceite bien caliente, saltea los pimientos bien secos 3-4 minutos moviendo hasta que se ampollan y doran ligeramente. Escurre en papel y añade sal en escamas.',
        minutos: 4,
        clave: 'Secarlos bien evita salpicaduras y logra piel ampollada.'
      },
      {
        titulo: 'Monta el contraste',
        texto: 'Sirve una base de ajoblanco muy frío en plato hondo, coloca los pimientos calientes encima y termina con un hilo de AOVE y opcionalmente uvas blancas.'
      }
    ],
    trucoChef: 'El ajoblanco es todavía más fino si lo cuelas por un colador chino o tela fina.',
    variante: 'Acompaña también con sardinas marinadas o melón en bolitas.',
    maridaje: 'Manzanilla de Sanlúcar o vino blanco seco de Málaga.'
  },
  {
    id: 'granizado-sandia-lima-albahaca',
    titulo: 'Granizado rápido de sandía, lima y albahaca con yogur helado',
    subtitulo: 'Tres ingredientes de verano en su punto óptimo y cero heladera: frescor puro en 10 minutos.',
    estacion: 'verano',
    categoria: 'Postre',
    tiempo: 10,
    tiempoActivo: 8,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Sandía dulce', 'Lima', 'Albahaca fresca', 'Yogur griego'],
    porQueFunciona: 'Triturar sandía previamente congelada en dados con zumo de lima recién exprimido y albahaca da un granizado natural instantáneo sin agua añadida ni exceso de azúcar.',
    ingredientes: [
      { cantidad: 700, unidad: 'g', nombre: 'pulpa de sandía sin pepitas', nota: 'cortada en dados y congelada al menos 4 horas' },
      { cantidad: 1, unidad: 'ud', nombre: 'lima (zumo y ralladura fina)' },
      { cantidad: 8, unidad: 'hojas', nombre: 'albahaca o hierbabuena fresca' },
      { cantidad: 1, unidad: 'cda', nombre: 'miel o azúcar (solo si la sandía no está muy dulce)' },
      { cantidad: 150, unidad: 'g', nombre: 'yogur griego natural muy frío', nota: 'para la base' }
    ],
    pasos: [
      {
        titulo: 'Atempera 5 minutos',
        texto: 'Saca los dados de sandía congelada 5 minutos antes para que la batidora los triture con facilidad.',
        minutos: 5
      },
      {
        titulo: 'Tritura a pulsos cortos',
        texto: 'Tritura la sandía congelada con el zumo de lima, la miel y 6 hojas de albahaca a pulsos cortos hasta obtener textura de nieve o granizado suelto.',
        minutos: 2
      },
      {
        titulo: 'Sirve en copas frías',
        texto: 'Pon una cucharada de yogur griego frío en el fondo de copas bajas, corona con el granizado de sandía, ralladura de lima y una hojita de albahaca.'
      }
    ],
    trucoChef: 'Un pellizco minúsculo de sal en escamas sobre el granizado potencia el dulzor de la sandía de forma sorprendente.',
    variante: 'Añade un chorrito de ginebra o cava para convertirlo en sorbete de sobremesa.',
    maridaje: 'Agua con gas y lima o Cava Brut.'
  }
];
