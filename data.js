const EXAMENES_TIPO = [
    {
        id: "cortes_parlamento",
        titulo: "Batería Estilo Parlamento y Cortes de CyL",
        descripcion: "Preguntas centradas en Estatuto de Autonomía, Reglamento, órganos, control y organización de la Cámara.",
        temas: [2, 3, 4, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
        limite: 25,
        minutos: 25
    },
    {
        id: "bloque_juridico_comun",
        titulo: "Batería Jurídica y Administrativa (CE · LPAC · LOPDGDD)",
        descripcion: "Entrena Constitución, derechos, fuentes del Derecho, procedimiento administrativo y protección de datos.",
        temas: [1, 2, 3, 4, 5, 6, 7, 8],
        limite: 24,
        minutos: 25
    },
    {
        id: "puesto_ujier_protocolo",
        titulo: "Batería del Puesto: Personal, Protocolo, Símbolos y PRL",
        descripcion: "Enfocada en organización y personal de la Cámara, precedencias (RD 2099/1983), banderas y riesgos laborales.",
        temas: [18, 19, 20, 21, 22],
        limite: 20,
        minutos: 20
    }
];

const TEMARIO_DATA = [
    {
        id: 1,
        bloque: "Bloque 1 · Derecho Constitucional y Fuentes",
        titulo: "La Constitución Española de 1978: caracteres, valores y reforma",
        resumen: "Aprobada por las Cortes el 31 de octubre de 1978, ratificada en referéndum el 6 de diciembre y sancionada el 27 de diciembre de 1978.",
        puntosClave: [
            "Art. 1.1: Estado social y democrático de Derecho; valores superiores: libertad, justicia, igualdad y pluralismo político.",
            "Art. 1.2: Soberanía nacional reside en el pueblo español; forma política: Monarquía parlamentaria (art. 1.3).",
            "Reforma constitucional: Título X (arts. 166 a 169); reforma agravada (art. 168) exige mayoría de 2/3 en cada Cámara, disolución, nuevas Cortes, ratificación 2/3 y referéndum."
        ],
        resumenAmpliado: "Fíjate muy bien en la diferencia entre el procedimiento ordinario de reforma (art. 167: 3/5 de cada Cámara; si no hay acuerdo, mayoría absoluta del Senado y 2/3 del Congreso) y el agravado (art. 168: revisión total o Título Preliminar, Cap. II Sec. 1.ª del Título I, o Título II de la Corona). No cabe reforma en tiempo de guerra o vigencia de estados de alarma, excepción o sitio (art. 169)."
    },
    {
        id: 2,
        bloque: "Bloque 1 · Derecho Constitucional y Fuentes",
        titulo: "Derechos fundamentales y su protección; Tribunal Constitucional y Defensor del Pueblo",
        resumen: "Capítulo II del Título I (arts. 14 a 38), garantías normativas y jurisdiccionales, recurso de amparo y control del Defensor del Pueblo.",
        puntosClave: [
            "Art. 14: Igualdad ante la ley; arts. 15 a 29: Sección 1.ª (derechos fundamentales y libertades públicas) con tutela preferente y sumaria y recurso de amparo (art. 53.2).",
            "Tribunal Constitucional (Título IX): 12 miembros nombrados por el Rey (4 a propuesta del Congreso por 3/5, 4 del Senado por 3/5, 2 del Gobierno y 2 del CGPJ).",
            "Defensor del Pueblo (art. 54): alto comisionado de las Cortes Generales designado por estas para defender los derechos del Título I y supervisar la Administración."
        ],
        resumenAmpliado: "En los exámenes suelen preguntar qué derechos tienen recurso de amparo ante el TC: los de la Sección 1.ª del Capítulo II (arts. 15-29), el art. 14 y la objeción de conciencia del art. 30. Los principios rectores del Capítulo III (arts. 39-52) solo pueden alegarse ante la jurisdicción ordinaria de acuerdo con las leyes que los desarrollen."
    },
    {
        id: 3,
        bloque: "Bloque 1 · Derecho Constitucional y Fuentes",
        titulo: "Órganos constitucionales: Corona, Cortes Generales, Gobierno y Poder Judicial",
        resumen: "Estructura básica de los poderes del Estado en la Constitución Española (Títulos II, III, IV y VI).",
        puntosClave: [
            "La Corona (Título II): el Rey es Jefe del Estado, símbolo de su unidad y permanencia; sus actos requieren refrendo (art. 64).",
            "Cortes Generales (Título III): bicamerales (Congreso de los Diputados y Senado), representan al pueblo español, ejercen la potestad legislativa y aprueban los Presupuestos.",
            "Gobierno (Título IV) y Poder Judicial (Título VI): el Gobierno dirige la política interior/exterior y la Administración; la justicia emana del pueblo y se administra por jueces y magistrados independientes."
        ],
        resumenAmpliado: "Recuerda que el Rey no tiene poder ejecutivo propio ni responsabilidad política; los actos del Rey son refrendados por el Presidente del Gobierno, los Ministros o, en su caso, el Presidente del Congreso."
    },
    {
        id: 4,
        bloque: "Bloque 1 · Derecho Constitucional y Fuentes",
        titulo: "Fuentes del Derecho Público: ley, reglamento y otras fuentes",
        resumen: "Jerarquía normativa (art. 9.3 CE y art. 1 del Código Civil), leyes orgánicas y ordinarias, normas con rango de ley y potestad reglamentaria.",
        puntosClave: [
            "Ley orgánica (art. 81 CE): materias de derechos fundamentales y libertades públicas, aprobación de Estatutos de Autonomía, régimen electoral general y demás previstas; exige mayoría absoluta del Congreso en votación final sobre el conjunto.",
            "Decreto-ley (art. 86 CE): extraordinaria y urgente necesidad; convalidación o derogación por el Congreso en 30 días; no puede afectar a ordenamiento de instituciones básicas del Estado, derechos/deberes/libertades Título I, régimen CCAA ni Derecho electoral general.",
            "Decreto legislativo (arts. 82-85 CE): legislación delegada por las Cortes en el Gobierno (ley de bases para textos articulados o ley ordinaria para textos refundidos); los reglamentos tienen rango inferior a la ley."
        ],
        resumenAmpliado: "Pregunta clásica de test: el decreto-ley lo dicta el Gobierno por extraordinaria y urgente necesidad y lo convalida o deroga el Congreso de los Diputados en un plazo de 30 días, sin tramitación como proyecto de ley salvo que se acuerde tramitarlo como proyecto de ley de urgencia."
    },
    {
        id: 5,
        bloque: "Bloque 2 · Procedimiento y Protección de Datos",
        titulo: "Ley 39/2015 del Procedimiento Administrativo Común: principios, interesados y derechos",
        resumen: "Ámbito de aplicación, capacidad de obrar, concepto de interesado, identificación/firma y derechos de las personas.",
        puntosClave: [
            "Capacidad de obrar ante las Administraciones: personas con capacidad de obrar conforme a Derecho y menores de edad en los supuestos permitidos por la ley.",
            "Interesados (art. 4): quienes promuevan como titulares de derechos/intereses legítimos, los que sin haber iniciado el procedimiento tengan derechos que puedan resultar afectados, y los de intereses legítimos afectados que se personen antes de resolución.",
            "Derechos de las personas (art. 13) y de los interesados en el procedimiento (art. 53): conocer estado del procedimiento, identificar autoridades y personal, no aportar documentos ya en poder de la Administración, etc."
        ],
        resumenAmpliado: "Distinción clave de la Ley 39/2015: los derechos del artículo 13 corresponden a todas las personas en sus relaciones con las Administraciones Públicas, mientras que el artículo 53 concreta los derechos específicos de quienes tienen la condición de interesado en un procedimiento en curso."
    },
    {
        id: 6,
        bloque: "Bloque 2 · Procedimiento y Protección de Datos",
        titulo: "El procedimiento administrativo: concepto, garantías y fases",
        resumen: "Iniciación (de oficio o a solicitud), ordenación, instrucción (alegaciones, informes, prueba, audiencia) y terminación (resolución, desistimiento, caducidad, silencio).",
        puntosClave: [
            "Iniciación: de oficio (acuerdo del órgano competente, por propia iniciativa, orden superior, petición razonada o denuncia) o a solicitud del interesado.",
            "Ordenación e instrucción: impulso de oficio y de acuerdo con el criterio de celeridad; trámite de audiencia inmediatamente anterior a la redacción de la propuesta de resolución (salvo excepciones tasadas).",
            "Terminación: resolución expresa, desistimiento, renuncia al derecho, declaración de caducidad y silencio administrativo (regla general estimatoria en procedimientos iniciados a solicitud, con excepciones legales)."
        ],
        resumenAmpliado: "No confundas caducidad con prescripción: la caducidad afecta al procedimiento (por paralización imputable al interesado o vencimiento del plazo máximo en procedimientos de oficio susceptibles de producir efectos desfavorables/de gravamen), mientras que la prescripción extingue acciones o derechos."
    },
    {
        id: 7,
        bloque: "Bloque 2 · Procedimiento y Protección de Datos",
        titulo: "Revisión de actos administrativos, recursos y jurisdicción contencioso-administrativa",
        resumen: "Nulidad de pleno derecho (art. 47) y anulabilidad (art. 48), revisión de oficio, recursos de alzada y reposición y control judicial.",
        puntosClave: [
            "Actos nulos de pleno derecho (art. 47.1 Ley 39/2015): lesionen derechos y libertades susceptibles de amparo, dictados por órgano manifiestamente incompetente por materia o territorio, contenido imposible, constitutivos de infracción penal, etc.",
            "Recurso de alzada (arts. 121-122): contra resoluciones y actos de trámite cualificados que no agotan la vía administrativa; plazo de 1 mes si el acto es expreso (3 meses para resolver).",
            "Recurso potestativo de reposición (arts. 123-124): contra actos que agotan la vía administrativa, ante el mismo órgano que los dictó (1 mes si es expreso), o bien acudir directamente a la jurisdicción contencioso-administrativa."
        ],
        resumenAmpliado: "Recuerda que la nulidad de pleno derecho es imprescriptible y de orden público, mientras que los actos que incurran en cualquier infracción del ordenamiento distinta de la nulidad son anulables y se convalidan si no se impugnan en plazo."
    },
    {
        id: 8,
        bloque: "Bloque 2 · Procedimiento y Protección de Datos",
        titulo: "Ley Orgánica 3/2018 de Protección de Datos Personales y Garantía de los Derechos Digitales",
        resumen: "Adecuación al RGPD, principios de tratamiento, legitimación, derechos ARSOPOL (acceso, rectificación, supresión, limitación, portabilidad, oposición) y derechos digitales.",
        puntosClave: [
            "Principios clave: licitud, lealtad y transparencia, limitación de la finalidad, minimización de datos, exactitud, limitación del plazo de conservación, integridad y confidencialidad.",
            "Derechos de las personas (arts. 12 a 18): acceso, rectificación, supresión ('derecho al olvido'), limitación del tratamiento, portabilidad y oposición.",
            "Garantía de los derechos digitales (Título X): neutralidad de internet, acceso universal, seguridad digital, derecho a la desconexión digital y testamento digital."
        ],
        resumenAmpliado: "En puestos de atención, registro o apoyo en una institución pública, el deber de confidencialidad y el principio de minimización de datos son esenciales: solo deben tratarse o facilitarse los datos estrictamente necesarios y a quienes estén habilitados."
    },
    {
        id: 9,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "El Estatuto de Autonomía de Castilla y León: caracteres e instituciones básicas",
        resumen: "Norma institucional básica de la Comunidad (Ley Orgánica 14/2007, de reforma del Estatuto de Autonomía de Castilla y León), identidad, competencias y organización.",
        puntosClave: [
            "Castilla y León se constituye en Comunidad Autónoma de acuerdo con la Constitución y su Estatuto de Autonomía.",
            "Instituciones básicas (art. 19): las Cortes de Castilla y León, la Junta de Castilla y León y el Presidente de la Junta.",
            "Otras instituciones propias previstas en el Estatuto: el Procurador del Común y el Consejo de Cuentas (además del Consejo Consultivo)."
        ],
        resumenAmpliado: "El Estatuto de Autonomía es aprobado mediante ley orgánica (art. 81 y Título VIII CE) y constituye la norma institucional básica de la Comunidad Autónoma, subordinada a la Constitución."
    },
    {
        id: 10,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "El Gobierno de la Comunidad: la Junta de Castilla y León, el Presidente y los Consejeros",
        resumen: "Naturaleza y funciones ejecutivas y administrativas de la Junta, elección y atribuciones del Presidente y composición por Consejerías.",
        puntosClave: [
            "La Junta de Castilla y León es el órgano colegiado de gobierno y administración de la Comunidad.",
            "El Presidente de la Junta dirige y coordina la acción de la Junta, ostenta la más alta representación de la Comunidad y la ordinaria del Estado en ella, y es elegido por las Cortes entre sus miembros.",
            "Los Consejeros son nombrados y separados por el Presidente de la Junta y dirigen sus respectivas Consejerías."
        ],
        resumenAmpliado: "La Junta ejerce la función ejecutiva y la potestad reglamentaria de acuerdo con la Constitución, el Estatuto y las leyes, y responde políticamente ante las Cortes de Castilla y León."
    },
    {
        id: 11,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "Las Cortes de Castilla y León: elección, composición, funciones, Procuradores y Grupos",
        resumen: "Representación del pueblo castellano y leonés, mandato parlamentario, prerrogativas de los Procuradores y constitución de Grupos Parlamentarios.",
        puntosClave: [
            "Las Cortes de Castilla y León representan al pueblo de la Comunidad y se eligen por sufragio universal, libre, igual, directo y secreto por un periodo de cuatro años.",
            "Funciones esenciales: potestad legislativa, aprobación de los Presupuestos de la Comunidad, impulso y control de la acción de la Junta, y elección del Presidente de la Junta.",
            "Estatuto de los Procuradores (inviolabilidad, inmunidad en los términos estatutarios, derechos y deberes) y Grupos Parlamentarios."
        ],
        resumenAmpliado: "Los Procuradores gozan de inviolabilidad por las opiniones manifestadas en el ejercicio de sus funciones y por los votos emitidos en el ámbito de su actividad parlamentaria."
    },
    {
        id: 12,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "El Reglamento de las Cortes de Castilla y León: estructura, aprobación y reforma",
        resumen: "Autonomía reglamentaria de la Cámara, organización del texto reglamentario y requisitos para su reforma.",
        puntosClave: [
            "En virtud de su autonomía organizativa y funcional, las Cortes aprueban y reforman su propio Reglamento.",
            "Estructura sistemática: regula la organización de la Cámara, el estatuto de los Procuradores, los grupos parlamentarios, el funcionamiento de los órganos y los procedimientos legislativos y de control.",
            "La reforma del Reglamento sigue un procedimiento análogo al legislativo, requiriendo votación final de conjunto."
        ],
        resumenAmpliado: "Conocer la estructura del Reglamento ayuda a situar dónde se regulan los órganos rectores, el régimen de sesiones, las votaciones, el procedimiento legislativo y los instrumentos de control."
    },
    {
        id: 13,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "El Pleno, las Comisiones parlamentarias y la Diputación Permanente",
        resumen: "Órganos de funcionamiento y decisión de la Cámara: Pleno, Comisiones (permanentes legislativas y no legislativas, y no permanentes) y Diputación Permanente.",
        puntosClave: [
            "El Pleno es la reunión de todos los miembros de la Cámara, debidamente convocados, para debatir y acordar asuntos de máxima relevancia.",
            "Las Comisiones estudian y dictaminan iniciativas y realizan tareas de control e impulso en su ámbito material.",
            "La Diputación Permanente vela por los poderes de la Cámara cuando esta no está reunida (entre periodos de sesiones o tras disolución/expiración del mandato)."
        ],
        resumenAmpliado: "La Diputación Permanente garantiza la continuidad institucional de la función parlamentaria en los momentos en que el Pleno no está en sesión ordinaria."
    },
    {
        id: 14,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "Los órganos rectores de las Cortes: el Presidente, la Mesa y la Junta de Portavoces",
        resumen: "Dirección, administración interna, calificación de escritos y fijación del orden del día y acuerdos políticos de la Cámara.",
        puntosClave: [
            "El Presidente de las Cortes ostenta la representación de la Cámara, convoca y preside el Pleno y la Junta de Portavoces, dirige los debates y vela por el orden.",
            "La Mesa es el órgano rector y de gobierno interior de la Cámara, encargado de la calificación y admisión a trámite de escritos y documentos, programación del trabajo y administración interna.",
            "La Junta de Portavoces participa en la fijación del orden del día y adopta acuerdos (en muchos supuestos con criterio de voto ponderado)."
        ],
        resumenAmpliado: "Es muy habitual que los tests distingan entre la Mesa (órgano rector y administrativo/calificador) y la Junta de Portavoces (órgano de coordinación de los grupos parlamentarios y orden del día)."
    },
    {
        id: 15,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "La legislatura, sesión constitutiva, disolución, periodos de sesiones, debates y votaciones",
        resumen: "Tiempos parlamentarios, inicio de legislatura, periodos ordinarios y extraordinarios de sesiones, turnos de debate y clases de votación.",
        puntosClave: [
            "La legislatura dura cuatro años, salvo disolución anticipada en los casos previstos; tras las elecciones se celebra la sesión constitutiva.",
            "Periodos de sesiones ordinarios y sesiones extraordinarias convocadas según el Reglamento.",
            "Debates y votaciones: asentimiento, ordinaria, pública por llamamiento o secreta (por papeletas o procedimiento electrónico)."
        ],
        resumenAmpliado: "Recuerda las modalidades básicas de votación parlamentaria (asentimiento, ordinaria, pública por llamamiento y secreta) y la regla general de quórum y mayorías según lo dispuesto en el Estatuto y el Reglamento."
    },
    {
        id: 16,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "La investidura del Presidente de la Junta, la moción de censura y la cuestión de confianza",
        resumen: "Relaciones de confianza parlamentaria entre las Cortes de Castilla y León y el Presidente de la Junta.",
        puntosClave: [
            "Investidura: el Presidente de la Junta es elegido por las Cortes de entre sus miembros y nombrado por el Rey.",
            "Moción de censura: exige la propuesta de una mayoría de Procuradores, debe incluir un candidato alternativo a la Presidencia y requiere mayoría absoluta para prosperar.",
            "Cuestión de confianza: la plantea el Presidente de la Junta ante las Cortes sobre su programa o una declaración de política general, requiriendo mayoría simple para obtener la confianza."
        ],
        resumenAmpliado: "Dato clave de examen: la moción de censura es constructiva (lleva candidato alternativo) y exige mayoría absoluta, mientras que la cuestión de confianza la plantea el Presidente de la Junta y basta la mayoría simple."
    },
    {
        id: 17,
        bloque: "Bloque 3 · Estatuto, Junta y Cortes de CyL",
        titulo: "La función de control de las Cortes: preguntas, interpelaciones, PNL, comparecencias y peticiones",
        resumen: "Instrumentos parlamentarios de información, impulso y control sobre la Junta de Castilla y León.",
        puntosClave: [
            "Preguntas: para respuesta oral (en Pleno o Comisión) o por escrito, sobre cuestiones concretas.",
            "Interpelaciones: versan sobre los motivos o propósitos de la política del Ejecutivo en cuestiones de interés general y pueden dar lugar a mociones.",
            "Proposiciones no de ley (PNL), comparecencias de autoridades/cargos y peticiones de documentación o información."
        ],
        resumenAmpliado: "Mientras la pregunta suele recabar un dato o respuesta puntual, la interpelación trata sobre motivos o propósitos de la política general de la Junta o de una Consejería."
    },
    {
        id: 18,
        bloque: "Bloque 4 · Personal, Protocolo y PRL Ujier",
        titulo: "La organización administrativa de las Cortes: Cuerpos y Escalas, Secretaría General y servicios",
        resumen: "Estructura administrativa de apoyo a la actividad parlamentaria y régimen de Cuerpos y Escalas al servicio de la Cámara.",
        puntosClave: [
            "Las Cortes de Castilla y León cuentan con una organización administrativa propia para prestar apoyo técnico, jurídico, económico, documental, de seguridad y de servicios generales.",
            "La Secretaría General desempeña funciones de dirección administrativa y asistencia técnico-jurídica y organizativa bajo la dependencia de los órganos rectores.",
            "El personal se integra en los Cuerpos y Escalas propios de las Cortes de Castilla y León, entre ellos el Cuerpo Subalterno / de Ujieres."
        ],
        resumenAmpliado: "El personal al servicio de las Cortes facilita que el Pleno, las Comisiones, los Grupos Parlamentarios y los servicios de la Cámara funcionen con agilidad, orden y seguridad."
    },
    {
        id: 19,
        bloque: "Bloque 4 · Personal, Protocolo y PRL Ujier",
        titulo: "El Estatuto de Personal de las Cortes de Castilla y León",
        resumen: "Clases de personal, derechos y deberes, régimen retributivo, provisión y representación del personal (Junta de Personal).",
        puntosClave: [
            "El Estatuto de Personal de las Cortes de Castilla y León regula el régimen jurídico del personal al servicio de la Cámara.",
            "Comprende clases de personal (funcionarios de la Cámara, eventuales, etc.), acceso, carrera, situaciones, derechos y deberes y régimen disciplinario.",
            "La Junta de Personal es el órgano representativo de los funcionarios para la defensa y promoción de sus intereses laborales y profesionales."
        ],
        resumenAmpliado: "En los temas específicos de la Cámara conviene repasar las particularidades del Estatuto de Personal de las Cortes de Castilla y León frente al régimen general administrativo."
    },
    {
        id: 20,
        bloque: "Bloque 4 · Personal, Protocolo y PRL Ujier",
        titulo: "Régimen de precedencias (RD 2099/1983) y uso de la bandera de España (Ley 39/1981)",
        resumen: "Ordenamiento general de precedencias del Estado y reglas de colocación y uso de la enseña nacional en edificios y actos oficiales.",
        puntosClave: [
            "Real Decreto 2099/1983, de 4 de agosto, por el que se aprueba el Ordenamiento General de Precedencias en el Estado.",
            "Ley 39/1981, de 28 de octubre, por la que se regula el uso de la bandera de España y el de otras banderas y enseñas.",
            "La bandera de España debe ondear en el exterior y ocupar el lugar principal en el interior de todos los edificios y establecimientos de las Administraciones públicas."
        ],
        resumenAmpliado: "En preguntas de protocolo y banderas suelen comprobar si recuerdas qué norma regula las precedencias generales del Estado (RD 2099/1983) y cuál el uso de la bandera de España (Ley 39/1981), así como la regla de lugar preeminente y imparidad cuando concurren varias banderas."
    },
    {
        id: 21,
        bloque: "Bloque 4 · Personal, Protocolo y PRL Ujier",
        titulo: "Los símbolos de Castilla y León en el Estatuto de Autonomía y en el Decreto 104/1983",
        resumen: "Blasón, bandera y pendón de Castilla y León, su regulación estatutaria y desarrollo reglamentario.",
        puntosClave: [
            "El Estatuto de Autonomía recoge los símbolos de Castilla y León y remite a su regulación.",
            "Decreto 104/1983, de 29 de septiembre, por el que se regula el uso de la bandera y el pendón de Castilla y León y del blasón.",
            "El blasón cuartelado combina los castillos (Castilla) y los leones (León); es muy importante conocer las reglas sobre el pendón de Castilla y León y su colocación respecto a la bandera de España."
        ],
        resumenAmpliado: "Este tema es muy específico de Castilla y León: presta atención a las denominaciones y usos del blasón, la bandera y el pendón según el Estatuto de Autonomía y el Decreto 104/1983."
    },
    {
        id: 22,
        bloque: "Bloque 4 · Personal, Protocolo y PRL Ujier",
        titulo: "Prevención de riesgos laborales para el personal del Cuerpo Subalterno (Ujieres)",
        resumen: "Riesgos ergonómicos, posturales, organizativos y psicosociales propios de ujieres y medidas preventivas en la Cámara.",
        puntosClave: [
            "Posturas y desplazamientos: bipedestación prolongada, postura sentada mantenida, alternancia postural y ejercicios preventivos.",
            "Manipulación de cargas y equipos: movimientos repetitivos, uso de carros/medios mecánicos, pantallas de visualización de datos (PVD) y orden en zonas de paso.",
            "Riesgos psicosociales y seguridad: carga mental, atención al público, prevención de violencia laboral, acoso sexual/por razón de sexo y protocolos de emergencia."
        ],
        resumenAmpliado: "Este tema conecta directamente con el día a día del ujier: evitar giros con carga, alternar posturas si se está de pie o sentado mucho tiempo, mantener libres los pasillos y escaleras, actuar con protocolo ante emergencias y conocer la prevención frente a cualquier forma de violencia o acoso."
    }
];

const QUESTIONS_DB = [
    {
        tema: 1,
        pregunta: "¿Qué mayoría exige el artículo 168 de la Constitución Española para aprobar una reforma constitucional que afecte al Título Preliminar o al Capítulo II, Sección 1.ª del Título I?",
        opciones: [
            "Mayoría de dos tercios de cada Cámara, disolución inmediata de las Cortes, nuevas Cortes electas que ratifiquen por dos tercios y referéndum",
            "Mayoría absoluta del Congreso y mayoría simple del Senado sin referéndum",
            "Mayoría de tres quintos de cada Cámara en segunda votación",
            "Únicamente decreto del Gobierno convalidado por el Senado"
        ],
        correcta: 0,
        explicacion: "El procedimiento agravado del art. 168 CE exige aprobación por mayoría de dos tercios de cada Cámara, disolución de las Cortes, ratificación por dos tercios de las nuevas Cámaras y sometimiento a referéndum."
    },
    {
        tema: 1,
        pregunta: "¿Cuándo no puede iniciarse una reforma constitucional según el artículo 169 de la Constitución Española?",
        opciones: [
            "En tiempo de guerra o de vigencia de alguno de los estados previstos en el artículo 116 (alarma, excepción o sitio)",
            "Durante los meses de julio y agosto",
            "En el primer año de cada legislatura",
            "Cuando exista una proposición de ley en trámite en el Senado"
        ],
        correcta: 0,
        explicacion: "El artículo 169 CE prohíbe iniciar la reforma constitucional en tiempo de guerra o de vigencia de los estados de alarma, excepción o sitio del artículo 116."
    },
    {
        tema: 2,
        pregunta: "¿Cómo se designan los doce miembros del Tribunal Constitucional según el artículo 159 de la Constitución Española?",
        opciones: [
            "4 a propuesta del Congreso por mayoría de tres quintos, 4 a propuesta del Senado por igual mayoría, 2 a propuesta del Gobierno y 2 a propuesta del Consejo General del Poder Judicial",
            "6 por el Congreso y 6 por el Senado por mayoría simple",
            "12 nombrados libremente por el Presidente del Gobierno",
            "4 por el Congreso, 4 por el Gobierno y 4 por las Comunidades Autónomas"
        ],
        correcta: 0,
        explicacion: "El artículo 159.1 CE fija la composición de 12 miembros: 4 a propuesta del Congreso (3/5), 4 del Senado (3/5), 2 del Gobierno y 2 del CGPJ."
    },
    {
        tema: 2,
        pregunta: "¿Qué figura regula el artículo 54 de la Constitución Española como alto comisionado de las Cortes Generales?",
        opciones: [
            "El Defensor del Pueblo",
            "El Presidente del Tribunal Supremo",
            "El Interventor General del Estado",
            "El Fiscal General del Estado"
        ],
        correcta: 0,
        explicacion: "El artículo 54 CE define al Defensor del Pueblo como alto comisionado de las Cortes Generales, designado por estas para la defensa de los derechos comprendidos en el Título I."
    },
    {
        tema: 3,
        pregunta: "¿Qué requisito exige el artículo 64 de la Constitución Española para la validez de los actos del Rey?",
        opciones: [
            "El refrendo, realizado con carácter general por el Presidente del Gobierno o por los Ministros competentes",
            "La publicación previa en dos diarios de tirada nacional",
            "La aprobación expresa del Consejo de Estado en todo caso",
            "La firma del Defensor del Pueblo"
        ],
        correcta: 0,
        explicacion: "Los actos del Rey estarán refrendados por el Presidente del Gobierno y, en su caso, por los Ministros competentes (salvo las excepciones constitucionales, como el nombramiento y relevo de miembros civiles y militares de su Casa)."
    },
    {
        tema: 3,
        pregunta: "¿Qué dos Cámaras integran las Cortes Generales según la Constitución Española?",
        opciones: [
            "El Congreso de los Diputados y el Senado",
            "El Congreso de los Diputados y el Consejo de Estado",
            "El Senado y el Tribunal de Cuentas",
            "El Congreso y las Asambleas Legislativas autonómicas"
        ],
        correcta: 0,
        explicacion: "Las Cortes Generales son bicamerales y están formadas por el Congreso de los Diputados y el Senado (art. 66 CE)."
    },
    {
        tema: 4,
        pregunta: "En caso de extraordinaria y urgente necesidad, ¿qué norma provisional puede dictar el Gobierno según el artículo 86 de la Constitución Española?",
        opciones: [
            "Un Decreto-ley, que deberá ser sometido a debate y votación de totalidad al Congreso en el plazo de los treinta días siguientes a su promulgación",
            "Una Ley orgánica sin intervención de las Cortes",
            "Un Reglamento autónomo con rango superior a la ley",
            "Una Ley de bases"
        ],
        correcta: 0,
        explicacion: "El artículo 86 CE regula el Decreto-ley, que debe ser convalidado o derogado por el Congreso de los Diputados en un plazo de 30 días."
    },
    {
        tema: 4,
        pregunta: "¿Qué mayoría exige el artículo 81.2 de la Constitución Española para la aprobación, modificación o derogación de las leyes orgánicas?",
        opciones: [
            "Mayoría absoluta del Congreso en una votación final sobre el conjunto del proyecto",
            "Mayoría simple en cada artículo por separado",
            "Mayoría de dos tercios del Senado exclusivamente",
            "Unanimidad de los grupos parlamentarios"
        ],
        correcta: 0,
        explicacion: "Las leyes orgánicas exigen mayoría absoluta del Congreso en una votación final sobre el conjunto del proyecto (art. 81.2 CE)."
    },
    {
        tema: 5,
        pregunta: "Según la Ley 39/2015, ¿quiénes se consideran interesados en el procedimiento administrativo?",
        opciones: [
            "Quienes lo promuevan como titulares de derechos o intereses legítimos, los que sin haberlo iniciado tengan derechos que puedan resultar afectados por la decisión, y aquellos cuyos intereses legítimos puedan resultar afectados y se personen antes de que recaiga resolución",
            "Únicamente quienes presenten alegaciones después de la resolución",
            "Solo las personas jurídicas de derecho privado",
            "Cualquier ciudadano que lea el tablón de anuncios"
        ],
        correcta: 0,
        explicacion: "El artículo 4 de la Ley 39/2015 recoge estos tres supuestos de condición de interesado."
    },
    {
        tema: 5,
        pregunta: "¿Cuál de los siguientes es un derecho de las personas en sus relaciones con las Administraciones Públicas según el artículo 13 de la Ley 39/2015?",
        opciones: [
            "A ser tratados con respeto y deferencia por las autoridades y empleados públicos, que habrán de facilitarles el ejercicio de sus derechos y el cumplimiento de sus obligaciones",
            "A obtener copias de expedientes ajenos sin límite",
            "A no aportar datos aunque la ley exija acreditarlos en todo caso",
            "A prorrogar indefinidamente cualquier plazo legal"
        ],
        correcta: 0,
        explicacion: "El artículo 13.d) de la Ley 39/2015 reconoce expresamente el derecho a ser tratados con respeto y deferencia por autoridades y empleados públicos."
    },
    {
        tema: 6,
        pregunta: "¿Cuáles son las formas de iniciación del procedimiento administrativo según la Ley 39/2015?",
        opciones: [
            "De oficio o a solicitud de persona interesada",
            "Únicamente a instancia de parte",
            "Solo mediante denuncia ante la autoridad judicial",
            "Por acuerdo de la Junta de Portavoces"
        ],
        correcta: 0,
        explicacion: "El artículo 54 de la Ley 39/2015 establece que los procedimientos administrativos podrán iniciarse de oficio o a solicitud de persona interesada."
    },
    {
        tema: 6,
        pregunta: "¿Cuándo debe realizarse, con carácter general, el trámite de audiencia a los interesados en la instrucción del procedimiento?",
        opciones: [
            "Instruido el procedimiento, e inmediatamente antes de redactar la propuesta de resolución",
            "Antes de iniciar el expediente",
            "Después de que la resolución haya ganado firmeza judicial",
            "Únicamente si lo solicita el órgano instructor sin que exista perjuicio"
        ],
        correcta: 0,
        explicacion: "El artículo 82 de la Ley 39/2015 dispone que, instruidos los procedimientos e inmediatamente antes de redactar la propuesta de resolución, se pondrán de manifiesto a los interesados."
    },
    {
        tema: 7,
        pregunta: "¿Cuál es el plazo para interponer el recurso de alzada si el acto administrativo fuera expreso según la Ley 39/2015?",
        opciones: [
            "Un mes",
            "Diez días hábiles",
            "Seis meses",
            "Un año"
        ],
        correcta: 0,
        explicacion: "El artículo 122.1 de la Ley 39/2015 fija el plazo de un mes para la interposición del recurso de alzada si el acto fuera expreso."
    },
    {
        tema: 7,
        pregunta: "Contra los actos administrativos que agotan la vía administrativa, ¿qué recurso puede interponerse potestativamente ante el mismo órgano que los hubiera dictado?",
        opciones: [
            "El recurso potestativo de reposición",
            "El recurso extraordinario de revisión ante el Defensor del Pueblo",
            "El recurso de casación autonómico",
            "Ningún recurso administrativo"
        ],
        correcta: 0,
        explicacion: "El artículo 123.1 de la Ley 39/2015 prevé que los actos administrativos que pongan fin a la vía administrativa podrán ser recurridos potestativamente en reposición ante el mismo órgano."
    },
    {
        tema: 8,
        pregunta: "¿Cuál de los siguientes es un derecho reconocido en la Ley Orgánica 3/2018 y el RGPD en materia de protección de datos personales?",
        opciones: [
            "Los derechos de acceso, rectificación, supresión, limitación del tratamiento, portabilidad y oposición",
            "El derecho a publicar datos sensibles de terceros sin base legal",
            "El derecho a impedir cualquier inspección de la autoridad de control",
            "El derecho a conservar datos personales sin límite aunque haya cesado su finalidad"
        ],
        correcta: 0,
        explicacion: "Los artículos 12 a 18 de la LOPDGDD regulan el ejercicio de los derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición."
    },
    {
        tema: 8,
        pregunta: "En el ámbito de la garantía de los derechos digitales de la LOPDGDD, ¿qué figura o ámbito se aborda?",
        opciones: [
            "Entre otros, la neutralidad de internet, el acceso universal, la desconexión digital y el testamento digital",
            "La supresión de la protección de datos en archivos públicos",
            "La sustitución del Código Civil en materia sucesoria",
            "La eliminación del deber de confidencialidad"
        ],
        correcta: 0,
        explicacion: "El Título X de la LOPDGDD regula la garantía de los derechos digitales, incluyendo aspectos como la desconexión digital, la neutralidad de internet y el testamento digital."
    },
    {
        tema: 9,
        pregunta: "¿Cuáles son las instituciones básicas de la Comunidad Autónoma de Castilla y León según el Estatuto de Autonomía?",
        opciones: [
            "Las Cortes de Castilla y León, la Junta de Castilla y León y el Presidente de la Junta",
            "Las Cortes de Castilla y León, el Senado y el Consejo de Gobierno",
            "La Junta de Castilla y León, las Diputaciones y el Tribunal Superior",
            "El Presidente de la Junta, los Alcaldes y el Procurador del Común"
        ],
        correcta: 0,
        explicacion: "El Estatuto de Autonomía de Castilla y León establece como instituciones básicas a las Cortes de Castilla y León, la Junta y el Presidente de la Junta."
    },
    {
        tema: 9,
        pregunta: "¿Qué norma es la institucional básica de la Comunidad Autónoma de Castilla y León?",
        opciones: [
            "Su Estatuto de Autonomía",
            "Un decreto de alcaldía",
            "La Ley de Enjuiciamiento Civil",
            "Un reglamento interno de cada Consejería"
        ],
        correcta: 0,
        explicacion: "Conforme al artículo 147 de la Constitución Española y al propio Estatuto, el Estatuto de Autonomía es la norma institucional básica de la Comunidad Autónoma."
    },
    {
        tema: 10,
        pregunta: "¿A quién corresponde nombrar y separar a los Consejeros de la Junta de Castilla y León?",
        opciones: [
            "Al Presidente de la Junta de Castilla y León",
            "Al Presidente del Gobierno de España",
            "A la Junta de Portavoces en votación secreta",
            "Al Consejo de Cuentas"
        ],
        correcta: 0,
        explicacion: "El Presidente de la Junta dirige la acción de gobierno y nombra y separa a los Consejeros que integran la Junta de Castilla y León."
    },
    {
        tema: 10,
        pregunta: "¿Cuál es la naturaleza de la Junta de Castilla y León dentro de las instituciones autonómicas?",
        opciones: [
            "Es el órgano colegiado de gobierno y administración de la Comunidad Autónoma, que ejerce la función ejecutiva y la potestad reglamentaria",
            "Es un órgano estrictamente jurisdiccional",
            "Es una comisión legislativa permanente de las Cortes",
            "Es un órgano consultivo sin potestad reglamentaria"
        ],
        correcta: 0,
        explicacion: "La Junta de Castilla y León es el órgano colegiado de gobierno y administración y ejerce la función ejecutiva y la potestad reglamentaria."
    },
    {
        tema: 11,
        pregunta: "¿Qué función ejercen las Cortes de Castilla y León respecto a los Presupuestos de la Comunidad?",
        opciones: [
            "Su aprobación",
            "Ninguna, corresponden en exclusiva al Ministerio de Hacienda",
            "Únicamente su emisión en borrador",
            "Su fiscalización judicial"
        ],
        correcta: 0,
        explicacion: "Corresponde a las Cortes de Castilla y León ejercer la potestad legislativa, aprobar los Presupuestos de la Comunidad e impulsar y controlar la acción de la Junta."
    },
    {
        tema: 11,
        pregunta: "¿Qué prerrogativa protege a los Procuradores por las opiniones manifestadas en el ejercicio de sus funciones y por los votos emitidos?",
        opciones: [
            "La inviolabilidad",
            "La cosa juzgada",
            "La prescripción adquisitiva",
            "La delegación de firma"
        ],
        correcta: 0,
        explicacion: "La inviolabilidad protege a los parlamentarios por las opiniones expresadas y votos emitidos en el ejercicio de sus funciones."
    },
    {
        tema: 12,
        pregunta: "¿Qué norma regula la organización y funcionamiento interno de las Cortes de Castilla y León en desarrollo del Estatuto?",
        opciones: [
            "El Reglamento de las Cortes de Castilla y León",
            "El Reglamento General de Circulación",
            "La Ley de Contratos del Sector Público",
            "El Estatuto de los Trabajadores"
        ],
        correcta: 0,
        explicacion: "Las Cortes de Castilla y León aprueban y reforman su propio Reglamento en ejercicio de su autonomía organizativa y funcional."
    },
    {
        tema: 12,
        pregunta: "¿Qué materias abarca habitualmente el Reglamento de una Cámara parlamentaria como las Cortes de Castilla y León?",
        opciones: [
            "Organización de la Cámara, estatuto de Procuradores y grupos parlamentarios, funcionamiento de órganos y procedimientos parlamentarios",
            "Regulación del impuesto de sucesiones y donaciones",
            "Normas de tráfico urbano en los municipios",
            "Procedimientos penales ante los juzgados"
        ],
        correcta: 0,
        explicacion: "El Reglamento parlamentario ordena la vida interna de la Cámara, sus órganos, los derechos y deberes de sus miembros y la tramitación de las iniciativas."
    },
    {
        tema: 13,
        pregunta: "¿Qué órgano vela por los poderes de las Cortes de Castilla y León cuando la Cámara no está reunida?",
        opciones: [
            "La Diputación Permanente",
            "La Junta Electoral Provincial",
            "La Intervención Delegada",
            "El Consejo de Dirección"
        ],
        correcta: 0,
        explicacion: "La Diputación Permanente vela por los poderes de la Cámara cuando esta no está reunida (fuera de los periodos de sesiones o tras la disolución/expiración del mandato)."
    },
    {
        tema: 13,
        pregunta: "¿Qué función desempeñan las Comisiones parlamentarias en las Cortes de Castilla y León?",
        opciones: [
            "Estudiar y dictaminar iniciativas y ejercer funciones de control e impulso en su ámbito correspondiente",
            "Sustituir al Tribunal Superior de Justicia",
            "Expedir títulos universitarios",
            "Administrar el presupuesto del Estado"
        ],
        correcta: 0,
        explicacion: "Las Comisiones realizan el trabajo especializado de estudio, dictamen y control/impulso dentro de las competencias asignadas."
    },
    {
        tema: 14,
        pregunta: "¿Cuál de los siguientes es un órgano rector de las Cortes de Castilla y León?",
        opciones: [
            "La Mesa de las Cortes",
            "El Consejo de Ministros",
            "La Diputación de Burgos",
            "El Juzgado de lo Contencioso-Administrativo"
        ],
        correcta: 0,
        explicacion: "La Presidencia, la Mesa y la Junta de Portavoces son los órganos rectores/de gobierno y coordinación de las Cortes de Castilla y León."
    },
    {
        tema: 14,
        pregunta: "¿A qué órgano corresponde, entre otras funciones, la calificación de los escritos y documentos de índole parlamentaria y la decisión sobre su admisibilidad?",
        opciones: [
            "A la Mesa de las Cortes",
            "A los ujieres de sala",
            "A la Policía Local",
            "Al Consejo Consultivo"
        ],
        correcta: 0,
        explicacion: "Corresponde a la Mesa la calificación y admisión a trámite de los escritos y documentos parlamentarios, así como la programación y gobierno interior."
    },
    {
        tema: 15,
        pregunta: "¿Cuál es la duración ordinaria de la legislatura de las Cortes de Castilla y León?",
        opciones: [
            "Cuatro años",
            "Dos años",
            "Seis años",
            "Cinco años"
        ],
        correcta: 0,
        explicacion: "Las Cortes de Castilla y León son elegidas por un periodo de cuatro años, salvo disolución anticipada en los supuestos previstos."
    },
    {
        tema: 15,
        pregunta: "¿Cuál de las siguientes es una modalidad de votación prevista en la práctica parlamentaria?",
        opciones: [
            "Votación por asentimiento, ordinaria, pública por llamamiento o secreta",
            "Votación por aclamación callejera sin cómputo",
            "Votación por sorteo de la lotería",
            "Votación delegada en cualquier ciudadano"
        ],
        correcta: 0,
        explicacion: "Las votaciones en la Cámara se realizan mediante los procedimientos reglamentarios: asentimiento, ordinaria, pública por llamamiento y secreta."
    },
    {
        tema: 16,
        pregunta: "¿Qué requisito indispensable debe cumplir una moción de censura contra el Presidente de la Junta?",
        opciones: [
            "Ser propuesta al menos por la mayoría de los miembros de la Cámara e incluir un candidato alternativo a la Presidencia",
            "Presentarse solo por un Procurador y sin candidato alternativo",
            "Aprobarse únicamente por mayoría simple",
            "Contar con el visto bueno previo del Senado"
        ],
        correcta: 0,
        explicacion: "La moción de censura debe ser propuesta por el número reglamentario/mayoría de Procuradores, incluir un candidato alternativo y alcanzar la mayoría absoluta."
    },
    {
        tema: 16,
        pregunta: "¿Qué mayoría se requiere para otorgar la confianza en una cuestión de confianza planteada por el Presidente de la Junta?",
        opciones: [
            "Mayoría simple",
            "Mayoría de cuatro quintos",
            "Mayoría absoluta en tres votaciones sucesivas",
            "Unanimidad de todos los grupos"
        ],
        correcta: 0,
        explicacion: "La confianza se entiende otorgada cuando obtenga el voto de la mayoría simple de los Procuradores."
    },
    {
        tema: 17,
        pregunta: "¿Cuál es la diferencia esencial entre una pregunta y una interpelación en el control parlamentario?",
        opciones: [
            "La pregunta suele recabar respuesta sobre un hecho, situación o información concreta, mientras la interpelación versa sobre los motivos o propósitos de la política del Ejecutivo en cuestiones de interés general",
            "La interpelación solo puede hacerse por escrito y nunca en sesión",
            "La pregunta exige siempre destituir a un Consejero",
            "No existe ninguna diferencia entre ambas figuras"
        ],
        correcta: 0,
        explicacion: "La interpelación trata sobre motivos o propósitos de la política de la Junta o de una Consejería y puede dar lugar a una moción; la pregunta se dirige a cuestiones concretas."
    },
    {
        tema: 17,
        pregunta: "¿Qué instrumento parlamentario permite recabar información o documentación de la Junta de Castilla y León?",
        opciones: [
            "Las peticiones de información o documentación y las comparecencias",
            "La interposición de un recurso de suplicación laboral",
            "La aprobación de un decreto de alcaldía",
            "La emisión de un exhorto judicial"
        ],
        correcta: 0,
        explicacion: "Las Cortes y los Procuradores pueden solicitar datos, informes o documentación y pedir comparecencias en el marco de su función de control."
    },
    {
        tema: 18,
        pregunta: "¿En qué cuerpo o escala se encuadran las funciones de portería, vigilancia de accesos, reparto interno, reprografía y apoyo en salas de la Cámara?",
        opciones: [
            "En el Cuerpo Subalterno / de Ujieres de las Cortes de Castilla y León",
            "En el Cuerpo de Letrados de las Cortes",
            "En la Carrera Judicial",
            "En el Cuerpo de Interventores del Estado"
        ],
        correcta: 0,
        explicacion: "Las tareas de apoyo en dependencias, control de accesos, reparto interno, reprografía y atención corresponden al Cuerpo Subalterno / de Ujieres."
    },
    {
        tema: 18,
        pregunta: "¿Qué función cumple la Secretaría General dentro de la organización administrativa de las Cortes?",
        opciones: [
            "La dirección administrativa y asistencia organizativa y técnico-jurídica bajo la dependencia de los órganos rectores",
            "La celebración de juicios civiles y penales",
            "La recaudación de impuestos estatales",
            "La designación de alcaldes"
        ],
        correcta: 0,
        explicacion: "La Secretaría General coordina los servicios administrativos y presta asistencia a los órganos de gobierno de la Cámara."
    },
    {
        tema: 19,
        pregunta: "¿Cuál es el órgano representativo de los funcionarios al servicio de las Cortes de Castilla y León?",
        opciones: [
            "La Junta de Personal",
            "El Tribunal de Cuentas",
            "La Junta Electoral Central",
            "El Consejo de Estado"
        ],
        correcta: 0,
        explicacion: "La Junta de Personal es el órgano representativo de los funcionarios para la defensa y promoción de sus intereses."
    },
    {
        tema: 19,
        pregunta: "¿Qué regula el Estatuto de Personal de las Cortes de Castilla y León?",
        opciones: [
            "El régimen jurídico del personal al servicio de la Cámara: clases de personal, selección, provisión, derechos, deberes, retribuciones y régimen disciplinario",
            "Las normas de circulación vial de Castilla y León",
            "Los aranceles notariales y registrales",
            "La legislación laboral de empresas privadas sin relación con la Cámara"
        ],
        correcta: 0,
        explicacion: "El Estatuto de Personal de las Cortes regula las condiciones estatutarias y organizativas del personal de la Cámara."
    },
    {
        tema: 20,
        pregunta: "¿Qué norma aprueba el Ordenamiento General de Precedencias en el Estado?",
        opciones: [
            "El Real Decreto 2099/1983, de 4 de agosto",
            "La Ley 39/1981, de 28 de octubre",
            "La Ley Orgánica 3/2018, de 5 de diciembre",
            "El Real Decreto 104/1983"
        ],
        correcta: 0,
        explicacion: "El Ordenamiento General de Precedencias en el Estado se regula por el Real Decreto 2099/1983, de 4 de agosto."
    },
    {
        tema: 20,
        pregunta: "¿Qué ley regula el uso de la bandera de España y el de otras banderas y enseñas?",
        opciones: [
            "La Ley 39/1981, de 28 de octubre",
            "La Ley 39/2015, de 1 de octubre",
            "El Real Decreto 2099/1983",
            "La Ley Orgánica 2/1979"
        ],
        correcta: 0,
        explicacion: "La Ley 39/1981, de 28 de octubre, regula el uso de la bandera de España y el de otras banderas y enseñas."
    },
    {
        tema: 21,
        pregunta: "¿Qué decreto regula el uso de la bandera y el pendón de Castilla y León y del blasón?",
        opciones: [
            "El Decreto 104/1983, de 29 de septiembre",
            "El Real Decreto 2099/1983, de 4 de agosto",
            "La Ley 39/1981, de 28 de octubre",
            "La Ley 31/1995, de Prevención de Riesgos Laborales"
        ],
        correcta: 0,
        explicacion: "El Decreto 104/1983, de 29 de septiembre, regula el uso de la bandera y el pendón de Castilla y León y del blasón."
    },
    {
        tema: 21,
        pregunta: "¿Dónde se recogen los símbolos de Castilla y León a nivel institucional básico?",
        opciones: [
            "En el Estatuto de Autonomía de Castilla y León, desarrollándose su uso en el Decreto 104/1983",
            "Exclusivamente en el Código Penal",
            "En una ordenanza municipal de tráfico",
            "En el Reglamento del Congreso de los Diputados"
        ],
        correcta: 0,
        explicacion: "El Estatuto de Autonomía recoge los símbolos de Castilla y León y el Decreto 104/1983 detalla las reglas sobre el blasón, la bandera y el pendón."
    },
    {
        tema: 22,
        pregunta: "En la prevención de riesgos laborales del personal de ujieres / subalternos, ¿qué pauta es correcta ante posturas estáticas prolongadas (de pie o sentado)?",
        opciones: [
            "Alternar posturas siempre que el servicio lo permita, mantener una higiene postural adecuada y realizar estiramientos o pausas preventivas",
            "Mantener la misma postura rígida durante toda la jornada sin moverse",
            "Evitar cualquier cambio de postura aunque aparezca fatiga muscular",
            "Sentarse siempre con el respaldo separado y las piernas cruzadas de forma forzada"
        ],
        correcta: 0,
        explicacion: "La alternancia postural, la ergonomía y las pausas/ejercicios preventivos reducen la fatiga musculoesquelética asociada a la bipedestación o sedestación prolongada."
    },
    {
        tema: 22,
        pregunta: "¿Qué aspecto psicosocial y preventivo se contempla en la información de riesgos laborales para el Cuerpo Subalterno?",
        opciones: [
            "La carga mental, la atención al público y la prevención frente a la violencia laboral, el acoso sexual y el acoso por razón de sexo",
            "Únicamente el manejo de maquinaria pesada de obra civil",
            "La exposición a radiaciones ionizantes hospitalarias",
            "La navegación marítima de altura"
        ],
        correcta: 0,
        explicacion: "El temario de riesgos laborales para ujieres incluye tanto aspectos físicos/ergonómicos como carga mental, atención al público y prevención de violencia y acoso."
    }
];
