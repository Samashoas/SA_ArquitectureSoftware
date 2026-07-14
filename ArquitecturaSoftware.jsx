import React, { useState, useMemo } from "react";

/* ============================================================
   ARQUITECTURA DE SOFTWARE — Panorama completo
   Ruta → Prueba → Comprime → Repite
   ============================================================ */

const GRID_BG = {
  backgroundImage:
    "linear-gradient(rgba(56,189,248,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.07) 1px, transparent 1px)",
  backgroundSize: "28px 28px",
};

/* ---------- CONTENIDO DE LA RUTA (12 secciones) ---------- */

const SECCIONES = [
  {
    id: "s1",
    eyebrow: "RUTA-01",
    titulo: "¿Qué es la arquitectura de software?",
    resumen: "Estructura, características, decisiones y principios.",
    bloques: [
      { t: "p", x: "La arquitectura de software es la combinación de cuatro dimensiones: la estructura del sistema (el estilo arquitectónico: capas, microservicios, etc.), las características arquitectónicas que debe soportar (los famosos \"-ilities\"), las decisiones de arquitectura (las reglas que restringen cómo se construye) y los principios de diseño (las guías recomendadas, no obligatorias)." },
      { t: "lista", titulo: "Las cuatro dimensiones", items: [
        "Estructura: el estilo o topología del sistema (monolito en capas, event-driven, microservicios…).",
        "Características arquitectónicas: atributos de calidad que el sistema debe cumplir (disponibilidad, escalabilidad, seguridad…).",
        "Decisiones de arquitectura: reglas firmes. Ej.: \"solo la capa de negocio accede a la base de datos\".",
        "Principios de diseño: guías. Ej.: \"preferir mensajería asíncrona entre servicios cuando sea posible\"."
      ]},
      { t: "callout", tipo: "ley", titulo: "Primera ley de la arquitectura de software", x: "Todo en arquitectura de software es un trade-off. Si crees haber encontrado algo que no lo es, probablemente aún no has identificado el trade-off." },
      { t: "callout", tipo: "ley", titulo: "Segunda ley", x: "El porqué de una decisión es más importante que el cómo. Un diagrama te dice qué se construyó; solo la justificación te dice si sigue siendo válida cuando el contexto cambia." },
      { t: "p", x: "Arquitectura vs. diseño: no hay una línea dura. Una decisión es más \"arquitectónica\" cuanto más costoso sea cambiarla después y cuanto más impacte a las características de calidad del sistema. Elegir microservicios es arquitectura; nombrar una clase es diseño." },
    ],
    checkpoint: {
      pregunta: "Según la primera ley, ¿qué debe hacer un arquitecto ante una solución que \"no tiene desventajas\"?",
      opciones: ["Adoptarla de inmediato: es la mejor opción", "Sospechar y buscar el trade-off que aún no ha identificado", "Documentarla como estándar corporativo", "Convertirla en principio de diseño"],
      correcta: 1,
      feedback: "Exacto. En arquitectura todo es un trade-off; si no lo ves, falta análisis, no desventajas."
    }
  },
  {
    id: "s2",
    eyebrow: "RUTA-02",
    titulo: "Atributos de calidad (los \"-ilities\")",
    resumen: "Disponibilidad, escalabilidad, rendimiento y sus tensiones.",
    bloques: [
      { t: "p", x: "Las características arquitectónicas (atributos de calidad) son requisitos no funcionales que influyen en decisiones estructurales. Se dividen en tres familias: operacionales, estructurales y transversales." },
      { t: "tabla", cab: ["Familia", "Ejemplos", "Pregunta que responden"], filas: [
        ["Operacionales", "Disponibilidad, rendimiento, escalabilidad, elasticidad, recuperabilidad", "¿Cómo se comporta el sistema en producción?"],
        ["Estructurales", "Modularidad, mantenibilidad, testabilidad, extensibilidad, portabilidad", "¿Qué tan fácil es cambiar el código?"],
        ["Transversales", "Seguridad, accesibilidad, cumplimiento legal, privacidad", "¿Qué restricciones cruzan todo el diseño?"],
      ]},
      { t: "lista", titulo: "Distinciones que suelen confundirse", items: [
        "Rendimiento (latencia de una operación) ≠ escalabilidad (mantener rendimiento al crecer la carga).",
        "Escalabilidad (crecer bajo demanda sostenida) ≠ elasticidad (absorber picos súbitos y volver a la línea base).",
        "Disponibilidad (% de tiempo operativo) ≠ recuperabilidad (qué tan rápido vuelves tras una falla: RTO/RPO)."
      ]},
      { t: "callout", tipo: "tradeoff", titulo: "Tensión clásica", x: "No se pueden maximizar todos los atributos a la vez: más seguridad suele costar rendimiento; más disponibilidad suele costar consistencia y dinero. El trabajo del arquitecto es elegir los 3–7 atributos críticos para el negocio y diseñar para ellos, no para todos." },
      { t: "p", x: "Buena práctica: expresar cada atributo como escenario medible. No \"el sistema debe ser rápido\", sino \"el 99% de las consultas de saldo responden en menos de 300 ms con 5,000 usuarios concurrentes\". Lo que no se puede medir no se puede verificar." },
    ],
    checkpoint: {
      pregunta: "Un e-commerce colapsa cada Black Friday aunque el resto del año funciona bien. ¿Qué atributo le falta principalmente?",
      opciones: ["Mantenibilidad", "Elasticidad", "Portabilidad", "Testabilidad"],
      correcta: 1,
      feedback: "Correcto. La elasticidad es la capacidad de absorber picos súbitos de carga y regresar a la línea base."
    }
  },
  {
    id: "s3",
    eyebrow: "RUTA-03",
    titulo: "Modularidad, cohesión y acoplamiento",
    resumen: "La química interna del software.",
    bloques: [
      { t: "p", x: "La modularidad es el atributo estructural del que dependen casi todos los demás. Se analiza con dos fuerzas: cohesión (qué tanto pertenecen juntas las partes de un módulo) y acoplamiento (qué tanto dependen los módulos entre sí). El ideal: alta cohesión, bajo acoplamiento." },
      { t: "lista", titulo: "Métricas útiles", items: [
        "Acoplamiento aferente (Ca): cuántos módulos dependen de mí. Alto Ca = soy crítico, romperme duele.",
        "Acoplamiento eferente (Ce): de cuántos módulos dependo yo. Alto Ce = soy frágil ante cambios ajenos.",
        "Inestabilidad I = Ce / (Ca + Ce): 0 = muy estable, 1 = muy inestable.",
        "Distancia de la secuencia principal: equilibrio entre abstracción e inestabilidad; lejos de ella caes en la \"zona de dolor\" (concreto y estable: rígido) o la \"zona de inutilidad\" (abstracto e inestable: nadie lo usa)."
      ]},
      { t: "p", x: "Connascence (Meilir Page-Jones) refina el concepto de acoplamiento: dos componentes son connascentes si cambiar uno obliga a cambiar el otro. La connascence estática (de nombre, tipo, significado, posición) es más sana que la dinámica (de ejecución, tiempo, valores, identidad). Regla práctica: convertir connascence dinámica en estática y reducir su alcance (mejor dentro de un módulo que entre servicios)." },
      { t: "callout", tipo: "tradeoff", titulo: "En sistemas distribuidos", x: "El acoplamiento no desaparece al partir un monolito: se transforma. Un monolito mal modularizado se convierte en un \"monolito distribuido\": los mismos enredos, pero ahora con latencia de red y fallas parciales." },
    ],
    checkpoint: {
      pregunta: "Un módulo del que dependen 40 componentes pero que no depende de nadie tiene…",
      opciones: ["Alta inestabilidad", "Alto acoplamiento eferente", "Alto acoplamiento aferente (es estable y crítico)", "Baja cohesión"],
      correcta: 2,
      feedback: "Sí: muchos dependen de él (Ca alto), depende de pocos (Ce bajo), inestabilidad cercana a 0. Cambiarlo tiene alto impacto."
    }
  },
  {
    id: "s4",
    eyebrow: "RUTA-04",
    titulo: "Estilos monolíticos",
    resumen: "Capas, monolito modular, pipeline y microkernel.",
    bloques: [
      { t: "p", x: "Un monolito no es sinónimo de mala arquitectura: es una unidad de despliegue única. Para muchos equipos y dominios es la opción más simple, barata y rápida de evolucionar. Los estilos monolíticos principales:" },
      { t: "tabla", cab: ["Estilo", "Idea central", "Brilla cuando…"], filas: [
        ["En capas (layered)", "Separación técnica: presentación, negocio, persistencia, BD", "Equipos pequeños, dominios CRUD, presupuesto limitado"],
        ["Monolito modular", "Separación por dominio: módulos de negocio con fronteras explícitas", "Quieres opción futura de extraer servicios sin pagar hoy el costo distribuido"],
        ["Pipeline (pipes & filters)", "Filtros independientes conectados por tuberías unidireccionales", "ETL, procesamiento de datos, transformaciones encadenadas"],
        ["Microkernel (plug-in)", "Núcleo mínimo + plugins que extienden funcionalidad", "Productos con personalización por cliente: IDEs, navegadores, sistemas de reglas"],
      ]},
      { t: "callout", tipo: "riesgo", titulo: "El anti-patrón del layered", x: "\"Arquitectura lasaña\": capas que solo pasan datos hacia abajo sin lógica (sinkholes). Si el 80% de tus peticiones atraviesan capas sin transformarse, la separación técnica te está cobrando sin darte nada." },
      { t: "p", x: "Tendencia actual: empezar con un monolito modular bien particionado por dominio (inspirado en DDD: bounded contexts) y extraer servicios solo cuando una necesidad operacional concreta lo justifique (escala independiente, ritmo de despliegue distinto, aislamiento de fallas)." },
    ],
    checkpoint: {
      pregunta: "Una empresa vende un producto que cada cliente personaliza con reglas propias. ¿Qué estilo monolítico encaja mejor?",
      opciones: ["En capas", "Pipeline", "Microkernel", "Monolito distribuido"],
      correcta: 2,
      feedback: "Microkernel: núcleo estable + plugins por cliente. Es el estilo de personalización por excelencia."
    }
  },
  {
    id: "s5",
    eyebrow: "RUTA-05",
    titulo: "Estilos distribuidos",
    resumen: "Microservicios, eventos, SOA y las falacias de la red.",
    bloques: [
      { t: "p", x: "Los estilos distribuidos dividen el sistema en unidades de despliegue independientes. Ganas escalabilidad, elasticidad, aislamiento de fallas y despliegue autónomo; pagas con complejidad operacional, latencia, consistencia eventual y costos de red." },
      { t: "tabla", cab: ["Estilo", "Granularidad", "Rasgo distintivo"], filas: [
        ["Service-based", "Servicios de dominio grandes (4–12)", "Suele compartir una BD; paso intermedio pragmático hacia microservicios"],
        ["Microservicios", "Servicios pequeños por capacidad de negocio", "Cada servicio es dueño de sus datos (database-per-service); despliegue independiente"],
        ["Event-driven (EDA)", "Procesadores de eventos", "Comunicación asíncrona vía brokers; altísima escalabilidad y desacoplamiento temporal"],
        ["Space-based", "Unidades de procesamiento con datos en memoria", "Elimina la BD del camino crítico; picos extremos de concurrencia (venta de boletos)"],
        ["SOA orquestada", "Servicios empresariales + bus (ESB)", "Reutilización corporativa centralizada; hoy en retirada por su acoplamiento al bus"],
      ]},
      { t: "lista", titulo: "Las 8 falacias de la computación distribuida", items: [
        "La red es confiable · La latencia es cero · El ancho de banda es infinito · La red es segura",
        "La topología no cambia · Hay un solo administrador · El costo de transporte es cero · La red es homogénea",
        "Toda arquitectura distribuida debe diseñarse asumiendo que estas ocho afirmaciones son FALSAS: timeouts, reintentos, idempotencia y degradación elegante no son opcionales."
      ]},
      { t: "callout", tipo: "tradeoff", titulo: "Cuándo NO usar microservicios", x: "Dominio pequeño o poco claro, equipo sin madurez DevOps (CI/CD, observabilidad, contenedores), o cuando la transaccionalidad fuerte entre módulos es esencial. La granularidad fina multiplica la comunicación: si tus servicios conversan demasiado entre sí, cortaste por el lugar equivocado." },
    ],
    checkpoint: {
      pregunta: "¿Cuál es la falacia #1 de la computación distribuida?",
      opciones: ["La latencia es cero", "La red es confiable", "El ancho de banda es infinito", "Hay un solo administrador"],
      correcta: 1,
      feedback: "\"La red es confiable\" es la falacia #1: todo diseño distribuido debe asumir que la red fallará."
    }
  },
  {
    id: "s6",
    eyebrow: "RUTA-06",
    titulo: "Patrones arquitectónicos clave",
    resumen: "CQRS, Saga, Circuit Breaker, Strangler Fig y compañía.",
    bloques: [
      { t: "tabla", cab: ["Patrón", "Problema que resuelve", "Costo"], filas: [
        ["API Gateway / BFF", "Punto de entrada único; agrega, autentica, adapta por tipo de cliente", "Riesgo de cuello de botella y de acumular lógica de negocio"],
        ["CQRS", "Separar el modelo de escritura del de lectura para optimizar cada uno", "Dos modelos que sincronizar; consistencia eventual"],
        ["Saga", "Transacciones distribuidas sin 2PC: secuencia de transacciones locales + compensaciones", "Diseñar la compensación de cada paso; complejidad de coreografía vs orquestación"],
        ["Circuit Breaker", "Evitar cascadas de fallas: si un servicio falla repetidamente, se \"abre\" el circuito y se deja de llamar", "Definir umbrales y respuestas de respaldo (fallbacks)"],
        ["Strangler Fig", "Migrar un legado gradualmente: nueva funcionalidad envuelve y sustituye al viejo pieza a pieza", "Convivencia larga de dos sistemas; fachada de enrutamiento"],
        ["Outbox transaccional", "Publicar eventos de forma confiable junto con la escritura en BD (misma transacción local)", "Un relé que lee la tabla outbox y publica; deduplicación en consumidores"],
        ["Sidecar / Service Mesh", "Extraer preocupaciones operacionales (TLS, reintentos, telemetría) fuera del servicio", "Infraestructura adicional (Istio, Linkerd) y su curva de aprendizaje"],
      ]},
      { t: "callout", tipo: "ley", titulo: "Regla mental", x: "Un patrón no se adopta por moda sino por síntoma: primero nombra el problema (cascadas de fallas, migración de legado, lecturas 100× más frecuentes que escrituras) y luego el patrón. Si no puedes nombrar el síntoma, no necesitas el patrón." },
    ],
    checkpoint: {
      pregunta: "Necesitas migrar un sistema legado de 15 años sin un \"big bang\". ¿Qué patrón aplica directamente?",
      opciones: ["CQRS", "Circuit Breaker", "Strangler Fig", "Sidecar"],
      correcta: 2,
      feedback: "Strangler Fig: la funcionalidad nueva va rodeando al legado hasta sustituirlo por completo, con una fachada que enruta."
    }
  },
  {
    id: "s7",
    eyebrow: "RUTA-07",
    titulo: "Datos en arquitecturas distribuidas",
    resumen: "CAP, consistencia eventual y propiedad de los datos.",
    bloques: [
      { t: "p", x: "El teorema CAP: ante una partición de red (P, que es inevitable), un sistema distribuido debe elegir entre consistencia (C: todos leen el dato más reciente) y disponibilidad (A: toda petición recibe respuesta). No existe el CA distribuido real." },
      { t: "lista", titulo: "Decisiones de datos típicas", items: [
        "Database-per-service: cada servicio es dueño exclusivo de sus datos; nadie más toca su esquema. Los demás acceden vía API o eventos.",
        "Consistencia eventual: las réplicas convergen con el tiempo. Patrones de sincronización: por eventos (broker), por sagas, o lecturas reparadoras.",
        "Particionamiento/sharding: dividir datos por clave para escalar horizontalmente — el mismo principio del partitioning de Oracle, aplicado entre nodos.",
        "Réplicas de lectura: escalar lecturas sin tocar el nodo de escritura; asumir retraso de replicación en el diseño de la UI."
      ]},
      { t: "callout", tipo: "tradeoff", titulo: "PACELC, el CAP extendido", x: "Si hay Partición: elige entre A y C. Si no (Else): elige entre Latencia y Consistencia. Incluso sin fallas, la consistencia fuerte cuesta latencia — la sincronización nunca es gratis." },
      { t: "p", x: "Pregunta de granularidad de datos: ¿dónde cortar? La regla es cortar donde las transacciones NO crucen la frontera. Si dos \"servicios\" necesitan actualizarse atómicamente todo el tiempo, son en realidad uno solo." },
    ],
    checkpoint: {
      pregunta: "Durante una partición de red, un sistema AP prioriza…",
      opciones: ["Consistencia: rechaza escrituras hasta reconectar", "Disponibilidad: responde aunque el dato pueda estar desactualizado", "Latencia mínima en todos los nodos", "Durabilidad de las transacciones"],
      correcta: 1,
      feedback: "AP = disponible bajo partición, aceptando lecturas potencialmente obsoletas que convergerán después (consistencia eventual)."
    }
  },
  {
    id: "s8",
    eyebrow: "RUTA-08",
    titulo: "Arquitectura en la nube",
    resumen: "Serverless, contenedores, 12-factor y resiliencia.",
    bloques: [
      { t: "tabla", cab: ["Modelo", "Tú gestionas", "Ideal para"], filas: [
        ["IaaS (VMs)", "SO, runtime, app", "Migraciones lift-and-shift, control total"],
        ["Contenedores + K8s", "Imágenes, orquestación, app", "Microservicios, portabilidad multi-nube"],
        ["PaaS", "Solo la app", "Time-to-market, equipos pequeños"],
        ["Serverless (FaaS)", "Solo funciones", "Cargas esporádicas o con picos; pago por ejecución"],
      ]},
      { t: "lista", titulo: "Principios cloud-native (12-factor, resumidos)", items: [
        "Config en el entorno, nunca en el código; dependencias declaradas y aisladas.",
        "Procesos sin estado: el estado vive en servicios de respaldo (BD, caché, colas).",
        "Descartabilidad: arranque rápido y apagado limpio — los nodos van y vienen.",
        "Paridad dev/prod y logs como flujos de eventos hacia un agregador."
      ]},
      { t: "lista", titulo: "Resiliencia en la nube", items: [
        "Diseñar para la falla: multi-AZ como mínimo, multi-región para lo crítico.",
        "Salud activa: health checks, autoescalado, reemplazo automático de instancias.",
        "Backpressure y colas para absorber picos; límites de tasa para protegerte de tus propios clientes.",
        "Costos como atributo de calidad: la elasticidad mal configurada es una factura sorpresa."
      ]},
      { t: "callout", tipo: "riesgo", titulo: "Cold start y vendor lock-in", x: "Serverless cobra su elasticidad con arranques fríos (latencia en la primera invocación) y acoplamiento a servicios propietarios del proveedor. Como siempre: trade-off, no bala de plata." },
    ],
    checkpoint: {
      pregunta: "Según 12-factor, ¿dónde debe vivir el estado de la aplicación?",
      opciones: ["En memoria del proceso, con sticky sessions", "En servicios de respaldo (BD, caché, colas), con procesos sin estado", "En el sistema de archivos local del contenedor", "En variables globales replicadas"],
      correcta: 1,
      feedback: "Procesos stateless + estado en backing services: así los nodos pueden crearse y destruirse sin perder nada."
    }
  },
  {
    id: "s9",
    eyebrow: "RUTA-09",
    titulo: "Documentar: C4, ADRs y vistas",
    resumen: "Comunicar la arquitectura sin morir en el intento.",
    bloques: [
      { t: "p", x: "El modelo C4 (Simon Brown) documenta con cuatro niveles de zoom, como Google Maps del sistema: Contexto (el sistema y sus actores externos), Contenedores (aplicaciones y almacenes de datos desplegables), Componentes (piezas dentro de un contenedor) y Código (clases; casi nunca vale la pena dibujarlo)." },
      { t: "p", x: "Los ADRs (Architecture Decision Records) capturan el porqué: documentos cortos, numerados e inmutables. Estructura mínima: Título, Estado (propuesto/aceptado/reemplazado), Contexto (las fuerzas en juego), Decisión (qué se eligió) y Consecuencias (positivas Y negativas). Un ADR reemplazado no se borra: se marca como superado por el nuevo — el historial de decisiones es la memoria del sistema." },
      { t: "lista", titulo: "Buenas prácticas", items: [
        "Diagramas como código (Mermaid, PlantUML, Structurizr): versionables, revisables en PRs, siempre cerca del código.",
        "Cada diagrama con leyenda, título y fecha; un diagrama sin leyenda es un test de Rorschach.",
        "Vistas 4+1 (Kruchten) si necesitas más formalidad: lógica, procesos, desarrollo, física + escenarios.",
        "Documentar lo que sorprendería a un recién llegado; lo obvio se documenta solo."
      ]},
      { t: "callout", tipo: "ley", titulo: "Conecta con la segunda ley", x: "El ADR es la implementación práctica de \"el porqué importa más que el cómo\": cuando el contexto cambie, sabrás si la decisión sigue vigente o si solo era válida en el mundo que ya no existe." },
    ],
    checkpoint: {
      pregunta: "En C4, ¿qué muestra el nivel de Contenedores?",
      opciones: ["Solo contenedores Docker del clúster", "Las aplicaciones y almacenes de datos desplegables del sistema y cómo se comunican", "Las clases y sus relaciones", "Los actores externos y sistemas vecinos"],
      correcta: 1,
      feedback: "Contenedor en C4 ≠ Docker: es cualquier unidad ejecutable o de datos (API, SPA, BD, cola). El nivel 1 (Contexto) muestra actores externos."
    }
  },
  {
    id: "s10",
    eyebrow: "RUTA-10",
    titulo: "Evaluar arquitecturas y fitness functions",
    resumen: "¿Cómo sabes que tu arquitectura sigue siendo la correcta?",
    bloques: [
      { t: "p", x: "Evaluar una arquitectura es contrastarla contra los atributos de calidad prometidos, no contra el gusto del evaluador. Métodos formales como ATAM (Architecture Tradeoff Analysis Method) usan escenarios de calidad para descubrir riesgos, puntos sensibles y trade-offs antes de que cuesten dinero." },
      { t: "lista", titulo: "Evaluación ligera y continua", items: [
        "Matriz de escenarios: atributo → escenario medible → ¿la arquitectura actual lo cumple? → riesgo.",
        "Análisis de riesgo por cuadrante: impacto × probabilidad, revisado cada trimestre.",
        "Revisiones de decisiones: ¿los ADRs aceptados siguen teniendo el contexto que los justificó?"
      ]},
      { t: "p", x: "Las fitness functions (arquitectura evolutiva) automatizan la evaluación: son verificaciones objetivas de una característica arquitectónica que corren en el pipeline. Ejemplos: un test de dependencias que falla si la capa web importa persistencia directamente; un umbral de latencia p99 en pruebas de carga; un escaneo de vulnerabilidades que bloquea el despliegue; un presupuesto de tamaño de bundle." },
      { t: "callout", tipo: "ley", titulo: "El giro clave", x: "Sin fitness functions, la arquitectura se degrada en silencio commit a commit (\"erosión arquitectónica\"). Con ellas, la arquitectura deja de ser un documento y se convierte en una propiedad verificada del sistema, como los tests unitarios lo son para el comportamiento." },
    ],
    checkpoint: {
      pregunta: "¿Cuál de estos ES una fitness function?",
      opciones: ["Un diagrama C4 actualizado", "Una reunión mensual de revisión de arquitectura", "Un test automático que falla si un módulo de dominio importa código de infraestructura", "Un documento de visión tecnológica"],
      correcta: 2,
      feedback: "Fitness function = verificación automatizada y objetiva de una característica arquitectónica, integrada al pipeline."
    }
  },
  {
    id: "s11",
    eyebrow: "RUTA-11",
    titulo: "Conway, equipos y arquitectura evolutiva",
    resumen: "La organización es parte del sistema.",
    bloques: [
      { t: "callout", tipo: "ley", titulo: "Ley de Conway (1967)", x: "Las organizaciones diseñan sistemas que reflejan su estructura de comunicación. Cuatro equipos construyendo un compilador producirán un compilador de cuatro pasos." },
      { t: "p", x: "La maniobra inversa de Conway lo convierte en herramienta: diseña primero los equipos con la forma de la arquitectura que deseas. Si quieres servicios autónomos por dominio, necesitas equipos autónomos por dominio (stream-aligned teams, en el vocabulario de Team Topologies), con plataformas internas que reduzcan su carga cognitiva." },
      { t: "lista", titulo: "Team Topologies en una línea cada uno", items: [
        "Stream-aligned: equipo dueño de un flujo de valor de negocio de punta a punta.",
        "Platform: construye la plataforma interna que los stream-aligned consumen como producto.",
        "Enabling: mentoría temporal para cerrar brechas de capacidad.",
        "Complicated-subsystem: custodia una pieza que exige especialización profunda."
      ]},
      { t: "p", x: "Gobernanza sin cuello de botella: en lugar de un comité que aprueba todo, se definen decisiones por defecto (golden paths), ADRs para las excepciones y fitness functions para lo innegociable. La arquitectura evolutiva asume que el cambio es la constante: se diseña para cambiar con seguridad, no para adivinar el futuro." },
    ],
    checkpoint: {
      pregunta: "¿Qué propone la maniobra inversa de Conway?",
      opciones: ["Ignorar la estructura organizacional al diseñar", "Diseñar los equipos con la forma de la arquitectura deseada", "Centralizar todas las decisiones en un comité", "Rotar a los arquitectos entre equipos cada sprint"],
      correcta: 1,
      feedback: "Si la organización moldea al sistema inevitablemente, entonces moldea primero la organización a propósito."
    }
  },
  {
    id: "s12",
    eyebrow: "RUTA-12",
    titulo: "El rol del arquitecto",
    resumen: "Amplitud técnica, negociación y liderazgo.",
    bloques: [
      { t: "p", x: "El desarrollador cultiva profundidad; el arquitecto cultiva amplitud. Su valor no está en conocer un framework al detalle, sino en conocer suficientes opciones —y sus trade-offs— para emparejar problema con solución. La profundidad se delega y se consulta; la amplitud no." },
      { t: "lista", titulo: "Responsabilidades núcleo", items: [
        "Tomar (y documentar) decisiones de arquitectura, y definir principios que guíen sin asfixiar.",
        "Analizar continuamente el entorno: vitalidad de la arquitectura frente a cambios de negocio y tecnología.",
        "Asegurar cumplimiento (con fitness functions antes que con policía manual).",
        "Conocer el dominio de negocio: la arquitectura sirve a un negocio, no a un diagrama.",
        "Habilidades interpersonales: negociar con desarrolladores, gerentes y otros arquitectos; facilitar, no imponer."
      ]},
      { t: "callout", tipo: "tradeoff", titulo: "La trampa de la torre de marfil", x: "Un arquitecto que no programa nada pierde credibilidad y contexto; uno que programa el camino crítico se vuelve cuello de botella. Equilibrio práctico: prototipos, pruebas de concepto, pair programming y revisiones — presencia técnica sin secuestrar el delivery." },
      { t: "p", x: "Cierre de la ruta: la arquitectura de software no es elegir el diagrama perfecto, sino tomar la menor cantidad de decisiones irreversibles posible, hacer explícitos los trade-offs de cada una, y construir los mecanismos (ADRs, fitness functions, equipos bien formados) para que el sistema pueda cambiar cuando el mundo cambie. Porque cambiará." },
    ],
    checkpoint: {
      pregunta: "¿Cuál es el eje de conocimiento característico del arquitecto frente al desarrollador?",
      opciones: ["Profundidad en un stack específico", "Amplitud: muchas opciones y sus trade-offs", "Memorización de patrones GoF", "Certificaciones de proveedor"],
      correcta: 1,
      feedback: "Amplitud técnica: el arquitecto empareja problemas con soluciones porque conoce el mapa completo de opciones y costos."
    }
  },
];

