export const RECETAS_OTONO = [
  {
    id: 'crema-calabaza-beurre-noisette',
    titulo: 'Crema sedosa de calabaza asada, mantequilla avellanada y salvia crujiente',
    subtitulo: 'Asar en lugar de hervir concentra el sabor; la mantequilla tostada la lleva a nivel de bistró.',
    estacion: 'otono',
    categoria: 'Cuchara',
    tiempo: 45,
    tiempoActivo: 15,
    dificultad: 'Muy fácil',
    sabor: 10,
    imprescindible: true,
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
        texto: 'Precalienta el horno a 210 °C con calor arriba y abajo. Mezcla en una bandeja amplia la calabaza, las chalotas y los ajos en camisa con el aceite de oliva, sal generosa y pimienta. Extiende todo en una sola capa sin amontonar. Hornea 28-30 minutos hasta que los bordes estén bien tostados y un cuchillo entre sin resistencia.',
        minutos: 30,
        clave: 'Busca bordes oscuros y caramelizados: ahí vive el 70 % del sabor.'
      },
      {
        titulo: 'Tritura en caliente hasta textura de terciopelo',
        texto: 'Pasa la calabaza y las chalotas al vaso de la batidora. Aprieta los dientes de ajo asado desde la base para extraer su pulpa cremosa y añádela. Incorpora 600 ml de caldo caliente y tritura a máxima potencia 2 minutos completos hasta obtener una emulsión brillante. Ajusta el espesor con el resto del caldo.',
        minutos: 3,
        clave: 'Añade ahora la cucharada de vinagre de sidra y rectifica de sal: el sabor se despierta al instante.'
      },
      {
        titulo: 'Prepara la mantequilla avellanada y la salvia crujiente',
        texto: 'Derrite la mantequilla en un cazo pequeño de fondo claro a fuego medio. Primero espumará, luego sonará un chisporroteo y aparecerán motitas doradas con aroma a avellana tostada (3-4 minutos). Retira del fuego en ese preciso segundo, añade las hojas de salvia secas y las pipas: chisporrotearán 15 segundos y la salvia quedará crujiente.',
        minutos: 4,
        clave: 'No te apartes del cazo: pasa de avellanada a quemada en 20 segundos.'
      },
      {
        titulo: 'Emplata al momento',
        texto: 'Sirve la crema bien caliente en boles templados. Dibuja un hilo generoso de mantequilla avellanada por encima, reparte la salvia crujiente, las pipas tostadas, pimienta negra y unas escamas de sal.'
      }
    ],
    trucoChef: 'Añade 30 g de mantequilla fría al final del triturado para emulsionar y conseguir brillo de restaurante.',
    variante: 'Añade 1 cucharadita de miso blanco al triturar para una profundidad umami brutal.',
    maridaje: 'Un blanco con crianza sobre lías (Godello o Chardonnay) o una sidra natural seca.'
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
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Boletus o setas de temporada', 'Tomillo fresco', 'Chalota', 'Parmigiano Reggiano'],
    porQueFunciona: 'Dorar las setas a fuego fuerte en tandas sin sal al inicio evita que suelten agua y concentra su umami. Añadir el caldo caliente poco a poco y mantecar fuera del fuego con mantequilla muy fría crea una emulsión sedosa natural.',
    ingredientes: [
      { cantidad: 320, unidad: 'g', nombre: 'arroz carnaroli o bomba', nota: 'carnaroli da la mejor melosidad' },
      { cantidad: 450, unidad: 'g', nombre: 'boletus frescos o mezcla de setas de otoño', nota: 'limpios con paño húmedo, en láminas gruesas' },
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
        titulo: 'Dora las setas a fuego fuerte',
        texto: 'Calienta una sartén amplia con 2 cucharadas de aceite a fuego alto. Añade la mitad de las setas sin amontonarlas y NO las muevas durante 2 minutos. Saltea 1 minuto más, añade sal y hojas de tomillo y retira. Repite con la otra tanda.',
        minutos: 6,
        clave: 'No salar al principio evita que suelten agua antes de dorarse.'
      },
      {
        titulo: 'Sofríe la base y nacara el arroz',
        texto: 'En una cazuela ancha, pocha las chalotas con 1 cucharada de aceite y sal a fuego medio-bajo 5 minutos hasta que estén translúcidas. Suma el ajo 30 segundos y añade el arroz. Remueve 2 minutos hasta que los bordes del grano se vuelvan translúcidos.',
        minutos: 7
      },
      {
        titulo: 'Desglasa y cuece con el caldo caliente',
        texto: 'Vierte el vino blanco y deja que se evapore casi por completo. Incorpora dos tercios de las setas doradas y añade caldo caliente poco a poco durante 16 minutos removiendo con suavidad para liberar el almidón.',
        minutos: 16,
        clave: 'El grano debe quedar al dente: tierno por fuera con un punto mínimo de firmeza en el centro.'
      },
      {
        titulo: 'Manteca fuera del fuego',
        texto: 'Cuando quede un dedo de caldo fluido, apaga el fuego y reposa 1 minuto exacto. Añade la mantequilla muy fría y el parmesano rallado. Remueve enérgicamente 45 segundos hasta ligar en crema brillante. Sirve al instante con las setas reservadas.',
        minutos: 2,
        clave: 'El reposo de 1 minuto antes de añadir el queso evita que se funda en hilos.'
      }
    ],
    trucoChef: 'Rehidratar 15 g de boletus deshidratados en el caldo caliente multiplica por tres el perfume de bosque.',
    variante: 'Sustituye el parmesano por manchego viejo y el vino blanco por oloroso de Jerez.',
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
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Boniato', 'Granada', 'Cilantro o perejil', 'Limón'],
    porQueFunciona: 'El boniato asado boca abajo contra la bandeja caliente desarrolla una costra caramelizada increíble mientras su interior queda como una crema. El yogur con tahini y limón refresca, los garbanzos especiados dan el crujido salado y la granada limpia el paladar.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'boniatos medianos', nota: 'lavados con piel y partidos a lo largo' },
      { cantidad: 400, unidad: 'g', nombre: 'garbanzos cocidos', nota: 'escurridos y muy bien secados con papel' },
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
        texto: 'Precalienta el horno a 210 °C. Unta la carne de las mitades con 2 cucharadas de aceite y sal, y colócalas con el corte hacia abajo sobre papel de hornear. Hornea 30-35 minutos hasta que estén completamente blandos.',
        minutos: 32,
        clave: 'Asarlos boca abajo crea una caramelización uniforme y evita que se resequen.'
      },
      {
        titulo: 'Tuesta los garbanzos especiados',
        texto: 'Mezcla los garbanzos bien secos con 2 cucharadas de aceite, pimentón, comino, ajo en polvo y sal. En los últimos 18 minutos de horneado, añádelos a la bandeja bien separados hasta que queden crujientes.',
        minutos: 18,
        clave: 'Cuanto más secos entren al horno, más crujientes saldrán.'
      },
      {
        titulo: 'Bate la crema de yogur y tahini',
        texto: 'Mezcla el yogur griego, el tahini, el zumo de medio limón, sal y 1-2 cucharadas de agua fría hasta textura fluida y sedosa.',
        minutos: 3
      },
      {
        titulo: 'Abre y monta en caliente',
        texto: 'Aplasta suavemente el centro de los boniatos humeantes con tenedor, añade la crema de tahini, los garbanzos crujientes, granada, ralladura de limón, cilantro y un hilo de AOVE.'
      }
    ],
    trucoChef: 'Añade copos de chile o pimienta de Alepo a los garbanzos para un contrapunto picante adictivo.',
    variante: 'Desmiga 80 g de queso feta por encima justo antes de servir.',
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
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Higos frescos maduros', 'Romero fresco', 'Miel cruda', 'Naranja'],
    porQueFunciona: 'El calor del horno transforma el interior del higo en una confitura tibia natural en 12 minutos. El mascarpone sin azúcar y las escamas de sal cortan el dulzor de la miel y resaltan el perfume del romero.',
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
        texto: 'Precalienta el horno a 200 °C. Haz un corte en cruz desde la punta hasta dos tercios de su altura sin separarlos del todo, y presiona la base para abrirlos.',
        minutos: 4
      },
      {
        titulo: 'Asa con miel, romero y mantequilla',
        texto: 'Colócalos juntos en una fuente pequeña ajustada, pon trocitos de mantequilla encima, riega con miel y coloca el romero entre ellos. Hornea 12-14 minutos hasta que burbujeen.',
        minutos: 13,
        clave: 'Usa una fuente ajustada para que la miel no se extienda ni se queme.'
      },
      {
        titulo: 'Aligera el mascarpone',
        texto: 'Bate el mascarpone frío con la nata y la mitad de la ralladura de naranja 1 minuto hasta que quede aireado.',
        minutos: 2
      },
      {
        titulo: 'Sirve tibio contra frío',
        texto: 'Sirve una nube de mascarpone, 3 higos tibios, el almíbar caliente, pistachos, el resto de ralladura y un pellizco de sal en escamas.'
      }
    ],
    trucoChef: 'Un chorrito de Pedro Ximénez o balsámico envejecido justo al salir del horno multiplica la complejidad.',
    variante: 'A finales de otoño funciona igual de bien con peras conferencia cortadas por la mitad.',
    maridaje: 'Vino dulce de Moscatel joven o té negro Earl Grey.'
  },
  {
    id: 'pollo-uvas-negras-chalotas-tomillo',
    titulo: 'Contramuslos de pollo dorados a la cazuela con uvas negras, chalotas y tomillo',
    subtitulo: 'Piel crujiente de escándalo y una salsa agridulce natural que se hace sola en 35 minutos.',
    estacion: 'otono',
    categoria: 'Principal',
    tiempo: 40,
    tiempoActivo: 15,
    dificultad: 'Muy fácil',
    sabor: 10,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Uvas negras sin pepitas', 'Chalotas', 'Tomillo y romero', 'Pollo de corral'],
    porQueFunciona: 'Dorar los contramuslos primero con la piel hacia abajo funde su grasa y deja una piel crujiente. Al cocinar después las uvas negras con vino blanco y chalotas, explotan liberando un jugo dulce-ácido que liga los jugos tostados del pollo.',
    ingredientes: [
      { cantidad: 8, unidad: 'ud', nombre: 'contramuslos de pollo con piel y hueso', nota: 'bien secos con papel' },
      { cantidad: 300, unidad: 'g', nombre: 'uvas negras o rojas sin pepitas', nota: 'enteras' },
      { cantidad: 8, unidad: 'ud', nombre: 'chalotas', nota: 'peladas y enteras (o partidas por la mitad si son grandes)' },
      { cantidad: 4, unidad: 'dientes', nombre: 'ajo sin pelar aplastados' },
      { cantidad: 150, unidad: 'ml', nombre: 'vino blanco seco' },
      { cantidad: 100, unidad: 'ml', nombre: 'caldo de ave' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de Jerez o balsámico' },
      { cantidad: 4, unidad: 'ramas', nombre: 'tomillo fresco y 1 de romero' },
      { cantidad: 1, unidad: 'cda', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Sal y pimienta negra recién molida' }
    ],
    pasos: [
      {
        titulo: 'Dora la piel sin mover el pollo',
        texto: 'Salpimienta los contramuslos bien secos. Colócalos con la piel hacia abajo en una sartén amplia o cazuela con 1 cucharada de aceite a fuego medio. Cocina 8-10 minutos sin tocarlos hasta que la piel esté completamente dorada y crujiente. Dales la vuelta 2 minutos y retíralos a un plato.',
        minutos: 10,
        clave: 'Piel seca + fuego medio constante = piel crujiente como vidrio sin quemarse.'
      },
      {
        titulo: 'Carameliza las chalotas y ajos',
        texto: 'Retira el exceso de grasa dejando solo 2 cucharadas en la cazuela. Dora las chalotas y los ajos aplastados 4 minutos hasta que cojan color bonito.',
        minutos: 4
      },
      {
        titulo: 'Desglasa y cocina con las uvas',
        texto: 'Vierte el vino blanco y el vinagre raspando todo el fondo dorado con cuchara de madera. Añade el caldo, el tomillo, el romero y devuelve el pollo CON LA PIEL HACIA ARRIBA (sin que el líquido la cubra). Reparte las uvas alrededor y cocina destapado a fuego medio-bajo 18 minutos hasta que el pollo esté jugoso y las uvas empiecen a abrirse.',
        minutos: 18,
        clave: 'Mantener la piel por encima del líquido conserva su crujido hasta la mesa.'
      },
      {
        titulo: 'Reposa y sirve con su salsa brillante',
        texto: 'Prueba la salsa, rectifica de sal y deja reposar 3 minutos antes de servir con buen pan o puré de patata.'
      }
    ],
    trucoChef: 'Una nuez de mantequilla fría agitada en la salsa justo al apagar el fuego la vuelve sedosa y brillante.',
    variante: 'Puedes hacerlo en el horno a 200 °C tras dorar la piel si usas una sartén apta para horno.',
    maridaje: 'Un tinto joven con buena acidez (Bierzo o Beaujolais) o un Chardonnay con barrica ligera.'
  },
  {
    id: 'tosta-setas-ajillo-yema-campera',
    titulo: 'Tosta caliente de setas de temporada salteadas al ajillo, yema campera y aceite de perejil',
    subtitulo: 'Cena de 15 minutos con sabor de tasca de diez: pan crujiente, setas doradas y yema fundente.',
    estacion: 'otono',
    categoria: 'Entrante',
    tiempo: 15,
    tiempoActivo: 12,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Setas variadas de otoño', 'Pan de masa madre', 'Yema campera', 'Ajo'],
    porQueFunciona: 'Frotar ajo crudo sobre el pan recién tostado perfuma sin abrumar. Las setas salteadas a fuego fuerte con un chorrito de oloroso o fino y coronadas con una yema cruda muy fresca crean una salsa instantánea al romperla.',
    ingredientes: [
      { cantidad: 4, unidad: 'rebanadas', nombre: 'pan de hogaza de masa madre gruesas' },
      { cantidad: 450, unidad: 'g', nombre: 'setas de otoño (níscalos, boletus, shiitake o cardo)', nota: 'limpias y troceadas a mano' },
      { cantidad: 4, unidad: 'ud', nombre: 'yemas de huevo campero muy frescas' },
      { cantidad: 3, unidad: 'dientes', nombre: 'ajo', nota: '2 laminados y 1 entero para frotar el pan' },
      { cantidad: 40, unidad: 'ml', nombre: 'vino fino o oloroso de Jerez' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: 15, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: null, unidad: '', nombre: 'Perejil fresco picado, sal en escamas y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Tuesta y perfuma el pan',
        texto: 'Tuesta las rebanadas de pan hasta que queden crujientes por fuera. Frota suavemente la superficie caliente con el diente de ajo partido por la mitad y riega con un hilo fino de AOVE.',
        minutos: 3
      },
      {
        titulo: 'Saltea las setas a fuego vivo',
        texto: 'Calienta una sartén muy grande con 2 cucharadas de aceite a fuego alto. Echa las setas bien extendidas y dóralas 4 minutos sin sal hasta que pierdan la humedad y cojan color tostado.',
        minutos: 4,
        clave: 'Trocear las setas con las manos crea bordes irregulares que se tuestan mejor.'
      },
      {
        titulo: 'Ajillo exprés y golpe de Jerez',
        texto: 'Baja a fuego medio, añade la mantequilla y los ajos laminados 1 minuto hasta que perfumen. Vierte el vino de Jerez, deja evaporar 30 segundos, sala y añade perejil picado.',
        minutos: 2
      },
      {
        titulo: 'Monta y corona en caliente',
        texto: 'Reparte las setas humeantes sobre las tostas, haz un pequeño nido en el centro de cada una y coloca la yema campera con sal en escamas y pimienta negra. Rómpela antes del primer bocado.'
      }
    ],
    trucoChef: 'Si no quieres yema cruda, haz un huevo poché o a la plancha con puntilla y yema líquida.',
    variante: 'Añade unas lascas finas de queso curado de oveja o papada ibérica bajo las setas calientes.',
    maridaje: 'Amontillado o Fino de Jerez, o una copa de cava reserva.'
  },
  {
    id: 'ensalada-tibia-calabaza-cabra-nueces',
    titulo: 'Ensalada tibia de calabaza asada, queso de cabra, nueces tostadas y vinagreta de mostaza',
    subtitulo: 'La ensalada de otoño que apetece de verdad: tibia, crujiente y con contraste ácido.',
    estacion: 'otono',
    categoria: 'Entrante',
    tiempo: 30,
    tiempoActivo: 10,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Calabaza', 'Nueces del país', 'Rúcula o escarola', 'Queso de cabra'],
    porQueFunciona: 'El calor de la calabaza recién horneada funde ligeramente el queso de cabra y ablanda las hojas amargas (rúcula o escarola), mientras la vinagreta potente de mostaza y miel equilibra todo.',
    ingredientes: [
      { cantidad: 600, unidad: 'g', nombre: 'calabaza violín', nota: 'en gajos finos con piel limpia (es comestible) o pelada' },
      { cantidad: 120, unidad: 'g', nombre: 'rúcula, escarola o brotes amargos' },
      { cantidad: 120, unidad: 'g', nombre: 'queso de cabra de rulo o curado desmigado' },
      { cantidad: 60, unidad: 'g', nombre: 'nueces peladas', nota: 'tostadas 3 min en sartén seca' },
      { cantidad: 1, unidad: 'ud', nombre: 'manzana ácida (Granny Smith)', nota: 'en láminas muy finas' },
      { cantidad: 1, unidad: 'cda', nombre: 'mostaza de Dijon', grupo: 'Vinagreta' },
      { cantidad: 1, unidad: 'cdta', nombre: 'miel', grupo: 'Vinagreta' },
      { cantidad: 2, unidad: 'cdas', nombre: 'vinagre de manzana o Jerez', grupo: 'Vinagreta' },
      { cantidad: 6, unidad: 'cdas', nombre: 'aceite de oliva virgen extra', grupo: 'Vinagreta' },
      { cantidad: null, unidad: '', nombre: 'Tomillo seco o fresco, sal y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Asa la calabaza en gajos finos',
        texto: 'Horno a 215 °C. Mezcla los gajos de calabaza con 2 cucharadas de aceite, tomillo, sal y pimienta. Hornea 22 minutos hasta que estén dorados y tiernos.',
        minutos: 22
      },
      {
        titulo: 'Prepara la vinagreta emulsionada',
        texto: 'Bate en un tarro cerrado la mostaza, la miel, el vinagre, 4 cucharadas de AOVE, sal y pimienta hasta obtener una salsa cremosa.',
        minutos: 2
      },
      {
        titulo: 'Monta tibia al momento',
        texto: 'Aliña ligeramente las hojas verdes y las láminas de manzana con la mitad de la vinagreta. Coloca encima la calabaza tibia, el queso de cabra desmigado, las nueces tostadas y el resto de vinagreta.'
      }
    ],
    trucoChef: 'Tostar las nueces 3 minutos en sartén seca a fuego medio elimina el amargor de su piel y multiplica su aroma.',
    variante: 'Añade granos de granada o unos arándanos secos hidratados.',
    maridaje: 'Un blanco aromático seco (Verdejo o Sauvignon Blanc).'
  },
  {
    id: 'pasta-salchicha-setas-salvia',
    titulo: 'Pasta corta con ragú rápido de salchicha fresca, setas y salvia al vino blanco',
    subtitulo: 'En 25 minutos tienes una pasta de otoño adictiva, intensa y sin necesidad de tomate.',
    estacion: 'otono',
    categoria: 'Principal',
    tiempo: 25,
    tiempoActivo: 20,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: true,
    raciones: 4,
    ingredientesEstrella: ['Setas de temporada', 'Salvia fresca', 'Salchicha fresca', 'Pecorino o parmesano'],
    porQueFunciona: 'Al desmenuzar salchicha fresca de calidad y dorarla bien, su grasa especiada cocina las setas y perfuma la salvia. Emulsionar el fondo con agua de cocción de la pasta y queso rallado crea una salsa brillante en minutos.',
    ingredientes: [
      { cantidad: 360, unidad: 'g', nombre: 'rigatoni, paccheri o tagliatelle' },
      { cantidad: 300, unidad: 'g', nombre: 'salchicha fresca de cerdo (sin tripa)', nota: 'ideal con hinojo o pimienta' },
      { cantidad: 300, unidad: 'g', nombre: 'setas de otoño o portobello', nota: 'laminadas' },
      { cantidad: 2, unidad: 'dientes', nombre: 'ajo picados' },
      { cantidad: 10, unidad: 'hojas', nombre: 'salvia fresca' },
      { cantidad: 100, unidad: 'ml', nombre: 'vino blanco seco' },
      { cantidad: 60, unidad: 'g', nombre: 'queso Pecorino o Parmigiano rallado' },
      { cantidad: 20, unidad: 'g', nombre: 'mantequilla sin sal' },
      { cantidad: 1, unidad: 'cda', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Sal y abundante pimienta negra recién molida' }
    ],
    pasos: [
      {
        titulo: 'Dora la carne de salchicha hasta crujir',
        texto: 'Pon agua con sal a hervir para la pasta. En una sartén grande con 1 cucharada de aceite, desmenuza la carne de salchicha y dórala a fuego medio-alto 5 minutos hasta que quede bien tostada.',
        minutos: 5,
        clave: 'Dejarla dorar de verdad (sin remover demasiado) crea el fondo de sabor.'
      },
      {
        titulo: 'Saltea las setas y perfuma con salvia',
        texto: 'Añade las setas a la misma sartén y saltea 5 minutos a fuego vivo. Incorpora el ajo y la salvia 1 minuto, vierte el vino blanco y deja reducir a la mitad.',
        minutos: 6
      },
      {
        titulo: 'Cuece la pasta y emulsiona en la sartén',
        texto: 'Cuece la pasta 2 minutos menos de lo indicado y pásala a la sartén con un buen cucharón de agua de cocción y la mantequilla. Remueve 2 minutos a fuego medio hasta que la salsa brille.',
        minutos: 10
      },
      {
        titulo: 'Manteca con queso fuera del fuego',
        texto: 'Retira del fuego, añade el queso rallado poco a poco y más agua de cocción si lo pide. Sirve con abundante pimienta negra.'
      }
    ],
    trucoChef: 'Unas ralladuras de piel de limón justo al emplatar cortan la grasa de la salchicha y elevan el plato.',
    variante: 'Añade 100 g de espinacas frescas o grelos al final para un toque verde.',
    maridaje: 'Un Chianti Classico o un Tempranillo con crianza suave.'
  },
  {
    id: 'lentejas-estofadas-calabaza-jerez',
    titulo: 'Lentejas estofadas de otoño con calabaza, sofrito concentrado y toque de vinagre de Jerez',
    subtitulo: 'Cuchara infalible: calabaza que espesa el caldo naturalmente y sabor profundo sin complicaciones.',
    estacion: 'otono',
    categoria: 'Cuchara',
    tiempo: 45,
    tiempoActivo: 15,
    dificultad: 'Muy fácil',
    sabor: 9.5,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Lenteja pardina', 'Calabaza', 'Zanahoria', 'Pimentón de la Vera'],
    porQueFunciona: 'La lenteja pardina no necesita remojo y conserva su piel entera. La mitad de la calabaza se deshace suavemente durante la cocción espesando el caldo de forma natural, y el vinagre de Jerez al final ilumina todo el guiso.',
    ingredientes: [
      { cantidad: 320, unidad: 'g', nombre: 'lentejas pardinas', nota: 'enjuagadas' },
      { cantidad: 350, unidad: 'g', nombre: 'calabaza pelada', nota: 'en dados de 2 cm' },
      { cantidad: 1, unidad: 'ud', nombre: 'cebolla picada fina' },
      { cantidad: 2, unidad: 'ud', nombre: 'zanahorias en rodajas' },
      { cantidad: 1, unidad: 'ud', nombre: 'pimiento verde italiano picado' },
      { cantidad: 3, unidad: 'dientes', nombre: 'ajo picados' },
      { cantidad: 2, unidad: 'cdas', nombre: 'tomate triturado natural' },
      { cantidad: 1, unidad: 'cdta', nombre: 'pimentón ahumado de la Vera' },
      { cantidad: 1, unidad: 'ud', nombre: 'hoja de laurel' },
      { cantidad: 1.1, unidad: 'l', nombre: 'agua o caldo de verduras' },
      { cantidad: 1, unidad: 'cda', nombre: 'vinagre de Jerez reserva' },
      { cantidad: 3, unidad: 'cdas', nombre: 'aceite de oliva virgen extra' },
      { cantidad: null, unidad: '', nombre: 'Sal y pimienta negra' }
    ],
    pasos: [
      {
        titulo: 'Sofrito bien pochado',
        texto: 'En una olla con el aceite, pocha cebolla, pimiento verde y zanahoria con sal 8 minutos a fuego medio hasta que estén tiernos y empiecen a dorar. Añade el ajo 30 s, el tomate 3 min y, fuera del fuego, el pimentón.',
        minutos: 12
      },
      {
        titulo: 'Cuece suave con la calabaza',
        texto: 'Añade las lentejas, la calabaza, el laurel y el agua fría (que cubra unos 3 dedos). Lleva a ebullición, baja al mínimo y cuece tapado suavemente 30-35 minutos hasta que las lentejas estén tiernas.',
        minutos: 32,
        clave: 'Fuego muy suave para que las lentejas no se despellejen.'
      },
      {
        titulo: 'Rectifica y añade el toque ácido',
        texto: 'Aplasta suavemente unos pocos trozos de calabaza contra la pared de la olla para trabar el caldo. Apaga, añade la cucharada de vinagre de Jerez, reposa 5 minutos y sirve.'
      }
    ],
    trucoChef: 'Como todos los guisos de legumbre, reposadas unas horas o al día siguiente están todavía más buenas.',
    variante: 'Si te apetece un toque cárnico, añade 80 g de chorizo dulce o morcilla en los últimos 15 minutos.',
    maridaje: 'Un tinto joven con fruta (Rioja o Ribera del Duero joven).'
  },
  {
    id: 'manzanas-reineta-asadas-canela-nueces',
    titulo: 'Manzanas reineta asadas al horno con mantequilla de canela, nueces y crema fresca',
    subtitulo: 'Aroma a hogar en 35 minutos: corazón fundente y caramelo especiado con solo cinco ingredientes.',
    estacion: 'otono',
    categoria: 'Postre',
    tiempo: 35,
    tiempoActivo: 8,
    dificultad: 'Muy fácil',
    sabor: 9,
    imprescindible: false,
    raciones: 4,
    ingredientesEstrella: ['Manzana reineta', 'Canela', 'Nueces', 'Limón'],
    porQueFunciona: 'La reineta es la reina del horno porque su acidez natural equilibra el azúcar y su pulpa se transforma en una compota sedosa sin deshacerse. Rellenar el hueco con mantequilla especiada crea un caramelo propio en la base de la fuente.',
    ingredientes: [
      { cantidad: 4, unidad: 'ud', nombre: 'manzanas reineta grandes', nota: 'lavadas y descorazonadas sin perforar la base' },
      { cantidad: 40, unidad: 'g', nombre: 'mantequilla sin sal a temperatura ambiente' },
      { cantidad: 3, unidad: 'cdas', nombre: 'azúcar moreno' },
      { cantidad: 1, unidad: 'cdta', nombre: 'canela molida' },
      { cantidad: 40, unidad: 'g', nombre: 'nueces picadas' },
      { cantidad: 80, unidad: 'ml', nombre: 'sidra natural, zumo de manzana o agua' },
      { cantidad: 120, unidad: 'g', nombre: 'crème fraîche, yogur griego o helado de vainilla', nota: 'para servir' }
    ],
    pasos: [
      {
        titulo: 'Prepara y marca las manzanas',
        texto: 'Horno a 190 °C. Haz un corte superficial horizontal alrededor de la cintura de cada manzana (evita que exploten). Mezcla mantequilla blanda, azúcar moreno, canela y nueces.',
        minutos: 5
      },
      {
        titulo: 'Rellena y hornea',
        texto: 'Coloca las manzanas en una fuente ajustada, rellena el centro con la mantequilla de canela y vierte la sidra en el fondo. Hornea 28-32 minutos bañándolas una vez con su jugo hasta que estén muy tiernas y caramelizadas.',
        minutos: 30,
        clave: 'Pincha cerca del tallo: debe ceder como mantequilla.'
      },
      {
        titulo: 'Sirve tibias con contraste frío',
        texto: 'Sirve cada manzana bañada en el caramelo caliente de la fuente junto a una cucharada generosa de crème fraîche o helado frío.'
      }
    ],
    trucoChef: 'Añade una pizca de nuez moscada recién rallada y ralladura de limón a la mantequilla del relleno.',
    variante: 'Sustituye las nueces por pasas hidratadas en ron añejo.',
    maridaje: 'Sidra de hielo o infusión de rooibos con canela.'
  }
];
