const TEMARIO_DATA = [
    {
        id: 1,
        bloque: "Derecho Constitucional y Autonómico",
        titulo: "La Constitución Española de 1978",
        resumen: "Principios estructurales, derechos fundamentales, Corona, Cortes Generales y organización territorial.",
        puntosClave: [
            "Estado social y democrático de Derecho; valores superiores (art. 1.1): libertad, justicia, igualdad y pluralismo político.",
            "Derechos fundamentales y libertades públicas (arts. 15 a 29) y garantías básicas.",
            "Organización territorial del Estado (Título VIII): municipios, provincias y Comunidades Autónomas."
        ]
    },
    {
        id: 2,
        bloque: "Derecho Constitucional y Autonómico",
        titulo: "Estatuto de Autonomía de Castilla y León",
        resumen: "Naturaleza institucional de la Comunidad, competencias y órganos principales de gobierno y representación.",
        puntosClave: [
            "Castilla y León como Comunidad Autónoma histórica y de autogobierno dentro del Estado español.",
            "Instituciones básicas: las Cortes de Castilla y León, la Junta y el Presidente de la Junta.",
            "Competencias exclusivas, de desarrollo normativo y de ejecución en el marco estatutario."
        ]
    },
    {
        id: 3,
        bloque: "Cortes de Castilla y León",
        titulo: "Composición, Funciones y Órganos de las Cortes de CyL",
        resumen: "Representación democrática, potestad legislativa, presupuestos, control a la Junta y órganos rectores.",
        puntosClave: [
            "Representan al pueblo de Castilla y León, ejercen la potestad legislativa y aprueban los presupuestos.",
            "Impulsan y controlan la acción de la Junta de Castilla y León.",
            "Órganos: Presidencia, Mesa, Junta de Portavoces, Pleno y Comisiones."
        ]
    },
    {
        id: 4,
        bloque: "Cortes de Castilla y León",
        titulo: "Reglamento de las Cortes de Castilla y León",
        resumen: "Régimen de sesiones, disciplina y orden en la Cámara, estatuto de procuradores y tramitación.",
        puntosClave: [
            "La Presidencia dirige los debates, mantiene el orden y ostenta la representación de la Cámara.",
            "Publicidad de las sesiones plenarias, régimen de acreditaciones y acceso al recinto.",
            "Iniciativas: proyectos y proposiciones de ley, preguntas, interpelaciones, PNL y mociones."
        ]
    },
    {
        id: 5,
        bloque: "Administración Pública y Igualdad",
        titulo: "El Procedimiento Administrativo y Atención Ciudadana",
        resumen: "Principios de actuación administrativa, registros, cómputo de plazos y derechos de los interesados.",
        puntosClave: [
            "Eficacia, jerarquía, descentralización, desconcentración y coordinación con sometimiento a la ley y al Derecho.",
            "Derecho a ser tratados con respeto y deferencia por autoridades y empleados públicos.",
            "Registro de entrada/salida de documentos, información general y orientación al ciudadano."
        ]
    },
    {
        id: 6,
        bloque: "Administración Pública y Igualdad",
        titulo: "El Empleado Público (TREBEP)",
        resumen: "Clases de personal, principios éticos y de conducta, derechos, deberes y régimen disciplinario.",
        puntosClave: [
            "Clases de empleados públicos: funcionarios de carrera, interinos, personal laboral y personal eventual.",
            "Deberes: objetividad, integridad, neutralidad, responsabilidad, confidencialidad y diligencia.",
            "Faltas disciplinarias: muy graves, graves y leves."
        ]
    },
    {
        id: 7,
        bloque: "Administración Pública y Igualdad",
        titulo: "Igualdad Efectiva de Mujeres y Hombres y No Discriminación",
        resumen: "Igualdad de trato y oportunidades, discriminación directa e indirecta y políticas activas.",
        puntosClave: [
            "Principio de igualdad de trato y oportunidades en el acceso, condiciones y promoción del empleo.",
            "Discriminación directa e indirecta, acoso sexual y acoso por razón de sexo.",
            "Transversalidad del enfoque de género y lenguaje respetuoso e inclusivo."
        ]
    },
    {
        id: 8,
        bloque: "Funciones de Ujier y Prevención",
        titulo: "Funciones del Ujier / Subalterno en la Cámara",
        resumen: "Control de accesos, atención en conserjería y salas, reparto interno, reprografía y cierre.",
        puntosClave: [
            "Vigilancia y control de accesos, información orientativa y atención a procuradores, personal y visitantes.",
            "Recepción, clasificación y reparto interno de correspondencia, valijas y documentación parlamentaria.",
            "Trabajos de reprografía, encuadernación, traslado de material y apertura/cierre de dependencias."
        ]
    },
    {
        id: 9,
        bloque: "Funciones de Ujier y Prevención",
        titulo: "Atención al Público, Protocolo Básico y Confidencialidad",
        resumen: "Calidad en el trato presencial y telefónico, discreción profesional y resolución de incidencias.",
        puntosClave: [
            "Trato cordial, claro, paciente y resolutivo tanto en presencia como por teléfono.",
            "Respeto a las normas protocolarias y de uso de espacios en actos y sesiones parlamentarias.",
            "Deber de sigilo sobre datos personales, expedientes y asuntos conocidos por razón del servicio."
        ]
    },
    {
        id: 10,
        bloque: "Funciones de Ujier y Prevención",
        titulo: "Prevención de Riesgos Laborales y Emergencias",
        resumen: "Seguridad en el puesto de trabajo, ergonomía en cargas y actuaciones ante emergencias o evacuación.",
        puntosClave: [
            "Derechos y obligaciones del trabajador en prevención de riesgos laborales y uso de EPI.",
            "Ergonomía: manipulación manual de cargas, posturas forzadas y orden y limpieza en zonas de paso.",
            "Actuación ante avisos de emergencia, evacuación ordenada y comunicación inmediata de riesgos."
        ]
    }
];

