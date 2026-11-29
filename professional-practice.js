/* Activity-specific workplace guidance and curated interactive resource links. */
(function(root,factory){const data=factory();if(typeof module==="object"&&module.exports)module.exports=data;else root.SNProfessionalPractice=data;})(typeof globalThis!=="undefined"?globalThis:this,()=>({
  "supplier": {
    "es": "Cruza los hallazgos EcoVadis con la criticidad de cada familia de compra. Prioriza los que puedan detener una entrega, pide prueba de la acción correctora y comprueba si la alternativa comparte origen. Lleva a la revisión una propuesta de seguimiento por riesgo, no por puntuación.",
    "en": "Cross-reference EcoVadis findings with purchasing-family criticality. Prioritise findings that could stop delivery, request corrective-action proof and check shared origin. Take risk-based follow-up proposals to the review rather than relying on scores.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Comprueba dependencia de subproveedores y cualificación en las misiones de materiales",
        "en": "Check sub-tier dependency and qualification in materials missions"
      },
      {
        "id": "ethical-armor",
        "es": "Practica diligencia debida si el proveedor pertenece a la cadena mineral.",
        "en": "Practise due diligence if the supplier is in a mineral supply chain."
      }
    ]
  },
  "materials": {
    "es": "En una dependencia de titanio, distingue distribuidor, fabricante y origen metalúrgico. Calcula la brecha entre stock útil y reposición, compara una segunda fuente y el rediseño, e incluye cualificación y capacidad antes de recomendar una alternativa.",
    "en": "For titanium dependency, distinguish distributor, manufacturer and metallurgical origin. Calculate the gap between usable stock and replenishment, compare a second source and redesign, including qualification and capacity before recommending an option.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica trazabilidad y dependencia de materiales críticos",
        "en": "Practise critical-material traceability and dependency"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: contrasta disponibilidad de sustitución y reparación cualificada.",
        "en": "Eurodrone case: compare replacement availability and qualified repair."
      }
    ]
  },
  "design": {
    "es": "En tu próxima revisión de diseño, compara dos arquitecturas a igual función: materiales, masa, consumo, reparación, vida útil y fin de vida. Identifica qué vulnerabilidad cambia y qué requisito podría empeorar. Presenta una matriz de compromisos y una propuesta de ensayo.",
    "en": "At your next design review, compare two architectures at equal function: materials, mass, demand, repair, service life and end of life. Identify which vulnerability changes and which requirement might worsen. Present a trade-off matrix and proposed test.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica ecodiseño y dependencia material",
        "en": "Practise eco-design and material dependency"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: compara alternativas de diseño y recuperación de un subsistema ficticio.",
        "en": "Eurodrone case: compare design-related alternatives and recovery of a fictional subsystem."
      }
    ]
  },
  "obsolescence": {
    "es": "Cruza el aviso de fin de fabricación con la fecha de soporte comprometida y el stock utilizable. Estima cuándo se agotaría, compara última compra y actualización de interfaz, y prepara una decisión con plazo de aprobación y riesgo residual.",
    "en": "Compare the end-of-production notice with committed support end date and usable stock. Estimate depletion, compare last-time buy and interface upgrade, and prepare a decision including approval lead time and residual risk.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de disponibilidad ante dependencias de repuestos",
        "en": "Practise availability decisions under spare dependencies"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone como analogía de sustitución frente a recuperación, no herramienta de previsión de obsolescencia.",
        "en": "Eurodrone as an analogy for replacement versus recovery, not an obsolescence forecasting tool."
      }
    ]
  },
  "repair": {
    "es": "Pide tiempos completos hasta liberación, no solo tiempo de taller. Incluye espera de pieza, probabilidad de reparación fallida y contingencia. Compara las tres rutas en una tabla de plazo, coste y requisitos antes de consultar al responsable de mantenimiento.",
    "en": "Request total time to release, not just workshop time. Include waiting for parts, failure probability and fallback. Compare the three routes by lead time, cost and requirements before consulting maintenance ownership.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: compara sustitución, reparación y estrategia combinada",
        "en": "Eurodrone case: compare replacement, repair and combined strategy"
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica disponibilidad bajo restricciones",
        "en": "Practise readiness under constraints"
      },
      {
        "id": "tassg-composite-guardian",
        "es": "Si el caso afecta a composites, practica decisiones de reparación.",
        "en": "If composites are involved, practise repair decisions."
      }
    ]
  },
  "queue": {
    "es": "Separa el tiempo de diagnóstico, espera de repuesto, intervención y liberación por orden. Identifica el tramo dominante y compara eliminar la causa de espera frente a añadir capacidad; comprueba que no se desplaza la cola a Calidad.",
    "en": "Separate diagnosis, waiting for parts, intervention and release time by order. Identify the dominant stage and compare removing its cause with adding capacity; check the queue is not shifted to Quality.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica recuperación y decisiones de disponibilidad",
        "en": "Practise recovery and readiness decisions"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: contrasta plazos completos de las alternativas.",
        "en": "Eurodrone case: compare total lead times of alternatives."
      }
    ]
  },
  "energy": {
    "es": "Construye una tabla de cargas esenciales con potencia, duración mínima y respaldo disponible. Calcula autonomía por escenario y solicita una prueba autorizada que confirme el servicio mantenido, no únicamente que arranca el generador.",
    "en": "Build an essential-load table with power, minimum duration and available backup. Calculate scenario autonomy and request an authorised test confirming service retained, not merely generator start.",
    "apps": [
      {
        "id": "mission-energy",
        "es": "Practica asignación de energía y continuidad durante interrupciones.",
        "en": "Practise energy allocation and continuity during disruptions."
      }
    ]
  },
  "facilities": {
    "es": "Selecciona una función del centro expuesta a calor o inundación. Cruza proyección y registros con límites, demanda y recuperación; compara reducción de exposición, capacidad de respaldo y reprogramación. Propón una medida con criterio de aceptación.",
    "en": "Select a site function exposed to heat or flooding. Compare projections and records with limits, demand and recovery; compare exposure reduction, backup and rescheduling. Propose a measure with acceptance criteria.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso de calor extremo en soporte en tierra",
        "en": "Ground-support extreme-heat case"
      },
      {
        "id": "mission-energy",
        "es": "Practica continuidad cuando el calor restringe energía.",
        "en": "Practise continuity when heat constrains energy."
      }
    ]
  },
  "capacity": {
    "es": "Haz un mapa de operaciones que dependen del activo. Identifica capacidad alternativa ya cualificada y su carga real; estima el atraso y la fecha de recuperación para cada opción antes de escalar una decisión.",
    "en": "Map operations dependent on the asset. Identify already-qualified alternative capacity and actual workload; estimate backlog and recovery date for each option before escalating a decision.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica priorización de capacidad y recuperación en incidentes ficticios.",
        "en": "Practise capacity prioritisation and recovery in fictional incidents."
      }
    ]
  },
  "process": {
    "es": "Antes de aprobar el cambio, compara consumibles, fuentes, parámetros y rendimiento a igual pieza conforme. Si baja el consumo pero aparece un proveedor único, plantea una transición con stock y alternativa cualificada.",
    "en": "Before approving the change, compare consumables, sources, parameters and yield per conforming part. If consumption falls but a single supplier appears, propose a transition with stock and qualified fallback.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica los compromisos entre alternativas materiales y cualificación",
        "en": "Practise material alternatives and qualification trade-offs"
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Contrasta consecuencias sobre continuidad.",
        "en": "Compare continuity consequences."
      }
    ]
  },
  "nc": {
    "es": "Agrupa no conformidades por mecanismo y exposición, no por número bruto. Identifica la causa que bloquea capacidad y compara contención temporal y solución definitiva; revisa recurrencia tras el cambio.",
    "en": "Group nonconformities by mechanism and exposure, not raw count. Identify the capacity-blocking cause and compare temporary containment and permanent resolution; review recurrence after change.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica efectos de decisiones de calidad sobre disponibilidad, no una auditoría real.",
        "en": "Practise the effect of quality decisions on readiness, not an actual audit."
      }
    ]
  },
  "qualification": {
    "es": "Prepara una matriz requisito–evidencia–estado de aprobación para cada fuente alternativa. Distingue disponibilidad comercial de uso autorizado; incorpora tiempo de ensayos y liberación al plazo de recuperación.",
    "en": "Prepare a requirement–evidence–approval matrix for each alternative source. Distinguish commercial availability from authorised use; include test and release time in recovery lead time.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica decisiones de cualificación y suministro alternativo.",
        "en": "Practise qualification and alternative sourcing decisions."
      }
    ]
  },
  "schedule": {
    "es": "Sitúa la dependencia en la ruta crítica y calcula la holgura disponible. Compara reordenación autorizada, ruta alternativa y recuperación; entrega al responsable del hito la fecha estimada y la condición que debe cumplirse.",
    "en": "Place the dependency on the critical path and calculate available float. Compare authorised resequencing, alternative route and recovery; give the milestone owner an estimated date and required condition.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de recuperación frente a restricciones",
        "en": "Practise recovery decisions under constraints"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone para contrastar cumplimiento de plazo.",
        "en": "Eurodrone case to compare deadline attainment."
      }
    ]
  },
  "tradeoff": {
    "es": "Define la misma función y plazo para todas las opciones. Compara coste incremental, probabilidad de cumplir y tiempo esperado; varía los supuestos de mayor incertidumbre y explica qué prima de coste está justificada y bajo qué condiciones.",
    "en": "Define the same function and deadline for all options. Compare incremental cost, deadline attainment and expected time; vary the most uncertain assumptions and explain what cost premium is justified and under what conditions.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Cuestionar compara alternativas y costes",
        "en": "In Challenge compare alternatives and costs"
      }
    ]
  },
  "stock": {
    "es": "Excluye piezas bloqueadas o caducadas, calcula semanas de cobertura y contrástalas con reposición conforme. Si hay brecha, compara stock adicional, reducción de demanda autorizada o ruta independiente y cuantifica la exposición residual.",
    "en": "Exclude blocked or expired parts, calculate coverage weeks and compare with conforming replenishment. If a gap exists, compare buffer, authorised demand reduction or independent route and quantify residual exposure.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica dependencia de material y suministro",
        "en": "Practise material dependency and supply"
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica disponibilidad de repuestos bajo restricciones.",
        "en": "Practise spare availability under constraints."
      }
    ]
  },
  "fuel": {
    "es": "Compara demanda equivalente, reservas utilizables y fuentes independientes autorizadas. Revisa compatibilidad y capacidad real de entrega; distingue seguridad de suministro y reducción de emisiones. Presenta una contingencia y el plazo de cobertura.",
    "en": "Compare equivalent demand, usable reserves and authorised independent sources. Check compatibility and actual delivery capacity; distinguish supply security from emissions reduction. Present fallback and coverage lead time.",
    "apps": [
      {
        "id": "fuel-sovereignty",
        "es": "Practica gestión de reservas y vías de suministro en seis crisis",
        "en": "Practise reserve and supply-path management in six crises"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso SAF: compara contrato actual y suministro alternativo.",
        "en": "SAF case: compare current contract and alternative supply."
      }
    ]
  },
  "investment": {
    "es": "Compara inversión y costes recurrentes con pérdida de servicio bajo escenarios equivalentes. Calcula sensibilidad a frecuencia, duración y coste de interrupción; presenta el rango de beneficio, no un retorno garantizado.",
    "en": "Compare investment and recurring cost with service loss in equivalent scenarios. Test sensitivity to disruption frequency, duration and cost; present benefit ranges, not guaranteed returns.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica comparación de coste y disponibilidad con supuestos explícitos.",
        "en": "Practise cost and availability comparison with explicit assumptions."
      }
    ]
  },
  "budget": {
    "es": "Clasifica las partidas por obligación, criticidad y reversibilidad. Para cada recorte identifica función afectada, tiempo hasta alternativa y riesgo residual; lleva dos escenarios de presupuesto con consecuencias comparables.",
    "en": "Classify budget lines by obligation, criticality and reversibility. For each cut identify affected function, time to alternative and residual risk; take two budget scenarios with comparable consequences.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Usa la comparación de costes de un caso ficticio como práctica, no como herramienta de presupuesto.",
        "en": "Use cost comparison in a fictional case as practice, not as a budgeting tool."
      }
    ]
  },
  "terms": {
    "es": "Antes de negociar, relaciona cada obligación de continuidad con una capacidad verificable: aviso, recuperación, sustitución y pruebas. Señala cláusulas sin evidencia de capacidad y eleva propuestas a Contracts y al propietario técnico.",
    "en": "Before negotiation, link each continuity obligation to verifiable capability: notification, recovery, substitution and tests. Flag clauses lacking capacity evidence and refer proposals to Contracts and technical owners.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Explora cómo las decisiones de distintas funciones afectan a la disponibilidad.",
        "en": "Explore how cross-functional decisions affect readiness.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica cómo relacionar alternativas, plazo y evidencia antes de formular compromisos.",
        "en": "Practise connecting options, deadlines and evidence before making commitments.",
        "general": true
      }
    ]
  },
  "compliance": {
    "es": "Cruza el inventario de usos con el requisito y fecha aplicables. Separa usos esenciales y posibles alternativas; comprueba si el tiempo de cualificación supera el plazo legal y escala esa brecha sin asumir exenciones.",
    "en": "Compare use inventory with applicable requirements and dates. Separate essential uses and possible alternatives; check whether qualification exceeds the legal deadline and escalate the gap without assuming exemptions.",
    "apps": [
      {
        "id": "reach-compliance-challenge",
        "es": "Practica identificación de obligaciones y evidencia REACH en escenarios.",
        "en": "Practise identifying REACH obligations and evidence in scenarios."
      }
    ]
  },
  "system": {
    "es": "Mapea servicio, procesos dependientes y objetivo autorizado de recuperación. Pide resultados de pruebas de restauración y confirma qué funciones se recuperan realmente. Documenta la alternativa permitida y la escalación a IT y Security.",
    "en": "Map service, dependent processes and authorised recovery target. Request restoration test results and confirm which functions actually recover. Document permitted fallback and escalation to IT and Security.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Entrena la priorización de funciones y recuperación ante restricciones.",
        "en": "Practise prioritising functions and recovery under constraints.",
        "general": true
      },
      {
        "id": "sustainability-control-room",
        "es": "Practica decisiones interdependientes bajo presión, como analogía de continuidad.",
        "en": "Practise interconnected decisions under pressure as a continuity analogy.",
        "general": true
      }
    ]
  },
  "data": {
    "es": "Ante cifras contradictorias, compara unidad, periodo, fuente, versión y transformación. Reconcilia con el propietario antes de usar el dato y señala qué conclusión cambia si la incertidumbre es material.",
    "en": "When figures conflict, compare unit, period, source, version and transformation. Reconcile with the owner before using data and flag which conclusion changes if uncertainty is material.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Comprobar, revisa supuestos y evidencias de un caso ficticio.",
        "en": "In Validate, review assumptions and evidence in a fictional case.",
        "general": true
      },
      {
        "id": "year-15-challenge",
        "es": "Practica distinguir una afirmación respaldada de una conclusión sin evidencia.",
        "en": "Practise distinguishing supported claims from unsupported conclusions.",
        "general": true
      }
    ]
  },
  "skills": {
    "es": "Identifica tareas que solo ejecuta una persona autorizada y cuándo la ausencia bloquearía el flujo. Acordad formación cruzada y comprobación práctica; mide cobertura real por turno, no número de cursos completados.",
    "en": "Identify tasks only one authorised person performs and when absence would block flow. Agree cross-training and practical verification; measure actual shift coverage, not courses completed.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Observa cómo la coordinación entre perfiles afecta a la disponibilidad.",
        "en": "Observe how coordination across roles affects readiness.",
        "general": true
      },
      {
        "id": "sustainability-systems-escape-room",
        "es": "Practica colaboración y resolución de retos interdependientes.",
        "en": "Practise collaboration and solving interconnected challenges.",
        "general": true
      }
    ]
  },
  "knowledge": {
    "es": "Para cada traspaso identifica decisiones vigentes, fuente oficial, propietario y tarea que el receptor deberá ejecutar. Verifica que pueda localizar la información y realizar una tarea supervisada sin depender del anterior titular.",
    "en": "For each handover identify current decisions, official source, owner and task the recipient must perform. Verify they can locate information and complete a supervised task without relying on the previous owner.",
    "apps": [
      {
        "id": "sustainability-systems-escape-room",
        "es": "Practica compartir pistas y coordinar conocimiento para resolver un reto común.",
        "en": "Practise sharing clues and coordinating knowledge to solve a common challenge.",
        "general": true
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Explora las consecuencias de las decisiones entre funciones.",
        "en": "Explore consequences of decisions across functions.",
        "general": true
      }
    ]
  },
  "safety": {
    "es": "Identifica límite autorizado, función afectada y condiciones de parada. Acordad con HSE qué alternativa permite mantener servicio sin exposición insegura; nunca uses continuidad como motivo para ignorar límites.",
    "en": "Identify authorised limit, affected function and stop conditions. Agree with HSE which alternative preserves service without unsafe exposure; never use continuity to ignore limits.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de continuidad considerando restricciones operativas.",
        "en": "Practise continuity decisions under operational constraints.",
        "general": true
      },
      {
        "id": "sustainability-control-room",
        "es": "Explora compromisos bajo presión sin sustituir las instrucciones de seguridad.",
        "en": "Explore trade-offs under pressure without replacing safety instructions.",
        "general": true
      }
    ]
  },
  "incident": {
    "es": "Revisa el último ejercicio y detecta puntos de espera, interfaces sin responsable y fallos de comunicación. Propón repetir los controles que fallaron con criterios observables y un propietario de cada acción.",
    "en": "Review the last exercise and identify waits, unowned interfaces and communication failures. Propose retesting failed controls against observable criteria with an owner for each action.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica priorizar respuestas y recuperar disponibilidad ante incidentes ficticios.",
        "en": "Practise prioritising responses and restoring readiness in fictional incidents.",
        "general": true
      },
      {
        "id": "sustainability-control-room",
        "es": "Entrena decisiones coordinadas bajo presión.",
        "en": "Practise coordinated decisions under pressure.",
        "general": true
      }
    ]
  },
  "environment": {
    "es": "Selecciona un recurso ambiental del que dependa un proceso y cuantifica demanda y disponibilidad mínima. Compara prevención, reducción y respaldo autorizado; mide tanto impacto ambiental como servicio que se mantiene.",
    "en": "Select an environmental resource a process depends on and quantify demand and minimum availability. Compare prevention, reduction and authorised fallback; measure environmental impact and service retained separately.",
    "apps": [
      {
        "id": "sustainability-control-room",
        "es": "Practica decisiones ambientales interdependientes bajo presión como analogía, no evaluación de tu centro.",
        "en": "Practise interconnected environmental decisions under pressure as an analogy, not a site assessment."
      }
    ]
  },
  "claims": {
    "es": "Escribe la afirmación como cadena actividad–vulnerabilidad–mecanismo–indicador–evidencia. Comprueba que la referencia sea equivalente y distingue resultado observado de beneficio potencial; retira cualquier promesa que no puedas respaldar.",
    "en": "Write the claim as activity–vulnerability–mechanism–metric–evidence. Check the baseline is equivalent and distinguish observed result from potential benefit; remove unsupported promises.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Comprobar y Traducir practica evidencias y narrativa por audiencia",
        "en": "In Validate and Translate practise evidence and audience-specific narrative"
      },
      {
        "id": "year-15-challenge",
        "es": "Practica justificar conservación con evidencia.",
        "en": "Practise evidence-based retention claims."
      }
    ]
  },
  "bottleneck": {
    "es": "Mide trabajo y espera por etapa, localiza el punto que limita capacidad y prueba una mejora con su propietario. Compara antes y después, incluida una ausencia simulada, sin eliminar controles obligatorios.",
    "en": "Measure work and wait time by stage, identify the capacity-limiting point and test an improvement with its owner. Compare before and after, including simulated absence, without removing mandatory controls.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Observa el efecto de las dependencias sobre la recuperación del servicio.",
        "en": "Observe the effect of dependencies on service recovery.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Compara plazos y alternativas de recuperación en un caso didáctico.",
        "en": "Compare lead times and recovery options in an educational case.",
        "general": true
      }
    ]
  },
  "handoff": {
    "es": "Toma una entrega devuelta, identifica la información que faltaba y define criterio de aceptación, propietario y escalación con el receptor. Verifica aceptación a la primera y tiempo de aclaración tras el cambio.",
    "en": "Take a returned handoff, identify missing information and define acceptance criteria, owner and escalation with the recipient. Verify first-pass acceptance and clarification time after change.",
    "apps": [
      {
        "id": "sustainability-systems-escape-room",
        "es": "Entrena la colaboración entre participantes en retos conectados.",
        "en": "Practise participant collaboration on connected challenges.",
        "general": true
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Observa las consecuencias de decisiones transversales sobre disponibilidad.",
        "en": "Observe cross-functional decision consequences for readiness.",
        "general": true
      }
    ]
  },
  "customerpromise": {
    "es": "Transforma la petición de cliente en función, escenario y plazo. Separa prestaciones demostradas, hipótesis y compromisos; entrega una propuesta con indicador, evidencia y validación contractual pendiente cuando corresponda.",
    "en": "Translate customer need into function, scenario and deadline. Separate demonstrated performance, hypotheses and commitments; deliver a proposal with metric, evidence and pending contractual validation where applicable.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Traducir revisa cómo cambia el mensaje para cliente sin cambiar la evidencia.",
        "en": "In Translate see how the customer message changes without changing the evidence."
      }
    ]
  },
  "service": {
    "es": "Ordena incidencias por función afectada, consecuencia y alternativas disponibles. Compara capacidad y plazo de restauración, acuerda prioridad con el dueño del servicio y comprueba recuperación conforme.",
    "en": "Rank incidents by affected function, consequence and available alternatives. Compare capacity and restoration time, agree priority with service owner and verify conforming recovery.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de priorización y recuperación del servicio.",
        "en": "Practise service prioritisation and recovery decisions."
      }
    ]
  },
  "riskmap": {
    "es": "Para cada riesgo escribe función afectada, amenaza, dependencia, consecuencia, control y tiempo de recuperación. Prioriza por efecto sobre capacidad y evidencia de controles; no por una puntuación agregada aislada.",
    "en": "For each risk record affected function, threat, dependency, consequence, control and recovery time. Prioritise by capability effect and control evidence, not an isolated aggregate score.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Investigar identifica vulnerabilidad y en Comprobar revisa evidencia del caso ficticio.",
        "en": "In Investigate identify vulnerability and in Validate review fictional case evidence."
      }
    ]
  },
  "exercise": {
    "es": "Define qué servicio debe recuperarse, plazo y criterio observable. Con autorización del propietario, revisa un ejercicio, registra desviaciones y programa repetición de controles fallidos; el documento del plan no basta.",
    "en": "Define service to recover, deadline and observable criterion. With owner authorisation, review an exercise, record deviations and plan retesting of failed controls; the plan document alone is insufficient.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica recuperación y priorización de funciones en escenarios ficticios.",
        "en": "Practise recovery and function prioritisation in fictional scenarios.",
        "general": true
      },
      {
        "id": "mission-energy",
        "es": "Explora continuidad de servicios durante una restricción energética.",
        "en": "Explore service continuity during energy constraints.",
        "general": true
      }
    ]
  },
  "technology": {
    "es": "Formula un problema funcional y una dependencia concreta, busca un mecanismo natural análogo y tradúcelo a una hipótesis medible. Compara con referencia y define prueba y criterio de descarte antes de escalar el concepto.",
    "en": "Frame a functional problem and specific dependency, find an analogous natural mechanism and translate it into a measurable hypothesis. Compare with baseline and define test and rejection criterion before escalating the concept.",
    "apps": [
      {
        "id": "bio-inspired-innovation-lab",
        "es": "Practica el recorrido problema–modelo biológico–concepto–validación.",
        "en": "Practise the problem–biological model–concept–validation workflow."
      }
    ]
  },
  "climatedesign": {
    "es": "Define horizonte, sistema y amenaza climática. Cruza condiciones proyectadas con envolvente y evidencia de ensayo; identifica brechas, compara medidas y solicita revisión técnica sin convertir una proyección en requisito aprobado.",
    "en": "Define horizon, system and climate hazard. Compare projected conditions with envelope and test evidence; identify gaps, compare measures and request technical review without turning a projection into an approved requirement.",
    "apps": [
      {
        "id": "product-climate-resilience",
        "es": "Practica misiones y laboratorios de adaptación del producto",
        "en": "Practise product adaptation missions and labs"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Resiliencia climática del producto.",
        "en": "Product climate resilience case."
      }
    ]
  },
  "activity-sourcing": {
    "es": "Dibuja las rutas hasta fabricante y transformación; dos distribuidores de una misma planta cuentan como dependencia común. Compara demanda cubierta, plazo de cualificación y capacidad efectiva, y lleva una propuesta de diversificación a Compras y Calidad.",
    "en": "Draw routes back to manufacturer and processor; two distributors of one plant count as a shared dependency. Compare demand covered, qualification lead time and effective capacity, and take a diversification proposal to Procurement and Quality.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica trazabilidad y segunda fuente cualificada.",
        "en": "Practise traceability and qualified second sourcing."
      }
    ]
  },
  "activity-criteria": {
    "es": "Convierte requisitos de licitación en preguntas con evidencia exigida y criterio de aceptación. Distingue requisitos excluyentes de riesgos que admiten mitigación; prioriza según criticidad y valida con Legal y Calidad.",
    "en": "Turn tender requirements into questions with requested evidence and acceptance criteria. Distinguish mandatory exclusion criteria from mitigable risks; prioritise by criticality and validate with Legal and Quality.",
    "apps": [
      {
        "id": "ethical-armor",
        "es": "Si la licitación es de minerales, practica decisiones de diligencia debida",
        "en": "For mineral tenders, practise due-diligence decisions"
      }
    ]
  },
  "activity-corrective": {
    "es": "Para cada hallazgo material vincula causa, posible efecto en suministro, acción, fecha y prueba de eficacia. Si la acción vence antes de una entrega crítica, escala el riesgo y define una alternativa con propietario.",
    "en": "For each material finding link cause, potential supply effect, action, date and effectiveness proof. If action timing threatens critical delivery, escalate risk and define an alternative with an owner.",
    "apps": [
      {
        "id": "ethical-armor",
        "es": "Para proveedores minerales, practica revisión de evidencia y diligencia debida.",
        "en": "For mineral suppliers, practise evidence review and due diligence."
      }
    ]
  },
  "activity-scope3supplier": {
    "es": "Elige una familia de compra y una unidad comparable. Distingue factores genéricos y datos primarios; cruza intensidad y dependencias energéticas con riesgo de interrupción. Solicita evidencia adicional solo donde cambie una decisión.",
    "en": "Choose a purchasing family and comparable unit. Distinguish generic factors and primary data; connect intensity and energy dependency with disruption risk. Request additional evidence only where it changes a decision.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica distinguir hipótesis de evidencia y limitar afirmaciones de sostenibilidad.",
        "en": "Practise distinguishing hypotheses from evidence and bounding sustainability claims.",
        "general": true
      },
      {
        "id": "year-15-challenge",
        "es": "Explora la relación entre recursos conservados y comunicación basada en evidencia.",
        "en": "Explore the link between resource retention and evidence-based communication.",
        "general": true
      }
    ]
  },
  "activity-ethicalminerals": {
    "es": "Solicita origen, transformadores y alcance de declaraciones. Identifica lagunas por lote y señales de riesgo; acuerda diligencia reforzada y alternativa si la fuente es crítica, sin afirmar que una declaración prueba toda la cadena.",
    "en": "Request origin, processors and declaration scope. Identify batch-level gaps and risk signals; agree enhanced due diligence and fallback if source is critical, without claiming a declaration proves the whole chain.",
    "apps": [
      {
        "id": "ethical-armor",
        "es": "Practica diligencia debida de minerales",
        "en": "Practise mineral due diligence"
      },
      {
        "id": "material-sovereignty",
        "es": "Contrasta trazabilidad y dependencia de fuentes.",
        "en": "Compare traceability and source dependency."
      }
    ]
  },
  "activity-purchasecontract": {
    "es": "En la renovación identifica piezas o servicios sin sustituto. Pide evidencia de recuperación y capacidad de respaldo, y contrasta plazos de aviso con cobertura disponible. Eleva a Contracts las cláusulas que faltan y el riesgo residual.",
    "en": "At renewal identify parts or services without substitutes. Request recovery and backup capacity evidence and compare notification times with coverage. Refer missing clauses and residual risk to Contracts.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica las consecuencias de dependencias de suministro sobre disponibilidad.",
        "en": "Practise the readiness consequences of supply dependencies.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Compara alternativas y cumplimiento de plazo de un caso ficticio.",
        "en": "Compare alternatives and deadline attainment in a fictional case.",
        "general": true
      }
    ]
  },
  "activity-materialchoice": {
    "es": "1) Fija función, especificación y condiciones de servicio; separa requisitos obligatorios de preferencias. 2) Compara material actual y candidatos: origen real, fuentes independientes, capacidad, plazo, masa, durabilidad, reparabilidad y ciclo de vida. 3) Si el sustituto reduce impacto pero requiere cualificación larga, estima la brecha entre stock y suministro conforme. 4) Presenta una matriz de decisión con ensayos pendientes, responsable técnico y recomendación condicionada; no cambies la especificación sin aprobación.",
    "en": "1) Fix function, specification and operating conditions; separate mandatory requirements from preferences. 2) Compare current and candidate materials: actual origin, independent sources, capacity, lead time, mass, durability, repairability and lifecycle. 3) If a substitute lowers impact but requires lengthy qualification, estimate the gap between stock and conforming supply. 4) Present a decision matrix with outstanding tests, technical owner and conditional recommendation; do not change specifications without approval.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica selección de materiales críticos, trazabilidad y cualificación",
        "en": "Practise critical-material selection, traceability and qualification"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: compara las alternativas de sustitución y reparación y observa plazo, coste y dependencia.",
        "en": "Eurodrone case: compare replacement and repair alternatives and observe lead time, cost and dependency."
      }
    ]
  },
  "activity-lightweight": {
    "es": "Fija misión, carga y prestaciones equivalentes. Compara masa y demanda energética con origen, reparación y vida útil del candidato; rechaza una ventaja de masa aislada si introduce una dependencia crítica no mitigada. Presenta un compromiso cuantificado.",
    "en": "Set equivalent mission, payload and performance. Compare mass and energy demand with candidate origin, repair and service life; reject an isolated weight advantage if it introduces unmitigated critical dependency. Present quantified trade-offs.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica ecodiseño y compromisos de materiales",
        "en": "Practise eco-design and material trade-offs"
      }
    ]
  },
  "activity-modular": {
    "es": "Elige módulos con ciclos de obsolescencia distintos. Comprueba interfaces, acceso, disponibilidad y validación de intercambio; compara sustitución de conjunto frente a módulo, incluyendo tiempo de retorno conforme y soporte.",
    "en": "Choose modules with different obsolescence cycles. Check interfaces, access, availability and interchange validation; compare whole assembly with module replacement, including conforming return time and support.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica decisiones de ecodiseño y dependencia material",
        "en": "Practise eco-design and material dependency"
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica consecuencias de decisiones técnicas sobre disponibilidad.",
        "en": "Practise readiness consequences of technical choices."
      }
    ]
  },
  "activity-repairdesign": {
    "es": "Selecciona un fallo representativo y reconstruye diagnóstico, acceso, reparación, prueba y liberación. Compara el diseño actual con acceso mejorado o elemento reemplazable; estima tiempo y requisitos de mantenimiento antes de proponer cambio.",
    "en": "Select a representative failure and reconstruct diagnosis, access, repair, test and release. Compare current design with improved access or replaceable element; estimate time and maintenance requirements before proposing change.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: reparación frente a sustitución",
        "en": "Eurodrone case: repair versus replacement"
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica disponibilidad y recuperación.",
        "en": "Practise readiness and recovery."
      }
    ]
  },
  "activity-durability": {
    "es": "Identifica degradación dominante y vida de referencia. Compara alternativas de protección, inspección o material con pruebas y mantenimiento; exige evidencia de vida adicional y revisa cuándo reparar o sustituir.",
    "en": "Identify dominant degradation and baseline life. Compare protection, inspection or material alternatives with tests and maintenance; require additional-life evidence and review when to repair or replace.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: compara reparación cualificada y sustitución, incluidos plazos, costes y prolongación del servicio. Revisa qué evidencia justificaría una vida útil adicional; no sustituye los ensayos de durabilidad.",
        "en": "Eurodrone case: compare qualified repair and replacement, including lead times, costs and extended service. Review the evidence needed to justify additional service life; does not replace durability testing."
      },
      {
        "id": "year-15-challenge",
        "es": "Practica decisiones de conservación y vida útil",
        "en": "Practise retention and service-life decisions"
      },
      {
        "id": "tassg-composite-guardian",
        "es": "Si son composites, practica protección y reparación.",
        "en": "For composites, practise protection and repair."
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de mantenimiento, repuestos y recuperación de disponibilidad durante el servicio.",
        "en": "Practise maintenance, spares and readiness recovery decisions during service."
      },
      {
        "id": "material-sovereignty",
        "es": "Explora compromisos de ecodiseño, materiales y cualificación al elegir alternativas para el ciclo de vida.",
        "en": "Explore eco-design, material and qualification trade-offs when choosing lifecycle alternatives."
      },
      {
        "id": "eco-retrofit-mineral-footprint",
        "es": "Si estudias prolongar la vida mediante retrofit, compara las implicaciones de la huella mineral de la modernización.",
        "en": "If assessing life extension through retrofit, compare the mineral-footprint implications of modernisation."
      }
    ]
  },
  "activity-climate_req": {
    "es": "Selecciona sistema expuesto y escenario futuro documentado. Identifica el límite técnico y margen actual, compara condiciones con ensayo y diseña una solicitud de revisión de requisito, ensayo o medida de adaptación con criterio de aceptación.",
    "en": "Select exposed system and documented future scenario. Identify technical limit and current margin, compare conditions with test evidence and prepare a requirement, test or adaptation review request with acceptance criterion.",
    "apps": [
      {
        "id": "product-climate-resilience",
        "es": "Realiza misión y laboratorio del fenómeno relevante",
        "en": "Complete the relevant hazard mission and lab"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Resiliencia climática del producto para comparar alternativas y evidencia.",
        "en": "Product climate resilience case to compare options and evidence."
      }
    ]
  },
  "activity-substances": {
    "es": "Inventaría usos de la sustancia por función y especificación. Contrasta obligación aplicable y fecha con tiempo de sustitución; compara alternativas en prestaciones, toxicidad, fuente y ensayos. Eleva las brechas de cualificación antes del plazo.",
    "en": "Inventory substance uses by function and specification. Compare applicable obligation and deadline with substitution lead time; compare alternatives for performance, toxicity, source and testing. Escalate qualification gaps before deadline.",
    "apps": [
      {
        "id": "reach-compliance-challenge",
        "es": "Practica reconocimiento de obligaciones REACH",
        "en": "Practise recognising REACH obligations"
      },
      {
        "id": "material-sovereignty",
        "es": "Practica disponibilidad y cualificación de materiales alternativos.",
        "en": "Practise alternative material availability and qualification."
      }
    ]
  },
  "activity-endoflife": {
    "es": "Selecciona un conjunto y clasifica uniones y materiales según separación viable. Compara reutilización autorizada, recuperación y eliminación con coste y calidad; define qué componente recuperado puede realmente sustituir demanda nueva.",
    "en": "Select an assembly and classify joints and materials by viable separation. Compare authorised reuse, recovery and disposal with cost and quality; define which recovered component can actually displace new demand.",
    "apps": [
      {
        "id": "year-15-challenge",
        "es": "Practica conservación, reutilización y justificación de decisiones",
        "en": "Practise retention, reuse and decision justification"
      }
    ]
  },
  "activity-spares": {
    "es": "Clasifica repuestos por función, criticidad y plazo. Calcula cobertura con inventario liberado y demanda; contrasta con reparación y reposición conforme. Prioriza los déficits que comprometen retorno al servicio.",
    "en": "Classify spares by function, criticality and lead time. Calculate coverage using released inventory and demand; compare with repair and conforming replenishment. Prioritise gaps threatening return to service.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de repuestos y recuperación",
        "en": "Practise spare and recovery decisions"
      },
      {
        "id": "material-sovereignty",
        "es": "Explora dependencias de materiales que limitan reposición.",
        "en": "Explore material dependencies limiting replenishment."
      }
    ]
  },
  "activity-predictive": {
    "es": "Elige un modo de fallo y una señal físicamente relacionada. Contrasta avisos con histórico independiente, incluye falsos negativos y positivos y valida cuándo se actúa; conserva inspecciones obligatorias hasta autorización.",
    "en": "Choose a failure mode and physically related signal. Compare alerts with independent history, including false negatives and positives, and validate action thresholds; retain mandatory inspections until authorised.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Explora cómo decisiones de mantenimiento afectan al retorno al servicio.",
        "en": "Explore how maintenance decisions affect return to service.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Revisa sensibilidad de plazos y supuestos de reparación en un caso didáctico.",
        "en": "Review sensitivity of repair lead times and assumptions in an educational case.",
        "general": true
      }
    ]
  },
  "activity-repairnetwork": {
    "es": "Mapea talleres por alcance aprobado, capacidad, colas y transporte. Comprueba independencia de recursos y compara tiempo total hasta liberación; acuerda respaldo antes de que se sature el taller principal.",
    "en": "Map workshops by approved scope, capacity, queues and transport. Check independence of resources and compare total time to release; agree fallback before the primary workshop saturates.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica recuperación de disponibilidad",
        "en": "Practise readiness recovery"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone: compara rutas de reparación y suministro.",
        "en": "Eurodrone case: compare repair and supply routes."
      }
    ]
  },
  "activity-retrofit": {
    "es": "Compara retrofit y sustitución completa para la misma capacidad y horizonte. Revisa requisitos, dependencia de materiales, integración, parada y soporte posterior; condiciona la recomendación a vida adicional demostrada.",
    "en": "Compare retrofit and complete replacement for the same capability and horizon. Review requirements, material dependency, integration, downtime and subsequent support; condition recommendation on demonstrated extra life.",
    "apps": [
      {
        "id": "eco-retrofit-mineral-footprint",
        "es": "Practica huella mineral asociada a modernización",
        "en": "Practise mineral footprint in retrofit"
      },
      {
        "id": "year-15-challenge",
        "es": "Practica conservación frente a sustitución innecesaria.",
        "en": "Practise retention versus unnecessary replacement."
      }
    ]
  },
  "activity-water": {
    "es": "Identifica procesos que no pueden operar sin agua de calidad requerida. Calcula demanda mínima y cobertura de reservas; compara reducción de pérdidas, recirculación permitida y respaldo, y valida permisos y calidad antes de aplicar.",
    "en": "Identify processes unable to operate without required-quality water. Calculate minimum demand and reserve coverage; compare loss reduction, permitted recirculation and fallback, validating permits and quality before application.",
    "apps": [
      {
        "id": "sustainability-control-room",
        "es": "Practica decisiones ambientales interdependientes bajo presión.",
        "en": "Practise interconnected environmental decisions under pressure.",
        "general": true
      },
      {
        "id": "mission-energy",
        "es": "Usa la priorización de recursos críticos como analogía de una restricción de agua.",
        "en": "Use critical-resource prioritisation as an analogy for water constraints.",
        "general": true
      }
    ]
  },
  "activity-hvac": {
    "es": "Identifica salas críticas y límites térmicos. Cruza demanda máxima con capacidad de refrigeración y respaldo durante calor o corte; calcula tiempo hasta superar límite y propone prueba de recuperación y reducción de carga autorizada.",
    "en": "Identify critical rooms and thermal limits. Compare peak demand with cooling and backup during heat or outage; estimate time to exceed limits and propose authorised recovery and load-reduction tests.",
    "apps": [
      {
        "id": "mission-energy",
        "es": "Practica continuidad energética de funciones críticas",
        "en": "Practise energy continuity of critical functions"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso de calor extremo en soporte en tierra.",
        "en": "Ground-support extreme-heat case."
      }
    ]
  },
  "activity-assetmaint": {
    "es": "Clasifica activos por pérdida de servicio, no solo coste de reparación. Identifica modos de fallo, repuestos y tiempo hasta recuperación; ajusta prioridades de mantenimiento con responsable y verifica disponibilidad observada.",
    "en": "Classify assets by service loss, not just repair cost. Identify failure modes, spares and recovery time; adjust maintenance priorities with owner and verify observed availability.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de mantenimiento y recuperación de disponibilidad.",
        "en": "Practise maintenance and readiness recovery decisions.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Compara reparación y sustitución en un caso ficticio.",
        "en": "Compare repair and replacement in a fictional case.",
        "general": true
      }
    ]
  },
  "activity-wasteflow": {
    "es": "Compara generación diaria y capacidad autorizada de almacenamiento para calcular días hasta saturación. Si el gestor se retrasa, verifica alternativas autorizadas y prevención en origen; no excedas límites ni mezcles flujos incompatibles.",
    "en": "Compare daily generation with authorised storage capacity to calculate days to saturation. If collection is delayed, verify authorised alternatives and prevention at source; do not exceed limits or mix incompatible streams.",
    "apps": [
      {
        "id": "sustainability-control-room",
        "es": "Practica decisiones ambientales bajo presión y sus compromisos.",
        "en": "Practise environmental decisions under pressure and their trade-offs.",
        "general": true
      },
      {
        "id": "year-15-challenge",
        "es": "Explora prevención de sustituciones y conservación de recursos.",
        "en": "Explore avoiding replacement and retaining resources.",
        "general": true
      }
    ]
  },
  "activity-chemstore": {
    "es": "Cruza inventario con caducidad, consumo y condiciones autorizadas. Identifica productos que bloquearían proceso si caducan o se retiran; acuerda alternativas con Calidad y HSE y separa la revisión REACH de seguridad de almacenamiento.",
    "en": "Compare inventory with expiry, consumption and authorised conditions. Identify products that would block processes if expired or withdrawn; agree alternatives with Quality and HSE and separate REACH review from storage safety.",
    "apps": [
      {
        "id": "reach-compliance-challenge",
        "es": "Practica obligaciones y evidencias REACH",
        "en": "Practise REACH obligations and evidence"
      }
    ]
  },
  "activity-siteaccess": {
    "es": "Mapea función crítica, acceso y dependencia de servicios externos ante calor o inundación. Revisa rutas y prestación alternativa autorizadas, tiempo de restablecimiento y comunicación con responsables del centro.",
    "en": "Map critical function, access and external service dependency under heat or flooding. Review authorised alternative routes and service delivery, restoration time and communications with site owners.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso de adaptación climática en soporte en tierra, como analogía de continuidad.",
        "en": "Ground-support climate adaptation case as continuity analogy."
      }
    ]
  },
  "activity-resourceeff": {
    "es": "Mide energía por unidad conforme y demanda punta en turnos comparables. Identifica cargas prescindibles y efecto sobre respaldo; propone una prueba controlada, verifica calidad y calcula autonomía ganada bajo restricción.",
    "en": "Measure energy per conforming unit and peak demand in comparable shifts. Identify nonessential loads and backup effect; propose controlled test, verify quality and calculate autonomy gained under constraint.",
    "apps": [
      {
        "id": "mission-energy",
        "es": "Practica priorización de demanda y continuidad durante restricción energética.",
        "en": "Practise demand prioritisation and continuity during energy constraints."
      }
    ]
  },
  "activity-wildlife": {
    "es": "Relaciona registros de fauna con estación, hábitat y actividad de pista. Con especialistas, compara medidas preventivas autorizadas y sus consecuencias para biodiversidad y seguridad; revisa incidencias por exposición, no solo número bruto.",
    "en": "Connect wildlife records with season, habitat and runway activity. With specialists compare authorised prevention and consequences for biodiversity and safety; review incidents per exposure, not just raw count.",
    "apps": [
      {
        "id": "bio-radar-runway-prevention",
        "es": "Practica prevención de fauna y decisiones de seguridad en pista.",
        "en": "Practise wildlife prevention and runway safety decisions."
      }
    ]
  },
  "activity-scrap": {
    "es": "Calcula material por pieza conforme y pérdidas por causa. Prioriza la causa que consume material crítico o capacidad; compara prevención y reaprovechamiento autorizado y verifica rendimiento a la primera tras el cambio.",
    "en": "Calculate material per conforming part and loss by cause. Prioritise causes consuming critical material or capacity; compare prevention and authorised recovery and verify first-pass yield after change.",
    "apps": [
      {
        "id": "year-15-challenge",
        "es": "Practica conservación de recursos",
        "en": "Practise resource retention"
      },
      {
        "id": "material-sovereignty",
        "es": "Si el scrap afecta a material crítico, practica decisiones de dependencia.",
        "en": "If scrap affects critical material, practise dependency decisions."
      }
    ]
  },
  "activity-tooling": {
    "es": "Identifica útiles que bloquean una operación y revisa disponibilidad y calibración. Compara reparación, respaldo cualificado y transferencia de carga; acuerda con Calidad un plan antes de la fecha de necesidad.",
    "en": "Identify tooling that blocks an operation and review availability and calibration. Compare repair, qualified backup and workload transfer; agree a plan with Quality before need date.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Explora cómo las restricciones de recursos afectan a la disponibilidad.",
        "en": "Explore how resource constraints affect readiness.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Compara plazos y alternativas de recuperación como analogía.",
        "en": "Compare lead times and recovery options as an analogy.",
        "general": true
      }
    ]
  },
  "activity-processenergy": {
    "es": "Cruza curva de consumo con ciclos de fabricación y producción conforme. Propón reducir picos mediante programación o eficiencia sin alterar parámetros aprobados; mide energía por pieza y capacidad mantenida bajo limitación.",
    "en": "Compare consumption curve with manufacturing cycles and conforming output. Propose peak reduction through scheduling or efficiency without changing approved parameters; measure energy per part and capacity retained under constraint.",
    "apps": [
      {
        "id": "mission-energy",
        "es": "Practica priorización energética",
        "en": "Practise energy prioritisation"
      }
    ]
  },
  "activity-industrialtransfer": {
    "es": "Mapa de operaciones y recursos necesarios por centro. Contrasta capacidad efectiva, competencias, útiles, documentación y aprobaciones; compara fecha de transferencia conforme con necesidad del programa y define cobertura intermedia.",
    "en": "Map operations and required resources by site. Compare effective capacity, skills, tooling, documents and approvals; compare conforming transfer date with programme need and define interim coverage.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones transversales de capacidad y recuperación como analogía.",
        "en": "Practise cross-functional capacity and recovery decisions as an analogy."
      }
    ]
  },
  "activity-audit": {
    "es": "Relaciona un hallazgo con la función o suministro afectado, su consecuencia y control. Prioriza evidencia de eficacia sobre cierre administrativo; solicita prueba de corrección y seguimiento de recurrencia.",
    "en": "Link a finding to affected function or supply, consequence and control. Prioritise effectiveness evidence over administrative closure; request correction proof and recurrence follow-up.",
    "apps": [
      {
        "id": "ethical-armor",
        "es": "En auditorías de proveedores minerales, practica revisión de riesgo y diligencia debida.",
        "en": "For mineral supplier audits, practise risk review and due diligence."
      }
    ]
  },
  "activity-trace": {
    "es": "Selecciona una pieza y reconstruye lote, origen, certificados y configuración. Simula localizar lotes afectados por una alerta; identifica los registros que impiden acotar la inmovilización y pide corrección.",
    "en": "Select a part and reconstruct batch, origin, certificates and configuration. Simulate locating affected batches after an alert; identify records preventing bounded immobilisation and request correction.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica trazabilidad de materiales",
        "en": "Practise material traceability"
      },
      {
        "id": "ethical-armor",
        "es": "Si procede de minerales, practica visibilidad de origen.",
        "en": "For mineral sourcing, practise origin visibility."
      }
    ]
  },
  "activity-release": {
    "es": "Distingue fin de intervención y retorno conforme. Revisa ensayos, configuración, documentación y autorizaciones; mide tiempo de espera de liberación e identifica una mejora que conserve todos los controles.",
    "en": "Distinguish end of intervention from conforming return. Review tests, configuration, documents and approvals; measure release waiting and identify an improvement retaining all controls.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica decisiones de disponibilidad y calidad",
        "en": "Practise readiness and quality decisions"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso Eurodrone para contrastar tiempo hasta recuperación.",
        "en": "Eurodrone case to compare time to recovery."
      }
    ]
  },
  "activity-changequality": {
    "es": "Fija requisito, versión y criterios de aceptación afectados por el cambio. Compara evidencia del material actual y candidato; identifica pruebas faltantes y evita declarar alternativa disponible antes de aprobación.",
    "en": "Fix requirement, version and acceptance criteria affected by change. Compare current and candidate material evidence; identify missing tests and avoid declaring an alternative available before approval.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica decisiones de cualificación y alternativas materiales.",
        "en": "Practise qualification and material alternatives."
      }
    ]
  },
  "activity-requirements": {
    "es": "Traduce objetivo ambiental o de resiliencia en requisito verificable a igual función. Identifica responsable, método de verificación y compromiso con seguridad, coste y plazo; eleva brechas a la revisión de requisitos.",
    "en": "Translate an environmental or resilience objective into a verifiable requirement at equal function. Identify owner, verification method and safety, cost and schedule trade-offs; escalate gaps to requirements review.",
    "apps": [
      {
        "id": "product-climate-resilience",
        "es": "Si afecta a clima, practica brechas de requisito y ensayos",
        "en": "For climate, practise requirement and test gaps"
      },
      {
        "id": "material-sovereignty",
        "es": "Si afecta a materiales, practica alternativas y cualificación.",
        "en": "For materials, practise alternatives and qualification."
      }
    ]
  },
  "activity-riskreview": {
    "es": "Actualiza registro con mecanismo de impacto sobre función o entregable, dependencia, control y evidencia. Compara escenarios de mitigación y residual; prioriza acción que cambie recuperación o exposición y acuerda responsable.",
    "en": "Update risk register with impact mechanism on function or deliverable, dependency, control and evidence. Compare mitigation scenarios and residual risk; prioritise action changing recovery or exposure and agree owner.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica Investigar, Cuestionar y Comprobar con un caso pertinente.",
        "en": "Practise Investigate, Challenge and Validate with a relevant case."
      }
    ]
  },
  "activity-designreview": {
    "es": "Lleva a la revisión una comparativa de opciones a igual requisito, con origen, disponibilidad, coste, impactos y ensayos pendientes. Identifica qué decisión es reversible y qué evidencia condiciona la aprobación.",
    "en": "Bring a comparison of options at equal requirement, with origin, availability, cost, impacts and outstanding tests. Identify which decision is reversible and which evidence conditions approval.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Cuestionar y Comprobar practica comparación y revisión de supuestos",
        "en": "In Challenge and Validate practise comparison and assumptions review"
      },
      {
        "id": "material-sovereignty",
        "es": "Para materiales, practica compromisos de ecodiseño.",
        "en": "For materials, practise eco-design trade-offs."
      }
    ]
  },
  "activity-roadmap": {
    "es": "Cruza horizonte de servicio con evolución climática y de suministro. Identifica brechas por fecha y función; prioriza estudios y cambios reversibles, con hitos de revisión de requisitos antes de perder margen.",
    "en": "Compare service horizon with climate and supply evolution. Identify gaps by date and function; prioritise studies and reversible changes with requirements-review milestones before margin is lost.",
    "apps": [
      {
        "id": "product-climate-resilience",
        "es": "Practica escenarios climáticos y brechas del producto",
        "en": "Practise climate scenarios and product gaps"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso de adaptación del producto para contrastar alternativas.",
        "en": "Product adaptation case to compare alternatives."
      }
    ]
  },
  "activity-changeprogramme": {
    "es": "Define fecha de cambio y población de configuraciones antiguas y nuevas. Cruza existencias, repuestos, formación, documentación y aprobaciones; evita una brecha de soporte mediante transición acordada y criterio de salida.",
    "en": "Define change date and old/new configuration population. Compare stock, spares, training, documentation and approvals; avoid support gaps through agreed transition and exit criteria.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica consecuencias de decisiones transversales sobre disponibilidad.",
        "en": "Practise readiness consequences of cross-functional decisions."
      }
    ]
  },
  "activity-customerreport": {
    "es": "Selecciona una iniciativa y expresa vulnerabilidad, cambio, métrica de recuperación y evidencia. Prepara mensajes diferentes para dirección y cliente con misma base factual y límites; valida antes de uso externo.",
    "en": "Select an initiative and express vulnerability, change, recovery metric and evidence. Prepare different messages for management and customer using the same facts and limits; validate before external use.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Traducir practica narrativa por audiencia sin cambiar la evidencia.",
        "en": "In Translate practise audience-specific narrative without changing evidence."
      }
    ]
  },
  "activity-transport": {
    "es": "Compara ruta y modo a igual requisito de carga y fecha. Incluye infraestructura compartida, capacidad, emisiones y conservación; elige contingencia autorizada y estima tiempo de recuperación ante cierre.",
    "en": "Compare route and mode for equal cargo and delivery requirements. Include shared infrastructure, capacity, emissions and preservation; choose authorised fallback and estimate recovery under closure.",
    "apps": [
      {
        "id": "fuel-sovereignty",
        "es": "Si transportas combustible, practica vías de suministro y reservas",
        "en": "For fuel transport, practise supply routes and reserves"
      }
    ]
  },
  "activity-packaging": {
    "es": "Define protección, limpieza, inspección y retorno necesarios. Compara ciclos útiles, tasa de daños y disponibilidad de embalaje; verifica requisito fitosanitario si es madera y valida retorno antes de escalar.",
    "en": "Define required protection, cleaning, inspection and return. Compare usable cycles, damage rate and packaging availability; check phytosanitary requirement for wood and validate return before rollout.",
    "apps": [
      {
        "id": "phytosanitary-defender",
        "es": "Si es embalaje de madera, practica decisiones ISPM-15",
        "en": "For wood packaging, practise ISPM-15 decisions"
      },
      {
        "id": "year-15-challenge",
        "es": "Practica reutilización y conservación de recursos.",
        "en": "Practise reuse and resource retention."
      }
    ]
  },
  "activity-forecast": {
    "es": "Cruza previsión por familia con consumo real y distribución de plazos. Simula demanda alta y reposición tardía; identifica piezas con cobertura insuficiente y acuerda umbral de alerta con planificación.",
    "en": "Compare forecast by family with actual demand and lead-time distribution. Simulate high demand and late replenishment; identify insufficiently covered parts and agree alert threshold with planning.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica exposición por dependencia material",
        "en": "Practise exposure from material dependency"
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica disponibilidad de repuestos, no previsión estadística.",
        "en": "Practise spare readiness, not statistical forecasting."
      }
    ]
  },
  "activity-reverse": {
    "es": "Identifica unidades retornables y condición de recepción. Mide tiempo desde retirada hasta recepción, reparación y liberación; compara rutas y reduce la pérdida de núcleos sin omitir trazabilidad.",
    "en": "Identify returnable units and receipt condition. Measure time from removal through receipt, repair and release; compare routes and reduce core loss without dropping traceability.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica recuperación de disponibilidad",
        "en": "Practise readiness recovery"
      },
      {
        "id": "year-15-challenge",
        "es": "Practica decisiones de reutilización y conservación.",
        "en": "Practise reuse and retention decisions."
      }
    ]
  },
  "activity-lifecyclecost": {
    "es": "Define función y horizonte común. Incluye adquisición, energía, mantenimiento, paradas, repuestos y fin de vida; prueba escenarios de demanda y duración para identificar cuándo cambia la opción de menor coste total.",
    "en": "Define common function and horizon. Include acquisition, energy, maintenance, downtime, spares and end of life; test demand and duration scenarios to see when the lowest total-cost option changes.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica comparación de costes y disponibilidad en un caso ficticio",
        "en": "Practise cost and availability comparison in a fictional case"
      }
    ]
  },
  "activity-disruptioncost": {
    "es": "Selecciona interrupción y estima pérdida de capacidad por duración. Separa costes incrementales, retrasos y obligaciones; contrasta escenarios de mitigación evitando sumar dos veces la misma consecuencia.",
    "en": "Select disruption and estimate capability loss by duration. Separate incremental costs, delays and obligations; compare mitigation scenarios avoiding double-counted consequences.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica efecto de plazos y costes bajo escenarios comparables.",
        "en": "Practise schedule and cost effects under comparable scenarios."
      }
    ]
  },
  "activity-costforecast": {
    "es": "Cruza demanda, tarifas y obligaciones contractuales. Varía precio y disponibilidad por escenario, separa exposición económica de capacidad perdida y plantea reservas o eficiencia con responsables.",
    "en": "Compare demand, tariffs and contractual obligations. Vary price and availability by scenario, separate economic exposure from lost capability and propose reserves or efficiency with owners.",
    "apps": [
      {
        "id": "fuel-sovereignty",
        "es": "Practica presupuesto y reservas ante crisis de combustible",
        "en": "Practise budget and reserves during fuel crises"
      },
      {
        "id": "mission-energy",
        "es": "Practica restricciones energéticas y continuidad.",
        "en": "Practise energy constraints and continuity."
      }
    ]
  },
  "activity-benefit": {
    "es": "Define referencia y fecha de medición antes de atribuir ahorro. Compara resultado a igual función, normaliza demanda y separa efecto de otros cambios; registra desviación y evidencia de recuperación.",
    "en": "Define baseline and measurement date before attributing savings. Compare equal-function results, normalise demand and separate other changes; record variance and recovery evidence.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Comprobar y Traducir practica distinguir evidencia de hipótesis y comunicar límites.",
        "en": "In Validate and Translate practise separating evidence from hypothesis and communicating limits."
      }
    ]
  },
  "activity-ddcontract": {
    "es": "Identifica obligaciones de diligencia debida por alcance y nivel de riesgo. Solicita evidencias proporcionales y derecho de seguimiento cuando proceda; remite a Legal los casos sin prueba y evita equiparar declaración con cumplimiento.",
    "en": "Identify due-diligence obligations by scope and risk level. Request proportionate evidence and follow-up rights where relevant; refer unsupported cases to Legal and avoid equating declaration with compliance.",
    "apps": [
      {
        "id": "ethical-armor",
        "es": "Si el contrato afecta a minerales, practica diligencia debida en escenarios.",
        "en": "For mineral contracts, practise scenario-based due diligence."
      }
    ]
  },
  "activity-clauses": {
    "es": "Construye una tabla de requisito, aplicación, fecha, contrato afectado y plazo de transición. Distingue interpretación legal y brecha técnica; eleva la decisión antes de que la fecha comprometa suministro.",
    "en": "Build a table of requirement, applicability, date, affected contract and transition lead time. Distinguish legal interpretation and technical gap; escalate before the deadline jeopardises supply.",
    "apps": [
      {
        "id": "reach-compliance-challenge",
        "es": "Si el cambio es REACH, practica identificación de obligaciones y evidencia.",
        "en": "For REACH changes, practise identifying obligations and evidence."
      }
    ]
  },
  "activity-claimslegal": {
    "es": "Divide el mensaje en afirmaciones comprobables y posibles compromisos. Comprueba referencia, método, alcance y evidencia; reformula beneficios potenciales como condiciones y solicita revisión autorizada del texto.",
    "en": "Split the message into verifiable claims and potential commitments. Check baseline, method, scope and evidence; rephrase potential benefits as conditions and request authorised wording review.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Comprobar y Traducir practica límites de evidencia y narrativa",
        "en": "In Validate and Translate practise evidence limits and narrative"
      }
    ]
  },
  "activity-supportobligation": {
    "es": "Cruza horizonte de soporte con piezas de fin de vida, talleres y plazos. Identifica compromisos que carecen de capacidad documentada y propone revisión de condiciones y contingencia con Services y Contracts.",
    "en": "Compare support horizon with end-of-life parts, workshops and lead times. Identify commitments lacking documented capacity and propose terms and fallback review with Services and Contracts.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica consecuencias de dependencias sobre disponibilidad de servicio.",
        "en": "Practise consequences of dependencies on service readiness."
      }
    ]
  },
  "activity-ai": {
    "es": "Clasifica la decisión por consecuencia y define qué datos y supervisión requiere. Prueba errores en escenarios representativos, documenta límites y alternativa manual autorizada; no uses datos sensibles ni adoptes resultados sin revisión.",
    "en": "Classify decision by consequence and define required data and oversight. Test errors in representative scenarios, document limits and authorised manual fallback; do not use sensitive data or adopt outputs without review.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Revisa supuestos, evidencias y límites de un simulador didáctico.",
        "en": "Review assumptions, evidence and limitations of an educational simulator.",
        "general": true
      },
      {
        "id": "year-15-challenge",
        "es": "Practica fundamentar decisiones y comunicar solo beneficios respaldados.",
        "en": "Practise grounding decisions and communicating only supported benefits.",
        "general": true
      }
    ]
  },
  "activity-digitalenergy": {
    "es": "Mide consumo y capacidad por servicio o transacción comparable. Identifica almacenamiento y cargas evitables; prueba optimización sin reducir disponibilidad, seguridad o recuperación y verifica resultados con IT.",
    "en": "Measure consumption and capacity per comparable service or transaction. Identify avoidable storage and workloads; test optimisation without degrading availability, security or recovery and verify results with IT.",
    "apps": [
      {
        "id": "mission-energy",
        "es": "Practica decisiones de priorización energética ante restricciones.",
        "en": "Practise energy prioritisation under constraints.",
        "general": true
      },
      {
        "id": "sustainability-control-room",
        "es": "Explora compromisos ambientales y operativos bajo presión.",
        "en": "Explore environmental and operational trade-offs under pressure.",
        "general": true
      }
    ]
  },
  "activity-model": {
    "es": "Documenta finalidad, dominio, versión y supuestos; contrasta con datos independientes representativos y sensibilidad. Si no hay calibración, limita el resultado a exploración condicional y no lo presentes como predicción.",
    "en": "Document purpose, domain, version and assumptions; compare against representative independent data and sensitivity. If uncalibrated, limit results to conditional exploration, not prediction.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica revisión de supuestos y evidencia de un simulador explícitamente didáctico.",
        "en": "Practise assumption and evidence review in an explicitly educational simulator."
      }
    ]
  },
  "activity-geo": {
    "es": "Cruza mapas de amenaza con ubicación, escala, fecha y función de activos. Distingue exposición de vulnerabilidad y pide verificación local; documenta incertidumbre y las decisiones que requieren revisión.",
    "en": "Compare hazard maps with asset location, scale, date and function. Distinguish exposure from vulnerability and request local verification; document uncertainty and decisions requiring review.",
    "apps": [
      {
        "id": "strategic-soil-footprint-mapper",
        "es": "Si afecta a suelo o huella territorial, practica análisis espacial",
        "en": "For soil or land footprint, practise spatial analysis"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso de adaptación climática o incendios como analogía de exposición y respuesta.",
        "en": "Climate adaptation or wildfire case as exposure and response analogy."
      }
    ]
  },
  "activity-onboarding": {
    "es": "Selecciona tareas que generan consultas repetidas. Mapea referencia vigente y contacto, prepara acceso en un único lugar y comprueba tiempo hasta completar tarea supervisada y número de consultas evitadas.",
    "en": "Select tasks generating repeated questions. Map current reference and contact, provide single-point access and check time to complete supervised task and questions avoided.",
    "apps": [
      {
        "id": "tas-sustainability-quest",
        "es": "Utiliza el juego en equipo para familiarizarte con conceptos de sostenibilidad.",
        "en": "Use the team game to become familiar with sustainability concepts.",
        "general": true
      },
      {
        "id": "sustainability-systems-escape-room",
        "es": "Practica colaboración para resolver retos conectados.",
        "en": "Practise collaboration to solve connected challenges.",
        "general": true
      }
    ]
  },
  "activity-future_skills": {
    "es": "Cruza cambios previstos de tecnología y procesos con tareas y competencias autorizadas. Identifica brechas por fecha y función, prioriza transferencia práctica y verifica cobertura antes de transición.",
    "en": "Compare planned technology and process changes with tasks and authorised skills. Identify gaps by date and function, prioritise practical transfer and verify coverage before transition.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Explora decisiones de distintos perfiles que contribuyen a la disponibilidad.",
        "en": "Explore decisions across roles that contribute to readiness.",
        "general": true
      },
      {
        "id": "bio-inspired-innovation-lab",
        "es": "Practica formulación de hipótesis y resolución de problemas mediante innovación bioinspirada.",
        "en": "Practise hypothesis formation and problem solving through bio-inspired innovation.",
        "general": true
      }
    ]
  },
  "activity-workload": {
    "es": "Identifica tareas sin respaldo y periodos de carga elevada. Acuerda prioridades, redistribución y escalación con responsable; verifica que la cobertura no depende de horas extra recurrentes ni deterioro de calidad.",
    "en": "Identify tasks without backup and high-load periods. Agree priorities, redistribution and escalation with owner; verify coverage does not depend on recurring overtime or quality deterioration.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica priorización de decisiones y dependencias entre funciones.",
        "en": "Practise prioritising decisions and dependencies across functions.",
        "general": true
      },
      {
        "id": "sustainability-systems-escape-room",
        "es": "Entrena coordinación y colaboración en equipo.",
        "en": "Practise team coordination and collaboration.",
        "general": true
      }
    ]
  },
  "activity-learning_transfer": {
    "es": "Elige una tarea real y un criterio de éxito previo. Compara tiempo y calidad antes y después de consultar el recurso, recoge utilidad y evidencia de transferencia; no confundas finalización con desempeño.",
    "en": "Choose an actual task and predefined success criterion. Compare time and quality before and after consulting the resource, collect usefulness and transfer evidence; do not confuse completion with performance.",
    "apps": [
      {
        "id": "year-15-challenge",
        "es": "Prueba decisiones sobre conservación de recursos como actividad breve y observable.",
        "en": "Try resource-retention decisions as a short observable activity.",
        "general": true
      },
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Usa una misión ficticia para discutir cómo trasladar decisiones de resiliencia al puesto.",
        "en": "Use a fictional mission to discuss how resilience decisions transfer to work.",
        "general": true
      }
    ]
  },
  "activity-heatstress": {
    "es": "Cruza actividad, exposición, duración y evaluación HSE vigente. Identifica condiciones de parada y medidas autorizadas, acuerda cobertura de tareas y verifica eficacia; la continuidad nunca justifica superar límites seguros.",
    "en": "Compare activity, exposure, duration and current HSE assessment. Identify stop conditions and authorised measures, agree task coverage and verify effectiveness; continuity never justifies exceeding safe limits.",
    "apps": [
      {
        "id": "mission-energy",
        "es": "Explora continuidad de funciones ante restricciones de energía, como analogía de calor extremo.",
        "en": "Explore functional continuity under energy constraints as an extreme-heat analogy.",
        "general": true
      },
      {
        "id": "sustainability-control-room",
        "es": "Practica compromisos bajo presión sin sustituir la evaluación de riesgos laborales.",
        "en": "Practise trade-offs under pressure without replacing occupational risk assessment.",
        "general": true
      }
    ]
  },
  "activity-chemicalrisk": {
    "es": "Identifica peligro, exposición y función del producto. Revisa eliminación o sustitución y sus riesgos nuevos con HSE y autoridad técnica; valida medidas y requisitos de proceso, sin confundir REACH con evaluación laboral.",
    "en": "Identify hazard, exposure and product function. Review elimination or substitution and new risks with HSE and technical authority; validate controls and process requirements, without confusing REACH with occupational assessment.",
    "apps": [
      {
        "id": "reach-compliance-challenge",
        "es": "Practica identificación de obligaciones y evidencia REACH, no evaluación de exposición laboral.",
        "en": "Practise identifying REACH obligations and evidence, not occupational exposure assessment."
      }
    ]
  },
  "activity-contractors": {
    "es": "Antes del trabajo identifica interfaces, actividades simultáneas y riesgos compartidos. Revisa permisos, responsables y controles; confirma condiciones de inicio y parada y registra desviaciones con coordinador autorizado.",
    "en": "Before work identify interfaces, simultaneous activities and shared risks. Review permits, owners and controls; confirm start and stop conditions and record deviations with authorised coordinator.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica cómo decisiones de varias funciones condicionan la continuidad.",
        "en": "Practise how decisions across functions affect continuity.",
        "general": true
      },
      {
        "id": "sustainability-systems-escape-room",
        "es": "Entrena coordinación y comunicación mediante retos colaborativos.",
        "en": "Practise coordination and communication through collaborative challenges.",
        "general": true
      }
    ]
  },
  "activity-incidentlearn": {
    "es": "Reconstruye hechos y barreras fallidas sin atribuir causa prematuramente. Identifica acciones que eliminan causas y define prueba de eficacia; revisa recurrencia por exposición y comparte aprendizaje autorizado.",
    "en": "Reconstruct facts and failed barriers without premature causal attribution. Identify actions removing causes and define effectiveness test; review recurrence per exposure and share authorised learning.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Revisa consecuencias de decisiones en incidentes ficticios.",
        "en": "Review decision consequences in fictional incidents.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica contrastar hipótesis y evidencias antes de concluir.",
        "en": "Practise checking hypotheses and evidence before drawing conclusions.",
        "general": true
      }
    ]
  },
  "activity-legalenv": {
    "es": "Cruza cada obligación aplicable con proceso, evidencia y fecha de renovación. Identifica condiciones que pueden detener actividad y planifica medidas con responsables; separa evaluación legal y validación técnica.",
    "en": "Cross-reference each applicable obligation with process, evidence and renewal date. Identify conditions that could stop activity and plan measures with owners; separate legal assessment and technical validation.",
    "apps": [
      {
        "id": "reach-compliance-challenge",
        "es": "Para obligaciones REACH, practica identificación y evidencia",
        "en": "For REACH obligations, practise identification and evidence"
      }
    ]
  },
  "activity-climaterisk": {
    "es": "Selecciona activo, amenaza, horizonte y función crítica. Contrasta exposición con sensibilidad, controles y recuperación; compara adaptación y riesgo residual con evidencia. Separa centro y producto para no extrapolar conclusiones.",
    "en": "Select asset, hazard, horizon and critical function. Compare exposure with sensitivity, controls and recovery; compare adaptation and residual risk with evidence. Separate site and product to avoid extrapolation.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Elige caso de calor extremo en soporte o adaptación de producto según ámbito",
        "en": "Choose ground-support extreme heat or product adaptation case by scope"
      },
      {
        "id": "product-climate-resilience",
        "es": "Si es producto, practica misiones y laboratorios climáticos.",
        "en": "For product, practise climate missions and labs."
      }
    ]
  },
  "activity-biodiversity": {
    "es": "Identifica servicio ecosistémico y proceso dependiente; distingue impacto de la actividad y dependencia de naturaleza. Con especialistas, compara prevención y restauración, verifica efecto sobre función y conservación.",
    "en": "Identify ecosystem service and dependent process; distinguish activity impact from nature dependency. With specialists compare prevention and restoration, verify effects on function and conservation.",
    "apps": [
      {
        "id": "strategic-soil-footprint-mapper",
        "es": "Si afecta a suelo, practica huella territorial",
        "en": "For soil, practise land footprint"
      },
      {
        "id": "bio-radar-runway-prevention",
        "es": "Si afecta a fauna en pista, practica decisiones de prevención.",
        "en": "For runway wildlife, practise prevention decisions."
      }
    ]
  },
  "activity-carbon": {
    "es": "Identifica focos de emisiones y demanda energética real. Compara medidas a igual función, separando CO₂ evitado, dependencia de combustible y autonomía; verifica las tres dimensiones sin declarar resiliencia por reducción de CO₂ sola.",
    "en": "Identify emissions sources and actual energy demand. Compare equal-function measures, separating avoided CO₂, fuel dependency and autonomy; verify all three without claiming resilience from CO₂ reduction alone.",
    "apps": [
      {
        "id": "mission-energy",
        "es": "Practica seguridad energética y continuidad",
        "en": "Practise energy security and continuity"
      },
      {
        "id": "fuel-sovereignty",
        "es": "Si afecta a combustible, practica diversificación y reservas.",
        "en": "For fuel, practise diversification and reserves."
      }
    ]
  },
  "activity-standardise": {
    "es": "Selecciona proceso con dependencia de una persona o variación de calidad. Mapea pasos y controles, elimina solo redundancias verificadas y prueba nuevo flujo y transferencia con propietario; mide ciclo y continuidad.",
    "en": "Select process dependent on one person or quality variation. Map steps and controls, remove only verified redundancies and test new flow and handover with owner; measure cycle and continuity.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica identificar dependencias entre funciones que limitan disponibilidad.",
        "en": "Practise identifying cross-functional dependencies that limit readiness.",
        "general": true
      },
      {
        "id": "sustainability-systems-escape-room",
        "es": "Explora cómo coordinar acciones para resolver problemas conectados.",
        "en": "Explore coordinating actions to solve interconnected problems.",
        "general": true
      }
    ]
  },
  "activity-automation": {
    "es": "Identifica volumen, errores y excepciones de una tarea repetitiva. Prueba automatización con datos autorizados y alternativa manual, mide tiempo y errores antes y después y valida recuperación con propietario e IT.",
    "en": "Identify volume, errors and exceptions of a repetitive task. Test automation with authorised data and manual fallback, measure time and errors before and after and validate recovery with owner and IT.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica revisión de supuestos y límites antes de confiar en un resultado simulado.",
        "en": "Practise reviewing assumptions and limitations before relying on simulated results.",
        "general": true
      },
      {
        "id": "bio-inspired-innovation-lab",
        "es": "Explora definición del problema, hipótesis y criterios de prueba de una solución.",
        "en": "Explore problem definition, hypotheses and solution test criteria.",
        "general": true
      }
    ]
  },
  "activity-leanresource": {
    "es": "Compara entrada de recurso y salida conforme por turno. Identifica pérdidas evitables, prueba mejora y mide consumo, calidad y capacidad mantenida; no extrapoles ahorro de un periodo no comparable.",
    "en": "Compare resource inputs and conforming output per shift. Identify avoidable loss, test improvement and measure consumption, quality and capacity retained; do not extrapolate savings from a noncomparable period.",
    "apps": [
      {
        "id": "year-15-challenge",
        "es": "Practica evitar sustitución y conservar recursos como enfoque conceptual.",
        "en": "Practise avoiding replacement and retaining resources as a conceptual approach."
      }
    ]
  },
  "activity-replication": {
    "es": "Define condiciones que hicieron eficaz la mejora original. Contrasta requisitos, recursos y dependencias del nuevo centro; prueba localmente, compara resultados y documenta límites antes de extender.",
    "en": "Define conditions making original improvement effective. Compare requirements, resources and dependencies at the receiving site; test locally, compare results and document limits before scaling.",
    "apps": [
      {
        "id": "bio-inspired-innovation-lab",
        "es": "Practica comparar una hipótesis de innovación con criterios de validación.",
        "en": "Practise comparing an innovation hypothesis with validation criteria.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Revisa si los supuestos y evidencias permiten trasladar una conclusión a otro escenario.",
        "en": "Review whether assumptions and evidence support transferring a conclusion to another scenario.",
        "general": true
      }
    ]
  },
  "activity-availability": {
    "es": "Descompón indisponibilidad por fallo, espera, reparación y liberación. Compara rutas de recuperación y plazo contra el compromiso contractual; distingue resultado observado y escenario potencial antes de comunicar al cliente.",
    "en": "Break downtime into failure, waiting, repair and release. Compare recovery routes and lead time against contractual commitment; distinguish observed result and potential scenario before communicating to customer.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica disponibilidad y recuperación",
        "en": "Practise readiness and recovery"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Traducir revisa la narrativa para cliente a partir del caso.",
        "en": "In Translate review customer narrative from the case."
      }
    ]
  },
  "activity-offer": {
    "es": "Identifica necesidad del cliente y capacidad que protege la propuesta. Compara alternativas a igual función, aporta evidencia y rango de beneficio, y valida obligaciones antes de presentar oferta; no conviertas hipótesis en garantía.",
    "en": "Identify customer need and capability protected by the offer. Compare alternatives at equal function, provide evidence and benefit range, and validate obligations before presenting offer; do not turn hypotheses into guarantees.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Traducir practica argumentos para cliente, Ingeniería y Dirección con la misma evidencia.",
        "en": "In Translate practise customer, Engineering and Management arguments from the same evidence."
      }
    ]
  },
  "activity-feedback": {
    "es": "Agrupa incidencias por configuración, función y recurrencia; separa percepción de dato observado. Identifica problema que más limita disponibilidad y solicita revisión de diseño o soporte con indicador y criterio de eficacia.",
    "en": "Group incidents by configuration, function and recurrence; separate perception from observed data. Identify the biggest readiness limitation and request design or support review with metric and effectiveness criterion.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica priorización y recuperación ante incidentes ficticios.",
        "en": "Practise prioritisation and recovery in fictional incidents."
      }
    ]
  },
  "activity-climatecustomer": {
    "es": "Traduce condiciones de uso futuras a amenaza, horizonte y función del producto. Contrasta límites aprobados y evidencia, identifica brechas y eleva preguntas a autoridad técnica antes de formular compromisos de adaptación.",
    "en": "Translate future use conditions into hazard, horizon and product function. Compare approved limits and evidence, identify gaps and refer questions to technical authority before making adaptation commitments.",
    "apps": [
      {
        "id": "product-climate-resilience",
        "es": "Practica escenarios y brechas de producto",
        "en": "Practise product scenarios and gaps"
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Caso de resiliencia climática del producto y narrativa condicionada.",
        "en": "Product climate resilience case and conditional narrative."
      }
    ]
  },
  "activity-scenario": {
    "es": "Selecciona una función y dos fallos aparentemente independientes; comprueba si comparten origen, infraestructura, energía o capacidad. Compara recuperación con y sin causa común y presenta riesgo residual.",
    "en": "Select a function and two seemingly independent failures; check shared origin, infrastructure, energy or capacity. Compare recovery with and without common cause and present residual risk.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Si la dependencia es material, practica origen y fuentes",
        "en": "For material dependency, practise origin and sources"
      },
      {
        "id": "fuel-sovereignty",
        "es": "Si es combustible, practica rutas",
        "en": "For fuel, practise routes"
      },
      {
        "id": "mission-energy",
        "es": "Si es energía, practica continuidad.",
        "en": "For energy, practise continuity."
      }
    ]
  },
  "activity-bia": {
    "es": "Identifica servicios y efecto de interrupción a distintos plazos. Acordad máximo tolerable y objetivo de recuperación; cruza dependencias y alternativas y prioriza acciones con dueños de proceso.",
    "en": "Identify services and interruption effects over different periods. Agree maximum tolerable downtime and recovery target; map dependencies and options and prioritise actions with process owners.",
    "apps": [
      {
        "id": "tass-readiness-resilience-simulator",
        "es": "Practica priorización de funciones y disponibilidad en escenarios",
        "en": "Practise function prioritisation and readiness in scenarios"
      }
    ]
  },
  "activity-earlywarning": {
    "es": "Selecciona dependencia crítica y señal previa a la interrupción, como cobertura frente a plazo. Define umbral, propietario y acción de escalación; contrasta falsos avisos y tiempo disponible para actuar.",
    "en": "Select critical dependency and warning signal such as coverage versus lead time. Define threshold, owner and escalation action; check false alerts and available action time.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Para materiales, practica dependencia y cobertura",
        "en": "For materials, practise dependency and coverage"
      },
      {
        "id": "fuel-sovereignty",
        "es": "Para combustible, practica disponibilidad ante crisis.",
        "en": "For fuel, practise availability during crises."
      }
    ]
  },
  "activity-riskcontrols": {
    "es": "Para cada control crítico identifica escenario, resultado esperado y evidencia de prueba. Compara resultado observado con criterio, revisa limitaciones y riesgo residual y asigna nuevas pruebas donde falte respaldo.",
    "en": "For each critical control identify scenario, expected result and test evidence. Compare observed result with criterion, review limits and residual risk and assign further tests where evidence is missing.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "En Comprobar practica revisión de supuestos y evidencia",
        "en": "In Validate practise assumption and evidence review"
      }
    ]
  },
  "activity-biomimicry": {
    "es": "Define función y criterio de éxito sin fijar solución. Investiga mecanismo natural pertinente, tradúcelo a concepto y compara con referencia; establece ensayo, material y limitaciones antes de proponer desarrollo.",
    "en": "Define function and success criterion without fixing a solution. Investigate relevant natural mechanism, translate it into concept and compare with baseline; set test, material and limits before proposing development.",
    "apps": [
      {
        "id": "bio-inspired-innovation-lab",
        "es": "Usa el recorrido de innovación bioinspirada para construir y contrastar una hipótesis.",
        "en": "Use the bio-inspired innovation workflow to build and challenge a hypothesis."
      }
    ]
  },
  "activity-trl": {
    "es": "Define entorno representativo, requisito y evidencia de madurez. Identifica brechas de rendimiento, fabricación, suministro y cualificación; prioriza pruebas que reduzcan incertidumbre antes de comprometer escalado.",
    "en": "Define representative environment, requirement and maturity evidence. Identify performance, manufacturing, supply and qualification gaps; prioritise uncertainty-reducing tests before committing to scale.",
    "apps": [
      {
        "id": "bio-inspired-innovation-lab",
        "es": "Practica convertir un mecanismo en hipótesis técnica y definir pruebas necesarias.",
        "en": "Practise turning a mechanism into a technical hypothesis and defining required tests.",
        "general": true
      },
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Revisa límites de evidencia y alternativas antes de formular conclusiones.",
        "en": "Review evidence limits and alternatives before drawing conclusions.",
        "general": true
      }
    ]
  },
  "activity-circulartech": {
    "es": "Caracteriza flujo recuperado y calidad exigida. Compara rendimiento, pureza, energía y capacidad de recuperación con material virgen; identifica ensayos y coste necesarios para una alternativa utilizable.",
    "en": "Characterise recovered stream and required quality. Compare yield, purity, energy and recovery capacity with virgin material; identify tests and cost needed for a usable alternative.",
    "apps": [
      {
        "id": "material-sovereignty",
        "es": "Practica decisiones de materiales y dependencia",
        "en": "Practise material and dependency decisions"
      },
      {
        "id": "year-15-challenge",
        "es": "Practica conservación de recursos y reutilización.",
        "en": "Practise resource retention and reuse."
      }
    ]
  },
  "activity-pilottech": {
    "es": "Formula hipótesis, referencia equivalente, métrica y umbral antes de probar. Recoge evidencia favorable y desfavorable, documenta incertidumbre y decide si repetir, descartar o escalar con responsable.",
    "en": "Set hypothesis, equivalent baseline, metric and threshold before testing. Collect favourable and unfavourable evidence, document uncertainty and decide whether to repeat, reject or scale with owner.",
    "apps": [
      {
        "id": "airbus-strategic-resilience-intelligence",
        "es": "Practica Cuestionar y Comprobar para contrastar alternativas, evidencia y límites de conclusión.",
        "en": "Practise Challenge and Validate to compare alternatives, evidence and conclusion limits."
      }
    ]
  }
}));
