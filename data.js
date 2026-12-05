const TEMARIO_DATA = [
    {
        id: 1,
        bloque: "Bloque I · ECLAP Común",
        titulo: "Tema 1: La Constitución Española de 1978",
        resumen: "Estructura, principios generales, derechos y deberes fundamentales. La Corona y las Cortes Generales.",
        puntosClave: [
            "Aprobada por las Cortes el 31 de octubre de 1978, ratificada en referéndum el 6 de diciembre y publicada el 29 de diciembre de 1978.",
            "Consta de 169 artículos, divididos en un Título Preliminar y 10 Títulos.",
            "Valores superiores (Art. 1.1): libertad, justicia, igualdad y pluralismo político.",
            "Derechos fundamentales y libertades públicas: Sección 1ª del Capítulo II del Título I (Arts. 15 a 29)."
        ]
    },
    {
        id: 2,
        bloque: "Bloque I · ECLAP Común",
        titulo: "Tema 2: El Estatuto de Autonomía de Castilla y León",
        resumen: "L.O. 14/2007, de reforma del Estatuto de Autonomía de Castilla y León. Instituciones básicas y propias.",
        puntosClave: [
            "Instituciones básicas (Art. 19): Las Cortes de Castilla y León, el Presidente de la Junta y la Junta de Castilla y León.",
            "Instituciones propias: Procurador del Común, Consejo Consultivo, Consejo de Cuentas y Consejo Económico y Social.",
            "Las Cortes de Castilla y León representan al pueblo de Castilla y León y ejercen la potestad legislativa.",
            "Sede de las Cortes de Castilla y León: Valladolid."
        ]
    },
    {
        id: 3,
        bloque: "Bloque II · Específico Cortes CyL",
        titulo: "Tema 3: Reglamento de las Cortes de Castilla y León",
        resumen: "Organización y funcionamiento de la Cámara: Mesa, Presidencia, Junta de Portavoces, Pleno y Comisiones.",
        puntosClave: [
            "La Mesa es el órgano rector de las Cortes y ostenta la representación colegiada de la Cámara.",
            "Composición de la Mesa: Presidente, dos Vicepresidentes y tres Secretarios.",
            "La Junta de Portavoces se reúne bajo la presidencia del Presidente de las Cortes.",
            "Los Procuradores gozan de inviolabilidad por las opiniones manifestadas en el ejercicio de sus funciones."
        ]
    },
    {
        id: 4,
        bloque: "Bloque I · ECLAP Común",
        titulo: "Tema 4: Estatuto Básico del Empleado Público (TREBEP)",
        resumen: "Real Decreto Legislativo 5/2015. Clases de personal, derechos, deberes, régimen disciplinario y situaciones.",
        puntosClave: [
            "Clases de empleados: funcionarios de carrera, funcionarios interinos, personal laboral y personal eventual.",
            "Grupo C, Subgrupo C2: se exige título de Graduado en Educación Secundaria Obligatoria.",
            "Agrupaciones profesionales (Disposición Adicional 6ª): sin requisito de titulación académica.",
            "Faltas disciplinarias: muy graves, graves y leves."
        ]
    },
    {
        id: 5,
        bloque: "Bloque I · ECLAP Común",
        titulo: "Tema 5: Igualdad de Género, Discapacidad y Prevención (PRL)",
        resumen: "Ley Orgánica 3/2007 de Igualdad, Ley 1/2003 de Igualdad de Oportunidades de CyL y Ley 31/1995 de PRL.",
        puntosClave: [
            "Principio de igualdad de trato entre mujeres y hombres: ausencia de toda discriminación directa o indirecta.",
            "Ley 31/1995 de Prevención de Riesgos Laborales: derecho de los trabajadores a una protección eficaz.",
            "Manipulación manual de cargas (RD 487/1997): peso máximo recomendado en condiciones ideales de 25 kg.",
            "Accesibilidad universal y atención a personas con discapacidad en edificios públicos."
        ]
    },
    {
        id: 6,
        bloque: "Bloque II · Específico Ujier",
        titulo: "Tema 6: Funciones del Ujier, Control de Accesos y Reprografía",
        resumen: "Vigilancia y custodia de instalaciones, atención al público, correspondencia, paquetería y manejo de máquinas.",
        puntosClave: [
            "Control de accesos: identificación de visitantes, entrega de acreditaciones y supervisión mediante escáner/arco.",
            "Asistencia en el hemiciclo y salas de comisiones: reparto de documentación, atención a los Procuradores y cierre de puertas durante votaciones.",
            "Correspondencia y franquicias postales: clasificación, franqueo, certificado y acuse de recibo.",
            "Reprografía: manejo de fotocopiadoras multifunción, encuadernadoras, destructoras y mantenimiento básico."
        ]
    }
];

