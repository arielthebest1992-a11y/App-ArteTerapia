import { EmotionItem, CreativeExercise, SOSActivity, FamilyActivity } from './types';

export const EMOTIONS: EmotionItem[] = [
  {
    id: 'ansiedad',
    name: 'Ansiedad',
    description: 'Sientes inquietud, respiración agitada, pensamientos acelerados o una sensación difusa de peligro inminente.',
    colorClass: 'bg-teal-50/70 border-teal-200 text-teal-850',
    textClass: 'text-teal-800',
    borderClass: 'border-teal-200',
    hoverClass: 'hover:bg-teal-100/80',
    gradientFrom: 'from-teal-50',
    gradientTo: 'to-teal-100/50',
    iconName: 'Wind'
  },
  {
    id: 'tristeza',
    name: 'Tristeza',
    description: 'Sientes desgana, pesadez en los ojos, un vacío en el pecho o la necesidad de replegarte en ti mismo.',
    colorClass: 'bg-blue-50/70 border-blue-200 text-blue-850',
    textClass: 'text-blue-800',
    borderClass: 'border-blue-200',
    hoverClass: 'hover:bg-blue-100/80',
    gradientFrom: 'from-blue-50',
    gradientTo: 'to-blue-100/50',
    iconName: 'CloudRain'
  },
  {
    id: 'enojo',
    name: 'Enojo',
    description: 'Sientes calor, mandíbula rígida, una fuerza expansiva palpitando o deseos de romper o gritar.',
    colorClass: 'bg-rose-50/70 border-rose-200 text-rose-850',
    textClass: 'text-rose-800',
    borderClass: 'border-rose-200',
    hoverClass: 'hover:bg-rose-100/80',
    gradientFrom: 'from-rose-50',
    gradientTo: 'to-rose-100/50',
    iconName: 'Flame'
  },
  {
    id: 'miedo',
    name: 'Miedo',
    description: 'Sientes parálisis, frío, temblor, ganas de esconderte o una alerta constante ante lo desconocido.',
    colorClass: 'bg-purple-50/70 border-purple-200 text-purple-850',
    textClass: 'text-purple-800',
    borderClass: 'border-purple-200',
    hoverClass: 'hover:bg-purple-100/80',
    gradientFrom: 'from-purple-50',
    gradientTo: 'to-purple-100/50',
    iconName: 'ShieldAlert'
  },
  {
    id: 'estres',
    name: 'Estrés',
    description: 'Sientes sobrecarga, hombros tensos, contracturas, opresión de tiempo o impaciencia generalizada.',
    colorClass: 'bg-amber-50/70 border-amber-200 text-amber-850',
    textClass: 'text-amber-800',
    borderClass: 'border-amber-200',
    hoverClass: 'hover:bg-amber-100/80',
    gradientFrom: 'from-amber-50',
    gradientTo: 'to-amber-100/50',
    iconName: 'Gauge'
  },
  {
    id: 'culpa',
    name: 'Culpa',
    description: 'Sientes un juicio interno severo, voz autocrítica constante, arrepentimiento o sensación de insuficiencia.',
    colorClass: 'bg-indigo-50/70 border-indigo-200 text-indigo-850',
    textClass: 'text-indigo-800',
    borderClass: 'border-indigo-200',
    hoverClass: 'hover:bg-indigo-100/80',
    gradientFrom: 'from-indigo-50',
    gradientTo: 'to-indigo-100/50',
    iconName: 'HeartHandshake'
  },
  {
    id: 'frustracion',
    name: 'Frustración',
    description: 'Sientes impotencia frente a lo que no puedes controlar, rabia contenida o desilusión porque algo no salió como esperabas.',
    colorClass: 'bg-orange-50/70 border-orange-200 text-orange-850',
    textClass: 'text-orange-800',
    borderClass: 'border-orange-200',
    hoverClass: 'hover:bg-orange-100/80',
    gradientFrom: 'from-orange-50',
    gradientTo: 'to-orange-100/50',
    iconName: 'Frown'
  },
  {
    id: 'bloqueo_emocional',
    name: 'Bloqueo Emocional',
    description: 'Sientes anestesia, incapacidad para sentir o llorar, una pared interna invisible o desconexión emocional.',
    colorClass: 'bg-slate-100/70 border-slate-300 text-slate-800',
    textClass: 'text-slate-800',
    borderClass: 'border-slate-300',
    hoverClass: 'hover:bg-slate-200/80',
    gradientFrom: 'from-slate-100',
    gradientTo: 'to-slate-200/50',
    iconName: 'Lock'
  },
  {
    id: 'cansancio_mental',
    name: 'Cansancio Mental',
    description: 'Sientes niebla cerebral, saturación de decisiones, desgana intelectual o que tu batería interna está en cero.',
    colorClass: 'bg-emerald-50/70 border-emerald-200 text-emerald-850',
    textClass: 'text-emerald-850',
    borderClass: 'border-emerald-200',
    hoverClass: 'hover:bg-emerald-100/80',
    gradientFrom: 'from-emerald-50',
    gradientTo: 'to-emerald-100/50',
    iconName: 'BatteryLow'
  },
  {
    id: 'confusion_emocional',
    name: 'Confusión Emocional',
    description: 'Sientes un remolino de afectos opuestos, desconcierto sobre qué quieres o qué te duele exactamente.',
    colorClass: 'bg-violet-50/70 border-violet-200 text-violet-850',
    textClass: 'text-violet-800',
    borderClass: 'border-violet-200',
    hoverClass: 'hover:bg-violet-100/80',
    gradientFrom: 'from-violet-50',
    gradientTo: 'to-violet-100/50',
    iconName: 'HelpCircle'
  }
];

