/**
 * Asistente de Atención al Cliente - Campo Casi 116 Hectáreas Colonia
 * Motor determinista basado en reglas (Sin APIs de pago)
 * Soporta ES, EN, PT, ZH, JA, KO
 */

const FAQS = {
  "es": [
    {
      "wholeWords": true,
      "keywords": [
        "parque eolico",
        "parques eolicos",
        "energia eolica",
        "aerogenerador",
        "aerogeneradores",
        "molinos de viento",
        "+colonia",
        "colonia+",
        "mas colonia",
        "colonia plus",
        "viento"
      ],
      "response": "El campo de casi 116 ha en Tres Esquinas ofrece condiciones propicias para evaluar proyectos de energía eólica gracias a su relieve ondulado (CONEAT 5.02b), vientos laminares del corredor de Colonia (7 a 8,5 m/s) y sinergia estratégica con el polo de innovación y smart city +Colonia (en Colonia del Sacramento), para el suministro de energía limpia, acuerdos privados PPA y alimentación de data centers, además de la red de UTE. Es una oportunidad conceptual de estudio; no hay aerogeneradores instalados ni contratos vigentes.",
      "link": "eolic"
    },
    {
      "wholeWords": true,
      "keywords": [
        "ordenamiento territorial",
        "ley 18.308",
        "18 308",
        "18308",
        "pai",
        "recategorizar",
        "recategorizacion",
        "suelo suburbano",
        "suelo urbano",
        "retiro ribereno",
        "faja de amortiguacion"
      ],
      "response": "La Ley 18.308 distingue suelo rural, suburbano y urbano. El suelo rural productivo conserva sus usos y límites; dividir la superficie no habilita por sí solo viviendas o chacras residenciales. Los instrumentos territoriales y la modalidad de Programa de Actuación Integrada (PAI, art. 21 bis) deben evaluarse ante la Intendencia y la Junta Departamental de Colonia, según sus competencias. El PAI Abreviado exige el atributo de potencialmente transformable; el PAI Complementario puede aplicarse sin ese atributo y, en suelo rural sin él, requiere declaración de interés departamental. Esto no garantiza recategorización: no hay atributo, PAI ni permisos de desarrollo acreditados para el campo. También deben estudiarse inundabilidad, Código de Aguas y protección del monte ribereño del Arroyo Colla; el retiro aplicable exige definición técnica, sin asumir una franja uniforme para todo arroyo. Es potencial futuro; hoy sigue siendo suelo rural productivo.",
      "link": "subdivisionPlanning"
    },
    {
      "wholeWords": true,
      "keywords": [
        "fraccionamiento",
        "fraccionar",
        "fraccion",
        "fracciones",
        "loteo",
        "lotes",
        "cuantas casas",
        "cantidad de casas",
        "viviendas",
        "chacras",
        "chacra",
        "eco village",
        "barrio de campo",
        "macrochacras",
        "partir",
        "menos hectareas"
      ],
      "response": "Se estudia potencial a futuro, no un loteo aprobado ni un desarrollo urbano actual: hoy el campo es suelo rural productivo agrícola, ganadero, lechero y forestal. Las metas conceptuales son 22–32 chacras de 3–5 ha; 120–180 lotes de 2.500–5.000 m² con 40% de reserva común; u 8–12 macrochacras o campus de 8–15 ha. Los extremos de cantidad y tamaño no siempre pueden combinarse dentro del predio. El simulador usa 116 ha redondeadas, descuenta una reserva de 20–50% y divide el área disponible por el tamaño de lote, redondeando hacia abajo. La cifra de casas supone una por fracción solo para comparar: no acredita edificabilidad, venta parcial ni acceso al arroyo en cada lote. La cantidad viable depende de superficie catastral, mensura, caminos, relieve, inundabilidad, monte ribereño, usos admitidos y autorizaciones.",
      "link": "subdivision"
    },
    {
      "wholeWords": true,
      "keywords": [
        "colonia suiza",
        "nueva helvecia",
        "zona franca de colonia",
        "zona franca colonia",
        "zona franca punta pereira"
      ],
      "response": "Zona Franca de Colonia: En Colonia del Sacramento, un enclave de trayectoria industrial, comercial y logística vinculado al comercio internacional. Zona Franca Colonia Suiza · Nueva Helvecia: Situada en Nueva Helvecia, con actividades industriales, comerciales y de servicios y conexión con rutas nacionales y puertos de la región. Su denominación oficial es Zona Franca Colonia Suiza. Zona Franca Punta Pereira · Montes del Plata: Próximo a Conchillas, el complejo de celulosa y energía de Montes del Plata combina industria forestal y una terminal portuaria sobre el Río de la Plata. Estos enclaves aportan contexto regional para estudiar logística, servicios aduaneros y talento especializado. La cercanía no acredita convenios, acceso a sus infraestructuras ni extensión de su régimen al campo; los recorridos y las distancias deben evaluarse para cada proyecto.",
      "link": "freezones"
    },
    {
      "wholeWords": true,
      "keywords": [
        "zona franca",
        "zonas francas",
        "15921",
        "19566",
        "15 921",
        "19 566"
      ],
      "response": "La Ley 15.921, modificada por la Ley 19.566, permite que desarrolladores privados soliciten al Poder Ejecutivo la autorización para explotar una nueva zona franca privada, por intermedio del Ministerio de Economía y Finanzas (MEF / Dirección Nacional de Zonas Francas). El artículo 10 exige un proyecto de inversión que demuestre su viabilidad económica y los beneficios para el país. Un grupo inversor podría promover la solicitud, sujeta a requisitos técnicos, de inversión y empleo, permisos aplicables y evaluación estatal. La autorización es onerosa: prevé un pago o canon periódico acordado con el Estado. El predio de Paraje Tres Esquinas suma 115 hectáreas y fracciones, casi 116 hectáreas, con relieve suavemente ondulado y agua permanente del Arroyo Colla. Su territorio continuo ofrece una base para estudiar un proyecto; la aptitud topográfica, la disponibilidad de agua industrial, la infraestructura y los usos admitidos requieren estudios específicos. Es una oportunidad de evaluación y eventual presentación de una propuesta. No hay declaración ni autorización de zona franca acreditada para el predio. La compra, la superficie y la cercanía a otras zonas no garantizan aprobación, exoneraciones fiscales ni rendimientos futuros.",
      "link": "freezones"
    },
    {
      "wholeWords": true,
      "keywords": [
        "energia renovable",
        "energias renovables",
        "energia verde",
        "electricidad renovable",
        "matriz energetica",
        "100% renovable",
        "100 renovable",
        "zero carbon",
        "green energy",
        "ute",
        "subestacion",
        "parque solar",
        "energia solar"
      ],
      "response": "Uruguay generó 98% de su electricidad con fuentes renovables en 2025, según UTE, una ventaja para evaluar un campus de IA y centros de datos verdes en Colonia. La visión contempla estudiar una subestación y generación solar en sitio. La potencia disponible, la conexión con UTE, los contratos de suministro, la trazabilidad de energía y cualquier certificación 100% Green Energy o Zero Carbon requieren validación específica; no están acreditadas para el predio.",
      "link": "technologyEnergy"
    },
    {
      "wholeWords": true,
      "keywords": [
        "fibra optica",
        "fibra",
        "cable submarino",
        "cables submarinos",
        "tannat",
        "monet",
        "junior",
        "conectividad",
        "latencia",
        "latencias"
      ],
      "response": "La conectividad internacional de Uruguay mediante fibra submarina es un atractivo para estudiar un hub de IA. Tannat conecta Uruguay con Brasil y se interconecta con Monet hacia Estados Unidos. Junior enlaza Río de Janeiro y Santos, en Brasil; no tiene amarre en Uruguay. La conexión de fibra al predio, la diversidad de rutas, el ancho de banda y la latencia hacia Buenos Aires, San Pablo y Estados Unidos requieren un estudio y cotización: no hay un enlace dedicado ni latencias mínimas acreditadas para este campo.",
      "link": "technologyConnectivity"
    },
    {
      "wholeWords": true,
      "keywords": [
        "zona franca",
        "zonas francas",
        "comap",
        "irae",
        "ley de inversiones",
        "parque tecnologico",
        "inversion tecnologica",
        "15921",
        "19566",
        "16906",
        "15 921",
        "19 566",
        "16 906",
        "soberania de datos"
      ],
      "response": "Uruguay ofrece marcos para evaluar inversión tecnológica: zonas francas (Leyes 15.921 y 19.566) y promoción de inversiones / COMAP (Ley 16.906). Los usuarios autorizados de zona franca pueden acceder a exoneraciones de IRAE y otros tributos bajo sus condiciones legales, con la excepción del Impuesto Mínimo Complementario Doméstico (IMCD) cuando corresponda a grandes grupos; COMAP es un régimen distinto y sus beneficios dependen del proyecto aprobado. La compra del campo no concede una zona franca ni una exoneración. El desarrollo requiere análisis fiscal, urbanístico, ambiental y de protección de datos.",
      "link": "technologyRegime"
    },
    {
      "wholeWords": true,
      "keywords": [
        "agua",
        "arroyo colla",
        "refrigeracion",
        "enfriamiento",
        "circuito cerrado",
        "reservorios"
      ],
      "response": "El Arroyo Colla es un recurso del predio que permite estudiar alternativas de refrigeración en circuito cerrado y reservorios dedicados para un campus tecnológico. La viabilidad depende de aforos estacionales, calidad del agua, balance hídrico, riesgo de sequía y permisos de captación, obras y vertidos. Esta página no acredita caudal industrial disponible ni autoriza el aprovechamiento del arroyo.",
      "link": "technologyWater",
      "requireAnyKeywords": [
        "refrigeracion",
        "enfriamiento",
        "circuito cerrado",
        "reservorios",
        "centro de datos",
        "centros de datos",
        "data center",
        "data centers",
        "datacenter",
        "datacenters",
        "inteligencia artificial",
        "ia",
        "ai",
        "campus tecnologico",
        "campus de ia",
        "campus de inteligencia artificial",
        "tecnologia",
        "big tech",
        "hiperescala",
        "parque de innovacion",
        "eco smart city",
        "distrito tecnologico"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "centro de datos",
        "centros de datos",
        "data center",
        "data centers",
        "datacenter",
        "datacenters",
        "inteligencia artificial",
        "ia",
        "ai",
        "campus tecnologico",
        "campus de ia",
        "campus de inteligencia artificial",
        "tecnologia",
        "big tech",
        "hiperescala",
        "parque de innovacion",
        "eco smart city",
        "distrito tecnologico"
      ],
      "response": "La visión Campus de IA & Data Center Green Hub propone evaluar las casi 116 ha de Colonia para un campus de inteligencia artificial, centros de datos de hiperescala, parque de innovación, Eco-Smart City o distrito tecnológico sostenible. Un plan maestro podría combinar cómputo, subestación, parque solar y espacios para ingenieros y científicos. Es una oportunidad de estudio para inversores tecnológicos e institucionales; usos, fraccionamiento, potencia, agua, fibra y permisos deben validarse. No hay capacidad instalada ni rentabilidad tecnológica acreditada.",
      "link": "technology"
    },
    {
      "wholeWords": true,
      "keywords": [
        "soja",
        "soya",
        "granos",
        "trigo",
        "maiz"
      ],
      "requireAnyKeywords": [
        "precio",
        "precios",
        "cotizacion",
        "cotizaciones",
        "historico",
        "historica",
        "historia",
        "evolucion",
        "mercado",
        "mercados",
        "cuanto",
        "vale"
      ],
      "response": "El Centro de Análisis reúne referencias históricas de soja internacional en USD por tonelada y rendimiento agrícola en Colonia. El precio internacional del grano y el rendimiento local son variables distintas: no equivalen al ingreso neto del campo. Son datos fechados, no cotizaciones en vivo; consulta la fuente y el período de cada serie en inversores.html#mercados.",
      "link": "markets"
    },
    {
      "wholeWords": true,
      "keywords": [
        "ganado",
        "vacuno",
        "vacunos",
        "novillo",
        "novillos",
        "ternero",
        "terneros",
        "carne"
      ],
      "requireAnyKeywords": [
        "precio",
        "precios",
        "cotizacion",
        "cotizaciones",
        "historico",
        "historica",
        "historia",
        "evolucion",
        "mercado",
        "mercados",
        "cuanto",
        "vale"
      ],
      "response": "En inversores.html#mercados encontrarás las referencias históricas de novillo gordo y ternero en Uruguay y sus fuentes. Compara siempre la unidad: USD por kg de carcasa y USD por kg de peso vivo no son equivalentes. Los valores históricos no son cotizaciones en vivo ni representan la rentabilidad neta de una explotación.",
      "link": "markets"
    },
    {
      "wholeWords": true,
      "keywords": [
        "calculadora",
        "calcular",
        "simulador",
        "simular",
        "roi",
        "tir",
        "payback",
        "retorno",
        "retornos",
        "rentabilidad",
        "recuperacion",
        "recuperar",
        "duplicar"
      ],
      "excludeKeywords": [
        "mineria",
        "minero",
        "minera",
        "mineral",
        "canon",
        "regalia",
        "servidumbre",
        "indemnizacion"
      ],
      "response": "La calculadora en inversores.html#calculadora combina dos motores: renta anual y plusvalía del campo. Parte de USD 920.000, renta de 3,2% y apreciación de 6% como escenarios editables, sin garantía. Calcula renta acumulada sin reinversión, valor final y ganancia total, además de TIR con renta anual y venta final. El payback simple mide la recuperación solo por rentas; duplicar el valor total incluye tierra y rentas acumuladas. No descuenta costos, impuestos ni vacancia.",
      "link": "calculator"
    },
    {
      "wholeWords": true,
      "keywords": [
        "forestacion",
        "forestal",
        "forestales",
        "silvicultura",
        "montes del plata",
        "punta pereira",
        "conchillas",
        "madera",
        "maderas",
        "eucalyptus",
        "eucalipto",
        "eucaliptos",
        "dunnii",
        "globulus",
        "grandis",
        "celulosa",
        "fomento forestal"
      ],
      "response": "La aptitud forestal es un pilar del campo: 91% de prioridad forestal oficial y cercanía estratégica con la planta y el complejo industrial de Montes del Plata en Punta Pereira, Conchillas, departamento de Colonia. Su excelente ubicación logística favorece el desarrollo de Eucalyptus dunnii, globulus y grandis para madera y celulosa, así como oportunidades de acuerdos de fomento forestal o arrendamiento con Montes del Plata. Las rutas nacionales y los accesos conectan el predio con la terminal portuaria y de celulosa del complejo y el Río de la Plata. Los proyectos y acuerdos se estructuran con evaluación técnica y negociación con la empresa. Zona Franca Punta Pereira · Montes del Plata: Próximo a Conchillas, el complejo de celulosa y energía de Montes del Plata combina industria forestal y una terminal portuaria sobre el Río de la Plata. Estos enclaves aportan contexto regional para estudiar logística, servicios aduaneros y talento especializado. La cercanía no acredita convenios, acceso a sus infraestructuras ni extensión de su régimen al campo; los recorridos y las distancias deben evaluarse para cada proyecto."
    },
    {
      "wholeWords": true,
      "keywords": [
        "canon",
        "canones",
        "regalia",
        "regalias",
        "royalty",
        "royalties"
      ],
      "response": "El Código de Minería (Decreto-Ley N.º 15.242, arts. 28 y 45) distingue el canon de superficie, a cargo del titular del permiso de exploración, de la participación del propietario en el canon de producción. Para minerales metálicos de Clase III, el canon de producción total es 5%: 3% estatal y 2% para el superficiario. Se calcula sobre el valor FOB del mineral exportado o el importe facturado en plaza, con el ajuste de valor previsto en el art. 45.III.1B. La Administración recauda y paga la participación; si hay varios propietarios, se distribuye proporcionalmente al área de la concesión en cada inmueble. No es una renta automática por comprar el campo ni una garantía de producción o ingresos."
    },
    {
      "wholeWords": true,
      "keywords": [
        "servidumbre",
        "servidumbres",
        "indemnizacion",
        "indemnizaciones",
        "resarcimiento",
        "danos",
        "ocupacion",
        "derechos del superficiario",
        "derechos del propietario",
        "propiedad de los minerales",
        "dominio del estado"
      ],
      "response": "Los yacimientos minerales pertenecen al Estado en forma inalienable e imprescriptible (art. 4 del Código de Minería, Decreto-Ley N.º 15.242). Comprar la superficie no otorga un título minero. El art. 28 reconoce al propietario afectado el resarcimiento de daños y perjuicios, la compensación por servidumbres mineras, incluidas las de paso y ocupación, y la participación en el canon de producción del art. 45. Si la actividad lo priva del uso del predio o de una parte importante, puede exigir su adquisición en las condiciones del Código. Cada proyecto requiere comprobar títulos mineros, afectaciones y autorizaciones aplicables; no se acredita aquí una explotación autorizada del campo."
    },
    {
      "wholeWords": true,
      "keywords": [
        "mineria",
        "minero",
        "minera",
        "mineros",
        "mineras",
        "mineral",
        "minerales",
        "oro",
        "hay plata",
        "mineral de plata",
        "minerales de plata",
        "plata mineral",
        "plata en el campo",
        "buscar plata",
        "metales",
        "metal",
        "metales preciosos",
        "metal precioso",
        "dinamige",
        "miem",
        "geologia",
        "geologico",
        "geologica",
        "geologicos",
        "geologicas",
        "prospeccion",
        "exploracion",
        "yacimiento",
        "yacimientos",
        "subsuelo",
        "reservas minerales",
        "codigo de mineria",
        "15242",
        "15 242"
      ],
      "response": "La autoridad competente es el Ministerio de Industria, Energía y Minería (MIEM), a través de la Dirección Nacional de Minería y Geología (DINAMIGE). La Memoria MIEM 2003 documenta un programa de exploración aurífera supervisado por DINAMIGE en cinturones de rocas verdes de Colonia, San José y Flores: interés institucional histórico regional, sin acreditar interés oficial actual en los padrones 372 y 371. La descripción regional CONEAT 5.02b menciona rocas predevonianas, granitos, migmatitas y metamórficas esquistosas alrededor de Rosario; esa litología no demuestra mineralización. Estudiar posibles trazas o anomalías de oro y otros metales preciosos puede ser una oportunidad estratégica futura para inversores, grupos de prospección o empresas. No se aportan ensayos del predio que acrediten esos metales, recursos, reservas ni rentabilidad. Se requieren muestreo, análisis, revisión del Catastro Minero y títulos y permisos aplicables. Los yacimientos pertenecen al Estado; el superficiario conserva los derechos del Código de Minería, incluida la participación en el canon de producción cuando corresponda. Consulta el informe completo y sus fuentes oficiales en mineria.html (Potencial Minero y Geológico)."
    },
    {
      "wholeWords": true,
      "keywords": [
        "padron",
        "padrones",
        "catastro",
        "catastros",
        "catastral",
        "catastrales",
        "titulo",
        "titulos",
        "escritura",
        "escrituras",
        "escribano",
        "documentacion",
        "papeles",
        "deuda",
        "deudas",
        "gravamen",
        "gravamenes",
        "dnc",
        "dgr",
        "371",
        "372"
      ],
      "response": "La propiedad comprende el Padrón 372 (matriz principal) y el Padrón 371 (inmueble enclavado dentro del perímetro del 372), que suman casi 116 hectáreas: 115 ha y fracciones que se aproximan a 116 ha, en Paraje Tres Esquinas, Colonia. La identificación, superficie y planos se contrastan ante la Dirección Nacional de Catastro (DNC), Oficina Delegada de Colonia. Los títulos y eventuales gravámenes deben verificarse con certificados de la Dirección General de Registros (DGR) y revisión notarial; esta página no certifica que estén libres de cargas."
    },
    {
      "wholeWords": true,
      "keywords": [
        "estados unidos",
        "ee uu",
        "eeuu",
        "usa",
        "corn belt",
        "iowa",
        "illinois",
        "comparativa internacional",
        "comparar con otros paises",
        "precio hectarea internacional",
        "benchmark global",
        "precios estados unidos",
        "precios australia",
        "precios argentina",
        "arbitraje"
      ],
      "response": "La comparativa toma USD 29.500/ha como referencia orientativa de tierras agrícolas prime del Corn Belt (Iowa / Illinois), frente a USD 8.000/ha de este campo de casi 116 hectáreas en Colonia: un precio 72,9% menor. El benchmark extranjero es ilustrativo; USDA NASS aporta el contexto oficial y sus propias categorías, fechas y unidades. No representa un promedio oficial de toda la región ni una equivalencia de suelos, rendimientos o mejoras. Consulta la tabla y sus fuentes para contrastar precio, marco institucional y derechos de exportación.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "australiano",
        "australiana",
        "australianos",
        "australianas"
      ],
      "response": "La referencia orientativa australiana es USD 18.500/ha para tierras prime de Riverina y Western Districts (NSW / Victoria). Frente a ella, los USD 8.000/ha de este campo de casi 116 hectáreas en Colonia representan un precio 56,8% menor. ABARES y Rural Bank aportan contexto de mercado con sus propios períodos, categorías y valores en AUD. El benchmark en USD es ilustrativo, no un promedio oficial homogéneo ni una tasación; riego, suelos, infraestructura y tipo de cambio influyen en cada operación. La tabla permite revisar también el contexto institucional.",
      "link": "international",
      "requireAnyKeywords": [
        "tierra",
        "tierras",
        "campo",
        "campos",
        "hectarea",
        "hectareas"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "australia",
        "riverina",
        "western districts",
        "nsw",
        "victoria"
      ],
      "response": "La referencia orientativa australiana es USD 18.500/ha para tierras prime de Riverina y Western Districts (NSW / Victoria). Frente a ella, los USD 8.000/ha de este campo de casi 116 hectáreas en Colonia representan un precio 56,8% menor. ABARES y Rural Bank aportan contexto de mercado con sus propios períodos, categorías y valores en AUD. El benchmark en USD es ilustrativo, no un promedio oficial homogéneo ni una tasación; riego, suelos, infraestructura y tipo de cambio influyen en cada operación. La tabla permite revisar también el contexto institucional.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "argentina",
        "pampa humeda",
        "pampa",
        "zona nucleo",
        "pergamino",
        "venado tuerto"
      ],
      "response": "La comparativa usa USD 14.000/ha como referencia orientativa para la Pampa Húmeda / Zona Núcleo (Pergamino / Venado Tuerto). Los USD 8.000/ha del campo de casi 116 hectáreas en Colonia son 42,9% menores. La referencia argentina es ilustrativa: CAIR aporta contexto del mercado rural, sin acreditar un promedio oficial de toda la zona. Compara aptitud, rendimientos, mejoras, riesgo soberano y derechos de exportación por producto y fecha; una alícuota histórica de soja de 33% no corresponde automáticamente a todos los cultivos ni a la normativa vigente.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "colonia",
        "uruguay"
      ],
      "response": "Colonia registró USD 9.707/ha como promedio departamental DIEA en 2025 y Uruguay USD 4.178/ha como promedio nacional. Este campo de casi 116 hectáreas en Tres Esquinas se ofrece con referencia comercial de USD 8.000/ha: 17,6% por debajo de Colonia y 91,5% por encima del promedio nacional. La tabla también lo compara con referencias ilustrativas de EE.UU. (USD 29.500/ha), Australia (USD 18.500/ha) y Argentina Núcleo (USD 14.000/ha). Son contextos productivos distintos; los promedios no tasan el predio.",
      "link": "international",
      "requireAnyKeywords": [
        "comparativa",
        "comparacion",
        "comparar",
        "comparado",
        "comparada",
        "descuento",
        "descuentos",
        "precio",
        "precios",
        "valor",
        "valores"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "comparativa",
        "comparacion internacional",
        "comparar",
        "comparado",
        "comparada",
        "descuento",
        "descuentos",
        "riesgo soberano",
        "calificacion crediticia",
        "retenciones"
      ],
      "response": "La comparativa internacional reúne seis referencias en USD/ha: EE.UU. Corn Belt 29.500; Australia 18.500; Argentina Zona Núcleo 14.000; Colonia DIEA 2025 9.707; este campo de casi 116 hectáreas 8.000; Uruguay DIEA 2025 4.178. El precio del campo es 72,9%, 56,8%, 42,9% y 17,6% menor que las primeras cuatro referencias, respectivamente. Los valores extranjeros son benchmarks ilustrativos, mientras DIEA informa promedios de operaciones. La tabla detalla fuentes, aptitud y contexto institucional; las calificaciones soberanas no garantizan la inversión y los derechos de exportación dependen del producto y la fecha.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "evolucion",
        "evoluciona",
        "evoluciono",
        "historico",
        "historica",
        "historia",
        "precio de la tierra",
        "precios de la tierra",
        "precio de las tierras",
        "precios de las tierras",
        "valor de la tierra",
        "valor de las tierras",
        "valorizacion",
        "apreciacion",
        "proyeccion",
        "proyecciones",
        "inflacion",
        "mgap",
        "diea",
        "mercado de tierras"
      ],
      "response": "Según DIEA/MGAP, el promedio nacional pasó de USD 448/ha en 2000 a USD 3.967/ha en 2024 y USD 4.178/ha en 2025: una apreciación nominal de largo plazo, con fluctuaciones entre años. Colonia promedió USD 9.707/ha en 2025. Son promedios de compraventas, no una tasación de este campo ni valores definidos únicamente por CONEAT. La demanda de alimentos, la inversión agrícola y forestal y la disponibilidad limitada de suelos de calidad pueden sostener una valorización futura y un potencial resguardo frente a la inflación. Es un escenario, no una garantía de rendimiento; cotizar en USD no elimina el riesgo de mercado ni la inflación."
    },
    {
      "wholeWords": true,
      "keywords": [
        "aptitud",
        "actividad",
        "actividades",
        "vocacion",
        "ganaderia",
        "ganado",
        "cria",
        "recria",
        "engorde",
        "agricultura",
        "agricola",
        "agricolas",
        "cultivo",
        "cultivos",
        "grano",
        "granos",
        "rotacion",
        "rotaciones",
        "lecheria",
        "leche",
        "tambo",
        "tambos",
        "lechera",
        "lecheras",
        "lechero",
        "lecheros"
      ],
      "response": "El campo tiene aptitud Agrícola - Ganadera - Lechera - Forestal: una cuádruple vocación productiva. Se desarrollan ganadería de cría, recría y engorde pastoril; agricultura con cultivos de grano y rotaciones forrajeras en suelos de alta fertilidad; y lechería / tambo, actividad tradicional de la cuenca lechera de Colonia. Cuenta con pasturas de calidad, agua permanente del Arroyo Colla y 91% de prioridad forestal oficial. La cercanía estratégica con Montes del Plata impulsa oportunidades de desarrollo forestal y acuerdos de fomento o arrendamiento."
    },
    {
      "wholeWords": true,
      "keywords": [
        "arroyo colla",
        "colla",
        "arroyo",
        "agua",
        "aguadas",
        "hidrico",
        "hidricos",
        "caudal",
        "riego",
        "tajamar",
        "tajamares",
        "bebederos",
        "sequia",
        "seca"
      ],
      "response": "El Arroyo Colla baña y atraviesa el predio, aporta agua permanente y se complementa con tajamares artificiales funcionales. El Colla es afluente del río Rosario, en Colonia. Ofrece un recurso natural para aguada del rodeo y abastecimiento de bebederos, con potencial de riego suplementario y apoyo a las pasturas de bajos estivales. El caudal disponible durante el año y las sequías, la calidad del agua y cualquier aprovechamiento deben evaluarse técnicamente y contar con los permisos correspondientes; no hay garantía documentada de agua inagotable."
    },
    {
      "wholeWords": true,
      "keywords": [
        "paz",
        "seguridad",
        "seguro",
        "segura",
        "estabilidad",
        "global peace index",
        "gpi",
        "terrorismo",
        "guerra",
        "conflictos",
        "democracia",
        "laico",
        "desastres",
        "terremotos",
        "huracanes",
        "volcanes"
      ],
      "response": "Uruguay ocupa el puesto 43 de 163 países en el Global Peace Index 2026 del Institute for Economics & Peace y lidera América del Sur en esa edición. Es un Estado laico, democrático y republicano, con protección constitucional de la propiedad privada e igualdad ante la ley; los inversores extranjeros privados cuentan con el mismo trato en materia de inversión. Esa posición favorable no supone ausencia absoluta de delitos, tensiones o amenazas. El país también está expuesto a sequías, inundaciones y temporales, por lo que no debe presentarse como libre de riesgos naturales."
    },
    {
      "wholeWords": true,
      "keywords": [
        "precio",
        "costo",
        "valor",
        "cuanto",
        "cuánto",
        "cuesta",
        "vale"
      ],
      "response": "El precio total es de USD 920.000 por casi 116 hectáreas (115 ha y fracciones). USD 8.000/ha es el valor de referencia comercial; el precio unitario definitivo se calcula sobre la superficie catastral exacta. Se acepta financiación sujeta a acuerdo entre las partes."
    },
    {
      "wholeWords": true,
      "keywords": [
        "116",
        "115",
        "superficie",
        "extension",
        "tamano",
        "cuantas hectareas",
        "cuanta tierra",
        "hectarea",
        "hectareas"
      ],
      "response": "Los padrones 372 y 371 suman Casi 116 Hectáreas: 115 ha y fracciones que se aproximan a 116 ha, en Paraje Tres Esquinas, Colonia. El Padrón 372 es la matriz principal y el 371 está enclavado dentro de su perímetro. La propiedad reúne una cuádruple vocación Agrícola - Ganadera - Lechera - Forestal, con 91% de prioridad forestal oficial."
    },
    {
      "keywords": [
        "ubicacion",
        "ubicación",
        "donde",
        "dónde",
        "queda",
        "llegar",
        "rosario",
        "tres esquinas"
      ],
      "response": "El campo está ubicado en Paraje Tres Esquinas, Departamento de Colonia, Uruguay, a aproximadamente 18 km de la ciudad de Rosario con muy buen acceso."
    },
    {
      "keywords": [
        "suelo",
        "suelos",
        "coneat",
        "indice",
        "índice",
        "productividad"
      ],
      "response": "Tiene un índice CONEAT promedio ponderado de 97. La distribución de suelos es: Grupo 5.02b en 103,71 ha (índice 88, aptitud pastoril y agrícola con bajos estivales) y Grupo 5.5 en 10,29 ha (índice 158, praderas negras de alta fertilidad)."
    },
    {
      "keywords": [
        "olivos",
        "turismo",
        "turistico"
      ],
      "response": "El campo tiene aptitud Agrícola - Ganadera - Lechera - Forestal, 91% de prioridad forestal oficial, aguadas naturales y tajamares, además de potencial para olivos o un proyecto turístico-rural."
    },
    {
      "keywords": [
        "arrendado",
        "arrendamiento",
        "alquiler",
        "renta",
        "inquilino"
      ],
      "response": "El campo se encuentra actualmente arrendado. El importe, la moneda, los plazos y la continuidad del arrendamiento con el comprador deben confirmarse con el propietario y la documentación del contrato."
    },
    {
      "keywords": [
        "financiacion",
        "financiación",
        "financiar",
        "cuotas",
        "pago"
      ],
      "response": "Sí, el propietario acepta evaluar opciones de financiación privada. Los términos (entrega inicial, plazo e interés) se acuerdan de forma personalizada."
    },
    {
      "keywords": [
        "fraccion",
        "fracción",
        "fraccionar",
        "partir",
        "menos hectareas"
      ],
      "response": "Se estudia potencial a futuro, no un loteo aprobado ni un desarrollo urbano actual: hoy el campo es suelo rural productivo agrícola, ganadero, lechero y forestal. Las metas conceptuales son 22–32 chacras de 3–5 ha; 120–180 lotes de 2.500–5.000 m² con 40% de reserva común; u 8–12 macrochacras o campus de 8–15 ha. Los extremos de cantidad y tamaño no siempre pueden combinarse dentro del predio. El simulador usa 116 ha redondeadas, descuenta una reserva de 20–50% y divide el área disponible por el tamaño de lote, redondeando hacia abajo. La cifra de casas supone una por fracción solo para comparar: no acredita edificabilidad, venta parcial ni acceso al arroyo en cada lote. La cantidad viable depende de superficie catastral, mensura, caminos, relieve, inundabilidad, monte ribereño, usos admitidos y autorizaciones.",
      "link": "subdivision"
    },
    {
      "keywords": [
        "visita",
        "visitar",
        "ver el campo",
        "recorrer",
        "coordinar"
      ],
      "response": "Para coordinar una visita al campo en Paraje Tres Esquinas, por favor escríbenos directamente a WhatsApp al +598 99 904 884 o indícanos tu nombre y teléfono para agendar fecha."
    },
    {
      "keywords": [
        "contacto",
        "telefono",
        "teléfono",
        "mail",
        "correo",
        "luciano"
      ],
      "response": "Puedes contactar directamente al propietario Luciano Benech al WhatsApp/Tel: +598 99 904 884 o por correo electrónico a lucianobenech@gmail.com."
    }
  ],
  "en": [
    {
      "wholeWords": true,
      "keywords": [
        "wind farm",
        "wind farms",
        "wind energy",
        "wind turbine",
        "wind turbines",
        "+colonia",
        "colonia+",
        "mas colonia",
        "colonia plus",
        "wind power"
      ],
      "response": "The nearly 116-hectare estate at Tres Esquinas offers favorable conditions to evaluate wind energy projects thanks to its rolling topography (CONEAT 5.02b), steady wind corridor in Colonia (7 to 8.5 m/s), and strategic synergy with the +Colonia innovation hub and smart city in Colonia del Sacramento. It presents strong potential for supplying clean renewable power, green PPAs, and data center energy alongside UTE grid connection. This is an exploratory study potential; no turbines or contracts are currently in place.",
      "link": "eolic"
    },
    {
      "wholeWords": true,
      "keywords": [
        "land use planning",
        "spatial planning",
        "territorial planning",
        "law 18.308",
        "law 18,308",
        "18308",
        "18 308",
        "pai",
        "reclassification",
        "suburban land",
        "urban land",
        "riparian setback",
        "buffer strip"
      ],
      "response": "Law 18,308 distinguishes rural, suburban and urban land. Productive rural land retains its permitted uses and restrictions; dividing the area alone does not authorize housing or residential estates. The planning instruments and applicable Integrated Action Program (PAI, art. 21 bis) must be assessed with Colonia’s Intendencia and Departmental Board within their respective powers. An Abbreviated PAI requires potentially transformable designation; a Complementary PAI may apply without that designation and, on rural land lacking it, requires a departmental-interest declaration. This does not guarantee reclassification: no such designation, PAI or development permits are evidenced for this property. Flood risk, Water Code restrictions and Arroyo Colla’s riparian woodland protection also require study; the applicable setback needs technical determination, without assuming a uniform strip for every stream. This is future potential; the property remains productive rural land today.",
      "link": "subdivisionPlanning"
    },
    {
      "wholeWords": true,
      "keywords": [
        "subdivision",
        "subdivide",
        "subdividing",
        "lotting",
        "lots",
        "how many houses",
        "number of houses",
        "homes",
        "country estates",
        "country estate",
        "rural estates",
        "eco village",
        "ecovillage",
        "large estates",
        "partial purchase"
      ],
      "response": "This explores future potential, not an approved subdivision or an existing urban development: the property is currently productive rural land for agriculture, livestock, dairy and forestry. Conceptual targets are 22–32 country estates of 3–5 ha; 120–180 lots of 2,500–5,000 m² with a 40% shared reserve; or 8–12 large rural estates or campuses of 8–15 ha. The highest counts and largest sizes cannot always be combined within the property. The simulator uses a rounded 116 ha, deducts a 20–50% reserve and divides the available area by lot size, rounding down. The house figure assumes one per parcel for comparison only: it does not establish building rights, partial-sale availability or stream access for each lot. Feasible capacity depends on cadastral area, survey, roads, terrain, flood risk, riparian woodland, permitted uses and approvals.",
      "link": "subdivision"
    },
    {
      "wholeWords": true,
      "keywords": [
        "colonia suiza",
        "nueva helvecia",
        "colonia free zone",
        "punta pereira free zone"
      ],
      "response": "Colonia Free Zone: In Colonia del Sacramento, an established location for industrial, commercial and logistics activities linked to international trade. Colonia Suiza Free Zone · Nueva Helvecia: Located in Nueva Helvecia, with industrial, commercial and service activities and connections to national roads and regional ports. Its official name is Zona Franca Colonia Suiza. Punta Pereira Free Zone · Montes del Plata: Near Conchillas, the Montes del Plata pulp and energy complex combines forestry industry and a port terminal on the Río de la Plata. These locations provide regional context for studying logistics, customs services and specialized talent. Proximity does not establish partnerships, access to their infrastructure or extension of their legal status to this property; routes and distances must be assessed for each project.",
      "link": "freezones"
    },
    {
      "wholeWords": true,
      "keywords": [
        "free zone",
        "free zones",
        "15921",
        "19566",
        "15 921",
        "19 566"
      ],
      "response": "Law 15.921, as amended by Law 19.566, allows private developers to apply to the Executive Branch for authorization to operate a new private free zone through the Ministry of Economy and Finance (MEF / National Directorate of Free Zones). Article 10 requires an investment project demonstrating economic viability and benefits to the country. An investor group could promote an application, subject to technical, investment and employment requirements, applicable permits and State assessment. Authorization involves a payment or periodic fee agreed with the State. The property in Paraje Tres Esquinas comprises 115 hectares and fractions, almost 116 hectares, with gently rolling terrain and permanent water from Arroyo Colla. Its contiguous land area offers a starting point for studying a project; suitable topography, industrial water availability, infrastructure and permitted land uses require specific studies. This is an opportunity to assess and potentially submit a proposal. The property has no established free-zone designation or authorization. Purchase, land area and proximity to existing zones do not guarantee approval, tax exemptions or future returns.",
      "link": "freezones"
    },
    {
      "wholeWords": true,
      "keywords": [
        "renewable energy",
        "renewables",
        "green energy",
        "renewable electricity",
        "energy mix",
        "100% renewable",
        "100 renewable",
        "zero carbon",
        "ute",
        "substation",
        "solar park",
        "solar energy"
      ],
      "response": "Uruguay generated 98% of its electricity from renewable sources in 2025, according to UTE, an advantage when assessing an AI campus and green data centers in Colonia. The vision includes studying a substation and on-site solar generation. Available power, the UTE connection, supply contracts, energy traceability and any 100% Green Energy or Zero Carbon certification require project-specific validation; none is established for this property.",
      "link": "technologyEnergy"
    },
    {
      "wholeWords": true,
      "keywords": [
        "fiber optic",
        "fibre optic",
        "fiber",
        "fibre",
        "submarine cable",
        "submarine cables",
        "tannat",
        "monet",
        "junior",
        "connectivity",
        "latency",
        "latencies"
      ],
      "response": "Uruguay’s international submarine-fiber connectivity is an attraction when assessing an AI hub. Tannat connects Uruguay to Brazil and interconnects with Monet toward the United States. Junior links Rio de Janeiro and Santos in Brazil; it does not land in Uruguay. Fiber access to the property, route diversity, bandwidth and latency to Buenos Aires, São Paulo and the United States require a study and quotation. No dedicated connection or minimum latency is established for this property.",
      "link": "technologyConnectivity"
    },
    {
      "wholeWords": true,
      "keywords": [
        "free zone",
        "free zones",
        "free trade zone",
        "free trade zones",
        "comap",
        "irae",
        "investment law",
        "technology park",
        "technology investment",
        "15921",
        "19566",
        "16906",
        "15 921",
        "19 566",
        "16 906",
        "data sovereignty"
      ],
      "response": "Uruguay provides frameworks for assessing technology investment: free zones (Laws 15,921 and 19,566) and investment promotion / COMAP (Law 16,906). Authorized free-zone users may receive IRAE corporate income tax and other exemptions under the statutory conditions, except the Domestic Minimum Top-up Tax (IMCD) where applicable to large groups. COMAP is a separate regime, with benefits tied to an approved project. Buying the property does not confer free-zone status or a tax exemption. Development requires tax, planning, environmental and data-protection analysis.",
      "link": "technologyRegime"
    },
    {
      "wholeWords": true,
      "keywords": [
        "water",
        "arroyo colla",
        "cooling",
        "closed loop",
        "reservoirs"
      ],
      "response": "The Arroyo Colla is a resource on the property that supports studying closed-loop cooling options and dedicated reservoirs for a technology campus. Feasibility depends on seasonal flow measurements, water quality, the water balance, drought risk and permits for abstraction, works and discharge. This page does not establish available industrial flow or authorize use of the stream.",
      "link": "technologyWater",
      "requireAnyKeywords": [
        "cooling",
        "closed loop",
        "reservoirs",
        "data center",
        "data centers",
        "data centre",
        "data centres",
        "datacenter",
        "datacenters",
        "artificial intelligence",
        "ai",
        "ia",
        "technology campus",
        "tech campus",
        "ai campus",
        "technology",
        "big tech",
        "hyperscale",
        "innovation park",
        "eco smart city",
        "technology district"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "data center",
        "data centers",
        "data centre",
        "data centres",
        "datacenter",
        "datacenters",
        "artificial intelligence",
        "ai",
        "ia",
        "technology campus",
        "tech campus",
        "ai campus",
        "technology",
        "big tech",
        "hyperscale",
        "innovation park",
        "eco smart city",
        "technology district"
      ],
      "response": "The AI Campus & Data Center Green Hub vision proposes assessing Colonia’s nearly 116 hectares for an artificial-intelligence campus, hyperscale data centers, an innovation park, an Eco-Smart City or a sustainable technology district. A master plan could combine computing facilities, a substation, solar generation and spaces for engineers and scientists. This is an evaluation opportunity for technology and institutional investors; land uses, subdivision, power, water, fiber and permits must be validated. No installed capacity or technology-investment return is established.",
      "link": "technology"
    },
    {
      "wholeWords": true,
      "keywords": [
        "soy",
        "soybean",
        "soybeans",
        "grain",
        "grains",
        "wheat",
        "maize",
        "corn"
      ],
      "requireAnyKeywords": [
        "price",
        "prices",
        "quote",
        "quotes",
        "quotation",
        "quotations",
        "historical",
        "historic",
        "history",
        "evolution",
        "market",
        "markets",
        "how much",
        "worth"
      ],
      "response": "The Investor Hub brings together historical international soybean prices in USD per tonne and agricultural yields in Colonia. International grain prices and local crop yields are different variables; they do not equal this property’s net income. These are dated observations, not live quotes. Check the source and period of each series at inversores.html#mercados.",
      "link": "markets"
    },
    {
      "wholeWords": true,
      "keywords": [
        "cattle",
        "livestock",
        "steer",
        "steers",
        "calf",
        "calves",
        "beef"
      ],
      "requireAnyKeywords": [
        "price",
        "prices",
        "quote",
        "quotes",
        "quotation",
        "quotations",
        "historical",
        "historic",
        "history",
        "evolution",
        "market",
        "markets",
        "how much",
        "worth"
      ],
      "response": "At inversores.html#mercados you can find historical finished-steer and calf price references for Uruguay and their sources. Always compare the units: USD per kg of carcass and USD per kg of live weight are different measures. Historical observations are not live quotes and do not represent a farm’s net operating return.",
      "link": "markets"
    },
    {
      "wholeWords": true,
      "keywords": [
        "calculator",
        "calculate",
        "simulation",
        "simulator",
        "roi",
        "irr",
        "payback",
        "return",
        "returns",
        "profitability",
        "recover",
        "recovery",
        "double",
        "doubling"
      ],
      "excludeKeywords": [
        "mining",
        "mineral",
        "royalty",
        "royalties",
        "easement",
        "compensation"
      ],
      "response": "The calculator at inversores.html#calculadora combines annual income and land appreciation. It starts with USD 920,000, a 3.2% income yield and 6% appreciation as editable scenarios, without a guarantee. It calculates accumulated income without reinvestment, final land value and total gain, plus IRR from annual income and a final sale. Simple payback measures recovery through income alone; doubling total value includes land and accumulated income. Costs, taxes and vacancy are excluded.",
      "link": "calculator"
    },
    {
      "wholeWords": true,
      "keywords": [
        "forestry",
        "afforestation",
        "forest",
        "forests",
        "forestacion",
        "montes del plata",
        "punta pereira",
        "conchillas",
        "wood",
        "timber",
        "madera",
        "eucalyptus",
        "eucalypt",
        "eucalypts",
        "dunnii",
        "globulus",
        "grandis",
        "pulp",
        "forestry promotion"
      ],
      "response": "Forestry suitability is a key strength of the property: 91% officially designated forestry priority land and strategic proximity to the Montes del Plata plant and industrial complex at Punta Pereira, Conchillas, Colonia Department. Its excellent logistics location supports Eucalyptus dunnii, globulus and grandis development for timber and pulp, as well as opportunities for forestry promotion or lease agreements with Montes del Plata. National roads and access routes connect the property to the complex’s port and pulp terminal and the Río de la Plata. Projects and agreements are developed through technical assessment and negotiation with the company. Punta Pereira Free Zone · Montes del Plata: Near Conchillas, the Montes del Plata pulp and energy complex combines forestry industry and a port terminal on the Río de la Plata. These locations provide regional context for studying logistics, customs services and specialized talent. Proximity does not establish partnerships, access to their infrastructure or extension of their legal status to this property; routes and distances must be assessed for each project."
    },
    {
      "wholeWords": true,
      "keywords": [
        "canon",
        "canons",
        "royalty",
        "royalties",
        "production levy",
        "surface levy",
        "surface fee",
        "surface fees"
      ],
      "response": "The Mining Code (Decree-Law No. 15,242, arts. 28 and 45) distinguishes the surface fee, payable by the exploration permit holder, from the landowner’s share of the production royalty. For Class III metallic minerals, the total production royalty is 5%: 3% for the State and 2% for the surface landowner. The base is the FOB value of exported minerals or the amount invoiced domestically, subject to the valuation adjustment in art. 45.III.1B. The administration collects the royalty and pays the landowner’s share; where several owners are involved, it is allocated according to the concession area within each property. Buying the land does not automatically generate royalty income or guarantee production or earnings."
    },
    {
      "wholeWords": true,
      "keywords": [
        "easement",
        "easements",
        "compensation",
        "damages",
        "occupation",
        "surface owner rights",
        "landowner rights",
        "right of way",
        "rights of way",
        "ownership of minerals",
        "state ownership"
      ],
      "response": "Mineral deposits are inalienable and imprescriptible State property (art. 4 of the Mining Code, Decree-Law No. 15,242). Buying the surface land does not grant a mining title. Article 28 entitles the affected landowner to compensation for loss and damage, compensation for mining easements, including access and occupation, and a share of the production royalty under art. 45. If mining deprives the owner of the use of the property or a substantial part of it, the owner may demand its purchase under the Code’s conditions. Each project requires verification of mining titles, property restrictions and applicable authorizations; this page does not establish an authorized mining operation on the property."
    },
    {
      "wholeWords": true,
      "keywords": [
        "mining",
        "mine",
        "mines",
        "mineral",
        "minerals",
        "gold",
        "silver",
        "metals",
        "metal",
        "precious metals",
        "precious metal",
        "dinamige",
        "miem",
        "geology",
        "geological",
        "prospecting",
        "exploration",
        "mineral deposit",
        "mineral deposits",
        "subsoil",
        "mineral reserves",
        "mining code",
        "15242",
        "15 242"
      ],
      "response": "The competent authority is the Ministerio de Industria, Energía y Minería (MIEM), through the Dirección Nacional de Minería y Geología (DINAMIGE). The MIEM 2003 annual report documents a DINAMIGE-supervised gold exploration program in greenstone belts in Colonia, San José and Flores: historical regional institutional interest, without establishing current official interest in parcels 372 and 371. The regional CONEAT 5.02b description mentions pre-Devonian rocks, granites, migmatites and schistose metamorphic rocks around Rosario; this lithology does not demonstrate mineralization. Investigating possible traces or anomalies of gold and other precious metals may offer a strategic future opportunity for investors, prospecting groups or companies. No property assays establishing those metals, resources, reserves or profitability have been supplied. Sampling, analysis, Mining Cadastre checks and applicable mining titles and permits are required. Mineral deposits belong to the State; surface landowners retain their Mining Code rights, including a share of the production royalty where applicable. Read the full Mining and Geological Potential report and its official sources at mineria.html."
    },
    {
      "wholeWords": true,
      "keywords": [
        "padron",
        "padrones",
        "cadastre",
        "cadaster",
        "cadastral",
        "parcel",
        "parcels",
        "lot",
        "lots",
        "title",
        "titles",
        "deed",
        "deeds",
        "land registry",
        "documentation",
        "encumbrance",
        "encumbrances",
        "notary",
        "dnc",
        "dgr",
        "371",
        "372"
      ],
      "response": "The property comprises Padrón 372 (the main parcel) and Padrón 371 (an enclosed parcel within the perimeter of 372), totaling nearly 116 hectares: 115 ha plus fractional hectares approaching 116 ha, in Paraje Tres Esquinas, Colonia. Check parcel identification, area and survey plans with the Dirección Nacional de Catastro (DNC), Colonia office. Title deeds and any encumbrances require certificates from the Dirección General de Registros (DGR) and an independent notarial review; this page does not certify clear title."
    },
    {
      "wholeWords": true,
      "keywords": [
        "united states",
        "usa",
        "u s",
        "us farmland",
        "us land",
        "us cropland",
        "u s cropland",
        "american farmland",
        "american cropland",
        "american land",
        "us corn belt",
        "corn belt",
        "iowa",
        "illinois",
        "comparativa internacional",
        "comparar con otros paises",
        "precio hectarea internacional",
        "benchmark global",
        "precios estados unidos",
        "precios australia",
        "precios argentina",
        "arbitraje"
      ],
      "response": "The comparison uses USD 29,500/ha as an illustrative benchmark for prime Corn Belt cropland (Iowa / Illinois), against USD 8,000/ha for this nearly 116-hectare farm in Colonia: a price 72.9% lower. The foreign benchmark is illustrative; USDA NASS provides official context with its own categories, dates and units. It is not an official average for the entire region or evidence of equivalent soils, yields or improvements. The table and sources compare prices, institutional context and export duties.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "australian"
      ],
      "response": "The illustrative Australian benchmark is USD 18,500/ha for prime farmland in Riverina and Western Districts (NSW / Victoria). The USD 8,000/ha reference for this nearly 116-hectare farm in Colonia is 56.8% lower. ABARES and Rural Bank provide market context with their own periods, categories and AUD values. The USD benchmark is illustrative, rather than a uniform official average or a valuation; irrigation, soils, infrastructure and exchange rates affect each transaction. The table also provides institutional context.",
      "link": "international",
      "requireAnyKeywords": [
        "land",
        "farmland",
        "cropland",
        "hectare",
        "hectares"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "australia",
        "riverina",
        "western districts",
        "nsw",
        "victoria"
      ],
      "response": "The illustrative Australian benchmark is USD 18,500/ha for prime farmland in Riverina and Western Districts (NSW / Victoria). The USD 8,000/ha reference for this nearly 116-hectare farm in Colonia is 56.8% lower. ABARES and Rural Bank provide market context with their own periods, categories and AUD values. The USD benchmark is illustrative, rather than a uniform official average or a valuation; irrigation, soils, infrastructure and exchange rates affect each transaction. The table also provides institutional context.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "argentina",
        "humid pampas",
        "pampa humeda",
        "pampa",
        "pampas",
        "core zone",
        "zona nucleo",
        "pergamino",
        "venado tuerto"
      ],
      "response": "The comparison uses USD 14,000/ha as an illustrative benchmark for the Humid Pampas / Core Zone (Pergamino / Venado Tuerto). The USD 8,000/ha reference for this nearly 116-hectare farm in Colonia is 42.9% lower. CAIR provides rural market context without establishing an official average for the whole zone. Compare land suitability, yields, improvements, sovereign risk and export duties by product and date; a historical 33% soybean duty does not automatically apply to every crop or to current regulations.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "colonia",
        "uruguay"
      ],
      "response": "DIEA recorded an average of USD 9,707/ha for Colonia Department in 2025 and USD 4,178/ha nationally. This nearly 116-hectare farm in Tres Esquinas has a commercial reference of USD 8,000/ha: 17.6% below Colonia and 91.5% above the national average. The table also compares illustrative benchmarks for the US (USD 29,500/ha), Australia (USD 18,500/ha) and Argentina’s Core Zone (USD 14,000/ha). These are different productive settings; averages do not value this property.",
      "link": "international",
      "requireAnyKeywords": [
        "comparison",
        "compare",
        "compared",
        "discount",
        "discounts",
        "price",
        "prices",
        "value",
        "values"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "international comparison",
        "comparison",
        "compare",
        "compared",
        "discount",
        "discounts",
        "sovereign risk",
        "credit rating",
        "export duties",
        "export taxes"
      ],
      "response": "The international comparison includes six USD/ha references: US Corn Belt 29,500; Australia 18,500; Argentina Core Zone 14,000; Colonia DIEA 2025 9,707; this nearly 116-hectare farm 8,000; Uruguay DIEA 2025 4,178. The farm reference is 72.9%, 56.8%, 42.9% and 17.6% below the first four, respectively. Foreign values are illustrative benchmarks, while DIEA reports transaction averages. The table details sources, land suitability and institutional context; sovereign ratings do not guarantee an investment, and export duties depend on product and date.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "evolution",
        "evolved",
        "historical",
        "historic",
        "history",
        "land price",
        "land prices",
        "price of land",
        "prices of land",
        "value of land",
        "land pricing",
        "land value",
        "land values",
        "appreciation",
        "projection",
        "projections",
        "outlook",
        "forecast",
        "inflation",
        "mgap",
        "diea",
        "land market"
      ],
      "response": "According to DIEA/MGAP, the national average rose from USD 448/ha in 2000 to USD 3,967/ha in 2024 and USD 4,178/ha in 2025: long-term nominal appreciation with year-to-year fluctuations. Colonia averaged USD 9,707/ha in 2025. These are transaction averages, not a valuation of this property or prices determined solely by CONEAT. Food demand, agricultural and forestry investment and the limited supply of quality farmland may support future appreciation and potential inflation resilience. This is a scenario, not a guaranteed return; USD pricing does not remove market risk or inflation."
    },
    {
      "wholeWords": true,
      "keywords": [
        "suitability",
        "aptitude",
        "activity",
        "activities",
        "vocation",
        "cattle",
        "livestock",
        "breeding",
        "rearing",
        "fattening",
        "agriculture",
        "agricultural",
        "crop",
        "crops",
        "grain",
        "grains",
        "rotation",
        "rotations",
        "dairy",
        "dairying",
        "milk",
        "milking",
        "tambo"
      ],
      "response": "The farm has a fourfold productive vocation: Agriculture - Livestock - Dairy - Forestry. Activities include cattle breeding, rearing and pasture finishing; grain crops and forage rotations on highly fertile soils; and dairy farming, a traditional activity in Colonia's dairy basin. It has quality pastures, a permanent water supply from Arroyo Colla and 91% officially designated forestry priority land. Strategic proximity to Montes del Plata supports forestry development opportunities and forestry promotion or lease agreements."
    },
    {
      "wholeWords": true,
      "keywords": [
        "arroyo colla",
        "colla",
        "stream",
        "water",
        "watercourse",
        "reservoir",
        "reservoirs",
        "irrigation",
        "flow",
        "troughs",
        "drought",
        "pond",
        "ponds"
      ],
      "response": "Arroyo Colla borders and crosses the property, provides a permanent water supply and is complemented by functional artificial ponds. The Colla is a tributary of the Rosario River in Colonia. It provides a natural resource for livestock watering and trough supply, with potential for supplementary irrigation and support for summer lowland pastures. Year-round and drought-period flows, water quality and any use require technical assessment and the relevant permits; unlimited water availability has not been documented."
    },
    {
      "wholeWords": true,
      "keywords": [
        "peace",
        "security",
        "safety",
        "safe",
        "secure",
        "stability",
        "global peace index",
        "gpi",
        "terrorism",
        "war",
        "conflicts",
        "democracy",
        "secular",
        "disasters",
        "earthquakes",
        "hurricanes",
        "volcanoes"
      ],
      "response": "Uruguay ranks 43rd of 163 countries in the Institute for Economics & Peace Global Peace Index 2026 and leads South America in that edition. It is a secular, democratic republic with constitutional protection for private property and equality before the law; private foreign investors receive equal treatment in investment matters. This favorable position does not mean an absolute absence of crime, tensions or threats. Droughts, floods and severe storms also occur, so the country should not be portrayed as free of natural risks."
    },
    {
      "wholeWords": true,
      "keywords": [
        "price",
        "cost",
        "value",
        "how much"
      ],
      "excludeKeywords": [
        "how much land"
      ],
      "response": "The total price is USD 920,000 for nearly 116 hectares (115 ha plus fractional hectares). USD 8,000/ha is the commercial reference figure; the final unit price is calculated using the exact cadastral area. Owner financing terms can be discussed."
    },
    {
      "wholeWords": true,
      "keywords": [
        "116",
        "115",
        "area",
        "size",
        "surface",
        "how many hectares",
        "how much land",
        "hectare",
        "hectares",
        "acre",
        "acres"
      ],
      "response": "Parcels 372 and 371 total Nearly 116 Hectares: 115 ha plus fractional hectares approaching 116 ha, in Paraje Tres Esquinas, Colonia. Padrón 372 is the main parcel and Padrón 371 is enclosed within its perimeter. The property has a fourfold vocation: Agriculture - Livestock - Dairy - Forestry, with 91% officially designated forestry priority land."
    },
    {
      "keywords": [
        "location",
        "where",
        "rosario",
        "colonia",
        "address"
      ],
      "response": "Located in Paraje Tres Esquinas, Colonia Department, Uruguay, roughly 18 km from the city of Rosario with solid road connectivity."
    },
    {
      "keywords": [
        "soil",
        "coneat",
        "productivity",
        "index"
      ],
      "response": "Average CONEAT productivity index is 97. Composed of Soil Group 5.02b (103.71 ha, index 88) and Group 5.5 (10.29 ha, high-fertility black soils, index 158)."
    },
    {
      "keywords": [
        "lease",
        "rent",
        "tenant",
        "leased",
        "income"
      ],
      "response": "The property is currently leased. Confirm the rental amount, currency, term and continuation of the lease with the buyer directly with the owner and the lease documentation."
    },
    {
      "keywords": [
        "visit",
        "see",
        "tour",
        "appointment"
      ],
      "response": "We would be glad to organize an on-site visit. Please message us on WhatsApp at +598 99 904 884 or email lucianobenech@gmail.com."
    }
  ],
  "pt": [
    {
      "wholeWords": true,
      "keywords": [
        "parque eolico",
        "parques eolicos",
        "energia eolica",
        "aerogerador",
        "aerogeradores",
        "+colonia",
        "colonia+",
        "mas colonia",
        "colonia plus",
        "vento"
      ],
      "response": "O campo de quase 116 ha em Tres Esquinas oferece condições favoráveis para avaliar projetos eólicos devido ao relevo ondulado (CONEAT 5.02b), ventos laminares de Colonia (7 a 8,5 m/s) e sinergia estratégica com o polo de inovação e smart city +Colonia em Colonia del Sacramento. Permite analisar o fornecimento de energia limpa, contratos privados PPA e abastecimento de data centers, além da interconexão à rede da UTE. Trata-se de potencial de estudo; não há aerogeradores instalados.",
      "link": "eolic"
    },
    {
      "wholeWords": true,
      "keywords": [
        "ordenamento territorial",
        "lei 18.308",
        "18 308",
        "18308",
        "pai",
        "recategorizacao",
        "solo suburbano",
        "solo urbano",
        "recuo ribeirinho",
        "faixa de amortecimento"
      ],
      "response": "A Lei 18.308 distingue solo rural, suburbano e urbano. O solo rural produtivo mantém seus usos e limites; dividir a área não autoriza por si só moradias ou chácaras residenciais. Os instrumentos territoriais e a modalidade do Programa de Actuación Integrada (PAI, art. 21 bis) devem ser avaliados com a Intendencia e a Junta Departamental de Colonia, conforme suas competências. O PAI Abreviado exige o atributo de potencialmente transformável; o PAI Complementario pode se aplicar sem esse atributo e, em solo rural sem ele, exige declaração de interesse departamental. Isso não garante recategorização: não há atributo, PAI ou licenças de desenvolvimento comprovados para o imóvel. Também devem ser estudados inundabilidade, Código de Águas e proteção da mata ciliar do Arroyo Colla; o recuo exige definição técnica, sem presumir faixa uniforme para todo arroio. É potencial futuro; hoje continua sendo solo rural produtivo.",
      "link": "subdivisionPlanning"
    },
    {
      "wholeWords": true,
      "keywords": [
        "parcelamento",
        "parcelar",
        "fracionamento",
        "fracionar",
        "loteamento",
        "lotes",
        "quantas casas",
        "quantidade de casas",
        "moradias",
        "chacaras",
        "chacara",
        "eco village",
        "ecovila",
        "macrochacaras"
      ],
      "response": "Trata-se de potencial futuro, não de loteamento aprovado ou empreendimento urbano existente: hoje o imóvel é solo rural produtivo agrícola, pecuário, leiteiro e florestal. As metas conceituais são 22–32 chácaras de 3–5 ha; 120–180 lotes de 2.500–5.000 m² com 40% de reserva comum; ou 8–12 grandes chácaras ou campi de 8–15 ha. Os extremos de quantidade e tamanho nem sempre cabem juntos na área. O simulador usa 116 ha arredondados, desconta uma reserva de 20–50% e divide a área disponível pelo tamanho do lote, arredondando para baixo. A quantidade de casas considera uma por fração apenas para comparação: não comprova direito de construir, venda parcial nem acesso ao arroio em cada lote. A capacidade viável depende de área cadastral, levantamento, vias, relevo, inundabilidade, mata ciliar, usos permitidos e autorizações.",
      "link": "subdivision"
    },
    {
      "wholeWords": true,
      "keywords": [
        "colonia suiza",
        "nueva helvecia",
        "zona franca de colonia",
        "zona franca colonia",
        "zona franca punta pereira"
      ],
      "response": "Zona Franca de Colonia: Em Colonia del Sacramento, um polo de tradição industrial, comercial e logística ligado ao comércio internacional. Zona Franca Colonia Suiza · Nueva Helvecia: Situada em Nueva Helvecia, com atividades industriais, comerciais e de serviços e conexão com rodovias nacionais e portos da região. Sua denominação oficial é Zona Franca Colonia Suiza. Zona Franca Punta Pereira · Montes del Plata: Próximo a Conchillas, o complexo de celulose e energia de Montes del Plata combina indústria florestal e um terminal portuário no Río de la Plata. Esses polos oferecem contexto regional para estudar logística, serviços aduaneiros e profissionais especializados. A proximidade não comprova acordos, acesso às infraestruturas nem extensão do regime ao campo; trajetos e distâncias devem ser avaliados para cada projeto.",
      "link": "freezones"
    },
    {
      "wholeWords": true,
      "keywords": [
        "zona franca",
        "zonas francas",
        "15921",
        "19566",
        "15 921",
        "19 566"
      ],
      "response": "A Lei 15.921, alterada pela Lei 19.566, permite que empreendedores privados solicitem ao Poder Executivo autorização para explorar uma nova zona franca privada, por intermédio do Ministério da Economia e Finanças (MEF / Direção Nacional de Zonas Francas). O artigo 10 exige um projeto de investimento que demonstre sua viabilidade econômica e os benefícios para o país. Um grupo investidor poderia promover a solicitação, sujeita a requisitos técnicos, de investimento e emprego, licenças aplicáveis e avaliação estatal. A autorização é onerosa: prevê um pagamento ou taxa periódica acordada com o Estado. O imóvel de Paraje Tres Esquinas soma 115 hectares e frações, quase 116 hectares, com relevo suavemente ondulado e água permanente do Arroyo Colla. Seu território contínuo oferece uma base para estudar um projeto; a aptidão topográfica, a disponibilidade de água industrial, a infraestrutura e os usos permitidos exigem estudos específicos. É uma oportunidade de avaliação e eventual apresentação de uma proposta. Não há declaração nem autorização de zona franca comprovada para o imóvel. A compra, a área e a proximidade de outras zonas não garantem aprovação, isenções fiscais nem retornos futuros.",
      "link": "freezones"
    },
    {
      "wholeWords": true,
      "keywords": [
        "energia renovavel",
        "energias renovaveis",
        "energia verde",
        "eletricidade renovavel",
        "matriz energetica",
        "100% renovavel",
        "100 renovavel",
        "zero carbon",
        "green energy",
        "ute",
        "subestacao",
        "parque solar",
        "energia solar"
      ],
      "response": "O Uruguai gerou 98% de sua eletricidade com fontes renováveis em 2025, segundo a UTE, uma vantagem para avaliar um campus de IA e data centers verdes em Colonia. A visão inclui estudar uma subestação e geração solar no local. A potência disponível, a conexão com a UTE, os contratos de fornecimento, a rastreabilidade da energia e qualquer certificação 100% Green Energy ou Zero Carbon exigem validação específica; não estão comprovadas para o imóvel.",
      "link": "technologyEnergy"
    },
    {
      "wholeWords": true,
      "keywords": [
        "fibra optica",
        "fibra",
        "cabo submarino",
        "cabos submarinos",
        "tannat",
        "monet",
        "junior",
        "conectividade",
        "latencia",
        "latencias"
      ],
      "response": "A conectividade internacional do Uruguai por fibra submarina é um atrativo para estudar um hub de IA. Tannat conecta o Uruguai ao Brasil e se interconecta com Monet rumo aos Estados Unidos. Junior liga Rio de Janeiro a Santos, no Brasil; não tem ponto de chegada no Uruguai. O acesso de fibra ao imóvel, a diversidade de rotas, a largura de banda e a latência para Buenos Aires, São Paulo e Estados Unidos exigem estudo e orçamento. Não há conexão dedicada nem latências mínimas comprovadas para este campo.",
      "link": "technologyConnectivity"
    },
    {
      "wholeWords": true,
      "keywords": [
        "zona franca",
        "zonas francas",
        "comap",
        "irae",
        "lei de investimentos",
        "parque tecnologico",
        "investimento tecnologico",
        "15921",
        "19566",
        "16906",
        "15 921",
        "19 566",
        "16 906",
        "soberania de dados"
      ],
      "response": "O Uruguai oferece marcos para avaliar investimentos tecnológicos: zonas francas (Leis 15.921 e 19.566) e promoção de investimentos / COMAP (Lei 16.906). Usuários autorizados de zona franca podem obter isenções de IRAE e outros tributos nas condições legais, exceto o Imposto Mínimo Complementar Doméstico (IMCD) quando aplicável a grandes grupos. A COMAP é um regime distinto, com benefícios vinculados ao projeto aprovado. A compra do campo não concede condição de zona franca nem isenção tributária. O desenvolvimento exige análise fiscal, urbanística, ambiental e de proteção de dados.",
      "link": "technologyRegime"
    },
    {
      "wholeWords": true,
      "keywords": [
        "agua",
        "arroyo colla",
        "refrigeracao",
        "resfriamento",
        "circuito fechado",
        "reservatorios"
      ],
      "response": "O Arroyo Colla é um recurso do imóvel que permite estudar alternativas de refrigeração em circuito fechado e reservatórios dedicados para um campus tecnológico. A viabilidade depende de medições sazonais de vazão, qualidade da água, balanço hídrico, risco de seca e autorizações para captação, obras e lançamento de efluentes. Esta página não comprova vazão industrial disponível nem autoriza o uso do arroio.",
      "link": "technologyWater",
      "requireAnyKeywords": [
        "refrigeracao",
        "resfriamento",
        "circuito fechado",
        "reservatorios",
        "centro de dados",
        "centros de dados",
        "data center",
        "data centers",
        "datacenter",
        "datacenters",
        "inteligencia artificial",
        "ia",
        "ai",
        "campus tecnologico",
        "campus de ia",
        "tecnologia",
        "big tech",
        "hiperescala",
        "parque de inovacao",
        "eco smart city",
        "distrito tecnologico"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "centro de dados",
        "centros de dados",
        "data center",
        "data centers",
        "datacenter",
        "datacenters",
        "inteligencia artificial",
        "ia",
        "ai",
        "campus tecnologico",
        "campus de ia",
        "tecnologia",
        "big tech",
        "hiperescala",
        "parque de inovacao",
        "eco smart city",
        "distrito tecnologico"
      ],
      "response": "A visão Campus de IA & Data Center Green Hub propõe avaliar os quase 116 hectares de Colonia para um campus de inteligência artificial, data centers de hiperescala, parque de inovação, Eco-Smart City ou distrito tecnológico sustentável. Um plano diretor poderia reunir computação, subestação, parque solar e espaços para engenheiros e cientistas. É uma oportunidade de estudo para investidores tecnológicos e institucionais; usos, parcelamento, potência, água, fibra e autorizações devem ser validados. Não há capacidade instalada nem retorno tecnológico comprovado.",
      "link": "technology"
    },
    {
      "wholeWords": true,
      "keywords": [
        "soja",
        "grao",
        "graos",
        "trigo",
        "milho"
      ],
      "requireAnyKeywords": [
        "preco",
        "precos",
        "cotacao",
        "cotacoes",
        "historico",
        "historica",
        "historia",
        "evolucao",
        "mercado",
        "mercados",
        "quanto",
        "vale"
      ],
      "response": "O Centro de Análise reúne referências históricas de soja internacional em USD por tonelada e rendimento agrícola em Colonia. O preço internacional do grão e o rendimento local são variáveis diferentes; não equivalem à renda líquida do campo. São observações datadas, não cotações em tempo real. Consulte a fonte e o período de cada série em inversores.html#mercados.",
      "link": "markets"
    },
    {
      "wholeWords": true,
      "keywords": [
        "gado",
        "bovino",
        "bovinos",
        "novilho",
        "novilhos",
        "bezerro",
        "bezerros",
        "terneiro",
        "terneiros",
        "carne"
      ],
      "requireAnyKeywords": [
        "preco",
        "precos",
        "cotacao",
        "cotacoes",
        "historico",
        "historica",
        "historia",
        "evolucao",
        "mercado",
        "mercados",
        "quanto",
        "vale"
      ],
      "response": "Em inversores.html#mercados você encontra referências históricas de preços de novilho gordo e bezerro no Uruguai, com suas fontes. Compare sempre a unidade: USD por kg de carcaça e USD por kg de peso vivo são medidas diferentes. Os valores históricos não são cotações em tempo real nem representam o retorno líquido da operação rural.",
      "link": "markets"
    },
    {
      "wholeWords": true,
      "keywords": [
        "calculadora",
        "calcular",
        "simulador",
        "simular",
        "roi",
        "tir",
        "payback",
        "retorno",
        "retornos",
        "rentabilidade",
        "recuperacao",
        "recuperar",
        "duplicar"
      ],
      "excludeKeywords": [
        "mineracao",
        "minerario",
        "mineraria",
        "mineral",
        "canon",
        "regalia",
        "servidao",
        "indenizacao"
      ],
      "response": "A calculadora em inversores.html#calculadora combina renda anual e valorização da terra. Começa com USD 920.000, renda de 3,2% e valorização de 6% como cenários editáveis, sem garantia. Calcula renda acumulada sem reinvestimento, valor final e ganho total, além da TIR com renda anual e venda final. O payback simples mede a recuperação apenas pelas rendas; duplicar o valor total inclui terra e rendas acumuladas. Não desconta custos, impostos nem vacância.",
      "link": "calculator"
    },
    {
      "wholeWords": true,
      "keywords": [
        "florestamento",
        "reflorestamento",
        "florestal",
        "florestais",
        "floresta",
        "florestas",
        "silvicultura",
        "forestacao",
        "forestacion",
        "montes del plata",
        "punta pereira",
        "conchillas",
        "madeira",
        "madera",
        "eucalyptus",
        "eucalipto",
        "eucaliptos",
        "dunnii",
        "globulus",
        "grandis",
        "celulose",
        "fomento florestal"
      ],
      "response": "A aptidão florestal é um pilar do campo: 91% de prioridade florestal oficial e proximidade estratégica com a fábrica e o complexo industrial de Montes del Plata em Punta Pereira, Conchillas, departamento de Colonia. Sua excelente localização logística favorece o desenvolvimento de Eucalyptus dunnii, globulus e grandis para madeira e celulose, além de oportunidades de acordos de fomento florestal ou arrendamento com Montes del Plata. As rodovias nacionais e os acessos conectam a propriedade ao terminal portuário e de celulose do complexo e ao Río de la Plata. Os projetos e acordos são estruturados com avaliação técnica e negociação com a empresa. Zona Franca Punta Pereira · Montes del Plata: Próximo a Conchillas, o complexo de celulose e energia de Montes del Plata combina indústria florestal e um terminal portuário no Río de la Plata. Esses polos oferecem contexto regional para estudar logística, serviços aduaneiros e profissionais especializados. A proximidade não comprova acordos, acesso às infraestruturas nem extensão do regime ao campo; trajetos e distâncias devem ser avaliados para cada projeto."
    },
    {
      "wholeWords": true,
      "keywords": [
        "canon",
        "canone",
        "canones",
        "regalia",
        "regalias",
        "royalty",
        "royalties"
      ],
      "response": "O Código de Mineração (Decreto-Lei n.º 15.242, arts. 28 e 45) distingue o cânone de superfície, pago pelo titular da licença de pesquisa mineral, da participação do proprietário no cânone de produção. Para minerais metálicos da Classe III, o cânone de produção total é de 5%: 3% para o Estado e 2% para o proprietário da superfície. A base é o valor FOB do mineral exportado ou o montante faturado no mercado interno, com o ajuste de valor previsto no art. 45.III.1B. A Administração arrecada e paga a participação; havendo vários proprietários, ela é distribuída proporcionalmente à área da concessão em cada imóvel. A compra do campo não gera renda automática nem garante produção ou receitas."
    },
    {
      "wholeWords": true,
      "keywords": [
        "servidao",
        "servidoes",
        "indenizacao",
        "indenizacoes",
        "ressarcimento",
        "danos",
        "ocupacao",
        "direitos do superficiario",
        "direitos do proprietario",
        "propriedade dos minerais",
        "dominio do estado"
      ],
      "response": "As jazidas minerais pertencem ao Estado de forma inalienável e imprescritível (art. 4 do Código de Mineração, Decreto-Lei n.º 15.242). A compra da superfície não concede um título minerário. O art. 28 assegura ao proprietário afetado o ressarcimento de perdas e danos, a compensação por servidões minerárias, incluindo passagem e ocupação, e a participação no cânone de produção do art. 45. Se a atividade o privar do uso do imóvel ou de parte importante dele, poderá exigir sua aquisição nas condições do Código. Cada projeto exige a verificação dos títulos minerários, restrições e autorizações aplicáveis; esta página não comprova uma exploração mineral autorizada no campo."
    },
    {
      "wholeWords": true,
      "keywords": [
        "mineracao",
        "minerario",
        "mineraria",
        "minerarios",
        "minerarias",
        "mineral",
        "minerais",
        "ouro",
        "prata",
        "metais",
        "metal",
        "metais preciosos",
        "metal precioso",
        "dinamige",
        "miem",
        "geologia",
        "geologico",
        "geologica",
        "geologicos",
        "geologicas",
        "prospeccao",
        "exploracao",
        "jazida",
        "jazidas",
        "subsolo",
        "reservas minerais",
        "codigo de mineracao",
        "15242",
        "15 242"
      ],
      "response": "O órgão competente é o Ministerio de Industria, Energía y Minería (MIEM), por meio da Dirección Nacional de Minería y Geología (DINAMIGE). A Memória MIEM 2003 documenta um programa de pesquisa aurífera supervisionado pela DINAMIGE em cinturões de rochas verdes de Colonia, San José e Flores: interesse institucional histórico regional, sem comprovar interesse oficial atual nos padrones 372 e 371. A descrição regional CONEAT 5.02b menciona rochas pré-devonianas, granitos, migmatitos e rochas metamórficas xistosas nos arredores de Rosario; essa litologia não demonstra mineralização. Investigar possíveis traços ou anomalias de ouro e outros metais preciosos pode ser uma oportunidade estratégica futura para investidores, grupos de prospecção ou empresas. Não foram apresentados ensaios do imóvel que comprovem esses metais, recursos, reservas ou rentabilidade. São necessários amostragem, análises, consulta ao Cadastro Mineiro e títulos e autorizações aplicáveis. As jazidas pertencem ao Estado; o proprietário da superfície mantém os direitos do Código de Mineração, incluindo a participação no cânone de produção quando cabível. Consulte o relatório completo e as fontes oficiais em mineria.html (Potencial Mineral e Geológico)."
    },
    {
      "wholeWords": true,
      "keywords": [
        "padron",
        "padrones",
        "padrao",
        "padroes",
        "catastro",
        "cadastro",
        "cadastros",
        "cadastral",
        "cadastrais",
        "matricula",
        "matriculas",
        "escritura",
        "escrituras",
        "titulo",
        "titulos",
        "cartorio",
        "tabeliao",
        "documentacao",
        "onus",
        "dnc",
        "dgr",
        "371",
        "372"
      ],
      "response": "A propriedade compreende o Padrón 372 (parcela principal) e o Padrón 371 (imóvel encravado dentro do perímetro do 372), totalizando quase 116 hectares: 115 ha e frações que se aproximam de 116 ha, em Paraje Tres Esquinas, Colonia. A identificação, a área e as plantas devem ser conferidas na Dirección Nacional de Catastro (DNC), escritório de Colonia. Os títulos e eventuais ônus exigem certidões da Dirección General de Registros (DGR) e análise notarial; esta página não certifica títulos livres de ônus."
    },
    {
      "wholeWords": true,
      "keywords": [
        "estados unidos",
        "eua",
        "usa",
        "e e u u",
        "corn belt",
        "iowa",
        "illinois",
        "comparativa internacional",
        "comparar con otros paises",
        "precio hectarea internacional",
        "benchmark global",
        "precios estados unidos",
        "precios australia",
        "precios argentina",
        "arbitraje"
      ],
      "response": "A comparação usa USD 29.500/ha como referência indicativa para terras agrícolas prime do Corn Belt (Iowa / Illinois), frente a USD 8.000/ha deste campo de quase 116 hectares em Colonia: preço 72,9% menor. O benchmark estrangeiro é ilustrativo; o USDA NASS fornece contexto oficial com categorias, datas e unidades próprias. Não representa uma média oficial de toda a região nem equivalência de solos, rendimentos ou benfeitorias. Consulte a tabela e as fontes para comparar preço, contexto institucional e direitos de exportação.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "australiano",
        "australiana",
        "australianos",
        "australianas"
      ],
      "response": "A referência indicativa australiana é USD 18.500/ha para terras prime de Riverina e Western Districts (NSW / Victoria). Os USD 8.000/ha deste campo de quase 116 hectares em Colonia representam preço 56,8% menor. ABARES e Rural Bank fornecem contexto de mercado com períodos, categorias e valores em AUD próprios. O benchmark em USD é ilustrativo, não uma média oficial homogênea nem uma avaliação; irrigação, solos, infraestrutura e câmbio influenciam cada operação. A tabela também apresenta o contexto institucional.",
      "link": "international",
      "requireAnyKeywords": [
        "terra",
        "terras",
        "campo",
        "campos",
        "hectare",
        "hectares"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "australia",
        "riverina",
        "western districts",
        "nsw",
        "victoria"
      ],
      "response": "A referência indicativa australiana é USD 18.500/ha para terras prime de Riverina e Western Districts (NSW / Victoria). Os USD 8.000/ha deste campo de quase 116 hectares em Colonia representam preço 56,8% menor. ABARES e Rural Bank fornecem contexto de mercado com períodos, categorias e valores em AUD próprios. O benchmark em USD é ilustrativo, não uma média oficial homogênea nem uma avaliação; irrigação, solos, infraestrutura e câmbio influenciam cada operação. A tabela também apresenta o contexto institucional.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "argentina",
        "pampa umida",
        "pampa humeda",
        "pampa",
        "zona nucleo",
        "pergamino",
        "venado tuerto"
      ],
      "response": "A comparação usa USD 14.000/ha como referência indicativa para o Pampa Úmido / Zona Núcleo (Pergamino / Venado Tuerto). Os USD 8.000/ha deste campo de quase 116 hectares em Colonia são 42,9% menores. A referência argentina é ilustrativa: a CAIR fornece contexto do mercado rural, sem comprovar uma média oficial de toda a zona. Compare aptidão, rendimentos, benfeitorias, risco soberano e direitos de exportação por produto e data; uma alíquota histórica de soja de 33% não se aplica automaticamente a todas as culturas nem às regras vigentes.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "colonia",
        "uruguai",
        "uruguay"
      ],
      "response": "A DIEA registrou média de USD 9.707/ha no departamento de Colonia em 2025 e USD 4.178/ha no Uruguai. Este campo de quase 116 hectares em Tres Esquinas tem referência comercial de USD 8.000/ha: 17,6% abaixo de Colonia e 91,5% acima da média nacional. A tabela também compara referências ilustrativas dos EUA (USD 29.500/ha), Austrália (USD 18.500/ha) e Argentina Zona Núcleo (USD 14.000/ha). São contextos produtivos distintos; as médias não avaliam o imóvel.",
      "link": "international",
      "requireAnyKeywords": [
        "comparacao",
        "comparativa",
        "comparativo",
        "comparar",
        "comparado",
        "comparada",
        "desconto",
        "descontos",
        "preco",
        "precos",
        "valor",
        "valores"
      ]
    },
    {
      "wholeWords": true,
      "keywords": [
        "comparacao internacional",
        "comparacao",
        "comparativa",
        "comparativo",
        "comparar",
        "comparado",
        "comparada",
        "desconto",
        "descontos",
        "risco soberano",
        "classificacao de credito",
        "retencoes",
        "direitos de exportacao"
      ],
      "response": "A comparação internacional reúne seis referências em USD/ha: EUA Corn Belt 29.500; Austrália 18.500; Argentina Zona Núcleo 14.000; Colonia DIEA 2025 9.707; este campo de quase 116 hectares 8.000; Uruguai DIEA 2025 4.178. O preço do campo é 72,9%, 56,8%, 42,9% e 17,6% menor que as quatro primeiras referências, respectivamente. Os valores estrangeiros são benchmarks ilustrativos, enquanto a DIEA informa médias de transações. A tabela detalha fontes, aptidão e contexto institucional; as classificações soberanas não garantem o investimento e os direitos de exportação dependem do produto e da data.",
      "link": "international"
    },
    {
      "wholeWords": true,
      "keywords": [
        "evolucao",
        "evolui",
        "evoluiu",
        "historico",
        "historica",
        "historia",
        "preco da terra",
        "precos da terra",
        "preco das terras",
        "precos das terras",
        "valor da terra",
        "valor das terras",
        "valorizacao",
        "apreciacao",
        "projecao",
        "projecoes",
        "perspectiva",
        "inflacao",
        "mgap",
        "diea",
        "mercado de terras"
      ],
      "response": "Segundo a DIEA/MGAP, a média nacional passou de USD 448/ha em 2000 para USD 3.967/ha em 2024 e USD 4.178/ha em 2025: valorização nominal de longo prazo, com oscilações anuais. Colonia teve média de USD 9.707/ha em 2025. São médias de transações, não uma avaliação deste imóvel nem preços definidos apenas pelo CONEAT. A demanda por alimentos, o investimento agrícola e florestal e a disponibilidade limitada de solos de qualidade podem favorecer a valorização futura e a proteção potencial contra a inflação. Trata-se de um cenário, sem retorno garantido; a cotação em USD não elimina o risco de mercado nem a inflação."
    },
    {
      "wholeWords": true,
      "keywords": [
        "aptidao",
        "atividade",
        "atividades",
        "vocacao",
        "pecuaria",
        "gado",
        "cria",
        "recria",
        "engorda",
        "agricultura",
        "agricola",
        "agricolas",
        "cultivo",
        "cultivos",
        "cultura",
        "culturas",
        "grao",
        "graos",
        "rotacao",
        "rotacoes",
        "leite",
        "leiteira",
        "leiteiras",
        "leiteiro",
        "leiteiros",
        "ordenha",
        "tambo",
        "tambos"
      ],
      "response": "O campo tem aptidão Agrícola - Pecuária - Leiteira - Florestal: uma quádrupla vocação produtiva. As atividades incluem pecuária de cria, recria e engorda a pasto; culturas de grãos e rotações forrageiras em solos de alta fertilidade; e produção de leite, tradicional na bacia leiteira de Colonia. Conta com pastagens de qualidade, água permanente do Arroyo Colla e 91% de prioridade florestal oficial. A proximidade estratégica com Montes del Plata favorece oportunidades de desenvolvimento florestal e acordos de fomento ou arrendamento."
    },
    {
      "wholeWords": true,
      "keywords": [
        "arroyo colla",
        "colla",
        "arroio",
        "agua",
        "aguadas",
        "hidrico",
        "hidricos",
        "vazao",
        "irrigacao",
        "acude",
        "acudes",
        "bebedouros",
        "estiagem",
        "seca"
      ],
      "response": "O Arroyo Colla banha e atravessa a propriedade, fornece água permanente e é complementado por açudes artificiais funcionais. O Colla é afluente do rio Rosario, em Colonia. É um recurso natural para água do rebanho e abastecimento de bebedouros, com potencial de irrigação suplementar e apoio às pastagens de baixadas no verão. A vazão durante o ano e as secas, a qualidade da água e qualquer uso exigem avaliação técnica e as autorizações correspondentes; não há garantia documentada de água inesgotável."
    },
    {
      "wholeWords": true,
      "keywords": [
        "paz",
        "seguranca",
        "seguro",
        "segura",
        "estabilidade",
        "global peace index",
        "gpi",
        "terrorismo",
        "guerra",
        "conflitos",
        "democracia",
        "laico",
        "desastres",
        "terremotos",
        "furacoes",
        "vulcoes"
      ],
      "response": "O Uruguai ocupa a posição 43 entre 163 países no Global Peace Index 2026 do Institute for Economics & Peace e lidera a América do Sul nessa edição. É um Estado laico, democrático e republicano, com proteção constitucional da propriedade privada e igualdade perante a lei; investidores estrangeiros privados recebem o mesmo tratamento em matéria de investimento. Essa posição favorável não significa ausência absoluta de crimes, tensões ou ameaças. O país também enfrenta secas, inundações e temporais e não deve ser apresentado como livre de riscos naturais."
    },
    {
      "wholeWords": true,
      "keywords": [
        "preco",
        "preço",
        "valor",
        "quanto"
      ],
      "response": "O preço total é de USD 920.000 por quase 116 hectares (115 ha e frações). USD 8.000/ha é o valor de referência comercial; o preço unitário definitivo é calculado sobre a área cadastral exata. Aceita financiamento sob condições a combinar."
    },
    {
      "wholeWords": true,
      "keywords": [
        "116",
        "115",
        "area",
        "superficie",
        "tamanho",
        "extensao",
        "quantos hectares",
        "quanta terra",
        "hectare",
        "hectares"
      ],
      "response": "Os padrones 372 e 371 somam Quase 116 Hectares: 115 ha e frações que se aproximam de 116 ha, em Paraje Tres Esquinas, Colonia. O Padrón 372 é a parcela principal e o Padrón 371 está encravado dentro de seu perímetro. A propriedade reúne uma quádrupla vocação Agrícola - Pecuária - Leiteira - Florestal, com 91% de prioridade florestal oficial."
    },
    {
      "keywords": [
        "localizacao",
        "localização",
        "onde",
        "rosario",
        "colonia"
      ],
      "response": "Localizado em Paraje Tres Esquinas, Departamento de Colonia, Uruguai, a cerca de 18 km da cidade de Rosario."
    },
    {
      "keywords": [
        "solo",
        "solos",
        "coneat",
        "produtividade"
      ],
      "response": "Índice CONEAT médio de 97. Grupo 5.02b em 103,71 ha (índice 88) e Grupo 5.5 em 10,29 ha (índice 158, terras pretas férteis)."
    },
    {
      "keywords": [
        "arrendamento",
        "arrendado",
        "aluguel",
        "aluguer",
        "renda",
        "locatario"
      ],
      "response": "O campo está atualmente arrendado. O valor, a moeda, o prazo e a continuidade do arrendamento com o comprador devem ser confirmados com o proprietário e a documentação do contrato."
    },
    {
      "keywords": [
        "visita",
        "visitar",
        "ver o campo"
      ],
      "response": "Para agendar uma visita guiada no campo, entre em contato direto pelo WhatsApp +598 99 904 884 ou pelo e-mail lucianobenech@gmail.com."
    }
  ],
  "zh": [
    {
      "wholeWords": true,
      "keywords": [
        "风力发电",
        "风电场",
        "风电机组",
        "风车",
        "风能",
        "+colonia",
        "colonia+",
        "mas colonia",
        "colonia plus",
        "风力"
      ],
      "response": "Tres Esquinas 近116公顷土地凭借微起伏地形（CONEAT 5.02b）、科洛尼亚稳定风力廊道（7至8.5米/秒）以及与科洛尼亚德尔萨克拉门托 +Colonia 创新智慧城市的战略协同，具备评估风力发电项目的优良潜力。可探讨为该科技创新园区、人工智能产业和数据中心提供绿色清洁电力、签署企业PPA协议及并网UTE。此项为概念性远景探讨，目前未安装风电设备或签署供电协议。",
      "link": "eolic"
    },
    {
      "wholeWords": false,
      "keywords": [
        "国土规划",
        "土地利用规划",
        "空间规划",
        "18.308",
        "18308",
        "pai",
        "重新分类",
        "用途变更",
        "郊区用地",
        "城市用地",
        "河岸退界",
        "缓冲带"
      ],
      "response": "第18.308号法律区分农村、郊区和城市用地。农业生产用地仍受其用途与限制约束；仅分割面积不会自动允许住宅或居住农庄。须向 Colonia 省政府与省议会按各自权限核实规划文件及适用的综合行动计划（PAI，第21 bis条）形式。简式PAI须有“潜在可转化”属性；补充式PAI可在没有该属性时适用，但无该属性的农村土地还须取得省级利益声明。这不保证用途重新分类；本地块尚未证实取得该属性、获批PAI或开发许可。还须评估洪水风险、《水法典》及 Arroyo Colla 河岸林保护要求。退界线须专项确定，不能假定所有溪流采用统一宽度。目前仍是农业生产用地，仅探讨未来潜力。",
      "link": "subdivisionPlanning"
    },
    {
      "wholeWords": true,
      "keywords": [
        "土地分割",
        "地块分割",
        "分割",
        "分宗",
        "地块数量",
        "多少房",
        "几栋房",
        "可建房屋",
        "房屋数量",
        "乡间农庄",
        "乡村农庄",
        "生态村",
        "大型农庄"
      ],
      "response": "这里只探讨未来潜力，并非已获批的分割方案或现有城市开发项目。目前土地用于农业、畜牧、奶业和林业生产。概念目标包括22–32个3–5公顷的乡间农庄；预留40%公共空间后，120–180个2,500–5,000平方米的地块；或8–12个8–15公顷的大型农庄或生产园区。数量和面积的上下限不能任意组合。模拟器以四舍五入的116公顷为基数，扣除20–50%的预留地，再以剩余面积除以单块面积并向下取整。房屋数仅按每地块一栋作比较，不代表取得建筑权、可分宗出售或每块均有溪流通道。实际可行数量取决于地籍面积、测量、道路、地形、洪水风险、河岸林、允许用途及审批。",
      "link": "subdivision"
    },
    {
      "keywords": [
        "nueva helvecia",
        "colonia suiza",
        "科洛尼亚自由区",
        "colonia 自由区",
        "punta pereira",
        "科洛尼亚自由贸易区",
        "科洛尼亞自由貿易區"
      ],
      "response": "区域内可参考三个成熟自由区：Colonia del Sacramento 的 Zona Franca de Colonia，开展工业、商业及物流活动；Nueva Helvecia 的 Zona Franca Colonia Suiza，开展工业、商业和服务活动；Conchillas 附近 Punta Pereira 的 Montes del Plata 纸浆、能源及港口综合体。邻近为研究物流、海关服务和专业人才提供背景，不意味着已建立合作、可使用其设施或本土地自动获得自由区地位。",
      "link": "freezones"
    },
    {
      "keywords": [
        "自由区",
        "自贸区",
        "保税区",
        "15921",
        "19566",
        "15.921",
        "19.566",
        "15 921",
        "19 566",
        "自由贸易区",
        "自由貿易區"
      ],
      "response": "第15.921号法律经第19.566号法律修订，允许私人开发者通过经济财政部（MEF／国家自由区局）向行政当局申请设立并经营新的私人自由区。 第10条要求提交投资项目，证明经济可行性及对国家的益处。投资者团体可推动申请，但须满足技术、投资及就业要求，取得适用许可并接受国家评估。批准涉及与国家议定的一次性付款或定期费用。 Paraje Tres Esquinas 的土地面积为115公顷余，接近116公顷，地形平缓起伏，拥有 Arroyo Colla 常年水源。连片土地可作为项目研究起点；地形适用性、工业用水能力、基础设施及获准用途仍须专项研究。 这是评估并可能提出项目申请的机会。尚未证实本地块被划定或获准为自由区。购地、面积及邻近现有自由区，均不保证批准、税收优惠或未来回报。",
      "link": "freezones"
    },
    {
      "keywords": [
        "可再生能源",
        "绿色能源",
        "绿电",
        "电力",
        "ute",
        "变电站",
        "太阳能",
        "零碳",
        "zero carbon"
      ],
      "response": "据 UTE 数据，乌拉圭2025年98%的发电来自可再生能源，可为研究绿色人工智能及数据中心园区提供条件。可研究变电站及场内太阳能，但可用容量、电网接入、供电合同、能源追溯及100%绿色能源或零碳认证均须专项核实，尚未在本地块落实。",
      "link": "technologyEnergy"
    },
    {
      "keywords": [
        "光纤",
        "海底电缆",
        "连接",
        "延迟",
        "tannat",
        "monet",
        "junior",
        "带宽"
      ],
      "response": "Tannat 连接乌拉圭与巴西，并通过 Monet 接入美国。Junior 连接巴西里约热内卢与桑托斯，在乌拉圭没有登陆点。到本地块的专用光纤、冗余路线、带宽及通往布宜诺斯艾利斯、圣保罗和美国的延迟，须由运营商调查及报价，尚未落实。",
      "link": "technologyConnectivity"
    },
    {
      "keywords": [
        "comap",
        "irae",
        "投资促进",
        "税收优惠",
        "免税",
        "16906",
        "16.906",
        "科技园制度",
        "数据主权"
      ],
      "response": "可研究不同投资制度：第15.921号及第19.566号法律的自由区、第16.906号法律的 COMAP 投资促进，以及第19.784号法律的科技园区。符合条件的授权自由区用户可享 IRAE 及其他税项减免，但适用大型跨国集团的国内最低补足税 IMCD 存在例外。COMAP 为不同制度，优惠须以获批项目为准。购买土地并不授予自由区地位或税收豁免。",
      "link": "technologyRegime"
    },
    {
      "keywords": [
        "冷却",
        "制冷",
        "闭式循环",
        "冷却水",
        "工业用水"
      ],
      "response": "Arroyo Colla 可作为研究闭式冷却及园区蓄水方案的资源，但须进行季节性流量测量、水质及水量平衡分析，评估干旱风险并取得取水、工程及排放许可。本页面不证明具备工业供水能力，也不授权使用溪流水资源。",
      "link": "technologyWater"
    },
    {
      "keywords": [
        "人工智能",
        "科技园区",
        "科技",
        "数据中心",
        "ai campus",
        "data center",
        "超大规模",
        "智慧城市",
        "创新园区"
      ],
      "response": "人工智能园区与绿色数据中心枢纽是一项研究愿景，可在近116公顷土地上评估超大规模计算、创新园区、生态智慧城市或可持续科技片区，并研究变电站、太阳能与科研空间。土地用途、分割、电力、水、光纤及许可须核实，未证实已安装容量或科技项目盈利能力。",
      "link": "technology"
    },
    {
      "keywords": [
        "大豆价格",
        "大豆行情",
        "谷物价格",
        "小麦价格",
        "玉米价格",
        "粮食价格"
      ],
      "response": "投资分析中心列示国际大豆等商品的历史美元／吨参考，以及 Colonia 作物单产。国际商品价格与当地单产不同，也不等于本地块净收入。数据有明确日期，并非实时行情，请查看各序列时期与来源。",
      "link": "markets"
    },
    {
      "keywords": [
        "牛价",
        "牛只价格",
        "育肥牛价格",
        "犊牛价格",
        "牛肉行情"
      ],
      "response": "市场页面列示乌拉圭育肥牛及犊牛历史价格与来源。每公斤活重和每公斤胴体重不是同一单位。历史价格不是实时行情，也不代表农业经营净回报。",
      "link": "markets"
    },
    {
      "keywords": [
        "计算器",
        "计算",
        "投资回报",
        "盈利",
        "回收期",
        "回报率",
        "roi",
        "irr",
        "payback",
        "翻倍"
      ],
      "response": "回报计算器结合年度收入与土地增值。默认总价920,000美元，年收入率3.2%、年增值率6%，均为可编辑情景，非保证。累计收入不再投资；IRR 假设年末收取收入并在期末出售土地。简单回收期仅靠租金；翻倍指标包含土地价值及累计收入。未扣除交易成本、税款或空置。",
      "link": "calculator"
    },
    {
      "keywords": [
        "林业",
        "森林",
        "montes del plata",
        "桉树",
        "木材",
        "纸浆",
        "conchillas",
        "邓恩桉",
        "蓝桉",
        "巨桉"
      ],
      "response": "林业是土地的重要用途：91%被正式列为林业优先用地，并邻近 Conchillas 的 Punta Pereira 地区 Montes del Plata 纸浆厂与工业综合体。可评估邓恩桉、蓝桉及巨桉种植，以及林业合作或租赁方案。项目、树种及协议须经过技术评估及与企业谈判；尚无已签合作的保证。"
    },
    {
      "keywords": [
        "权利金",
        "生产权利金",
        "地表费",
        "矿业费用",
        "royalty"
      ],
      "response": "《矿业法典》（第15.242号法令法律，第28及45条）区分由勘探许可证持有人缴纳的地表费，以及地表业主的生产权利金分成。第III类金属矿产一般制度下总权利金为5%：国家3%、地表业主2%。按出口 FOB 金额或国内发票金额计征，并依法调整，不是利润比例。由行政机关征收及支付，多业主按宗地内特许面积分配。购地不会自动产生矿业收入。"
    },
    {
      "keywords": [
        "地役权",
        "损害赔偿",
        "矿产所有权",
        "地表业主权利",
        "国家所有",
        "占用赔偿"
      ],
      "response": "矿床依法属于国家（《矿业法典》第4条），购买地表土地不赋予矿权。第28条规定因矿业通行、占用及损害产生的赔偿，以及第45条的生产权利金分成。若业主失去全部或相当部分土地使用，可依法要求购买。各项目须核实矿权、负担及许可，未证实本地块拥有获准矿业生产。"
    },
    {
      "keywords": [
        "矿业",
        "采矿",
        "矿产",
        "黄金",
        "金矿",
        "贵金属",
        "地质",
        "勘探",
        "勘查",
        "dinamige",
        "15242",
        "15.242"
      ],
      "response": "主管机关为 MIEM 下属 DINAMIGE。MIEM 2003年报告记载 Colonia、San José 和 Flores 绿岩带的历史黄金勘探监督，不代表目前官方关注372号或371号宗地。区域 CONEAT 5.02b 描述的花岗岩、混合岩及变质岩并不能证明矿化。本页面没有证实黄金、矿产资源量、储量或盈利的地块化验。需要专业采样、实验分析、矿业地籍及许可核查。矿床属于国家，地表业主依法享有相应权利。"
    },
    {
      "keywords": [
        "地籍",
        "宗地",
        "产权",
        "权属",
        "372",
        "371",
        "公证",
        "登记",
        "抵押",
        "负担",
        "dnc",
        "dgr"
      ],
      "response": "土地包括主体372号宗地及其边界内的371号宗地，合计115公顷余，接近116公顷，位于 Colonia 的 Paraje Tres Esquinas。面积、身份及测绘图须向 DNC Colonia 办公室核查；产权及负担须取得 DGR 有效证明并经过公证产权审查。本页面不证明土地没有权利负担。"
    },
    {
      "keywords": [
        "美国",
        "玉米带",
        "艾奥瓦",
        "伊利诺伊",
        "corn belt",
        "iowa",
        "illinois",
        "comparativa internacional",
        "comparar con otros paises",
        "precio hectarea internacional",
        "benchmark global",
        "precios estados unidos",
        "precios australia",
        "precios argentina",
        "arbitraje"
      ],
      "response": "国际比较采用美国玉米带优质农地每公顷29,500美元的示例参考，本地块参考每公顷8,000美元，低72.9%。这一示例不是整个地区的官方均价，也不代表土壤、单产或设施相同。USDA NASS 提供不同分类、时期及单位的官方背景，须结合来源审慎比较。",
      "link": "international"
    },
    {
      "keywords": [
        "澳大利亚",
        "澳洲",
        "riverina",
        "western districts",
        "victoria"
      ],
      "response": "澳大利亚 Riverina／Western Districts 优质农地采用每公顷18,500美元的示例参考，比较本地块8,000美元低56.8%。示例并非 ABARES 或 Rural Bank 对这些地区发布的美元均价。Rural Bank 原始数据为澳元，未作美元换算；土壤、灌溉、生产及流动性不假设相同。",
      "link": "international"
    },
    {
      "keywords": [
        "阿根廷",
        "潘帕斯",
        "核心产区",
        "pergamino",
        "venado tuerto"
      ],
      "response": "阿根廷核心产区采用每公顷14,000美元示例，取自 CAIR 2022年13,500—15,000美元历史区间；本地块8,000美元低42.9%，不是预期收益。阿根廷大豆出口税33%为历史值，第877/2025号法令定为24%，副产品22.5%；筹划交易时须复核税率。",
      "link": "international"
    },
    {
      "keywords": [
        "国际比较",
        "比较",
        "价差",
        "折价",
        "信用评级",
        "主权风险",
        "出口税",
        "标普"
      ],
      "response": "比较汇集六个每公顷美元参考：美国29,500、澳大利亚18,500、阿根廷14,000（均为示例），DIEA 2025年 Colonia 均价9,707及乌拉圭4,178，以及本地块参考报价8,000。来源、时期及质量不同，价差不是收益。评级衡量主权信用风险，不认证土地产权；0%一般谷物出口税不表示没有其他税费。",
      "link": "international"
    },
    {
      "keywords": [
        "土地价格历史",
        "土地价格走势",
        "历史",
        "升值",
        "增值",
        "通胀",
        "diea",
        "mgap",
        "土地价值走势",
        "历史土地价格"
      ],
      "response": "DIEA／MGAP 全国土地均价由2000年448美元／公顷升至2025年4,178美元／公顷；Colonia 2025年均价为9,707美元／公顷。2000—2025年全国复合年增长率约9.34%，2015—2025年约1.55%，期间选择会改变结果。历史不是未来保证，图表里程碑不包含每年数据，本地块8,000美元／公顷为报价参考而非估值。"
    },
    {
      "keywords": [
        "生产活动",
        "适用",
        "用途",
        "农业",
        "畜牧",
        "养牛",
        "奶业",
        "乳业",
        "谷物种植",
        "轮作"
      ],
      "response": "土地适合农业、畜牧业、奶业及林业。可评估牛只繁育、育成及草地育肥，谷物和饲料轮作，以及 Colonia 传统奶业；拥有牧草及 Arroyo Colla 常年水源。91%被正式列为林业优先用地。实际生产计划须进行农艺技术评估。"
    },
    {
      "keywords": [
        "arroyo colla",
        "colla",
        "水资源",
        "水源",
        "溪流",
        "蓄水塘",
        "灌溉",
        "水量",
        "干旱"
      ],
      "response": "Arroyo Colla 沿边界并穿过地块，提供常年水源，辅以人工蓄水塘，可支持畜牧饮水和牧草管理。补充灌溉须评估流量、水质、基础设施和许可；常年有水不等于已证实工业用水能力。"
    },
    {
      "keywords": [
        "和平",
        "安全",
        "稳定",
        "民主",
        "气候",
        "地震",
        "飓风",
        "自然灾害",
        "gpi"
      ],
      "response": "乌拉圭在2026年全球和平指数中位居163国第43位、南美洲第1位。其制度与宪法保护财产权及平等，为长期投资提供背景。温带气候适合多种农业活动，但干旱、洪水及极端天气等风险仍须评估；排名和国家条件不保证个别投资安全或收益。"
    },
    {
      "keywords": [
        "价格",
        "多少钱",
        "报价",
        "售价",
        "成本",
        "总价"
      ],
      "response": "总价为920,000美元，面积115公顷余，接近116公顷。每公顷8,000美元仅为商业参考，最终单价取决于准确测绘面积及协议。可直接向业主洽谈交易和融资条件。"
    },
    {
      "keywords": [
        "面积",
        "116",
        "115",
        "公顷",
        "多大",
        "土地规模"
      ],
      "response": "372号和371号宗地合计115公顷余，接近116公顷，位于 Paraje Tres Esquinas。准确面积须依据测绘图和地籍记录核查。"
    },
    {
      "keywords": [
        "位置",
        "哪里",
        "地点",
        "怎么去",
        "rosario",
        "tres esquinas"
      ],
      "response": "位于乌拉圭 Colonia 省 Paraje Tres Esquinas，距 Rosario 约18公里。区域地图仅供定位，不显示地籍边界；可联系业主确认考察路线。"
    },
    {
      "keywords": [
        "土壤",
        "coneat",
        "肥力",
        "生产力",
        "土质"
      ],
      "response": "平均加权 CONEAT 指数为97。现有明细：5.02b组103.71公顷、指数88；5.5组10.29公顷、指数158，为肥沃黑土。土壤明细合计114公顷，与两宗地115公顷余的总面积须结合测绘图和 CONEAT 记录核对。"
    },
    {
      "keywords": [
        "橄榄",
        "旅游",
        "乡村旅游"
      ],
      "response": "土地具备农业、畜牧、奶业及林业用途。橄榄种植或乡村旅游可作为需要另行论证的想法，须进行农艺、市场、土地用途和许可评估；并非已落实的项目或收益。"
    },
    {
      "keywords": [
        "租赁",
        "出租",
        "租约",
        "租金",
        "承租人"
      ],
      "response": "现有资料显示土地目前已出租。租金金额、计价币种、期限，以及售出后合同能否延续，均须向业主并结合租赁合同核实；本助手不保证租金收益。"
    },
    {
      "keywords": [
        "融资",
        "分期",
        "付款",
        "贷款"
      ],
      "response": "业主接受评估部分融资方案。首付款、余额、期限、利率及担保均须由双方洽谈并书面约定，未在本页面承诺统一条件。"
    },
    {
      "keywords": [
        "分割",
        "部分购买",
        "少买",
        "小面积"
      ],
      "response": "这里只探讨未来潜力，并非已获批的分割方案或现有城市开发项目。目前土地用于农业、畜牧、奶业和林业生产。概念目标包括22–32个3–5公顷的乡间农庄；预留40%公共空间后，120–180个2,500–5,000平方米的地块；或8–12个8–15公顷的大型农庄或生产园区。数量和面积的上下限不能任意组合。模拟器以四舍五入的116公顷为基数，扣除20–50%的预留地，再以剩余面积除以单块面积并向下取整。房屋数仅按每地块一栋作比较，不代表取得建筑权、可分宗出售或每块均有溪流通道。实际可行数量取决于地籍面积、测量、道路、地形、洪水风险、河岸林、允许用途及审批。",
      "link": "subdivision"
    },
    {
      "keywords": [
        "考察",
        "参观",
        "预约",
        "实地",
        "看地"
      ],
      "response": "可直接通过 WhatsApp +598 99 904 884 或电子邮件 lucianobenech@gmail.com 联系业主，预约 Paraje Tres Esquinas 土地的现场考察。"
    },
    {
      "keywords": [
        "联系",
        "电话",
        "邮箱",
        "电子邮件",
        "luciano",
        "whatsapp"
      ],
      "response": "可直接联系业主 Luciano Benech：WhatsApp／电话 +598 99 904 884，电子邮箱 lucianobenech@gmail.com。"
    },
    {
      "keywords": [
        "colonia",
        "乌拉圭",
        "uruguay"
      ],
      "response": "DIEA 2025年 Colonia 省农村土地平均成交价为9,707美元／公顷，全国为4,178美元／公顷。本地块参考报价8,000美元／公顷，比 Colonia 均价低17.6%，但高于全国均价。土壤、用途、设施和时期不同，这不是本地块估值或收益预测。",
      "link": "international"
    }
  ],
  "ja": [
    {
      "wholeWords": true,
      "keywords": [
        "風力発電",
        "ウィンドファーム",
        "風車",
        "風力",
        "+colonia",
        "colonia+",
        "mas colonia",
        "colonia plus"
      ],
      "response": "Tres Esquinasの約116haの土地は、なだらかな起伏（CONEAT 5.02b）、コロニア県の良好な風況（7〜8.5m/s）、そしてコロニア・デル・サクラメントの革新都市・スマートシティ「+Colonia」との戦略的シナジーにより、風力発電事業の検討に好適です。+Coloniaのテック拠点やデータセンター向けクリーン電力供給（PPA契約）およびUTE系統連系を評価できます。本検討は概念的な調査対象であり、現時点で風力タービンや契約は存在しません。",
      "link": "eolic"
    },
    {
      "wholeWords": false,
      "keywords": [
        "国土計画",
        "土地利用計画",
        "18.308",
        "18308",
        "pai",
        "用途変更",
        "転換可能",
        "郊外地",
        "都市地",
        "河岸後退",
        "緩衝帯"
      ],
      "response": "法律18.308号は土地を農村地・郊外地・都市地に区分します。農業生産用地の用途と制限は続き、面積を分割するだけでは住宅や居住用農園は許可されません。国土計画文書と適用する統合行動プログラム（PAI、第21 bis条）の方式は、コロニア県のIntendenciaおよび県議会の権限に従い確認する必要があります。簡略PAIには「転換可能」の属性が必要です。補完PAIは属性なしでも適用できますが、その属性がない農村地には県の利益に資する旨の宣言が必要です。用途変更が保証されるわけではなく、本物件の属性付与、承認済みPAI、開発許可は確認されていません。洪水リスク、水法典、Arroyo Collaの河畔林保護も検討し、適用される後退距離は個別に定めます。すべての小河川に一律の幅を想定しません。将来の可能性であり、現在は農業生産用農村地です。",
      "link": "subdivisionPlanning"
    },
    {
      "wholeWords": true,
      "keywords": [
        "土地分割",
        "区画分割",
        "分割",
        "区画数",
        "何軒",
        "何戸",
        "住宅の数",
        "建てられる住宅",
        "田園農園",
        "カントリーエステート",
        "エコビレッジ",
        "大型農園"
      ],
      "response": "将来の可能性を検討するもので、承認済みの分譲計画や現在進行中の都市開発ではありません。現在は農業・畜産・酪農・林業の生産用農村地です。概念上の目標は3–5 haの田園農園22–32区画、共用地40%を確保した2,500–5,000 m²の区画120–180区画、または8–15 haの大型農園・生産キャンパス8–12区画です。最大区画数と最大面積を同時に満たせるとは限りません。シミュレーターは丸めた116 haから20–50%の共用地を差し引き、残りを区画面積で割って切り捨てます。住宅数は比較のため1区画1戸と仮定するだけで、建築権、分割売却や各区画からの河川へのアクセスを認めるものではありません。実現可能数は地籍面積、測量、道路、地形、洪水リスク、河畔林、許容用途と承認に左右されます。",
      "link": "subdivision"
    },
    {
      "keywords": [
        "Nueva Helvecia",
        "nueva helvecia",
        "ヌエバ・エルベシア",
        "Colonia Suiza",
        "colonia suiza",
        "コロニア・スイサ"
      ],
      "response": "Nueva Helveciaにあるゾーンの正式名称はZona Franca Colonia Suizaです。工業・商業・サービス活動が行われ、国道や地域港湾につながっています。コロニアの既存フリーゾーン、Montes del PlataのPunta Pereiraとともに、物流・通関サービス・専門人材を検討する地域的背景となります。近接性は提携、施設利用権、本物件への法的地位の適用を意味しません。",
      "link": "freezones"
    },
    {
      "keywords": [
        "フリーゾーン",
        "自由貿易区",
        "自由貿易地域",
        "経済特区",
        "免税区域",
        "zona franca",
        "free zone",
        "15.921",
        "19.566",
        "15921",
        "19566",
        "新規ゾーン",
        "新たなゾーン",
        "ゾーンの申請"
      ],
      "response": "法律19.566号により改正された法律15.921号では、民間開発者が経済財務省（MEF / 国家フリーゾーン局）を通じ、行政府（Poder Ejecutivo）に対して新たな民間フリーゾーンの運営認可を申請できます。 第10条では、経済的実現可能性と国にもたらす便益を実証する投資事業計画が求められます。投資家グループは、技術・投資・雇用の要件、関連許認可、国の審査を条件として申請を進めることができます。認可には国と合意する一時金または定期的な使用料の支払いが伴います。 Paraje Tres Esquinasの本物件は115 ha余り、約116ヘクタールで、緩やかな起伏とArroyo Collaの恒常的な水源を備えます。一続きの土地として事業検討の出発点となりますが、地形の適合性、工業用水の供給能力、インフラ、許容用途について個別の調査が必要です。 これは評価と将来的な提案申請を検討する機会です。本物件にフリーゾーンの指定・認可があるとは確認されていません。購入、面積、既存ゾーンへの近接性は、認可、税免除、将来収益を保証しません。",
      "link": "freezones"
    },
    {
      "keywords": [
        "再生可能",
        "グリーンエネルギー",
        "電力",
        "変電所",
        "太陽光",
        "ute",
        "ゼロカーボン"
      ],
      "response": "UTEによると、ウルグアイは2025年の発電量の98%を再生可能電源で賄いました。AIキャンパスやグリーンデータセンターを検討するうえでの利点です。ただし、本物件への供給可能電力、系統接続、変電所、電力契約、エネルギーの追跡性、100%グリーンエネルギーやゼロカーボンの認証は個別の確認が必要で、導入済みとは確認されていません。",
      "link": "technologyEnergy"
    },
    {
      "keywords": [
        "光回線",
        "光ファイバー",
        "海底ケーブル",
        "通信",
        "接続",
        "遅延",
        "tannat",
        "monet",
        "junior"
      ],
      "response": "Tannatはウルグアイとブラジルを結び、米国につながるMonetと相互接続します。Juniorはブラジルのリオデジャネイロとサントスを結ぶケーブルで、ウルグアイに陸揚げ点はありません。本物件への光回線、経路冗長性、帯域、ブエノスアイレス・サンパウロ・米国への遅延には調査と見積もりが必要です。専用回線や最低遅延が実証済みではありません。",
      "link": "technologyConnectivity"
    },
    {
      "keywords": [
        "冷却",
        "冷房",
        "閉回路",
        "循環水",
        "工業用水"
      ],
      "response": "Arroyo Collaの水資源を活用した閉回路冷却や専用貯水設備を検討できます。季節流量、水質、水収支、干ばつリスク、取水・工事・排水の許可を確認する必要があります。本ページは工業用水の確保量を証明せず、水利用を許可するものでもありません。",
      "link": "technologyWater"
    },
    {
      "keywords": [
        "comap",
        "irae",
        "投資優遇",
        "税制",
        "法人税",
        "imcd",
        "16.906",
        "16906"
      ],
      "response": "フリーゾーン制度（法律15.921号・19.566号）、COMAP投資促進制度（法律16.906号）、科学技術パーク制度は別個の枠組みです。認可を受けた適格なフリーゾーン利用者は条件によりIRAEなどの免税を受けられますが、大規模多国籍企業グループに適用されるIMCDは一般免除の対象外です。COMAPの優遇は認可済み事業によります。土地購入だけで税免除は得られません。",
      "link": "technologyRegime"
    },
    {
      "keywords": [
        "人工知能",
        "ai",
        "データセンター",
        "テクノロジー",
        "キャンパス",
        "スマートシティ",
        "技術地区"
      ],
      "response": "AIキャンパスとグリーンデータセンター拠点は、約116 haで計算施設、変電所、太陽光発電、技術者・研究者の空間を検討する構想です。ハイパースケールデータセンター、イノベーションパーク、持続可能な技術地区などを検討できます。用途、分筆、電力、水、通信、許認可は確認が必要で、設備導入や技術事業の収益性は実証されていません。",
      "link": "technology"
    },
    {
      "keywords": [
        "鉱業権",
        "地役権",
        "損害補償",
        "ロイヤルティ",
        "鉱業使用料",
        "生産ロイヤルティ"
      ],
      "response": "鉱業法典（政令法律15.242号）では、鉱床は国家所有で、土地購入だけで鉱業権は取得できません。第28条は損害・鉱業地役権の補償と、第45条の生産ロイヤルティ配分を定めます。クラスIII金属鉱物の一般制度では合計5%のうち3%が国、2%が地表所有者で、利益ではなく輸出FOB額または国内請求額を基準とし法定調整が適用されます。探査許可保有者の地表使用料は所有者の自動的賃料ではありません。"
    },
    {
      "keywords": [
        "鉱業",
        "採掘",
        "探鉱",
        "探査",
        "鉱物",
        "金鉱",
        "貴金属",
        "地質",
        "dinamige",
        "地下",
        "金は",
        "金が"
      ],
      "response": "MIEMの2003年報告書には、DINAMIGEが監督したコロニア、San José、Floresの金探鉱計画が記録されています。地域の過去の事例で、本物件への現在の公的関心や鉱床を証明するものではありません。地籍372・371の金や貴金属を証明する分析結果、資源量、埋蔵量、収益性は提供されていません。地質調査、採取分析、鉱業地籍と権利、環境許認可の確認が必要です。詳細は鉱業・地質レポートをご覧ください。"
    },
    {
      "keywords": [
        "計算",
        "収益性",
        "収益率",
        "roi",
        "irr",
        "tir",
        "回収期間",
        "投資収益",
        "2倍"
      ],
      "response": "計算ツールは年間収入と土地価格の上昇を組み合わせます。初期値は購入価格USD 920,000、年間収入率3.2%、値上がり率6%で、保証のない調整可能な仮定です。再投資しない累積収入、期末土地価値、総利益、年末収入と最終売却によるIRRを計算します。単純回収期間は賃料のみ、2倍になる期間は土地価値と累積収入を含みます。費用、税金、未稼働期間は控除していません。",
      "link": "calculator"
    },
    {
      "keywords": [
        "大豆",
        "穀物",
        "小麦",
        "牛価格",
        "肉牛価格",
        "子牛",
        "商品市場",
        "相場",
        "金価格"
      ],
      "response": "投資分析センターには、ウルグアイの肉牛・子牛、国際大豆・小麦価格、コロニアの大豆収量、資産比較用の金の過去データがあります。生体重と枝肉重量、トンとトロイオンスなど、単位と対象期間を確認してください。現在の相場や本物件の純収益ではなく、金の系列も敷地内の金の存在を証明しません。",
      "link": "markets"
    },
    {
      "keywords": [
        "米国",
        "アメリカ",
        "コーンベルト",
        "アイオワ",
        "イリノイ",
        "usa",
        "comparativa internacional",
        "comparar con otros paises",
        "precio hectarea internacional",
        "benchmark global",
        "precios estados unidos",
        "precios australia",
        "precios argentina",
        "arbitraje"
      ],
      "response": "国際比較では、米国コーンベルトの優良耕地にUSD 29,500/haの例示値を使用し、本物件の参考価格USD 8,000/haは72.9%低い水準です。外国の参考値は公的地域平均や鑑定価格ではありません。USDA NASSの区分、年度、単位とは区別し、土壌・収量・設備が同等と仮定していません。",
      "link": "international"
    },
    {
      "keywords": [
        "オーストラリア",
        "豪州",
        "リバリナ",
        "ビクトリア"
      ],
      "response": "オーストラリアの比較値USD 18,500/haは、RiverinaとWestern Districtsの優良農地を想定した例示値です。本物件の参考価格は56.8%低い水準ですが、公式平均ではありません。Rural Bankの報告書は豪ドル建てであり、その数値を米ドルとして扱っていません。土壌、灌漑、用途、年度の違いを確認してください。",
      "link": "international"
    },
    {
      "keywords": [
        "アルゼンチン",
        "パンパ",
        "中核地帯",
        "pergamino",
        "venado"
      ],
      "response": "アルゼンチン中核地帯のUSD 14,000/haは、CAIRが2022年に示したUSD 13,500～15,000/haの範囲内の例示値です。現在の平均ではありません。本物件の参考価格は42.9%低い水準です。大豆輸出税33%は過去の税率で、政令877/2025号では大豆24%、副産物22.5%とされています。取引時の制度確認が必要です。",
      "link": "international"
    },
    {
      "keywords": [
        "国際比較",
        "海外比較",
        "外国の農地",
        "農地比較"
      ],
      "response": "六つの参考価格は、米国コーンベルトUSD 29,500/ha、オーストラリア18,500、アルゼンチン中核地帯14,000、DIEAのコロニア2025年平均9,707、本物件8,000、ウルグアイ全国平均4,178です。外国の値は例示、DIEAは取引平均です。価格差は利益予測ではなく、格付けも不動産収益や所有権を保証しません。",
      "link": "international"
    },
    {
      "keywords": [
        "林業",
        "植林",
        "木材",
        "ユーカリ",
        "montes del plata",
        "punta pereira",
        "conchillas",
        "モンテス・デル・プラタ"
      ],
      "response": "本物件の91%は公的な林業優先指定地です。ConchillasのPunta PereiraにあるMontes del Plataパルプ・エネルギー複合施設と港湾ターミナルに近接し、ユーカリ植林や林業提携・賃貸を検討できます。樹種、管理計画、契約は技術評価と交渉が必要です。Montes del Plataの既存フリーゾーンに近いことは、本物件への認可や施設利用を保証しません。",
      "link": "freezones"
    },
    {
      "keywords": [
        "過去の地価",
        "地価の推移",
        "土地価格の推移",
        "diea"
      ],
      "response": "DIEAの2000～2025年の選択観測値で、コロニアと全国平均の農村土地取引価格を比較できます。2025年はコロニアUSD 9,707/ha、全国USD 4,178/haです。各年の全データや予測ではなく、名目米ドル建てです。本物件のUSD 8,000/haは売出参考価格であり、過去価格や鑑定評価ではありません。"
    },
    {
      "keywords": [
        "地籍",
        "登記",
        "所有権",
        "証書",
        "抵当",
        "公証人",
        "371",
        "372",
        "padron",
        "padrón"
      ],
      "response": "主区画Padrón 372と、その外周内のPadrón 371の合計は115 ha余り、約116ヘクタールです。地籍番号、面積、測量図はDNCコロニア事務所で確認できます。所有権と負担の有無はDGRの最新証明書と公証人の権原審査が必要で、本ページは無負担の所有権を認証していません。"
    },
    {
      "keywords": [
        "土壌",
        "coneat",
        "肥沃",
        "地力"
      ],
      "response": "加重平均CONEAT指数は97です。土壌群5.02bは103.71 ha、指数88で、放牧・農業と夏季低地利用に適します。土壌群5.5は10.29 ha、指数158の肥沃な黒色草原土です。この内訳は合計114 haで、両地籍合計115 ha余りとの照合は測量図とCONEAT記録で行います。"
    },
    {
      "keywords": [
        "生産活動",
        "適性",
        "農業",
        "畜産",
        "酪農",
        "放牧",
        "用途",
        "家畜",
        "飼育",
        "牛の飼育"
      ],
      "response": "農業・畜産・酪農・林業の四つの生産用途があります。牛の繁殖・育成・牧草肥育、穀物・飼料作物の輪作、コロニア酪農地帯の酪農を検討でき、牧草地とArroyo Collaの恒常的な水源を備えます。91%が公的な林業優先指定地です。具体的な事業計画は現地条件と許認可を確認して策定します。"
    },
    {
      "keywords": [
        "arroyo colla",
        "水源",
        "小川",
        "ため池",
        "水資源",
        "灌漑"
      ],
      "response": "Arroyo Collaは本物件の恒常的な自然水源で、人工ため池が補完します。家畜給水、牧草地管理、補助灌漑を検討できますが、取水や工事には流量、水質、季節変動と許認可を確認します。恒常的な水の存在は工業用の必要流量を証明するものではありません。"
    },
    {
      "keywords": [
        "賃貸",
        "賃料",
        "リース",
        "借地",
        "契約中"
      ],
      "response": "本物件は賃貸中とされています。賃料、契約通貨、期間、更新・継続、買主への承継条件は、所有者から現行契約を取り寄せて確認してください。計算ツールの年間収入率は仮定であり、現契約の確定賃料を示すものではありません。"
    },
    {
      "keywords": [
        "外国人",
        "外国投資家",
        "海外投資家",
        "購入資格"
      ],
      "response": "民間の外国人投資家はウルグアイ国民と同じ財産権を有し、個人または法律18.092号等の要件を満たす法人で土地を取得できます。具体的な法人形態、登記、税務、資金移動は公証人や専門家と確認してください。"
    },
    {
      "keywords": [
        "平和",
        "安全",
        "安定",
        "災害",
        "気候"
      ],
      "response": "ウルグアイは制度の安定性と投資適格格付けを有し、2026年世界平和度指数では南米1位、163か国中43位とされています。財産権は憲法で保護されています。温暖な気候は農業に適していますが、干ばつ、洪水、暴風などのリスクは現地条件に応じて評価する必要があります。"
    },
    {
      "keywords": [
        "融資",
        "分割",
        "支払条件",
        "ファイナンス"
      ],
      "response": "将来の可能性を検討するもので、承認済みの分譲計画や現在進行中の都市開発ではありません。現在は農業・畜産・酪農・林業の生産用農村地です。概念上の目標は3–5 haの田園農園22–32区画、共用地40%を確保した2,500–5,000 m²の区画120–180区画、または8–15 haの大型農園・生産キャンパス8–12区画です。最大区画数と最大面積を同時に満たせるとは限りません。シミュレーターは丸めた116 haから20–50%の共用地を差し引き、残りを区画面積で割って切り捨てます。住宅数は比較のため1区画1戸と仮定するだけで、建築権、分割売却や各区画からの河川へのアクセスを認めるものではありません。実現可能数は地籍面積、測量、道路、地形、洪水リスク、河畔林、許容用途と承認に左右されます。",
      "link": "subdivision"
    },
    {
      "keywords": [
        "所在地",
        "場所",
        "アクセス",
        "どこ",
        "ロサリオ",
        "コロニア"
      ],
      "response": "ウルグアイのコロニア県Paraje Tres Esquinasに位置し、ロサリオから約18 kmです。県内にはColonia del Sacramentoのフリーゾーン、Nueva HelveciaのColonia Suiza、Conchillas近郊のPunta Pereira・Montes del Plataがあります。地域的な近接性であり、各施設への経路・距離は個別に確認してください。",
      "link": "freezones"
    },
    {
      "keywords": [
        "面積",
        "ヘクタール",
        "広さ",
        "何ha"
      ],
      "response": "地籍372と371の合計は115 ha余り、116ヘクタールに近い面積です。372が主区画で371はその外周内に位置します。最終面積と1ヘクタール当たり単価は測量図・地籍資料に基づいて確認します。"
    },
    {
      "keywords": [
        "価格",
        "金額",
        "いくら",
        "値段",
        "購入費",
        "地価"
      ],
      "response": "売出総額はUSD 920,000です。1ヘクタール当たりの参考価格はUSD 8,000ですが、土地は115 ha余り、約116 haのため、最終的な単価は正確な測量面積で確定します。取引費用や税金は別途確認してください。"
    },
    {
      "keywords": [
        "現地視察",
        "見学",
        "訪問",
        "連絡",
        "問い合わせ",
        "連絡先"
      ],
      "response": "現地視察の調整や資料請求は、所有者Luciano Benechまで直接ご連絡ください。WhatsApp：+598 99 904 884、メール：lucianobenech@gmail.com。"
    }
  ],
  "ko": [
    {
      "wholeWords": true,
      "keywords": [
        "풍력 발전",
        "풍력 단지",
        "풍력 터빈",
        "풍력",
        "+colonia",
        "colonia+",
        "mas colonia",
        "colonia plus"
      ],
      "response": "Tres Esquinas의 약 116ha 부지는 완만한 구릉 지형(CONEAT 5.02b), 콜로니아의 우수한 풍황(7~8.5m/s), 그리고 콜로니아 델 사크라멘토의 혁신 스마트 시티인 +Colonia와의 전략적 시너지 덕분에 풍력 발전 프로젝트를 검토하기에 최적입니다. +Colonia 테크 생태계 및 데이터 센터를 위한 청정 재생에너지 공급(PPA 계약)과 UTE 전력망 연계를 함께 평가할 수 있습니다. 이는 개념적 가능성 검토이며, 현재 설치된 발전 설비나 체결된 계약은 없습니다.",
      "link": "eolic"
    },
    {
      "wholeWords": false,
      "keywords": [
        "국토계획",
        "국토 계획",
        "토지이용계획",
        "토지 이용 계획",
        "18.308",
        "18308",
        "pai",
        "용도변경",
        "용도 변경",
        "교외 토지",
        "도시 토지",
        "하천 이격",
        "완충지"
      ],
      "response": "법률 제18.308호는 농촌·교외·도시 토지를 구분합니다. 농업 생산용 농촌 토지에는 기존 용도와 제한이 적용되며 면적 분할만으로 주택이나 주거용 농장이 허용되지는 않습니다. 국토계획과 적용할 통합 실행 프로그램(PAI, 제21 bis조) 방식은 Colonia 주정부(Intendencia)·주의회에서 각 권한에 따라 확인해야 합니다. 간소 PAI에는 잠재적 전환 가능 속성이 필요합니다. 보완 PAI는 그 속성 없이도 적용될 수 있지만, 속성이 없는 농촌 토지에는 주 차원의 공익 선언이 필요합니다. 용도변경을 보장하지 않으며 이 부지에 속성 부여·승인된 PAI·개발허가는 확인되지 않았습니다. 침수 위험·수법전·Arroyo Colla 하천변 숲 보호도 검토해야 하며, 적용 이격거리는 개별 기술 검토로 정합니다. 모든 하천에 같은 폭을 가정하지 않습니다. 장래 잠재력일 뿐 현재는 농업 생산용 농촌 토지입니다.",
      "link": "subdivisionPlanning"
    },
    {
      "wholeWords": true,
      "keywords": [
        "토지 분할",
        "필지 분할",
        "분할",
        "소분",
        "분양",
        "필지 수",
        "몇 채",
        "몇채",
        "주택 수",
        "주택수",
        "전원 농장",
        "생태마을",
        "생태 마을",
        "대형 농장"
      ],
      "response": "장래 가능성을 검토하는 것으로, 승인된 분할 계획이나 현재의 도시개발 사업이 아닙니다. 현재는 농업·축산·낙농·임업 생산용 농촌 토지입니다. 개념 목표는 3–5ha 전원 농장 22–32개, 공용 유보지 40%를 둔 2,500–5,000m² 필지 120–180개, 또는 8–15ha 대형 농장·생산 캠퍼스 8–12개입니다. 최대 필지 수와 최대 면적을 동시에 적용할 수 있는 것은 아닙니다. 시뮬레이터는 반올림한 116ha에서 20–50%의 유보지를 빼고 남은 면적을 필지 크기로 나눈 뒤 내림합니다. 주택 수는 비교를 위해 필지당 한 채를 가정할 뿐, 건축권·분할 매각이나 각 필지의 하천 접근을 인정하지 않습니다. 실제 가능 규모는 지적 면적·측량·도로·지형·침수 위험·하천변 숲·허용 용도 및 승인에 따릅니다.",
      "link": "subdivision",
      "excludeKeywords": [
        "분할 지급",
        "분할지급"
      ]
    },
    {
      "keywords": [
        "Nueva Helvecia",
        "nueva helvecia",
        "누에바 엘베시아",
        "Colonia Suiza",
        "colonia suiza",
        "콜로니아 수이사"
      ],
      "response": "Nueva Helvecia에 위치하며 산업·상업·서비스 활동과 국도망·지역 항만 연결성을 갖춥니다. 공식 명칭은 Zona Franca Colonia Suiza입니다. 이들 지역은 물류·통관 서비스·전문인력을 검토하는 지역적 배경이 됩니다. 근접성은 협력 관계·해당 기반시설 이용·본 토지에 대한 법적 지위 확대를 의미하지 않습니다. 이동 경로와 거리는 프로젝트별로 평가해야 합니다.",
      "link": "freezones"
    },
    {
      "keywords": [
        "자유무역지대",
        "자유무역지역",
        "자유무역 구역",
        "자유지대",
        "면세구역",
        "면세 지역",
        "zona franca",
        "15.921",
        "19.566",
        "15921",
        "19566",
        "15 921",
        "19 566",
        "신규 특구",
        "자유무역지대 신청"
      ],
      "response": "법률 제19.566호로 개정된 법률 제15.921호는 민간 개발자가 경제재정부(MEF / 국가자유무역지대국)를 통해 행정부에 새로운 민간 자유무역지대 운영 승인을 신청할 수 있도록 규정합니다. 제10조는 경제적 타당성과 국가에 제공할 편익을 입증하는 투자 프로젝트를 요구합니다. 투자자 그룹은 기술·투자·고용 요건, 관련 허가 및 국가의 심사를 전제로 신청을 추진할 수 있습니다. 승인은 국가와 합의한 일시금 또는 정기 사용료의 납부를 수반합니다. Paraje Tres Esquinas의 이 토지는 115ha를 조금 넘어 약 116헥타르이며, 완만한 기복과 Arroyo Colla의 상시 수원을 갖춥니다. 연속된 부지 규모는 프로젝트 검토의 출발점이 될 수 있으나, 지형 적합성·산업용수 가용성·기반시설·허용 용도에는 별도 조사가 필요합니다. 평가 후 제안을 제출할 가능성을 검토하는 기회입니다. 본 토지에는 자유무역지대 지정이나 승인이 확인된 바 없습니다. 매입·부지면적·기존 자유무역지대와의 근접성은 승인·면세·향후 수익을 보장하지 않습니다.",
      "link": "freezones"
    },
    {
      "keywords": [
        "콜로니아 자유무역지대",
        "콜로니아 자유무역지역",
        "zona franca colonia"
      ],
      "response": "Colonia del Sacramento에 위치하며, 국제무역과 연계된 산업·상업·물류 활동의 기반을 갖춘 지역입니다. 평가 후 제안을 제출할 가능성을 검토하는 기회입니다. 본 토지에는 자유무역지대 지정이나 승인이 확인된 바 없습니다. 매입·부지면적·기존 자유무역지대와의 근접성은 승인·면세·향후 수익을 보장하지 않습니다.",
      "link": "freezones"
    },
    {
      "keywords": [
        "몬테스 델 플라타",
        "montes del plata",
        "punta pereira",
        "conchillas",
        "임업",
        "조림",
        "유칼립투스",
        "목재",
        "펄프"
      ],
      "response": "전체의 91%가 공식 임업 우선지역인 점은 주요 생산 자산입니다. 콜로니아주 Conchillas의 Punta Pereira에 있는 Montes del Plata 펄프 공장 및 산업단지와 가까워 임업 개발을 위한 우수한 물류 입지를 제공합니다. 임업 적성을 바탕으로 Eucalyptus dunnii·Eucalyptus globulus·Eucalyptus grandis를 활용한 목재 생산을 계획할 수 있습니다. 수종과 관리 계획은 토양 및 입지에 대한 기술 평가로 결정합니다. 전략적 위치를 바탕으로 Montes del Plata와 임업 협력 또는 임대차 계약을 제안할 기회를 검토할 수 있습니다. 개별 계약은 기술 평가와 조건 협상을 거쳐 수립됩니다. Conchillas 인근 Montes del Plata 펄프·에너지 복합시설은 임산업과 Río de la Plata의 항만 터미널을 결합합니다."
    },
    {
      "keywords": [
        "재생에너지",
        "재생 에너지",
        "친환경 전력",
        "친환경 에너지",
        "태양광",
        "변전소",
        "ute",
        "탄소배출 제로"
      ],
      "response": "우루과이는 2025년 수력·풍력·바이오매스·태양광을 통해 재생에너지 발전 비중 98%를 달성했습니다. UTE 전력망과 재생에너지 인증서(CER)는 100% 친환경 에너지를 목표로 추적 가능한 전력 조달을 설계할 기반을 제공합니다. 가용 전력·변전소·계통 연결은 UTE와의 검토가 필요합니다. CER은 특정 소비량과 기간에 적용되며, 탄소배출 제로 인증에는 프로젝트 배출량 평가도 필요합니다.",
      "link": "technologyEnergy"
    },
    {
      "keywords": [
        "광섬유",
        "해저케이블",
        "해저 케이블",
        "통신 연결",
        "연결성",
        "지연시간",
        "지연 시간",
        "대역폭",
        "tannat",
        "monet",
        "junior"
      ],
      "response": "Tannat은 우루과이와 브라질을 연결하고, 미국으로 이어지는 Monet과 상호 연결됩니다. Junior는 브라질의 리우데자네이루와 산투스를 연결하며 우루과이에 육양점이 없습니다. 부에노스아이레스·상파울루·미국으로의 연결 경로는 지역적 검토 사항이며, 부지까지의 광섬유 연결, 경로 이중화, 대역폭과 지연시간은 통신사업자의 조사·견적·계약을 통해 확인해야 합니다. 본 토지에 전용회선이나 최소 지연시간이 확보되었다는 근거는 없습니다.",
      "link": "technologyConnectivity"
    },
    {
      "keywords": [
        "comap",
        "irae",
        "imcd",
        "기술 투자 제도",
        "투자촉진",
        "면세"
      ],
      "response": "서비스 자유무역지대(법률 제15.921호 및 제19.566호), COMAP 투자촉진제도(법률 제16.906호) 또는 과학기술단지(법률 제19.784호)를 검토할 수 있습니다. 서로 다른 제도이며, 적격 자유무역지대 입주자는 IRAE 법인소득세 및 수입 관련 세금 면제를 받을 수 있습니다. 법률 제16.906호는 자본과 이익의 자유로운 이전을 보장합니다. 혜택에는 승인과 요건 충족이 필요합니다. 본 토지에 자유무역지대 또는 기술단지 승인이 확인된 바는 없습니다. 대규모 다국적기업은 일반 면세 대상에서 제외되는 국내최저추가세(IMCD)의 적용 여부를 검토해야 합니다.",
      "link": "technologyRegime"
    },
    {
      "keywords": [
        "냉각",
        "냉방",
        "폐회로",
        "재순환",
        "산업용수"
      ],
      "response": "Arroyo Colla와 부지 내 수자원은 산업용 폐회로 냉각, 효율적인 재순환, 캠퍼스 전용 저수지의 가능성을 검토할 기회를 제공합니다. 매각 설명상 상시 수원이 있으나 유량 측정값이나 검증된 산업용 공급능력은 제시되지 않았습니다. 설계에는 계절별 물수지·수질 분석·환경 평가·취수 허가가 필요합니다.",
      "link": "technologyWater"
    },
    {
      "keywords": [
        "기술 캠퍼스",
        "인공지능",
        "데이터센터",
        "데이터 센터",
        "기술",
        "스마트시티",
        "혁신지구",
        "하이퍼스케일",
        "ai 캠퍼스",
        "ai campus",
        "artificial intelligence"
      ],
      "response": "약 116헥타르에서 대규모 디지털 인프라를 구상합니다. 인공지능 캠퍼스, 하이퍼스케일 데이터센터, 혁신단지·친환경 스마트시티 또는 지속가능한 기술지구를 검토할 수 있습니다. 지적 필지 371과 372의 합산 면적은 115ha를 조금 넘어 약 116헥타르입니다. 컴퓨팅 시설·변전소·부지 내 태양광 발전단지·엔지니어와 연구자를 위한 생활·연구·업무공간을 결합한 캠퍼스를 검토할 수 있습니다. 배치와 토지 분할은 측량·토지이용계획·임업 및 환경 규제·허가에 따릅니다. 기술 프로젝트 없이 용도별 면적이나 전력용량을 확정하지 않습니다.",
      "link": "technology"
    },
    {
      "keywords": [
        "대두 가격",
        "대두 시세",
        "대두 수확",
        "곡물 가격",
        "곡물 시세",
        "밀 가격",
        "콩 가격",
        "대두",
        "곡물",
        "밀 시세"
      ],
      "response": "미국 걸프 FOB 대두 및 미국산 HRW 밀 가격입니다. 국제 참고치이며, 우루과이 실수취 가격에는 물류와 거래 조건이 반영됩니다. 세계은행은 2025년부터 유지종자 시계열 대체를 보고하므로 비교 시 주의가 필요합니다. DIEA의 과거 주별 시계열(표 10)이며 해당 필지의 수확량이 아닙니다. 별도 2020/21년 관측값은 비관개 1기작 대두 2,153kg/ha, 비관개 2기작 대두 2,010kg/ha입니다(표 5). 차트 시계열과 분류가 다릅니다. 과거 데이터이며 실시간 시세나 본 토지의 순수익을 나타내지 않습니다.",
      "link": "markets"
    },
    {
      "keywords": [
        "가축 가격",
        "가축 시세",
        "소 가격",
        "소 시세",
        "송아지 가격",
        "송아지 시세",
        "비육우 가격"
      ],
      "response": "비육우와 140kg 송아지의 생체중 기준 가격입니다. INAC의 도체중 kg당 가격과 다릅니다. 축산 수익은 생산성·기후·비용에도 영향을 받습니다. 각 시계열의 단위와 기간을 확인하세요. 과거 값이며 실시간 시세나 순수익률이 아닙니다.",
      "link": "markets"
    },
    {
      "keywords": [
        "계산기",
        "계산",
        "시뮬레이션",
        "수익률",
        "수익성",
        "투자수익",
        "roi",
        "irr",
        "tir",
        "회수기간",
        "회수 기간",
        "두 배",
        "수익"
      ],
      "response": "계산기는 연간 수입과 토지가치 상승을 결합합니다. 기본값은 매입가격 USD 920,000, 연간 수익률 3.2%, 가치 상승률 6%이며 모두 보장 없는 조정 가능한 가정입니다. 수입은 재투자하지 않습니다. IRR은 연말 수입과 최종 매각을 반영하고, 단순 회수기간은 수입만으로 계산합니다. 토지가치와 누적 수입을 합해 두 배 도달기간을 계산하며 비용·세금·공실은 차감하지 않습니다.",
      "excludeKeywords": [
        "광업",
        "광물",
        "로열티",
        "지역권"
      ],
      "link": "calculator"
    },
    {
      "keywords": [
        "로열티",
        "생산부담금",
        "생산 부담금",
        "광업 사용료",
        "생산 로열티",
        "canon"
      ],
      "response": "지표 토지소유자는 법정 생산 로열티(canon de producción)의 배분을 받을 권리가 있습니다(제28조 및 제45조). 제III류 금속광물의 일반 제도상 총 로열티는 5%이며 국가 3%, 지표 토지소유자 2%로 배분됩니다. 기준은 제45조의 국제가격 조정을 반영한 수출 광물의 FOB 금액 또는 국내 청구금액이며, 이익에 대한 비율이 아닙니다. 지표 사용료(canon de superficie)는 탐사 허가 보유자가 납부하며 토지소유자의 자동 임대수입이 아닙니다. 행정기관이 생산 로열티를 징수하고 토지소유자 몫을 지급합니다. 소유자가 여럿이면 각 토지 안의 광업권 구역 면적에 비례해 배분합니다(제45조)."
    },
    {
      "keywords": [
        "지역권",
        "손해배상",
        "손해 배상",
        "보상",
        "광물 소유권",
        "광상 소유권"
      ],
      "response": "법령 제15.242호로 승인된 광업법전의 현행 조문에 따르면 모든 광상은 국가 소유이며 양도나 취득시효의 대상이 아닙니다(제4조). 토지 취득만으로 광업 권원이 부여되지 않습니다. 지표 토지소유자는 통행·점유를 포함하는 광업 지역권과 광업 활동으로 인한 손실·손해에 대한 보상을 받을 권리가 있습니다. 예방 조치가 시행된 경우에도 해당됩니다(제28조 및 제31조). 광업으로 토지 전체 또는 상당 부분을 이용할 수 없게 된 경우, 소유자는 제28조(c)의 조건에 따라 광업 권원 보유자에게 매수를 요구할 수 있습니다."
    },
    {
      "keywords": [
        "광업",
        "광물",
        "금 탐사",
        "금이 있",
        "금 매장",
        "귀금속",
        "dinamige",
        "miem",
        "지질",
        "지하",
        "탐사",
        "매장량",
        "광상",
        "15242",
        "15.242"
      ],
      "response": "우루과이 산업에너지광업부(MIEM)의 2003년 보고서는 국립광업지질국(DINAMIGE)이 콜로니아·San José·Flores의 녹색암대에서 금 탐사 프로그램을 검토·감독한 사실을 기록합니다. 이는 지역의 과거 사례이며, 현재 해당 필지에 대한 공적 관심을 입증하지 않습니다. CONEAT 토양군 5.02b의 지역 설명에는 콜로니아 Rosario 주변의 데본기 이전 암석, 화강암·미그마타이트·편암질 변성암이 기록되어 있습니다. 이는 지하 연구의 기초 자료이며, 토양 분류 자체가 본 토지의 광물화를 입증하지는 않습니다. 필지 372와 371에 금이나 기타 귀금속이 있는지는 시료 채취와 실험실 분석으로 확인해야 합니다. 이 페이지는 그 존재를 입증하는 분석 결과를 제공하지 않으며, 광물자원·매장량·광업 수익성을 인증하지 않습니다. 미량 흔적이나 이상대만으로 경제성 있는 광상이 성립하지는 않습니다. 법령 제15.242호로 승인된 광업법전의 현행 조문에 따르면 모든 광상은 국가 소유이며 양도나 취득시효의 대상이 아닙니다(제4조). 토지 취득만으로 광업 권원이 부여되지 않습니다. 자세한 보고서와 공식 출처는 mineria.html에서 확인하세요."
    },
    {
      "keywords": [
        "지적",
        "필지",
        "소유권",
        "등기",
        "공증",
        "담보",
        "채무",
        "서류",
        "372",
        "371"
      ],
      "response": "주필지인 Padrón 372와 그 경계 안에 위치한 Padrón 371로 구성됩니다. Paraje Tres Esquinas에 있으며, 합산 면적은 115ha를 조금 넘어 약 116ha에 이릅니다. 우루과이 국가지적국(DNC) 콜로니아 사무소를 통해 필지 372와 371의 식별 정보·지적증명서·측량도를 확인할 수 있습니다. 소유권과 담보 등 권리 부담은 최신 등기증명서 및 공증인의 소유권 검토를 통해 국가등기국(DGR)에서 확인해야 합니다."
    },
    {
      "keywords": [
        "미국",
        "콘벨트",
        "아이오와",
        "일리노이",
        "corn belt",
        "iowa",
        "illinois",
        "usa",
        "comparativa internacional",
        "comparar con otros paises",
        "precio hectarea internacional",
        "benchmark global",
        "precios estados unidos",
        "precios australia",
        "precios argentina",
        "arbitraje"
      ],
      "response": "미국 콘벨트 우량 농지의 예시 참고가격은 USD 29,500/ha이며, 본 토지의 참고가격 USD 8,000/ha보다 높습니다. 본 토지 가격은 이 기준보다 72.9% 낮습니다. USDA 공식 통계의 지역 평균과 동일한 수치가 아니며 토양·수확량·시설의 동등성을 가정하지 않습니다. USDA NASS 2025에 따르면 아이오와와 일리노이의 평균 경작지 가격은 각각 USD 10,300/acre와 USD 9,850/acre로, 약 USD 25,452/ha와 USD 24,340/ha에 해당합니다. 환산: 1acre = 0.40468564224ha. USD 29,500/ha는 이 주 평균보다 높은 우량 농지 예시 시나리오입니다.",
      "link": "international"
    },
    {
      "keywords": [
        "호주",
        "오스트레일리아",
        "리베리나",
        "riverina",
        "australia",
        "western districts"
      ],
      "response": "호주 우량 농지의 예시 참고가격은 USD 18,500/ha이며, 본 토지의 USD 8,000/ha보다 높습니다. 본 토지 가격은 이 기준보다 56.8% 낮습니다. 2024년 거래를 다룬 Rural Bank / Bendigo Bank의 2025년 보고서는 Riverina Murray의 중앙값을 AUD 9,704/ha, 빅토리아 South West를 AUD 18,403/ha로 제시합니다. 이는 USD가 아닌 호주달러이며 본 비교에서는 환산하지 않습니다. USD 18,500/ha 시나리오는 해당 보고서의 수치로 제시되지 않습니다. ABARES는 농업 부문의 배경자료를 제공하며 해당 지역을 감정하지 않습니다.",
      "link": "international"
    },
    {
      "keywords": [
        "아르헨티나",
        "팜파스",
        "pampa",
        "argentina",
        "pergamino",
        "venado"
      ],
      "response": "CAIR는 2022년 기사에서 핵심 농업지대의 가격 범위를 USD 13,500~15,000/ha로 제시했습니다. USD 14,000/ha는 이 과거 범위 내의 예시 참고치이며 현재 평균이 아닙니다. 콜로니아와 우루과이는 DIEA 2025 공식 평균인 USD 9,707/ha와 USD 4,178/ha를 사용합니다. 본 토지의 매각가격은 참고치이며 단위가격은 측량도에 따릅니다. ¹ 0%는 우루과이·미국·호주의 일반 곡물 수출관세를 뜻하며 모든 세금과 비용이 없다는 의미가 아닙니다. 호주는 곡물 부문별 부담금을 부과합니다. ² 아르헨티나의 33%는 과거 대두 세율이며, 대통령령 877/2025는 대두 24%, 부산물 22.5%를 규정했습니다. 다른 작물에는 다른 세율이 적용되며 거래 구조 설계 시 다시 확인해야 합니다.",
      "link": "international"
    },
    {
      "keywords": [
        "국제 비교",
        "국제비교",
        "해외 비교",
        "해외 농지",
        "세계 농지",
        "미국과 비교",
        "호주와 비교",
        "국가신용",
        "수출관세",
        "비교"
      ],
      "response": "여섯 가지 참고가격(USD/ha)은 미국 콘벨트 29,500, 호주 18,500, 아르헨티나 14,000, 콜로니아 DIEA 2025 평균 9,707, 본 토지 8,000, 우루과이 DIEA 2025 평균 4,178입니다. 외국 가격은 예시 기준이며 DIEA는 실제 거래 평균입니다. 서로 다른 토양·기간·통화·대상 범위를 고려해야 합니다. S&P 외화표시 국가채무 등급: 미국 AA+, 호주 AAA, 우루과이 BBB+, 아르헨티나 B−. 연결된 출처를 2026년 11월 1일 확인한 기준입니다. 국가신용위험을 측정하는 지표이며 소유권·토지 유동성·수익을 보장하지 않습니다.",
      "link": "international"
    },
    {
      "keywords": [
        "가격 추이",
        "과거 가격",
        "가치 상승",
        "인플레이션",
        "diea",
        "mgap",
        "토지 가격 추이",
        "토지가격 추이",
        "과거 토지 가격",
        "역사적 토지가격",
        "토지가치 상승",
        "토지 가치 상승"
      ],
      "response": "DIEA/MGAP 전국 평균은 2000년 USD 448/ha, 2024년 USD 3,967/ha, 2025년 USD 4,178/ha이며 연도별 변동이 있습니다. 콜로니아의 2025년 평균은 USD 9,707/ha입니다. 실제 거래 평균이며 본 토지의 감정가가 아닙니다. 복리 성장률은 기간에 따라 다릅니다. 제시된 DIEA 관측값은 2000년 USD 448/ha에서 2025년 USD 4,178/ha로 상승했습니다(연복리 9.34%). 2015~2025년은 1.55%였습니다. 6~8%라는 참고치는 기간을 명시해야 하며 보장된 연간 수익률이 아닙니다."
    },
    {
      "keywords": [
        "적성",
        "생산 활동",
        "생산활동",
        "농업",
        "축산",
        "낙농",
        "사육",
        "곡물 재배",
        "경작",
        "용도",
        "소를 기르",
        "소를 기를",
        "소 사육",
        "가축 사육"
      ],
      "response": "소 번식·육성·목초 비육, 비옥한 토양의 곡물 재배·사료작물 윤작, 콜로니아 낙농 지대의 전통적인 낙농업이 가능합니다. 우량 목초지와 Arroyo Colla의 상시 수원이 있습니다. 91%가 공식 임업 우선지역인 임업 적성까지 갖추어 네 가지 생산 용도를 구성합니다."
    },
    {
      "keywords": [
        "arroyo colla",
        "colla",
        "수자원",
        "수원",
        "하천",
        "관개",
        "저수지",
        "가뭄",
        "유량",
        "용수",
        "물 공급",
        "물이 있",
        "물은",
        "물의"
      ],
      "response": "Arroyo Colla는 토지의 경계를 따라 흐르고 내부를 지나며 상시 물을 제공합니다. 콜로니아 Rosario강의 주요 지류 중 하나이며, 농장 내 사용 중인 인공 저수지가 이를 보완합니다. Arroyo Colla의 상시 수원과 보완 저수지가 있습니다. 취수 및 관개 설계에는 유량 측정·수질 검토·관련 허가가 필요합니다. 계절별·가뭄 시 유량과 수질, 이용 허가를 확인해야 하며 무한한 수량을 보장하지 않습니다."
    },
    {
      "keywords": [
        "평화",
        "안전",
        "안정",
        "테러",
        "전쟁",
        "분쟁",
        "민주",
        "자연재해",
        "지진",
        "허리케인",
        "화산",
        "gpi"
      ],
      "response": "우루과이는 경제평화연구소의 2026년 세계평화지수에서 163개국 중 43위, 남미 1위입니다. 세속적 민주공화국이며 헌법상 사유재산과 법 앞의 평등을 보호합니다. 외국인 민간 투자자도 동일한 재산권을 가집니다. 범죄나 위험이 전혀 없다는 의미는 아니며 가뭄·홍수·폭풍에 대한 평가가 필요합니다."
    },
    {
      "keywords": [
        "가격",
        "얼마",
        "매입금액",
        "매입 금액",
        "총액",
        "비용"
      ],
      "response": "총 매각가격은 USD 920,000이며 면적은 115ha를 조금 넘는 약 116헥타르입니다. USD 8,000/ha는 거래 참고가격이고, 최종 단위가격은 정확한 지적 면적으로 산정합니다. 분할 지급은 소유주와 조건 협의가 필요합니다."
    },
    {
      "keywords": [
        "116",
        "115",
        "면적",
        "규모",
        "넓이",
        "헥타르",
        "크기"
      ],
      "response": "주필지인 Padrón 372와 그 경계 안에 위치한 Padrón 371로 구성됩니다. Paraje Tres Esquinas에 있으며, 합산 면적은 115ha를 조금 넘어 약 116ha에 이릅니다. 농업 · 축산 · 낙농 · 임업의 네 가지 생산 용도. 전체의 91%가 공식 임업 우선지역입니다."
    },
    {
      "keywords": [
        "위치",
        "어디",
        "로사리오",
        "콜로니아",
        "rosario",
        "colonia"
      ],
      "response": "우루과이 콜로니아주 Paraje Tres Esquinas에 있으며 로사리오에서 약 18km 떨어져 있습니다. 지역 지도는 참고용이며 정확한 경계는 측량도로 확인해야 합니다."
    },
    {
      "keywords": [
        "토양",
        "coneat",
        "비옥도",
        "생산성"
      ],
      "response": "평균 CONEAT 지수는 97입니다. 토양군 5.02b는 103.71ha(지수 88), 토양군 5.5는 10.29ha(지수 158, 비옥한 흑토)입니다. 구성표 합계는 114ha이므로 전체 지적 면적과는 측량도·CONEAT 기록을 대조해야 합니다."
    },
    {
      "keywords": [
        "올리브",
        "관광",
        "체험농장",
        "관광농원"
      ],
      "response": "올리브 재배나 농촌관광 등 다른 용도는 토양·기후·기반시설·시장성과 토지이용 및 환경 규정을 검토해야 합니다. 해당 사업의 적성이나 수익성이 확인된 것은 아닙니다."
    },
    {
      "keywords": [
        "임대차",
        "임대",
        "임차",
        "임대료",
        "임차인"
      ],
      "response": "현재 임대 중인 것으로 안내됩니다. 임대료·통화·기간·매수 후 계약 유지 여부는 소유주 및 계약 서류로 확인해야 합니다."
    },
    {
      "keywords": [
        "분할 지급",
        "분할지급",
        "금융",
        "할부",
        "융자"
      ],
      "response": "소유주와 분할 지급을 협의할 수 있습니다. 계약금·기간·금리·담보·최종 조건은 개별 협상 및 계약 확인이 필요하며 사전에 확정된 금융 조건은 없습니다."
    },
    {
      "keywords": [
        "분할",
        "소분",
        "분양",
        "일부 매입"
      ],
      "response": "장래 가능성을 검토하는 것으로, 승인된 분할 계획이나 현재의 도시개발 사업이 아닙니다. 현재는 농업·축산·낙농·임업 생산용 농촌 토지입니다. 개념 목표는 3–5ha 전원 농장 22–32개, 공용 유보지 40%를 둔 2,500–5,000m² 필지 120–180개, 또는 8–15ha 대형 농장·생산 캠퍼스 8–12개입니다. 최대 필지 수와 최대 면적을 동시에 적용할 수 있는 것은 아닙니다. 시뮬레이터는 반올림한 116ha에서 20–50%의 유보지를 빼고 남은 면적을 필지 크기로 나눈 뒤 내림합니다. 주택 수는 비교를 위해 필지당 한 채를 가정할 뿐, 건축권·분할 매각이나 각 필지의 하천 접근을 인정하지 않습니다. 실제 가능 규모는 지적 면적·측량·도로·지형·침수 위험·하천변 숲·허용 용도 및 승인에 따릅니다.",
      "link": "subdivision"
    },
    {
      "keywords": [
        "방문",
        "답사",
        "현장",
        "보러"
      ],
      "response": "현장 방문 예약은 소유주 Luciano Benech에게 WhatsApp +598 99 904 884 또는 이메일 lucianobenech@gmail.com으로 직접 문의하세요."
    },
    {
      "keywords": [
        "문의",
        "연락",
        "전화",
        "이메일",
        "소유주",
        "주인"
      ],
      "response": "소유주 Luciano Benech에게 WhatsApp +598 99 904 884 또는 이메일 lucianobenech@gmail.com으로 직접 문의할 수 있습니다."
    }
  ]
};