const QUESTIONS_DB = [
    {
        tema: 1,
        pregunta: "¿Cuáles son los valores superiores del ordenamiento jurídico según el artículo 1.1 de la Constitución Española?",
        opciones: [
            "La libertad, la justicia, la igualdad y el pluralismo político",
            "La unidad, la soberanía, la legalidad y la solidaridad",
            "La libertad, la seguridad, la igualdad y la participación",
            "La justicia, el orden, la equidad y el pluralismo social"
        ],
        correcta: 0,
        explicacion: "El artículo 1.1 CE proclama la libertad, la justicia, la igualdad y el pluralismo político como valores superiores del ordenamiento jurídico."
    },
    {
        tema: 1,
        pregunta: "¿Qué artículos de la Constitución Española regulan los derechos fundamentales y las libertades públicas?",
        opciones: [
            "Los artículos 10 a 14",
            "Los artículos 15 a 29",
            "Los artículos 30 a 38",
            "Los artículos 39 a 52"
        ],
        correcta: 1,
        explicacion: "Los artículos 15 a 29 integran la Sección 1.ª del Capítulo II del Título I, dedicada a los derechos fundamentales y de las libertades públicas."
    },
    {
        tema: 1,
        pregunta: "Según el artículo 137 de la Constitución Española, el Estado se organiza territorialmente en:",
        opciones: [
            "Municipios, comarcas y Comunidades Autónomas",
            "Municipios, provincias y en las Comunidades Autónomas que se constituyan",
            "Provincias, mancomunidades y regiones autónomas",
            "Municipios, partidos judiciales y Comunidades Autónomas"
        ],
        correcta: 1,
        explicacion: "El artículo 137 CE establece que el Estado se organiza territorialmente en municipios, en provincias y en las Comunidades Autónomas que se constituyan."
    },
    {
        tema: 2,
        pregunta: "¿Cuáles son las instituciones básicas de la Comunidad Autónoma de Castilla y León según su Estatuto de Autonomía?",
        opciones: [
            "Las Cortes de Castilla y León, la Junta y el Presidente de la Junta",
            "El Parlamento autonómico, el Senado y el Consejo de Ministros",
            "Las Diputaciones Provinciales, los Ayuntamientos y el Defensor del Pueblo",
            "La Junta de Castilla y León, el Tribunal Superior y las Delegaciones del Gobierno"
        ],
        correcta: 0,
        explicacion: "El Estatuto de Autonomía de Castilla y León configura como instituciones básicas de la Comunidad a las Cortes de Castilla y León, la Junta y el Presidente de la Junta."
    },
    {
        tema: 2,
        pregunta: "En el marco del Estatuto de Autonomía de Castilla y León, ¿a qué institución corresponde el ejercicio de la potestad legislativa propia de la Comunidad?",
        opciones: [
            "A las Cortes de Castilla y León",
            "A la Junta de Castilla y León en todo caso",
            "A las Diputaciones Provinciales",
            "A la Presidencia de la Junta"
        ],
        correcta: 0,
        explicacion: "Las Cortes de Castilla y León representan al pueblo de la Comunidad y ejercen la potestad legislativa."
    },
    {
        tema: 2,
        pregunta: "¿Qué tipo de competencias puede asumir la Comunidad de Castilla y León conforme a su Estatuto de Autonomía?",
        opciones: [
            "Exclusivas, de desarrollo normativo y de ejecución, dentro del marco constitucional y estatutario",
            "Únicamente competencias de ejecución sin potestad normativa",
            "Competencias exclusivas sobre defensa nacional y relaciones internacionales",
            "Competencias plenas sobre legislación mercantil y penal"
        ],
        correcta: 0,
        explicacion: "El Estatuto de Autonomía regula competencias exclusivas, de desarrollo normativo y de ejecución de la legislación del Estado."
    },
    {
        tema: 3,
        pregunta: "¿Cuál de las siguientes funciones es propia de las Cortes de Castilla y León?",
        opciones: [
            "Aprobar los presupuestos de la Comunidad e impulsar y controlar la acción de la Junta",
            "Dictar sentencias en materia contencioso-administrativa",
            "Dirigir la política exterior del Estado",
            "Expedir el Documento Nacional de Identidad"
        ],
        correcta: 0,
        explicacion: "Entre las funciones esenciales de las Cortes de Castilla y León figuran ejercer la potestad legislativa, aprobar los presupuestos e impulsar y controlar la acción de la Junta."
    },
    {
        tema: 3,
        pregunta: "¿Cuál de estos es un órgano de las Cortes de Castilla y León?",
        opciones: [
            "La Mesa de las Cortes",
            "El Consejo de Estado",
            "La Comisión Nacional de los Mercados y la Competencia",
            "La Audiencia Provincial"
        ],
        correcta: 0,
        explicacion: "La Mesa es uno de los órganos rectores de las Cortes de Castilla y León, junto con la Presidencia, la Junta de Portavoces, el Pleno y las Comisiones."
    },
    {
        tema: 3,
        pregunta: "¿Qué órgano de la Cámara reúne a los portavoces de los grupos parlamentarios y a la Presidencia?",
        opciones: [
            "La Junta de Portavoces",
            "La Intervención General",
            "La Secretaría de Gobierno",
            "El Consejo de Cuentas"
        ],
        correcta: 0,
        explicacion: "La Junta de Portavoces está integrada por la Presidencia de las Cortes y los portavoces de los grupos parlamentarios constituidos."
    },
    {
        tema: 4,
        pregunta: "¿A quién corresponde velar por el mantenimiento del orden dentro del recinto de las Cortes de Castilla y León?",
        opciones: [
            "A la Presidencia de las Cortes",
            "A cada visitante al entrar en la sede",
            "A los grupos municipales de los ayuntamientos",
            "A la Junta Electoral de Zona"
        ],
        correcta: 0,
        explicacion: "La Presidencia de la Cámara ostenta la representación de las Cortes, dirige los debates y vela por el mantenimiento del orden en el recinto parlamentario."
    },
    {
        tema: 4,
        pregunta: "¿Qué iniciativas parlamentarias sirven para impulsar y controlar la acción de la Junta de Castilla y León?",
        opciones: [
            "Preguntas, interpelaciones, proposiciones no de ley y mociones",
            "Reales decretos legislativos y reglamentos municipales",
            "Demandas civiles y recursos de casación",
            "Actas notariales y escrituras públicas"
        ],
        correcta: 0,
        explicacion: "Las preguntas, interpelaciones, proposiciones no de ley y mociones son instrumentos habituales de impulso y control parlamentario."
    },
    {
        tema: 4,
        pregunta: "En relación con el acceso y orden en el edificio de las Cortes durante las sesiones, ¿qué es imprescindible?",
        opciones: [
            "Respetar las normas de acreditación, orden y reserva establecidas por la Cámara",
            "Acceder a cualquier sala sin identificar ni acreditar",
            "Interrumpir el turno de palabra para entregar paquetes no urgentes",
            "Grabar o difundir sin autorización en zonas restringidas"
        ],
        correcta: 0,
        explicacion: "El funcionamiento ordenado de la Cámara exige respetar las acreditaciones, el orden en las salas y las instrucciones de los órganos y servicios parlamentarios."
    },
    {
        tema: 5,
        pregunta: "De acuerdo con los principios de actuación de las Administraciones Públicas, ¿con qué criterios deben actuar?",
        opciones: [
            "Eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la ley y al Derecho",
            "Arbitrariedad, opacidad y preferencia por el trato desigual",
            "Inercia administrativa y ausencia de registro documental",
            "Dependencia exclusiva de criterios partidistas"
        ],
        correcta: 0,
        explicacion: "Las Administraciones Públicas sirven con objetividad los intereses generales y actúan de acuerdo con los principios de eficacia, jerarquía, descentralización, desconcentración y coordinación, con sometimiento pleno a la ley y al Derecho."
    },
    {
        tema: 5,
        pregunta: "¿Qué derecho asiste a los ciudadanos en sus relaciones con las Administraciones Públicas respecto al trato recibido?",
        opciones: [
            "A ser tratados con respeto y deferencia por autoridades y empleados públicos, que han de facilitarles el ejercicio de sus derechos y el cumplimiento de sus obligaciones",
            "A exigir trámites al margen de la legalidad vigente",
            "A obtener información confidencial de terceras personas",
            "A no identificarse cuando la norma exija acreditación"
        ],
        correcta: 0,
        explicacion: "Los ciudadanos tienen derecho a ser tratados con respeto y deferencia por el personal al servicio de las Administraciones Públicas y a recibir orientación clara."
    },
    {
        tema: 5,
        pregunta: "¿Para qué sirve el registro de entrada y salida de documentos en una oficina pública?",
        opciones: [
            "Para dejar constancia oficial de la recepción o remisión de escritos y solicitudes en la fecha y hora correspondientes",
            "Para destruir los documentos originales tras leerlos",
            "Para sustituir la firma cuando sea obligatoria",
            "Para archivar únicamente facturas privadas"
        ],
        correcta: 0,
        explicacion: "El registro deja constancia oficial de la entrada y salida de documentación y solicitudes a efectos de fechas y cómputos."
    },
    {
        tema: 6,
        pregunta: "¿Qué clases de empleados públicos contempla el Estatuto Básico del Empleado Público (TREBEP)?",
        opciones: [
            "Funcionarios de carrera, funcionarios interinos, personal laboral y personal eventual",
            "Funcionarios de carrera, militares de reemplazo y notarios",
            "Personal laboral, concejales y jueces de paz",
            "Funcionarios interinos y procuradores en Cortes"
        ],
        correcta: 0,
        explicacion: "El artículo 8 del TREBEP enumera cuatro clases de empleados públicos: funcionarios de carrera, funcionarios interinos, personal laboral y personal eventual."
    },
    {
        tema: 6,
        pregunta: "¿Cómo se clasifican con carácter general las faltas disciplinarias en el TREBEP?",
        opciones: [
            "Muy graves, graves y leves",
            "Leves, intermedias y gravísimas",
            "Ordinarias, extraordinarias y muy graves",
            "Leves y graves exclusivamente"
        ],
        correcta: 0,
        explicacion: "El régimen disciplinario del TREBEP clasifica las faltas en muy graves, graves y leves."
    },
    {
        tema: 6,
        pregunta: "¿Qué deber ético y de conducta deben observar los empleados públicos respecto a la información que manejan?",
        opciones: [
            "Guardar sigilo de las materias clasificadas o cuya difusión esté prohibida legalmente y mantener la debida discreción",
            "Comentar los expedientes en redes sociales o tertulias",
            "Entregar datos personales a cualquiera que los pida de palabra",
            "Copiar documentación reservada para uso particular"
        ],
        correcta: 0,
        explicacion: "Los empleados públicos deben guardar secreto y discreción sobre los asuntos y datos protegidos que conozcan por razón de su puesto."
    },
    {
        tema: 7,
        pregunta: "¿Qué es la discriminación indirecta por razón de sexo?",
        opciones: [
            "La situación en que una disposición, criterio o práctica aparentemente neutros pone a personas de un sexo en desventaja particular respecto a las del otro, salvo justificación objetiva",
            "La orden directa de excluir a alguien por su sexo",
            "Una medida temporal de acción positiva para corregir desigualdades",
            "La evaluación objetiva de méritos profesionales"
        ],
        correcta: 0,
        explicacion: "La discriminación indirecta se da cuando una norma o práctica aparentemente neutra perjudica de forma desproporcionada a un sexo sin una justificación objetiva y proporcionada."
    },
    {
        tema: 7,
        pregunta: "¿Qué son las acciones positivas en el ámbito de la igualdad entre mujeres y hombres?",
        opciones: [
            "Medidas específicas y temporales dirigidas a eliminar o compensar desigualdades de hecho existentes en el acceso o disfrute de derechos y oportunidades",
            "Sanciones disciplinarias por retraso en el fichaje",
            "Normas que impiden el acceso de mujeres a puestos directivos",
            "Exenciones del cumplimiento de la ley"
        ],
        correcta: 0,
        explicacion: "Las acciones positivas son medidas específicas destinadas a remover obstáculos y compensar desigualdades reales entre mujeres y hombres."
    },
    {
        tema: 7,
        pregunta: "En la comunicación institucional y atención diaria, ¿qué pauta favorece la igualdad efectiva?",
        opciones: [
            "Emplear un trato respetuoso, equitativo y libre de estereotipos sexistas con todas las personas",
            "Dirigirse con condescendencia según el género de quien consulta",
            "Asumir roles o cargos por estereotipos de género",
            "Limitar el acceso a la información por razón de sexo"
        ],
        correcta: 0,
        explicacion: "El trato equitativo, respetuoso y libre de estereotipos forma parte de la igualdad efectiva en el servicio público."
    },
    {
        tema: 8,
        pregunta: "¿Cuál de estas funciones es característica del puesto de ujier / subalterno?",
        opciones: [
            "Atención e información al público, control de accesos, reparto interno de correspondencia y trabajos de reprografía",
            "Emitir informes jurídicos vinculantes o sentencias",
            "Aprobar créditos extraordinarios del presupuesto",
            "Firmar resoluciones de adjudicación contractual"
        ],
        correcta: 0,
        explicacion: "El cuerpo subalterno / ujier realiza tareas de atención e información, vigilancia y control de accesos, reparto interno de documentos y reprografía."
    },
    {
        tema: 8,
        pregunta: "Al repartir correspondencia o documentación interna en las dependencias de la Cámara, ¿cómo debe proceder el ujier?",
        opciones: [
            "Comprobar destinatario y unidad, entregar con diligencia y respetar la confidencialidad de los sobres o expedientes",
            "Abrir la correspondencia cerrada dirigida a terceros para curiosear",
            "Dejar documentos sensibles en zonas de paso sin destinatario",
            "Acumular el reparto durante varios días sin causa justificada"
        ],
        correcta: 0,
        explicacion: "El reparto interno exige comprobar destinatarios, actuar con puntualidad y respetar la integridad y confidencialidad de la documentación."
    },
    {
        tema: 8,
        pregunta: "¿Qué tareas suelen asociarse al cuidado de dependencias y salas antes o después de las reuniones y sesiones?",
        opciones: [
            "Comprobar orden básico, disponibilidad de material, estado de equipos de reprografía/apoyo y cierre de luces y accesos indicados",
            "Dejar puertas de acceso abiertas sin vigilancia al terminar la jornada",
            "Manipular instalaciones eléctricas complejas sin habilitación",
            "Tirar documentos de trabajo sin revisar"
        ],
        correcta: 0,
        explicacion: "El apoyo en salas y dependencias incluye comprobar condiciones básicas de orden y material y cerrar luces y accesos según las instrucciones recibidas."
    },
    {
        tema: 9,
        pregunta: "Si una persona visitante acude nerviosa o sin conocer el edificio de las Cortes, ¿cuál es la actuación adecuada del ujier?",
        opciones: [
            "Recibirla con amabilidad, escuchar su consulta con calma, comprobar si requiere acreditación e indicarle o acompañarla al lugar correcto",
            "Contestar de forma seca o apresurada",
            "Impedirle preguntar sin comprobar si tiene cita o acreditación",
            "Enviarla a una zona restringida sin advertirlo"
        ],
        correcta: 0,
        explicacion: "Una buena atención al público combina empatía, claridad, cortesía y cumplimiento de las normas de acceso del edificio."
    },
    {
        tema: 9,
        pregunta: "Al atender una llamada telefónica en portería o centralita/recepción, ¿qué conviene hacer?",
        opciones: [
            "Saludar identificando la dependencia, escuchar con atención, tomar nota clara si procede y transferir o informar con precisión",
            "Colgar sin despedirse ni aclarar el motivo de la llamada",
            "Facilitar datos personales internos a desconocidos",
            "Hablar con tono brusco aunque la llamada sea reiterada"
        ],
        correcta: 0,
        explicacion: "La atención telefónica profesional requiere saludo claro, escucha activa, exactitud al anotar recados y respeto a la protección de datos."
    },
    {
        tema: 9,
        pregunta: "¿Qué implica actuar con discreción en las funciones de ujier dentro de una institución parlamentaria?",
        opciones: [
            "No divulgar información, visitas, incidencias o asuntos internos conocidos en el ejercicio del puesto",
            "Contar a familiares o amistades quién ha acudido o qué se ha comentado",
            "Leer documentos confidenciales por curiosidad",
            "Comentar opiniones políticas sobre las personas usuarias"
        ],
        correcta: 0,
        explicacion: "La discreción y el sigilo profesional son esenciales en cualquier puesto al servicio de una institución pública y especialmente en una Cámara parlamentaria."
    },
    {
        tema: 10,
        pregunta: "¿Cuál es la técnica correcta al levantar y trasladar manualmente una caja o paquete?",
        opciones: [
            "Aproximar la carga al cuerpo, flexionar las rodillas manteniendo la espalda alineada y evitar giros bruscos del tronco",
            "Inclinarse hacia delante con las piernas estiradas y girar la cintura con peso",
            "Sujetar la carga lejos del cuerpo con los brazos rígidos",
            "Levantar cargas excesivas sin pedir ayuda cuando superan tu capacidad"
        ],
        correcta: 0,
        explicacion: "Para evitar lesiones de espalda conviene acercar la carga al cuerpo, doblar las rodillas, mantener la espalda recta y girar moviendo los pies."
    },
    {
        tema: 10,
        pregunta: "Si se detecta un riesgo grave e inminente en el puesto o en una zona de paso, ¿qué debe hacerse?",
        opciones: [
            "Avisar de inmediato a los responsables/emergencias y, si es necesario para proteger la seguridad, interrumpir la actividad y evacuar según el plan",
            "Ignorarlo para no interrumpir el trabajo",
            "Esperar a que ocurra un incidente para actuar",
            "Bloquear salidas de emergencia con cajas"
        ],
        correcta: 0,
        explicacion: "Ante un riesgo grave e inminente, la prioridad es alertar de inmediato, proteger a las personas y seguir los protocolos de seguridad y evacuación."
    },
    {
        tema: 10,
        pregunta: "¿Qué medida preventiva ayuda a evitar caídas en pasillos, escaleras y zonas de reprografía o almacén?",
        opciones: [
            "Mantener las zonas de paso libres de cajas, cables o líquidos derramados y avisar de inmediato si hay humedad o desperfectos",
            "Dejar paquetes apilados en pasillos o escaleras",
            "Correr por las escaleras con documentación en ambas manos",
            "No señalizar ni limpiar un derrame en el suelo"
        ],
        correcta: 0,
        explicacion: "El orden y la limpieza en pasillos, escaleras y zonas de trabajo son fundamentales para prevenir resbalones, tropiezos y caídas."
    }
];