/* ---------- ACTIVIDADES ---------- */

const ACT_ESCENARIOS = [
  { esc: "Startup de 6 personas lanza su MVP de gestión de citas médicas en 3 meses.", opciones: ["Microservicios", "Monolito modular", "Space-based", "SOA con ESB"], correcta: 1, why: "Equipo pequeño + dominio en descubrimiento = monolito modular: simple hoy, extraíble mañana." },
  { esc: "Plataforma de venta de boletos para conciertos: 500,000 usuarios simultáneos durante 10 minutos al abrir la venta.", opciones: ["En capas", "Microkernel", "Space-based", "Pipeline"], correcta: 2, why: "Space-based saca la BD del camino crítico con datos en memoria: es EL estilo para picos extremos de concurrencia." },
  { esc: "Sistema de detección de fraude que reacciona a flujos de transacciones bancarias en tiempo real.", opciones: ["Event-driven", "En capas", "Monolito modular", "Cliente-servidor"], correcta: 0, why: "Flujos de eventos + reacción asíncrona en tiempo real = arquitectura dirigida por eventos." },
  { esc: "ERP corporativo interno, 8 usuarios de contabilidad, presupuesto mínimo, cambios poco frecuentes.", opciones: ["Microservicios", "Serverless multi-región", "En capas (layered)", "Event-driven"], correcta: 2, why: "Dominio CRUD estable, pocos usuarios, bajo presupuesto: el layered clásico es la respuesta económica y suficiente." },
];

