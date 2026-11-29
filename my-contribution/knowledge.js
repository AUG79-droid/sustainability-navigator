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
            "title": "Evaluación de proveedores y EcoVadis",
            "question": "¿Cómo conectar la evaluación de proveedores con la resiliencia?",
            "checks": [
              "Revisa alertas y áreas de mejora de EcoVadis según el alcance evaluado.",
              "Relaciona cada hallazgo material con componentes críticos, funciones y subproveedores.",
              "Contrasta acciones correctoras, stock utilizable, recuperación y alternativas independientes cualificadas."
            ],
            "contribution": "Las evaluaciones ambientales, sociales y de gobernanza ayudan a identificar señales de riesgo. Relacionarlas con criticidad, dependencia común y capacidad de recuperación permite anticipar vulnerabilidades de suministro. Una buena puntuación EcoVadis no acredita continuidad ni cualificación.",
            "evidence": "Ficha EcoVadis vigente y alcance, evidencia de acciones correctoras, mapa de origen, criticidad del componente, capacidad, plazos y alcance de cualificación.",
            "example": "Dos distribuidores compran a la misma planta de transformación.",
            "risk": "Una interrupción de esa planta anula la diversificación nominal.",
            "options": "Comparar reserva temporal y una segunda ruta independiente y cualificada, verificando subproveedores.",
            "metric": "Semanas de cobertura frente a recuperación; demanda cubierta por rutas independientes.",
            "next": "En tu próxima revisión de proveedores, vincula cada hallazgo material de sostenibilidad a un posible efecto en el suministro y a una acción verificable.",
            "argument": "Al incorporar los riesgos de sostenibilidad de los proveedores a la evaluación de criticidad y continuidad, contribuyo a anticipar interrupciones de suministro y priorizar acciones preventivas basadas en evidencias."
          },
          "en": {
            "title": "Supplier assessment and EcoVadis",
            "question": "How does supplier assessment contribute to resilience?",
            "checks": [
              "Review EcoVadis alerts and improvement areas within the assessed scope.",
              "Link each material finding to critical components, functions and sub-tier suppliers.",
              "Check corrective actions, usable stock, recovery and qualified independent alternatives."
            ],
            "contribution": "Environmental, social and governance assessments help identify warning signs. Linking them to criticality, shared dependencies and recovery capability can anticipate supply vulnerabilities. A strong EcoVadis score does not certify continuity or qualification.",
            "evidence": "Current EcoVadis scorecard and scope, corrective-action evidence, origin map, component criticality, capacity, lead times and qualification scope.",
            "example": "Two distributors buy from the same processing plant.",
            "risk": "Disruption there defeats nominal diversification.",
            "options": "Compare temporary buffer stock with an independent qualified route, checking sub-tier suppliers.",
            "metric": "Weeks of coverage versus recovery; demand covered by independent routes.",
            "next": "At the next supplier review, link each material sustainability finding to a potential supply consequence and verifiable action.",
            "argument": "By integrating supplier sustainability risks into criticality and continuity assessment, I help anticipate supply disruption and prioritise evidence-based preventive actions."
          },
          "resource": "material-sovereignty",
          "ref": "risk",
          "keywords": "proveedor proveedores ecovadis supplier sourcing ESG diligencia debida due diligence"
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
            "evidence": "Especificación vigente, origen por nivel, inventario utilizable, capacidad, pedidos y cualificación.",
            "example": "Una aleación de titanio ficticia tiene 6 semanas de stock útil y 14 de reposición.",
            "risk": "Existe una brecha de 8 semanas; cambiar de distribuidor no elimina una fuente metalúrgica común.",
            "options": "Comparar reserva temporal, segunda fuente independiente de la misma especificación y eventual rediseño autorizado; incluir tiempo de cualificación y capacidad.",
            "metric": "Cobertura, plazo hasta suministro conforme y demanda cubierta por fuentes independientes.",
            "next": "Solicitar origen real a Compras y ruta de cualificación a Ingeniería y Calidad; no sustituir material sin aprobación.",
            "argument": "Una alternativa cualificada y disponible puede reducir dependencia sin comprometer función."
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
            "evidence": "Current specification, tier-level origin, usable inventory, capacity, orders and qualification.",
            "example": "A fictional titanium alloy has 6 weeks of usable stock and 14 weeks of replenishment lead time.",
            "risk": "There is an 8-week gap; switching distributors does not remove a shared metallurgical source.",
            "options": "Compare a temporary buffer, an independent second source to the same specification and potential authorised redesign; include qualification time and capacity.",
            "metric": "Coverage, time to conforming supply and demand covered by independent sources.",
            "next": "Request actual origin from Procurement and qualification route from Engineering and Quality; do not substitute material without approval.",
            "argument": "A qualified, available alternative can reduce dependency without compromising function."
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
            "title": "Ecodiseño: decisiones de producto y ciclo de vida",
            "question": "¿Cómo contribuye el ecodiseño a la resiliencia del producto?",
            "checks": [
              "Define función, vida útil y requisitos para comparar alternativas equivalentes.",
              "Revisa materiales y origen, masa y eficiencia, durabilidad, modularidad, mantenimiento, actualización y fin de vida.",
              "Identifica qué decisión reduce dependencia o mejora recuperación y cómo verificarlo."
            ],
            "contribution": "El ecodiseño incorpora el desempeño ambiental a todo el ciclo de vida. Puede reducir dependencias de materiales críticos, consumo en uso, vulnerabilidad al fallo, dificultad de reparación u obsolescencia, manteniendo los requisitos técnicos.",
            "evidence": "Requisitos, configuración, origen y cualificación, inventario de ciclo de vida, datos de durabilidad y mantenimiento, ensayos y supuestos de fin de vida.",
            "example": "Ejemplo ficticio: compara un panel metálico reparable, un composite ligero de fuente única y una arquitectura modular. Menor masa puede reducir consumo, pero una fuente única o reparación compleja puede introducir vulnerabilidades.",
            "risk": "Optimizar un solo indicador ambiental puede trasladar impactos o aumentar dependencia y dificultad de recuperación.",
            "options": "Materiales: origen, alternativas cualificadas y sustancias. Arquitectura: masa, eficiencia, acceso y modularidad. Vida útil: durabilidad, reparación, actualización y obsolescencia. Fin de vida: desmontaje y valorización viable. Compara siempre a igual función.",
            "metric": "Masa y consumo a igual misión, dependencia de fuentes críticas, tiempo de reparación conforme, vida útil, requisitos verificados e impactos de ciclo de vida con límites explícitos.",
            "next": "En la revisión de diseño, incorpora al objetivo ambiental su efecto esperado sobre dependencia, disponibilidad o recuperación; solicita evidencia y valida compromisos con la autoridad técnica.",
            "argument": "Al integrar criterios de ciclo de vida, materiales, eficiencia, durabilidad y mantenibilidad en el diseño, puedo reducir dependencias y preservar opciones de recuperación y disponibilidad, siempre que se verifiquen los requisitos técnicos."
          },
          "en": {
            "title": "Eco-design: product and lifecycle decisions",
            "question": "How does eco-design contribute to product resilience?",
            "checks": [
              "Define function, service life and requirements for equivalent alternatives.",
              "Review materials and origin, mass and efficiency, durability, modularity, maintenance, upgrades and end of life.",
              "Identify which decision reduces dependence or improves recovery, and how to verify it."
            ],
            "contribution": "Eco-design integrates environmental performance across the lifecycle. It can reduce critical-material dependence, use-phase demand, failure vulnerability, repair difficulty or obsolescence while maintaining technical requirements.",
            "evidence": "Requirements, configuration, origin and qualification, lifecycle inventory, durability and maintenance data, tests and end-of-life assumptions.",
            "example": "Fictional example: compare a repairable metal panel, a lightweight single-source composite and modular architecture. Lower mass may reduce demand, but a single source or complex repair may introduce vulnerability.",
            "risk": "Optimising a single environmental indicator can shift impacts or increase dependence and recovery difficulty.",
            "options": "Materials: origins, qualified alternatives and substances. Architecture: mass, efficiency, access and modularity. Service life: durability, repair, upgrades and obsolescence. End of life: disassembly and viable recovery. Compare at equivalent function.",
            "metric": "Mass and demand for equivalent missions, critical-source dependency, conforming repair time, service life, verified requirements and bounded lifecycle impacts.",
            "next": "At design review, pair the environmental objective with the expected effect on dependence, availability or recovery; request evidence and validate trade-offs with the technical authority.",
            "argument": "By integrating lifecycle, material, efficiency, durability and maintainability criteria into design, I can reduce dependencies and preserve recovery and availability options, subject to verified technical requirements."
          },
          "resource": "eco-design-lifecycle-decision-assessment",
          "ref": "air",
          "keywords": "ecodiseño modularidad diseño repair modular ciclo de vida lifecycle eficiencia durabilidad end of life"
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
            "evidence": "Aviso de fin de vida, demanda histórica, configuración y calendario de cualificación.",
            "example": "Un proveedor anuncia fin de fabricación mientras quedan años de soporte.",
            "risk": "La última compra puede agotarse antes de finalizar el servicio.",
            "options": "Comparar compra final, recualificación y actualización de interfaz, con demanda incierta y soporte futuro.",
            "metric": "Horizonte de cobertura frente a fin de soporte y plazo de aprobación.",
            "next": "Revisar configuración y calendario con responsables de obsolescencia y soporte.",
            "argument": "Preservar opciones de actualización puede limitar la pérdida de capacidad a largo plazo."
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
            "evidence": "End-of-life notice, historic demand, configuration and qualification schedule.",
            "example": "A supplier announces end of production with years of support remaining.",
            "risk": "A last-time buy may run out before service ends.",
            "options": "Compare last-time buy, requalification and interface updates under uncertain demand and future support.",
            "metric": "Coverage horizon versus end of support and approval lead time.",
            "next": "Review configuration and schedule with obsolescence and support owners.",
            "argument": "Preserving upgrade options can limit long-term capability loss."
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
            "evidence": "Histórico de liberaciones, tasa de éxito, plazos y costes comparables.",
            "example": "Una unidad ficticia admite reparación autorizada con éxito y plazo inciertos.",
            "risk": "Una reparación fallida puede retrasar la sustitución.",
            "options": "Comparar reparar primero, sustituir y rutas paralelas con mismo objetivo de disponibilidad; incluir contingencia y coste.",
            "metric": "Tiempo esperado de liberación, cumplimiento de plazo y sensibilidad del coste.",
            "next": "Pedir datos de éxito, capacidad y plazos al responsable de mantenimiento; comparar rutas aprobadas.",
            "argument": "La reparación solo mejora resiliencia si mantiene o recupera función con un balance favorable y autorizado."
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
            "evidence": "Release history, success rates, comparable lead times and costs.",
            "example": "A fictional unit has an authorised repair with uncertain success and lead time.",
            "risk": "Failed repair may delay replacement.",
            "options": "Compare repair first, replacement and parallel routes against the same availability objective; include fallback and cost.",
            "metric": "Expected release time, deadline attainment and cost sensitivity.",
            "next": "Ask maintenance owners for success, capacity and lead-time data; compare approved routes.",
            "argument": "Repair improves resilience only if it maintains or restores function with a favourable, authorised balance."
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
            "evidence": "Marcas temporales por etapa, causas de espera y registros de liberación.",
            "example": "La cola de componentes aumenta aunque la intervención técnica sea breve.",
            "risk": "La espera de documentación, piezas o liberación domina el plazo.",
            "options": "Separar diagnóstico, espera, intervención y liberación; comparar documentación, recursos y capacidad antes de añadir personal.",
            "metric": "Tiempo por etapa, antigüedad de cola y unidades conformes liberadas.",
            "next": "Revisar el cuello de botella con taller y responsable del flujo sin saltar controles.",
            "argument": "Reducir esperas críticas puede mejorar disponibilidad sin sacrificar controles."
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
            "evidence": "Stage timestamps, waiting causes and release records.",
            "example": "A component queue grows despite short hands-on work.",
            "risk": "Waiting for documentation, parts or release dominates lead time.",
            "options": "Separate diagnosis, waiting, work and release; compare documentation, resources and capacity before adding staff.",
            "metric": "Time by stage, queue age and conforming units released.",
            "next": "Review the bottleneck with workshop and flow owners without bypassing controls.",
            "argument": "Reducing critical waiting can improve availability without sacrificing controls."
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
            "evidence": "Inventario de cargas, autonomía medida, registros de prueba y plan vigente.",
            "example": "Un edificio de soporte pierde red eléctrica y tiene respaldo limitado.",
            "risk": "Las cargas no esenciales pueden agotar la reserva antes de restaurar la red.",
            "options": "Separar demanda esencial, autonomía y orden de restauración; comparar respaldo y reducción autorizada de demanda.",
            "metric": "Horas de servicio crítico mantenido y energía utilizable frente a demanda.",
            "next": "Solicitar inventario de cargas y ensayos de respaldo a Facilities.",
            "argument": "El respaldo adecuado permite mantener funciones esenciales durante restricciones de energía."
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
            "evidence": "Load inventory, measured autonomy, test records and current plan.",
            "example": "A support building loses grid supply and has limited backup.",
            "risk": "Nonessential loads may exhaust reserves before grid restoration.",
            "options": "Separate essential demand, autonomy and restoration order; compare backup and authorised demand reduction.",
            "metric": "Hours of critical service maintained and usable energy versus demand.",
            "next": "Ask Facilities for load inventory and backup test records.",
            "argument": "Adequate backup enables essential functions during energy constraints."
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
            "evidence": "Registros de exposición, límites aplicables, fallos y estudios de capacidad.",
            "example": "Una ola de calor coincide con capacidad reducida de climatización en soporte.",
            "risk": "La función puede parar al superar límites del equipo o de las personas.",
            "options": "Comparar sombra, refrigeración, programación alternativa y redundancia considerando consumo y mantenimiento.",
            "metric": "Horas fuera de límites, tiempo de restauración y capacidad mantenida.",
            "next": "Solicitar datos de exposición y límites a Facilities y HSE antes de adoptar medidas.",
            "argument": "Reducir exposición física puede preservar servicios esenciales frente a eventos extremos."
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
            "evidence": "Exposure records, applicable limits, failures and capacity studies.",
            "example": "A heatwave coincides with reduced cooling capacity in a support area.",
            "risk": "Service may stop if equipment or worker limits are exceeded.",
            "options": "Compare shading, cooling, alternative scheduling and redundancy considering consumption and maintenance.",
            "metric": "Hours outside limits, restoration time and capacity maintained.",
            "next": "Request exposure data and limits from Facilities and HSE before adopting measures.",
            "argument": "Reducing physical exposure can preserve essential services during extremes."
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
            "evidence": "Disponibilidad, cualificación, carga y plazos de reparación.",
            "example": "Un banco de ensayo ficticio deja de funcionar con entregas pendientes.",
            "risk": "La capacidad alternativa puede carecer de cualificación o tener cola propia.",
            "options": "Comparar reparación, capacidad interna alternativa y proveedor autorizado; considerar transporte y liberación.",
            "metric": "Capacidad conforme semanal y recuperación frente a demanda.",
            "next": "Alinear con Producción y Calidad antes de desplazar trabajo.",
            "argument": "Capacidad alternativa disponible puede reducir interrupciones de producción."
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
            "evidence": "Availability, qualification, workload and repair lead times.",
            "example": "A fictional test bench fails with deliveries pending.",
            "risk": "Alternative capacity may be unqualified or have its own queue.",
            "options": "Compare repair, alternative internal capacity and authorised provider; include transport and release.",
            "metric": "Weekly conforming capacity and recovery versus demand.",
            "next": "Align with Manufacturing and Quality before moving work.",
            "argument": "Available alternative capacity can reduce production disruption."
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
            "evidence": "Lista de consumibles, fuentes, datos de proceso y validación.",
            "example": "Un cambio reduce consumo pero introduce un consumible de fuente única.",
            "risk": "Una mejora ambiental puede crear una dependencia industrial.",
            "options": "Comparar procesos a igual calidad, incluyendo consumibles, equipo, contingencia y control de cambios.",
            "metric": "Consumo por unidad conforme, dependencia única y tiempo de recuperación.",
            "next": "Incluir continuidad y sustitución en la revisión de cambio.",
            "argument": "Una mejora industrial contribuye si mantiene capacidad y reduce dependencia sin perder conformidad."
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
            "evidence": "Consumables list, sources, process data and validation.",
            "example": "A change reduces consumption but introduces a single-source consumable.",
            "risk": "An environmental improvement may create industrial dependency.",
            "options": "Compare processes at equal quality including consumables, equipment, fallback and change control.",
            "metric": "Consumption per conforming unit, single-source dependency and recovery time.",
            "next": "Include continuity and substitution in change review.",
            "argument": "An industrial improvement contributes if it maintains capacity and reduces dependency without losing conformity."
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
            "evidence": "Registros de no conformidad, exposición, causa y prueba de eficacia.",
            "example": "Una no conformidad reaparece después de acciones correctivas.",
            "risk": "La contención local puede ocultar una causa sistémica.",
            "options": "Agrupar por modo de fallo y configuración; comparar contención, causa y cambio aprobado; verificar recurrencia.",
            "metric": "Recurrencia por exposición, retrabajo y unidades conformes.",
            "next": "Acordar criterios de eficacia con Calidad y dueño del proceso.",
            "argument": "Eliminar causas recurrentes puede evitar interrupciones y retrabajos; cerrar registros no basta."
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
            "evidence": "Nonconformity records, exposure, cause and effectiveness test.",
            "example": "A nonconformity recurs after corrective action.",
            "risk": "Local containment may conceal a systemic cause.",
            "options": "Group by failure mode and configuration; compare containment, cause and approved change; verify recurrence.",
            "metric": "Recurrence per exposure, rework and conforming units.",
            "next": "Agree effectiveness criteria with Quality and the process owner.",
            "argument": "Removing recurring causes may prevent disruption and rework; closing records alone is insufficient."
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
            "evidence": "Matriz de requisitos, ensayos y aprobación trazable.",
            "example": "Una alternativa está disponible comercialmente pero no tiene la aprobación requerida.",
            "risk": "Disponibilidad comercial no equivale a disponibilidad técnica utilizable.",
            "options": "Separar documentación, ensayos, aprobación y capacidad; comparar con requisito y contingencia aprobada.",
            "metric": "Tiempo hasta alternativa conforme y requisitos pendientes.",
            "next": "Solicitar revisión de autoridad competente y conservar configuración autorizada.",
            "argument": "Alternativas conformes preservan opciones de recuperación; saltarse cualificación añade riesgo."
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
            "evidence": "Requirements matrix, tests and traceable approval.",
            "example": "An alternative is commercially available but lacks required approval.",
            "risk": "Commercial availability is not usable technical availability.",
            "options": "Separate documentation, tests, approval and capacity; compare against requirements and approved fallback.",
            "metric": "Time to conforming alternative and outstanding requirements.",
            "next": "Request competent authority review and retain authorised configuration.",
            "argument": "Conforming alternatives preserve recovery options; bypassing qualification adds risk."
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
            "evidence": "Plan integrado, dependencias y plazos confirmados por propietarios.",
            "example": "Un hito depende de una entrega incierta sin sustituto inmediato.",
            "risk": "El retraso se propaga si no hay holgura suficiente.",
            "options": "Comparar reordenación autorizada, capacidad alternativa y reducción de espera; revisar ruta crítica.",
            "metric": "Holgura, recuperación y cumplimiento condicionado del hito.",
            "next": "Escalar dependencia y opciones al propietario de planificación.",
            "argument": "Anticipar dependencias permite preservar opciones de cumplimiento, no garantiza el hito."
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
            "evidence": "Integrated plan, dependencies and owner-confirmed lead times.",
            "example": "A milestone depends on an uncertain delivery with no immediate substitute.",
            "risk": "Delay propagates if float is insufficient.",
            "options": "Compare authorised resequencing, alternative capacity and waiting reduction; review critical path.",
            "metric": "Float, recovery and conditional milestone attainment.",
            "next": "Escalate the dependency and options to the planning owner.",
            "argument": "Anticipating dependencies preserves delivery options, not a guaranteed milestone."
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
            "evidence": "Referencia de servicio, costes y escenarios de fallo documentados.",
            "example": "Una medida aumenta coste fijo pero podría reducir interrupciones.",
            "risk": "La comparación es engañosa si no iguala servicio y horizonte.",
            "options": "Comparar referencia, respaldo y reducción de dependencia bajo misma demanda; incluir coste recurrente y fallos.",
            "metric": "Coste incremental, horas recuperadas y sensibilidad a supuestos.",
            "next": "Preparar comparación para responsable del servicio y Finance sin garantizar retorno.",
            "argument": "Una inversión aporta resiliencia si mejora la capacidad de mantener o recuperar una función frente al escenario."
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
            "evidence": "Service baseline, costs and documented failure scenarios.",
            "example": "A measure increases fixed cost but may reduce interruptions.",
            "risk": "Comparison is misleading without equivalent service and horizon.",
            "options": "Compare baseline, backup and dependency reduction at the same demand; include recurring costs and failures.",
            "metric": "Incremental cost, recovered hours and sensitivity to assumptions.",
            "next": "Prepare comparison for service owner and Finance without guaranteeing return.",
            "argument": "An investment adds resilience if it improves ability to maintain or recover a function in the scenario."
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
            "evidence": "Inventario liberado, demanda, caducidad y reposición confirmada.",
            "example": "Un almacén ficticio tiene 120 unidades utilizables y consume 20 por semana; reposición de 9 semanas.",
            "risk": "Seis semanas de cobertura dejan tres de exposición si la demanda no cambia.",
            "options": "Comparar reserva, demanda autorizada y suministro alternativo; excluir unidades bloqueadas o caducadas.",
            "metric": "Cobertura = stock útil / consumo semanal; contrastar con reposición y variabilidad.",
            "next": "Pedir inventario validado y demanda prevista a Logística antes de ajustar reservas.",
            "argument": "Cobertura ajustada a recuperación puede preservar continuidad; más inventario no siempre ayuda."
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
            "evidence": "Released inventory, demand, expiry and confirmed replenishment.",
            "example": "A fictional warehouse has 120 usable units and consumes 20 per week; replenishment takes 9 weeks.",
            "risk": "Six weeks of coverage leaves three of exposure if demand is unchanged.",
            "options": "Compare buffer, authorised demand and alternative supply; exclude blocked or expired units.",
            "metric": "Coverage = usable stock / weekly consumption; compare with replenishment and variability.",
            "next": "Request validated inventory and demand forecast from Logistics before changing buffers.",
            "argument": "Coverage aligned with recovery can preserve continuity; more inventory is not always beneficial."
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
            "evidence": "Reservas útiles, origen, rutas, especificación y capacidad.",
            "example": "Una interrupción afecta a una ruta de combustible y dos contratos comparten infraestructura.",
            "risk": "El número de contratos no refleja independencia ni compatibilidad.",
            "options": "Comparar reservas utilizables, rutas independientes y proveedores autorizados bajo igual demanda y restricciones.",
            "metric": "Días de cobertura, demanda no atendida y plazo de reposición conforme.",
            "next": "Pedir a responsables de combustible y Calidad evidencia de capacidad y aprobación.",
            "argument": "Diversificar fuentes autorizadas y disponer de reservas adecuadas puede reducir vulnerabilidad del suministro."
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
            "evidence": "Usable reserves, origin, routes, specification and capacity.",
            "example": "A disruption affects a fuel route and two contracts share infrastructure.",
            "risk": "Contract count does not reflect independence or compatibility.",
            "options": "Compare usable reserves, independent routes and authorised suppliers under equal demand and constraints.",
            "metric": "Days of coverage, unmet demand and conforming replenishment time.",
            "next": "Ask fuel owners and Quality for capacity and approval evidence.",
            "argument": "Diversifying authorised sources and maintaining adequate reserves can reduce supply vulnerability."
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
            "evidence": "Adquisición, mantenimiento, frecuencia y duración de interrupciones.",
            "example": "Un respaldo cuesta más al inicio pero evita parte de la pérdida de servicio en algunos escenarios.",
            "risk": "El coste evitado es incierto y puede omitirse el mantenimiento.",
            "options": "Comparar inversión, mantenimiento, pérdida esperada y alternativas más simples; variar frecuencia y duración.",
            "metric": "Coste total por horizonte, pérdida esperada y equilibrio condicionado.",
            "next": "Presentar rangos y supuestos a Finance y responsable de capacidad.",
            "argument": "La inversión puede preservar capacidad crítica cuando el beneficio está fundamentado y el coste es aceptable."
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
            "evidence": "Acquisition, maintenance, disruption frequency and duration.",
            "example": "Backup costs more initially but avoids some service loss in certain scenarios.",
            "risk": "Avoided cost is uncertain and maintenance may be omitted.",
            "options": "Compare investment, maintenance, expected loss and simpler alternatives; vary frequency and duration.",
            "metric": "Total cost over horizon, expected loss and conditional break-even.",
            "next": "Present ranges and assumptions to Finance and capability owner.",
            "argument": "Investment can preserve critical capacity when benefits are supported and cost is acceptable."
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
            "evidence": "Partidas, obligaciones, criticidad y alternativas presupuestadas.",
            "example": "Dos partidas compiten: una mejora eficiencia y otra protege una función sin sustituto.",
            "risk": "Recortar solo por importe puede concentrar riesgo crítico.",
            "options": "Comparar aplazamiento, reversibilidad, contingencias y oportunidad; separar obligaciones de mejoras opcionales.",
            "metric": "Exposición residual, plazo hasta alternativa y coste incremental.",
            "next": "Revisar prioridades con Finance y responsables de capacidades.",
            "argument": "Priorizar riesgos materiales puede evitar pérdidas de capacidad, no justificar cualquier gasto."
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
            "evidence": "Budget items, obligations, criticality and costed alternatives.",
            "example": "Two budget items compete: one improves efficiency and one protects a function without a substitute.",
            "risk": "Cutting by amount alone may concentrate critical risk.",
            "options": "Compare deferral, reversibility, fallback and opportunity; distinguish obligations from optional improvements.",
            "metric": "Residual exposure, time to alternative and incremental cost.",
            "next": "Review priorities with Finance and capability owners.",
            "argument": "Prioritising material risks can prevent capacity loss, not justify every expenditure."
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
            "evidence": "Contrato, anexos, pruebas de capacidad y aprobaciones.",
            "example": "Un contrato fija plazo pero no documenta recuperación si se interrumpe la fuente.",
            "risk": "La obligación nominal puede carecer de respaldo operativo.",
            "options": "Comparar notificación, continuidad, recuperación y evidencia de capacidad; distinguir compromisos de opciones.",
            "metric": "Plazo de aviso, recuperación acordada y capacidad documentada.",
            "next": "Solicitar revisión de Contracts/Legal antes de cambiar obligaciones.",
            "argument": "Obligaciones claras pueden favorecer respuesta coordinada; una cláusula no demuestra capacidad real."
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
            "evidence": "Contract, annexes, capacity evidence and approvals.",
            "example": "A contract fixes lead time but does not document recovery if the source is disrupted.",
            "risk": "A nominal obligation may lack operational backing.",
            "options": "Compare notification, continuity, recovery and capacity evidence; distinguish commitments from options.",
            "metric": "Notification time, agreed recovery and documented capacity.",
            "next": "Request Contracts/Legal review before changing obligations.",
            "argument": "Clear obligations may support coordinated response; a clause does not prove real capability."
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
            "evidence": "Texto vigente, inventario de usos, fechas y validación técnica.",
            "example": "Una sustancia de proceso podría afrontar una restricción futura.",
            "risk": "La fecha regulatoria puede preceder a una alternativa cualificada.",
            "options": "Separar aplicabilidad jurídica y plazo técnico; confirmar usos y exenciones; comparar eliminación y sustitución autorizadas.",
            "metric": "Usos afectados, fechas verificadas y plazo hasta alternativa aprobada.",
            "next": "Consultar texto vigente y responsables de cumplimiento e Ingeniería.",
            "argument": "Anticipar requisitos puede evitar interrupciones si existen opciones conformes y oportunas."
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
            "evidence": "Current legal text, use inventory, dates and technical validation.",
            "example": "A process substance may face a future restriction.",
            "risk": "A regulatory date may precede a qualified alternative.",
            "options": "Separate legal applicability and technical lead time; confirm uses and exemptions; compare authorised elimination and substitution.",
            "metric": "Affected uses, verified dates and time to approved alternative.",
            "next": "Consult current rules and Compliance/Engineering owners.",
            "argument": "Anticipating requirements can prevent disruption if compliant options are timely."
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
            "evidence": "Inventario de servicios, dependencias y pruebas aprobadas.",
            "example": "Un servicio digital queda inaccesible y varios equipos dependen de él.",
            "risk": "Una copia de datos no garantiza restaurar la función a tiempo.",
            "options": "Identificar dependencias y objetivos aprobados; comparar restauración y alternativa autorizada sin evadir controles.",
            "metric": "Tiempo de recuperación observado, pérdida admisible y tareas restablecidas.",
            "next": "Revisar pruebas con IT y Security, sin ensayar sistemas sin autorización.",
            "argument": "Recuperación validada de servicios críticos puede preservar continuidad; no sustituye controles de ciberseguridad."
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
            "evidence": "Service inventory, dependencies and approved tests.",
            "example": "A digital service becomes inaccessible and several teams depend on it.",
            "risk": "A data copy does not guarantee timely service recovery.",
            "options": "Identify dependencies and approved objectives; compare restoration and authorised fallback without bypassing controls.",
            "metric": "Observed recovery time, acceptable loss and restored tasks.",
            "next": "Review tests with IT and Security; do not test systems without authorisation.",
            "argument": "Validated recovery of critical services can preserve continuity; it does not replace cybersecurity controls."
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
            "evidence": "Definiciones, metadatos, linaje y conciliación.",
            "example": "Dos informes muestran cifras distintas para un indicador de continuidad.",
            "risk": "Una versión desactualizada puede inducir prioridades equivocadas.",
            "options": "Comparar definición, periodo, origen y transformaciones; reconciliar discrepancias antes de decidir.",
            "metric": "Diferencia entre fuentes, antigüedad y registros trazables.",
            "next": "Consultar al dueño del dato y no emitir conclusiones sin respaldo.",
            "argument": "Datos trazables y disponibles pueden mejorar decisiones bajo incertidumbre; no garantizan su acierto."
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
            "evidence": "Definitions, metadata, lineage and reconciliation.",
            "example": "Two reports show different values for a continuity indicator.",
            "risk": "An outdated version may lead to wrong priorities.",
            "options": "Compare definition, period, origin and transformations; reconcile discrepancies before deciding.",
            "metric": "Source differences, age and traceable records.",
            "next": "Consult the data owner and withhold unsupported conclusions.",
            "argument": "Traceable, available data may improve decisions under uncertainty; they do not guarantee correctness."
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
            "evidence": "Matriz de competencias, autorización y cobertura.",
            "example": "Una sola persona tiene competencia autorizada para una tarea crítica.",
            "risk": "Su ausencia puede interrumpir el trabajo aunque haya personal disponible.",
            "options": "Comparar formación cruzada, cobertura de turnos y transferencia supervisada según autorizaciones.",
            "metric": "Personas autorizadas por turno y tiempo hasta cobertura válida.",
            "next": "Acordar cobertura con People y responsable funcional.",
            "argument": "Cobertura de competencias puede mantener procesos durante ausencias o cambios."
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
            "evidence": "Competency matrix, authorisation and coverage.",
            "example": "Only one person has authorised competence for a critical task.",
            "risk": "Absence may interrupt work even when staff are available.",
            "options": "Compare cross-training, shift coverage and supervised transfer under authorisation rules.",
            "metric": "Authorised people per shift and time to valid coverage.",
            "next": "Agree coverage with People and the functional owner.",
            "argument": "Skill coverage can sustain processes during absences or changes."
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
            "evidence": "Inventario de fuentes vigentes y registro de traspaso.",
            "example": "Un cambio de equipo deja decisiones anteriores sin contexto ni propietario.",
            "risk": "El nuevo equipo puede repetir errores o no localizar información.",
            "options": "Inventariar fuentes vigentes y decisiones; comparar documentación, acompañamiento y verificación mediante tarea.",
            "metric": "Tiempo de localización y tareas con traspaso verificado.",
            "next": "Organizar traspaso con responsable del proceso sin duplicar repositorios.",
            "argument": "La transferencia reduce dependencia de conocimiento tácito cuando el sustituto puede ejecutar la función."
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
            "evidence": "Current source inventory and handover record.",
            "example": "A team change leaves prior decisions without context or owner.",
            "risk": "The new team may repeat errors or fail to locate information.",
            "options": "Inventory current sources and decisions; compare documentation, mentoring and task-based verification.",
            "metric": "Retrieval time and tasks with verified handover.",
            "next": "Organise handover with process owner without duplicating repositories.",
            "argument": "Transfer reduces reliance on tacit knowledge when a backup can perform the function."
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
            "evidence": "Evaluación de riesgos, límites y autorización de reanudación.",
            "example": "Una condición ambiental supera el límite de trabajo autorizado.",
            "risk": "Mantener producción no justifica superar límites seguros.",
            "options": "Comparar parada segura, reprogramación y alternativa autorizada; priorizar protección de personas.",
            "metric": "Actividad en condiciones seguras y desviaciones de límites.",
            "next": "Seguir instrucciones vigentes y escalar a HSE antes de reanudar.",
            "argument": "Una respuesta segura preserva capacidad sin trasladar el riesgo a las personas."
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
            "evidence": "Risk assessment, limits and restart authorisation.",
            "example": "An environmental condition exceeds the authorised work limit.",
            "risk": "Maintaining production does not justify exceeding safe limits.",
            "options": "Compare safe stop, rescheduling and authorised alternatives; prioritise people.",
            "metric": "Activity within safe conditions and limit deviations.",
            "next": "Follow current instructions and escalate to HSE before restarting.",
            "argument": "A safe response preserves capability without transferring risk to people."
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
            "evidence": "Registro de ejercicio, roles, observaciones y cierre de acciones.",
            "example": "Un ejercicio revela que dos equipos esperan instrucciones de la misma función.",
            "risk": "Una interfaz de comunicación ambigua retrasa la respuesta.",
            "options": "Revisar responsabilidades y canales aprobados; contrastar resultados del ejercicio con objetivos.",
            "metric": "Tiempo de aviso confirmado, tareas coordinadas y acciones cerradas.",
            "next": "Solicitar revisión de lecciones a responsables de emergencia.",
            "argument": "Preparación y recuperación ensayadas pueden limitar interrupciones; se mantienen los protocolos oficiales."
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
            "evidence": "Exercise record, roles, observations and action closure.",
            "example": "An exercise reveals two teams waiting for instructions from the same function.",
            "risk": "An unclear communication interface delays response.",
            "options": "Review approved responsibilities and channels; compare exercise results with objectives.",
            "metric": "Time to confirmed notification, coordinated tasks and closed actions.",
            "next": "Request emergency owners to review exercise lessons.",
            "argument": "Practised preparedness and recovery may limit disruption; official protocols remain in force."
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
            "evidence": "Balance de recursos, permisos, demanda y capacidad alternativa.",
            "example": "Una actividad de soporte depende de agua y tratamiento disponibles.",
            "risk": "La escasez puede interrumpir el servicio además del impacto ambiental.",
            "options": "Mapear demanda y dependencia; comparar reducción, reutilización autorizada y contingencia respetando permisos.",
            "metric": "Consumo por unidad conforme, cobertura y servicio mantenido bajo escenario.",
            "next": "Revisar opciones con Medio Ambiente y propietario del proceso.",
            "argument": "Reducir una dependencia ambiental puede proteger continuidad; un beneficio ambiental aislado no prueba resiliencia."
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
            "evidence": "Resource balance, permits, demand and alternative capacity.",
            "example": "A support activity depends on available water and treatment.",
            "risk": "Scarcity may interrupt service in addition to environmental impacts.",
            "options": "Map demand and dependency; compare reduction, authorised reuse and fallback within permits.",
            "metric": "Consumption per conforming unit, coverage and service maintained under scenario.",
            "next": "Review options with Environment and process owner.",
            "argument": "Reducing an environmental dependency can protect continuity; an isolated environmental benefit does not prove resilience."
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
            "evidence": "Referencia, cálculo, fuentes, supuestos y revisión del mensaje.",
            "example": "Un equipo quiere afirmar que circularidad mejora la resiliencia.",
            "risk": "Menos material virgen no implica automáticamente menor exposición.",
            "options": "Identificar mecanismo: menor demanda crítica, alternativa independiente o recuperación más rápida; comparar referencia equivalente.",
            "metric": "Indicador de dependencia o recuperación, incertidumbre y nivel de evidencia.",
            "next": "Comunicar como hipótesis hasta contar con evidencia y revisión autorizada.",
            "argument": "Una narrativa basada en evidencia apoya decisiones; comunicar no reduce por sí solo vulnerabilidades."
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
            "evidence": "Baseline, calculation, sources, assumptions and message review.",
            "example": "A team wants to claim circularity improves resilience.",
            "risk": "Less virgin material does not automatically reduce disruption exposure.",
            "options": "Identify mechanism: lower critical demand, independent alternative or faster recovery; compare equivalent baseline.",
            "metric": "Dependency or recovery indicator, uncertainty and evidence level.",
            "next": "Communicate as hypothesis until evidence and authorised review exist.",
            "argument": "An evidence-based narrative supports decisions; communication alone does not reduce vulnerabilities."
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
            "evidence": "Registros de tiempos, causas de retorno y prueba controlada.",
            "example": "Un flujo de aprobación acumula espera pese a revisiones breves.",
            "risk": "La causa puede ser la interfaz y no el esfuerzo de revisión.",
            "options": "Separar trabajo y espera por etapa; comparar simplificación, capacidad y reducción de retrabajo sin suprimir controles.",
            "metric": "Ciclo, espera, devolución y recuperación tras ausencia.",
            "next": "Proponer una prueba controlada al dueño del proceso.",
            "argument": "Reducir puntos únicos de fallo puede mejorar recuperación si se valida la mejora."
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
            "evidence": "Timing records, return causes and controlled test.",
            "example": "An approval flow accumulates waiting despite brief reviews.",
            "risk": "The interface rather than review effort may be the cause.",
            "options": "Separate work and waiting by stage; compare simplification, capacity and rework reduction without dropping controls.",
            "metric": "Cycle time, waiting, returns and recovery after absence.",
            "next": "Propose a controlled test to the process owner.",
            "argument": "Reducing single points of failure can improve recovery if the improvement is validated."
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
            "evidence": "Entregables, devoluciones y acuerdo de interfaz.",
            "example": "Un receptor no puede utilizar una entrega sin aclaraciones.",
            "risk": "Retrabajo y devoluciones generan dependencia de personas concretas.",
            "options": "Definir criterios de entrada, responsable y escalación; comparar traspaso normalizado con actual.",
            "metric": "Aceptación a la primera, tiempo de aclaración y retrasos.",
            "next": "Acordar criterio de aceptación con ambos equipos.",
            "argument": "Interfaces claras y respaldo pueden prevenir interrupciones por dependencia organizativa."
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
            "evidence": "Deliverables, returns and interface agreement.",
            "example": "A receiving team cannot use a handover without clarification.",
            "risk": "Rework and returns create dependence on particular people.",
            "options": "Define entry criteria, owner and escalation; compare standardised handover with current practice.",
            "metric": "First-pass acceptance, clarification time and delays.",
            "next": "Agree acceptance criteria with both teams.",
            "argument": "Clear interfaces and backup can prevent disruption from organisational dependency."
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
            "evidence": "Datos de servicio, escenarios, supuestos y mensaje autorizado.",
            "example": "Un cliente pregunta si una medida garantizará continuidad.",
            "risk": "Prometer sin datos de recuperación genera compromiso no respaldado.",
            "options": "Comparar capacidad actual, alternativas y límites; separar objetivo, resultado observado y compromiso contractual.",
            "metric": "Disponibilidad observada, recuperación e incertidumbre.",
            "next": "Preparar explicación condicionada y obtener revisión autorizada.",
            "argument": "Una propuesta fundamentada puede clarificar opciones de continuidad, sin prometer resultados no demostrados."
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
            "evidence": "Service data, scenarios, assumptions and authorised message.",
            "example": "A customer asks if a measure will guarantee continuity.",
            "risk": "Promising without recovery data creates unsupported commitments.",
            "options": "Compare current capability, options and limits; distinguish target, observation and contractual commitment.",
            "metric": "Observed availability, recovery and uncertainty.",
            "next": "Prepare a conditional explanation and obtain authorised review.",
            "argument": "A supported proposition may clarify continuity options without promising unproven outcomes."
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
            "evidence": "Registro de incidencias, acuerdos y tiempos de recuperación.",
            "example": "Dos incidencias tienen igual antigüedad pero consecuencias distintas.",
            "risk": "Atender solo por orden de llegada puede prolongar pérdida crítica.",
            "options": "Comparar criticidad, dependencias, capacidad de respuesta y opciones dentro de acuerdos vigentes.",
            "metric": "Restauración conforme, servicio afectado y escalaciones justificadas.",
            "next": "Alinear prioridades con Customer Support y propietario del servicio.",
            "argument": "Una respuesta coordinada puede limitar pérdida de servicio si los recursos están disponibles."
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
            "evidence": "Incident records, agreements and recovery times.",
            "example": "Two incidents have equal age but different consequences.",
            "risk": "Arrival order alone may prolong critical loss.",
            "options": "Compare criticality, dependencies, response capacity and options within current agreements.",
            "metric": "Conforming restoration, affected service and justified escalations.",
            "next": "Align priorities with Customer Support and service owner.",
            "argument": "Coordinated response can limit service loss if resources are available."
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
            "evidence": "Registro de riesgos, escenarios y evidencia de controles.",
            "example": "Un registro mezcla interrupciones menores y pérdida de función sin sustituto.",
            "risk": "Una puntuación agregada puede ocultar una dependencia crítica.",
            "options": "Relacionar función, amenaza, exposición, controles y recuperación; comparar escenarios coherentes.",
            "metric": "Consecuencia sobre servicio, recuperación y controles comprobados.",
            "next": "Revisar riesgo residual con propietario; una escala no constituye aprobación.",
            "argument": "Priorizar dependencias críticas permite orientar recursos hacia capacidades que requieren protección."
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
            "evidence": "Risk register, scenarios and control evidence.",
            "example": "A register mixes minor interruptions and loss of a function without substitute.",
            "risk": "An aggregate score may conceal a critical dependency.",
            "options": "Link function, threat, exposure, controls and recovery; compare consistent scenarios.",
            "metric": "Service consequence, recovery and verified controls.",
            "next": "Review residual risk with owner; a scale is not approval.",
            "argument": "Prioritising critical dependencies directs resources toward capabilities needing protection."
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
            "evidence": "Plan vigente, ejercicio, criterios y cierre de acciones.",
            "example": "Existe un plan de contingencia en papel pero no se ha probado.",
            "risk": "El documento no demuestra recuperación real.",
            "options": "Definir función, objetivo y criterios; acordar un ejercicio seguro y autorizado y contrastar resultados.",
            "metric": "Recuperación observada, tareas restauradas y acciones pendientes.",
            "next": "Solicitar al dueño del plan revisar y repetir los puntos fallidos.",
            "argument": "Una contingencia probada puede reducir incertidumbre sobre la recuperación; un plan documental no basta."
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
            "evidence": "Current plan, exercise, criteria and action closure.",
            "example": "A contingency plan exists on paper but has not been tested.",
            "risk": "The document does not establish actual recovery.",
            "options": "Define function, objective and criteria; agree a safe authorised exercise and compare results.",
            "metric": "Observed recovery, restored tasks and outstanding actions.",
            "next": "Ask plan owner to review and retest failed points.",
            "argument": "A tested contingency may reduce recovery uncertainty; a document alone is insufficient."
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
            "evidence": "Mecanismo biológico, hipótesis, criterios de ensayo y madurez.",
            "example": "Una idea bioinspirada promete reducir dependencia de un tratamiento superficial.",
            "risk": "Una analogía natural no acredita rendimiento ni conformidad.",
            "options": "Traducir función biológica a hipótesis de ingeniería; comparar referencia y definir ensayos de rendimiento y durabilidad.",
            "metric": "Prestación medida, durabilidad y recursos frente a referencia.",
            "next": "Proponer prueba conceptual a Innovación e Ingeniería, no sustitución aprobada.",
            "argument": "Una alternativa tecnológica puede preservar opciones si resulta viable, disponible y validada."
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
            "evidence": "Biological mechanism, hypothesis, test criteria and maturity.",
            "example": "A bio-inspired concept promises lower dependence on a surface treatment.",
            "risk": "A natural analogy does not establish performance or conformity.",
            "options": "Translate biological function into an engineering hypothesis; compare baseline and define performance and durability tests.",
            "metric": "Measured performance, durability and resources versus baseline.",
            "next": "Propose a conceptual test to Innovation and Engineering, not approved substitution.",
            "argument": "An alternative technology can preserve options if viable, available and validated."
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
            "evidence": "Proyecciones con horizonte y fuente, referencia, requisitos y ensayos.",
            "example": "Un producto de vida larga afronta calor y polvo distintos de su referencia de diseño.",
            "risk": "La exposición futura puede superar condiciones evaluadas; una proyección no es requisito aprobado.",
            "options": "Comparar exposición prevista con límites de uso y ensayo; identificar función vulnerable y opciones sin modificar requisitos unilateralmente.",
            "metric": "Margen frente a límite verificado, brechas de ensayo y eficacia bajo escenario.",
            "next": "Solicitar revisión de requisitos y evidencia a autoridad de diseño o soporte.",
            "argument": "Adaptar requisitos puede preservar capacidad futura cuando se demuestra la adecuación técnica."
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
            "evidence": "Projections with horizon and source, baseline, requirements and tests.",
            "example": "A long-life product faces heat and dust outside its design baseline.",
            "risk": "Future exposure may exceed assessed conditions; a projection is not an approved requirement.",
            "options": "Compare projected exposure with operating and test limits; identify vulnerable function and options without unilaterally changing requirements.",
            "metric": "Margin versus verified limit, test gaps and effectiveness under scenario.",
            "next": "Request requirements and evidence review from design or support authority.",
            "argument": "Adapting requirements can preserve future capability when technical suitability is demonstrated."
          },
          "resource": "product-climate-resilience",
          "ref": "climate",
          "keywords": "clima calor polvo adaptación climate"
        }
      ]
    }
  ]
};