const ASSISTANT_FALLBACKS = Object.freeze({
  "es": "Gracias por tu consulta. Para este punto específico o para coordinar una visita presencial, te conectamos directamente con el propietario Luciano Benech al WhatsApp +598 99 904 884 o lucianobenech@gmail.com.",
  "en": "Thank you for your inquiry. For specific legal, technical or contract inquiries, you can reach Luciano Benech directly on WhatsApp (+598 99 904 884) or lucianobenech@gmail.com.",
  "pt": "Obrigado pela sua consulta. Para detalhes específicos sobre o contrato, financiamento ou títulos, fale diretamente com Luciano Benech pelo WhatsApp (+598 99 904 884) ou lucianobenech@gmail.com.",
  "zh": "感谢咨询。具体法律、技术、融资或合同问题，请直接通过 WhatsApp +598 99 904 884 或 lucianobenech@gmail.com 联系业主 Luciano Benech。",
  "ja": "お問い合わせありがとうございます。個別の法務・技術・契約内容については、所有者Luciano Benechまで直接ご連絡ください。WhatsApp：+598 99 904 884、メール：lucianobenech@gmail.com。",
  "ko": "문의해 주셔서 감사합니다. 법률·기술·계약·분할 지급·소유권에 관한 구체적인 사항은 소유주 Luciano Benech에게 WhatsApp +598 99 904 884 또는 lucianobenech@gmail.com으로 직접 문의하세요."
});