const ACT_CLASIFICAR = [
  { attr: "Disponibilidad", fam: "op" }, { attr: "Testabilidad", fam: "es" },
  { attr: "Elasticidad", fam: "op" }, { attr: "Seguridad", fam: "tr" },
  { attr: "Mantenibilidad", fam: "es" }, { attr: "Recuperabilidad", fam: "op" },
  { attr: "Cumplimiento legal", fam: "tr" }, { attr: "Modularidad", fam: "es" },
];

const ACT_C4 = {
  niveles: ["Contexto", "Contenedores", "Componentes", "Código"],
  descripciones: [
    "El sistema como caja negra, sus usuarios y sistemas externos",
    "Aplicaciones y almacenes de datos desplegables, y sus protocolos",
    "Las piezas internas de una aplicación y sus responsabilidades",
    "Clases e interfaces (rara vez vale la pena dibujarlo)",
  ],
};

/* ---------- PRUEBA (10 preguntas) ---------- */

const QUIZ = [
  { q: "La primera ley de la arquitectura de software afirma que…", o: ["Los microservicios son superiores a los monolitos", "Todo en arquitectura es un trade-off", "La documentación debe generarse automáticamente", "El rendimiento es el atributo más importante"], c: 1 },
  { q: "Escalabilidad y elasticidad se diferencian en que la elasticidad…", o: ["Se refiere solo a bases de datos", "Es crecer bajo demanda sostenida", "Es absorber picos súbitos y volver a la línea base", "Es sinónimo de disponibilidad"], c: 2 },
  { q: "Un módulo con inestabilidad I ≈ 0 es aquel que…", o: ["Depende de muchos y pocos dependen de él", "Muchos dependen de él y depende de pocos: estable y crítico", "No tiene cohesión", "Cambia en cada release"], c: 1 },
  { q: "El estilo microkernel es ideal cuando…", o: ["Necesitas transacciones distribuidas", "El producto se extiende con plugins/personalizaciones", "Procesas flujos ETL", "Hay picos extremos de concurrencia"], c: 1 },
  { q: "Según el teorema CAP, ante una partición de red debes elegir entre…", o: ["Costo y latencia", "Consistencia y disponibilidad", "Seguridad y rendimiento", "Durabilidad y atomicidad"], c: 1 },
  { q: "CQRS consiste en separar…", o: ["El frontend del backend", "El modelo de escritura del modelo de lectura", "Los tests de la aplicación", "La configuración del código"], c: 1 },
  { q: "El patrón Saga resuelve…", o: ["Migración de sistemas legados", "Transacciones distribuidas mediante pasos locales + compensaciones", "Cascadas de fallas entre servicios", "El enrutamiento de APIs por cliente"], c: 1 },
  { q: "En el modelo C4, el orden correcto de zoom es…", o: ["Código → Componentes → Contenedores → Contexto", "Contexto → Contenedores → Componentes → Código", "Contenedores → Contexto → Código → Componentes", "Contexto → Componentes → Contenedores → Código"], c: 1 },
  { q: "Una fitness function es…", o: ["Una métrica de productividad del equipo", "Una verificación automatizada de una característica arquitectónica en el pipeline", "Un diagrama de despliegue", "Una reunión de gobernanza"], c: 1 },
  { q: "La ley de Conway establece que…", o: ["Los sistemas reflejan la estructura de comunicación de la organización que los diseña", "Todo software duplica su tamaño cada dos años", "La red es confiable", "La arquitectura debe decidirse al inicio y congelarse"], c: 0 },
];