const RAW_EXERCISES: CreativeExercise[] = [
  // --- ANSIEDAD ---
  {
    id: 'ans_1',
    emotionId: 'ansiedad',
    name: 'La caja protectora de pensamientos',
    objective: 'Externalizar pensamientos intrusivos y preocupaciones, dándoles un contenedor seguro fuera de tu cuerpo.',
    materials: ['Una caja pequeña (de zapatos, fósforos o té)', 'Hojas de papel pequeñas o notas adhesivas', 'Colores, marcadores u objetos para decorar'],
    estimatedTime: 20,
    intensity: 'suave',
    steps: [
      {
        title: 'Preparación del nido',
        description: 'Busca una caja pequeña. Si lo deseas, puedes representarla mentalmente o dibujar una caja hermosa en un papel. Decórala por fuera usando colores cálidos y texturas suaves para que se sienta como un guardián seguro.',
        tip: 'Recuerda que no necesitas crear una obra maestra; el acto físico de decorar tu caja le da calma a tu mente.'
      },
      {
        title: 'Conexión con el flujo',
        description: 'Cierra los ojos. Respira lenta y profundamente tres veces. Siente la inquietud en tu cuerpo. ¿Dónde se aloja? En vez de luchar contra ella, obsérvala con amabilidad.',
        tip: 'Imagina que cada respiración ablanda la tensión de tus manos y tu pecho.'
      },
      {
        title: 'Actividad creativa: El vaciado escrito',
        description: 'Escribe cada pensamiento de preocupación, miedo o tarea pendiente en un papel individual. Puedes rayar encima, colorear el papel según el nivel de urgencia o tacharlo con trazos suaves. Dobla cada papel e introdúcelos uno a uno en la caja protectora.',
        tip: 'Al meterlos, repite mentalmente: "Por ahora, te guardo aquí. Estás seguro y yo puedo descansar de ti en este momento".'
      },
      {
        title: 'Reflexión en silencio',
        description: 'Mira la caja cerrada. Siente el espacio que se ha liberado en tu mente. Observa cómo tus preocupaciones ya no flotan libremente en tu cuerpo, sino que ocupan un lugar físico fuera de ti.',
        tip: 'Si te sirve, responde a la pregunta: ¿Cómo se siente tu pecho ahora que esos pensamientos están guardados?'
      },
      {
        title: 'Cierre de protección',
        description: 'Coloca tus manos sobre la caja o sobre el dibujo. Agradece a tu mente por intentar protegerte con esos pensamientos y despídete de la sesión respirando hondo.',
        tip: 'Puedes abrir la caja en otro momento si necesitas resolver algo, pero ahora es tiempo de soltar.'
      }
    ]
  },
  {
    id: 'ans_2',
    emotionId: 'ansiedad',
    name: 'Líneas de respiración consciente',
    objective: 'Sincronizar el ritmo respiratorio con el trazo gráfico para ralentizar el corazón y encallar la mente en el presente.',
    materials: ['Una hoja de papel en blanco', 'Tu bolígrafo, lápiz o rotulador favorito', 'Lápices de colores suaves (azul, verde o rosa)'],
    estimatedTime: 15,
    intensity: 'suave',
    steps: [
      {
        title: 'Preparación del lienzo',
        description: 'Sienta tu cuerpo cómodamente, apoya bien los pies en el suelo y toma tu lápiz o bolígrafo con suavidad, relajando los hombros y la mano que escribe.',
        tip: 'Si sientes tensión en los dedos, sacude un poco la mano antes de tomar la herramienta.'
      },
      {
        title: 'Conexión inicial',
        description: 'Apoya la punta de tu bolígrafo en el extremo izquierdo del papel. Cierra tus ojos a medias o enfoca la mirada en el punto inicial.',
        tip: 'Siente el tacto del papel a través del instrumento.'
      },
      {
        title: 'Actividad creativa: El trazo que respira',
        description: 'Al inhalar lento y profundo, dibuja una línea hacia arriba en forma de colina suave. Al exhalar de manera prolongada, dibuja la línea descendente. Repite este trazo continuo, imitando una cordillera de ondas sin despegar el bolígrafo. Rellena horizontalmente la hoja a la velocidad que tu aire te pida.',
        tip: 'No intentes controlar la rectitud de la línea, deja que exprese el pulso de tu respiración real.'
      },
      {
        title: 'Reflexión visual',
        description: 'Observa la ondulación resultante. Pinta los espacios interiores con colores relajantes. ¿Son colinas altas o valles planos? ¿Se volvieron más amplios y estables al final del papel?',
        tip: 'Las colinas son el registro de tu calma progresiva.'
      },
      {
        title: 'Cierre amoroso',
        description: 'Pasa suavemente la punta de tus dedos sobre las ondas emocionales que dibujaste, respira profundo y guárdate un momento para admirar tu propio ritmo.',
        tip: 'Recuerda que siempre puedes volver a este trazo cuando sientas agobio.'
      }
    ]
  },
  {
    id: 'ans_3',
    emotionId: 'ansiedad',
    name: 'Mi refugio seguro en papel',
    objective: 'Construir un refugio visual personalizado mediante colores y formas para activar la respuesta de seguridad biológica.',
    materials: ['Soporte para dibujar (hoja gruesa idealmente)', 'Acuarelas, lápices pasteles o lápices tradicionales de colores', 'Elementos para pegar (hojas secas, texturas, si tienes)'],
    estimatedTime: 30,
    intensity: 'medio',
    steps: [
      {
        title: 'Preparación introspectiva',
        description: 'Busca un espacio silencioso. Trae a tu mente un entorno donde te hayas sentido completamente a salvo: una playa de la infancia, una cabaña, un bosque, o un espacio fantástico flotando en el cielo.',
        tip: 'No pienses si existe en la realidad; importa cómo te hace sentir.'
      },
      {
        title: 'Identificar texturas',
        description: '¿Cómo es el clima allí? ¿Qué aromas flotan? Prepárate para traducir esa sensación en formas, líneas protectoras y colores confortables en tu hoja.',
        tip: 'Si evoca calidez, prioriza tonos cremosos o amarillos; si evoca frescura, usa verdes y lavandas.'
      },
      {
        title: 'Actividad creativa: Pintando la seguridad',
        description: 'Dibuja el borde exterior de tu refugio (un círculo de luz, una cúpula de hojas gigantes o una cabaña acogedora). Pinta su interior agregando detalles que te brinden bienestar: cojines, ventanas donde entra luz dorada, árboles amigos, agua tranquila. Coloca texturas o haz trazos envolventes que abracen el centro del refugio.',
        tip: 'Puedes dibujarte a ti mismo como un punto de luz o una figura pequeña descansando en el centro.'
      },
      {
        title: 'Habitar el espacio',
        description: 'Contempla la obra terminada. Cierra los ojos e imagina que te encoges mentalmente y entras a habitar ese santuario visual que acabas de materializar.',
        tip: 'Siente la temperatura del suelo de tu refugio y la seguridad de sus bordes.'
      },
      {
        title: 'Cierre del anclaje',
        description: 'Escribe detrás de la hoja las condiciones de tu refugio de forma poética. Dobla el papel y llévalo contigo o colócalo en tu libreta de autocuidado para recurrir a él con la mirada.',
        tip: 'Tu dibujo es una puerta de acceso inmediato a este estado interno de calma.'
      }
    ]
  },

  // --- TRISTEZA ---
  {
    id: 'tri_1',
    emotionId: 'tristeza',
    name: 'La vasija rota (Kintsugi de papel)',
    objective: 'Reconocer pérdidas or grietas emocionales, simbolizando que las cicatrices tejidas con amor incrementan nuestra fortaleza.',
    materials: ['Un trozo de cartulina o papel grueso', 'Tijeras', 'Pegamento escolar', 'Rotulador metálico de color dorado, plateado o amarillo brillante'],
    estimatedTime: 25,
    intensity: 'profundo',
    steps: [
      {
        title: 'Construir tu vasija',
        description: 'Dibuja en tu papel la silueta de una vasija, taza o jarra simple que te represente en este momento de tu vida. Coloréala con un tono que evoque tu tristeza actual.',
        tip: 'Está bien si los bordes no son simétricos.'
      },
      {
        title: 'Conexión con el duelo o quiebre',
        description: 'Con cuidado y lentitud, corta la vasija en 4 o 5 pedazos. Siente el proceso físico de romper. Acepta que a veces nos sentimos fragmentados por el dolor, la pérdida o la nostalgia.',
        tip: 'Permítete sentir la vulnerabilidad sin juzgarla.'
      },
      {
        title: 'Actividad creativa: El ensamble con oro',
        description: 'Reconstruye tu vasija pegando los pedazos en otra hoja de fondo limpio, dejando pequeños espacios milimétricos entre fragmento y fragmento. Con el marcador metálico brillante de color oro o amarillo, rellena esas grietas de unión, imitando la técnica tradicional japonesa del Kintsugi.',
        tip: 'Celebra cada cicatriz. El pegamento y el oro representan tus recursos de resiliencia y el amor de quienes te acompañan.'
      },
      {
        title: 'Contemplación de la cicatriz',
        description: 'Mira cómo los canales dorados transforman un objeto roto en una pieza única, portadora de una historia y dotada de un valor estético renovado.',
        tip: 'Escribe una frase corta de reconciliación en un rincón.'
      },
      {
        title: 'Cierre de curación',
        description: 'Coloca tus manos sobre tu corazón, toma aire y reconócete el coraje de mirar y reparar tus heridas visibles con ternura activa.',
        tip: 'Las grietas no te debilitan; son por donde ahora entra la sabiduría.'
      }
    ]
  },
  {
    id: 'tri_2',
    emotionId: 'tristeza',
    name: 'Lluvia de acuarela',
    objective: 'Acompañar y dejar fluir las lágrimas representándolas a través del juego de agua y pigmento en un lienzo libre de juicios.',
    materials: ['Acuarelas o tintas solubles en agua', 'Un pincel mediano', 'Agua y una hoja con alta absorción (grosor acuarela de preferencia)'],
    estimatedTime: 20,
    intensity: 'medio',
    steps: [
      {
        title: 'Preparación húmeda',
        description: 'Usa el pincel solo con agua limpia para humedecer una sección superior de tu papel. Deja que la humedad impregne las fibras.',
        tip: 'Siente la frescura del agua, muy similar al líquido de nuestras propias lágrimas.'
      },
      {
        title: 'Conexión con la compasión',
        description: 'Respira con suavidad. Invita a tu tristeza a expresarse en tonos grises, azules profundos, negros o violetas melancólicos.',
        tip: 'Ningún color es incorrecto; permite que tu intuición decida.'
      },
      {
        title: 'Actividad creativa: Gotas que bailan',
        description: 'Carga el pincel con bastante pigmento y apóyalo en la parte húmeda superior. Observa cómo el color se expande descontroladamente y fluye hacia abajo, creando caminos de lluvia. Inclina ligeramente la hoja para guiar las lágrimas de color de un extremo al otro.',
        tip: 'Visualiza que el exceso de dolor fluye fuera de ti a través de estas cascadas de acuarela limpia.'
      },
      {
        title: 'Asociación libre',
        description: 'Al secarse el papel, busca formas en las manchas creadas por la lluvia de pintura. Puedes trazar notas de palabras poéticas en las orillas húmedas.',
        tip: 'La tristeza es un agua que limpia el terreno de tu alma.'
      },
      {
        title: 'Cierre de liberación',
        description: 'Deja secar la pintura. Limpia conscientemente tu pincel con agua fresca y date las gracias por tener un corazón con la capacidad de sentir y fluir.',
        tip: 'Disfruta de la sensación de desahogo que sobreviene al llanto estético.'
      }
    ]
  },
  {
    id: 'tri_3',
    emotionId: 'tristeza',
    name: 'El árbol de mis raíces fuertes',
    objective: 'Reconectar con los anclajes esenciales de vida que nos sostienen en momentos de decaimiento y fragilidad.',
    materials: ['Papel en blanco grande', 'Lápices de colores de madera o marcadores', 'Un trozo de cinta de papel o hilo'],
    estimatedTime: 30,
    intensity: 'suave',
    steps: [
      {
        title: 'Enraizar el cuerpo',
        description: 'Pon los pies firmes sobre el piso. Cierra tus ojos e imagina que de tus plantas nacen raíces profundas que te conectan con el núcleo firme de la tierra.',
        tip: 'Imagina que la tierra te sostiene sin exigir nada de ti.'
      },
      {
        title: 'Identificar tus soportes',
        description: 'Pregúntate: ¿Quiénes o qué cosas me brindan cobijo cuando estoy triste? Pueden ser recuerdos, una persona amada, tus mascotas, pasatiempos, o tu propia resiliencia.',
        tip: 'Mantén estas respuestas en mente mientras tomas tu lápiz marrón.'
      },
      {
        title: 'Actividad creativa: El árbol del alma',
        description: 'Dibuja con trazo robusto un árbol completo. El tronco representa tu cuerpo y tus fortalezas; las raíces, tus pilares de apoyo (escribe en ellas los nombres de personas o recuerdos); las ramas, tus proyectos u horizontes futuros; y las hojas representarán las emociones que dejas caer voluntariamente.',
        tip: 'Añade colores otoñales que recuerden que soltar hojas muertas es parte del ciclo de florecimiento.'
      },
      {
        title: 'Visualización de la obra',
        description: 'Reconoce la estructura que has creado. Siente la certeza de que tu tronco es capaz de soportar las tormentas transitorias de la tristeza porque las raíces te anclan con firmeza.',
        tip: 'No olvides que las copas más frondosas sufren inviernos mudos, pero siempre vuelve la primavera.'
      },
      {
        title: 'Cierre de arraigo',
        description: 'Coloca el dibujo de tu árbol en una pared cercana. Toma una respiración profunda y finaliza sintiendo la firmeza de tu esqueleto corporal.',
        tip: 'Tu capacidad de sostén está intacta incluso cuando te invada el desgane.'
      }
    ]
  },

  // --- ENOJO ---
  {
    id: 'eno_1',
    emotionId: 'enojo',
    name: 'El garabato liberador',
    objective: 'Canalizar el fuego reprimido del enojo descargando la energía muscular agresiva directo al papel.',
    materials: ['Hojas de papel reciclado que puedas arrugar o romper', 'Crayones gruesos o bolígrafos de punta ancha roja/negra'],
    estimatedTime: 10,
    intensity: 'suave',
    steps: [
      {
        title: 'Sintonizar el impulso',
        description: 'Siente tu pulso acelerado. Identifica la mandíbula apretada o la tensión visceral del enojo.',
        tip: 'La ira es energía vital acumulada pidiendo salir de manera segura.'
      },
      {
        title: 'Posición física de fuerza',
        description: 'Ponte de pie o siéntate derecho. Agarra el crayón o lápiz con firmeza. Este ejercicio no requiere sutileza.',
        tip: 'Pon toda tu atención en la punta de tu instrumento creativo.'
      },
      {
        title: 'Actividad creativa: Descarga visceral',
        description: 'Sin ninguna estructura o plan, ralla, raya y garabatea con fuerza extrema en la hoja. Haz trazos enérgicos, puntiagudos, ruidosos, círculos febriles o latigazos. Llena la hoja de texturas caóticas. Hazlo hasta que sientas que tu brazo de descarga empieza a cansarse.',
        tip: 'Puedes respirar con fuerza exhalando por la boca mientras descargas el trazo.'
      },
      {
        title: 'Tratamiento del residuo',
        description: 'Toma la hoja rebosante de líneas feroces, mírala fijamente y rómperla en pedazos pequeños con tus manos, o arruga el papel para hacer una bola compacta e inofensiva.',
        tip: 'Siente cómo el fuego ha pasado de tu cuerpo al material desechable.'
      },
      {
        title: 'Cierre pacificador',
        description: 'Toma aire profundo por la nariz, exhala soplando largo y suave. Bota la bola de papel al cesto de la basura en señal de liberación.',
        tip: 'Has transformado un impulso reactivo destructivo en un residuo que dejas ir.'
      }
    ]
  },
  {
    id: 'eno_2',
    emotionId: 'enojo',
    name: 'Modelar el volcán (Escultura del malestar)',
    objective: 'Darle una forma corpórea, externa y maleable a la ira para poder observarla, reducirla o transformarla con nuestras manos.',
    materials: ['Plastilina, arcilla húmeda o masa para moldear', 'Una superficie limpia'],
    estimatedTime: 20,
    intensity: 'medio',
    steps: [
      {
        title: 'Amasado inicial',
        description: 'Toma la masa con ambas manos. Siente su fricción fría, su resistencia dura y prepárate para infundirle la tensión acumulada.',
        tip: 'Aprieta la masa con rabia, clava tus dedos en ella sintiendo la resistencia física.'
      },
      {
        title: 'Conexión con el volcán',
        description: 'Lleva la masa a tu pecho mentalmente. ¿De qué tamaño y forma es tu ira hoy? ¿Tiene picos afilados, es una masa amorfa u oscura?',
        tip: 'Permite que tus impulsos manipulen el material sin diseño intelectual.'
      },
      {
        title: 'Actividad creativa: Esculpiendo la ira',
        description: 'Crea una escultura que represente tu enojo actual. Añádele volumen, clávale palillos o hazle grietas y dobleces toscos con tus dedos. Obsérvalo desde una distancia prudente en tu mesa. Luego, despacio y con respiraciones profundas, amasa la figura moldeándola de nuevo, suavizando sus picos ásperos, acariciando la masa hasta convertirla en una esfera perfecta, lisa y pacífica.',
        tip: 'La plastilina obedece al cambio de tu propia temperamento.'
      },
      {
        title: 'Reconocimiento táctil',
        description: 'Siente la esfera resultante en la palma de tu mano. Se ha vuelto blanda, cálida por el calor corporal de tus manos, dócil y fácil de reorganizar.',
        tip: 'Esta esfera representa tu energía vital devuelta al estado neutral.'
      },
      {
        title: 'Cierre de soberanía',
        description: 'Presiona y descansa la esfera en tu mesa, respira hondo afirmando tu soberanía sobre el volcán interno.',
        tip: 'Tú conduces la fuerza, no el volcán a ti.'
      }
    ]
  },
  {
    id: 'eno_3',
    emotionId: 'enojo',
    name: 'Fuego pintado, cenizas al viento',
    objective: 'Expresar la ira ardiente en el papel para luego apagar su calor devastador cubriéndolo de tonos neutros e integradores.',
    materials: ['Papel de dibujo', 'Témperas, acuarelas o lápices grasos de color rojo vivo, naranja, negro', 'Un paño de limpieza húmedo o esponja'],
    estimatedTime: 25,
    intensity: 'profundo',
    steps: [
      {
        title: 'Alineación térmica',
        description: 'Reconoce que el enojo es calor puro. Visualízate como una caldera ardiente pidiendo ser destapada de forma salubre.',
        tip: 'Coloca tus pinturas rojas y negras en fila frente a ti.'
      },
      {
        title: 'Gritar a través de la pintura',
        description: 'Toma el color rojo puro directamente con tus dedos o con un pincel seco y traza ráfagas de fuego y lava sobre el papel.',
        tip: 'No planifiques; salpica la pintura, araña el papel, déjate llevar por el impulso abrasador.'
      },
      {
        title: 'Actividad creativa: El proceso de enfriamiento',
        description: 'Satura la hoja con el fuego de tu enojo. Luego, añade colores fríos (azul marino, verde azulado o blanco) sobre el rojo aún fresco. Observa cómo el fuego se sofoca, los colores se fusionan y bajan de temperatura, convirtiéndose en ceniza tranquila de color pardo o violeta otoñal.',
        tip: 'Pasa la esponja húmeda por encima para apagar y difuminar los bordes hirvientes de tu pintura.'
      },
      {
        title: 'Contemplar la transmutación',
        description: 'Observa la pintura final fría. ¿Qué formas pacíficas surgen tras el incendio de color? El terreno quemado siempre engendra los suelos más fértiles.',
        tip: 'Identifica la serenidad que habita al otro lado de la combustión emocional.'
      },
      {
        title: 'Cierre renovador',
        description: 'Toma un vaso de agua fría conscientemente para completar el enfriamiento mental de tu organismo físico.',
        tip: 'Tu corazón ahora late con el ritmo pausado del lago en calma.'
      }
    ]
  },

  // --- MIEDO ---
  {
    id: 'mie_1',
    emotionId: 'miedo',
    name: 'Retrato de mi monstruo amigable',
    objective: 'Darle una forma caricaturesca y cómica al miedo para desarmar su aspecto aterrador y poder entablar un diálogo con él.',
    materials: ['Hojas de papel en blanco', 'Rotuladores de colores, bolígrafos', 'Cualquier material para colorear que aporte jovialidad'],
    estimatedTime: 20,
    intensity: 'suave',
    steps: [
      {
        title: 'Conexión con el temblor',
        description: 'Identifica ese miedo difuso o específico que te encoge. ¿Qué aspecto tendría si fuera una criatura de fantasía? ¿Es gigante, peludo, tiene ojos ridículos?',
        tip: 'Míralo con ojos de caricaturista, no de víctima.'
      },
      {
        title: 'Darle un traje inofensivo',
        description: 'Dibuja un monstruo con detalles ridículos o exagerados: lunares de colores, calcetines disparejos, dentadura chistosa o un sombrero inverosímil.',
        tip: 'Cuanto más disparatado sea su diseño, menor poder tendrá sobre ti.'
      },
      {
        title: 'Actividad creativa: Entrevista con el monstruo',
        description: 'Escribe un diálogo entre tú y el monstruo a un lado del retrato. Pregúntale con empatía: "¿Qué vienes a advertirme?", y responde con lo primero que baje a tu mente. Luego, regálale un obsequio dibujado que calmaría su apetito peligroso (e.g., una manta de lana, un tazón de té humeante).',
        tip: 'El miedo suele ser un guardián asustado que no sabe cómo cuidarte.'
      },
      {
        title: 'Ponerle un nombre tierno',
        description: 'Ponle un nombre humorístico e inofensivo a tu dibujo (e.g., "Miedito el Chiquito"). Colócalo en una postura relajada en tu hoja de arte.',
        tip: 'Hacer visible al miedo es el primer paso para domarlo.'
      },
      {
        title: 'Cierre de reconciliación',
        description: 'Sonríele a tu fantoche dibujado. Dobla el papel amistosamente confirmando que hoy asumes la protección tú mismo.',
        tip: 'El monstruo ya no infunde pavor; es un aliado que se ha dormido acurrucado.'
      }
    ]
  },
  {
    id: 'mie_2',
    emotionId: 'miedo',
    name: 'El escudo de mi propio poder',
    objective: 'Diseñar un emblema heráldico protector que recopile tus mayores fortalezas invisibles para infundirte valentía táctil.',
    materials: ['Papel en formato circular o triangular (puedes cortarlo)', 'Marcadores de brillo, calcomanías o recortes simbólicos de revistas', 'Pegamento'],
    estimatedTime: 25,
    intensity: 'suave',
    steps: [
      {
        title: 'Conexión con el heraldo',
        description: 'Busca una forma geométrica de escudo que te inspire protección y solidez física.',
        tip: 'Usa una plantilla o corta el borde con pulso firme.'
      },
      {
        title: 'Elegir tus blasones de valentía',
        description: 'Piensa en 4 hitos donde hayas vencido obstáculos grandes, o 4 valores intrínsecos de tu personalidad (e.g., perseverancia, intuición, ternura).',
        tip: 'Si te cuesta verlos, recuerda tiempos donde resististe con fe.'
      },
      {
        title: 'Actividad creativa: El diseño defensor',
        description: 'Divide tu escudo en cuatro cuadrantes. En cada espacio, plasma un símbolo que represente estas fortalezas (un faro, un puño, un corazón verde, un sol naciente). Agrega colores potentes, marcos de protección gruesos y escribe un lema de poder real en la banda inferior.',
        tip: 'No abuses del orden, lo importante es el orgullo visual del amuleto.'
      },
      {
        title: 'Investidura imaginaria',
        description: 'Sostén el escudo contra tu pecho. Imagina una armadura protectora que cubre tus zonas corporales más vulnerables frente a las amenazas del mundo.',
        tip: 'Siente la energía reconfortante y la seguridad expandiéndose por tus hombros.'
      },
      {
        title: 'Cierre de heráldica',
        description: 'Coloca tu escudo detrás de la puerta de tu dormitorio o de tu agenda de trabajo como una advertencia silenciosa de tu propio poder activo.',
        tip: 'No estás desamparado; tu fortaleza heráldica vigila tus pasos.'
      }
    ]
  },
  {
    id: 'mie_3',
    emotionId: 'miedo',
    name: 'Pintar a ciegas',
    objective: 'Soltar el mandato del control rígido y la parálisis rindiéndose a la vivencia del trazo sensorial puro.',
    materials: ['Venda para los ojos (pañuelo o bufanda)', 'Lápices de colores muy suaves o barras de cera en abundancia', 'Papel grande fijado en la mesa con cinta adhesiva para que no se mueva'],
    estimatedTime: 15,
    intensity: 'medio',
    steps: [
      {
        title: 'Asegurar el entorno',
        description: 'Fija el papel a la mesa con cinta en los bordes para no preocuparte de que resbale mientras pintas sin ver.',
        tip: 'Comprueba el área táctil antes de vendar tus ojos.'
      },
      {
        title: 'Cierre de compuertas',
        description: 'Ponte la venda sobre los ojos. Siente la negrura o la penumbra interna. Desacelera tus respiraciones y enfócate en tus oídos y tu piel.',
        tip: 'Miedo es desconfianza en el futuro; céntrate en la textura del papel bajo tu mano libre.'
      },
      {
        title: 'Actividad creativa: El trazo sin juicio',
        description: 'Selecciona 2 colores al azar sintiendo sus contornos con tus dedos. Apoya ambos sobre el papel e inicia un viaje táctil de garabateo, deslizando tus manos de un lado a otro. Juega, haz círculos concéntricos, espirales veloces o roces delicados sin preocuparte por el resultado final. Explora la hoja de manera salvaje por 5 minutos enteros.',
        tip: 'Confía en que tu cuerpo sabe bailar sobre la superficie aunque tú no puedas ver lo que hace.'
      },
      {
        title: 'La revelación del mapa',
        description: 'Quítate la venda con extrema lentitud. Acogete al asombro de lo descubierto. ¿Hay patrones imprevistos que te conmuevan? Píntale el contorno a las zonas de coincidencia si te place.',
        tip: 'La belleza brota sola cuando soltamos el corsé del intelecto analítico.'
      },
      {
        title: 'Cierre de entrega',
        description: 'Acepta que la vida engendra sus mejores dibujos en la ceguera bendita del devenir impreciso.',
        tip: 'Lo imprevisto también es un lugar donde es bonito habitar.'
      }
    ]
  },

  // --- ESTRÉS ---
  {
    id: 'est_1',
    emotionId: 'estres',
    name: 'Mandala orgánico táctil',
    objective: 'Anclar la mente sobrecargada mediante la paciencia artesanal y la simetría repetitiva de la naturaleza.',
    materials: ['Hojas secas, flores, semillas, arroz de colores, piedras recolectadas (u objetos pequeños de descarte)', 'Una base circular de cartón o un círculo dibujado en una mesa'],
    estimatedTime: 20,
    intensity: 'suave',
    steps: [
      {
        title: 'Concentración y búsqueda',
        description: 'Reúne pequeños elementos naturales o cotidianos (lápices, botones, monedas). Despeja tu escritorio de pantallas disruptivas.',
        tip: 'Manten silencio u coloca música de viento muy pausada.'
      },
      {
        title: 'Sintonizar la pausa',
        description: 'Identifica la mente saturada por mil frentes. Trae toda tu atención al centro del círculo dibujado en el papel.',
        tip: 'Un mandala se construye del núcleo hacia las orillas.'
      },
      {
        title: 'Actividad creativa: Ensamble circular',
        description: 'Coloca un elemento central unificador (ej. una flor o una piedra llamativa). Ve agregando círculos concéntricos simétricos alrededor, alternando texturas y colores con paciencia meticulosa. Siente el roce de los materiales con la punta de tus dedos. No utilices pegamento; deja que la gravedad mantenga el orden de tu composición efímera.',
        tip: 'Si un grano u hoja cae descentrada, acéptalo con una sonrisa contemplativa.'
      },
      {
        title: 'Destrucción pacífica y ritual',
        description: 'Admira tu mandala orgánico por unos instantes. Toma una fotografía si deseas conservarlo. Luego, con total lentitud y consciencia, deshaz la estructura recogiendo cada elemento del borde hacia el centro, devolviéndolo a su contenedor correspondiente.',
        tip: 'Aprende del desapego: la paz reside en el proceso, no en el apego a retener el resultado.'
      },
      {
        title: 'Cierre de sobriedad',
        description: 'Pasa tu mano limpia por la superficie del círculo vacío agradeciendo el obsequio de la lentitud devuelta.',
        tip: 'Tu mente se ha quedado límpida de exigencias por unos minutos.'
      }
    ]
  },
  {
    id: 'est_2',
    emotionId: 'estres',
    name: 'Mapeo corporal del estrés',
    objective: 'Identificar la geología física de la carga laboral y canalizar el exceso por vía cromática.',
    materials: ['Una silueta humana simple dibujada en papel', 'Lápices de mina blanda o pasteles de colores variados'],
    estimatedTime: 20,
    intensity: 'medio',
    steps: [
      {
        title: 'Inspeccionar el templo físico',
        description: 'Cierra los ojos. Escanea tu cuerpo del cuero cabelludo hasta las puntas de los pies. ¿Dónde está el nudo? ¿Hombros rígidos, sienes latiendo, mandíbula crispada?',
        tip: 'La fatiga mental siempre se camufla en nuestra carne.'
      },
      {
        title: 'Asignar materialidad',
        description: '¿Si esa contractura física tuviera una textura y color, cómo luciría? ¿Es una espina negra, un bloque de cemento plomo, un torbellino naranja inflamado?',
        tip: 'No temas exagerar las formas corporales en tu dibujo de silueta.'
      },
      {
        title: 'Actividad creativa: El vaciado del mapa',
        description: 'En la silueta de papel vacía, dibuja las zonas estresadas usando líneas agresivas y colores representativos de la opresión física. A continuación, selecciona un color diametralmente opuesto y balsámico (ej. azul turquesa o lavanda cremoso) y envuelve toda la silueta, especialmente esas zonas, con suaves estelas protectoras que mitigan y abrigan los focos de dolor visual.',
        tip: 'Sube la intensidad del trazo balsámico hasta neutralizar visualmente la crudeza de la tensión.'
      },
      {
        title: 'Declaración del descanso',
        description: 'Contempla la silueta rodeada de este bálsamo de color. Siente cómo de tus hombros físicos se retira un chal invisible de responsabilidades impuestas.',
        tip: 'Hoy puedes dejar de salvar al mundo por un par de horas.'
      },
      {
        title: 'Cierre del alivio',
        description: 'Estira suavemente el cuello girando la cabeza en círculos lentos, respirando hondo y exhalando con alivio definitivo.',
        tip: 'Tu cuerpo es tu hogar, dale permiso de relajarse ahora.'
      }
    ]
  },
  {
    id: 'est_3',
    emotionId: 'estres',
    name: 'El jardín de la mente en calma',
    objective: 'Visualizar un paisaje verde, silencioso e idealizado, sembrando senderos de quietud para apaciguar el cortisol.',
    materials: ['Lienzo en blanco', 'Acuarelas o lápices verdes en todas sus tonalidades, marrones y celestes'],
    estimatedTime: 30,
    intensity: 'medio',
    steps: [
      {
        title: 'Semilla en la oscuridad',
        description: 'Siéntate en silencio. Imagina una parcela de tierra fértil desnuda en tu interior. Prepárate para sembrar tu jardín ideal sobre el papel.',
        tip: 'Usa tonos verdes pacíficos y frescos para inundar tu visión.'
      },
      {
        title: 'Trazos del terreno',
        description: 'Pinta el horizonte del paisaje. Divide la llanura terrosa con suaves senderos de arena curva por donde caminarías descalzo.',
        tip: 'El verde de la naturaleza ralentiza las revoluciones neurológicas.'
      },
      {
        title: 'Actividad creativa: Florecer el lienzo',
        description: 'Dibuja árboles frondosos de hojas gigantescas, plantas medicinales, helechos colgantes con trazos curvos y un pequeño riachuelo de agua turquesa cristalina en tu obra. Dedícale tiempo a cada hoja, a cada piedra redonda del sendero, deteniéndote en cada detalle con atención plena amorosa.',
        tip: 'Imagina que cada planta dibujada es una fuente de aire nativo y paz limpia para tus pulmones fatigados.'
      },
      {
        title: 'Paseo interactivo',
        description: 'Sigue el dibujo de los senderos arenosos con las yemas de tus dedos, respirando el fresco del verdor expresado por el pigmento húmedo.',
        tip: 'Este jardín existirá siempre en tu pecho para reponer fuerzas.'
      },
      {
        title: 'Cierre hortícola',
        description: 'Finaliza bebiendo una infusión caliente de menta o manzanilla, contemplando la belleza fresca de tu jardín silvestre.',
        tip: 'Tú eres el jardinero y mereces descansar en la sombra del árbol que dibujaste.'
      }
    ]
  },

  // --- CULPA ---
  {
    id: 'cul_1',
    emotionId: 'culpa',
    name: 'Cartas al viento',
    objective: 'Escribir y deconstruir los juicios severos del crítico interno para construir un refugio de autocompasión.',
    materials: ['Hojas de papel de notas simples', 'Bolígrafo regular', 'Pegamento e hilos de lana de colores suaves (azul cielo, rosa pastel, blanco)'],
    estimatedTime: 20,
    intensity: 'profundo',
    steps: [
      {
        title: 'Invitar al inquisidor',
        description: 'Identifica esa voz culposa permanente. Escribe en un rincón lo que te reclama sin filtros severos.',
        tip: 'Siente su aspereza y no asumas que tiene la verdad absoluta.'
      },
      {
        title: 'Cortar los juicios en tiras',
        description: 'Con tus manos o tijeras, rasga ese papel escrito en tiras verticales finas, restándole solemnidad y reduciendo su fuerza unificadora.',
        tip: 'El rasgado es terapéutico; desarticula el discurso rígido.'
      },
      {
        title: 'Actividad creativa: El tapiz del perdón',
        description: 'Toma esas tiras rasgadas y pégalas sobre otra hoja limpia separados por espacios amplios. Entre medio de los retazos culposos, teje un entramado horizontal con las lanas e hilos suaves, entrelazando y decorando el espacio herido. Escribe encima del tapiz frases compasivas como: "Hice lo mejor que pude con lo que sabía en ese momento", "Tengo derecho a equivocarme y sanar".',
        tip: 'La lana representa el calor humano del abrazo autocompasivo que tanto necesitas darte hoy.'
      },
      {
        title: 'Lectura transmutada',
        description: 'Observa la página. Los fragmentos ya no son un martillo punitivo; se han convertido en la materia prima para un tejido reparador de reconciliación.',
        tip: 'Trátate con la suavidad con la que cuidarías a un niño que se tropieza.'
      },
      {
        title: 'Cierre perdonador',
        description: 'Escribe tu nombre completo y la palabra "PERDONADO/A" en letras grandes sobre la tela o el borde exterior firme de tu hoja.',
        tip: 'Hoy la balanza se inclina hacia la piedad autoproclamada.'
      }
    ]
  },
  {
    id: 'cul_2',
    emotionId: 'culpa',
    name: 'Liberar la pesada carga (Piedra pintada)',
    objective: 'Simbolizar el peso de la culpa y despojarse de él mediante un rito artístico de entrega.',
    materials: ['Una piedra de río o de calle mediana y pesada', 'Marcadores acrílicos o témperas opacas de color gris, marrón e hilos de color de luz'],
    estimatedTime: 25,
    intensity: 'profundo',
    steps: [
      {
        title: 'Soportar el peso',
        description: 'Toma la piedra en tu mano cerrada. Siente su peso, su rigidez áspera y pesada que emula la pesadumbre de la culpa autoexigida.',
        tip: 'Mantén la mano cerrada sintiendo la fatiga en tus tendones.'
      },
      {
        title: 'Pintar el peso',
        description: 'Pinta la superficie de la piedra con espinas, nudos oscuros o palabras punitivas de tu autoconsumo emocional.',
        tip: 'Usa marcas que denoten asfixia o amargura.'
      },
      {
        title: 'Actividad creativa: El despojo amoroso',
        description: 'Coloca la piedra decorada frente a ti a la mitad de la mesa. Dibuja un nido suave hecho de algodón, hojas reconfortantes o trazos en espiral azul en una hoja de papel de fondo. Deposita solemnemente la piedra allí, comprendiendo que el peso lo puedes sostener un rato pero ya es hora de cederlo a la tierra.',
        tip: 'Haz un gesto físico de soltar la piedra de tu mano y sacudir las palmas de tus manos al viento.'
      },
      {
        title: 'La ingravidez corporal',
        description: 'Mira tus manos vacías. Ábrelas apuntando al cielo. Siente la descarga inmediata en tus antebrazos e interior de los hombros.',
        tip: 'Sube las palmas hacia tu pecho y toma una respiración espaciosa.'
      },
      {
        title: 'Cierre del despojo',
        description: 'Puedes conservar la piedra fuera de tu vista o arrojarla en una zona ajardinada de tu vecindario, entregando la culpa a los ciclos orgánicos del abono terrenal.',
        tip: 'No naciste para cargar con el mundo en tu musculatura.'
      }
    ]
  },
  {
    id: 'cul_3',
    emotionId: 'culpa',
    name: 'El capullo protector de autocompasión',
    objective: 'Encapsular la autocrítica en un espacio íntimo cubierto de capullos de bienestar y calidez maternal.',
    materials: ['Papel de seda, gasas o servilletas suaves de papel recíproco', 'Lápiz o pincel dulce', 'Té de manzanilla o agua perfumada con azahar'],
    estimatedTime: 20,
    intensity: 'suave',
    steps: [
      {
        title: 'Preparación aromática',
        description: 'Humedece ligeramente tu papel con unas gotitas del té de manzanilla frío para aromar y ablandar la fibra papelera.',
        tip: 'El aroma de las hierbas activa la calma inmediata del sistema nervioso autónomo.'
      },
      {
        title: 'Acariciar el dolor',
        description: 'Ablanda las esquinas del papel con tus dedos. Escribe con trazos sutiles los dolores del juicio propio sobre las fibras húmedas.',
        tip: 'No uses puntas rígidas que rompan el frágil papel.'
      },
      {
        title: 'Actividad creativa: El capullo de gasas',
        description: 'Envuelve el escrito con capas circulares concéntricas de gasa o paño suave, formando un pequeño capullo protector o nido esférico que encapsula la pena culposa. Píntalo por fuera con acuarela de tonos lilas o rosáceos muy suaves, dándole un nido donde el dolor pueda transmutar en aprendizaje humilde.',
        tip: 'Siente que eres una madre o padre amoroso nutriéndote a ti mismo con compasión activa.'
      },
      {
        title: 'Estasis tierna',
        description: 'Sostén el capullo aromático suave en la concavidad de tus palmas, respirando el perfume curativo de la manzanilla.',
        tip: 'A veces el arrepentimiento es la semilla quebrada de donde nace un ser más tierno.'
      },
      {
        title: 'Cierre de asilo',
        description: 'Acolcha el capullo sobre una bandejita ornamental o rincón de autocuidado, sabiéndote asilado por tu propio corazón.',
        tip: 'La sesión termina agradeciéndole a la herida por haberte humanizado.'
      }
    ]
  },

  // --- FRUSTRACIÓN ---
  {
    id: 'fru_1',
    emotionId: 'frustracion',
    name: 'El bocado de papel',
    objective: 'Canalizar la rabia impotente mediante el desgarro físico de materiales y la reinvención de sus pedazos en un collage ordenado.',
    materials: ['Revistas viejas o folletos con imágenes estructuradas y perfectas', 'Papel base soporte', 'Pegamento blanco'],
    estimatedTime: 20,
    intensity: 'medio',
    steps: [
      {
        title: 'Localizar la impotencia',
        description: 'Piensa en esa situación trabada que no avanza. Siente la rigidez irritante y prepárate para actuar constructivamente sobre la rigidez estéril de las imágenes impuestas.',
        tip: 'La frustración surge cuando nuestra realidad choca con la expectativa rígida.'
      },
      {
        title: 'El desarticulado físico',
        description: 'Selecciona fotos perfectas de revistas que te evoquen control técnico frío. Con tus dedos libres, rasga con saña y fuerza las imágenes en fragmentos amorfos de diferentes tamaños.',
        tip: 'Siente el sonido seco del papel desgarrándose bajo tu pulgar.'
      },
      {
        title: 'Actividad creativa: El mosaico reconstruido',
        description: 'Toma los retazos rasgados y crea con ellos una nueva composición totalmente libre y desordenada en tu hoja base. Puedes agruparlos por familias de colores, unirlos con garabatos o amontonarlos creando relieves salvajes de papel pegado. Escribe encima con marcador blanco o negro: "Acepto el fluir del caos y las nuevas formas".',
        tip: 'Has transformado un plano de orden ajeno en un mosaico original de tu soberana elección de cambio.'
      },
      {
        title: 'Apreciar la asimetría',
        description: 'Muestra admiración por el dinamismo indomable de tu collage asimétrico. Se ve mucho más vivo y orgánico que la rigidez de la revista original de fábrica.',
        tip: 'El control es una ilusión, el fluir es el arte verdadero de habitar el caos.'
      },
      {
        title: 'Cierre de flexibilidad',
        description: 'Sacude las manos al viento, descansa los codos e inhala sintiéndote tan abierto como los bordes rasgados de tu mosaico vital.',
        tip: 'Hoy la rigidez se doblega ante tu plasticidad artística activa.'
      }
    ]
  },
  {
    id: 'fru_2',
    emotionId: 'frustracion',
    name: 'El laberinto de salida',
    objective: 'Dibujar y cruzar caminos intrincados de forma fluida, encontrando alternativas estéticas ante la cerrazón mental.',
    materials: ['Una hoja de papel', 'Marcadores o lápices de colores de punta fina gris, azul marino y morado'],
    estimatedTime: 15,
    intensity: 'suave',
    steps: [
      {
        title: 'Trazar el muro',
        description: 'Dibuja un círculo grande que abarque casi todo el papel. Esto representará el obstáculo o la limitación que te agobia actualmente.',
        tip: 'Siente la asfixia del confinamiento.'
      },
      {
        title: 'Dibujar la intriga',
        description: 'Dibuja líneas que se cruzan de forma caótica en el interior, creando callejones sin salida con trazo denso e irritado.',
        tip: 'El laberinto es la representación gráfica de tu mente dándole vueltas al problema sin fin.'
      },
      {
        title: 'Actividad creativa: El trazo salvoconducto',
        description: 'Selecciona un marcador brillante de color amarillo, verde fluorescente o fucsia. Con trazo decidido, dibuja un sendero luminoso que serpentea cruzando libremente entre las grietas de tus laberintos y saliendo triunfal por un extremo del círculo protector inicial, abriendo ventanas invisibles.',
        tip: 'Si no hay pasillo libre, dibuja tú mismo el agujero o puerta dorada que cruza el obstáculo impenetrable.'
      },
      {
        title: 'Análisis de la ruta',
        description: 'Observa cómo el sendero luminoso aporta claridad visual en medio del enmarañado grafismo del cansancio y la cerrazón.',
        tip: 'Siempre hay una grieta imprevista por la cual puede filtrarse la luz creadora.'
      },
      {
        title: 'Cierre del laberinto',
        description: 'Pasa la yema de tu dedo por la ruta luminosa salida de forma victoriosa, agradeciendo tu mente ágil e indomable por encontrar rendijas inesperadas.',
        tip: 'La frustración del obstáculo se rinde ante la plasticidad de tu visión.'
      }
    ]
  },
  {
    id: 'fru_3',
    emotionId: 'frustracion',
    name: 'La tormenta y el arcoíris',
    objective: 'Darle rienda suelta al desorden creativo de una tormenta de tinta para luego reconducirla en rayos luminosos de color esperanzador.',
    materials: ['Hoja de papel extra gruesa', 'Tinta china líquida, pintura acrílica o acuarela bastante espesa', 'Soplador (pajita / sorbete de beber o secador de pelo frío)'],
    estimatedTime: 25,
    intensity: 'medio',
    steps: [
      {
        title: 'Preparación de la nube sombría',
        description: 'Dibuja una nube tosca en la parte superior del papel, dejándote inundar por la sensación de temporal hostil.',
        tip: 'La tormenta es temporal, no permanente.'
      },
      {
        title: 'Derramar el nudo soplado',
        description: 'Coloca un charco abundante de pintura gris o negra diluida justo debajo de tu nube protectora.',
        tip: 'Siente la pesadez estática del charco denso.'
      },
      {
        title: 'Actividad creativa: Soplar el viento creador',
        description: 'Con el sorbete, sopla con vigor directo sobre el charco, dirigiendo los chorros de pintura caótica de un extremo a otro del papel. Observa cómo el viento desarticula la masa estática del charco, extendiendo rayos puntiagudos aleatorios. Al secarse el impacto, dibuja sobre los caminos de tormenta un arcoíris en miniatura con marcadores vibrantes.',
        tip: 'El soplido es un desahogo respiratorio que oxigena tu diafragma y destruye el estancamiento.'
      },
      {
        title: 'Integración visual',
        description: 'Mira cómo convive la negrura dispersa con las curvas multicolores que danzan encajándose en las grietas.',
        tip: 'El cielo tormentoso es el preludio indiscutible del arcoíris húmedo.'
      },
      {
        title: 'Cierre atmosférico',
        description: 'Toma aire llenando tus costillas, suelta el flujo sonriendo suavemente ante tu capacidad de redecorar el temporal.',
        tip: 'Ya soplaste la nube, ahora te toca florecer bajo la llovizna pacífica.'
      }
    ]
  },

  // --- BLOQUEO EMOCIONAL ---
  {
    id: 'blo_1',
    emotionId: 'bloqueo_emocional',
    name: 'Pintura con los dedos (Sin herramientas)',
    objective: 'Desarmar el perfeccionismo técnico estéril tocando la pintura pura y conectando con el niño interior sensorial.',
    materials: ['Témperas de colores primarios calientes (amarillo, naranja, magenta)', 'Gran hoja blanca o pliego de cartón protector', 'Toallas húmedas'],
    estimatedTime: 15,
    intensity: 'profundo',
    steps: [
      {
        title: 'Desnudar la mano',
        description: 'Coloca las témperas abiertas frente a ti. Retira relojes, anillos y siente el espacio liberador de tu mano dispuesta a ensuciarse.',
        tip: 'La rigidez mental odia la falta de bordes del lodo de pintura. Vence tus defensas.'
      },
      {
        title: 'Conectar con el tacto animal',
        description: 'Pon la punta de tu dedo índice en la pintura fría. Siente la frescura, la viscosidad y arrástralo descalzo por la hoja de papel.',
        tip: 'No intentes pintar objetos reales; déjate imbuir por el tacto.'
      },
      {
        title: 'Actividad creativa: El baile de los dedos',
        description: 'Usa toda la yema de tus dedos, tus nudillos o la palma de tu mano completa para extender el color sobre el papel. Mezcla amarillos con magentas directamente sobre la hoja creando naranjas encendidos. Haz espirales, círculos, marcas rítmicas de garras o caricias planas que dejen huellas dactilares. Rellena la hoja bailando tus manos al compás de tus respiraciones libres.',
        tip: 'Ríete si sientes pudor o desorden; es tu niño interior que está despertando de su anestesia.'
      },
      {
        title: 'Reconocimiento de la huella',
        description: 'Contempla la pintura rica en texturas de barro vibrante. Mira tus manos teñidas llenas de vida orgánica. Tu piel ha vuelto a vibrar en contacto con el mundo exterior.',
        tip: 'Sentir es el primer paso antes del pensar intelectual.'
      },
      {
        title: 'Cierre del baño táctil',
        description: 'Limpia pacientemente tus manos sintiendo el agua templada con jabón espumoso, saboteando definitivamente el bloqueo sensorial estéril.',
        tip: 'Has lavado el bloque, la vida ha vuelto a fluir por tus falanges.'
      }
    ]
  },
  {
    id: 'blo_2',
    emotionId: 'bloqueo_emocional',
    name: 'Manchas fortuitas (El café derramado)',
    objective: 'Abrazar el error imprevisto y la incertidumbre proyectando figuras amigables sobre manchas libres de té o café.',
    materials: ['Un pocillo con café cargado o té oscuro frío', 'Un pincel tosco, cuchara o gotero', 'Papel base absorbente', 'Rotulador de tinta negra fluida'],
    estimatedTime: 15,
    intensity: 'suave',
    steps: [
      {
        title: 'Preparación del derrame',
        description: 'Echa un chorrito o unas gotas de café y té sobre la hoja simulando un accidente fortuito que mancha la blancura fría.',
        tip: 'La mancha es un suceso que escapa de la tiranía del control estricto.'
      },
      {
        title: 'Conexión ocular',
        description: 'Mueve la hoja para dejar que los hilillos marrones corran en varias direcciones, creando contornos aleatorios.',
        tip: 'Deja de buscar formas lógicas complejas inmediatas.'
      },
      {
        title: 'Actividad creativa: El hallazgo de formas',
        description: 'Usa la imaginación libre mientras la mancha de café se seca en la hoja. Con tu rotulador negro, busca pequeños personajes, ojos ocultos, siluetas de animales amables, plantas místicas u olas de mar en los confines ásperos del derrame natural. Delinea y decora estas visiones imprevistas dando sentido al desorden orgánico del líquido derramado.',
        tip: 'Un suceso fortuito y sin aparente valor estético alberga mundos de magia si decides mirarlo con amabilidad activa.'
      },
      {
        title: 'Reconocer el valor del accidente',
        description: 'Siente la calidez del tono sepia del té en la hoja pintada, conviviendo con tus trazos protectores delineados.',
        tip: 'El bloqueo se desvanece de manera rotunda ante la curiosidad lúdica del juego.'
      },
      {
        title: 'Cierre lúdico',
        description: 'Sonríe inhalando fuerte, descubriendo que tu inventiva está despierta aun detrás de la niebla aparente del adormecimiento.',
        tip: 'Tus contornos juguetones convirtieron lo informe en algo tierno y tuyo.'
      }
    ]
  },
  {
    id: 'blo_3',
    emotionId: 'bloqueo_emocional',
    name: 'Garabato inconsciente con música',
    objective: 'Burlar la barrera lógica analítica uniendo el oído directamente con la mano mediante ritmos desenfadados.',
    materials: ['Papel de dibujo amplio', 'Un lápiz de grafito muy blando o crayón oscuro', 'Una lista de reproducción con música instrumental de variados tempos'],
    estimatedTime: 20,
    intensity: 'medio',
    steps: [
      {
        title: 'Preparación sónica',
        description: 'Colócate auriculares de preferencia. Retira cualquier interferencia visual del cuarto y relaja las articulaciones.',
        tip: 'Cierra tus ojos para que no haya juicio visual anticipado.'
      },
      {
        title: 'Vuelo inicial',
        description: 'Siente los primeros compases rítmicos de la música. Deja que tu mano portando el lápiz oscile flotando en el aire sin tocar la mesa.',
        tip: 'Tu mano es la aguja de un sismógrafo traduciendo los impulsos acústicos directos.'
      },
      {
        title: 'Actividad creativa: El sismógrafo musical',
        description: 'Apoya la punta del carbón sobre el papel y déjala rodar salvajemente al compás del volumen sónico. Haz trazos agudos en los clímax instrumentales, líneas planas y vagas en los silencios, bucles continuos y rítmicos en la cadencia armónica, sin preocuparte por levantar el lápiz. Pinta el lienzo de música física por 10 minutos.',
        tip: 'No mires la hoja; deja que tus párpados cubran la escena para que viaje directo del oído a la muñeca.'
      },
      {
        title: 'Abrir los portalones',
        description: 'Abre tus ojos, contempla la enigmática partitura visual generada por tu pulso libre. En ella habitan nudos de tensión marcados y amplias zonas abiertas de reposo acústico.',
        tip: 'Tu inconsciente ha redactado un informe sincero de su estado interno.'
      },
      {
        title: 'Cierre resonante',
        description: 'Apaga la música externa, respira hondo el silencio de la habitación apreciando el cansancio sutil de tu mano expresiva.',
        tip: 'La anestesia está rota; has cruzado el muro bailando por tu papel.'
      }
    ]
  },

  // --- CANSANCIO MENTAL ---
  {
    id: 'can_1',
    emotionId: 'cansancio_mental',
    name: 'Cielo infinito degradado',
    objective: 'Darle reposo definitivo a la mente de procesar palabras y decisiones disolviendo la atención en transiciones de azules calmos.',
    materials: ['Acuarelas de tonos azul cielo, azul profundo, verde pastel, lavanda', 'Pincel grueso muy blando', 'Hoja para acuarela humedecida por completo de antemano'],
    estimatedTime: 20,
    intensity: 'suave',
    steps: [
      {
        title: 'Saturación cero',
        description: 'Despeja toda tu mesa de cables, papeles escritos y desorden de facturas. Coloca el lienzo blanco inmaculado ante ti.',
        tip: 'El color azul reduce físicamente la presión arterial y aporta quietud al hipotálamo.'
      },
      {
        title: 'Baño de agua',
        description: 'Humedece toda la hoja usando tu pincel húmedo cargado de agua clara hasta que brille como el espejo de un pozo.',
        tip: 'El lienzo ya no tiene aristas secas; es un mar de fluir sedoso.'
      },
      {
        title: 'Actividad creativa: El degradado del cielo',
        description: 'Pon una pincelada azul marino puro en el extremo superior de la hoja. Lava ligeramente tu pincel y arrastra el color húmedo hacia abajo mezclándolo con agua limpia para crear transiciones suaves hasta que se vuelva turquesa y termine en un blanco cristalino en el borde inferior. Deja que el color se asiente y respire en la humedad libremente.',
        tip: 'No busques crear nubes complejas u figuras celestes; ama los límites disueltos del degradado puro.'
      },
      {
        title: 'Focalización ocular',
        description: 'Siente tu mirada flotando sobre la pintura sin esfuerzo analítico, admirando cómo los pigmentos encuentran su descanso estático en las fibras empapadas.',
        tip: 'Tu mente se diluye en este cielo apacible, vacía de planes y datos lógicos.'
      },
      {
        title: 'Cierre del aspiro',
        description: 'Cierra tu sesión inhalando la fragancia humectante de la pintura acrílica acuosa y descansa tus párpados cerrados por un minuto completo.',
        tip: 'Hoy diste de baja la máquina analítica para encender el observador silencioso.'
      }
    ]
  },
  {
    id: 'can_2',
    emotionId: 'cansancio_mental',
    name: 'El nido de descanso',
    objective: 'Simbolizar el cobijo, calidez y aislamiento de la sobreestimulación externa tejiendo un nido visual envolvente.',
    materials: ['Lápices de colores de madera o marcadores suaves', 'Una hoja pequeña'],
    estimatedTime: 15,
    intensity: 'suave',
    steps: [
      {
        title: 'Reconocimiento del agobio',
        description: 'Acepta que tu batería mental está fatigada. Tu mente pide un paréntesis absoluto del bullicio de los frentes abiertos.',
        tip: 'El cansancio es una señal amorosa pidiendo replegarse para autoregenerarse.'
      },
      {
        title: 'La silueta del cobijo',
        description: 'Dibuja con delicadeza un óvalo o forma cóncava muy amplia en mitad del lienzo representando un nido mullido.',
        tip: 'Usa colores que remitan a la leña, tierra cálida u pajares de trigo.'
      },
      {
        title: 'Actividad creativa: El tejido protector',
        description: 'Con trazos curvos alternados, agrega ramitas al nido una encima de otra con paciencia rítmica. Decora los bordes agregando plumones esponjosos, hojitas de sauce llorón u hebras finas de lana dibujadas. En el centro exacto del nido, dibuja una hermosa y pulida pluma blanca o un huevo dorado descansando bajo el calor del entramado artesanal.',
        tip: 'Visualízate a ti mismo refugiado en ese santuario silencioso, mimado y protegido de cualquier reclamo mundano.'
      },
      {
        title: 'Escribir la frontera',
        description: 'Dibuja un círculo de luz sutil alrededor de tu nido representando la frontera inviolable de tu tiempo de desconexión corporal.',
        tip: 'Nada externo puede saltarse este borde de seguridad que has instaurado.'
      },
      {
        title: 'Cierre del santuario',
        description: 'Estírate perezosamente abriendo los brazos simulando despertar en tu propio nido de reposo curado y tierno.',
        tip: 'Descansa un buen rato de los frentes que nunca paran en la realidad.'
      }
    ]
  },
  {
    id: 'can_3',
    emotionId: 'cansancio_mental',
    name: 'Trazos repetitivos de focalización (Zentangle)',
    objective: 'Calmar la rumiación intelectual encauzando la atención motriz hacia la repetición rítmica de un patrón gráfico sencillo e infinito.',
    materials: ['Una hoja de papel pequeña o ficha de cartulina de 9x9 cm', 'Un bolígrafo o rotulador de punta ultra fina negra'],
    estimatedTime: 15,
    intensity: 'suave',
    steps: [
      {
        title: 'Fronteras del cuadrado',
        description: 'Dibuja con trazo leve un cuadrado libre a lápiz en medio del papelito. Divídelo por dentro mediante una gran "Z" u "S" ondulada para crear cuadrantes amplios.',
        tip: 'Zentangle enseña que no hay errores; cada trazo imprevisto se integra al patrón de soporte.'
      },
      {
        title: 'Patrón repetitivo básico',
        description: 'En el primer cuadrante, comienza a trazar pequeñas lunas concéntricas unas pegadas a otras rellenando el espacio de forma densa y simétrica.',
        tip: 'Mantén la mirada fija en la punta del bolígrafo fina y respira con compás regular.'
      },
      {
        title: 'Actividad creativa: El tejido del Zentangle',
        description: 'En el cuadrante siguiente, dibuja líneas diagonales paralelas de orilla a orilla, cruzándolas después con un patrón de cuadrícula de ajedrez diminuto de forma rítmica. En el último espacio, dibuja espirales caracolados repetitivos que nacen unos de otros. Repite el proceso con lentitud, sintiendo el leve crujir milimétrico de la punta metálica sobre la textura rugosa del papelito.',
        tip: 'La repetición del patrón anula el diálogo interno rumiativo de la fatiga.'
      },
      {
        title: 'Sombras de profundidad',
        description: 'Usa la barra de grafito o lápiz negro blando para dar un difuminado suave a las uniones tridimensionales del Zentangle resultante, aportando volumen estético.',
        tip: 'Mira la riqueza gráfica que brota de la perseverancia monocromática pura.'
      },
      {
        title: 'Cierre del laburo',
        description: 'Adulterada tu vista por el dinamismo de los patrones, respira hondo y felicítate por haber habitado el presente absoluto sin planes rígidos.',
        tip: 'La calma reside en el dibujo rítmico de un paso por vez.'
      }
    ]
  },

  // --- CONFUSIÓN EMOCIONAL ---
  {
    id: 'con_1',
    emotionId: 'confusion_emocional',
    name: 'El collage de mi "sopa mental"',
    objective: 'Externalizar el revoltijo incoherente de pensamientos inconclusos dándoles un soporte ordenado y claro para entender con la mirada.',
    materials: ['Hojas de revistas con textos, frases sueltas y fotos inconexas', 'Pegamento y un lienzo amplio base'],
    estimatedTime: 25,
    intensity: 'medio',
    steps: [
      {
        title: 'Conexión con el revoltijo',
        description: 'Identifica esa ensalada mental de emociones cruzadas, dudas racionales o sentimientos opuestos que aturden tu lóbulo frontal.',
        tip: 'La mente confusa es un telar con hilos enredados pidiendo hilvanarse.'
      },
      {
        title: 'Caza silábica de conceptos',
        description: 'Hojea velozmente y sin pensar las revistas. Recorta palabras, adjetivos sueltos, texturas caóticas, flechas de dirección disparejas u objetos inconexos que resuenen íntimamente con tu desconcierto actual.',
        tip: 'No intentes fabricar oraciones coherentes inmediatas.'
      },
      {
        title: 'Actividad creativa: Ordenando la sopa',
        description: 'Dispón todos los recortes sobre tu hoja base de fondo. Muévelos, agrúpalos, crea sectores para tus emociones (ej. un rincón de las dudas, otro de los anhelos dulces, otro de los miedos velados). Una vez que sientas que las posiciones espaciales hacen justicia visual a tu revoltijo mental, pégalos con firmeza en el papel base soporte.',
        tip: 'Colocar espacialmente los pensamientos resta presión y desactiva el remolino caótico interno.'
      },
      {
        title: 'Lectura aclaratoria',
        description: 'Mira tu mapa mental con perspectiva amplia. ¿Hay algún patrón, color recurrente o palabra grande oculta que adquiera un sentido imprevisto? Describe en un boceto al lado lo que la composición te dice.',
        tip: 'Te has convertido en el investigador compasivo de tu propia cartografía afectiva.'
      },
      {
        title: 'Cierre del asombro',
        description: 'Delinea un círculo de marco grueso gris que contenga toda tu "sopa mental" ordenada, dándole bordes protectores claros a tu desvelamiento emocional.',
        tip: 'Ya no tienes el caos adentro confuso; está afuera, dócil, ordenado y legible.'
      }
    ]
  },
  {
    id: 'con_2',
    emotionId: 'confusion_emocional',
    name: 'El arcoíris de mis múltiples voces',
    objective: 'Asignar un color, peso y textura individual a cada faceta o voz interior que reclama atención en la confusión.',
    materials: ['Papel de acuarela o acrílicos de colores variados', 'Pinceles de diferentes grosores', 'Una taza de agua para enjuagues continuos'],
    estimatedTime: 20,
    intensity: 'medio',
    steps: [
      {
        title: 'Invocar las asambleas',
        description: 'Acepta que conviven varias voces en ti en este momento: la sensata, la herida, la temerosa, la soñadora.',
        tip: 'Ninguna voz interior es tu enemiga natural; todas son partes asustadas pidiendo aire.'
      },
      {
        title: 'Asignarle un color balsámico',
        description: 'Fija un color heráldico diferente para cada rol or faceta. (Ej: La temerosa = azul plomo, la sensata = verde esmeralda, la enojada = amapola encendida, etc).',
        tip: 'Prepárate para dejarlas departir de forma integrada en el lienzo común.'
      },
      {
        title: 'Actividad creativa: La asamblea cromática',
        description: 'Pinta una mancha tosca con cada color seleccionado en diferentes orillas de la hoja. Con trazos finos de pincel, dibuja puentes o estelas que conecten las manchas entre sí de forma armónica. Escribe a un lado de cada color lo que esa voz en especial necesita expresar: "Tengo miedo de avanzar", "Necesito un descanso dulce", "Me preocupa fracasar".',
        tip: 'Visualiza que todas las partes acuerdan una tregua artística para convivir en paz sobre la hoja.'
      },
      {
        title: 'El plano de coexistencia',
        description: 'Muestra aprecio por la paleta final integrada. No hay un solo color dominando de forma destructiva; conviven amistosamente creando un equilibrio asimétrico vibrante.',
        tip: 'Tú eres el testigo espiritual amplio que cobija todas esas facetas juntas.'
      },
      {
        title: 'Cierre del parlamento',
        description: 'Toma una gran exhalación profunda, cerrando los párpados afirmando tu yo unificado y pacífico.',
        tip: 'Todas tus voces fueron escuchadas con el pincel y hoy descansan pacíficas.'
      }
    ]
  },
  {
    id: 'con_3',
    emotionId: 'confusion_emocional',
    name: 'La brújula emocional interna',
    objective: 'Crear un dial circular que organice los vectores afectivos cruzados para anclar el rumbo del autocuidado.',
    materials: ['Un círculo grande cortado en cartulina blanca', 'Rotuladores de punta cónica de muchos colores', 'Un lapicero regular'],
    estimatedTime: 20,
    intensity: 'profundo',
    steps: [
      {
        title: 'Preparación del disco heráldico',
        description: 'Sostén la cartulina circular con ambas manos. El círculo es la forma mística de la totalidad e integración psicológica.',
        tip: 'Conserva el orden geométrico de la brújula.'
      },
      {
        title: 'Orientar los cuatro vientos',
        description: 'Divide el círculo en cuatro cuadrantes con lápiz fino: Norte, Sur, Este y Oeste mentales.',
        tip: 'Cada cuadrante representará un cuadrante del mapa de tu vida actual.'
      },
      {
        title: 'Actividad creativa: El sople de la brújula',
        description: 'Coloca en cada punto cardinal de tu brújula una emoción o estado contradictorio que sientas cohabitar en ti. En el Norte, escribe lo que estás pensando hoy; en el Sur, tus sensaciones físicas instintivas; en el Este, los ideales y anhelos creativos; en el Oeste, los miedos o pesos del pasado que te arrastran. Pinta cada cuadrante con tonalidades acordes y dibuja una hermosa estrella de dirección central brillante que señala hacia el núcleo reconciliado.',
        tip: 'La brújula te enseña que cohabitar con contradicciones es parte del viaje humano enriquecedor.'
      },
      {
        title: 'Definir el timón',
        description: 'Escribe en el centro mismo de tu estrella interior: "Yo soy el capitán que habita esta brújula".',
        tip: 'Contempla la solidez que brota de la organización mental espacializada.'
      },
      {
        title: 'Cierre de timonel',
        description: 'Fija el disco circular en la tapa de tu cuaderno íntimo o rincón de trabajo para orientar tus decisiones ante los vientos cruzados.',
        tip: 'Tienes la brújula, ahora puedes desplegar las velas con total confianza.'
      }
    ]
  }
];