function normalizeAssistantText(value) {
  // Recompose Hangul and Japanese voicing after removing Latin combining accents.
  return String(value ?? '').normalize('NFKC').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').normalize('NFC');
}

function getAssistantEntry(message, lang = 'es') {
  const norm = normalizeAssistantText(message);
  const list = Object.hasOwn(FAQS, lang) ? FAQS[lang] : FAQS.es;
  const words = ` ${norm.replace(/[^\p{L}\p{N}]+/gu, ' ').trim()} `;
  const matchesKeyword = (keyword, wholeWords) => {
    const key = normalizeAssistantText(keyword);
    // Preserve explicit plus-prefixed/suffixed brand tokens like "+colonia" / "colonia+" so bare "colonia" never hijacks wind FAQ.
    if (key.includes('+')) {
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(^|[^\\p{L}\\p{N}+])${escaped}(?=$|[^\\p{L}\\p{N}+])`, 'u').test(norm);
    }
    // CJK queries commonly omit spaces; Korean particles attach to the noun.
    const native = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(key);
    const keyWords = key.replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    // Short Latin abbreviations such as AI must not match inside "email".
    if (!native && /^[a-z]{1,3}$/.test(key)) {
      return new RegExp(`(^|[^a-z0-9])${key}(?=$|[^a-z0-9])`, 'u').test(norm);
    }
    return native || !wholeWords ? norm.includes(key) : words.includes(` ${keyWords} `);
  };

  for (const item of list) {
    if (item.excludeKeywords && item.excludeKeywords.some(keyword => matchesKeyword(keyword, false))) continue;
    if (item.requireAnyKeywords && !item.requireAnyKeywords.some(keyword => matchesKeyword(keyword, true))) continue;
    const matches = item.keywords.some(keyword => matchesKeyword(keyword, item.wholeWords));
    if (matches) return item;
  }

  return {response: Object.hasOwn(ASSISTANT_FALLBACKS, lang) ? ASSISTANT_FALLBACKS[lang] : ASSISTANT_FALLBACKS.es};
}

function getAssistantReply(message, lang = 'es') {
  return getAssistantEntry(message, lang).response;
}

const ASSISTANT_LINKS = Object.freeze({
  calculator: '#calculadora', markets: '#mercados', international: '#land-panel-international',
  technology: '#campus', technologyEnergy: '#energia', technologyWater: '#agua',
  technologyConnectivity: '#conectividad', technologyRegime: '#regimen', freezones: '#zonas-francas',
  subdivision: '#simulador', subdivisionPlanning: '#ordenamiento', eolic: ''
});
const ASSISTANT_LINK_LABELS = Object.freeze({
  "es": {
    "calculator": "Abrir calculadora de retorno →",
    "markets": "Ver mercados y fuentes históricas →",
    "international": "Ver comparativa internacional y fuentes →",
    "technology": "Explorar el Campus de IA & Green Hub →",
    "technologyEnergy": "Energía para un campus sostenible →",
    "technologyWater": "Agua y refrigeración del campus →",
    "technologyConnectivity": "Conectividad para el campus →",
    "technologyRegime": "Marco para inversión tecnológica →",
    "freezones": "Zonas francas: solicitud y entorno →",
    "subdivision": "Explorar simulador de fracciones y casas →",
    "subdivisionPlanning": "Ordenamiento territorial y condiciones →",
    "eolic": "Potencial eólico y +Colonia →"
  },
  "en": {
    "calculator": "Open return calculator →",
    "markets": "View markets and historical sources →",
    "international": "View international comparison and sources →",
    "technology": "Explore the AI Campus & Green Hub →",
    "technologyEnergy": "Energy for a sustainable campus →",
    "technologyWater": "Campus water and cooling →",
    "technologyConnectivity": "Campus connectivity →",
    "technologyRegime": "Technology-investment framework →",
    "freezones": "Free zones: application and regional context →",
    "subdivision": "Explore the parcel and house simulator →",
    "subdivisionPlanning": "Land-use planning and conditions →",
    "eolic": "Wind potential and +Colonia →"
  },
  "pt": {
    "calculator": "Abrir calculadora de retorno →",
    "markets": "Ver mercados e fontes históricas →",
    "international": "Ver comparação internacional e fontes →",
    "technology": "Explorar o Campus de IA & Green Hub →",
    "technologyEnergy": "Energia para um campus sustentável →",
    "technologyWater": "Água e refrigeração do campus →",
    "technologyConnectivity": "Conectividade do campus →",
    "technologyRegime": "Marco para investimento tecnológico →",
    "freezones": "Zonas francas: solicitação e entorno →",
    "subdivision": "Explorar simulador de frações e casas →",
    "subdivisionPlanning": "Ordenamento territorial e condições →",
    "eolic": "Potencial eólico e +Colonia →"
  },
  "zh": {
    "calculator": "打开回报计算器 →",
    "markets": "查看市场及历史资料来源 →",
    "international": "查看国际比较及来源 →",
    "technology": "了解人工智能园区与绿色枢纽 →",
    "technologyEnergy": "可持续园区能源 →",
    "technologyWater": "园区水资源与冷却 →",
    "technologyConnectivity": "园区通信连接 →",
    "technologyRegime": "科技投资制度 →",
    "freezones": "了解自由区制度及区域背景 →",
    "subdivision": "打开地块与房屋数量模拟器 →",
    "subdivisionPlanning": "了解国土规划与条件 →",
    "eolic": "查看风电潜力与 +Colonia 协同 →"
  },
  "ja": {
    "calculator": "収益計算ツールを開く →",
    "markets": "市場と過去データの情報源を見る →",
    "international": "国際比較と情報源を見る →",
    "technology": "AIキャンパスとグリーン拠点を検討 →",
    "technologyEnergy": "持続可能なキャンパスの電力 →",
    "technologyWater": "キャンパスの水資源と冷却 →",
    "technologyConnectivity": "キャンパスの通信接続 →",
    "technologyRegime": "テクノロジー投資の制度 →",
    "freezones": "フリーゾーン制度と地域の拠点を見る →",
    "subdivision": "区画・住宅数シミュレーターを見る →",
    "subdivisionPlanning": "国土計画と適用条件を見る →",
    "eolic": "風力発電の将来性と +Colonia シナジー →"
  },
  "ko": {
    "calculator": "수익률 계산기 열기 →",
    "markets": "시장 및 과거 자료 출처 보기 →",
    "international": "국제 비교 및 출처 보기 →",
    "technology": "AI 캠퍼스 및 친환경 허브 살펴보기 →",
    "technologyEnergy": "지속가능한 캠퍼스를 위한 에너지 →",
    "technologyWater": "캠퍼스 수자원 및 냉각 →",
    "technologyConnectivity": "캠퍼스 통신 연결성 →",
    "technologyRegime": "기술투자 제도 →",
    "freezones": "자유무역지대 제도와 지역 현황 보기 →",
    "subdivision": "필지·주택 수 시뮬레이터 보기 →",
    "subdivisionPlanning": "국토계획 및 조건 보기 →",
    "eolic": "풍력 잠재력 및 +Colonia 시너지 보기 →"
  }
});

function getAssistantLinkHref(linkKey, lang = 'es') {
  if (!Object.hasOwn(ASSISTANT_LINKS, linkKey)) return null;
  const safeLang = Object.hasOwn(ASSISTANT_LINK_LABELS, lang) ? lang : 'es';
  const page = linkKey === 'eolic' ? 'eolico.html'
    : linkKey.startsWith('subdivision') ? 'fraccionamiento.html'
    : (linkKey.startsWith('technology') || linkKey === 'freezones') ? 'tecnologia.html' : 'inversores.html';
  return `${page}?lang=${safeLang}${ASSISTANT_LINKS[linkKey]}`;
}

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('chat-toggle-btn');
  const chatBox = document.getElementById('chat-widget-box');
  const chatClose = document.getElementById('chat-close-btn');
  const sendBtn = document.getElementById('chat-send-btn');
  const inputEl = document.getElementById('chat-input-text');
  const messagesEl = document.getElementById('chat-messages-container');
  const quickBtns = document.querySelectorAll('.chat-quick-btn');

  if (!toggleBtn || !chatBox) return;

  toggleBtn.addEventListener('click', () => {
    chatBox.classList.toggle('active');
  });

  if (chatClose) {
    chatClose.addEventListener('click', () => {
      chatBox.classList.remove('active');
    });
  }

  function appendMessage(sender, text, linkKey, lang = 'es') {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.textContent = text;
    // Only predefined local destinations become links; user text stays inert.
    if (sender === 'bot' && Object.hasOwn(ASSISTANT_LINKS, linkKey)) {
      const safeLang = Object.hasOwn(ASSISTANT_LINK_LABELS, lang) ? lang : 'es';
      const link = document.createElement('a');
      link.href = getAssistantLinkHref(linkKey, safeLang);
      link.setAttribute('data-language-link', '');
      link.textContent = ASSISTANT_LINK_LABELS[safeLang][linkKey];
      link.style.display = 'block';
      link.style.marginTop = '0.65rem';
      msgDiv.appendChild(link);
    }
    messagesEl.appendChild(msgDiv);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function handleSend() {
    const text = inputEl.value.trim();
    if (!text) return;
    appendMessage('user', text);
    inputEl.value = '';

    const lang = document.documentElement.lang || 'es';
    setTimeout(() => {
      const entry = getAssistantEntry(text, lang);
      appendMessage('bot', entry.response, entry.link, lang);
    }, 350);
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', handleSend);
  }

  if (inputEl) {
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend();
    });
  }

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.query || btn.textContent;
      if (inputEl) inputEl.value = text;
      handleSend();
    });
  });
});