/* ---------- COMPRIME (flashcards) ---------- */

const CARDS = [
  ["1ª ley de arquitectura", "Todo es un trade-off. Si no lo ves, falta análisis."],
  ["2ª ley de arquitectura", "El porqué importa más que el cómo → ADRs."],
  ["Las 4 dimensiones", "Estructura + características + decisiones + principios."],
  ["Rendimiento vs escalabilidad", "Latencia de una operación vs mantenerla al crecer la carga."],
  ["Elasticidad", "Absorber picos súbitos y volver a la línea base."],
  ["Cohesión / acoplamiento", "Ideal: alta cohesión interna, bajo acoplamiento externo."],
  ["Inestabilidad I", "Ce / (Ca + Ce). 0 = estable y crítico; 1 = frágil."],
  ["Connascence", "Si cambiar A obliga a cambiar B, son connascentes. Estática > dinámica."],
  ["Microkernel", "Núcleo mínimo + plugins. El estilo de la personalización."],
  ["Space-based", "Datos en memoria, sin BD en el camino crítico. Picos extremos."],
  ["Falacia #1", "\"La red es confiable\" — es falsa: diseña con timeouts, reintentos, idempotencia."],
  ["CAP / PACELC", "Con partición: C vs A. Sin partición: latencia vs consistencia."],
  ["Saga", "Transacción distribuida = pasos locales + compensaciones."],
  ["Circuit Breaker", "Corta llamadas a un servicio que falla para evitar cascadas."],
  ["Strangler Fig", "Lo nuevo envuelve y sustituye al legado, pieza a pieza."],
  ["C4", "Contexto → Contenedores → Componentes → Código."],
  ["ADR", "Título, estado, contexto, decisión, consecuencias. Inmutable, numerado."],
  ["Fitness function", "Verificación automatizada de una característica arquitectónica."],
  ["Ley de Conway", "El sistema copia la estructura de comunicación de la organización."],
  ["Rol del arquitecto", "Amplitud + trade-offs + dominio de negocio + negociación."],
];