const EXERCISE_ADDITIONS: Record<string, { reflectionQuestions: string[]; closingMessage: string }> = {
  ans_1: {
    reflectionQuestions: [
      "¿Cuál fue el pensamiento que más te costó guardar en la caja y por qué?",
      "¿Qué sensación física experimentas al ver la caja cerrada y fuera de tu cuerpo?",
      "¿De qué manera tu mente intentaba protegerte al darte estas preocupaciones?"
    ],
    closingMessage: "Al albergar tus miedos en este contenedor seguro, le recuerdas a tu mente que está a salvo descansar por ahora. Las responsabilidades siguen ahí, pero tu derecho a recuperar la quietud es prioritario en este momento."
  },
  ans_2: {
    reflectionQuestions: [
      "¿Cómo cambiaron el tamaño y la fluidez de tus colinas y valles de principio a fin de la página?",
      "¿Qué color elegiste para pintar el interior y qué calma evoca en ti?",
      "¿Cómo responde tu respiración cuando tu mano se mueve lenta y libremente?"
    ],
    closingMessage: "El trazo rítmico ha devuelto a tu cuerpo su tempo natural. Recuerda que siempre tienes la capacidad de dibujar una línea recta, pacífica o curva para sintonizar con la calma, respiración a respiración."
  },
  ans_3: {
    reflectionQuestions: [
      "¿Qué elemento de tu refugio dibujado te da más seguridad o calidez al mirarlo?",
      "¿Qué temperatura, sonidos o aromas imaginas que habitan en este espacio?",
      "¿Cómo se siente tu cuerpo al imaginarte descansando en el centro de tu creación?"
    ],
    closingMessage: "Tu refugio no es solo un dibujo; es un espacio vivo dentro de tu imaginación al que puedes regresar con solo respirar y recordar estas formas protectoras. Tu seguridad reside en tu propia calma."
  },
  tri_1: {
    reflectionQuestions: [
      "¿Qué parte de tu vasija rota simboliza tu dolor o herida actual?",
      "¿Cómo se siente ver las grietas unidas y destacadas con el brillo dorado?",
      "¿Qué recursos personales o afectos representan ese pegamento de oro que te une?"
    ],
    closingMessage: "La fragilidad no te hace menos valioso. Al contrario, las uniones doradas demuestran tu capacidad de reconstruirte con mayor gracia, amor y sabiduría. Tus cicatrices son testigos de tu noble fortaleza."
  },
  tri_2: {
    reflectionQuestions: [
      "¿Cómo se sintió dejar que la pintura fluyera sin control por la hoja?",
      "¿Qué palabras o pensamientos surgieron mientras veías correr los hilos húmedos de agua?",
      "¿Qué alivio sientes al percibir que la tristeza, como la lluvia, limpia el aire antes del sol?"
    ],
    closingMessage: "Las lágrimas y la pintura purifican el terreno interior de nuestra alma. Permítete fluir tanto como el agua; después del temporal, la tierra cansada está lista para florecer de nuevo."
  },
  tri_3: {
    reflectionQuestions: [
      "¿Qué raíces de soporte se sienten más estables e importantes hoy?",
      "¿Qué hojas muertas de tu árbol necesitas soltar de forma voluntaria para liberar peso?",
      "¿Qué savia interna sube por tu tronco dándote sostén e integridad física?"
    ],
    closingMessage: "Los árboles pierden sus hojas cada otoño para conservar la energía y reconstruir raíces más profundas en el invierno. Tu silencio y cansancio actuales son también parte de tu ciclo para volver con mayor fuerza."
  },
  eno_1: {
    reflectionQuestions: [
      "¿Qué se sintió descargar la fuerza física del brazo de manera directa en el papel?",
      "¿Cómo cambió tu ritmo cardíaco o tu respiración tras romper o arrugar la hoja?",
      "¿Dónde sientes que fue a parar esa energía inflamada que antes te oprimía el pecho?"
    ],
    closingMessage: "El enojo es una oleada de energía con un pulso vital inmenso. Al transferirlo al papel, liberas a tus músculos de la carga de guardarlo. Estás a salvo y tu energía ha encontrado una vía pacífica."
  },
  eno_2: {
    reflectionQuestions: [
      "¿Qué diferencias táctiles notaste entre moldear la figura áspera inicial y dar forma a la esfera lisa final?",
      "¿Cómo obedece el calor de la masa a tu cuerpo mientras la amansas con calma?",
      "¿Qué te dice tu capacidad de transformar una masa tensa en una forma tranquila?"
    ],
    closingMessage: "Tienes soberanía absoluta sobre tu energía vital. De la misma manera que tus manos suavizaron y templaron la masa fría, tu respiración compasiva puede enfriar los impulsos de tu volcán interior."
  },
  eno_3: {
    reflectionQuestions: [
      "¿Cómo cambió el cuadro cuando los tonos fríos y la esponja de agua entraron a sofocar el fuego rojo?",
      "¿Qué formas tranquilizadoras surgieron después de que la pintura se enfrió?",
      "¿Cómo se siente tu temperatura corporal interna tras beber el agua helada de cierre?"
    ],
    closingMessage: "El enojo tiene un final natural; al permitirle expresarse estéticamente, le das fin a la tormenta sin lastimar tus orillas ni a los demás."
  },
  mie_1: {
    reflectionQuestions: [
      "¿Qué detalle ridículo o cómico te ayudó más a desarmar el miedo del monstruo?",
      "¿Cuál fue el mensaje o advertencia velada que te dio la criatura en su diálogo?",
      "¿De qué manera el obsequio dibujado sirvió para amparar el temor de tu monstruo?"
    ],
    closingMessage: "El miedo suele ser un instinto guardián demasiado asustado que no sabe cómo cuidarte sin gritar. Al mirarlo a los ojos y tratarlo con amabilidad, le demuestras que el adulto a cargo eres tú."
  },
  mie_2: {
    reflectionQuestions: [
      "¿Qué valor heráldico de los cuatro se siente más oportuno o firme para usar hoy?",
      "¿Qué sensación física experimentas al sostener tu escudo cerca del corazón?",
      "¿Quién o qué te enseño que posees esa fuerza admirable reflejada en tus cuadrantes?"
    ],
    closingMessage: "Tu escudo es una plasmación visual de recursos que ya residen en tu biología e historia. Nadie puede arrebatártelos; vístelos como una armadura invisible que te acompaña en tus horas más inciertas."
  },
  mie_3: {
    reflectionQuestions: [
      "¿Qué temores irracionales o resistencias físicas surgieron cuando te vendaste los ojos?",
      "¿Cómo te ayudó el sentido del tacto a confiar en que la mano sabía encontrar su camino?",
      "¿Qué asombro descubriste en los patrones imprevistos que aparecieron de forma fortuita?"
    ],
    closingMessage: "Confiar en la incertidumbre es el mayor acto de valentía. Al dejar de ver con la lógica fría del ojo controlador, permites que tu sabiduría intuitiva dibuje con total libertad. Estás a salvo en el fluir."
  },
  est_1: {
    reflectionQuestions: [
      "¿Qué se siente enfocarse en la simetría milimétrica de colocar cada semilla u objeto en equilibrio?",
      "¿Cuál fue tu reacción de paciencia cuando algún objeto se movió o desacomodó de su sitio?",
      "¿Qué alivio o desapego experimentaste al deshacer de forma voluntaria tu mandala al final?"
    ],
    closingMessage: "La belleza reside en el acto presente de construir, no en la tiranía obsesiva de conservar las cosas fijas. Al regresar cada recurso a su lugar de origen, dejas que tu mente vacíe sus demandas de control."
  },
  est_2: {
    reflectionQuestions: [
      "¿Cómo calificarías la opresión física que dibujaste y qué alivio sientes al verla abrigada de color lavanda?",
      "¿Qué parte de la silueta humana se sentía con mayor temperatura o rigidez?",
      "¿Qué límite diario necesitas poner hoy para proteger esta silueta de la demanda del entorno externo?"
    ],
    closingMessage: "Tu cuerpo no es un carguero de obligaciones indefinidas, sino tu hogar sensible. Hoy has liberado tensión cediendo la carga por un momento; escúchate y regálate la bendición del reposo."
  },
  est_3: {
    reflectionQuestions: [
      "¿Qué rincón de tu jardín elije más tu sensación de frescura y respiración?",
      "¿Cómo se siente recorrer los senderos dibujados con tus dedos de forma continua?",
      "¿Qué planta elegiste y qué cualidad de esa planta necesitas hoy para ti?"
    ],
    closingMessage: "El jardín que pintas es un oasis permanente que habita en tu interior. El cortisol baja cuando nutres tus sentidos con formas verdes y recorres caminos de quietud donde nadie te exige nada."
  },
  cul_1: {
    reflectionQuestions: [
      "¿Cómo se siente tu cuerpo al ver los juicios duros cortados en tiras y entrelazados con fibras suaves?",
      "¿Qué frase de perdón o compasión escrita en el tapiz alivió más tu pecho?",
      "¿De qué manera el error que cometiste fue un tropiezo natural del que hoy estás aprendiendo con humildad?"
    ],
    closingMessage: "La culpa es un juez ciego que exige castigo silencioso. La autocompasión es un mentor de amor que te abraza hoy. Hiciste lo mejor posible con la conciencia que tenías; de verdad, perdónate hoy."
  },
  cul_2: {
    reflectionQuestions: [
      "¿Qué peso de los hombros disminuyó cuando decidiste colocar la piedra física en el nido de papel?",
      "¿Qué se sintió abrir tus manos vacías mirando al cielo en ese ademán de entrega?",
      "¿Qué alivio te da comprender que no eres responsable de resolver la vida de los demás?"
    ],
    closingMessage: "Cargar con culpas que no te corresponden desgasta tu biología. Al depositar este peso de forma simbólica, liberas tus palmas y tu alma para asimilar lo que de verdad nutre tus pasos. El peso ya no es tuyo."
  },
  cul_3: {
    reflectionQuestions: [
      "¿De qué manera el aroma aromático de la manzanilla ablandó tu tensión respiratoria inicial?",
      "¿Qué se siente abrigar tus palabras duras con gasas suaves, dándoles asilo y resguardo maternal?",
      "¿Cómo cambia tu voz autocrítica al hablarte con la dulzura que usarías para confortar a un ser desamparado?"
    ],
    closingMessage: "El dolor y el remordimiento son capullos delicados de donde nace una versión con mayor compasión de tu ser. No te castigues por estar roto; el abrazo cálido que te brindas hoy es el pegamento de tu sanación emocional."
  },
  fru_1: {
    reflectionQuestions: [
      "¿Qué se sintió romper con fuerza las imágenes estructuradas y frías de las revistas?",
      "¿Qué dinamismo y frescura notas en tu nuevo collage asimétrico frente a la imagen rígida previa?",
      "¿Cómo cambia tu frustración al comprender que el desorden es también materia prima para la creación?"
    ],
    closingMessage: "Cuando la realidad bloquea tus expectativas, la frustración te invita al desborde energético. Al reordenar los pedazos a tu manera, recuerdas que siempre tienes poder de adaptarte con arte creador."
  },
  fru_2: {
    reflectionQuestions: [
      "¿Cuál fue tu primera sensación al trazar el muro asfixiante que te encerraba?",
      "¿Cómo cambia tu visión al ver el sendero brillante abriéndose paso por las grietas insospechadas?",
      "¿Qué alternativa poética o solución creativa imprevista surge en tu mente al repasar la salida con tu dedo?"
    ],
    closingMessage: "El obstáculo es el camino. Si las puertas de la realidad están cerradas, la creatividad tiene el mandato sagrado de pintar rendijas por donde el viento de la paciencia y las ideas pueda entrar."
  },
  fru_3: {
    reflectionQuestions: [
      "¿Qué desahogo respiratorio y físico de aire sentiste al soplarle con fuerza sobre el charco?",
      "¿Cómo convives con el contraste de las manchas toscas de tinta con las curvas multicolores que agregaste?",
      "¿Qué te enseña esta tormenta visual sobre tus propios tiempos de temporal emocional transitorio?"
    ],
    closingMessage: "Soplas el temporal con tu respiración potente para desarticular el estancamiento. Tras la llovizna plomiza que fertiliza, tus trazos de arcoíris son la promesa firme de que la calma siempre se abre camino."
  },
  blo_1: {
    reflectionQuestions: [
      "¿Qué barreras del perfeccionismo técnico o miedo a ensuciarte lograste doblegar hoy?",
      "¿Qué sensaciones de temperatura y viscosidad le transmiten tus dedos y palmas a tu mente?",
      "¿Qué parte de ti, similar al niño que juega con barro, sintió ganas de sonreír al mezclar colores libres?"
    ],
    closingMessage: "El bloqueo emocional de la anestesia se nutre del control severo de la etiqueta. Al pintar directo con tus manos desnudas, reconectas tu piel con la alegría pura del movimiento inicial sensorial."
  },
  blo_2: {
    reflectionQuestions: [
      "¿Cómo reacciona tu mente al ver que un accidente caótico sepia puede albergar mundos amigables?",
      "¿Qué criatura u objeto delineado llamó más tu curiosidad lúdica al descurbirlos?",
      "¿Cómo te ayuda la diversión del hallazgo a derretir la pesadez mental de los días sombríos?"
    ],
    closingMessage: "No hay errores definitivos para el ojo que decide mirar con picardía creadora. Tu mente tiene el don innato de proyectar magia y ternura aun sobre las manchas más oscuras de tu rutina."
  },
  blo_3: {
    reflectionQuestions: [
      "¿Qué diferencias de intensidad del trazo notaste según las variaciones de la música sónica?",
      "¿Cómo te ayudó vendar o entornar los ojos a silenciar el juicio del ojo que todo lo evalúa?",
      "¿Qué historia crees que redactaron tus manos de manera inconsciente sobre el sismógrafo dibujado?"
    ],
    closingMessage: "La música es el pasaporte directo para cruzar las aduanas racionales de nuestra mente tensa. Has bailado sobre el papel con ritmos libres, abriendo grietas de vida en el muro congelado del bloqueo."
  },
  can_1: {
    reflectionQuestions: [
      "¿Cómo influyen los tonos azules degradados en ralentizar tus sienes y tu pulso cardíaco?",
      "¿Qué se siente dejar que la pintura encuentre su propio curso en la humedad sin tu intervención directiva?",
      "¿Qué alivio te da desconectar el motor de la toma de decisiones por un par de minutos completos?"
    ],
    closingMessage: "Has licenciado al analista cansado por el día de hoy. En este cielo difuso de color pacífico, no hay nada que resolver, evaluar ni juzgar. Solo existes tú en el azul infinito del descanso presente."
  },
  can_2: {
    reflectionQuestions: [
      "¿Qué elemento protector o detalle de tu nido te brinda mayor calidez visual?",
      "¿Qué se siente declarar con un círculo luminoso la frontera inviolable de tu espacio de descanso?",
      "¿Qué reclamo de responsabilidades necesitas desactivar hoy de tu mente para descansar de verdad?"
    ],
    closingMessage: "Tu derecho al descanso es incondicional; no necesitas merecerlo acumulando tareas completas. Tu nido de papel resguarda tu biología y cobija tu mente fatigada hasta que estés listo para volver a volar."
  },
  can_3: {
    reflectionQuestions: [
      "¿De qué manera el trazo lento y repetitivo de lunas y paralelos logró silenciar tu pensamiento interior?",
      "¿Qué se siente avanzar un trazo milimétrico por vez sin pensar en la meta final del cuadrado?",
      "¿Cómo influyen los difuminados grises en aportarle asombro tridimensional al dibujo de descarte?"
    ],
    closingMessage: "La saturación mental se cura fragmentando el tiempo: una línea, un paso, una respiración por vez. Al enfocar tus dedos en la paciencia delicada del patrón, tu cerebro ha hallado un remanso de claridad."
  },
  con_1: {
    reflectionQuestions: [
      "¿Qué palabra o recorte de revista de los agrupados llamó más tu atención inconsciente?",
      "¿Cómo disminuye tu sensación de confusión al ver tu revoltijo mental organizado físicamente en cuadrantes claros?",
      "¿Qué sector de tu cartografía afectiva necesita hoy mayor atención blanda y de autocuidado?"
    ],
    closingMessage: "Al ordenar el remolino en el plano físico del papel base, restas de tu cabeza el esfuerzo de contenerlo todo en tensión. Tu sopa mental es ahora un mapa ordenado para entender y acoger."
  },
  con_2: {
    reflectionQuestions: [
      "¿Qué voz interior que reclama espacio se sentía con mayor hostilidad antes de asignarle un color?",
      "¿Cómo conviven tus facetas contradictorias unidas por estelas finas y puentes blandos sobre el lienzo?",
      "¿Qué pequeña tregua o balance lograste establecer hoy entre estas partes que te pueblan?"
    ],
    closingMessage: "Cohabitar con dudas, temores y anhelos opuestos es el sello indiscutible de nuestra rica complejidad humana. Eres un cielo amplio con nubes diversas; hoy todas tus voces compartieron la mesa en paz."
  },
  con_3: {
    reflectionQuestions: [
      "¿Cuál de los cuatro puntos cardinales de tu brújula heráldica requiere mayor timonel y equilibrio hoy?",
      "¿Qué certeza y firmeza física despierta en tu postura saberte el capitán reconciliado de tu vida?",
      "¿Qué paso inmediato y sutil te aconseja tomar el centro dorado de tu estrella de dirección hoy?"
    ],
    closingMessage: "La confusión existencial se rinde ante la organización espacial. Tienes la brújula y el rumbo claro del autocuidado en tus manos; el viento cruzado puede rozar la piel, pero el barco ya sabe a dónde navegar."
  }
};