const QUESTIONS_DB = [
    // TEMA 1: CONSTITUCIÓN ESPAÑOLA
    {
        tema: 1,
        pregunta: "¿En qué fecha fue sancionada y promulgada la Constitución Española por el Rey Juan Carlos I?",
        opciones: [
            "31 de octubre de 1978",
            "6 de diciembre de 1978",
            "27 de diciembre de 1978",
            "29 de diciembre de 1978"
        ],
        correcta: 2,
        explicacion: "Fue aprobada por las Cortes el 31 de octubre, ratificada en referéndum el 6 de diciembre, sancionada por el Rey el 27 de diciembre y publicada en el BOE el 29 de diciembre de 1978."
    },
    {
        tema: 1,
        pregunta: "Según el artículo 1.1 de la Constitución Española, ¿cuáles son los valores superiores del ordenamiento jurídico?",
        opciones: [
            "Libertad, justicia, igualdad y pluralismo político",
            "Libertad, seguridad jurídica, igualdad y solidaridad",
            "Democracia, justicia, igualdad y monarquía parlamentaria",
            "Soberanía nacional, libertad, justicia y legalidad"
        ],
        correcta: 0,
        explicacion: "El artículo 1.1 establece literalmente: 'España se constituye en un Estado social y democrático de Derecho, que propugna como valores superiores de su ordenamiento jurídico la libertad, la justicia, la igualdad y el pluralismo político'."
    },
    {
        tema: 1,
        pregunta: "¿Qué Título de la Constitución Española está dedicado a las Cortes Generales?",
        opciones: [
            "Título II",
            "Título III",
            "Título IV",
            "Título V"
        ],
        correcta: 1,
        explicacion: "El Título II trata de la Corona, y el Título III (artículos 66 a 96) regula las Cortes Generales."
    },
    {
        tema: 1,
        pregunta: "¿Cuál de los siguientes derechos NO está comprendido en la Sección 1ª del Capítulo II del Título I (artículos 15 a 29)?",
        opciones: [
            "Derecho a la educación",
            "Derecho de sindicación",
            "Derecho a la propiedad privada",
            "Derecho a la tutela judicial efectiva"
        ],
        correcta: 2,
        explicacion: "El derecho a la propiedad privada está en el artículo 33 (Sección 2ª), por lo que no goza de la protección reforzada del recurso de amparo constitucional."
    },
    {
        tema: 1,
        pregunta: "¿Cuántos artículos tiene la Constitución Española de 1978?",
        opciones: [
            "165 artículos",
            "169 artículos",
            "172 artículos",
            "159 artículos"
        ],
        correcta: 1,
        explicacion: "La Constitución Española consta de 169 artículos, además de 4 disposiciones adicionales, 9 transitorias, 1 derogatoria y 1 final."
    },
    {
        tema: 1,
        pregunta: "Según el artículo 14 de la Constitución, los españoles son iguales ante la ley, sin que pueda prevalecer discriminación alguna por razón de:",
        opciones: [
            "Nacimiento, raza, sexo, religión, opinión o cualquier otra condición o circunstancia personal o social",
            "Edad, residencia, estado civil o ideología exclusivamente",
            "Nacimiento, lengua, patrimonio o afiliación sindical",
            "Raza, sexo, vecindad civil o condición económica"
        ],
        correcta: 0,
        explicacion: "Literalidad exacta del artículo 14 de la Constitución Española."
    },

    // TEMA 2: ESTATUTO DE AUTONOMÍA DE CASTILLA Y LEÓN
    {
        tema: 2,
        pregunta: "Según el artículo 19 del Estatuto de Autonomía de Castilla y León, son instituciones básicas de la Comunidad:",
        opciones: [
            "Las Cortes de Castilla y León, el Presidente de la Junta y la Junta de Castilla y León",
            "Las Cortes de Castilla y León, la Junta y el Procurador del Común",
            "El Presidente de la Junta, el Consejo Consultivo y las Diputaciones Provinciales",
            "Las Cortes de Castilla y León, el Tribunal Superior de Justicia y la Junta"
        ],
        correcta: 0,
        explicacion: "El artículo 19.1 enumera como instituciones básicas: las Cortes de Castilla y León, el Presidente de la Junta y la Junta de Castilla y León. El Procurador del Común o el Consejo Consultivo son instituciones propias (art. 19.2)."
    },
    {
        tema: 2,
        pregunta: "¿Por qué norma fue aprobada la vigente reforma del Estatuto de Autonomía de Castilla y León?",
        opciones: [
            "Ley Orgánica 4/1983, de 25 de febrero",
            "Ley Orgánica 14/2007, de 30 de noviembre",
            "Ley Orgánica 11/1994, de 24 de marzo",
            "Ley 3/2001, de 3 de julio"
        ],
        correcta: 1,
        explicacion: "La Ley Orgánica 14/2007, de 30 de noviembre, aprobó la reforma integral del Estatuto de Autonomía de Castilla y León."
    },
    {
        tema: 2,
        pregunta: "¿Cuál es la circunscripción electoral para las elecciones a las Cortes de Castilla y León?",
        opciones: [
            "La Comunidad Autónoma en distrito único",
            "La provincia",
            "El partido judicial",
            "La comarca"
        ],
        correcta: 1,
        explicacion: "Según el artículo 21 del Estatuto de Autonomía, la circunscripción electoral es la provincia, asignándose a cada una un número mínimo de tres Procuradores y uno más por cada 45.000 habitantes o fracción superior a 22.500."
    },
    {
        tema: 2,
        pregunta: "¿Quién elige al Presidente de la Junta de Castilla y León?",
        opciones: [
            "El Rey directamente a propuesta del Gobierno de la Nación",
            "Las Cortes de Castilla y León de entre sus miembros",
            "Los ciudadanos mediante elección directa en urna separada",
            "El Consejo Consultivo de Castilla y León"
        ],
        correcta: 1,
        explicacion: "El Presidente de la Junta es elegido por las Cortes de Castilla y León de entre sus miembros y nombrado por el Rey (Art. 26 Estatuto)."
    },
    {
        tema: 2,
        pregunta: "¿Cuál de las siguientes NO es una institución propia de la Comunidad de Castilla y León según el Estatuto?",
        opciones: [
            "El Procurador del Común",
            "El Consejo de Cuentas",
            "El Consejo Económico y Social",
            "El Tribunal de Cuentas"
        ],
        correcta: 3,
        explicacion: "El Tribunal de Cuentas es un órgano estatal (art. 136 CE). El órgano autonómico equivalente en CyL es el Consejo de Cuentas."
    },

    // TEMA 3: REGLAMENTO DE LAS CORTES DE CASTILLA Y LEÓN
    {
        tema: 3,
        pregunta: "¿Cómo está compuesta la Mesa de las Cortes de Castilla y León según su Reglamento?",
        opciones: [
            "Por el Presidente, dos Vicepresidentes y tres Secretarios",
            "Por el Presidente, tres Vicepresidentes y dos Secretarios",
            "Por el Presidente, un Vicepresidente y dos Secretarios",
            "Por el Presidente y los Portavoces de todos los Grupos Parlamentarios"
        ],
        correcta: 0,
        explicacion: "Según el Reglamento de las Cortes de Castilla y León, la Mesa está compuesta por el Presidente de las Cortes, dos Vicepresidentes y tres Secretarios."
    },
    {
        tema: 3,
        pregunta: "¿Cuál es el órgano rector de las Cortes de Castilla y León que ostenta la representación colegiada de la Cámara?",
        opciones: [
            "La Junta de Portavoces",
            "La Diputación Permanente",
            "La Mesa de las Cortes",
            "La Comisión de Reglamento"
        ],
        correcta: 2,
        explicacion: "La Mesa es el órgano rector de la Cámara y ostenta la representación colegiada de la misma en los actos a los que asista."
    },
    {
        tema: 3,
        pregunta: "¿Cuántos Procuradores se requieren como mínimo para constituir un Grupo Parlamentario en las Cortes de Castilla y León?",
        opciones: [
            "Cinco Procuradores",
            "Tres Procuradores",
            "Dos Procuradores",
            "Diez Procuradores"
        ],
        correcta: 1,
        explicacion: "Para constituir Grupo Parlamentario se requiere un mínimo de tres Procuradores (art. 20 del Reglamento de las Cortes de CyL). Los que no queden integrados pasan al Grupo Mixto."
    },
    {
        tema: 3,
        pregunta: "¿Qué órgano vela por los poderes de la Cámara cuando las Cortes de Castilla y León no están reunidas o ha expirado su mandato?",
        opciones: [
            "La Junta de Portavoces",
            "La Diputación Permanente",
            "La Comisión Legislativa Permanente",
            "La Secretaría General"
        ],
        correcta: 1,
        explicacion: "La Diputación Permanente vela por los poderes de la Cámara entre períodos de sesiones y cuando hubiera expirado el mandato parlamentario."
    },
    {
        tema: 3,
        pregunta: "Durante el desarrollo de una votación en el Pleno de las Cortes, ¿qué función corresponde a los Ujieres respecto a las puertas del hemiciclo?",
        opciones: [
            "Mantenerlas abiertas para permitir la entrada de prensa",
            "Cerrar las puertas del salón de sesiones hasta que concluya la votación",
            "Permitir únicamente la entrada de asesores de grupo",
            "No intervienen en el control de puertas durante las votaciones"
        ],
        correcta: 1,
        explicacion: "Iniciada una votación, se cierran las puertas del hemiciclo y ningún Procurador puede entrar ni salir hasta que finalice."
    },

    // TEMA 4: TREBEP Y FUNCIÓN PÚBLICA
    {
        tema: 4,
        pregunta: "Según el Texto Refundido de la Ley del Estatuto Básico del Empleado Público (TREBEP), ¿qué titulación se exige para el acceso al Subgrupo C2?",
        opciones: [
            "Título de Bachiller o Técnico",
            "Título de Graduado en Educación Secundaria Obligatoria",
            "Título Universitario de Grado",
            "No se exige titulación académica"
        ],
        correcta: 1,
        explicacion: "El artículo 76 del TREBEP exige el título de Graduado en Educación Secundaria Obligatoria para el Subgrupo C2 (y Bachiller o Técnico para el C1)."
    },
    {
        tema: 4,
        pregunta: "¿Cuál de los siguientes NO es un deber de los empleados públicos recogido en el Código de Conducta del TREBEP?",
        opciones: [
            "Obedecer las instrucciones y órdenes profesionales de los superiores, salvo que constituyan infracción manifiesta del ordenamiento jurídico",
            "Tratar con atención y respeto a los ciudadanos, a sus superiores y a los restantes empleados públicos",
            "Mantener sigilo respecto a los asuntos que conozcan por razón de su cargo",
            "Afiliarse obligatoriamente a un sindicato representativo"
        ],
        correcta: 3,
        explicacion: "La libertad sindical comprende tanto el derecho a afiliarse como el derecho a no afiliarse (art. 28 CE)."
    },
    {
        tema: 4,
        pregunta: "El abandono del servicio, así como no hacerse cargo voluntariamente de las tareas o funciones que tienen encomendadas, constituye una falta disciplinaria:",
        opciones: [
            "Leve",
            "Grave",
            "Muy grave",
            "No es falta disciplinaria si dura menos de 3 días"
        ],
        correcta: 2,
        explicacion: "Según el artículo 95.2.c) del TREBEP, el abandono del servicio es una falta disciplinaria muy grave."
    },
    {
        tema: 4,
        pregunta: "¿Qué clase de personal realiza funciones expresamente calificadas como de confianza o asesoramiento especial?",
        opciones: [
            "Funcionario interino",
            "Personal laboral temporal",
            "Personal eventual",
            "Personal directivo profesional"
        ],
        correcta: 2,
        explicacion: "El artículo 12 del TREBEP define al personal eventual como aquel que, en virtud de nombramiento y con carácter no permanente, solo realiza funciones expresamente calificadas como de confianza o asesoramiento especial."
    },

    // TEMA 5: IGUALDAD Y PREVENCIÓN DE RIESGOS LABORALES
    {
        tema: 5,
        pregunta: "De acuerdo con la Ley 31/1995, de Prevención de Riesgos Laborales, ¿qué es un 'riesgo laboral grave e inminente'?",
        opciones: [
            "Aquel que resulte probable racionalmente que se materialice en un futuro inmediato y pueda suponer un daño grave para la salud de los trabajadores",
            "Cualquier accidente ocurrido durante el trayecto de ida o vuelta al trabajo",
            "Una enfermedad profesional diagnosticada tras diez años de servicio",
            "El uso de pantallas de visualización de datos durante más de 4 horas"
        ],
        correcta: 0,
        explicacion: "Definición exacta contenida en el artículo 4.4 de la Ley 31/1995 de Prevención de Riesgos Laborales."
    },
    {
        tema: 5,
        pregunta: "En la manipulación manual de cargas por parte de un ujier, ¿cuál es el peso máximo que se recomienda no sobrepasar en condiciones ideales de levantamiento?",
        opciones: [
            "15 kg",
            "25 kg",
            "40 kg",
            "50 kg"
        ],
        correcta: 1,
        explicacion: "Según la Guía Técnica del INSST (RD 487/1997), el peso máximo recomendado en condiciones ideales es de 25 kg (y 15 kg para mujeres, trabajadores jóvenes o mayores si se quiere proteger al 95% de la población)."
    },
    {
        tema: 5,
        pregunta: "Según la Ley Orgánica 3/2007 para la igualdad efectiva de mujeres y hombres, ¿qué se entiende por discriminación indirecta por razón de sexo?",
        opciones: [
            "La situación en que se encuentra una persona que sea tratada de manera menos favorable que otra en situación comparable por razón de sexo",
            "La situación en que una disposición, criterio o práctica aparentemente neutros pone a personas de un sexo en desventaja particular con respecto a personas del otro",
            "Cualquier comportamiento verbal o físico de naturaleza sexual que atente contra la dignidad",
            "La denegación de permisos de maternidad o paternidad"
        ],
        correcta: 1,
        explicacion: "El artículo 6.2 de la LO 3/2007 define así la discriminación indirecta (mientras que el 6.1 define la directa)."
    },
    {
        tema: 5,
        pregunta: "¿Cuál es el agente extintor más adecuado para apagar un fuego en un equipo eléctrico con tensión (por ejemplo, una fotocopiadora conectada)?",
        opciones: [
            "Agua a chorro",
            "Espuma física",
            "Dióxido de carbono (CO2)",
            "Agua pulverizada sin aditivos dieléctricos"
        ],
        correcta: 2,
        explicacion: "El CO2 (nieve carbónica) no conduce la electricidad y no deja residuos que dañen los equipos electrónicos."
    },

    // TEMA 6: FUNCIONES DEL UJIER, REPROGRAFÍA Y CONTROL DE ACCESOS
    {
        tema: 6,
        pregunta: "¿Qué formato de papel de la serie DIN A tiene exactamente la mitad de superficie que un DIN A3?",
        opciones: [
            "DIN A2",
            "DIN A4",
            "DIN A5",
            "DIN B4"
        ],
        correcta: 1,
        explicacion: "En la serie DIN A, cada formato tiene exactamente la mitad de superficie que el anterior: un A3 (297 x 420 mm) dividido por la mitad da dos A4 (210 x 297 mm)."
    },
    {
        tema: 6,
        pregunta: "En el servicio de correspondencia, ¿qué característica define al 'burofax'?",
        opciones: [
            "Es un envío ordinario sin registro de entrega",
            "Permite enviar de forma urgente documentos relevantes con valor probatorio ante terceros respecto a su entrega y contenido",
            "Solo puede utilizarse para paquetes de más de 5 kilogramos",
            "Es un servicio exclusivo de mensajería interna entre despachos"
        ],
        correcta: 1,
        explicacion: "El burofax acredita fehacientemente tanto la entrega al destinatario como el contenido del texto enviado (certificación de contenido)."
    },
    {
        tema: 6,
        pregunta: "Si una fotocopiadora muestra un código de atasco de papel en la unidad fusora, ¿qué precaución fundamental debe tomar el ujier antes de manipularla?",
        opciones: [
            "Echar lubricante en los rodillos inmediatamente",
            "Apagar o abrir siguiendo las indicaciones del fabricante y tener precaución con las altas temperaturas de los rodillos del fusor",
            "Tirar con fuerza del papel en sentido contrario al avance utilizando un objeto metálico",
            "Desmontar el tóner y agitarlo vigorosamente sobre la bandeja"
        ],
        correcta: 1,
        explicacion: "La unidad fusora trabaja a temperaturas muy elevadas (en torno a 180-200 ºC) para fijar el tóner al papel, por lo que existe riesgo de quemaduras."
    },
    {
        tema: 6,
        pregunta: "¿Cuál es la diferencia principal entre una encuadernación en espiral y una encuadernación térmica?",
        opciones: [
            "La encuadernación en espiral requiere perforar las hojas e insertar un alambre/plástico helicoidal; la térmica une las hojas mediante calor y cola en el lomo de una carpeta especial",
            "La térmica solo sirve para 5 hojas y la espiral para 1.000 hojas",
            "La encuadernación en espiral no permite abrir el documento 360 grados",
            "No existe diferencia, son sinónimos"
        ],
        correcta: 0,
        explicacion: "La encuadernación en espiral perfora el margen y permite giro completo (360º), mientras que la térmica usa carpetas con adhesivo termofusible."
    },
    {
        tema: 6,
        pregunta: "En el control de accesos de un edificio parlamentario como las Cortes de Castilla y León, ante una visita acreditada que desea acceder a la tribuna de invitados del hemiciclo, el ujier deberá:",
        opciones: [
            "Dejarle pasar sin comprobar su identidad si viene bien vestido",
            "Comprobar su acreditación o autorización, realizar el control de seguridad establecido y acompañarle o indicarle el acceso asignado",
            "Retener su DNI original durante toda la sesión plenaria",
            "Permitirle bajar directamente a los escaños de los Procuradores"
        ],
        correcta: 1,
        explicacion: "El protocolo de seguridad y control de accesos exige verificar la autorización, pasar los controles de seguridad (escáner/arco) y guiar al visitante a la zona habilitada (tribuna de público/invitados), nunca retener el DNI ni permitir acceso al hemiciclo."
    },
    {
        tema: 6,
        pregunta: "¿Qué medida tiene un folio estándar DIN A4?",
        opciones: [
            "210 x 297 mm",
            "297 x 420 mm",
            "148 x 210 mm",
            "215 x 315 mm"
        ],
        correcta: 0,
        explicacion: "El estándar internacional ISO 216 establece que el tamaño DIN A4 mide 210 milímetros de ancho por 297 milímetros de alto."
    }
];
