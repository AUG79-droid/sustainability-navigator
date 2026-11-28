window.SN_RESILIENCE_KNOWLEDGE = {
  "refs": {
    "risk": {
      "title": "ISO 31000 — Risk management",
      "url": "https://www.iso.org/standard/31000"
    },
    "continuity": {
      "title": "ISO 22301 — Business continuity",
      "url": "https://www.iso.org/standard/75106.html"
    },
    "air": {
      "title": "EASA — Aircraft & products (civil reference; applicability to be checked)",
      "url": "https://www.easa.europa.eu/en/domain-types/aircraft-products-easy-access-rules"
    },
    "climate": {
      "title": "EEA — European Climate Risk Assessment",
      "url": "https://www.eea.europa.eu/en/analysis/publications/european-climate-risk-assessment/"
    }
  },
  "groups": [
    {
      "id": "procurement",
      "es": "Compras y aprovisionamiento",
      "en": "Procurement & sourcing",
      "items": [
        {
          "id": "supplier",
          "es": {
            "title": "Evaluación de proveedores",
            "question": "¿Cómo detectar dependencias críticas de un proveedor?",
            "checks": [
              "Identificar origen y subproveedores críticos",
              "Comparar cobertura de stock y recuperación",
              "Verificar independencia y cualificación de alternativas"
            ],
            "contribution": "Detectar dependencias y alternativas viables puede reducir exposición a interrupciones; una puntuación ESG no lo demuestra por sí sola.",
            "evidence": "Mapa de dependencias y plazos contrastados"
          },
          "en": {
            "title": "Supplier assessment",
            "question": "How can I identify critical supplier dependencies?",
            "checks": [
              "Identify origin and critical sub-tier suppliers",
              "Compare stock coverage and recovery time",
              "Verify alternative independence and qualification"
            ],
            "contribution": "Identifying dependencies and viable alternatives can reduce disruption exposure; an ESG score alone does not prove it.",
            "evidence": "Dependency map and verified lead times"
          },
          "resource": "material-sovereignty",
          "ref": "risk",
          "keywords": "proveedor proveedores ecovadis supplier sourcing"
        },
        {
          "id": "materials",
          "es": {
            "title": "Materiales críticos",
            "question": "¿Qué hacer si un material depende de una sola fuente?",
            "checks": [
              "Identificar material y función",
              "Comparar disponibilidad y opciones",
              "Solicitar validación técnica y de suministro"
            ],
            "contribution": "Una alternativa cualificada y disponible puede reducir dependencia sin comprometer función.",
            "evidence": "Fuentes, capacidad y estado de cualificación"
          },
          "en": {
            "title": "Critical materials",
            "question": "What if a material depends on one source?",
            "checks": [
              "Identify material and function",
              "Compare availability and options",
              "Request technical and supply validation"
            ],
            "contribution": "A qualified, available alternative can reduce dependency without compromising function.",
            "evidence": "Sources, capacity and qualification status"
          },
          "resource": "material-sovereignty",
          "ref": "risk",
          "keywords": "titanio materia prima rare earth critical mineral"
        }
      ]
    },
    {
      "id": "engineering",
      "es": "Ingeniería y diseño",
      "en": "Engineering & design",
      "items": [
        {
          "id": "design",
          "es": {
            "title": "Ecodiseño y reparabilidad",
            "question": "¿Cómo justificar una opción de diseño reparable?",
            "checks": [
              "Comparar alternativas con función equivalente",
              "Evaluar tiempos de intervención y repuestos",
              "Identificar requisitos y ensayos pendientes"
            ],
            "contribution": "La reparabilidad puede mejorar recuperación y longevidad si conserva requisitos técnicos y seguridad.",
            "evidence": "Comparativa de diseño, tiempos y ensayos"
          },
          "en": {
            "title": "Eco-design and repairability",
            "question": "How can I justify a repairable design option?",
            "checks": [
              "Compare functionally equivalent options",
              "Assess intervention time and spares",
              "Identify requirements and pending tests"
            ],
            "contribution": "Repairability may improve recovery and longevity if technical and safety requirements are retained.",
            "evidence": "Design comparison, times and tests"
          },
          "resource": "eco-design-lifecycle-decision-assessment",
          "ref": "air",
          "keywords": "ecodiseño modularidad diseño repair modular"
        },
        {
          "id": "obsolescence",
          "es": {
            "title": "Obsolescencia e interfaces",
            "question": "¿Cómo evitar que una obsolescencia bloquee el producto?",
            "checks": [
              "Identificar componentes sin alternativa",
              "Revisar interfaces y horizonte de soporte",
              "Evaluar actualización y cualificación"
            ],
            "contribution": "Preservar opciones de actualización puede limitar la pérdida de capacidad a largo plazo.",
            "evidence": "Mapa de obsolescencia y plan de cualificación"
          },
          "en": {
            "title": "Obsolescence and interfaces",
            "question": "How can I prevent obsolescence from blocking a product?",
            "checks": [
              "Identify components without alternatives",
              "Review interfaces and support horizon",
              "Assess upgrade and qualification"
            ],
            "contribution": "Preserving upgrade options can limit long-term capability loss.",
            "evidence": "Obsolescence map and qualification plan"
          },
          "resource": "eco-design-circularity-aerospace-materials",
          "ref": "air",
          "keywords": "obsolescencia arquitectura interfaces upgrade"
        }
      ]
    },
    {
      "id": "inservice",
      "es": "In-Service y mantenimiento",
      "en": "In-Service & maintenance",
      "items": [
        {
          "id": "repair",
          "es": {
            "title": "Reparar o sustituir",
            "question": "¿Cómo comparar las dos opciones sin perder disponibilidad?",
            "checks": [
              "Comparar plazos y capacidad cualificada",
              "Considerar fallo de reparación y contingencia",
              "Verificar coste y requisitos de liberación"
            ],
            "contribution": "La reparación solo mejora resiliencia si mantiene o recupera función con un balance favorable y autorizado.",
            "evidence": "Tiempos, tasa de éxito y alternativas aprobadas"
          },
          "en": {
            "title": "Repair or replace",
            "question": "How can I compare both options without losing availability?",
            "checks": [
              "Compare lead times and qualified capacity",
              "Consider repair failure and contingency",
              "Verify cost and release requirements"
            ],
            "contribution": "Repair improves resilience only if it maintains or restores function with a favourable, authorised balance.",
            "evidence": "Times, success rate and approved alternatives"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "air",
          "keywords": "reparación sustitución mantenimiento repuestos repair replace"
        },
        {
          "id": "queue",
          "es": {
            "title": "Cuellos de botella de mantenimiento",
            "question": "¿Qué está retrasando la recuperación del servicio?",
            "checks": [
              "Separar espera de intervención",
              "Identificar dependencias de documentación y recursos",
              "Contrastar una mejora con responsables"
            ],
            "contribution": "Reducir esperas críticas puede mejorar disponibilidad sin sacrificar controles.",
            "evidence": "Tiempo por etapa y liberaciones conformes"
          },
          "en": {
            "title": "Maintenance bottlenecks",
            "question": "What is delaying service recovery?",
            "checks": [
              "Separate waiting from intervention",
              "Identify documentation and resource dependencies",
              "Check an improvement with owners"
            ],
            "contribution": "Reducing critical waiting can improve availability without sacrificing controls.",
            "evidence": "Stage times and compliant releases"
          },
          "resource": "tass-readiness-resilience-simulator",
          "ref": "air",
          "keywords": "cola taller aog mantenimiento bottleneck"
        }
      ]
    },
    {
      "id": "operations",
      "es": "Operaciones e instalaciones",
      "en": "Operations & facilities",
      "items": [
        {
          "id": "energy",
          "es": {
            "title": "Continuidad energética",
            "question": "¿Qué funciones deben protegerse ante un corte eléctrico?",
            "checks": [
              "Identificar cargas críticas",
              "Comparar autonomía y tiempo de restauración",
              "Confirmar pruebas de respaldo autorizadas"
            ],
            "contribution": "El respaldo adecuado permite mantener funciones esenciales durante restricciones de energía.",
            "evidence": "Demanda crítica, autonomía y pruebas"
          },
          "en": {
            "title": "Energy continuity",
            "question": "Which functions need protection during a power outage?",
            "checks": [
              "Identify critical loads",
              "Compare autonomy and restoration time",
              "Confirm authorised backup tests"
            ],
            "contribution": "Adequate backup enables essential functions during energy constraints.",
            "evidence": "Critical demand, autonomy and tests"
          },
          "resource": "mission-energy",
          "ref": "continuity",
          "keywords": "energía electricidad apagón power backup"
        },
        {
          "id": "facilities",
          "es": {
            "title": "Infraestructura y clima",
            "question": "¿Cómo priorizar una instalación vulnerable al calor o inundación?",
            "checks": [
              "Identificar exposición y servicio crítico",
              "Revisar límites y recuperación",
              "Comparar medidas de adaptación con Facilities"
            ],
            "contribution": "Reducir exposición física puede preservar servicios esenciales frente a eventos extremos.",
            "evidence": "Exposición, interrupciones y evaluación técnica"
          },
          "en": {
            "title": "Facilities and climate",
            "question": "How can I prioritise a facility vulnerable to heat or flooding?",
            "checks": [
              "Identify exposure and critical service",
              "Review limits and recovery",
              "Compare adaptation options with Facilities"
            ],
            "contribution": "Reducing physical exposure can preserve essential services during extremes.",
            "evidence": "Exposure, outages and technical assessment"
          },
          "resource": "mission-energy",
          "ref": "climate",
          "keywords": "calor inundación instalaciones drenaje heat flood"
        }
      ]
    },
    {
      "id": "manufacturing",
      "es": "Producción e industrialización",
      "en": "Manufacturing & industrialisation",
      "items": [
        {
          "id": "capacity",
          "es": {
            "title": "Capacidad y dependencia de equipos",
            "question": "¿Qué pasa si se pierde un equipo industrial crítico?",
            "checks": [
              "Identificar operación y dependencias",
              "Revisar capacidad alternativa validada",
              "Contrastar tiempo de recuperación y demanda"
            ],
            "contribution": "Capacidad alternativa disponible puede reducir interrupciones de producción.",
            "evidence": "Mapa de capacidad y tiempo de recuperación"
          },
          "en": {
            "title": "Capacity and equipment dependency",
            "question": "What if a critical industrial asset becomes unavailable?",
            "checks": [
              "Identify operation and dependencies",
              "Review validated alternative capacity",
              "Compare recovery time and demand"
            ],
            "contribution": "Available alternative capacity can reduce production disruption.",
            "evidence": "Capacity map and recovery time"
          },
          "resource": "tass-readiness-resilience-simulator",
          "ref": "continuity",
          "keywords": "producción fabricación máquina manufacturing industrial"
        },
        {
          "id": "process",
          "es": {
            "title": "Cambios de proceso y materiales",
            "question": "¿Cómo evitar que un cambio industrial genere una nueva dependencia?",
            "checks": [
              "Comparar recursos y consumibles",
              "Identificar puntos únicos de fallo",
              "Asegurar control de cambios y validación"
            ],
            "contribution": "Una mejora industrial contribuye si mantiene capacidad y reduce dependencia sin perder conformidad.",
            "evidence": "Comparativa de proceso y registros de validación"
          },
          "en": {
            "title": "Process and material changes",
            "question": "How can an industrial change avoid creating a new dependency?",
            "checks": [
              "Compare resources and consumables",
              "Identify single points of failure",
              "Ensure change control and validation"
            ],
            "contribution": "An industrial improvement contributes if it maintains capacity and reduces dependency without losing conformity.",
            "evidence": "Process comparison and validation records"
          },
          "resource": "eco-design-circularity-aerospace-materials",
          "ref": "risk",
          "keywords": "industrialización proceso lean tooling"
        }
      ]
    },
    {
      "id": "quality",
      "es": "Calidad y conformidad",
      "en": "Quality & conformity",
      "items": [
        {
          "id": "nc",
          "es": {
            "title": "No conformidades recurrentes",
            "question": "¿Cómo saber si una no conformidad amenaza la continuidad?",
            "checks": [
              "Agrupar recurrencias y efectos",
              "Identificar causa y proceso crítico",
              "Verificar eficacia de acciones correctivas"
            ],
            "contribution": "Eliminar causas recurrentes puede evitar interrupciones y retrabajos; cerrar registros no basta.",
            "evidence": "Recurrencia, impacto y verificación de eficacia"
          },
          "en": {
            "title": "Recurring nonconformities",
            "question": "How can I tell if a nonconformity threatens continuity?",
            "checks": [
              "Group recurrences and effects",
              "Identify cause and critical process",
              "Verify corrective-action effectiveness"
            ],
            "contribution": "Removing recurring causes may prevent disruption and rework; closing records alone is insufficient.",
            "evidence": "Recurrence, impact and effectiveness checks"
          },
          "resource": "tass-readiness-resilience-simulator",
          "ref": "risk",
          "keywords": "calidad auditoría no conformidad quality root cause"
        },
        {
          "id": "qualification",
          "es": {
            "title": "Cualificación y cambio",
            "question": "¿Cómo valorar una alternativa sin comprometer conformidad?",
            "checks": [
              "Identificar requisitos aplicables",
              "Verificar evidencias y alcance de aprobación",
              "Escalar desviaciones a autoridades internas"
            ],
            "contribution": "Alternativas conformes preservan opciones de recuperación; saltarse cualificación añade riesgo.",
            "evidence": "Requisitos, ensayos y aprobación competente"
          },
          "en": {
            "title": "Qualification and change",
            "question": "How can I assess an alternative without compromising conformity?",
            "checks": [
              "Identify applicable requirements",
              "Verify evidence and approval scope",
              "Escalate deviations to internal authorities"
            ],
            "contribution": "Conforming alternatives preserve recovery options; bypassing qualification adds risk.",
            "evidence": "Requirements, tests and competent approval"
          },
          "resource": "supply-chain-compliance-decision-review",
          "ref": "air",
          "keywords": "cualificación homologación conformidad qualification"
        }
      ]
    },
    {
      "id": "programme",
      "es": "Programas y project management",
      "en": "Programme & project management",
      "items": [
        {
          "id": "schedule",
          "es": {
            "title": "Hitos y dependencias críticas",
            "question": "¿Qué dependencia puede comprometer un hito?",
            "checks": [
              "Identificar entregables y ruta crítica",
              "Contrastar plazos y contingencias",
              "Asignar revisión y escalación"
            ],
            "contribution": "Anticipar dependencias permite preservar opciones de cumplimiento, no garantiza el hito.",
            "evidence": "Ruta crítica, contingencias y supuestos"
          },
          "en": {
            "title": "Milestones and critical dependencies",
            "question": "Which dependency could jeopardise a milestone?",
            "checks": [
              "Identify deliverables and critical path",
              "Check lead times and contingencies",
              "Assign review and escalation"
            ],
            "contribution": "Anticipating dependencies preserves delivery options, not a guaranteed milestone.",
            "evidence": "Critical path, contingencies and assumptions"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "programa project planificación hito milestone"
        },
        {
          "id": "tradeoff",
          "es": {
            "title": "Trade-offs de plazo y coste",
            "question": "¿Cómo explicar una inversión en resiliencia?",
            "checks": [
              "Definir la capacidad que se protege",
              "Comparar escenario actual y alternativas",
              "Explicitar costes, incertidumbre y evidencias"
            ],
            "contribution": "Una inversión aporta resiliencia si mejora la capacidad de mantener o recuperar una función frente al escenario.",
            "evidence": "Comparativa de plazos, costes y supuestos"
          },
          "en": {
            "title": "Schedule and cost trade-offs",
            "question": "How can I explain a resilience investment?",
            "checks": [
              "Define the capability protected",
              "Compare baseline and alternatives",
              "State costs, uncertainty and evidence"
            ],
            "contribution": "An investment adds resilience if it improves ability to maintain or recover a function in the scenario.",
            "evidence": "Comparison of times, costs and assumptions"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "business case riesgo programa tradeoff"
        }
      ]
    },
    {
      "id": "logistics",
      "es": "Logística y planificación de suministro",
      "en": "Logistics & supply planning",
      "items": [
        {
          "id": "stock",
          "es": {
            "title": "Stocks y cobertura",
            "question": "¿Cómo comprobar si el stock cubre una interrupción?",
            "checks": [
              "Identificar consumo y stock utilizable",
              "Comparar cobertura con reposición",
              "Revisar caducidad, capacidad y alternativas"
            ],
            "contribution": "Cobertura ajustada a recuperación puede preservar continuidad; más inventario no siempre ayuda.",
            "evidence": "Consumo, cobertura y plazo de reposición"
          },
          "en": {
            "title": "Stock and coverage",
            "question": "How can I check whether stock covers a disruption?",
            "checks": [
              "Identify consumption and usable stock",
              "Compare coverage with replenishment",
              "Review expiry, capacity and alternatives"
            ],
            "contribution": "Coverage aligned with recovery can preserve continuity; more inventory is not always beneficial.",
            "evidence": "Consumption, coverage and replenishment time"
          },
          "resource": "material-sovereignty",
          "ref": "continuity",
          "keywords": "stock inventario almacén logística warehouse"
        },
        {
          "id": "fuel",
          "es": {
            "title": "Suministro de combustible",
            "question": "¿Qué considerar ante una restricción de combustible?",
            "checks": [
              "Identificar demanda y reservas utilizables",
              "Comparar rutas y fuentes autorizadas",
              "Verificar compatibilidad y restricciones"
            ],
            "contribution": "Diversificar fuentes autorizadas y disponer de reservas adecuadas puede reducir vulnerabilidad del suministro.",
            "evidence": "Demanda, reserva, plazos y autorización"
          },
          "en": {
            "title": "Fuel supply",
            "question": "What should I consider during a fuel constraint?",
            "checks": [
              "Identify demand and usable reserves",
              "Compare authorised routes and sources",
              "Verify compatibility and constraints"
            ],
            "contribution": "Diversifying authorised sources and maintaining adequate reserves can reduce supply vulnerability.",
            "evidence": "Demand, reserve, lead times and authorisation"
          },
          "resource": "fuel-sovereignty",
          "ref": "continuity",
          "keywords": "combustible saf fuel transporte"
        }
      ]
    },
    {
      "id": "finance",
      "es": "Finanzas y controlling",
      "en": "Finance & controlling",
      "items": [
        {
          "id": "investment",
          "es": {
            "title": "Evaluación de inversión",
            "question": "¿Cómo valorar el coste de una medida de continuidad?",
            "checks": [
              "Definir escenario y función protegida",
              "Comparar inversión y coste de interrupción",
              "Revisar incertidumbre y sensibilidad"
            ],
            "contribution": "La inversión puede preservar capacidad crítica cuando el beneficio está fundamentado y el coste es aceptable.",
            "evidence": "Supuestos financieros y escenarios comparables"
          },
          "en": {
            "title": "Investment assessment",
            "question": "How can I assess the cost of a continuity measure?",
            "checks": [
              "Define scenario and protected function",
              "Compare investment and disruption cost",
              "Review uncertainty and sensitivity"
            ],
            "contribution": "Investment can preserve critical capacity when benefits are supported and cost is acceptable.",
            "evidence": "Financial assumptions and comparable scenarios"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "finanzas presupuesto capex coste finance"
        },
        {
          "id": "budget",
          "es": {
            "title": "Priorización de presupuesto",
            "question": "¿Qué gastos protegen capacidades críticas?",
            "checks": [
              "Identificar impacto de aplazar una partida",
              "Comparar alternativas de mitigación",
              "Acordar criterios con responsables"
            ],
            "contribution": "Priorizar riesgos materiales puede evitar pérdidas de capacidad, no justificar cualquier gasto.",
            "evidence": "Escenarios, criticidad y decisión documentada"
          },
          "en": {
            "title": "Budget prioritisation",
            "question": "Which expenditures protect critical capabilities?",
            "checks": [
              "Identify impact of deferring an item",
              "Compare mitigation alternatives",
              "Agree criteria with owners"
            ],
            "contribution": "Prioritising material risks can prevent capacity loss, not justify every expenditure.",
            "evidence": "Scenarios, criticality and recorded decision"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "budget controlling ahorro inversión"
        }
      ]
    },
    {
      "id": "contracts",
      "es": "Contratos, Legal y Compliance",
      "en": "Contracts, Legal & Compliance",
      "items": [
        {
          "id": "terms",
          "es": {
            "title": "Obligaciones de continuidad",
            "question": "¿Qué aspectos de continuidad conviene revisar en un contrato?",
            "checks": [
              "Identificar obligaciones y dependencias",
              "Revisar notificación y recuperación",
              "Remitir condiciones a revisión legal autorizada"
            ],
            "contribution": "Obligaciones claras pueden favorecer respuesta coordinada; una cláusula no demuestra capacidad real.",
            "evidence": "Cláusulas revisadas y capacidad acreditada"
          },
          "en": {
            "title": "Continuity obligations",
            "question": "What continuity aspects should be reviewed in a contract?",
            "checks": [
              "Identify obligations and dependencies",
              "Review notification and recovery",
              "Refer terms for authorised legal review"
            ],
            "contribution": "Clear obligations may support coordinated response; a clause does not prove real capability.",
            "evidence": "Reviewed clauses and demonstrated capability"
          },
          "resource": "",
          "ref": "risk",
          "keywords": "contrato legal cláusula contractual contract"
        },
        {
          "id": "compliance",
          "es": {
            "title": "Restricciones regulatorias",
            "question": "¿Cómo anticipar una restricción de sustancias o materiales?",
            "checks": [
              "Identificar alcance y fechas aplicables",
              "Revisar dependencias de procesos",
              "Escalar alternativas y cualificación"
            ],
            "contribution": "Anticipar requisitos puede evitar interrupciones si existen opciones conformes y oportunas.",
            "evidence": "Requisito vigente, inventario y validación"
          },
          "en": {
            "title": "Regulatory restrictions",
            "question": "How can I anticipate a substance or material restriction?",
            "checks": [
              "Identify applicable scope and dates",
              "Review process dependencies",
              "Escalate alternatives and qualification"
            ],
            "contribution": "Anticipating requirements can prevent disruption if compliant options are timely.",
            "evidence": "Current requirement, inventory and validation"
          },
          "resource": "reach-compliance-challenge",
          "ref": "risk",
          "keywords": "reach compliance legal normativa sustancias"
        }
      ]
    },
    {
      "id": "digital",
      "es": "Digital, IT y datos",
      "en": "Digital, IT & data",
      "items": [
        {
          "id": "system",
          "es": {
            "title": "Disponibilidad de servicios digitales",
            "question": "¿Qué ocurre si un sistema de trabajo deja de estar disponible?",
            "checks": [
              "Identificar servicio y proceso dependiente",
              "Consultar recuperación y alternativas autorizadas",
              "Escalar pruebas a IT y seguridad"
            ],
            "contribution": "Recuperación validada de servicios críticos puede preservar continuidad; no sustituye controles de ciberseguridad.",
            "evidence": "Dependencias y pruebas autorizadas de recuperación"
          },
          "en": {
            "title": "Digital service availability",
            "question": "What if a work system becomes unavailable?",
            "checks": [
              "Identify service and dependent process",
              "Consult recovery and authorised alternatives",
              "Escalate tests to IT and security"
            ],
            "contribution": "Validated recovery of critical services can preserve continuity; it does not replace cybersecurity controls.",
            "evidence": "Dependencies and authorised recovery tests"
          },
          "resource": "",
          "ref": "continuity",
          "keywords": "it digital sistema datos backup ciber"
        },
        {
          "id": "data",
          "es": {
            "title": "Calidad y disponibilidad de datos",
            "question": "¿Cómo evitar decisiones basadas en datos no fiables?",
            "checks": [
              "Identificar fuente y propietario",
              "Comprobar vigencia y trazabilidad",
              "Definir revisión antes de utilizar el dato"
            ],
            "contribution": "Datos trazables y disponibles pueden mejorar decisiones bajo incertidumbre; no garantizan su acierto.",
            "evidence": "Linaje, fecha y controles de calidad"
          },
          "en": {
            "title": "Data quality and availability",
            "question": "How can I avoid decisions based on unreliable data?",
            "checks": [
              "Identify source and owner",
              "Check currency and traceability",
              "Define review before using data"
            ],
            "contribution": "Traceable, available data may improve decisions under uncertainty; they do not guarantee correctness.",
            "evidence": "Lineage, date and quality controls"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "data ai inteligencia artificial datos"
        }
      ]
    },
    {
      "id": "people",
      "es": "People, RR. HH. y formación",
      "en": "People, HR & learning",
      "items": [
        {
          "id": "skills",
          "es": {
            "title": "Competencias críticas y respaldo",
            "question": "¿Cómo identificar dependencia de una persona o competencia?",
            "checks": [
              "Identificar funciones críticas",
              "Revisar cobertura de competencias autorizadas",
              "Definir transferencia y sustitución"
            ],
            "contribution": "Cobertura de competencias puede mantener procesos durante ausencias o cambios.",
            "evidence": "Matriz de competencias y cobertura validada"
          },
          "en": {
            "title": "Critical skills and backup",
            "question": "How can I identify dependence on one person or skill?",
            "checks": [
              "Identify critical functions",
              "Review authorised skill coverage",
              "Define transfer and backup"
            ],
            "contribution": "Skill coverage can sustain processes during absences or changes.",
            "evidence": "Skills matrix and validated coverage"
          },
          "resource": "",
          "ref": "continuity",
          "keywords": "rrhh recursos humanos people skills formación"
        },
        {
          "id": "knowledge",
          "es": {
            "title": "Transferencia de conocimiento",
            "question": "¿Cómo evitar perder conocimiento al cambiar de equipo?",
            "checks": [
              "Identificar decisiones y conocimiento crítico",
              "Documentar fuentes y propietarios",
              "Verificar comprensión mediante una actividad"
            ],
            "contribution": "La transferencia reduce dependencia de conocimiento tácito cuando el sustituto puede ejecutar la función.",
            "evidence": "Traspaso, cobertura y verificación"
          },
          "en": {
            "title": "Knowledge transfer",
            "question": "How can I avoid losing knowledge during team changes?",
            "checks": [
              "Identify critical decisions and knowledge",
              "Document sources and owners",
              "Verify understanding through an activity"
            ],
            "contribution": "Transfer reduces reliance on tacit knowledge when a backup can perform the function.",
            "evidence": "Handover, coverage and verification"
          },
          "resource": "",
          "ref": "continuity",
          "keywords": "onboarding conocimiento rotación training"
        }
      ]
    },
    {
      "id": "hse",
      "es": "HSE y seguridad laboral",
      "en": "HSE & occupational safety",
      "items": [
        {
          "id": "safety",
          "es": {
            "title": "Continuidad segura de operaciones",
            "question": "¿Cómo mantener una actividad sin comprometer seguridad laboral?",
            "checks": [
              "Identificar condiciones seguras y límites",
              "Consultar planes de contingencia autorizados",
              "Escalar cualquier condición no conforme"
            ],
            "contribution": "Una respuesta segura preserva capacidad sin trasladar el riesgo a las personas.",
            "evidence": "Evaluación de riesgos y autorizaciones"
          },
          "en": {
            "title": "Safe continuity of operations",
            "question": "How can an activity continue without compromising worker safety?",
            "checks": [
              "Identify safe conditions and limits",
              "Consult authorised contingency plans",
              "Escalate any nonconforming condition"
            ],
            "contribution": "A safe response preserves capability without transferring risk to people.",
            "evidence": "Risk assessment and authorisations"
          },
          "resource": "",
          "ref": "continuity",
          "keywords": "hse prevención seguridad occupational health"
        },
        {
          "id": "incident",
          "es": {
            "title": "Preparación ante emergencias",
            "question": "¿Cómo revisar la capacidad de respuesta ante una emergencia?",
            "checks": [
              "Identificar servicios y roles críticos",
              "Revisar interfaces y comunicaciones",
              "Comprobar ejercicios y lecciones aprendidas"
            ],
            "contribution": "Preparación y recuperación ensayadas pueden limitar interrupciones; se mantienen los protocolos oficiales.",
            "evidence": "Ejercicios, acciones y revisión de responsables"
          },
          "en": {
            "title": "Emergency preparedness",
            "question": "How can I review emergency response capability?",
            "checks": [
              "Identify critical services and roles",
              "Review interfaces and communications",
              "Check exercises and lessons learned"
            ],
            "contribution": "Practised preparedness and recovery may limit disruption; official protocols remain in force.",
            "evidence": "Exercises, actions and owner review"
          },
          "resource": "",
          "ref": "continuity",
          "keywords": "emergencia incidentes emergencia emergency"
        }
      ]
    },
    {
      "id": "sustainability",
      "es": "Sostenibilidad y medio ambiente",
      "en": "Sustainability & environment",
      "items": [
        {
          "id": "environment",
          "es": {
            "title": "Dependencias ambientales y recursos",
            "question": "¿Cómo relacionar un riesgo ambiental con continuidad?",
            "checks": [
              "Identificar recurso o servicio ecosistémico",
              "Analizar exposición y función afectada",
              "Comparar medidas y evidencias"
            ],
            "contribution": "Reducir una dependencia ambiental puede proteger continuidad; un beneficio ambiental aislado no prueba resiliencia.",
            "evidence": "Dependencia, interrupción y respuesta contrastada"
          },
          "en": {
            "title": "Environmental and resource dependencies",
            "question": "How can I connect an environmental risk to continuity?",
            "checks": [
              "Identify resource or ecosystem service",
              "Analyse exposure and affected function",
              "Compare measures and evidence"
            ],
            "contribution": "Reducing an environmental dependency can protect continuity; an isolated environmental benefit does not prove resilience.",
            "evidence": "Dependency, disruption and checked response"
          },
          "resource": "sustainability-control-room",
          "ref": "climate",
          "keywords": "medio ambiente biodiversidad agua sustainability"
        },
        {
          "id": "claims",
          "es": {
            "title": "Narrativa y evidencias",
            "question": "¿Cómo comunicar resiliencia sin exagerar beneficios?",
            "checks": [
              "Definir vulnerabilidad y escenario",
              "Identificar mecanismo e indicador",
              "Distinguir hipótesis, evidencia y aprobación"
            ],
            "contribution": "Una narrativa basada en evidencia apoya decisiones; comunicar no reduce por sí solo vulnerabilidades.",
            "evidence": "Cadena causal, fuentes y límites explícitos"
          },
          "en": {
            "title": "Narrative and evidence",
            "question": "How can I communicate resilience without overstating benefits?",
            "checks": [
              "Define vulnerability and scenario",
              "Identify mechanism and indicator",
              "Distinguish hypothesis, evidence and approval"
            ],
            "contribution": "An evidence-based narrative supports decisions; communication alone does not reduce vulnerabilities.",
            "evidence": "Causal chain, sources and explicit limits"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "narrativa greenwashing comunicación evidence"
        }
      ]
    },
    {
      "id": "improvement",
      "es": "Mejora continua y procesos",
      "en": "Continuous improvement & processes",
      "items": [
        {
          "id": "bottleneck",
          "es": {
            "title": "Dependencias y cuellos de botella",
            "question": "¿Cómo priorizar una mejora de proceso desde resiliencia?",
            "checks": [
              "Identificar proceso crítico y fallo posible",
              "Medir espera y dependencias",
              "Comparar recuperación antes y después"
            ],
            "contribution": "Reducir puntos únicos de fallo puede mejorar recuperación si se valida la mejora.",
            "evidence": "Tiempo de ciclo, recuperación y validación"
          },
          "en": {
            "title": "Dependencies and bottlenecks",
            "question": "How can I prioritise a process improvement for resilience?",
            "checks": [
              "Identify critical process and possible failure",
              "Measure waits and dependencies",
              "Compare recovery before and after"
            ],
            "contribution": "Reducing single points of failure can improve recovery if the improvement is validated.",
            "evidence": "Cycle time, recovery and validation"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "continuity",
          "keywords": "processzen improvement mejora proceso"
        },
        {
          "id": "handoff",
          "es": {
            "title": "Coordinación interdepartamental",
            "question": "¿Cómo reducir bloqueos entre equipos?",
            "checks": [
              "Identificar entregables e interfaces",
              "Aclarar responsables y escalación",
              "Verificar tiempos de respuesta y continuidad"
            ],
            "contribution": "Interfaces claras y respaldo pueden prevenir interrupciones por dependencia organizativa.",
            "evidence": "Mapa de interfaces, tiempos y acciones"
          },
          "en": {
            "title": "Cross-functional coordination",
            "question": "How can I reduce blockers between teams?",
            "checks": [
              "Identify deliverables and interfaces",
              "Clarify owners and escalation",
              "Verify response times and continuity"
            ],
            "contribution": "Clear interfaces and backup can prevent disruption from organisational dependency.",
            "evidence": "Interface map, times and actions"
          },
          "resource": "",
          "ref": "continuity",
          "keywords": "coordinación departamentos handoff colaboración"
        }
      ]
    },
    {
      "id": "customer",
      "es": "Customer Support, Services y comercial",
      "en": "Customer support, services & sales",
      "items": [
        {
          "id": "customerpromise",
          "es": {
            "title": "Compromisos con cliente",
            "question": "¿Cómo explicar una propuesta de continuidad a un cliente?",
            "checks": [
              "Identificar necesidad y función protegida",
              "Comparar alternativas con límites",
              "Validar mensajes y compromisos con responsables"
            ],
            "contribution": "Una propuesta fundamentada puede clarificar opciones de continuidad, sin prometer resultados no demostrados.",
            "evidence": "Evidencias, supuestos y mensaje autorizado"
          },
          "en": {
            "title": "Customer commitments",
            "question": "How can I explain a continuity proposition to a customer?",
            "checks": [
              "Identify need and protected function",
              "Compare alternatives with limitations",
              "Validate messages and commitments with owners"
            ],
            "contribution": "A supported proposition may clarify continuity options without promising unproven outcomes.",
            "evidence": "Evidence, assumptions and authorised message"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "cliente comercial customer sales propuesta"
        },
        {
          "id": "service",
          "es": {
            "title": "Continuidad del servicio",
            "question": "¿Cómo priorizar una interrupción de servicio?",
            "checks": [
              "Identificar servicio y consecuencia",
              "Revisar capacidad de respuesta autorizada",
              "Alinear escalación y comunicación"
            ],
            "contribution": "Una respuesta coordinada puede limitar pérdida de servicio si los recursos están disponibles.",
            "evidence": "Impacto, tiempos de recuperación y acuerdos"
          },
          "en": {
            "title": "Service continuity",
            "question": "How can I prioritise a service disruption?",
            "checks": [
              "Identify service and consequence",
              "Review authorised response capability",
              "Align escalation and communication"
            ],
            "contribution": "Coordinated response can limit service loss if resources are available.",
            "evidence": "Impact, recovery times and agreements"
          },
          "resource": "tass-readiness-resilience-simulator",
          "ref": "continuity",
          "keywords": "servicio customer support asistencia"
        }
      ]
    },
    {
      "id": "risk",
      "es": "Riesgos, continuidad y seguridad",
      "en": "Risk, continuity & security",
      "items": [
        {
          "id": "riskmap",
          "es": {
            "title": "Mapa de vulnerabilidades",
            "question": "¿Cómo distinguir un riesgo crítico de uno secundario?",
            "checks": [
              "Identificar función y amenaza",
              "Evaluar exposición y consecuencia",
              "Revisar controles, incertidumbre y propietario"
            ],
            "contribution": "Priorizar dependencias críticas permite orientar recursos hacia capacidades que requieren protección.",
            "evidence": "Escenarios, criticidad y controles verificados"
          },
          "en": {
            "title": "Vulnerability mapping",
            "question": "How can I distinguish a critical risk from a secondary one?",
            "checks": [
              "Identify function and threat",
              "Assess exposure and consequence",
              "Review controls, uncertainty and owner"
            ],
            "contribution": "Prioritising critical dependencies directs resources toward capabilities needing protection.",
            "evidence": "Scenarios, criticality and verified controls"
          },
          "resource": "airbus-strategic-resilience-intelligence",
          "ref": "risk",
          "keywords": "risk management bcp continuidad seguridad"
        },
        {
          "id": "exercise",
          "es": {
            "title": "Pruebas de continuidad",
            "question": "¿Cómo comprobar que una contingencia es viable?",
            "checks": [
              "Definir función y objetivo de recuperación",
              "Acordar prueba autorizada y criterios",
              "Registrar resultados y acciones"
            ],
            "contribution": "Una contingencia probada puede reducir incertidumbre sobre la recuperación; un plan documental no basta.",
            "evidence": "Resultado de prueba y acciones de mejora"
          },
          "en": {
            "title": "Continuity exercises",
            "question": "How can I check whether a contingency is viable?",
            "checks": [
              "Define function and recovery objective",
              "Agree authorised test and criteria",
              "Record results and actions"
            ],
            "contribution": "A tested contingency may reduce recovery uncertainty; a document alone is insufficient.",
            "evidence": "Test result and improvement actions"
          },
          "resource": "",
          "ref": "continuity",
          "keywords": "simulacro contingencia bcp exercise"
        }
      ]
    },
    {
      "id": "innovation",
      "es": "Innovación, I+D y tecnología",
      "en": "Innovation, R&D & technology",
      "items": [
        {
          "id": "technology",
          "es": {
            "title": "Evaluación de tecnologías alternativas",
            "question": "¿Cómo identificar una innovación que reduzca dependencia?",
            "checks": [
              "Definir problema y dependencia",
              "Comparar concepto con solución actual",
              "Identificar madurez y pruebas necesarias"
            ],
            "contribution": "Una alternativa tecnológica puede preservar opciones si resulta viable, disponible y validada.",
            "evidence": "Comparativa, madurez y pruebas"
          },
          "en": {
            "title": "Alternative technology assessment",
            "question": "How can I identify an innovation that reduces dependency?",
            "checks": [
              "Define problem and dependency",
              "Compare concept with current solution",
              "Identify maturity and required tests"
            ],
            "contribution": "An alternative technology can preserve options if viable, available and validated.",
            "evidence": "Comparison, maturity and tests"
          },
          "resource": "bio-inspired-innovation-lab",
          "ref": "risk",
          "keywords": "innovación biomímesis tecnología r&d"
        },
        {
          "id": "climatedesign",
          "es": {
            "title": "Adaptación del producto",
            "question": "¿Qué revisar ante condiciones climáticas futuras?",
            "checks": [
              "Identificar amenaza y sistema expuesto",
              "Comparar límites de diseño y escenarios",
              "Definir revisión técnica y evidencia"
            ],
            "contribution": "Adaptar requisitos puede preservar capacidad futura cuando se demuestra la adecuación técnica.",
            "evidence": "Escenarios, límites y ensayos"
          },
          "en": {
            "title": "Product adaptation",
            "question": "What should be reviewed for future climate conditions?",
            "checks": [
              "Identify threat and exposed system",
              "Compare design limits and scenarios",
              "Define technical review and evidence"
            ],
            "contribution": "Adapting requirements can preserve future capability when technical suitability is demonstrated.",
            "evidence": "Scenarios, limits and tests"
          },
          "resource": "product-climate-resilience",
          "ref": "climate",
          "keywords": "clima calor polvo adaptación climate"
        }
      ]
    }
  ]
};