export const EXERCISES: CreativeExercise[] = RAW_EXERCISES.map(ex => ({
  ...ex,
  reflectionQuestions: EXERCISE_ADDITIONS[ex.id]?.reflectionQuestions || [
    "¿Qué ha llamado más tu atención durante este proceso?",
    "¿Cómo cambió tu sensación corporal inicial en comparación con el final?"
  ],
  closingMessage: EXERCISE_ADDITIONS[ex.id]?.closingMessage || "Quédate en esta sensación de calma por unos momentos. Cuidar de tu bienestar emocional es un acto valioso de amor propio."
}));

export const SOS_ACTIVITIES: SOSActivity[] = [
  {
    id: 'sos_1',
    name: 'Líneas suaves y respiración',
    description: 'Ideal para momentos de crisis o alta ansiedad. Te ayudará a regular el pulso sincronizando tu respiración con la pantalla.',
    duration: '3 min',
    type: 'colorear',
    instructions: [
      'Siéntate cómodamente con la espalda recta y relaja los hombros.',
      'Sincroniza tus respiraciones con el círculo de respiración que verás más abajo.',
      'Inhala expandiendo tu pecho cuando el círculo se expanda.',
      'Exhala soplando suavemente cuando el círculo se contraiga.',
      'Si puedes, haz trazos fluidos de líneas suaves paralelas en el lienzo interactivo a continuación.'
    ]
  },
  {
    id: 'sos_2',
    name: 'Escribir y descargar el enojo',
    description: 'Ideal para picos de ira, enojo impulsivo o frustración destructiva.',
    duration: '4 min',
    type: 'enojo',
    instructions: [
      'Toma aire por la nariz reteniendo unos segundos la fuerza.',
      'Escribe en el cuadro de descarga de esta pantalla todas las palabras, pensamientos o reclamos de ira con total libertad. No hay juicios.',
      'Pulsa el botón de "¡Detonar volcán y liberar!" para quemar o triturar visualmente la pesadumbre del texto.',
      'Sacude las palmas de tus manos al aire al terminar la simulación de liberación.'
    ]
  },
  {
    id: 'sos_3',
    name: 'El círculo concéntrico de calma',
    description: 'Ideal para momentos de sobrecarga, mente dispersa o bloqueo mental severo.',
    duration: '3 min',
    type: 'calma',
    instructions: [
      'Cierra los ojos un instante y toma aliento.',
      'Con el cursor, ratón o tu dedo en la pantalla táctil, dibuja círculos concéntricos uno dentro del otro de forma lenta.',
      'Respira despacio. No levantes el dedo si es posible; siente la continuidad de la forma de espiral infinita.',
      'Visualiza que cada círculo que cierras es un escudo que aleja la prisa del entorno.'
    ]
  },
  {
    id: 'sos_4',
    name: 'Descarga emocional escrita',
    description: 'Perfecto para momentos de llanto reprimido, culpa o bloqueo severo.',
    duration: '5 min',
    type: 'descarga',
    instructions: [
      'Apoya las manos en tu regazo y conecta con la vulnerabilidad.',
      'Usa el grabador o escribe tus pensamientos sin censura en el diario de vaciado.',
      'Dibuja un garabato con la punta de tu dedo para expresar el color de esta opresión actual.',
      'Toma una bocanada honda al apretar "Liberar con amor", y deja que el polvo estelar se lleve el nudo visual.'
    ]
  }
];