/* ============================================================
   COMPONENTES
   ============================================================ */

const CALLOUT_STYLES = {
  ley: { border: "border-sky-400", bg: "bg-sky-50", tag: "text-sky-700", label: "PRINCIPIO" },
  tradeoff: { border: "border-amber-400", bg: "bg-amber-50", tag: "text-amber-700", label: "TRADE-OFF" },
  riesgo: { border: "border-rose-400", bg: "bg-rose-50", tag: "text-rose-700", label: "RIESGO" },
};

function Bloque({ b }) {
  if (b.t === "p") return <p className="text-slate-700 leading-relaxed mb-4">{b.x}</p>;
  if (b.t === "lista")
    return (
      <div className="mb-4">
        {b.titulo && <p className="font-semibold text-slate-800 mb-2">{b.titulo}</p>}
        <ul className="space-y-2">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-2 text-slate-700 leading-relaxed">
              <span className="text-sky-500 font-bold mt-0.5">▸</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  if (b.t === "callout") {
    const s = CALLOUT_STYLES[b.tipo] || CALLOUT_STYLES.ley;
    return (
      <div className={`border-l-4 ${s.border} ${s.bg} rounded-r-lg p-4 mb-4`}>
        <p className={`font-mono text-xs tracking-widest ${s.tag} mb-1`}>{s.label}</p>
        <p className="font-semibold text-slate-800 mb-1">{b.titulo}</p>
        <p className="text-slate-700 leading-relaxed">{b.x}</p>
      </div>
    );
  }
  if (b.t === "tabla")
    return (
      <div className="overflow-x-auto mb-4 rounded-lg border border-slate-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-800 text-left">
              {b.cab.map((c, i) => (
                <th key={i} className="px-3 py-2 font-mono text-xs tracking-wider text-sky-300">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.filas.map((f, i) => (
              <tr key={i} className={i % 2 ? "bg-slate-50" : "bg-white"}>
                {f.map((cel, j) => (
                  <td key={j} className={`px-3 py-2 align-top text-slate-700 ${j === 0 ? "font-semibold text-slate-900" : ""}`}>{cel}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return null;
}

function Checkpoint({ cp, onDone, done }) {
  const [sel, setSel] = useState(null);
  const [rev, setRev] = useState(false);
  return (
    <div className="mt-8 border border-slate-300 rounded-xl overflow-hidden">
      <div className="bg-slate-800 px-4 py-2 flex items-center gap-2" style={GRID_BG}>
        <span className="font-mono text-xs tracking-widest text-sky-300">CHECKPOINT</span>
        {done && <span className="text-emerald-400 text-xs font-semibold">✓ superado</span>}
      </div>
      <div className="p-4 bg-white">
        <p className="font-semibold text-slate-800 mb-3">{cp.pregunta}</p>
        <div className="space-y-2">
          {cp.opciones.map((o, i) => {
            let cls = "border-slate-200 hover:border-sky-400 bg-white";
            if (rev) {
              if (i === cp.correcta) cls = "border-emerald-500 bg-emerald-50";
              else if (i === sel) cls = "border-rose-400 bg-rose-50";
              else cls = "border-slate-200 bg-white opacity-60";
            } else if (i === sel) cls = "border-sky-500 bg-sky-50";
            return (
              <button
                key={i}
                disabled={rev}
                onClick={() => setSel(i)}
                className={`w-full text-left border rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors ${cls}`}
              >
                {o}
              </button>
            );
          })}
        </div>
        {!rev ? (
          <button
            disabled={sel === null}
            onClick={() => { setRev(true); if (sel === cp.correcta) onDone(); }}
            className="mt-3 px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-semibold disabled:opacity-40 hover:bg-slate-700"
          >
            Verificar
          </button>
        ) : (
          <div className={`mt-3 text-sm rounded-lg p-3 ${sel === cp.correcta ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800"}`}>
            {sel === cp.correcta ? cp.feedback : `No exactamente. ${cp.feedback}`}
            {sel !== cp.correcta && (
              <button onClick={() => { setSel(null); setRev(false); }} className="ml-2 underline font-semibold">Reintentar</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- PRUEBA ---------- */

function Prueba({ historial, setHistorial }) {
  const [resp, setResp] = useState(Array(QUIZ.length).fill(null));
  const [enviado, setEnviado] = useState(false);
  const score = useMemo(() => resp.filter((r, i) => r === QUIZ[i].c).length, [resp]);

  const enviar = () => {
    setEnviado(true);
    setHistorial([...historial, { fecha: new Date().toLocaleString("es-GT"), score, total: QUIZ.length }]);
  };
  const reiniciar = () => { setResp(Array(QUIZ.length).fill(null)); setEnviado(false); };

  return (
    <div>
      <p className="text-slate-600 mb-6">10 preguntas sobre toda la ruta. Responde todas y envía; tu historial de intentos queda registrado en esta sesión.</p>
      <div className="space-y-6">
        {QUIZ.map((q, qi) => (
          <div key={qi} className="border border-slate-200 rounded-xl p-4 bg-white">
            <p className="font-semibold text-slate-800 mb-3">
              <span className="font-mono text-xs text-sky-600 mr-2">P{String(qi + 1).padStart(2, "0")}</span>
              {q.q}
            </p>
            <div className="space-y-2">
              {q.o.map((o, oi) => {
                let cls = "border-slate-200 hover:border-sky-400";
                if (enviado) {
                  if (oi === q.c) cls = "border-emerald-500 bg-emerald-50";
                  else if (oi === resp[qi]) cls = "border-rose-400 bg-rose-50";
                  else cls = "border-slate-200 opacity-60";
                } else if (resp[qi] === oi) cls = "border-sky-500 bg-sky-50";
                return (
                  <button
                    key={oi}
                    disabled={enviado}
                    onClick={() => setResp(resp.map((r, i) => (i === qi ? oi : r)))}
                    className={`w-full text-left border rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors ${cls}`}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-4 flex-wrap">
        {!enviado ? (
          <button
            disabled={resp.some((r) => r === null)}
            onClick={enviar}
            className="px-6 py-3 rounded-lg bg-slate-800 text-white font-semibold disabled:opacity-40 hover:bg-slate-700"
          >
            Enviar respuestas ({resp.filter((r) => r !== null).length}/{QUIZ.length})
          </button>
        ) : (
          <>
            <div className={`px-5 py-3 rounded-lg font-bold text-lg ${score >= 8 ? "bg-emerald-100 text-emerald-800" : score >= 6 ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"}`}>
              {score}/{QUIZ.length} {score >= 8 ? "· Excelente" : score >= 6 ? "· Bien, repasa lo fallado" : "· Vuelve a la ruta y repite"}
            </div>
            <button onClick={reiniciar} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100">
              Intentar de nuevo
            </button>
          </>
        )}
      </div>
      {historial.length > 0 && (
        <div className="mt-8">
          <p className="font-mono text-xs tracking-widest text-slate-500 mb-2">HISTORIAL DE INTENTOS</p>
          <div className="space-y-1">
            {historial.map((h, i) => (
              <div key={i} className="flex justify-between text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white">
                <span className="text-slate-600">Intento {i + 1} · {h.fecha}</span>
                <span className={`font-bold ${h.score >= 8 ? "text-emerald-600" : h.score >= 6 ? "text-amber-600" : "text-rose-600"}`}>{h.score}/{h.total}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- ACTIVIDADES ---------- */

function Actividades() {
  // A1: escenario → estilo
  const [a1, setA1] = useState(Array(ACT_ESCENARIOS.length).fill(null));
  const [a1rev, setA1rev] = useState(false);
  // A2: clasificar atributos
  const [a2, setA2] = useState(Array(ACT_CLASIFICAR.length).fill(null));
  const [a2rev, setA2rev] = useState(false);
  // A3: ordenar C4
  const [a3, setA3] = useState(Array(4).fill(""));
  const [a3rev, setA3rev] = useState(false);

  const famLabel = { op: "Operacional", es: "Estructural", tr: "Transversal" };
  const a1score = a1.filter((r, i) => r === ACT_ESCENARIOS[i].correcta).length;
  const a2score = a2.filter((r, i) => r === ACT_CLASIFICAR[i].fam).length;
  const a3score = a3.filter((r, i) => r === ACT_C4.niveles[i]).length;

  return (
    <div className="space-y-10">
      {/* Actividad 1 */}
      <section>
        <h3 className="font-bold text-slate-900 text-lg mb-1">
          <span className="font-mono text-xs text-sky-600 mr-2">ACT-01</span>Elige el estilo para cada escenario
        </h3>
        <p className="text-slate-600 text-sm mb-4">El estilo correcto depende del contexto: equipo, carga, presupuesto y dominio.</p>
        <div className="space-y-4">
          {ACT_ESCENARIOS.map((e, i) => (
            <div key={i} className="border border-slate-200 rounded-xl p-4 bg-white">
              <p className="text-slate-800 mb-3">{e.esc}</p>
              <div className="flex flex-wrap gap-2">
                {e.opciones.map((o, oi) => {
                  let cls = "border-slate-300 text-slate-700 hover:border-sky-400";
                  if (a1rev) {
                    if (oi === e.correcta) cls = "border-emerald-500 bg-emerald-50 text-emerald-800";
                    else if (oi === a1[i]) cls = "border-rose-400 bg-rose-50 text-rose-700";
                    else cls = "border-slate-200 text-slate-400";
                  } else if (a1[i] === oi) cls = "border-sky-500 bg-sky-50 text-sky-800";
                  return (
                    <button key={oi} disabled={a1rev} onClick={() => setA1(a1.map((r, x) => (x === i ? oi : r)))}
                      className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-colors ${cls}`}>
                      {o}
                    </button>
                  );
                })}
              </div>
              {a1rev && <p className={`mt-3 text-sm ${a1[i] === e.correcta ? "text-emerald-700" : "text-rose-700"}`}>{e.why}</p>}
            </div>
          ))}
        </div>
        {!a1rev ? (
          <button disabled={a1.some((r) => r === null)} onClick={() => setA1rev(true)}
            className="mt-4 px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-semibold disabled:opacity-40 hover:bg-slate-700">Verificar</button>
        ) : (
          <div className="mt-4 flex items-center gap-3">
            <span className="font-bold text-slate-800">{a1score}/{ACT_ESCENARIOS.length} correctas</span>
            <button onClick={() => { setA1(Array(ACT_ESCENARIOS.length).fill(null)); setA1rev(false); }}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-100">Reintentar</button>
          </div>
        )}
      </section>

      {/* Actividad 2 */}
      <section>
        <h3 className="font-bold text-slate-900 text-lg mb-1">
          <span className="font-mono text-xs text-sky-600 mr-2">ACT-02</span>Clasifica los atributos de calidad
        </h3>
        <p className="text-slate-600 text-sm mb-4">¿Operacional, estructural o transversal?</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {ACT_CLASIFICAR.map((a, i) => (
            <div key={i} className="border border-slate-200 rounded-xl p-3 bg-white">
              <p className="font-semibold text-slate-800 mb-2">{a.attr}</p>
              <div className="flex gap-2">
                {["op", "es", "tr"].map((f) => {
                  let cls = "border-slate-300 text-slate-600 hover:border-sky-400";
                  if (a2rev) {
                    if (f === a.fam) cls = "border-emerald-500 bg-emerald-50 text-emerald-800";
                    else if (f === a2[i]) cls = "border-rose-400 bg-rose-50 text-rose-700";
                    else cls = "border-slate-200 text-slate-400";
                  } else if (a2[i] === f) cls = "border-sky-500 bg-sky-50 text-sky-800";
                  return (
                    <button key={f} disabled={a2rev} onClick={() => setA2(a2.map((r, x) => (x === i ? f : r)))}
                      className={`px-2.5 py-1 rounded-full border text-xs font-medium transition-colors ${cls}`}>
                      {famLabel[f]}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {!a2rev ? (
          <button disabled={a2.some((r) => r === null)} onClick={() => setA2rev(true)}
            className="mt-4 px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-semibold disabled:opacity-40 hover:bg-slate-700">Verificar</button>
        ) : (
          <div className="mt-4 flex items-center gap-3">
            <span className="font-bold text-slate-800">{a2score}/{ACT_CLASIFICAR.length} correctas</span>
            <button onClick={() => { setA2(Array(ACT_CLASIFICAR.length).fill(null)); setA2rev(false); }}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-100">Reintentar</button>
          </div>
        )}
      </section>

      {/* Actividad 3 */}
      <section>
        <h3 className="font-bold text-slate-900 text-lg mb-1">
          <span className="font-mono text-xs text-sky-600 mr-2">ACT-03</span>Arma el modelo C4
        </h3>
        <p className="text-slate-600 text-sm mb-4">Asigna cada nivel de zoom a su descripción, del más amplio al más detallado.</p>
        <div className="space-y-3">
          {ACT_C4.descripciones.map((d, i) => (
            <div key={i} className="border border-slate-200 rounded-xl p-3 bg-white flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="font-mono text-xs text-slate-500 w-16">Nivel {i + 1}</span>
              <select
                disabled={a3rev}
                value={a3[i]}
                onChange={(ev) => setA3(a3.map((r, x) => (x === i ? ev.target.value : r)))}
                className={`border rounded-lg px-2 py-1.5 text-sm ${a3rev ? (a3[i] === ACT_C4.niveles[i] ? "border-emerald-500 bg-emerald-50" : "border-rose-400 bg-rose-50") : "border-slate-300"}`}
              >
                <option value="">— elegir —</option>
                {ACT_C4.niveles.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
              <span className="text-sm text-slate-700 flex-1">{d}</span>
              {a3rev && a3[i] !== ACT_C4.niveles[i] && <span className="text-xs text-rose-600 font-semibold">→ {ACT_C4.niveles[i]}</span>}
            </div>
          ))}
        </div>
        {!a3rev ? (
          <button disabled={a3.some((r) => r === "")} onClick={() => setA3rev(true)}
            className="mt-4 px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-semibold disabled:opacity-40 hover:bg-slate-700">Verificar</button>
        ) : (
          <div className="mt-4 flex items-center gap-3">
            <span className="font-bold text-slate-800">{a3score}/4 correctas</span>
            <button onClick={() => { setA3(Array(4).fill("")); setA3rev(false); }}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-100">Reintentar</button>
          </div>
        )}
      </section>
    </div>
  );
}

/* ---------- COMPRIME ---------- */

function Comprime() {
  const [idx, setIdx] = useState(0);
  const [flip, setFlip] = useState(false);
  const [dominadas, setDominadas] = useState(new Set());
  const card = CARDS[idx];

  const marcar = () => {
    const s = new Set(dominadas); s.add(idx); setDominadas(s);
    siguiente();
  };
  const siguiente = () => { setFlip(false); setIdx((idx + 1) % CARDS.length); };
  const anterior = () => { setFlip(false); setIdx((idx - 1 + CARDS.length) % CARDS.length); };

  return (
    <div>
      <p className="text-slate-600 mb-6">Comprime la ruta en {CARDS.length} tarjetas. Toca la tarjeta para voltearla; marca las que ya dominas y repite las demás.</p>
      <div className="max-w-xl mx-auto">
        <button
          onClick={() => setFlip(!flip)}
          className="w-full h-56 rounded-2xl border-2 border-slate-300 bg-slate-900 relative overflow-hidden text-left"
          style={GRID_BG}
        >
          <div className="absolute top-3 left-4 font-mono text-xs tracking-widest text-sky-400">
            {flip ? "RESPUESTA" : "CONCEPTO"} · {String(idx + 1).padStart(2, "0")}/{CARDS.length}
            {dominadas.has(idx) && <span className="text-emerald-400 ml-2">✓ dominada</span>}
          </div>
          <div className="h-full flex items-center justify-center px-8">
            <p className={`text-center ${flip ? "text-sky-100 text-lg leading-relaxed" : "text-white text-2xl font-bold"}`}>
              {flip ? card[1] : card[0]}
            </p>
          </div>
          <div className="absolute bottom-3 right-4 text-xs text-slate-400">toca para voltear</div>
        </button>
        <div className="flex justify-between items-center mt-4 gap-2 flex-wrap">
          <button onClick={anterior} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100">← Anterior</button>
          <button onClick={marcar} className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-500">La domino ✓</button>
          <button onClick={siguiente} className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100">Siguiente →</button>
        </div>
        <div className="mt-4">
          <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
            <div className="h-full bg-emerald-500 transition-all" style={{ width: `${(dominadas.size / CARDS.length) * 100}%` }} />
          </div>
          <p className="text-sm text-slate-500 mt-1">{dominadas.size}/{CARDS.length} dominadas</p>
        </div>
      </div>
      <div className="mt-10 border-t border-slate-200 pt-6">
        <p className="font-mono text-xs tracking-widest text-slate-500 mb-2">REPITE</p>
        <p className="text-slate-700 leading-relaxed">Ciclo sugerido: hoy repasa las tarjetas no dominadas; mañana repite la Prueba y compara con tu historial; en 3 días vuelve solo a las secciones donde fallaste; en una semana, todo el mazo de nuevo. La repetición espaciada convierte lectura en memoria.</p>
      </div>
    </div>
  );
}

/* ============================================================
   APP
   ============================================================ */

export default function ArquitecturaSoftware() {
  const [vista, setVista] = useState("s1"); // id de sección | 'prueba' | 'actividades' | 'comprime'
  const [sidebar, setSidebar] = useState(true);
  const [completadas, setCompletadas] = useState(new Set());
  const [historial, setHistorial] = useState([]);

  const seccionActual = SECCIONES.find((s) => s.id === vista);
  const idxActual = SECCIONES.findIndex((s) => s.id === vista);
  const marcarCompleta = (id) => { const s = new Set(completadas); s.add(id); setCompletadas(s); };

  const NavItem = ({ activo, onClick, children }) => (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activo ? "bg-sky-500 text-white font-semibold" : "text-slate-300 hover:bg-slate-800 hover:text-white"}`}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex" style={{ fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
      {/* SIDEBAR */}
      <aside className={`${sidebar ? "w-72" : "w-0"} transition-all duration-300 bg-slate-900 flex-shrink-0 overflow-hidden sticky top-0 h-screen overflow-y-auto`} style={GRID_BG}>
        <div className="p-4 w-72">
          <p className="font-mono text-xs tracking-widest text-sky-400 mb-1">PLANO DE ESTUDIO</p>
          <h1 className="text-white font-bold text-lg leading-tight mb-4">Arquitectura de Software</h1>
          <p className="font-mono text-xs tracking-widest text-slate-500 mb-2">RUTA · {completadas.size}/{SECCIONES.length}</p>
          <div className="space-y-1 mb-4">
            {SECCIONES.map((s, i) => (
              <NavItem key={s.id} activo={vista === s.id} onClick={() => setVista(s.id)}>
                <span className="font-mono text-xs mr-1 opacity-70">{String(i + 1).padStart(2, "0")}</span>
                {s.titulo}
                {completadas.has(s.id) && <span className="text-emerald-400 ml-1">✓</span>}
              </NavItem>
            ))}
          </div>
          <p className="font-mono text-xs tracking-widest text-slate-500 mb-2">EVALÚA</p>
          <div className="space-y-1">
            <NavItem activo={vista === "actividades"} onClick={() => setVista("actividades")}>⚙ Actividades</NavItem>
            <NavItem activo={vista === "prueba"} onClick={() => setVista("prueba")}>
              ✎ Prueba (10 preguntas){historial.length > 0 && <span className="text-sky-300 ml-1">· mejor: {Math.max(...historial.map((h) => h.score))}/10</span>}
            </NavItem>
            <NavItem activo={vista === "comprime"} onClick={() => setVista("comprime")}>▤ Comprime (flashcards)</NavItem>
          </div>
        </div>
      </aside>

      {/* CONTENIDO */}
      <main className="flex-1 min-w-0">
        {/* Barra superior */}
        <div className="sticky top-0 z-10 bg-slate-900 border-b border-slate-700 px-4 py-3 flex items-center gap-3" style={GRID_BG}>
          <button onClick={() => setSidebar(!sidebar)} className="text-slate-300 hover:text-white border border-slate-600 rounded-lg px-2.5 py-1.5 text-sm">
            {sidebar ? "◀" : "▶ Menú"}
          </button>
          <span className="font-mono text-xs tracking-widest text-sky-400">
            {seccionActual ? seccionActual.eyebrow : vista === "prueba" ? "PRUEBA" : vista === "actividades" ? "ACTIVIDADES" : "COMPRIME"}
          </span>
          <span className="text-white font-semibold text-sm truncate">
            {seccionActual ? seccionActual.titulo : vista === "prueba" ? "Prueba de la ruta" : vista === "actividades" ? "Actividades aplicadas" : "Flashcards + Repite"}
          </span>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-8 py-8">
          {seccionActual && (
            <article>
              <p className="font-mono text-xs tracking-widest text-sky-600 mb-2">{seccionActual.eyebrow} · SECCIÓN {idxActual + 1} DE {SECCIONES.length}</p>
              <h2 className="text-3xl font-bold text-slate-900 mb-1">{seccionActual.titulo}</h2>
              <p className="text-slate-500 mb-6">{seccionActual.resumen}</p>
              {seccionActual.bloques.map((b, i) => <Bloque key={i} b={b} />)}
              <Checkpoint
                key={seccionActual.id}
                cp={seccionActual.checkpoint}
                done={completadas.has(seccionActual.id)}
                onDone={() => marcarCompleta(seccionActual.id)}
              />
              <div className="flex justify-between mt-8">
                <button
                  disabled={idxActual === 0}
                  onClick={() => setVista(SECCIONES[idxActual - 1].id)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold disabled:opacity-30 hover:bg-white"
                >
                  ← Anterior
                </button>
                {idxActual < SECCIONES.length - 1 ? (
                  <button onClick={() => setVista(SECCIONES[idxActual + 1].id)} className="px-4 py-2 rounded-lg bg-slate-800 text-white font-semibold hover:bg-slate-700">
                    Siguiente →
                  </button>
                ) : (
                  <button onClick={() => setVista("actividades")} className="px-4 py-2 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-500">
                    Ir a Actividades →
                  </button>
                )}
              </div>
            </article>
          )}
          {vista === "prueba" && <Prueba historial={historial} setHistorial={setHistorial} />}
          {vista === "actividades" && <Actividades />}
          {vista === "comprime" && <Comprime />}
        </div>
      </main>
    </div>
  );
}