export const FAMILY_ACTIVITIES: FamilyActivity[] = [
  {
    id: 'fam_1',
    title: 'El puente de colores familiar',
    context: 'casa',
    audience: 'Padres, madres, cuidadores y niños a partir de 4 años',
    target: 'Expresar afecto y entender cómo se siente cada integrante de la familia sin recurrir a interrogatorios estresantes.',
    materials: ['Un pliego grande de papel o cartón reciclado', 'Témperas, acuarelas o lápices gruesos', 'Marcador negro'],
    description: 'Una dinámica hermosa para pintar un puente colaborativo de orilla a orilla, conectando la vivencia emocional de todos.',
    steps: [
      'Colocar el pliego de papel en el centro de la mesa o en el suelo de la sala.',
      'Elegir un color que represente cómo se siente hoy cada miembro de la familia (el niño puede elegir amarillo por felicidad, el papá azul por cansancio, etc.).',
      'Cada participante empieza dibujando su propia "isla emocional" en un extremo o porción del lienzo con su color.',
      'Luego, de forma colaborativa, dibujan puentes coloridos que conectan una isla con otra, mezclando los colores en las intersecciones medias del papel.',
      'Es un espacio ideal para dialogar: "Mira qué bonito cuando tu isla amarilla de alegría toca mi isla cansada de color azul y se crea verde sanador; tu alegría limpia mi cansancio".'
    ],
    tipForAdults: 'Evita corregir el dibujo del niño o decirle qué color debe usar. Lo vital es celebrar y acoger de forma respetuosa su decisión de color sin emitir juicios clínicos.'
  },
  {
    id: 'fam_2',
    title: 'El termómetro de las nubes del aula',
    context: 'aula',
    audience: 'Docentes, facilitadores grupales y educadores de primaria/secundaria',
    target: 'Crear un espacio seguro para el inicio de clase, registrando el clima emocional del grupo sin presiones de exposición oral.',
    materials: ['Hojas de papel silueteadas en forma de nube para cada alumno', 'Rotuladores de colores variados', 'Una gran pared o pizarra que representará el "Cielo Grupal"'],
    description: 'Ejercicios de descarga táctil y color para iniciar el día académico regulando la atención emocional grupal.',
    steps: [
      'Al entrar al salón de clase, entrega a cada alumno una nube de papel recortada.',
      'Pídeles que se tomen un minuto en silencio, coloquen una mano en su pecho y sientan el clima de su cuerpo.',
      'Deben pintar el reverso de su nube con el color o texturas que representen su estado (gris si hay sueño, rojo por rabia en el recreo, lila por tranquilidad). Puede ser un garabato rápido.',
      'Sin necesidad de escribir su nombre, invítales a pegar su nube sobre el "Cielo Grupal" de la pizarra.',
      'El docente mira el paisaje de nubes colectivo: "Veo que hoy nuestro cielo grupal es mayormente gris suave y lila de calma; hay algunas nubes tormentosas rojas y está bien. Vamos a darles espacio para que lluevan tranquilos hoy en clases".'
    ],
    tipForAdults: 'Esta actividad desestigmatiza las emociones difíciles. El alumno ve que no es el único con nubes grises, facilitando el sentido cooperativo y la empatía en el salón.'
  },
  {
    id: 'fam_3',
    title: 'El mapa de plastilina del cuerpo inquieto',
    context: 'casa',
    audience: 'Docentes, padres y terapeutas infantiles',
    target: 'Localizar la sobreestimulación física o berrinche en niños, ayudándoles a regularse modelando masas blandas protectoras.',
    materials: ['Plastilina de colores variados', 'Un dibujo impreso de una silueta corporal simple'],
    description: 'Ayudar a los pequeños a ubicar físicamente el grito o el llanto en el papel táctil, traduciendo el berrinche en escultura tierna.',
    steps: [
      'Cuando el niño tenga rabia o angustia, ofrécele plastilina pidiéndole que amase con fuerza y descargue la energía de sus dedos en la plastilina.',
      'Pregúntale: ¿Dónde sientes el enojo en tu cuerpo? ¿En la panza, en los puños o en los dientes?',
      'Se coloca un pedacito de plastilina roja o naranja en esa zona de la silueta humana de papel estampada.',
      'A continuación, pídele al niño elegir plastilina verde o azul, amasarla con suavidad formando mantitas de plastilina con sus dedos y colocarlas encima de la plastilina roja como "curita o abrigo que sana y abriga al cuerpo herido".',
      'Platiquen sobre cómo la mantita verde está dándole un abrazo tierno a su panza enojada.'
    ],
    tipForAdults: 'Los berrinches no son conductas de maldad estricta; son inundaciones de un sistema nervioso en desarrollo. La plastilina canaliza físicamente el exceso de energía física muscular.'
  }
];
