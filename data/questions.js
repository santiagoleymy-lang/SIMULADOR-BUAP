const questionBank = [

    {
        id: 1,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "concepto-salud-enfermedad",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes afirmaciones representa mejor el concepto integral de salud?",

        options: [
            "Es exclusivamente la ausencia de enfermedades diagnosticadas",
            "Es un estado de bienestar físico, mental y social",
            "Depende únicamente del funcionamiento adecuado de los órganos",
            "Existe siempre que los estudios de laboratorio sean normales"
        ],

        correctAnswer: 1,

        explanation:
            "La salud se entiende de manera integral. No basta con que una persona carezca de una enfermedad diagnosticada; también intervienen su bienestar físico, mental y social. Por ello, parámetros biológicos normales no garantizan por sí solos un estado integral de salud.",

        keyConcept:
            "Salud integral = bienestar físico, mental y social."
    },


    {
        id: 2,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "concepto-salud-enfermedad",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una persona no presenta enfermedades diagnosticadas ni alteraciones importantes en sus estudios médicos, pero vive bajo estrés constante, aislamiento social y deterioro emocional. Desde una concepción integral de salud, ¿cuál es la interpretación más adecuada?",

        options: [
            "Debe considerarse completamente sana porque no existe enfermedad diagnosticada",
            "Solo existe un problema de salud si aparecen alteraciones físicas",
            "Su estado de salud puede estar afectado aunque no presente una enfermedad física diagnosticada",
            "El bienestar social y emocional no forma parte de la valoración de la salud"
        ],

        correctAnswer: 2,

        explanation:
            "La ausencia de enfermedad física no equivale necesariamente a salud integral. El bienestar mental y social también forma parte del estado de salud, por lo que el estrés persistente, el aislamiento y el deterioro emocional son relevantes aunque los estudios médicos sean normales.",

        keyConcept:
            "Ausencia de enfermedad no equivale necesariamente a salud integral."
    },


    {
        id: 3,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "modelos-salud-enfermedad",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Un médico estudia a un paciente con hipertensión considerando predisposición genética, alimentación, estrés laboral, dinámica familiar y acceso a servicios de salud. ¿Qué modelo está utilizando principalmente?",

        options: [
            "Modelo exclusivamente anatómico",
            "Modelo biopsicosocial",
            "Modelo exclusivamente biomédico",
            "Modelo microbiológico"
        ],

        correctAnswer: 1,

        explanation:
            "El modelo biopsicosocial analiza la enfermedad como resultado de la interacción entre factores biológicos, psicológicos y sociales. En el caso se consideran simultáneamente predisposición genética, hábitos, estrés y entorno social, por lo que el abordaje supera una explicación puramente biológica.",

        keyConcept:
            "Modelo biopsicosocial = interacción de factores biológicos, psicológicos y sociales."
    },


    {
        id: 4,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "triada-ecologica",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuáles son los tres componentes de la tríada ecológica utilizada para explicar el proceso de enfermedad?",

        options: [
            "Agente, huésped y ambiente",
            "Reservorio, vector y tratamiento",
            "Diagnóstico, pronóstico y tratamiento",
            "Prevención, enfermedad y rehabilitación"
        ],

        correctAnswer: 0,

        explanation:
            "La tríada ecológica está formada por agente, huésped y ambiente. La enfermedad puede aparecer cuando la interacción entre estos tres componentes genera condiciones favorables para que un agente afecte a un huésped susceptible.",

        keyConcept:
            "Tríada ecológica = agente + huésped + ambiente."
    },


    {
        id: 5,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "triada-ecologica",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En una comunidad circula un virus, pero una gran proporción de sus habitantes posee protección inmunológica mediante vacunación. Dentro de la tríada ecológica, ¿qué componente se ha modificado principalmente para reducir la propagación?",

        options: [
            "El agente",
            "El huésped",
            "El reservorio",
            "La puerta de salida"
        ],

        correctAnswer: 1,

        explanation:
            "La vacunación modifica la susceptibilidad del huésped al generar protección inmunológica. El virus puede seguir presente, pero una población menos susceptible dificulta que la interacción agente-huésped produzca nuevos casos.",

        keyConcept:
            "La susceptibilidad del huésped puede modificarse mediante inmunización."
    },


    {
        id: 6,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "cadena-epidemiologica",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué elemento de la cadena epidemiológica corresponde al hábitat natural donde un agente permanece, vive y puede multiplicarse?",

        options: [
            "Puerta de entrada",
            "Reservorio",
            "Huésped susceptible",
            "Mecanismo de transmisión"
        ],

        correctAnswer: 1,

        explanation:
            "El reservorio es el hábitat natural en el que un agente infeccioso vive, se mantiene y, según el agente, puede multiplicarse. Identificarlo es importante porque intervenir sobre el reservorio puede ayudar a interrumpir la transmisión.",

        keyConcept:
            "Reservorio = hábitat donde el agente se mantiene."
    },


    {
        id: 7,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "cadena-epidemiologica",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Durante un brote infeccioso se implementa una medida que evita que el microorganismo pase desde su fuente hacia nuevos individuos susceptibles, aunque el agente continúe existiendo en su reservorio. ¿Qué principio epidemiológico explica que esta intervención pueda controlar el brote?",

        options: [
            "Toda enfermedad requiere eliminar completamente al agente causal",
            "Interrumpir un eslabón de la cadena epidemiológica puede detener la transmisión",
            "El huésped susceptible carece de importancia cuando existe un reservorio",
            "La transmisión solo puede evitarse modificando genéticamente al agente"
        ],

        correctAnswer: 1,

        explanation:
            "Los eslabones de la cadena epidemiológica son interdependientes. No siempre es necesario eliminar el agente de su reservorio; si una intervención rompe eficazmente una vía necesaria para llegar a nuevos huéspedes susceptibles, la cadena de transmisión puede interrumpirse.",

        keyConcept:
            "Romper un eslabón de la cadena epidemiológica puede detener la transmisión."
    },


    {
        id: 8,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "caracteristicas-agente",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Un microorganismo tiene gran capacidad para ingresar al organismo y multiplicarse, pero solo una pequeña proporción de las personas infectadas desarrolla enfermedad clínica. ¿Qué interpretación es la más adecuada?",

        options: [
            "Presenta alta infectividad, pero su patogenicidad puede ser baja",
            "Presenta necesariamente alta virulencia y alta patogenicidad",
            "Carece de infectividad porque no todos desarrollan síntomas",
            "Su dosis infectante necesariamente es muy elevada"
        ],

        correctAnswer: 0,

        explanation:
            "La infectividad describe la capacidad de un agente para ingresar y multiplicarse en el huésped, mientras que la patogenicidad se refiere a su capacidad para producir enfermedad después de la infección. Por ello, un agente puede infectar con facilidad y aun así producir enfermedad clínica solo en una parte de los infectados.",

        keyConcept:
            "Infectividad y patogenicidad describen propiedades diferentes."
    },


    {
        id: 9,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "caracteristicas-agente",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Dos agentes infecciosos producen enfermedad con frecuencia similar, pero uno de ellos ocasiona complicaciones mucho más graves y mayor daño en los pacientes afectados. ¿Qué característica diferencia principalmente al segundo agente?",

        options: [
            "Mayor virulencia",
            "Menor infectividad",
            "Mayor período prepatogénico",
            "Menor susceptibilidad del huésped"
        ],

        correctAnswer: 0,

        explanation:
            "La virulencia expresa el grado de daño que un agente puede producir. Si dos agentes pueden causar enfermedad pero uno genera cuadros más graves, complicaciones o mayor daño, la diferencia descrita corresponde principalmente a su virulencia.",

        keyConcept:
            "Virulencia = grado de daño producido por el agente."
    },


    {
        id: 10,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "caracteristicas-agente",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un agente infeccioso puede provocar infección después de la exposición a una cantidad muy pequeña de microorganismos. ¿Qué propiedad describe directamente este fenómeno?",

        options: [
            "Alta virulencia",
            "Baja dosis infectante",
            "Baja patogenicidad",
            "Alta mortalidad"
        ],

        correctAnswer: 1,

        explanation:
            "La dosis infectante es la cantidad mínima de un agente necesaria para producir infección. Si una cantidad muy pequeña basta para establecerla, el agente posee una dosis infectante baja. Esto no indica por sí mismo qué tan grave será la enfermedad, por lo que no debe confundirse con virulencia.",

        keyConcept:
            "Dosis infectante = cantidad mínima necesaria para provocar infección."
    },



    {
        id: 11,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "historia-natural-enfermedad",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué caracteriza al período prepatogénico de la historia natural de la enfermedad?",

        options: [
            "La enfermedad ya presenta manifestaciones clínicas evidentes",
            "Existe interacción entre agente, huésped y ambiente antes de que se establezca la enfermedad",
            "El paciente presenta secuelas permanentes después de la enfermedad",
            "El diagnóstico ya ha sido confirmado mediante estudios clínicos"
        ],

        correctAnswer: 1,

        explanation:
            "En el período prepatogénico todavía no se ha establecido la enfermedad en el individuo. Existen factores relacionados con el agente, el huésped y el ambiente cuya interacción puede favorecer que posteriormente se inicie el proceso patológico.",

        keyConcept:
            "Período prepatogénico = interacción de factores antes del establecimiento de la enfermedad."
    },


    {
        id: 12,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "historia-natural-enfermedad",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una persona presenta factores de riesgo para desarrollar diabetes mellitus tipo 2, pero aún no existe evidencia de que la enfermedad se haya establecido. ¿En qué período de la historia natural de la enfermedad se encuentra?",

        options: [
            "Período prepatogénico",
            "Horizonte clínico",
            "Período clínico",
            "Etapa de secuelas"
        ],

        correctAnswer: 0,

        explanation:
            "La presencia de factores de riesgo no significa que la enfermedad ya se haya establecido. Mientras existan condiciones que favorezcan su aparición pero todavía no se haya iniciado el proceso patológico, la persona se encuentra en el período prepatogénico.",

        keyConcept:
            "Los factores de riesgo pueden estar presentes durante el período prepatogénico."
    },


    {
        id: 13,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "historia-natural-enfermedad",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué ocurre durante la etapa subclínica del período patogénico?",

        options: [
            "El proceso de enfermedad puede haber comenzado, pero todavía no existen manifestaciones clínicas evidentes",
            "El individuo únicamente presenta factores de riesgo y la enfermedad aún no se ha iniciado",
            "La enfermedad necesariamente ha producido discapacidad permanente",
            "Los signos y síntomas permiten reconocer clínicamente la enfermedad desde el primer momento"
        ],

        correctAnswer: 0,

        explanation:
            "En la etapa subclínica el proceso patológico ya puede estar desarrollándose, pero aún no produce signos o síntomas clínicamente evidentes. Pueden existir cambios biológicos detectables antes de que el paciente perciba manifestaciones de la enfermedad.",

        keyConcept:
            "Etapa subclínica = enfermedad iniciada sin manifestaciones clínicas evidentes."
    },


    {
        id: 14,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "historia-natural-enfermedad",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una enfermedad comienza a producir alteraciones biológicas detectables mediante una prueba de laboratorio, aunque la persona todavía no presenta signos ni síntomas. ¿Cuál es la interpretación más adecuada?",

        options: [
            "Permanece necesariamente en el período prepatogénico",
            "Se encuentra en una fase subclínica del período patogénico",
            "Ya alcanzó obligatoriamente la etapa de secuelas",
            "La ausencia de síntomas demuestra que no existe enfermedad"
        ],

        correctAnswer: 1,

        explanation:
            "La existencia de alteraciones biológicas indica que el proceso patológico ya se ha iniciado. Sin embargo, al no existir todavía signos o síntomas manifiestos, corresponde a una etapa subclínica del período patogénico.",

        keyConcept:
            "Un proceso patológico puede existir antes de que aparezcan signos y síntomas."
    },


    {
        id: 15,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "historia-natural-enfermedad",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué representa el horizonte clínico dentro de la historia natural de la enfermedad?",

        options: [
            "El momento en que desaparecen todos los factores de riesgo",
            "El punto a partir del cual comienzan a hacerse evidentes las manifestaciones clínicas",
            "El período previo a cualquier interacción entre huésped y ambiente",
            "El momento en que toda enfermedad produce una secuela irreversible"
        ],

        correctAnswer: 1,

        explanation:
            "El horizonte clínico marca la transición entre la fase subclínica y aquella en la que las manifestaciones de la enfermedad comienzan a ser clínicamente reconocibles. A partir de este punto pueden aparecer signos y síntomas.",

        keyConcept:
            "Horizonte clínico = aparición de manifestaciones clínicamente reconocibles."
    },


    {
        id: 16,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevencion-primaria",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es el objetivo principal de la prevención primaria?",

        options: [
            "Evitar la aparición de la enfermedad actuando antes de que se establezca",
            "Detectar exclusivamente enfermedades que ya presentan síntomas avanzados",
            "Reducir únicamente las secuelas de enfermedades crónicas",
            "Rehabilitar al paciente después de una discapacidad"
        ],

        correctAnswer: 0,

        explanation:
            "La prevención primaria actúa antes de que la enfermedad se establezca. Busca disminuir factores de riesgo y aumentar la protección del individuo o de la población para evitar que el proceso patológico llegue a desarrollarse.",

        keyConcept:
            "Prevención primaria = evitar que aparezca la enfermedad."
    },


    {
        id: 17,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevencion-primaria",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una campaña aplica vacunas a personas susceptibles con el propósito de evitar que desarrollen una enfermedad infecciosa. ¿A qué nivel de prevención corresponde principalmente?",

        options: [
            "Prevención primaria",
            "Prevención secundaria",
            "Prevención terciaria",
            "Rehabilitación"
        ],

        correctAnswer: 0,

        explanation:
            "La vacunación se realiza antes de que la enfermedad aparezca y aumenta la protección específica del huésped frente al agente. Por ello constituye una intervención de prevención primaria.",

        keyConcept:
            "Vacunación = protección específica dentro de la prevención primaria."
    },


    {
        id: 18,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevencion-secundaria",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la finalidad principal de la prevención secundaria?",

        options: [
            "Eliminar todos los factores ambientales antes de que exista riesgo",
            "Detectar y tratar oportunamente una enfermedad para limitar su progresión",
            "Rehabilitar exclusivamente a pacientes con discapacidad permanente",
            "Evitar cualquier contacto entre una población y los servicios sanitarios"
        ],

        correctAnswer: 1,

        explanation:
            "La prevención secundaria actúa cuando el proceso patológico ya puede haberse iniciado. Su propósito es identificarlo oportunamente y establecer medidas tempranas que reduzcan la progresión y las consecuencias de la enfermedad.",

        keyConcept:
            "Prevención secundaria = detección y tratamiento oportunos."
    },


    {
        id: 19,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevencion-secundaria",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una prueba de detección identifica una enfermedad en una persona que todavía no presenta manifestaciones clínicas, permitiendo iniciar tratamiento de manera temprana. ¿Por qué esta intervención corresponde a prevención secundaria y no primaria?",

        options: [
            "Porque la prevención secundaria solo se aplica a enfermedades infecciosas",
            "Porque el proceso patológico ya puede estar presente y la intervención busca detectarlo oportunamente",
            "Porque toda prueba diagnóstica se realiza después de que aparecen secuelas",
            "Porque la prevención primaria únicamente se aplica mediante medicamentos"
        ],

        correctAnswer: 1,

        explanation:
            "La diferencia fundamental es el momento de intervención. La prevención primaria busca impedir que la enfermedad se establezca, mientras que la secundaria intenta detectar tempranamente un proceso que ya puede existir, incluso antes de que aparezcan manifestaciones clínicas evidentes.",

        keyConcept:
            "Secundaria: detectar temprano una enfermedad ya iniciada. Primaria: evitar su aparición."
    },


    {
        id: 20,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevencion-terciaria",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un paciente presenta limitación funcional después de una enfermedad y comienza un programa de rehabilitación para recuperar la mayor independencia posible. ¿A qué nivel de prevención corresponde esta intervención?",

        options: [
            "Prevención primaria",
            "Prevención secundaria",
            "Prevención terciaria",
            "Protección específica"
        ],

        correctAnswer: 2,

        explanation:
            "La prevención terciaria actúa cuando la enfermedad ya ha producido daño o limitaciones. Busca reducir las consecuencias, prevenir mayor discapacidad y favorecer la rehabilitación y recuperación funcional del paciente.",

        keyConcept:
            "Prevención terciaria = limitar daño, discapacidad y favorecer rehabilitación."
    },



    {
        id: 21,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevencion-terciaria",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es uno de los objetivos principales de la prevención terciaria?",

        options: [
            "Evitar que una persona sana desarrolle una enfermedad",
            "Detectar una enfermedad antes de que aparezcan complicaciones",
            "Reducir las secuelas y favorecer la recuperación funcional",
            "Eliminar todos los factores de riesgo de una población"
        ],

        correctAnswer: 2,

        explanation:
            "La prevención terciaria interviene cuando la enfermedad ya se ha establecido y puede haber producido daño. Busca limitar las consecuencias, reducir la discapacidad y favorecer la rehabilitación y recuperación funcional.",

        keyConcept:
            "Prevención terciaria = limitar secuelas y favorecer rehabilitación."
    },


    {
        id: 22,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevencion-terciaria",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una persona que sufrió un evento vascular cerebral recibe terapia física para recuperar movilidad y autonomía. ¿Cuál es la finalidad preventiva principal de esta intervención?",

        options: [
            "Evitar la exposición inicial al agente causal",
            "Detectar la enfermedad durante una fase subclínica",
            "Reducir la discapacidad y recuperar funciones afectadas",
            "Impedir que aparezca cualquier factor de riesgo"
        ],

        correctAnswer: 2,

        explanation:
            "La enfermedad y el daño ya ocurrieron. La terapia física busca disminuir sus consecuencias y recuperar, en la medida de lo posible, las funciones afectadas. Esto corresponde a prevención terciaria.",

        keyConcept:
            "Rehabilitación después del daño = prevención terciaria."
    },


    {
        id: 23,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "niveles-prevencion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué diferencia fundamental existe entre prevención primaria y prevención secundaria?",

        options: [
            "La primaria actúa antes de que se establezca la enfermedad; la secundaria busca detectarla y tratarla oportunamente",
            "La primaria únicamente utiliza vacunas y la secundaria únicamente medicamentos",
            "La secundaria ocurre antes que la primaria",
            "La primaria se utiliza solo en personas enfermas y la secundaria solo en personas sanas"
        ],

        correctAnswer: 0,

        explanation:
            "La diferencia principal se encuentra en el momento de intervención. La prevención primaria busca evitar que la enfermedad aparezca, mientras que la secundaria interviene cuando el proceso puede haberse iniciado y busca detectarlo y tratarlo oportunamente.",

        keyConcept:
            "Primaria = evitar aparición. Secundaria = detección y tratamiento oportunos."
    },


    {
        id: 24,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "niveles-prevencion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "En una población se realizan tres intervenciones: vacunación, detección temprana mediante pruebas de tamizaje y rehabilitación de pacientes con secuelas. ¿Cuál es el orden correcto de los niveles de prevención correspondientes?",

        options: [
            "Secundaria, primaria y terciaria",
            "Primaria, secundaria y terciaria",
            "Terciaria, secundaria y primaria",
            "Primaria, terciaria y secundaria"
        ],

        correctAnswer: 1,

        explanation:
            "La vacunación busca evitar la aparición de la enfermedad y corresponde a prevención primaria. El tamizaje busca detectar oportunamente un proceso ya iniciado y corresponde a prevención secundaria. La rehabilitación busca disminuir consecuencias y corresponde a prevención terciaria.",

        keyConcept:
            "Vacunación → primaria; tamizaje → secundaria; rehabilitación → terciaria."
    },


    {
        id: 25,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "promocion-salud",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes acciones corresponde principalmente a promoción de la salud?",

        options: [
            "Fomentar hábitos saludables mediante educación para la salud",
            "Realizar una biopsia para confirmar un diagnóstico",
            "Aplicar rehabilitación después de una lesión",
            "Tratar una infección ya diagnosticada"
        ],

        correctAnswer: 0,

        explanation:
            "La promoción de la salud busca fortalecer conductas y condiciones que favorezcan el bienestar. La educación para la salud puede fomentar alimentación adecuada, actividad física, higiene y otras prácticas saludables.",

        keyConcept:
            "Promoción de la salud = fortalecer condiciones y conductas favorables para la salud."
    },


    {
        id: 26,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "promocion-salud",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una escuela desarrolla talleres sobre alimentación equilibrada, actividad física y hábitos de sueño dirigidos a todos sus estudiantes. ¿Qué estrategia representa principalmente?",

        options: [
            "Rehabilitación",
            "Diagnóstico temprano",
            "Promoción de la salud",
            "Tratamiento específico"
        ],

        correctAnswer: 2,

        explanation:
            "Los talleres buscan mejorar conocimientos y conductas relacionadas con el bienestar antes de que exista necesariamente una enfermedad. Por ello constituyen una estrategia de promoción de la salud.",

        keyConcept:
            "La promoción de la salud busca mejorar hábitos y capacidades para cuidar la salud."
    },


    {
        id: 27,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "proteccion-especifica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué distingue a la protección específica dentro de la prevención primaria?",

        options: [
            "Se dirige contra riesgos o enfermedades particulares",
            "Se aplica únicamente después de que aparecen secuelas",
            "Su objetivo principal es confirmar diagnósticos",
            "Solo puede realizarse en hospitales"
        ],

        correctAnswer: 0,

        explanation:
            "La protección específica comprende medidas dirigidas frente a riesgos determinados. A diferencia de acciones generales de promoción de la salud, busca aumentar la protección ante problemas concretos.",

        keyConcept:
            "Protección específica = medidas dirigidas frente a riesgos determinados."
    },


    {
        id: 28,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "proteccion-especifica",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Cuál de las siguientes acciones constituye un ejemplo de protección específica?",

        options: [
            "Promover relaciones sociales saludables",
            "Aplicar una vacuna contra una enfermedad determinada",
            "Realizar rehabilitación después de una fractura",
            "Confirmar mediante estudios una enfermedad sintomática"
        ],

        correctAnswer: 1,

        explanation:
            "La vacunación proporciona protección frente a una enfermedad específica y se realiza antes de que esta aparezca. Por ello forma parte de la protección específica dentro de la prevención primaria.",

        keyConcept:
            "La vacunación es un ejemplo clásico de protección específica."
    },


    {
        id: 29,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tamizaje",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es el propósito principal de una prueba de tamizaje aplicada a una población aparentemente sana?",

        options: [
            "Establecer por sí sola un diagnóstico definitivo en todos los casos",
            "Identificar personas con mayor probabilidad de presentar una enfermedad para realizar una evaluación posterior",
            "Sustituir completamente la valoración clínica",
            "Rehabilitar a las personas que ya presentan secuelas"
        ],

        correctAnswer: 1,

        explanation:
            "El tamizaje busca identificar dentro de una población aparentemente sana a personas que podrían presentar una enfermedad o tener una mayor probabilidad de padecerla. Un resultado de tamizaje generalmente requiere evaluación posterior para confirmar o descartar el diagnóstico.",

        keyConcept:
            "Tamizaje = detección inicial de personas que requieren evaluación diagnóstica posterior."
    },


    {
        id: 30,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tamizaje",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una prueba de tamizaje resulta positiva en una persona sin síntomas. ¿Cuál es la conducta conceptualmente más adecuada?",

        options: [
            "Considerar automáticamente confirmado el diagnóstico",
            "Ignorar el resultado porque la persona no presenta síntomas",
            "Realizar la evaluación correspondiente para confirmar o descartar la enfermedad",
            "Iniciar rehabilitación independientemente del diagnóstico"
        ],

        correctAnswer: 2,

        explanation:
            "Una prueba de tamizaje identifica personas que requieren una evaluación adicional, pero un resultado positivo no necesariamente constituye un diagnóstico definitivo. Debe realizarse el proceso diagnóstico correspondiente para confirmar o descartar la enfermedad.",

        keyConcept:
            "Un tamizaje positivo requiere evaluación confirmatoria."
    },

    {
        id: 31,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "incidencia",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué mide principalmente la incidencia de una enfermedad?",

        options: [
            "El número total de personas que presentan la enfermedad en un momento determinado",
            "La aparición de casos nuevos de la enfermedad en una población durante un período determinado",
            "El número de personas que han fallecido por cualquier causa",
            "La proporción de personas que reciben tratamiento"
        ],

        correctAnswer: 1,

        explanation:
            "La incidencia se relaciona con la aparición de casos nuevos de una enfermedad dentro de una población susceptible durante un período determinado. Por ello permite estudiar la ocurrencia de nuevos eventos y aproximarse al riesgo de desarrollar la enfermedad.",

        keyConcept:
            "Incidencia = casos nuevos durante un período determinado."
    },


    {
        id: 32,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "incidencia",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Al inicio de un año, 1,000 personas susceptibles son observadas para detectar una enfermedad. Durante ese año aparecen 50 casos nuevos. ¿Cuál es la incidencia acumulada en ese período?",

        options: [
            "0.5%",
            "5%",
            "20%",
            "50%"
        ],

        correctAnswer: 1,

        explanation:
            "La incidencia acumulada se obtiene dividiendo el número de casos nuevos entre la población susceptible al inicio del período. En este caso, 50 dividido entre 1,000 es 0.05, equivalente al 5%.",

        keyConcept:
            "Incidencia acumulada = casos nuevos / población susceptible al inicio."
    },


    {
        id: 33,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevalencia",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué representa la prevalencia de una enfermedad?",

        options: [
            "Únicamente los casos nuevos que aparecen durante un período",
            "La frecuencia de personas que presentan la enfermedad en una población en un momento o período determinado",
            "Únicamente las muertes causadas por la enfermedad",
            "La probabilidad de que una prueba diagnóstica resulte positiva"
        ],

        correctAnswer: 1,

        explanation:
            "La prevalencia expresa qué proporción de una población presenta una enfermedad en un momento o durante un período determinado. Incluye los casos existentes que cumplen con la condición estudiada, no solamente los casos nuevos.",

        keyConcept:
            "Prevalencia = casos existentes en una población."
    },


    {
        id: 34,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "prevalencia",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En una comunidad de 2,000 habitantes, 200 personas presentan una enfermedad determinada al momento de realizar un estudio. ¿Cuál es la prevalencia en ese momento?",

        options: [
            "1%",
            "5%",
            "10%",
            "20%"
        ],

        correctAnswer: 2,

        explanation:
            "La prevalencia puntual se calcula dividiendo el número de personas que presentan la enfermedad entre la población total estudiada. 200 dividido entre 2,000 equivale a 0.10, es decir, 10%.",

        keyConcept:
            "Prevalencia puntual = casos existentes / población total."
    },


    {
        id: 35,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "incidencia-prevalencia",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Cuál de las siguientes afirmaciones diferencia correctamente incidencia y prevalencia?",

        options: [
            "La incidencia considera casos nuevos, mientras que la prevalencia refleja los casos existentes",
            "La incidencia mide únicamente mortalidad y la prevalencia únicamente natalidad",
            "La prevalencia solo puede utilizarse en enfermedades infecciosas",
            "Ambas medidas representan exactamente el mismo fenómeno"
        ],

        correctAnswer: 0,

        explanation:
            "La incidencia se enfoca en la aparición de casos nuevos y permite estudiar la ocurrencia de enfermedad durante un período. La prevalencia describe la carga existente de enfermedad en una población determinada.",

        keyConcept:
            "Incidencia = casos nuevos; prevalencia = casos existentes."
    },


    {
        id: 36,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "incidencia-prevalencia",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos enfermedades presentan una incidencia anual similar, pero una de ellas suele durar muchos años mientras que la otra se resuelve rápidamente. ¿Cuál tendría, en condiciones comparables, mayor prevalencia?",

        options: [
            "La enfermedad de mayor duración",
            "La enfermedad de menor duración",
            "Necesariamente ambas tendrían prevalencia idéntica",
            "La duración de la enfermedad nunca influye en la prevalencia"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando otros factores son comparables, una enfermedad de larga duración puede acumular más casos existentes en la población y presentar mayor prevalencia. Por ello, la prevalencia depende no solo de la aparición de casos, sino también de cuánto tiempo permanecen como casos.",

        keyConcept:
            "Una mayor duración de la enfermedad puede aumentar su prevalencia."
    },


    {
        id: 37,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "morbilidad",

        difficulty: "facil",
        type: "conceptual",

        question:
            "En epidemiología, ¿a qué se refiere principalmente el concepto de morbilidad?",

        options: [
            "A la frecuencia o presencia de enfermedad en una población",
            "Exclusivamente al número de nacimientos registrados",
            "Únicamente a las muertes ocurridas en hospitales",
            "Al número de profesionales de salud disponibles"
        ],

        correctAnswer: 0,

        explanation:
            "La morbilidad se relaciona con la presencia y frecuencia de enfermedades o problemas de salud dentro de una población. Puede analizarse mediante diferentes indicadores dependiendo del fenómeno estudiado.",

        keyConcept:
            "Morbilidad = frecuencia o presencia de enfermedad en una población."
    },


    {
        id: 38,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "mortalidad",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué describe una medida de mortalidad?",

        options: [
            "La frecuencia de defunciones en una población durante un período determinado",
            "La cantidad de casos nuevos de una enfermedad sin considerar defunciones",
            "La capacidad de una prueba para detectar personas enfermas",
            "La cantidad de personas que reciben medidas preventivas"
        ],

        correctAnswer: 0,

        explanation:
            "Las medidas de mortalidad permiten estudiar la ocurrencia de defunciones en una población y período determinados. Dependiendo del indicador, pueden analizarse todas las causas o causas específicas.",

        keyConcept:
            "Mortalidad = ocurrencia de defunciones en una población."
    },


    {
        id: 39,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "mortalidad",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Si se desea comparar la frecuencia de muertes por una enfermedad entre dos poblaciones de tamaños muy diferentes, ¿por qué resulta más útil emplear una tasa que comparar únicamente el número absoluto de defunciones?",

        options: [
            "Porque una tasa relaciona los eventos con el tamaño de la población correspondiente",
            "Porque las tasas eliminan cualquier diferencia entre las poblaciones",
            "Porque el número absoluto nunca proporciona información útil",
            "Porque una tasa siempre debe expresarse como un número entero"
        ],

        correctAnswer: 0,

        explanation:
            "Los números absolutos no consideran directamente el tamaño de las poblaciones. Una tasa relaciona la ocurrencia del evento con la población correspondiente, lo que permite realizar comparaciones más informativas, aunque otros factores también pueden requerir consideración.",

        keyConcept:
            "Las tasas relacionan la frecuencia de eventos con la población en la que ocurren."
    },


    {
        id: 40,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "letalidad",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué expresa principalmente la letalidad de una enfermedad?",

        options: [
            "La proporción de personas enfermas que fallecen a causa de esa enfermedad",
            "La proporción de toda la población que desarrolla cualquier enfermedad",
            "El número de casos nuevos independientemente de su desenlace",
            "La cantidad total de habitantes expuestos a un factor de riesgo"
        ],

        correctAnswer: 0,

        explanation:
            "La letalidad relaciona las defunciones ocasionadas por una enfermedad con el número de personas que presentan esa enfermedad. Por ello aporta información sobre la gravedad del padecimiento entre los casos afectados.",

        keyConcept:
            "Letalidad = muertes por una enfermedad entre quienes presentan esa enfermedad."
    },

    {
        id: 41,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "riesgo-epidemiologico",

        difficulty: "facil",
        type: "conceptual",

        question:
            "En epidemiología, ¿qué expresa el riesgo de desarrollar una enfermedad?",

        options: [
            "La probabilidad de que ocurra la enfermedad en una población susceptible durante un período determinado",
            "El número total de hospitales disponibles en una población",
            "La cantidad de personas que ya se recuperaron de una enfermedad",
            "La proporción de pruebas diagnósticas realizadas"
        ],

        correctAnswer: 0,

        explanation:
            "El riesgo representa la probabilidad de que una persona perteneciente a una población susceptible desarrolle un evento de salud durante un período determinado. Su interpretación requiere definir tanto la población como el intervalo de tiempo considerado.",

        keyConcept:
            "Riesgo = probabilidad de presentar un evento durante un período determinado."
    },


    {
        id: 42,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "riesgo-epidemiologico",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En un grupo de 500 personas inicialmente libres de una enfermedad aparecen 25 casos nuevos durante un año. ¿Qué proporción del grupo desarrolló la enfermedad durante ese período?",

        options: [
            "2%",
            "5%",
            "10%",
            "20%"
        ],

        correctAnswer: 1,

        explanation:
            "Se divide el número de casos nuevos entre la población inicialmente susceptible: 25 entre 500 equivale a 0.05, es decir, 5%. Esta proporción permite expresar el riesgo acumulado observado durante el período.",

        keyConcept:
            "25 / 500 = 0.05 = 5%."
    },


    {
        id: 43,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tasas-epidemiologicas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Por qué los indicadores epidemiológicos suelen relacionar el número de eventos con una población de referencia?",

        options: [
            "Porque permite interpretar la frecuencia del evento considerando el tamaño de la población",
            "Porque convierte cualquier asociación en una relación causal",
            "Porque elimina automáticamente todas las diferencias entre poblaciones",
            "Porque evita definir el período en el que ocurrieron los eventos"
        ],

        correctAnswer: 0,

        explanation:
            "Relacionar los eventos con una población de referencia permite interpretar su frecuencia de manera más adecuada que utilizando únicamente números absolutos. Para una interpretación correcta también debe considerarse el período y la población en riesgo correspondiente.",

        keyConcept:
            "Un indicador epidemiológico debe interpretarse respecto de la población a la que corresponde."
    },


    {
        id: 44,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tasas-epidemiologicas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "La población A registra 100 casos de una enfermedad entre 10,000 habitantes y la población B registra 150 casos entre 100,000 habitantes durante el mismo período. ¿Qué conclusión es correcta al comparar la proporción de casos?",

        options: [
            "La población B presenta mayor proporción porque tiene más casos absolutos",
            "La población A presenta mayor proporción de casos respecto de su tamaño",
            "Ambas poblaciones presentan exactamente la misma proporción",
            "No puede realizarse ninguna comparación utilizando esos datos"
        ],

        correctAnswer: 1,

        explanation:
            "En la población A, 100 de 10,000 representan 1%. En la población B, 150 de 100,000 representan 0.15%. Aunque B tiene más casos absolutos, A presenta una proporción mayor respecto de su población.",

        keyConcept:
            "Los números absolutos deben relacionarse con el tamaño de la población para compararlos."
    },


    {
        id: 45,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "endemia",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué describe mejor una enfermedad endémica?",

        options: [
            "Una enfermedad que mantiene una presencia habitual o esperada en determinada población o región",
            "Cualquier enfermedad que aparece por primera vez en una sola persona",
            "Una enfermedad que necesariamente afecta simultáneamente a todos los continentes",
            "Una enfermedad que ha sido completamente eliminada de una región"
        ],

        correctAnswer: 0,

        explanation:
            "El término endemia se utiliza cuando una enfermedad o agente mantiene una presencia habitual dentro de una población o zona geográfica determinada. Su frecuencia puede variar, pero existe un nivel esperado de ocurrencia.",

        keyConcept:
            "Endemia = presencia habitual de una enfermedad en una población o región."
    },


    {
        id: 46,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "epidemia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes situaciones describe mejor una epidemia?",

        options: [
            "La aparición de casos por encima de lo esperado en una población, lugar y período determinados",
            "La presencia constante de una enfermedad dentro de sus niveles habituales",
            "La desaparición definitiva de una enfermedad en todo el mundo",
            "La existencia de un único factor de riesgo sin casos de enfermedad"
        ],

        correctAnswer: 0,

        explanation:
            "Una epidemia implica una ocurrencia de casos superior a la esperada para una población, área y período determinados. Para reconocerla es necesario considerar cuál es el comportamiento esperado del evento estudiado.",

        keyConcept:
            "Epidemia = ocurrencia de casos por encima de lo esperado."
    },


    {
        id: 47,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "brote",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Después de una comida realizada durante un evento escolar, numerosos asistentes desarrollan una enfermedad gastrointestinal relacionada con una fuente común. ¿Qué término describe mejor esta situación?",

        options: [
            "Brote",
            "Endemia",
            "Erradicación",
            "Rehabilitación"
        ],

        correctAnswer: 0,

        explanation:
            "Un brote corresponde a la aparición de casos relacionados epidemiológicamente en un contexto delimitado, como una institución, evento o comunidad. En este caso existe además una posible exposición común que debe investigarse.",

        keyConcept:
            "Brote = aumento localizado de casos relacionados en un contexto determinado."
    },


    {
        id: 48,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "pandemia",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué característica distingue principalmente a una pandemia?",

        options: [
            "Su propagación extensa a través de múltiples países o regiones del mundo",
            "Que necesariamente presente una letalidad extremadamente alta",
            "Que solo afecte a una comunidad pequeña",
            "Que todos los habitantes del mundo desarrollen la enfermedad"
        ],

        correctAnswer: 0,

        explanation:
            "El concepto de pandemia se relaciona principalmente con una propagación geográfica muy extensa de una epidemia, que alcanza múltiples países o regiones. El término no implica por sí mismo una gravedad o letalidad determinada.",

        keyConcept:
            "Pandemia = propagación epidémica de gran extensión geográfica."
    },


    {
        id: 49,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "vigilancia-epidemiologica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una función esencial de la vigilancia epidemiológica?",

        options: [
            "Recolectar, analizar e interpretar información de salud para orientar acciones",
            "Sustituir completamente la atención médica individual",
            "Registrar información sin analizarla ni utilizarla",
            "Realizar únicamente estudios de laboratorio experimentales"
        ],

        correctAnswer: 0,

        explanation:
            "La vigilancia epidemiológica implica la obtención sistemática de información, su análisis e interpretación y su utilización para orientar decisiones y acciones de prevención y control de problemas de salud.",

        keyConcept:
            "Vigilancia epidemiológica = información sistemática utilizada para orientar acciones de salud."
    },


    {
        id: 50,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "vigilancia-epidemiologica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un sistema de salud detecta un aumento inesperado de casos de una enfermedad en una región. ¿Cuál es la respuesta epidemiológica inicial más adecuada?",

        options: [
            "Ignorar el aumento hasta que exista una gran cantidad de defunciones",
            "Verificar la información, caracterizar los casos e investigar si existe un aumento real y sus posibles causas",
            "Concluir inmediatamente que existe una pandemia",
            "Suspender permanentemente toda actividad de vigilancia"
        ],

        correctAnswer: 1,

        explanation:
            "Ante un aumento inesperado deben verificarse los datos y caracterizarse los casos según variables relevantes como persona, lugar y tiempo. Esto permite determinar si el incremento es real, valorar su magnitud y orientar posteriormente la investigación y las medidas de control.",

        keyConcept:
            "Ante un aumento inesperado: verificar, caracterizar e investigar antes de establecer conclusiones."
    },

    {
        id: 51,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "epidemiologia-descriptiva",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es el propósito principal de la epidemiología descriptiva?",

        options: [
            "Describir la distribución de los eventos de salud según características de persona, lugar y tiempo",
            "Demostrar por sí sola que un factor es la causa de una enfermedad",
            "Determinar exclusivamente el tratamiento farmacológico de cada paciente",
            "Estudiar únicamente enfermedades hereditarias"
        ],

        correctAnswer: 0,

        explanation:
            "La epidemiología descriptiva estudia cómo se distribuyen los eventos de salud en una población. Para ello analiza características relacionadas con las personas afectadas, el lugar donde ocurren y su comportamiento a través del tiempo.",

        keyConcept:
            "Epidemiología descriptiva = distribución por persona, lugar y tiempo."
    },


    {
        id: 52,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "persona-lugar-tiempo",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Durante la investigación de un brote se registran la edad de los pacientes, la colonia donde viven y la fecha en que comenzaron los síntomas. ¿Qué enfoque epidemiológico se está utilizando?",

        options: [
            "Descripción según persona, lugar y tiempo",
            "Rehabilitación comunitaria",
            "Prevención terciaria",
            "Diagnóstico molecular exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "La edad corresponde a una característica de persona, la colonia permite analizar el lugar y la fecha de inicio permite estudiar el tiempo. Estas tres dimensiones son fundamentales para describir epidemiológicamente un evento.",

        keyConcept:
            "Persona, lugar y tiempo permiten caracterizar la distribución de un evento de salud."
    },


    {
        id: 53,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "variable-persona",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes variables corresponde principalmente a la dimensión de persona en epidemiología descriptiva?",

        options: [
            "Edad",
            "Municipio donde ocurrió el evento",
            "Mes en que inició la enfermedad",
            "Año en que se realizó el estudio"
        ],

        correctAnswer: 0,

        explanation:
            "Las variables de persona describen características de los individuos, como edad, sexo y otras condiciones relevantes. El municipio corresponde a lugar, mientras que el mes y el año corresponden a variables temporales.",

        keyConcept:
            "Persona = características de los individuos afectados."
    },


    {
        id: 54,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "variable-lugar",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un investigador encuentra que una enfermedad presenta una frecuencia considerablemente mayor en determinadas comunidades que en otras. ¿Qué dimensión descriptiva está analizando principalmente?",

        options: [
            "Persona",
            "Lugar",
            "Tiempo",
            "Letalidad"
        ],

        correctAnswer: 1,

        explanation:
            "Comparar la frecuencia de una enfermedad entre comunidades, regiones u otras áreas geográficas corresponde al análisis de lugar. Este análisis puede ayudar a identificar patrones espaciales y posibles exposiciones relacionadas con determinadas zonas.",

        keyConcept:
            "Lugar = distribución geográfica de los eventos de salud."
    },


    {
        id: 55,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "variable-tiempo",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Los casos de una enfermedad aumentan repetidamente durante determinados meses del año y disminuyen durante otros. ¿Qué patrón epidemiológico se está observando?",

        options: [
            "Variación estacional",
            "Distribución exclusivamente genética",
            "Error diagnóstico obligatorio",
            "Prevalencia puntual"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando la frecuencia de un evento presenta cambios que se repiten en determinadas épocas del año se habla de variación estacional. El análisis temporal permite reconocer estos patrones y formular hipótesis sobre los factores relacionados.",

        keyConcept:
            "Variación estacional = patrón que cambia de manera relacionada con épocas del año."
    },


    {
        id: 56,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "curva-epidemica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué información representa principalmente una curva epidémica?",

        options: [
            "La distribución de los casos de un evento según el tiempo de aparición",
            "La ubicación anatómica de una enfermedad",
            "La sensibilidad y especificidad de una prueba diagnóstica",
            "La cantidad de hospitales disponibles en cada región"
        ],

        correctAnswer: 0,

        explanation:
            "Una curva epidémica representa gráficamente la distribución de los casos según su momento de aparición. Su forma puede aportar información sobre el comportamiento temporal del brote y ayudar a orientar hipótesis sobre la exposición.",

        keyConcept:
            "Curva epidémica = distribución temporal de los casos."
    },


    {
        id: 57,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "fuentes-informacion",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Por qué son importantes los registros de nacimientos, defunciones y enfermedades para la salud pública?",

        options: [
            "Porque proporcionan información que permite analizar el estado de salud de una población",
            "Porque sustituyen completamente cualquier investigación epidemiológica",
            "Porque solamente sirven para conocer datos administrativos sin utilidad sanitaria",
            "Porque permiten establecer causalidad sin realizar ningún análisis adicional"
        ],

        correctAnswer: 0,

        explanation:
            "Los registros de eventos vitales y de salud constituyen fuentes de información importantes para estudiar características de una población, identificar tendencias y apoyar la planeación, vigilancia y evaluación de acciones sanitarias.",

        keyConcept:
            "Los registros de salud aportan datos para analizar y vigilar el estado de salud poblacional."
    },


    {
        id: 58,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "estudio-transversal",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Un estudio evalúa simultáneamente la presencia de una enfermedad y determinadas características de los participantes en un momento específico. ¿Qué diseño describe mejor esta situación?",

        options: [
            "Estudio transversal",
            "Ensayo clínico aleatorizado",
            "Estudio de cohorte necesariamente prospectivo",
            "Reporte de intervención quirúrgica"
        ],

        correctAnswer: 0,

        explanation:
            "Un estudio transversal observa una población en un momento o período definido y permite estudiar la frecuencia de determinadas condiciones y su relación con otras características medidas en ese contexto.",

        keyConcept:
            "Estudio transversal = observación de exposición y/o enfermedad en un momento definido."
    },


    {
        id: 59,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "estudio-casos-controles",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica define principalmente a un estudio de casos y controles?",

        options: [
            "Compara personas con el evento de interés y personas sin él para investigar exposiciones previas",
            "Asigna obligatoriamente una intervención experimental a todos los participantes",
            "Incluye únicamente personas sanas y espera a que todas desarrollen una enfermedad",
            "Mide exclusivamente la prevalencia en un único momento"
        ],

        correctAnswer: 0,

        explanation:
            "Los estudios de casos y controles parten de grupos definidos por la presencia o ausencia del evento estudiado. Posteriormente se compara la frecuencia de exposiciones previas para investigar posibles asociaciones.",

        keyConcept:
            "Casos y controles = partir del desenlace y comparar exposiciones previas."
    },


    {
        id: 60,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "estudio-cohorte",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un grupo de personas expuestas a determinado factor y otro grupo no expuesto son seguidos para observar la aparición posterior de una enfermedad. ¿Qué tipo de diseño epidemiológico representa mejor este estudio?",

        options: [
            "Estudio de cohorte",
            "Estudio de casos y controles",
            "Estudio transversal",
            "Serie de casos"
        ],

        correctAnswer: 0,

        explanation:
            "En un estudio de cohorte se comparan grupos según su exposición y se observa la ocurrencia del desenlace de interés. Este diseño permite estudiar la aparición de casos en los grupos y comparar la frecuencia del evento entre expuestos y no expuestos.",

        keyConcept:
            "Cohorte = partir de la exposición y observar posteriormente el desenlace."
    },

    {
        id: 61,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "estudio-experimental",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica distingue principalmente a un estudio experimental de uno observacional?",

        options: [
            "El investigador asigna o modifica una intervención o exposición",
            "El investigador únicamente registra eventos pasados",
            "Todos los participantes presentan necesariamente la enfermedad",
            "No se comparan grupos"
        ],

        correctAnswer: 0,

        explanation:
            "En los estudios experimentales el investigador interviene deliberadamente, por ejemplo asignando un tratamiento o una medida preventiva. En los estudios observacionales, en cambio, las exposiciones y los eventos se estudian sin que el investigador los asigne.",

        keyConcept:
            "Estudio experimental = el investigador asigna una intervención o exposición."
    },


    {
        id: 62,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "ensayo-clinico",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un grupo de participantes recibe un nuevo tratamiento y otro recibe el tratamiento estándar. Posteriormente se comparan los resultados clínicos entre ambos grupos. ¿Qué diseño describe mejor este estudio?",

        options: [
            "Estudio transversal",
            "Ensayo clínico",
            "Estudio de casos y controles",
            "Estudio ecológico"
        ],

        correctAnswer: 1,

        explanation:
            "Un ensayo clínico evalúa una intervención en participantes y compara sus resultados con otro grupo, que puede recibir el tratamiento estándar, placebo cuando sea apropiado u otra intervención. Su objetivo es estudiar los efectos de la intervención.",

        keyConcept:
            "Ensayo clínico = comparación de intervenciones y sus resultados."
    },


    {
        id: 63,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "aleatorizacion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Cuál es una finalidad importante de asignar aleatoriamente a los participantes entre los grupos de un ensayo clínico?",

        options: [
            "Garantizar que todos los participantes tengan exactamente el mismo resultado",
            "Favorecer que las características de los participantes se distribuyan de manera comparable entre los grupos",
            "Eliminar la necesidad de analizar los resultados",
            "Asegurar que el tratamiento experimental siempre sea superior"
        ],

        correctAnswer: 1,

        explanation:
            "La aleatorización ayuda a distribuir entre los grupos tanto factores conocidos como desconocidos que podrían influir en el resultado. Esto mejora la comparabilidad y reduce el riesgo de determinados sesgos y factores de confusión.",

        keyConcept:
            "Aleatorización = favorecer grupos comparables y reducir confusión."
    },


    {
        id: 64,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "riesgo-relativo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué compara el riesgo relativo en un estudio epidemiológico?",

        options: [
            "El riesgo del evento entre expuestos con el riesgo entre no expuestos",
            "El número de hospitales de dos poblaciones",
            "La prevalencia de dos enfermedades sin considerar exposición",
            "La sensibilidad con la especificidad de una misma prueba"
        ],

        correctAnswer: 0,

        explanation:
            "El riesgo relativo compara el riesgo de presentar un evento en el grupo expuesto con el riesgo observado en el grupo no expuesto. Esta medida permite valorar la fuerza de asociación entre una exposición y un desenlace.",

        keyConcept:
            "RR = riesgo en expuestos / riesgo en no expuestos."
    },


    {
        id: 65,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "riesgo-relativo",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "En una cohorte, el 20% de las personas expuestas a un factor desarrolla una enfermedad, mientras que entre las no expuestas la enfermedad aparece en el 5%. ¿Cuál es el riesgo relativo?",

        options: [
            "0.25",
            "2",
            "4",
            "15"
        ],

        correctAnswer: 2,

        explanation:
            "El riesgo relativo se obtiene dividiendo el riesgo entre expuestos entre el riesgo entre no expuestos. En este caso, 0.20 dividido entre 0.05 es igual a 4. El grupo expuesto presentó cuatro veces el riesgo observado en el grupo no expuesto.",

        keyConcept:
            "RR = 0.20 / 0.05 = 4."
    },


    {
        id: 66,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "interpretacion-riesgo-relativo",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si un estudio obtiene un riesgo relativo de 1 para la asociación entre una exposición y una enfermedad, ¿qué indica ese valor?",

        options: [
            "El riesgo observado es igual en expuestos y no expuestos",
            "La exposición multiplica el riesgo por diez",
            "La exposición necesariamente evita la enfermedad",
            "Todos los participantes expuestos desarrollaron la enfermedad"
        ],

        correctAnswer: 0,

        explanation:
            "Un riesgo relativo de 1 indica que el riesgo del evento es igual en los grupos comparados. Valores mayores de 1 pueden indicar una asociación positiva y valores menores de 1 una asociación inversa, aunque la interpretación completa requiere considerar la incertidumbre y el diseño del estudio.",

        keyConcept:
            "RR = 1 indica igualdad de riesgo entre los grupos comparados."
    },


    {
        id: 67,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "odds-ratio",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué medida de asociación se utiliza frecuentemente en los estudios de casos y controles?",

        options: [
            "Odds ratio",
            "Prevalencia puntual exclusivamente",
            "Tasa bruta de natalidad",
            "Valor predictivo negativo"
        ],

        correctAnswer: 0,

        explanation:
            "El odds ratio es una medida de asociación utilizada ampliamente en estudios de casos y controles. Permite comparar las odds de exposición entre casos y controles y evaluar la asociación entre una exposición y un desenlace.",

        keyConcept:
            "Odds ratio = medida de asociación característica de estudios de casos y controles."
    },


    {
        id: 68,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "asociacion-causalidad",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Un estudio encuentra una asociación estadística entre una exposición y una enfermedad. ¿Cuál es la interpretación más adecuada?",

        options: [
            "La asociación demuestra automáticamente que la exposición causa la enfermedad",
            "La asociación puede ser relevante, pero por sí sola no demuestra causalidad",
            "Toda asociación estadística es consecuencia de un error",
            "Una asociación solo puede existir en estudios experimentales"
        ],

        correctAnswer: 1,

        explanation:
            "Encontrar una asociación no demuestra automáticamente una relación causal. La asociación puede estar influida por azar, sesgos, factores de confusión u otras explicaciones. La inferencia causal requiere valorar el conjunto de la evidencia disponible.",

        keyConcept:
            "Asociación no equivale automáticamente a causalidad."
    },


    {
        id: 69,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "sesgo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué se entiende por sesgo en una investigación epidemiológica?",

        options: [
            "Un error sistemático que puede distorsionar la estimación de una asociación o resultado",
            "Cualquier diferencia biológica entre dos personas",
            "La variación aleatoria que desaparece obligatoriamente en estudios pequeños",
            "Una medida utilizada para calcular incidencia"
        ],

        correctAnswer: 0,

        explanation:
            "Un sesgo es un error sistemático relacionado con el diseño, la selección de participantes, la obtención de información u otros procesos del estudio. Puede producir una estimación distorsionada de la relación que se intenta estudiar.",

        keyConcept:
            "Sesgo = error sistemático que puede distorsionar los resultados."
    },


    {
        id: 70,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "confusion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un estudio encuentra asociación entre el consumo de café y una enfermedad. Sin embargo, las personas que consumen más café también presentan con mayor frecuencia otra exposición relacionada con la enfermedad. ¿Qué fenómeno debe considerarse al interpretar los resultados?",

        options: [
            "Factor de confusión",
            "Prevalencia puntual",
            "Sensibilidad diagnóstica",
            "Inmunidad colectiva"
        ],

        correctAnswer: 0,

        explanation:
            "Un factor de confusión es una variable asociada tanto con la exposición estudiada como con el desenlace y que puede distorsionar la asociación observada entre ambos. Por ello debe identificarse y controlarse mediante el diseño o el análisis del estudio.",

        keyConcept:
            "Confusión = una tercera variable puede distorsionar la asociación entre exposición y desenlace."
    },

        {
    id: 71,
    module: "premedicina",
    topic: "salud-publica",
    subtopic: "tamizaje",

    difficulty: "medio",
    type: "aplicacion",

    question:
        "¿Cuál es una característica fundamental de una prueba utilizada para tamizaje poblacional?",

    options: [
        "Debe confirmar por sí sola todos los diagnósticos",
        "Debe aplicarse únicamente a personas con diagnóstico confirmado",
        "Debe ser útil para identificar personas que podrían requerir una evaluación diagnóstica posterior",
        "Debe tener obligatoriamente una especificidad del 100 %"
    ],

    correctAnswer: 2,

    explanation:
        "El tamizaje busca identificar dentro de una población aparentemente sana a personas con mayor probabilidad de presentar una condición y que pueden beneficiarse de una evaluación diagnóstica posterior.",

    keyConcept:
        "Tamizaje → identificación inicial de personas que requieren evaluación posterior."
    
},


    {
        id: 72,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "sensibilidad",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué representa la sensibilidad de una prueba diagnóstica?",

        options: [
            "La capacidad para identificar correctamente a las personas que tienen la enfermedad",
            "La capacidad para identificar correctamente a las personas que no tienen la enfermedad",
            "La proporción de personas enfermas dentro de toda la población",
            "La probabilidad de desarrollar una enfermedad durante un período"
        ],

        correctAnswer: 0,

        explanation:
            "La sensibilidad mide la capacidad de una prueba para detectar correctamente a quienes realmente presentan la enfermedad. Se relaciona con la proporción de verdaderos positivos entre todas las personas que tienen la condición.",

        keyConcept:
            "Sensibilidad = verdaderos positivos entre las personas enfermas."
    },


    {
        id: 73,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "especificidad",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué representa la especificidad de una prueba diagnóstica?",

        options: [
            "La capacidad para identificar correctamente a quienes tienen la enfermedad",
            "La capacidad para identificar correctamente a quienes no tienen la enfermedad",
            "La frecuencia de casos nuevos en una población",
            "La gravedad clínica de una enfermedad"
        ],

        correctAnswer: 1,

        explanation:
            "La especificidad representa la capacidad de una prueba para clasificar correctamente como negativas a las personas que realmente no presentan la enfermedad.",

        keyConcept:
            "Especificidad = verdaderos negativos entre las personas sin la enfermedad."
    },


    {
        id: 74,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "falso-negativo",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una persona presenta una enfermedad, pero el resultado de la prueba diagnóstica es negativo. ¿Cómo se clasifica este resultado?",

        options: [
            "Verdadero positivo",
            "Verdadero negativo",
            "Falso positivo",
            "Falso negativo"
        ],

        correctAnswer: 3,

        explanation:
            "Se considera falso negativo cuando la persona realmente presenta la enfermedad, pero la prueba produce un resultado negativo. Una prueba con baja sensibilidad puede generar una mayor proporción de falsos negativos.",

        keyConcept:
            "Falso negativo = enfermedad presente + prueba negativa."
    },


    {
        id: 75,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "falso-positivo",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una persona no presenta la enfermedad estudiada, pero la prueba produce un resultado positivo. ¿Cómo se clasifica este resultado?",

        options: [
            "Falso positivo",
            "Falso negativo",
            "Verdadero positivo",
            "Verdadero negativo"
        ],

        correctAnswer: 0,

        explanation:
            "Un falso positivo ocurre cuando una prueba indica la presencia de una enfermedad o condición en una persona que realmente no la presenta.",

        keyConcept:
            "Falso positivo = enfermedad ausente + prueba positiva."
    },


    {
        id: 76,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "sensibilidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Entre 200 personas que realmente presentan una enfermedad, una prueba identifica correctamente a 180 como positivas. ¿Cuál es la sensibilidad de la prueba?",

        options: [
            "10%",
            "20%",
            "80%",
            "90%"
        ],

        correctAnswer: 3,

        explanation:
            "La sensibilidad se calcula dividiendo los verdaderos positivos entre todas las personas que realmente presentan la enfermedad. En este caso, 180 entre 200 equivale a 0.90, es decir, 90%.",

        keyConcept:
            "Sensibilidad = 180 / 200 = 90%."
    },


    {
        id: 77,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "especificidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "De 400 personas que realmente no presentan una enfermedad, una prueba clasifica correctamente a 360 como negativas. ¿Cuál es la especificidad?",

        options: [
            "10%",
            "40%",
            "90%",
            "95%"
        ],

        correctAnswer: 2,

        explanation:
            "La especificidad se obtiene dividiendo los verdaderos negativos entre todas las personas que realmente no presentan la enfermedad. En este caso, 360 entre 400 equivale a 0.90, es decir, 90%.",

        keyConcept:
            "Especificidad = 360 / 400 = 90%."
    },


    {
        id: 78,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "valor-predictivo-positivo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué expresa el valor predictivo positivo de una prueba?",

        options: [
            "La probabilidad de que una persona realmente tenga la enfermedad cuando la prueba resulta positiva",
            "La probabilidad de que una persona tenga una prueba negativa si está enferma",
            "La proporción de personas sanas correctamente identificadas entre todas las personas sanas",
            "La incidencia acumulada de la enfermedad"
        ],

        correctAnswer: 0,

        explanation:
            "El valor predictivo positivo indica qué proporción de las personas con resultado positivo realmente presenta la enfermedad. A diferencia de sensibilidad y especificidad, los valores predictivos dependen de la frecuencia de la enfermedad en la población evaluada.",

        keyConcept:
            "VPP = probabilidad de enfermedad dado un resultado positivo."
    },


    {
        id: 79,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "valor-predictivo-negativo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué expresa el valor predictivo negativo de una prueba?",

        options: [
            "La probabilidad de presentar la enfermedad después de un resultado positivo",
            "La probabilidad de no presentar la enfermedad cuando el resultado de la prueba es negativo",
            "La proporción de enfermos detectados correctamente",
            "La proporción de falsos positivos entre todas las personas enfermas"
        ],

        correctAnswer: 1,

        explanation:
            "El valor predictivo negativo indica la probabilidad de que una persona realmente no presente la enfermedad cuando ha obtenido un resultado negativo.",

        keyConcept:
            "VPN = probabilidad de ausencia de enfermedad dado un resultado negativo."
    },


    {
        id: 80,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "valores-predictivos",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una misma prueba diagnóstica se utiliza en dos poblaciones. En la población A la enfermedad es mucho más frecuente que en la población B. Si las características propias de la prueba permanecen iguales, ¿qué cambio es esperable en sus valores predictivos?",

        options: [
            "El valor predictivo positivo tiende a ser mayor en la población A",
            "El valor predictivo positivo necesariamente será idéntico en ambas poblaciones",
            "La sensibilidad se convierte automáticamente en 100% en la población A",
            "La especificidad desaparece cuando aumenta la frecuencia de la enfermedad"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando una enfermedad es más frecuente en la población evaluada, un resultado positivo tiene mayor probabilidad de corresponder a una persona realmente enferma, por lo que el valor predictivo positivo tiende a aumentar. Sensibilidad y especificidad se consideran propiedades de la prueba y no cambian de la misma manera por la prevalencia.",

        keyConcept:
            "Los valores predictivos dependen de la prevalencia de la enfermedad en la población."
    },

    {
        id: 81,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tabla-dos-por-dos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "En una tabla 2×2 utilizada para evaluar una prueba diagnóstica, ¿qué representa un verdadero positivo?",

        options: [
            "Una persona con enfermedad cuya prueba resulta positiva",
            "Una persona sin enfermedad cuya prueba resulta positiva",
            "Una persona con enfermedad cuya prueba resulta negativa",
            "Una persona sin enfermedad cuya prueba resulta negativa"
        ],

        correctAnswer: 0,

        explanation:
            "Un verdadero positivo corresponde a una persona que realmente presenta la enfermedad y que además obtiene un resultado positivo en la prueba. Esta categoría forma parte del cálculo de la sensibilidad y del valor predictivo positivo.",

        keyConcept:
            "Verdadero positivo = enfermedad presente + prueba positiva."
    },


    {
        id: 82,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tabla-dos-por-dos",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En un estudio diagnóstico se obtienen 80 verdaderos positivos y 20 falsos negativos. ¿Cuántas personas del grupo evaluado realmente presentan la enfermedad?",

        options: [
            "20",
            "60",
            "80",
            "100"
        ],

        correctAnswer: 3,

        explanation:
            "Las personas que realmente presentan la enfermedad corresponden a la suma de los verdaderos positivos y los falsos negativos. Por tanto, 80 + 20 = 100 personas enfermas.",

        keyConcept:
            "Personas enfermas = verdaderos positivos + falsos negativos."
    },


    {
        id: 83,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tabla-dos-por-dos",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una prueba produce 270 verdaderos negativos y 30 falsos positivos. ¿Cuántas personas realmente no presentan la enfermedad?",

        options: [
            "30",
            "240",
            "270",
            "300"
        ],

        correctAnswer: 3,

        explanation:
            "Las personas realmente libres de la enfermedad incluyen tanto a los verdaderos negativos como a los falsos positivos. La suma es 270 + 30 = 300.",

        keyConcept:
            "Personas sin enfermedad = verdaderos negativos + falsos positivos."
    },


    {
        id: 84,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "sensibilidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una prueba identifica 72 verdaderos positivos y produce 8 falsos negativos. ¿Cuál es su sensibilidad?",

        options: [
            "80%",
            "90%",
            "92%",
            "95%"
        ],

        correctAnswer: 1,

        explanation:
            "La sensibilidad se calcula como verdaderos positivos divididos entre todos los enfermos: 72 / (72 + 8). El denominador es 80, por lo que 72 / 80 = 0.90, equivalente a 90%.",

        keyConcept:
            "Sensibilidad = VP / (VP + FN). En este caso = 90%."
    },


    {
        id: 85,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "especificidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una prueba obtiene 180 verdaderos negativos y 20 falsos positivos. ¿Cuál es su especificidad?",

        options: [
            "80%",
            "85%",
            "90%",
            "95%"
        ],

        correctAnswer: 2,

        explanation:
            "La especificidad se calcula como verdaderos negativos divididos entre todas las personas sin enfermedad: 180 / (180 + 20) = 180 / 200 = 0.90, equivalente a 90%.",

        keyConcept:
            "Especificidad = VN / (VN + FP). En este caso = 90%."
    },


    {
        id: 86,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "valor-predictivo-positivo",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una prueba genera 60 verdaderos positivos y 15 falsos positivos. ¿Cuál es su valor predictivo positivo?",

        options: [
            "60%",
            "75%",
            "80%",
            "90%"
        ],

        correctAnswer: 2,

        explanation:
            "El valor predictivo positivo se calcula dividiendo los verdaderos positivos entre todas las pruebas positivas: 60 / (60 + 15) = 60 / 75 = 0.80, equivalente a 80%.",

        keyConcept:
            "VPP = VP / (VP + FP). En este caso = 80%."
    },


    {
        id: 87,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "valor-predictivo-negativo",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una prueba registra 171 verdaderos negativos y 9 falsos negativos. ¿Cuál es su valor predictivo negativo?",

        options: [
            "90%",
            "92%",
            "95%",
            "99%"
        ],

        correctAnswer: 2,

        explanation:
            "El valor predictivo negativo se calcula como verdaderos negativos entre todas las pruebas negativas: 171 / (171 + 9) = 171 / 180 = 0.95, equivalente a 95%.",

        keyConcept:
            "VPN = VN / (VN + FN). En este caso = 95%."
    },


    {
        id: 88,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "tamizaje-sensibilidad",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Para una primera prueba de tamizaje de una enfermedad importante, se desea reducir especialmente la posibilidad de pasar por alto a personas enfermas. ¿Qué característica debería priorizarse?",

        options: [
            "Alta sensibilidad",
            "Baja sensibilidad",
            "Baja especificidad como único criterio",
            "Bajo valor predictivo negativo"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando es importante detectar la mayor cantidad posible de personas enfermas, se busca una prueba con alta sensibilidad. Una sensibilidad elevada disminuye la proporción de falsos negativos, aunque posteriormente puede requerirse una prueba confirmatoria más específica.",

        keyConcept:
            "Tamizaje: una alta sensibilidad ayuda a reducir falsos negativos."
    },


    {
        id: 89,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "confirmacion-especificidad",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Después de una prueba inicial de tamizaje positiva, se utiliza una segunda prueba para reducir la posibilidad de clasificar como enfermas a personas que realmente no presentan la enfermedad. ¿Qué característica es especialmente importante en esta segunda prueba?",

        options: [
            "Alta especificidad",
            "Baja especificidad",
            "Alta frecuencia de falsos positivos",
            "Baja capacidad para identificar personas sanas"
        ],

        correctAnswer: 0,

        explanation:
            "Una prueba con alta especificidad identifica correctamente a una gran proporción de personas sin la enfermedad y produce relativamente pocos falsos positivos. Por ello puede ser especialmente útil dentro de una estrategia de confirmación diagnóstica.",

        keyConcept:
            "Confirmación: una alta especificidad ayuda a reducir falsos positivos."
    },


    {
        id: 90,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "interpretacion-pruebas",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una enfermedad grave puede tratarse eficazmente si se identifica de manera temprana. Para el tamizaje inicial existen dos pruebas: la prueba A tiene sensibilidad de 98% y especificidad de 75%, mientras que la prueba B tiene sensibilidad de 75% y especificidad de 98%. Si la prioridad inicial es detectar la mayor cantidad posible de personas enfermas, ¿qué opción es más adecuada?",

        options: [
            "Utilizar inicialmente la prueba A porque presenta mayor sensibilidad",
            "Utilizar inicialmente la prueba B porque presenta mayor especificidad",
            "Descartar ambas pruebas porque ninguna tiene 100% de sensibilidad",
            "Elegir únicamente según cuál produzca más resultados negativos"
        ],

        correctAnswer: 0,

        explanation:
            "Si el objetivo inicial es evitar que personas enfermas pasen inadvertidas, la prueba A es más adecuada porque su sensibilidad es de 98%. Esto implica una menor proporción de falsos negativos. Los resultados positivos pueden posteriormente evaluarse mediante una estrategia confirmatoria con mayor especificidad.",

        keyConcept:
            "Si la prioridad es detectar casos, se favorece una prueba con alta sensibilidad."
    },

    {
        id: 91,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "determinantes-salud",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué se entiende por determinantes de la salud?",

        options: [
            "Factores personales, sociales, económicos y ambientales que influyen en el estado de salud",
            "Únicamente las enfermedades hereditarias de una persona",
            "Exclusivamente los tratamientos indicados después de un diagnóstico",
            "Solo las características anatómicas del organismo"
        ],

        correctAnswer: 0,

        explanation:
            "La salud está influida por múltiples factores que incluyen características individuales, condiciones sociales y económicas, ambiente, estilos de vida y acceso a servicios. Por ello, comprender la salud de una población requiere analizar más que la presencia o ausencia de enfermedad.",

        keyConcept:
            "Determinantes de la salud = conjunto de factores que influyen en la salud individual y colectiva."
    },


    {
        id: 92,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "determinantes-sociales",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una comunidad presenta dificultades para acceder a alimentos nutritivos, educación y servicios sanitarios. ¿Qué concepto permite analizar mejor cómo estas condiciones pueden influir en la salud de sus habitantes?",

        options: [
            "Determinantes sociales de la salud",
            "Especificidad diagnóstica",
            "Anatomía regional",
            "Mutación genética exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Las condiciones en las que las personas nacen, crecen, viven, estudian, trabajan y envejecen pueden influir significativamente en sus oportunidades de alcanzar un buen estado de salud. Estas condiciones forman parte de los determinantes sociales de la salud.",

        keyConcept:
            "Las condiciones sociales y económicas pueden influir directamente en las oportunidades de salud."
    },


    {
        id: 93,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "equidad-salud",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe mejor el principio de equidad en salud?",

        options: [
            "Buscar que las personas tengan oportunidades justas para alcanzar su mejor nivel posible de salud",
            "Proporcionar exactamente los mismos recursos a todas las personas sin considerar sus necesidades",
            "Atender únicamente a quienes presentan enfermedades graves",
            "Eliminar toda diferencia biológica entre individuos"
        ],

        correctAnswer: 0,

        explanation:
            "La equidad en salud busca reducir diferencias evitables e injustas y favorecer oportunidades adecuadas de acuerdo con las necesidades de las personas y comunidades. No significa necesariamente proporcionar exactamente lo mismo a todos.",

        keyConcept:
            "Equidad = responder a necesidades diferentes para favorecer oportunidades justas de salud."
    },


    {
        id: 94,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "equidad-salud",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos comunidades reciben exactamente la misma cantidad de recursos sanitarios, aunque una de ellas presenta mayor población, pobreza y dificultad de acceso a servicios. ¿Por qué esta distribución puede no ser equitativa?",

        options: [
            "Porque la equidad considera las necesidades y condiciones particulares de cada población",
            "Porque la equidad exige que ninguna comunidad reciba servicios sanitarios",
            "Porque únicamente las poblaciones pequeñas deben recibir recursos",
            "Porque igualdad y equidad significan siempre exactamente lo mismo"
        ],

        correctAnswer: 0,

        explanation:
            "Una distribución idéntica de recursos representa igualdad, pero puede no responder a diferencias importantes en necesidades. La equidad considera esas necesidades y busca reducir desventajas evitables mediante una distribución justa de oportunidades y recursos.",

        keyConcept:
            "Igualdad no siempre implica equidad; la equidad considera necesidades y desventajas."
    },


    {
        id: 95,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "atencion-primaria-salud",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes características se relaciona con la atención primaria de salud?",

        options: [
            "Ser un punto de atención cercano a la población e integrar promoción, prevención y atención de problemas frecuentes",
            "Atender exclusivamente enfermedades que requieren procedimientos altamente especializados",
            "Concentrarse únicamente en rehabilitación hospitalaria",
            "Limitarse exclusivamente a la realización de estudios de laboratorio"
        ],

        correctAnswer: 0,

        explanation:
            "La atención primaria busca ofrecer atención accesible y cercana a las personas y comunidades, integrando promoción de la salud, prevención, atención y seguimiento de problemas frecuentes, además de coordinar la atención cuando se requieren otros niveles.",

        keyConcept:
            "Atención primaria = atención accesible, integral, continua y cercana a la comunidad."
    },


    {
        id: 96,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "atencion-primaria-salud",

        difficulty: "medio",
        type: "caso-clinico",

        question:
            "Una unidad de salud realiza vacunación, orientación nutricional, control de enfermedades crónicas y referencia de pacientes que requieren atención especializada. ¿Qué enfoque representa mejor este conjunto de actividades?",

        options: [
            "Atención primaria de salud",
            "Atención exclusivamente quirúrgica",
            "Prevención terciaria únicamente",
            "Investigación experimental exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Las actividades descritas integran promoción, prevención, seguimiento de enfermedades y coordinación con otros niveles de atención. Este enfoque integral y cercano a la comunidad es característico de la atención primaria de salud.",

        keyConcept:
            "La atención primaria integra diferentes acciones y coordina la continuidad de la atención."
    },


    {
        id: 97,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "educacion-salud",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un centro comunitario enseña a las familias cómo prevenir enfermedades transmitidas por alimentos mediante higiene, almacenamiento y preparación segura. ¿Qué estrategia se está utilizando principalmente?",

        options: [
            "Educación para la salud",
            "Diagnóstico definitivo",
            "Rehabilitación física",
            "Vigilancia genética"
        ],

        correctAnswer: 0,

        explanation:
            "La educación para la salud busca desarrollar conocimientos y capacidades que permitan tomar decisiones y adoptar conductas favorables para la salud. En este caso se proporciona información práctica para disminuir riesgos relacionados con los alimentos.",

        keyConcept:
            "Educación para la salud = desarrollar conocimientos y capacidades para favorecer decisiones saludables."
    },


    {
        id: 98,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "participacion-comunitaria",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una comunidad participa en la identificación de sus principales problemas de salud y colabora en el diseño de acciones para enfrentarlos. ¿Qué principio de salud pública se refleja principalmente?",

        options: [
            "Participación comunitaria",
            "Diagnóstico individual exclusivamente",
            "Especialización hospitalaria",
            "Aleatorización experimental"
        ],

        correctAnswer: 0,

        explanation:
            "La participación comunitaria implica involucrar activamente a la población en la identificación de necesidades, toma de decisiones y desarrollo de acciones relacionadas con su salud. Esto permite adaptar las intervenciones al contexto y fortalecer la corresponsabilidad.",

        keyConcept:
            "Participación comunitaria = la población interviene activamente en decisiones y acciones de salud."
    },


    {
        id: 99,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "promocion-salud",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cuál de las siguientes intervenciones representa mejor un enfoque amplio de promoción de la salud?",

        options: [
            "Crear espacios seguros para actividad física, ofrecer educación sanitaria y facilitar el acceso a opciones saludables",
            "Esperar a que aparezca una enfermedad para iniciar tratamiento",
            "Realizar únicamente pruebas diagnósticas a personas sintomáticas",
            "Concentrar todos los recursos exclusivamente en rehabilitación"
        ],

        correctAnswer: 0,

        explanation:
            "La promoción de la salud no se limita a informar a las personas. También busca crear entornos y condiciones que faciliten decisiones saludables. Combinar educación, políticas, ambientes favorables y acceso a recursos constituye un enfoque más integral.",

        keyConcept:
            "Promoción de la salud = fortalecer capacidades y crear condiciones que favorezcan la salud."
    },


    {
        id: 100,
        module: "premedicina",
        topic: "salud-publica",
        subtopic: "salud-comunitaria",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una comunidad presenta alta frecuencia de una enfermedad prevenible. El equipo de salud analiza datos epidemiológicos, identifica barreras de acceso, consulta a la población e implementa acciones de prevención y educación. ¿Qué característica de la salud pública representa mejor este abordaje?",

        options: [
            "Integrar información poblacional y participación comunitaria para diseñar intervenciones de salud",
            "Atender únicamente los casos individuales sin analizar el contexto",
            "Utilizar exclusivamente tratamientos farmacológicos",
            "Considerar que las condiciones sociales no influyen en la salud"
        ],

        correctAnswer: 0,

        explanation:
            "La salud pública estudia problemas a nivel poblacional y utiliza información epidemiológica, prevención, promoción y participación social para diseñar intervenciones. Analizar simultáneamente la frecuencia del problema, las barreras y las características de la comunidad permite una respuesta más integral.",

        keyConcept:
            "Salud pública = análisis poblacional + prevención + promoción + acción comunitaria."
    },

    {
        id: 101,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "niveles-organizacion",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es el orden correcto de los niveles de organización del cuerpo humano desde el más simple hasta el más complejo?",

        options: [
            "Célula → tejido → órgano → sistema → organismo",
            "Tejido → célula → órgano → organismo → sistema",
            "Órgano → tejido → célula → sistema → organismo",
            "Célula → órgano → tejido → organismo → sistema"
        ],

        correctAnswer: 0,

        explanation:
            "La célula constituye la unidad estructural y funcional básica. Células semejantes se organizan en tejidos; varios tejidos forman órganos; los órganos relacionados funcionalmente integran sistemas y el conjunto de sistemas constituye el organismo.",

        keyConcept:
            "Organización corporal: célula → tejido → órgano → sistema → organismo."
    },


    {
        id: 102,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "homeostasis",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué describe mejor el concepto de homeostasis?",

        options: [
            "La capacidad del organismo para mantener condiciones internas relativamente estables",
            "La producción constante de energía sin utilizar nutrientes",
            "La división permanente de todas las células del organismo",
            "La eliminación completa de cualquier cambio en el medio externo"
        ],

        correctAnswer: 0,

        explanation:
            "La homeostasis es la regulación dinámica del medio interno dentro de intervalos compatibles con el funcionamiento normal. No significa que las variables permanezcan absolutamente constantes, sino que mecanismos reguladores limitan sus variaciones.",

        keyConcept:
            "Homeostasis = mantenimiento dinámico de condiciones internas dentro de límites funcionales."
    },


    {
        id: 103,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "retroalimentacion-negativa",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Después de una comida aumenta la glucosa sanguínea. El organismo libera insulina y favorece la disminución de la glucosa hacia valores normales. ¿Qué mecanismo de regulación representa este proceso?",

        options: [
            "Retroalimentación negativa",
            "Retroalimentación positiva",
            "Difusión simple exclusivamente",
            "Pérdida permanente de la homeostasis"
        ],

        correctAnswer: 0,

        explanation:
            "En la retroalimentación negativa, la respuesta fisiológica se opone al cambio inicial. Si aumenta la glucosa, se activan mecanismos que contribuyen a reducirla hacia su intervalo regulado. Este tipo de control participa ampliamente en la homeostasis.",

        keyConcept:
            "Retroalimentación negativa = la respuesta contrarresta la alteración inicial."
    },


    {
        id: 104,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "retroalimentacion-positiva",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Durante el parto, la distensión del cuello uterino favorece la liberación de oxitocina, que aumenta las contracciones y produce mayor distensión hasta el nacimiento. ¿Qué mecanismo explica este proceso?",

        options: [
            "Retroalimentación negativa",
            "Retroalimentación positiva",
            "Regulación sin estímulo",
            "Inhibición permanente de la respuesta"
        ],

        correctAnswer: 1,

        explanation:
            "La retroalimentación positiva amplifica temporalmente el estímulo inicial. En este ejemplo, la distensión favorece una respuesta que incrementa las contracciones, generando mayor distensión. El ciclo continúa hasta que un evento, como el nacimiento, lo interrumpe.",

        keyConcept:
            "Retroalimentación positiva = la respuesta amplifica el estímulo inicial hasta un evento final."
    },


    {
        id: 105,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "tejido-epitelial",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes funciones corresponde principalmente al tejido epitelial?",

        options: [
            "Revestir superficies y cavidades y participar en protección, absorción y secreción",
            "Generar exclusivamente impulsos eléctricos del sistema nervioso",
            "Producir movimiento mediante contracción como función característica",
            "Almacenar información genética fuera de las células"
        ],

        correctAnswer: 0,

        explanation:
            "El tejido epitelial recubre superficies externas e internas y forma numerosas glándulas. Dependiendo de su localización puede participar en protección, absorción, secreción, intercambio y otras funciones especializadas.",

        keyConcept:
            "Tejido epitelial = revestimiento, protección, absorción y secreción."
    },


    {
        id: 106,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "tejido-muscular",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un tejido está formado por células especializadas capaces de acortarse y generar fuerza. ¿A qué tipo fundamental de tejido corresponde?",

        options: [
            "Epitelial",
            "Conectivo",
            "Muscular",
            "Nervioso"
        ],

        correctAnswer: 2,

        explanation:
            "La contractilidad es una propiedad característica del tejido muscular. Sus células pueden generar fuerza mediante mecanismos contráctiles, permitiendo funciones como movimiento corporal, bombeo de sangre y desplazamiento de sustancias dentro de órganos.",

        keyConcept:
            "Tejido muscular = especializado en contracción y generación de fuerza."
    },


    {
        id: 107,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "tejido-nervioso",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una función fundamental del tejido nervioso?",

        options: [
            "Recibir, procesar y transmitir información mediante señales",
            "Formar exclusivamente la superficie externa de la piel",
            "Contraerse para impulsar directamente la sangre",
            "Almacenar calcio como función exclusiva"
        ],

        correctAnswer: 0,

        explanation:
            "El tejido nervioso participa en la recepción de estímulos, procesamiento de información y transmisión de señales. Las neuronas poseen propiedades especializadas para la comunicación, mientras que las células gliales desempeñan funciones esenciales de soporte y regulación.",

        keyConcept:
            "Tejido nervioso = recepción, integración y transmisión de información."
    },


    {
        id: 108,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-cardiovascular",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Cuál es la función principal del ventrículo izquierdo del corazón?",

        options: [
            "Recibir sangre venosa procedente del organismo",
            "Impulsar sangre hacia la circulación sistémica",
            "Impulsar sangre exclusivamente hacia los pulmones",
            "Recibir directamente sangre de las venas cavas"
        ],

        correctAnswer: 1,

        explanation:
            "El ventrículo izquierdo recibe sangre oxigenada procedente de la aurícula izquierda y la impulsa hacia la aorta, desde donde se distribuye por la circulación sistémica a los tejidos del organismo.",

        keyConcept:
            "Ventrículo izquierdo → aorta → circulación sistémica."
    },


    {
        id: 109,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-respiratorio",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Por qué los alvéolos pulmonares son adecuados para el intercambio de oxígeno y dióxido de carbono?",

        options: [
            "Porque proporcionan una gran superficie de intercambio y presentan una barrera delgada próxima a capilares",
            "Porque poseen paredes gruesas que impiden el movimiento de gases",
            "Porque almacenan permanentemente el oxígeno inspirado",
            "Porque separan completamente el aire pulmonar de la circulación sanguínea"
        ],

        correctAnswer: 0,

        explanation:
            "El intercambio gaseoso se favorece por la gran superficie alveolar y la corta distancia entre el aire alveolar y la sangre capilar. Estas características facilitan la difusión de oxígeno y dióxido de carbono siguiendo sus gradientes de presión parcial.",

        keyConcept:
            "Gran superficie + barrera delgada favorecen la difusión de gases."
    },


    {
        id: 110,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-renal",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una persona pierde una cantidad importante de agua mediante sudoración. Para conservar el equilibrio hídrico, aumenta la acción de la hormona antidiurética sobre los riñones. ¿Qué cambio sería esperable?",

        options: [
            "Mayor reabsorción de agua y producción de una orina más concentrada",
            "Menor reabsorción de agua y eliminación de una orina más abundante",
            "Suspensión completa de la filtración renal en condiciones normales",
            "Mayor eliminación de agua independientemente de las necesidades del organismo"
        ],

        correctAnswer: 0,

        explanation:
            "La hormona antidiurética favorece la reabsorción de agua en segmentos distales de la nefrona, especialmente mediante el aumento de la permeabilidad al agua en los conductos colectores. Cuando el organismo necesita conservar agua, esto reduce el volumen urinario y favorece una orina más concentrada.",

        keyConcept:
            "ADH elevada → mayor reabsorción de agua → menor volumen urinario y mayor concentración."
    },

    {
        id: 111,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-cardiovascular",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué cavidad del corazón recibe directamente la sangre proveniente de las venas cavas?",

        options: [
            "Aurícula derecha",
            "Aurícula izquierda",
            "Ventrículo derecho",
            "Ventrículo izquierdo"
        ],

        correctAnswer: 0,

        explanation:
            "Las venas cavas superior e inferior transportan sangre venosa procedente de la circulación sistémica y desembocan en la aurícula derecha. Desde allí, la sangre pasa al ventrículo derecho y posteriormente es impulsada hacia la circulación pulmonar.",

        keyConcept:
            "Venas cavas → aurícula derecha → ventrículo derecho → circulación pulmonar."
    },


    {
        id: 112,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-cardiovascular",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Si una alteración impide que el ventrículo derecho bombee adecuadamente, ¿hacia qué circulación disminuiría directamente el flujo de sangre?",

        options: [
            "Circulación coronaria exclusivamente",
            "Circulación pulmonar",
            "Circulación cerebral exclusivamente",
            "Circulación sistémica desde la aorta"
        ],

        correctAnswer: 1,

        explanation:
            "El ventrículo derecho impulsa la sangre hacia el tronco pulmonar y las arterias pulmonares. Por ello, una disminución de su capacidad de bombeo reduce directamente el flujo dirigido hacia los pulmones.",

        keyConcept:
            "Ventrículo derecho → circulación pulmonar."
    },


    {
        id: 113,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "valvulas-cardiacas",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Cuál es la función principal de las válvulas cardíacas?",

        options: [
            "Generar el impulso eléctrico del corazón",
            "Favorecer el flujo sanguíneo en una sola dirección",
            "Oxigenar directamente la sangre",
            "Producir células sanguíneas"
        ],

        correctAnswer: 1,

        explanation:
            "Las válvulas cardíacas se abren y cierran en respuesta a diferencias de presión. Su funcionamiento adecuado evita el retroceso significativo de sangre y permite mantener un flujo predominantemente unidireccional entre cavidades y grandes vasos.",

        keyConcept:
            "Válvulas cardíacas = previenen el flujo retrógrado."
    },


    {
        id: 114,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "gasto-cardiaco",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una persona presenta una frecuencia cardíaca de 75 latidos por minuto y un volumen sistólico de 70 mL por latido. ¿Cuál es aproximadamente su gasto cardíaco?",

        options: [
            "1.05 L/min",
            "5.25 L/min",
            "7.50 L/min",
            "10.5 L/min"
        ],

        correctAnswer: 1,

        explanation:
            "El gasto cardíaco se obtiene multiplicando la frecuencia cardíaca por el volumen sistólico. 75 × 70 = 5250 mL por minuto, equivalentes a 5.25 litros por minuto.",

        keyConcept:
            "Gasto cardíaco = frecuencia cardíaca × volumen sistólico."
    },


    {
        id: 115,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "vasos-sanguineos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica distingue funcionalmente a las arterias de las venas?",

        options: [
            "Las arterias siempre contienen sangre oxigenada",
            "Las arterias conducen sangre alejándose del corazón",
            "Las venas nunca contienen válvulas",
            "Las venas conducen sangre exclusivamente hacia los pulmones"
        ],

        correctAnswer: 1,

        explanation:
            "Las arterias se definen por transportar sangre desde el corazón hacia otros tejidos, mientras que las venas la conducen hacia el corazón. El contenido de oxígeno no define a estos vasos; por ejemplo, las arterias pulmonares transportan sangre con menor contenido de oxígeno.",

        keyConcept:
            "Arteria = sale del corazón. Vena = regresa al corazón."
    },


    {
        id: 116,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "capilares",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Por qué los capilares son especialmente adecuados para el intercambio de sustancias entre sangre y tejidos?",

        options: [
            "Porque sus paredes son relativamente delgadas y permiten intercambio a corta distancia",
            "Porque poseen las paredes musculares más gruesas de la circulación",
            "Porque impiden completamente el paso de agua y solutos",
            "Porque bombean activamente la sangre hacia los tejidos"
        ],

        correctAnswer: 0,

        explanation:
            "La pared capilar está formada principalmente por una capa de células endoteliales, lo que proporciona una distancia corta para el intercambio. Su extensa red también ofrece una gran superficie para el movimiento de gases, nutrientes y productos metabólicos.",

        keyConcept:
            "Capilares = principal sitio de intercambio entre sangre y tejidos."
    },


    {
        id: 117,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "ventilacion-pulmonar",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Durante una inspiración tranquila, ¿qué sucede normalmente con el diafragma?",

        options: [
            "Se contrae y desciende",
            "Se relaja y desciende",
            "Se contrae y asciende",
            "Permanece inmóvil"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la inspiración, el diafragma se contrae y desciende. Esto aumenta el volumen de la cavidad torácica y contribuye a disminuir la presión alveolar por debajo de la atmosférica, favoreciendo la entrada de aire.",

        keyConcept:
            "Inspiración → contracción y descenso del diafragma."
    },


    {
        id: 118,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "ventilacion-pulmonar",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Durante la inspiración, el aumento del volumen torácico facilita la entrada de aire principalmente porque:",

        options: [
            "Aumenta la presión alveolar por encima de la atmosférica",
            "Disminuye la presión alveolar respecto a la atmosférica",
            "Elimina temporalmente el nitrógeno del pulmón",
            "Detiene el intercambio gaseoso"
        ],

        correctAnswer: 1,

        explanation:
            "Cuando aumenta el volumen pulmonar, la presión alveolar disminuye. Si esta presión queda por debajo de la presión atmosférica, se establece un gradiente que favorece el flujo de aire hacia los pulmones.",

        keyConcept:
            "El aire se desplaza desde mayor hacia menor presión."
    },


    {
        id: 119,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "intercambio-gaseoso",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En condiciones normales, ¿en qué dirección se desplaza el oxígeno durante el intercambio gaseoso pulmonar?",

        options: [
            "Desde la sangre venosa hacia los alvéolos",
            "Desde los alvéolos hacia la sangre capilar pulmonar",
            "Desde los tejidos directamente hacia los alvéolos",
            "Desde la sangre arterial hacia el aire atmosférico"
        ],

        correctAnswer: 1,

        explanation:
            "La presión parcial de oxígeno es mayor en el aire alveolar que en la sangre venosa que llega a los capilares pulmonares. Por este gradiente, el oxígeno difunde desde los alvéolos hacia la sangre.",

        keyConcept:
            "Oxígeno: alvéolo → sangre durante el intercambio pulmonar."
    },


    {
        id: 120,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "transporte-oxigeno",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cómo se transporta la mayor parte del oxígeno en la sangre?",

        options: [
            "Disuelto libremente en el plasma",
            "Unido a la hemoglobina",
            "Convertido principalmente en bicarbonato",
            "Dentro de las plaquetas"
        ],

        correctAnswer: 1,

        explanation:
            "Aunque una pequeña cantidad de oxígeno permanece disuelta en el plasma, la mayor parte se transporta unida reversiblemente a la hemoglobina presente en los eritrocitos.",

        keyConcept:
            "La hemoglobina transporta la mayor parte del oxígeno sanguíneo."
    },


    {
        id: 121,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-digestivo",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿En qué órgano ocurre la mayor parte de la absorción de nutrientes provenientes de la digestión?",

        options: [
            "Esófago",
            "Estómago",
            "Intestino delgado",
            "Intestino grueso"
        ],

        correctAnswer: 2,

        explanation:
            "El intestino delgado constituye el principal sitio de digestión química final y absorción de nutrientes. Su superficie está ampliamente aumentada por pliegues, vellosidades y microvellosidades.",

        keyConcept:
            "Intestino delgado = principal sitio de absorción de nutrientes."
    },


    {
        id: 122,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-digestivo",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué ventaja funcional proporcionan las vellosidades y microvellosidades del intestino delgado?",

        options: [
            "Reducen el contacto entre nutrientes y epitelio",
            "Aumentan la superficie disponible para absorción",
            "Evitan completamente el movimiento intestinal",
            "Impiden la llegada de enzimas digestivas"
        ],

        correctAnswer: 1,

        explanation:
            "Las vellosidades y microvellosidades multiplican la superficie de contacto entre el contenido intestinal y las células encargadas de la absorción. Una superficie mayor permite un intercambio más eficiente de nutrientes.",

        keyConcept:
            "Mayor superficie intestinal → mayor capacidad de absorción."
    },


    {
        id: 123,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "higado",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué sustancia producida por el hígado participa en la digestión y absorción de los lípidos?",

        options: [
            "Insulina",
            "Bilis",
            "Pepsina",
            "Hormona antidiurética"
        ],

        correctAnswer: 1,

        explanation:
            "El hígado produce bilis, cuyos componentes, especialmente las sales biliares, facilitan la emulsificación y posterior absorción de los lípidos. La bilis se almacena y concentra en la vesícula biliar entre comidas.",

        keyConcept:
            "Hígado → producción de bilis → facilita digestión y absorción de grasas."
    },


    {
        id: 124,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "pancreas",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Cuál de las siguientes funciones corresponde a la porción exocrina del páncreas?",

        options: [
            "Liberar enzimas digestivas hacia el intestino",
            "Secretar insulina directamente hacia el tubo digestivo",
            "Filtrar la sangre para formar orina",
            "Almacenar bilis producida por el hígado"
        ],

        correctAnswer: 0,

        explanation:
            "El páncreas exocrino produce enzimas digestivas y bicarbonato que llegan al duodeno mediante conductos. Su componente endocrino, en cambio, libera hormonas como insulina y glucagón hacia la sangre.",

        keyConcept:
            "Páncreas exocrino → secreciones digestivas; endocrino → hormonas."
    },


    {
        id: 125,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "funcion-renal",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la unidad funcional básica del riñón?",

        options: [
            "Alvéolo",
            "Nefrona",
            "Hepatocito",
            "Sarcomero"
        ],

        correctAnswer: 1,

        explanation:
            "La nefrona es la unidad funcional del riñón. En ella ocurren procesos de filtración, reabsorción y secreción que permiten modificar el filtrado y producir finalmente la orina.",

        keyConcept:
            "Nefrona = unidad funcional del riñón."
    },


    {
        id: 126,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "filtracion-glomerular",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué proceso renal permite que agua y solutos pequeños pasen inicialmente desde la sangre hacia la cápsula glomerular?",

        options: [
            "Filtración glomerular",
            "Reabsorción tubular",
            "Secreción tubular",
            "Defecación"
        ],

        correctAnswer: 0,

        explanation:
            "La filtración glomerular es el movimiento de agua y sustancias filtrables desde los capilares glomerulares hacia el espacio capsular. Este proceso genera el filtrado que posteriormente será modificado por los túbulos renales.",

        keyConcept:
            "Filtración glomerular = sangre → espacio capsular."
    },


    {
        id: 127,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "reabsorcion-renal",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una molécula de glucosa es filtrada normalmente en el glomérulo y posteriormente regresa desde el túbulo renal hacia la sangre. ¿Qué proceso describe este movimiento?",

        options: [
            "Filtración",
            "Reabsorción",
            "Secreción",
            "Excreción"
        ],

        correctAnswer: 1,

        explanation:
            "La reabsorción tubular recupera sustancias del líquido tubular y las devuelve a la circulación. En condiciones normales, prácticamente toda la glucosa filtrada se reabsorbe mientras no se supere la capacidad de transporte renal.",

        keyConcept:
            "Reabsorción = túbulo renal → sangre."
    },


    {
        id: 128,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-nervioso",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué estructuras forman el sistema nervioso central?",

        options: [
            "Encéfalo y médula espinal",
            "Nervios craneales y espinales exclusivamente",
            "Encéfalo y músculos esqueléticos",
            "Médula ósea y médula espinal"
        ],

        correctAnswer: 0,

        explanation:
            "El sistema nervioso central está constituido por el encéfalo y la médula espinal. Los nervios y ganglios localizados fuera de estas estructuras forman parte del sistema nervioso periférico.",

        keyConcept:
            "SNC = encéfalo + médula espinal."
    },


    {
        id: 129,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "neurona",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué parte de una neurona está especializada principalmente en conducir el impulso nervioso alejándose del cuerpo celular?",

        options: [
            "Dendrita",
            "Axón",
            "Núcleo",
            "Soma exclusivamente"
        ],

        correctAnswer: 1,

        explanation:
            "El axón conduce potenciales de acción desde la región del cuerpo celular hacia otras células. Las dendritas, en términos generales, están especializadas en recibir señales provenientes de otras células.",

        keyConcept:
            "Axón = conduce señales alejándose del soma."
    },


    {
        id: 130,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sinapsis",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "En una sinapsis química, ¿qué permite transmitir información desde una neurona presináptica hacia otra célula?",

        options: [
            "Liberación de neurotransmisores",
            "Producción de bilis",
            "Filtración glomerular",
            "Contracción del diafragma"
        ],

        correctAnswer: 0,

        explanation:
            "En una sinapsis química, la llegada de la señal a la terminal presináptica favorece la liberación de neurotransmisores. Estas moléculas atraviesan el espacio sináptico y se unen a receptores de la célula postsináptica.",

        keyConcept:
            "Sinapsis química → liberación de neurotransmisor → receptor postsináptico."
    },


    {
        id: 131,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-nervioso-autonomo",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Durante una situación de estrés agudo aumenta la frecuencia cardíaca y se dilatan las vías respiratorias. ¿Qué división del sistema nervioso autónomo participa principalmente en esta respuesta?",

        options: [
            "Simpática",
            "Parasimpática",
            "Somática sensitiva exclusivamente",
            "Entérica exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "La división simpática participa en respuestas que preparan al organismo para situaciones de mayor demanda. Entre sus efectos se encuentran el aumento de la frecuencia cardíaca y la broncodilatación.",

        keyConcept:
            "Simpático = respuesta fisiológica de mayor activación y demanda."
    },


    {
        id: 132,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-nervioso-autonomo",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Después de comer, aumenta la actividad digestiva mientras el organismo se encuentra en reposo. ¿Qué división autónoma favorece principalmente este estado?",

        options: [
            "Simpática",
            "Parasimpática",
            "Motora somática",
            "Sensitiva somática"
        ],

        correctAnswer: 1,

        explanation:
            "La actividad parasimpática se asocia con funciones de conservación y mantenimiento, incluyendo el aumento de procesos digestivos en condiciones de reposo. Sus efectos suelen complementar o contrarrestar diversas acciones simpáticas.",

        keyConcept:
            "Parasimpático = reposo, conservación y actividad digestiva."
    },


    {
        id: 133,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-endocrino",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es una característica general de las hormonas endocrinas?",

        options: [
            "Son liberadas al medio interno y pueden actuar sobre células que poseen receptores adecuados",
            "Viajan exclusivamente por conductos hacia el exterior del cuerpo",
            "Todas actúan sobre cualquier célula con la misma intensidad",
            "Solo producen respuestas dentro de la glándula que las secreta"
        ],

        correctAnswer: 0,

        explanation:
            "Las glándulas endocrinas liberan hormonas al líquido intersticial y posteriormente a la circulación. Una hormona ejerce sus efectos sobre células capaces de reconocerla mediante receptores específicos.",

        keyConcept:
            "Hormona endocrina → circulación → célula diana con receptor."
    },


    {
        id: 134,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "regulacion-glucosa",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Después de una comida rica en carbohidratos aumenta la glucosa sanguínea. ¿Qué hormona contribuye principalmente a disminuirla?",

        options: [
            "Insulina",
            "Glucagón",
            "Hormona antidiurética",
            "Melatonina"
        ],

        correctAnswer: 0,

        explanation:
            "El aumento de glucosa sanguínea favorece la secreción de insulina por las células beta pancreáticas. La insulina facilita procesos que disminuyen la glucemia, incluyendo la captación de glucosa en determinados tejidos y su almacenamiento.",

        keyConcept:
            "Glucosa elevada → insulina → disminución de la glucemia."
    },


    {
        id: 135,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "regulacion-glucosa",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Durante varias horas de ayuno disminuye la glucosa sanguínea. ¿Qué hormona pancreática contribuye a evitar que continúe descendiendo?",

        options: [
            "Insulina",
            "Glucagón",
            "Calcitonina",
            "Oxitocina"
        ],

        correctAnswer: 1,

        explanation:
            "Cuando disminuye la glucemia, el glucagón favorece procesos hepáticos como la degradación del glucógeno y la producción de glucosa, contribuyendo al mantenimiento de la concentración sanguínea de este nutriente.",

        keyConcept:
            "Glucosa baja → glucagón → aumento de disponibilidad de glucosa."
    },


    {
        id: 136,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-muscular",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué tipo de músculo forma principalmente la pared del corazón?",

        options: [
            "Músculo esquelético",
            "Músculo cardíaco",
            "Músculo liso",
            "Tejido conectivo denso"
        ],

        correctAnswer: 1,

        explanation:
            "El miocardio está constituido principalmente por tejido muscular cardíaco. Sus células presentan propiedades especializadas que permiten una contracción coordinada y repetitiva necesaria para el bombeo sanguíneo.",

        keyConcept:
            "Miocardio = músculo cardíaco."
    },


    {
        id: 137,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-muscular",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una persona flexiona voluntariamente el antebrazo para levantar un objeto. ¿Qué tipo de tejido muscular participa directamente en este movimiento?",

        options: [
            "Muscular esquelético",
            "Muscular cardíaco",
            "Muscular liso exclusivamente",
            "Epitelial"
        ],

        correctAnswer: 0,

        explanation:
            "Los músculos esqueléticos están asociados con los huesos y permiten gran parte de los movimientos voluntarios. Su contracción genera fuerza que se transmite mediante tendones y produce movimiento en las articulaciones.",

        keyConcept:
            "Músculo esquelético = movimiento corporal voluntario."
    },


    {
        id: 138,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-esqueletico",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Además de proporcionar soporte y protección, ¿qué función importante desempeña el tejido óseo?",

        options: [
            "Actúa como reserva de minerales como calcio y fosfato",
            "Produce directamente bilis",
            "Realiza el intercambio gaseoso pulmonar",
            "Genera neurotransmisores como función exclusiva"
        ],

        correctAnswer: 0,

        explanation:
            "El tejido óseo cumple funciones mecánicas y también participa en la homeostasis mineral, almacenando principalmente calcio y fosfato. Además, la médula ósea presente en determinados huesos participa en la formación de células sanguíneas.",

        keyConcept:
            "Hueso = soporte, protección y reserva mineral, entre otras funciones."
    },


    {
        id: 139,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "termorregulacion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Durante ejercicio intenso en un ambiente caluroso aumenta la temperatura corporal. ¿Qué respuesta fisiológica favorece directamente la pérdida de calor?",

        options: [
            "Sudoración y aumento del flujo sanguíneo cutáneo",
            "Disminución de la sudoración y vasoconstricción cutánea",
            "Aumento de la producción de calor mediante escalofríos",
            "Reducción del flujo sanguíneo hacia la piel"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando aumenta la temperatura corporal, la sudoración permite perder calor mediante evaporación y el incremento del flujo sanguíneo cutáneo facilita la transferencia de calor desde el interior hacia la superficie corporal.",

        keyConcept:
            "Calor corporal elevado → sudoración + vasodilatación cutánea."
    },


    {
        id: 140,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "integracion-homeostatica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una persona comienza a correr. Sus músculos aumentan el consumo de oxígeno y la producción de dióxido de carbono. Como respuesta, aumentan la frecuencia cardíaca y la ventilación pulmonar. ¿Cuál es la mejor interpretación fisiológica de estos cambios?",

        options: [
            "Son respuestas coordinadas que ayudan a satisfacer las nuevas demandas metabólicas y mantener la homeostasis",
            "Demuestran que el sistema cardiovascular y respiratorio funcionan de manera independiente",
            "Indican necesariamente una pérdida irreversible de la regulación interna",
            "Su función principal es disminuir el aporte de oxígeno hacia los músculos"
        ],

        correctAnswer: 0,

        explanation:
            "El ejercicio modifica las demandas metabólicas del organismo. Los sistemas cardiovascular y respiratorio ajustan su actividad para aumentar el suministro de oxígeno y la eliminación de dióxido de carbono. Esta coordinación demuestra que la homeostasis depende de la integración de múltiples sistemas.",

        keyConcept:
            "La homeostasis resulta de respuestas coordinadas entre múltiples sistemas."
    },

    {
        id: 141,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "ciclo-cardiaco",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué ocurre principalmente durante la sístole ventricular?",

        options: [
            "Los ventrículos se contraen y expulsan sangre hacia las grandes arterias",
            "Los ventrículos se relajan y reciben sangre exclusivamente desde las arterias",
            "Las aurículas y los ventrículos permanecen sin cambios de presión",
            "La sangre deja temporalmente de circular por el organismo"
        ],

        correctAnswer: 0,

        explanation:
            "La sístole ventricular corresponde al periodo en el que los ventrículos desarrollan presión mediante su contracción. Cuando la presión ventricular supera la de las arterias correspondientes, se abren las válvulas semilunares y ocurre la eyección sanguínea.",

        keyConcept:
            "Sístole ventricular = contracción y eyección de sangre."
    },


    {
        id: 142,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "ciclo-cardiaco",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué situación favorece la apertura de la válvula aórtica?",

        options: [
            "La presión del ventrículo izquierdo supera la presión de la aorta",
            "La presión de la aurícula derecha supera la del ventrículo derecho",
            "La presión aórtica supera ampliamente la ventricular izquierda durante toda la sístole",
            "La presión del ventrículo izquierdo disminuye hasta cero"
        ],

        correctAnswer: 0,

        explanation:
            "Las válvulas cardíacas responden a gradientes de presión. La válvula aórtica se abre cuando la presión ventricular izquierda supera la presión existente en la aorta, permitiendo la eyección de sangre.",

        keyConcept:
            "Presión ventricular izquierda > presión aórtica → apertura de válvula aórtica."
    },


    {
        id: 143,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "presion-arterial",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si el gasto cardíaco aumenta mientras la resistencia vascular sistémica permanece aproximadamente constante, ¿qué cambio es esperable en la presión arterial media?",

        options: [
            "Tiende a aumentar",
            "Tiende a disminuir necesariamente",
            "Permanece siempre exactamente igual",
            "Desaparece el gradiente de presión circulatorio"
        ],

        correctAnswer: 0,

        explanation:
            "La presión arterial media depende en gran medida del gasto cardíaco y de la resistencia vascular sistémica. Si aumenta el gasto mientras la resistencia permanece relativamente constante, la presión arterial media tiende a elevarse.",

        keyConcept:
            "Presión arterial media depende del gasto cardíaco y de la resistencia vascular."
    },


    {
        id: 144,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "circulacion-coronaria",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Cuál es la función principal de la circulación coronaria?",

        options: [
            "Proporcionar sangre al propio tejido cardíaco",
            "Transportar sangre desde los pulmones hacia la aurícula izquierda",
            "Llevar exclusivamente sangre venosa al cerebro",
            "Filtrar sustancias de desecho de la sangre"
        ],

        correctAnswer: 0,

        explanation:
            "El miocardio requiere un suministro continuo de oxígeno y nutrientes. Las arterias coronarias distribuyen sangre al tejido cardíaco y permiten cubrir sus elevadas demandas metabólicas.",

        keyConcept:
            "Circulación coronaria = irrigación del miocardio."
    },


    {
        id: 145,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "hemoglobina",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Si disminuye considerablemente la concentración de hemoglobina en sangre, ¿qué función puede verse afectada directamente?",

        options: [
            "La capacidad de transportar oxígeno",
            "La producción de bilis",
            "La filtración glomerular como único efecto",
            "La conducción de impulsos por los axones exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "La mayor parte del oxígeno sanguíneo se transporta unido a la hemoglobina. Una disminución importante de su concentración reduce la capacidad total de la sangre para transportar oxígeno, aunque otros factores también influyen en la entrega de oxígeno a los tejidos.",

        keyConcept:
            "Menor hemoglobina → menor capacidad de transporte de oxígeno."
    },


    {
        id: 146,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "respiracion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué estructura conecta la laringe con los bronquios principales y permite el paso del aire?",

        options: [
            "Tráquea",
            "Esófago",
            "Aorta",
            "Uréter"
        ],

        correctAnswer: 0,

        explanation:
            "La tráquea es una vía respiratoria que continúa inferiormente desde la laringe y se divide en los bronquios principales derecho e izquierdo, permitiendo la conducción del aire hacia los pulmones.",

        keyConcept:
            "Laringe → tráquea → bronquios."
    },


    {
        id: 147,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "intercambio-gaseoso",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si aumenta considerablemente el grosor de la barrera entre los alvéolos y los capilares pulmonares, ¿qué consecuencia es esperable?",

        options: [
            "La difusión de gases puede hacerse menos eficiente",
            "El oxígeno atraviesa la barrera más rápidamente por definición",
            "La superficie alveolar aumenta automáticamente",
            "Desaparece la necesidad de un gradiente de presión parcial"
        ],

        correctAnswer: 0,

        explanation:
            "La difusión es más eficiente cuando la distancia que debe recorrer una sustancia es pequeña. El aumento del grosor de la barrera alveolocapilar incrementa la distancia de difusión y puede dificultar el intercambio gaseoso.",

        keyConcept:
            "Mayor distancia de difusión → menor eficiencia del intercambio gaseoso."
    },


    {
        id: 148,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "control-respiratorio",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Durante ejercicio intenso aumenta la producción de dióxido de carbono. ¿Qué respuesta ayuda a mantener el equilibrio ácido-base y eliminar el exceso de este gas?",

        options: [
            "Aumento de la ventilación",
            "Suspensión de la respiración",
            "Disminución marcada de la ventilación",
            "Cierre permanente de los bronquios"
        ],

        correctAnswer: 0,

        explanation:
            "El aumento de la ventilación permite eliminar más dióxido de carbono. Debido a la relación del CO2 con el sistema bicarbonato y la concentración de hidrogeniones, los cambios ventilatorios participan también en la regulación del equilibrio ácido-base.",

        keyConcept:
            "Mayor producción de CO2 → aumento ventilatorio para favorecer su eliminación."
    },


    {
        id: 149,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "equilibrio-acido-base",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si una persona hipoventila de manera importante y retiene dióxido de carbono, ¿qué cambio inicial tiende a producirse en el pH sanguíneo?",

        options: [
            "Tiende a disminuir",
            "Tiende a aumentar necesariamente",
            "Permanece siempre exactamente en 7.40",
            "El CO2 no tiene relación con el equilibrio ácido-base"
        ],

        correctAnswer: 0,

        explanation:
            "El dióxido de carbono participa en el equilibrio entre CO2, ácido carbónico, bicarbonato e hidrogeniones. Su retención favorece un aumento de hidrogeniones y, por tanto, una disminución del pH.",

        keyConcept:
            "Retención de CO2 → tendencia a disminuir el pH."
    },


    {
        id: 150,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "funcion-renal",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes es una función fisiológica importante de los riñones?",

        options: [
            "Regular agua, electrolitos y eliminar determinados productos de desecho",
            "Realizar directamente el intercambio de oxígeno en los alvéolos",
            "Producir bilis para emulsificar grasas",
            "Generar la contracción del músculo esquelético"
        ],

        correctAnswer: 0,

        explanation:
            "Los riñones participan en la regulación del volumen de líquidos, electrolitos y equilibrio ácido-base, además de eliminar diversos productos metabólicos mediante la orina. También desempeñan funciones endocrinas.",

        keyConcept:
            "Riñón = excreción + regulación del medio interno + funciones endocrinas."
    },


    {
        id: 151,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "secrecion-renal",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una sustancia pasa desde los capilares que rodean al túbulo renal hacia el líquido tubular. ¿Qué proceso renal describe este movimiento?",

        options: [
            "Reabsorción",
            "Secreción tubular",
            "Filtración pulmonar",
            "Absorción intestinal"
        ],

        correctAnswer: 1,

        explanation:
            "La secreción tubular implica el movimiento de sustancias desde la sangre de los capilares peritubulares hacia el líquido tubular. Este proceso contribuye a eliminar determinadas sustancias y a regular la composición del medio interno.",

        keyConcept:
            "Secreción tubular = sangre → túbulo renal."
    },


    {
        id: 152,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "balance-hidrico",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Después de una pérdida importante de agua, aumenta la osmolaridad de los líquidos corporales. ¿Qué respuesta favorece la conservación de agua?",

        options: [
            "Mayor liberación de ADH y mayor reabsorción renal de agua",
            "Menor liberación de ADH y mayor eliminación de agua",
            "Eliminación inmediata de grandes cantidades de orina diluida",
            "Disminución obligatoria de la sensación de sed"
        ],

        correctAnswer: 0,

        explanation:
            "Un aumento de la osmolaridad puede estimular mecanismos que favorecen la liberación de hormona antidiurética y la sensación de sed. La ADH incrementa la reabsorción de agua en los conductos colectores, ayudando a conservarla.",

        keyConcept:
            "Osmolaridad elevada → ADH y sed → conservación de agua."
    },


    {
        id: 153,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-renina-angiotensina",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una disminución importante de la perfusión renal puede activar el sistema renina-angiotensina-aldosterona. ¿Qué efecto general contribuye a producir este sistema?",

        options: [
            "Favorecer la conservación de sodio y agua y apoyar la presión arterial",
            "Eliminar obligatoriamente grandes cantidades de sodio y agua",
            "Reducir toda resistencia vascular sistémica",
            "Bloquear completamente la reabsorción renal"
        ],

        correctAnswer: 0,

        explanation:
            "La activación del sistema renina-angiotensina-aldosterona favorece mecanismos como vasoconstricción y retención de sodio y agua. Estas respuestas contribuyen al mantenimiento del volumen circulante y de la presión arterial.",

        keyConcept:
            "RAAS → vasoconstricción + conservación de sodio y agua."
    },


    {
        id: 154,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "cerebro",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué región del encéfalo participa de manera importante en la coordinación del movimiento y el equilibrio?",

        options: [
            "Cerebelo",
            "Hipófisis",
            "Médula ósea",
            "Tiroides"
        ],

        correctAnswer: 0,

        explanation:
            "El cerebelo participa en la coordinación y precisión de los movimientos, el equilibrio y el aprendizaje motor. Integra información sensorial y motora para ajustar la actividad motora.",

        keyConcept:
            "Cerebelo = coordinación motora y equilibrio."
    },


    {
        id: 155,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "arco-reflejo",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una persona toca accidentalmente una superficie muy caliente y retira rápidamente la mano antes de realizar una evaluación consciente detallada del estímulo. ¿Qué mecanismo participa en esta respuesta rápida?",

        options: [
            "Arco reflejo",
            "Circulación portal",
            "Filtración glomerular",
            "Retroalimentación endocrina exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Un reflejo permite generar una respuesta rápida ante determinados estímulos mediante circuitos nerviosos que pueden integrarse a nivel de la médula espinal. La información también puede ascender posteriormente al encéfalo para la percepción consciente.",

        keyConcept:
            "Reflejo = respuesta rápida mediante un circuito nervioso."
    },


    {
        id: 156,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "potencial-accion",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "Durante la fase ascendente de un potencial de acción neuronal típico, ¿qué movimiento iónico contribuye principalmente a la despolarización?",

        options: [
            "Entrada de sodio a la célula",
            "Salida masiva de sodio",
            "Entrada exclusiva de proteínas",
            "Salida de glucosa"
        ],

        correctAnswer: 0,

        explanation:
            "En un potencial de acción neuronal típico, la apertura rápida de canales de sodio dependientes de voltaje permite la entrada de Na+ siguiendo su gradiente electroquímico, produciendo la fase de despolarización.",

        keyConcept:
            "Despolarización neuronal típica → entrada rápida de Na+."
    },


    {
        id: 157,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "mielina",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué efecto tiene normalmente la mielina sobre la conducción de los potenciales de acción en un axón?",

        options: [
            "Favorece una conducción más rápida mediante conducción saltatoria",
            "Impide permanentemente toda conducción nerviosa",
            "Convierte el axón en una fibra muscular",
            "Elimina la necesidad de canales iónicos"
        ],

        correctAnswer: 0,

        explanation:
            "La mielina actúa como aislante eléctrico alrededor de segmentos del axón. Esto permite que la regeneración del potencial de acción ocurra principalmente en los nodos de Ranvier, aumentando la velocidad de conducción.",

        keyConcept:
            "Mielina → conducción saltatoria → mayor velocidad."
    },


    {
        id: 158,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "hipotalamo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué estructura encefálica desempeña un papel importante en la integración entre el sistema nervioso y el sistema endocrino?",

        options: [
            "Hipotálamo",
            "Fémur",
            "Tráquea",
            "Bazo"
        ],

        correctAnswer: 0,

        explanation:
            "El hipotálamo participa en la regulación homeostática y controla múltiples funciones endocrinas mediante su relación con la hipófisis. También integra información relacionada con temperatura, hambre, sed y otras variables.",

        keyConcept:
            "Hipotálamo = integración neuroendocrina y homeostática."
    },


    {
        id: 159,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "eje-endocrino",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En muchos ejes endocrinos, el aumento de una hormona producida por la glándula periférica reduce las señales estimulantes del hipotálamo y la hipófisis. ¿Qué mecanismo representa?",

        options: [
            "Retroalimentación negativa",
            "Retroalimentación positiva obligatoria",
            "Conducción saltatoria",
            "Filtración glomerular"
        ],

        correctAnswer: 0,

        explanation:
            "Muchos ejes endocrinos se regulan mediante retroalimentación negativa. Cuando aumenta la hormona final, esta reduce señales de niveles superiores del eje, ayudando a evitar una producción excesiva.",

        keyConcept:
            "Ejes endocrinos: la hormona final suele ejercer retroalimentación negativa."
    },


    {
        id: 160,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "tiroides",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué función se relaciona principalmente con las hormonas tiroideas T3 y T4?",

        options: [
            "Regulación del metabolismo y apoyo al crecimiento y desarrollo",
            "Producción directa de anticuerpos",
            "Filtración del plasma en el glomérulo",
            "Transporte de oxígeno dentro del eritrocito"
        ],

        correctAnswer: 0,

        explanation:
            "Las hormonas tiroideas influyen ampliamente sobre el metabolismo y son importantes para el crecimiento y desarrollo normal. Sus efectos alcanzan múltiples tejidos del organismo.",

        keyConcept:
            "Hormonas tiroideas = regulación metabólica, crecimiento y desarrollo."
    },


    {
        id: 161,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "calcio",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Si disminuye la concentración de calcio en sangre, ¿qué hormona contribuye a elevarla mediante mecanismos homeostáticos?",

        options: [
            "Hormona paratiroidea",
            "Insulina",
            "Melatonina",
            "Oxitocina"
        ],

        correctAnswer: 0,

        explanation:
            "La hormona paratiroidea aumenta cuando disminuye el calcio sanguíneo y favorece mecanismos que elevan su concentración, incluyendo efectos sobre hueso, riñón y activación de vitamina D.",

        keyConcept:
            "Calcio sanguíneo bajo → aumento de PTH."
    },


    {
        id: 162,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "estomago",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué función desempeña el ácido presente en el estómago?",

        options: [
            "Favorece un ambiente adecuado para la actividad de la pepsina y participa en la desnaturalización de proteínas",
            "Neutraliza permanentemente todas las secreciones digestivas",
            "Realiza la absorción de la mayoría de los nutrientes",
            "Produce insulina después de cada comida"
        ],

        correctAnswer: 0,

        explanation:
            "El ambiente ácido del estómago contribuye a desnaturalizar proteínas y permite la activación y funcionamiento de la pepsina. La mucosa gástrica cuenta con mecanismos de protección frente a este ambiente.",

        keyConcept:
            "Ácido gástrico → favorece digestión de proteínas y actividad de pepsina."
    },


    {
        id: 163,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "intestino-grueso",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es una función importante del intestino grueso?",

        options: [
            "Absorber agua y electrolitos y participar en la formación de las heces",
            "Realizar la mayor parte del intercambio gaseoso",
            "Producir hormonas tiroideas",
            "Bombear sangre hacia la circulación pulmonar"
        ],

        correctAnswer: 0,

        explanation:
            "El intestino grueso participa en la absorción de agua y determinados electrolitos, además de almacenar y compactar el contenido intestinal hasta la formación y eliminación de las heces.",

        keyConcept:
            "Intestino grueso = absorción de agua y formación de heces."
    },


    {
        id: 164,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-inmunitario",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica distingue a la inmunidad adaptativa?",

        options: [
            "Reconocimiento específico y capacidad de generar memoria inmunológica",
            "Respuesta idéntica frente a cualquier agente sin especificidad",
            "Ausencia total de participación de linfocitos",
            "Actuar únicamente como barrera física de la piel"
        ],

        correctAnswer: 0,

        explanation:
            "La inmunidad adaptativa utiliza mecanismos de reconocimiento específico y puede generar memoria inmunológica. Los linfocitos B y T desempeñan funciones centrales en este sistema.",

        keyConcept:
            "Inmunidad adaptativa = especificidad + memoria."
    },


    {
        id: 165,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "inmunidad-innata",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Cuál de los siguientes mecanismos forma parte de la primera línea de defensa de la inmunidad innata?",

        options: [
            "Piel y mucosas",
            "Memoria específica de linfocitos B exclusivamente",
            "Producción de anticuerpos después de una vacunación como único mecanismo",
            "Selección clonal de linfocitos T exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "La piel, las mucosas y sus secreciones constituyen barreras físicas y químicas de la inmunidad innata. Actúan tempranamente para dificultar la entrada de microorganismos y otros agentes.",

        keyConcept:
            "Piel y mucosas = barreras iniciales de la inmunidad innata."
    },


    {
        id: 166,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-linfatico",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Qué función importante desempeña el sistema linfático respecto al líquido intersticial?",

        options: [
            "Devuelve a la circulación parte del líquido y proteínas que salen de los capilares",
            "Produce directamente el filtrado glomerular",
            "Sustituye completamente al sistema cardiovascular",
            "Impide toda salida de líquido desde los capilares sanguíneos"
        ],

        correctAnswer: 0,

        explanation:
            "Los vasos linfáticos recogen exceso de líquido intersticial y proteínas que no regresan directamente a los capilares sanguíneos. Posteriormente, la linfa retorna a la circulación venosa.",

        keyConcept:
            "Sistema linfático → recupera líquido intersticial y lo devuelve a la circulación."
    },


    {
        id: 167,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-reproductor",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué órgano produce principalmente los espermatozoides?",

        options: [
            "Testículos",
            "Próstata",
            "Vesícula seminal",
            "Uretra"
        ],

        correctAnswer: 0,

        explanation:
            "La espermatogénesis ocurre en los túbulos seminíferos de los testículos. Otras estructuras del aparato reproductor masculino participan en maduración, transporte o incorporación de secreciones al semen.",

        keyConcept:
            "Testículos → producción de espermatozoides."
    },


    {
        id: 168,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "ciclo-ovario",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué evento corresponde a la ovulación?",

        options: [
            "Liberación de un ovocito desde el ovario",
            "Implantación del embrión en el endometrio",
            "Producción de espermatozoides",
            "Eliminación de orina desde la vejiga"
        ],

        correctAnswer: 0,

        explanation:
            "La ovulación consiste en la liberación de un ovocito desde un folículo ovárico maduro. El ovocito puede posteriormente ingresar a la trompa uterina.",

        keyConcept:
            "Ovulación = liberación del ovocito desde el ovario."
    },


    {
        id: 169,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "contraccion-muscular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Qué ion desempeña un papel esencial para permitir la interacción entre las proteínas contráctiles durante la contracción del músculo esquelético?",

        options: [
            "Calcio",
            "Hierro exclusivamente",
            "Yodo",
            "Cloruro como único regulador"
        ],

        correctAnswer: 0,

        explanation:
            "El aumento del calcio citosólico permite su unión a la troponina, provocando cambios que desplazan la tropomiosina y permiten la interacción entre actina y miosina. Esto hace posible el ciclo contráctil.",

        keyConcept:
            "Ca2+ → troponina → exposición de sitios de actina → contracción."
    },


    {
        id: 170,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "integracion-fisiologica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Durante una carrera aumenta la actividad muscular. Para responder a esta demanda, aumentan la ventilación pulmonar, el gasto cardíaco y el flujo sanguíneo hacia los músculos activos. ¿Qué principio fisiológico explica mejor esta respuesta?",

        options: [
            "Los sistemas corporales ajustan coordinadamente su función para responder a cambios en las demandas del organismo",
            "Cada sistema corporal funciona de manera completamente independiente",
            "La homeostasis exige que ninguna variable fisiológica cambie durante el ejercicio",
            "El ejercicio reduce necesariamente el consumo de oxígeno muscular"
        ],

        correctAnswer: 0,

        explanation:
            "Durante el ejercicio cambian las demandas metabólicas y diversas variables fisiológicas. Los sistemas nervioso, cardiovascular, respiratorio, muscular y endocrino coordinan sus respuestas para proporcionar oxígeno y nutrientes, retirar productos metabólicos y conservar el medio interno dentro de intervalos funcionales.",

        keyConcept:
            "Fisiología integrada = múltiples sistemas coordinan respuestas para mantener la función."
    },

    {
        id: 171,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "retorno-venoso",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Durante una caminata, la contracción repetida de los músculos de las piernas favorece el retorno de sangre venosa hacia el corazón. ¿Qué mecanismo explica este fenómeno?",

        options: [
            "Bomba muscular esquelética",
            "Filtración glomerular",
            "Difusión alveolar",
            "Secreción endocrina"
        ],

        correctAnswer: 0,

        explanation:
            "La contracción de los músculos esqueléticos comprime las venas situadas entre ellos. Las válvulas venosas ayudan a dirigir la sangre hacia el corazón y limitan su retroceso, favoreciendo el retorno venoso.",

        keyConcept:
            "Bomba muscular + válvulas venosas → favorecen retorno venoso."
    },


    {
        id: 172,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "frecuencia-cardiaca",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Durante ejercicio aumenta la estimulación simpática sobre el corazón. ¿Qué cambio es esperable?",

        options: [
            "Aumento de la frecuencia cardíaca",
            "Detención del nodo sinoauricular",
            "Disminución obligatoria del gasto cardíaco",
            "Cierre permanente de las válvulas semilunares"
        ],

        correctAnswer: 0,

        explanation:
            "La estimulación simpática aumenta la frecuencia de descarga del nodo sinoauricular y también puede aumentar la fuerza de contracción cardíaca. Estos ajustes contribuyen a incrementar el gasto cardíaco durante situaciones de mayor demanda.",

        keyConcept:
            "Estimulación simpática cardíaca → aumento de frecuencia y contractilidad."
    },


    {
        id: 173,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "presion-arterial",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si las arteriolas de numerosos tejidos experimentan vasoconstricción mientras otros factores permanecen relativamente constantes, ¿qué efecto general es esperable?",

        options: [
            "Aumento de la resistencia vascular sistémica",
            "Disminución obligatoria de la resistencia vascular",
            "Eliminación de la presión arterial",
            "Conversión de las arterias en venas"
        ],

        correctAnswer: 0,

        explanation:
            "Las arteriolas son vasos importantes en la regulación de la resistencia al flujo sanguíneo. Una vasoconstricción generalizada disminuye su radio y aumenta la resistencia vascular sistémica.",

        keyConcept:
            "Vasoconstricción arteriolar → mayor resistencia vascular."
    },


    {
        id: 174,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "barorreflejo",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una persona se levanta rápidamente después de permanecer acostada. La presión arterial disminuye transitoriamente. ¿Qué respuesta ayuda a restaurarla?",

        options: [
            "Aumento de la actividad simpática, frecuencia cardíaca y vasoconstricción",
            "Disminución de la frecuencia cardíaca y vasodilatación generalizada",
            "Suspensión completa del bombeo cardíaco",
            "Disminución inmediata de toda resistencia vascular"
        ],

        correctAnswer: 0,

        explanation:
            "La disminución transitoria de la presión reduce la descarga de los barorreceptores y activa respuestas reflejas que incrementan la actividad simpática. Esto favorece el aumento de la frecuencia cardíaca, contractilidad y vasoconstricción.",

        keyConcept:
            "Caída de presión → barorreflejo → respuesta simpática compensadora."
    },


    {
        id: 175,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "perfusión-tisular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Durante ejercicio, los músculos activos reciben mayor flujo sanguíneo. ¿Qué ventaja fisiológica proporciona este cambio?",

        options: [
            "Aumenta el aporte de oxígeno y nutrientes y facilita la eliminación de metabolitos",
            "Impide que el músculo utilice glucosa",
            "Reduce necesariamente la disponibilidad de oxígeno muscular",
            "Detiene la producción de dióxido de carbono"
        ],

        correctAnswer: 0,

        explanation:
            "Los músculos activos presentan mayor demanda metabólica. El aumento de su perfusión permite transportar más oxígeno y nutrientes y retirar dióxido de carbono, calor y otros productos derivados del metabolismo.",

        keyConcept:
            "Mayor actividad metabólica → mayor necesidad de perfusión."
    },


    {
        id: 176,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "volumenes-pulmonares",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué representa el volumen corriente respiratorio?",

        options: [
            "El volumen de aire movilizado durante una respiración tranquila normal",
            "Todo el aire que permanece en los pulmones después de una espiración máxima",
            "El volumen máximo de sangre bombeado por el corazón",
            "La cantidad de oxígeno transportada por la hemoglobina"
        ],

        correctAnswer: 0,

        explanation:
            "El volumen corriente es la cantidad de aire que entra o sale de los pulmones durante una respiración tranquila. Constituye uno de los volúmenes básicos utilizados para describir la ventilación pulmonar.",

        keyConcept:
            "Volumen corriente = aire movilizado en una respiración tranquila."
    },


    {
        id: 177,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "ventilacion-minuto",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una persona tiene un volumen corriente de 500 mL y realiza 12 respiraciones por minuto. ¿Cuál es su ventilación minuto?",

        options: [
            "4 L/min",
            "5 L/min",
            "6 L/min",
            "12 L/min"
        ],

        correctAnswer: 2,

        explanation:
            "La ventilación minuto se calcula multiplicando el volumen corriente por la frecuencia respiratoria. 500 mL × 12 = 6000 mL por minuto, equivalentes a 6 litros por minuto.",

        keyConcept:
            "Ventilación minuto = volumen corriente × frecuencia respiratoria."
    },


    {
        id: 178,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "surfactante",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cuál es una función importante del surfactante pulmonar?",

        options: [
            "Disminuir la tensión superficial y facilitar la estabilidad de los alvéolos",
            "Aumentar la tensión superficial para cerrar los alvéolos",
            "Transportar la mayor parte del oxígeno sanguíneo",
            "Generar los impulsos del nervio frénico"
        ],

        correctAnswer: 0,

        explanation:
            "El surfactante disminuye la tensión superficial en la interfase aire-líquido alveolar. Esto facilita la expansión pulmonar y contribuye a evitar el colapso de los alvéolos, especialmente cuando su volumen disminuye.",

        keyConcept:
            "Surfactante → menor tensión superficial alveolar."
    },


    {
        id: 179,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "hemoglobina",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En un tejido metabólicamente activo disminuye el oxígeno local y aumenta el dióxido de carbono. ¿Qué resultado es fisiológicamente útil?",

        options: [
            "Favorecer la liberación de oxígeno desde la hemoglobina hacia el tejido",
            "Impedir completamente que la hemoglobina libere oxígeno",
            "Detener el flujo capilar",
            "Transformar el oxígeno en glucosa"
        ],

        correctAnswer: 0,

        explanation:
            "Los tejidos metabólicamente activos requieren mayor aporte de oxígeno. Condiciones asociadas con su metabolismo, como mayor CO2 y menor pH, pueden disminuir la afinidad de la hemoglobina por el oxígeno y favorecer su liberación.",

        keyConcept:
            "Tejido activo → condiciones que favorecen descarga de O2 desde hemoglobina."
    },


    {
        id: 180,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "equilibrio-acido-base",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una persona presenta un aumento de ácidos metabólicos en sangre. ¿Qué respuesta respiratoria puede contribuir a compensar inicialmente esta alteración?",

        options: [
            "Aumentar la ventilación para eliminar más CO2",
            "Disminuir marcadamente la ventilación para retener CO2",
            "Detener el intercambio gaseoso",
            "Reducir la entrada de oxígeno como objetivo principal"
        ],

        correctAnswer: 0,

        explanation:
            "Ante una tendencia metabólica a disminuir el pH, el aumento de la ventilación puede reducir la presión de CO2. Esto disminuye el componente ácido relacionado con el sistema bicarbonato y contribuye parcialmente a compensar la alteración.",

        keyConcept:
            "Acidosis metabólica → compensación respiratoria mediante mayor eliminación de CO2."
    },


    {
        id: 181,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "autorregulacion-renal",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué objetivo general tiene la autorregulación renal dentro de ciertos intervalos de presión arterial?",

        options: [
            "Mantener relativamente estables el flujo renal y la filtración glomerular",
            "Eliminar completamente la filtración",
            "Hacer que la producción de orina sea siempre idéntica",
            "Evitar que la sangre llegue a los glomérulos"
        ],

        correctAnswer: 0,

        explanation:
            "Los riñones poseen mecanismos intrínsecos que ayudan a mantener relativamente constantes el flujo sanguíneo renal y la filtración glomerular frente a determinadas variaciones de presión arterial.",

        keyConcept:
            "Autorregulación renal → estabiliza flujo renal y filtración dentro de ciertos límites."
    },


    {
        id: 182,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "aldosterona",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Qué efecto renal se relaciona con la acción de la aldosterona?",

        options: [
            "Favorecer la reabsorción de sodio y la secreción de potasio en segmentos distales",
            "Bloquear toda reabsorción de sodio",
            "Impedir la filtración glomerular",
            "Eliminar directamente glucosa como función principal"
        ],

        correctAnswer: 0,

        explanation:
            "La aldosterona actúa principalmente sobre segmentos distales de la nefrona y favorece la reabsorción de sodio y la secreción de potasio. La retención de sodio puede contribuir indirectamente a la conservación de agua.",

        keyConcept:
            "Aldosterona → reabsorción de Na+ y secreción de K+."
    },


    {
        id: 183,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "adh",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si disminuye considerablemente la acción de la hormona antidiurética, ¿qué cambio urinario es esperable?",

        options: [
            "Mayor volumen de orina relativamente diluida",
            "Menor volumen de orina altamente concentrada necesariamente",
            "Ausencia completa de filtración glomerular",
            "Mayor reabsorción de agua en los conductos colectores"
        ],

        correctAnswer: 0,

        explanation:
            "La ADH aumenta la permeabilidad al agua de los conductos colectores. Si su acción disminuye, se reabsorbe menos agua en estos segmentos y puede producirse un mayor volumen de orina relativamente diluida.",

        keyConcept:
            "Menor ADH → menor reabsorción de agua → mayor volumen urinario."
    },


    {
        id: 184,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "equilibrio-electrolitico",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué cambios importantes en la concentración extracelular de potasio pueden afectar la función de células excitables?",

        options: [
            "Porque el gradiente de potasio participa en el potencial de membrana",
            "Porque el potasio forma directamente la hemoglobina",
            "Porque el potasio sustituye al ADN",
            "Porque únicamente existe potasio dentro del estómago"
        ],

        correctAnswer: 0,

        explanation:
            "La distribución desigual de potasio a ambos lados de la membrana celular contribuye de manera importante al potencial de membrana en reposo. Alteraciones marcadas del potasio extracelular pueden modificar la excitabilidad de neuronas y células musculares.",

        keyConcept:
            "Gradiente de K+ → componente esencial del potencial de membrana."
    },


    {
        id: 185,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "potencial-membrana",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué factor contribuye al potencial de membrana en reposo de una neurona?",

        options: [
            "Distribución desigual de iones y permeabilidad selectiva de la membrana",
            "Concentraciones idénticas de todos los iones dentro y fuera de la célula",
            "Ausencia completa de proteínas de membrana",
            "Movimiento libre e idéntico de todos los solutos"
        ],

        correctAnswer: 0,

        explanation:
            "El potencial de reposo surge de gradientes iónicos a través de la membrana y de su permeabilidad selectiva, especialmente al potasio. La bomba sodio-potasio contribuye al mantenimiento de esos gradientes.",

        keyConcept:
            "Potencial de reposo = gradientes iónicos + permeabilidad selectiva."
    },


    {
        id: 186,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sinapsis",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si un fármaco impide la liberación de un neurotransmisor desde una terminal presináptica, ¿qué proceso se afecta directamente?",

        options: [
            "La comunicación química con la célula postsináptica",
            "La filtración glomerular",
            "La producción de bilis",
            "La ventilación pulmonar como efecto directo universal"
        ],

        correctAnswer: 0,

        explanation:
            "En una sinapsis química, la liberación del neurotransmisor permite transmitir información hacia la célula postsináptica. Si esta liberación se bloquea, la señal química entre ambas células se reduce o desaparece.",

        keyConcept:
            "Sin neurotransmisor presináptico → se altera la transmisión sináptica química."
    },


    {
        id: 187,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "sistema-somatico",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una persona decide extender voluntariamente la rodilla. ¿Qué sistema controla directamente la activación del músculo esquelético responsable del movimiento?",

        options: [
            "Sistema nervioso somático",
            "Sistema endocrino exclusivamente",
            "Sistema linfático",
            "Sistema nervioso entérico exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Las neuronas motoras somáticas inervan el músculo esquelético y permiten la ejecución de movimientos voluntarios. La planificación del movimiento involucra estructuras del sistema nervioso central, pero la salida motora hacia el músculo pertenece al sistema somático.",

        keyConcept:
            "Sistema motor somático → músculo esquelético."
    },


    {
        id: 188,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "union-neuromuscular",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué neurotransmisor se libera normalmente en la unión neuromuscular del músculo esquelético?",

        options: [
            "Acetilcolina",
            "Insulina",
            "Tiroxina",
            "Aldosterona"
        ],

        correctAnswer: 0,

        explanation:
            "Las neuronas motoras somáticas liberan acetilcolina en la unión neuromuscular. Esta se une a receptores nicotínicos de la fibra muscular e inicia eventos eléctricos que pueden conducir a la contracción.",

        keyConcept:
            "Unión neuromuscular → acetilcolina."
    },


    {
        id: 189,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "contraccion-muscular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Durante la contracción del músculo esquelético, ¿qué describe correctamente el modelo de filamentos deslizantes?",

        options: [
            "Los filamentos de actina y miosina se deslizan entre sí y acortan el sarcómero",
            "Los filamentos de actina desaparecen durante cada contracción",
            "La miosina se convierte químicamente en actina",
            "El sarcómero aumenta necesariamente su longitud"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la contracción, los filamentos delgados de actina se desplazan respecto a los filamentos gruesos de miosina. Los filamentos no necesitan acortarse; aumenta su superposición y disminuye la longitud del sarcómero.",

        keyConcept:
            "Contracción → deslizamiento de filamentos → acortamiento del sarcómero."
    },


    {
        id: 190,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "metabolismo-muscular",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Para qué utiliza directamente ATP la fibra muscular durante el ciclo contráctil?",

        options: [
            "Para procesos asociados al ciclo de puentes cruzados y al manejo de calcio",
            "Para transformar permanentemente actina en glucosa",
            "Para sustituir el oxígeno transportado por la hemoglobina",
            "Para impedir toda interacción entre actina y miosina"
        ],

        correctAnswer: 0,

        explanation:
            "El ATP es indispensable para el ciclo de interacción entre miosina y actina y también para procesos como el transporte activo de calcio hacia el retículo sarcoplásmico durante la relajación.",

        keyConcept:
            "ATP es esencial tanto para el ciclo contráctil como para la relajación muscular."
    },


    {
        id: 191,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "cortisol",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué glándula produce cortisol?",

        options: [
            "Corteza suprarrenal",
            "Médula ósea",
            "Paratiroides",
            "Pineal"
        ],

        correctAnswer: 0,

        explanation:
            "El cortisol es un glucocorticoide producido por la corteza de las glándulas suprarrenales. Participa en la regulación metabólica y en la respuesta fisiológica al estrés, entre otras funciones.",

        keyConcept:
            "Corteza suprarrenal → cortisol."
    },


    {
        id: 192,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "medula-suprarrenal",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Durante una respuesta aguda de estrés, la médula suprarrenal libera principalmente:",

        options: [
            "Catecolaminas como adrenalina y noradrenalina",
            "Insulina y glucagón",
            "T3 y T4",
            "Hormona paratiroidea"
        ],

        correctAnswer: 0,

        explanation:
            "La médula suprarrenal funciona en estrecha relación con la respuesta simpática y libera catecolaminas, principalmente adrenalina y noradrenalina, que contribuyen a preparar al organismo para una demanda aguda.",

        keyConcept:
            "Médula suprarrenal → catecolaminas."
    },


    {
        id: 193,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "termorregulacion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "En un ambiente frío, ¿qué respuesta contribuye a conservar calor corporal?",

        options: [
            "Vasoconstricción cutánea",
            "Vasodilatación cutánea generalizada",
            "Sudoración intensa",
            "Aumento de la pérdida de calor por evaporación"
        ],

        correctAnswer: 0,

        explanation:
            "La vasoconstricción de los vasos cutáneos disminuye el flujo sanguíneo cercano a la superficie corporal y ayuda a reducir la transferencia de calor hacia el ambiente.",

        keyConcept:
            "Frío → vasoconstricción cutánea → conservación de calor."
    },


    {
        id: 194,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "termorregulacion",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "¿Cuál es la función fisiológica de los escalofríos ante una disminución de la temperatura corporal?",

        options: [
            "Aumentar la producción de calor mediante actividad muscular involuntaria",
            "Aumentar la pérdida de calor por evaporación",
            "Disminuir la actividad metabólica muscular hasta cero",
            "Reducir directamente la temperatura central"
        ],

        correctAnswer: 0,

        explanation:
            "Los escalofríos consisten en contracciones musculares involuntarias que aumentan el consumo energético y la producción de calor, contribuyendo a defender la temperatura corporal.",

        keyConcept:
            "Escalofríos → actividad muscular → producción de calor."
    },


    {
        id: 195,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "absorcion-intestinal",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Después de su absorción intestinal, muchos nutrientes hidrosolubles llegan primero al hígado principalmente mediante:",

        options: [
            "La circulación portal hepática",
            "Las arterias pulmonares",
            "El conducto urinario",
            "La circulación coronaria"
        ],

        correctAnswer: 0,

        explanation:
            "La sangre procedente de gran parte del tubo digestivo transporta nutrientes absorbidos hacia el hígado mediante el sistema porta hepático. Esto permite que el hígado procese y regule muchas sustancias antes de que lleguen a la circulación sistémica.",

        keyConcept:
            "Intestino → vena porta hepática → hígado."
    },


    {
        id: 196,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "digestion-lipidos",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué la emulsificación de las grasas por las sales biliares facilita su digestión?",

        options: [
            "Aumenta la superficie de contacto disponible para la acción de las lipasas",
            "Convierte directamente todos los lípidos en glucosa",
            "Destruye las enzimas pancreáticas",
            "Impide el contacto entre grasa y enzimas"
        ],

        correctAnswer: 0,

        explanation:
            "La emulsificación divide grandes agregados de grasa en estructuras más pequeñas, aumentando la superficie disponible para que las lipasas actúen sobre los lípidos.",

        keyConcept:
            "Emulsificación → mayor superficie → facilita acción de lipasas."
    },


    {
        id: 197,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "hematopoyesis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Dónde ocurre principalmente la formación de células sanguíneas en el adulto sano?",

        options: [
            "Médula ósea roja",
            "Alvéolos pulmonares",
            "Vesícula biliar",
            "Cartílago articular"
        ],

        correctAnswer: 0,

        explanation:
            "La hematopoyesis en el adulto ocurre principalmente en la médula ósea roja localizada en determinados huesos. Allí se originan los distintos linajes celulares sanguíneos a partir de células madre hematopoyéticas.",

        keyConcept:
            "Médula ósea roja = principal sitio de hematopoyesis adulta."
    },


    {
        id: 198,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "eritropoyetina",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Ante una disminución sostenida del aporte de oxígeno a los tejidos, el riñón puede aumentar la producción de eritropoyetina. ¿Qué efecto produce esta hormona?",

        options: [
            "Estimula la producción de eritrocitos en la médula ósea",
            "Disminuye directamente el número de eritrocitos",
            "Impide la síntesis de hemoglobina en todas las células",
            "Reduce permanentemente la ventilación pulmonar"
        ],

        correctAnswer: 0,

        explanation:
            "La eritropoyetina es producida principalmente por el riñón en respuesta a señales relacionadas con menor disponibilidad de oxígeno. Actúa sobre la médula ósea favoreciendo la producción de eritrocitos.",

        keyConcept:
            "Hipoxia → riñón → eritropoyetina → eritropoyesis."
    },


    {
        id: 199,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "homeostasis-ejercicio",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Durante ejercicio prolongado una persona suda, aumenta su ventilación y eleva el gasto cardíaco. ¿Por qué estas respuestas no contradicen el concepto de homeostasis?",

        options: [
            "Porque la homeostasis implica ajustes dinámicos para mantener variables internas dentro de intervalos funcionales",
            "Porque homeostasis significa que todas las variables deben permanecer absolutamente constantes",
            "Porque el ejercicio suspende temporalmente toda regulación fisiológica",
            "Porque solamente la temperatura corporal forma parte de la homeostasis"
        ],

        correctAnswer: 0,

        explanation:
            "La homeostasis no representa inmovilidad fisiológica. El organismo modifica continuamente diversas funciones para responder a cambios internos y externos y mantener variables esenciales dentro de intervalos compatibles con la vida.",

        keyConcept:
            "Homeostasis = estabilidad dinámica, no constancia absoluta."
    },


    {
        id: 200,
        module: "premedicina",
        topic: "anatomia-fisiologia",
        subtopic: "integracion-sistemas",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una persona pierde sangre de forma aguda. Disminuye el volumen circulante y el organismo aumenta la frecuencia cardíaca, produce vasoconstricción y activa mecanismos hormonales para conservar agua y sodio. ¿Qué explica mejor este conjunto de respuestas?",

        options: [
            "La integración cardiovascular, nerviosa, endocrina y renal para defender la perfusión y el volumen circulante",
            "La actuación independiente de cada sistema sin objetivo fisiológico común",
            "La eliminación deliberada de más agua para disminuir el volumen sanguíneo",
            "La interrupción de todos los mecanismos homeostáticos"
        ],

        correctAnswer: 0,

        explanation:
            "La reducción del volumen circulante activa respuestas coordinadas. El sistema nervioso autónomo modifica la actividad cardiovascular y mecanismos endocrinos y renales favorecen la conservación de sodio y agua. En conjunto, estas respuestas buscan sostener la presión, la perfusión de órganos y el volumen circulante.",

        keyConcept:
            "La compensación fisiológica depende de la integración de varios sistemas."
    },

    {
        id: 201,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "teoria-celular",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de los siguientes enunciados forma parte de la teoría celular?",

        options: [
            "Todos los seres vivos están formados por una o más células",
            "Las células solamente existen en organismos multicelulares",
            "Toda célula posee necesariamente un núcleo",
            "Las células pueden originarse espontáneamente a partir de materia inerte"
        ],

        correctAnswer: 0,

        explanation:
            "La teoría celular establece que los seres vivos están constituidos por células, que la célula es una unidad fundamental de la vida y que las células provienen de células preexistentes. No todas las células poseen núcleo; las procariotas carecen de uno delimitado por membrana.",

        keyConcept:
            "La célula es la unidad estructural y funcional fundamental de los seres vivos."
    },


    {
        id: 202,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "procariotas-eucariotas",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué característica distingue a una célula eucariota de una procariota?",

        options: [
            "Posee material genético",
            "Presenta una membrana plasmática",
            "Posee un núcleo delimitado por una membrana",
            "Utiliza ribosomas para sintetizar proteínas"
        ],

        correctAnswer: 2,

        explanation:
            "Tanto las células procariotas como las eucariotas poseen ADN, membrana plasmática y ribosomas. Una diferencia fundamental es que las eucariotas presentan un núcleo rodeado por una envoltura nuclear y diversos organelos membranosos.",

        keyConcept:
            "Eucariota = núcleo delimitado por membrana y organelos membranosos."
    },


    {
        id: 203,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "membrana-plasmatica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la estructura fundamental de la membrana plasmática?",

        options: [
            "Una bicapa de fosfolípidos asociada con proteínas y otros componentes",
            "Una capa formada exclusivamente por ADN",
            "Una pared rígida compuesta únicamente por proteínas",
            "Una doble capa formada exclusivamente por glucosa"
        ],

        correctAnswer: 0,

        explanation:
            "La membrana plasmática se organiza principalmente como una bicapa de fosfolípidos en la que se encuentran proteínas y otros componentes como colesterol y carbohidratos asociados. Esta organización permite separar y regular el intercambio entre los medios intracelular y extracelular.",

        keyConcept:
            "Membrana plasmática = bicapa lipídica dinámica con proteínas asociadas."
    },


    {
        id: 204,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "permeabilidad-selectiva",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué significa que la membrana plasmática posea permeabilidad selectiva?",

        options: [
            "Permite regular qué sustancias atraviesan la membrana y en qué medida",
            "Impide el paso de cualquier sustancia",
            "Permite que todas las moléculas atraviesen con igual facilidad",
            "Solamente permite el movimiento de agua"
        ],

        correctAnswer: 0,

        explanation:
            "La permeabilidad selectiva permite controlar el intercambio de sustancias entre la célula y su entorno. Algunas moléculas atraviesan directamente la bicapa, mientras que otras requieren proteínas de transporte o mecanismos especializados.",

        keyConcept:
            "Permeabilidad selectiva = intercambio regulado entre célula y medio."
    },


    {
        id: 205,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "difusion-simple",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una molécula pequeña y liposoluble atraviesa directamente la membrana desde una región de mayor concentración hacia otra de menor concentración. ¿Qué mecanismo utiliza?",

        options: [
            "Difusión simple",
            "Transporte activo primario",
            "Endocitosis",
            "Exocitosis"
        ],

        correctAnswer: 0,

        explanation:
            "La difusión simple es un transporte pasivo en el que determinadas sustancias atraviesan la membrana siguiendo su gradiente, sin requerir directamente ATP ni una proteína transportadora específica.",

        keyConcept:
            "Difusión simple = movimiento pasivo a favor del gradiente."
    },


    {
        id: 206,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "difusion-facilitada",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué diferencia principal existe entre difusión facilitada y difusión simple?",

        options: [
            "La difusión facilitada utiliza proteínas de membrana para transportar determinadas sustancias",
            "La difusión facilitada siempre utiliza ATP",
            "La difusión simple mueve sustancias contra su gradiente",
            "La difusión facilitada solamente ocurre dentro del núcleo"
        ],

        correctAnswer: 0,

        explanation:
            "Ambos procesos pueden ocurrir a favor del gradiente y no requieren directamente energía metabólica. Sin embargo, la difusión facilitada depende de proteínas de membrana, como canales o transportadores.",

        keyConcept:
            "Difusión facilitada = transporte pasivo mediado por proteínas."
    },


    {
        id: 207,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "osmosis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe la ósmosis?",

        options: [
            "El movimiento neto de agua a través de una membrana semipermeable impulsado por diferencias en concentración efectiva de solutos",
            "El movimiento de proteínas contra su gradiente utilizando ATP",
            "La división del núcleo durante la mitosis",
            "La síntesis de ARN a partir de ADN"
        ],

        correctAnswer: 0,

        explanation:
            "La ósmosis corresponde al movimiento neto de agua a través de una membrana selectivamente permeable debido a diferencias en la concentración efectiva de solutos entre ambos lados.",

        keyConcept:
            "Ósmosis = movimiento neto de agua a través de una membrana selectiva."
    },


    {
        id: 208,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "tonicidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Un eritrocito se coloca en una solución marcadamente hipotónica respecto a su interior. ¿Qué cambio es esperable?",

        options: [
            "Entrada neta de agua y aumento del volumen celular",
            "Salida neta de agua y reducción del volumen celular",
            "Ausencia absoluta de movimiento de agua",
            "Conversión del eritrocito en una célula nucleada"
        ],

        correctAnswer: 0,

        explanation:
            "En una solución hipotónica existe una menor concentración efectiva de solutos no penetrantes en el exterior respecto al interior celular. Esto favorece la entrada neta de agua, haciendo que el eritrocito aumente de volumen y, si el cambio es intenso, pueda sufrir hemólisis.",

        keyConcept:
            "Medio hipotónico → entrada de agua → aumento del volumen celular."
    },


    {
        id: 209,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "tonicidad",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Qué ocurre generalmente con una célula animal colocada en una solución hipertónica?",

        options: [
            "Pierde agua y disminuye su volumen",
            "Gana agua y aumenta su volumen",
            "Se divide inmediatamente",
            "Duplica automáticamente su ADN"
        ],

        correctAnswer: 0,

        explanation:
            "En un medio hipertónico existe una mayor concentración efectiva de solutos no penetrantes fuera de la célula. El agua tiende a salir por ósmosis, provocando una disminución del volumen celular.",

        keyConcept:
            "Medio hipertónico → salida de agua → reducción del volumen celular."
    },


    {
        id: 210,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "transporte-activo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica distingue al transporte activo primario?",

        options: [
            "Utiliza directamente una fuente de energía como ATP para transportar sustancias",
            "Solamente transporta agua",
            "Siempre mueve sustancias a favor del gradiente sin utilizar energía",
            "Ocurre únicamente durante la división celular"
        ],

        correctAnswer: 0,

        explanation:
            "El transporte activo primario utiliza directamente energía, generalmente obtenida de la hidrólisis de ATP, para mover sustancias a través de la membrana, frecuentemente contra sus gradientes electroquímicos.",

        keyConcept:
            "Transporte activo primario = uso directo de energía para mover solutos."
    },


    {
        id: 211,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "bomba-sodio-potasio",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Qué función cumple la bomba sodio-potasio ATPasa en la membrana celular?",

        options: [
            "Mantiene gradientes de sodio y potasio utilizando ATP",
            "Sintetiza ADN dentro del núcleo",
            "Produce glucosa en todas las células",
            "Transporta oxígeno unido a hemoglobina"
        ],

        correctAnswer: 0,

        explanation:
            "La Na+/K+ ATPasa utiliza ATP para transportar sodio hacia el exterior y potasio hacia el interior celular contra sus respectivos gradientes. Estos gradientes son fundamentales para el potencial de membrana, el volumen celular y numerosos transportes secundarios.",

        keyConcept:
            "Na+/K+ ATPasa → 3 Na+ salen y 2 K+ entran por cada ATP hidrolizado."
    },


    {
        id: 212,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "transporte-activo-secundario",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un transportador introduce glucosa en una célula aprovechando el gradiente de sodio previamente generado por la Na+/K+ ATPasa. ¿Qué tipo de transporte representa?",

        options: [
            "Transporte activo secundario",
            "Difusión simple",
            "Ósmosis",
            "Exocitosis"
        ],

        correctAnswer: 0,

        explanation:
            "El transporte activo secundario utiliza la energía almacenada en el gradiente electroquímico de otra sustancia. En este caso, el gradiente de sodio, mantenido indirectamente mediante ATP por la Na+/K+ ATPasa, impulsa el cotransporte de glucosa.",

        keyConcept:
            "Transporte activo secundario = utiliza la energía de un gradiente previamente establecido."
    },


    {
        id: 213,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "nucleo",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es una función principal del núcleo en una célula eucariota?",

        options: [
            "Contener y organizar gran parte del material genético celular",
            "Producir ATP mediante fosforilación oxidativa",
            "Realizar la digestión intracelular como función principal",
            "Sintetizar directamente todos los lípidos celulares"
        ],

        correctAnswer: 0,

        explanation:
            "El núcleo contiene la mayor parte del ADN de las células eucariotas y participa en la regulación de la expresión genética. Está separado del citoplasma por la envoltura nuclear.",

        keyConcept:
            "Núcleo = almacenamiento y regulación del material genético."
    },


    {
        id: 214,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "nucleolo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué proceso se relaciona principalmente con el nucléolo?",

        options: [
            "Producción de ARN ribosomal y ensamblaje inicial de subunidades ribosómicas",
            "Síntesis principal de ATP",
            "Degradación de sustancias mediante enzimas lisosomales",
            "Almacenamiento extracelular de calcio"
        ],

        correctAnswer: 0,

        explanation:
            "El nucléolo es una región nuclear especializada donde se produce gran parte del ARN ribosomal y se inicia el ensamblaje de las subunidades de los ribosomas.",

        keyConcept:
            "Nucléolo = ARN ribosomal y formación de subunidades ribosómicas."
    },


    {
        id: 215,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "ribosomas",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es la función principal de los ribosomas?",

        options: [
            "Sintetizar proteínas",
            "Almacenar glucosa",
            "Replicar cromosomas completos",
            "Producir bilis"
        ],

        correctAnswer: 0,

        explanation:
            "Los ribosomas realizan la traducción de la información contenida en el ARN mensajero y ensamblan aminoácidos para formar proteínas.",

        keyConcept:
            "Ribosoma = sitio de síntesis de proteínas."
    },


    {
        id: 216,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "reticulo-endoplasmico-rugoso",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una célula especializada en secretar grandes cantidades de proteínas tendría especialmente desarrollado:",

        options: [
            "Retículo endoplásmico rugoso",
            "Retículo endoplásmico liso exclusivamente",
            "Centrosoma como único organelo",
            "Peroxisoma exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "El retículo endoplásmico rugoso posee ribosomas asociados y participa en la síntesis y procesamiento inicial de proteínas destinadas, entre otros destinos, a secreción, membranas o ciertos organelos.",

        keyConcept:
            "Proteína destinada a secreción → RER → Golgi → vía secretora."
    },


    {
        id: 217,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "reticulo-endoplasmico-liso",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué función se relaciona con el retículo endoplásmico liso?",

        options: [
            "Síntesis de diversos lípidos",
            "Traducción de todas las proteínas citosólicas",
            "Replicación de todo el ADN nuclear",
            "Formación de cromosomas durante la mitosis"
        ],

        correctAnswer: 0,

        explanation:
            "El retículo endoplásmico liso participa en procesos como la síntesis de lípidos, detoxificación de determinadas sustancias y regulación de calcio en células especializadas.",

        keyConcept:
            "REL = síntesis lipídica, detoxificación y manejo de Ca2+ según el tipo celular."
    },


    {
        id: 218,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "aparato-golgi",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una proteína destinada a secreción ya fue sintetizada en el retículo endoplásmico rugoso. ¿Qué organelo participa posteriormente en su modificación, clasificación y distribución?",

        options: [
            "Aparato de Golgi",
            "Nucléolo",
            "Centrosoma",
            "Peroxisoma exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Las proteínas procedentes del retículo endoplásmico pueden ser transportadas al aparato de Golgi, donde se modifican, clasifican y empaquetan para enviarse hacia diferentes destinos celulares.",

        keyConcept:
            "Golgi = modifica, clasifica y distribuye productos celulares."
    },


    {
        id: 219,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "lisosomas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una función característica de los lisosomas?",

        options: [
            "Degradar materiales mediante enzimas hidrolíticas",
            "Generar la mayor parte del ATP celular",
            "Producir ARN mensajero",
            "Formar directamente el huso mitótico"
        ],

        correctAnswer: 0,

        explanation:
            "Los lisosomas contienen enzimas capaces de degradar macromoléculas y componentes celulares. Participan en procesos de digestión intracelular y reciclaje.",

        keyConcept:
            "Lisosoma = degradación y reciclaje intracelular."
    },


    {
        id: 220,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mitocondria",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué función se asocia principalmente con las mitocondrias?",

        options: [
            "Producción de ATP mediante respiración celular aerobia",
            "Almacenamiento de toda la información genética nuclear",
            "Producción de anticuerpos",
            "Digestión extracelular de proteínas"
        ],

        correctAnswer: 0,

        explanation:
            "Las mitocondrias desempeñan un papel central en el metabolismo energético y producen gran parte del ATP celular mediante procesos como el ciclo de Krebs y la fosforilación oxidativa.",

        keyConcept:
            "Mitocondria = metabolismo energético y producción de ATP."
    },


    {
        id: 221,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mitocondria",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué las crestas de la membrana interna mitocondrial son importantes para la producción de ATP?",

        options: [
            "Aumentan la superficie disponible para componentes de la cadena respiratoria y ATP sintasa",
            "Almacenan directamente cromosomas nucleares",
            "Permiten realizar la mitosis dentro de la mitocondria",
            "Eliminan la necesidad de oxígeno en la respiración aerobia"
        ],

        correctAnswer: 0,

        explanation:
            "La membrana interna mitocondrial contiene complejos de la cadena de transporte de electrones y ATP sintasa. Sus pliegues o crestas aumentan la superficie disponible para estos procesos.",

        keyConcept:
            "Crestas mitocondriales → mayor superficie para fosforilación oxidativa."
    },


    {
        id: 222,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "citoesqueleto",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una función general del citoesqueleto?",

        options: [
            "Participar en la organización celular, movimiento y transporte intracelular",
            "Almacenar exclusivamente ADN",
            "Sustituir completamente a la membrana plasmática",
            "Producir hormonas tiroideas"
        ],

        correctAnswer: 0,

        explanation:
            "El citoesqueleto es una red dinámica formada por componentes como microfilamentos, filamentos intermedios y microtúbulos. Participa en la forma celular, organización interna, movimiento, división y transporte de estructuras.",

        keyConcept:
            "Citoesqueleto = soporte dinámico, organización, transporte y movimiento."
    },


    {
        id: 223,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "microtubulos",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Qué componente del citoesqueleto participa de manera importante en la formación del huso mitótico?",

        options: [
            "Microtúbulos",
            "Fosfolípidos",
            "Glucógeno",
            "Colesterol"
        ],

        correctAnswer: 0,

        explanation:
            "Los microtúbulos forman parte del huso mitótico encargado de organizar y separar los cromosomas durante la división celular. También participan en transporte intracelular y en estructuras como cilios y flagelos.",

        keyConcept:
            "Microtúbulos → huso mitótico y transporte intracelular."
    },


    {
        id: 224,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "ciclo-celular",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿En qué fase del ciclo celular se replica normalmente el ADN nuclear?",

        options: [
            "Fase G1",
            "Fase S",
            "Fase G2",
            "Citocinesis"
        ],

        correctAnswer: 1,

        explanation:
            "La replicación del ADN ocurre durante la fase S de la interfase. De esta forma, antes de la división celular, cada cromosoma ha duplicado su material genético.",

        keyConcept:
            "Fase S = síntesis y duplicación del ADN."
    },


    {
        id: 225,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "ciclo-celular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cuál es la importancia de los puntos de control del ciclo celular?",

        options: [
            "Verificar condiciones y procesos celulares antes de permitir determinadas transiciones del ciclo",
            "Asegurar que todas las células se dividan continuamente",
            "Eliminar la necesidad de replicar ADN",
            "Permitir que cromosomas dañados se distribuyan siempre a células hijas"
        ],

        correctAnswer: 0,

        explanation:
            "Los puntos de control ayudan a verificar factores como integridad del ADN, correcta replicación y adecuada unión de cromosomas al huso. Si existen problemas, el ciclo puede detenerse para permitir respuestas celulares apropiadas.",

        keyConcept:
            "Puntos de control = mecanismos de vigilancia del ciclo celular."
    },


    {
        id: 226,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mitosis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es el resultado general de la mitosis seguida de citocinesis en una célula somática?",

        options: [
            "Dos células hijas con información cromosómica esencialmente equivalente a la célula original",
            "Cuatro células haploides diferentes",
            "Una célula con el doble de cromosomas permanentemente",
            "La destrucción obligatoria del núcleo"
        ],

        correctAnswer: 0,

        explanation:
            "La mitosis distribuye los cromosomas duplicados entre dos núcleos hijos. Después de la citocinesis, normalmente se obtienen dos células hijas con la misma dotación cromosómica que la célula progenitora, salvo cambios genéticos que hayan ocurrido.",

        keyConcept:
            "Mitosis → dos células hijas con conservación de la dotación cromosómica."
    },


    {
        id: 227,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mitosis",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Durante una etapa de la mitosis, los cromosomas se alinean aproximadamente en el plano ecuatorial de la célula. ¿Qué fase corresponde?",

        options: [
            "Profase",
            "Metafase",
            "Anafase",
            "Telofase"
        ],

        correctAnswer: 1,

        explanation:
            "Durante la metafase, los cromosomas se encuentran unidos al huso mitótico y se alinean en la región ecuatorial. Esta disposición precede a la separación de las cromátidas hermanas.",

        keyConcept:
            "Metafase = cromosomas alineados en la placa metafásica."
    },


    {
        id: 228,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mitosis",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué evento caracteriza principalmente a la anafase de la mitosis?",

        options: [
            "Separación de las cromátidas hermanas hacia polos opuestos",
            "Replicación completa del ADN",
            "Formación inicial de ribosomas",
            "Desaparición permanente de los cromosomas"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la anafase se separan las cromátidas hermanas y son desplazadas hacia polos opuestos de la célula mediante la acción del huso mitótico.",

        keyConcept:
            "Anafase → separación de cromátidas hermanas."
    },


    {
        id: 229,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "apoptosis",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué describe mejor la apoptosis?",

        options: [
            "Un proceso regulado de muerte celular que participa en desarrollo y mantenimiento de tejidos",
            "La división celular descontrolada",
            "La producción de ATP por la mitocondria",
            "El movimiento pasivo de agua"
        ],

        correctAnswer: 0,

        explanation:
            "La apoptosis es una forma regulada de muerte celular que permite eliminar células de manera controlada. Participa en el desarrollo, renovación tisular y eliminación de células que pueden representar un problema para el organismo.",

        keyConcept:
            "Apoptosis = muerte celular regulada."
    },


    {
        id: 230,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "integracion-celular",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula glandular produce una proteína que posteriormente será secretada al exterior. ¿Qué secuencia describe mejor el recorrido general de esa proteína?",

        options: [
            "Ribosomas asociados al RER → retículo endoplásmico → aparato de Golgi → vesículas → membrana plasmática",
            "Lisosoma → núcleo → mitocondria → cromosoma",
            "Núcleo → peroxisoma → nucléolo → membrana",
            "Mitocondria → centrosoma → ADN → lisosoma"
        ],

        correctAnswer: 0,

        explanation:
            "Muchas proteínas destinadas a secreción comienzan su síntesis en ribosomas asociados al retículo endoplásmico rugoso. Continúan por el sistema endomembranoso hacia el aparato de Golgi, son clasificadas y empaquetadas en vesículas y finalmente pueden fusionarse con la membrana plasmática mediante exocitosis.",

        keyConcept:
            "Proteína secretada: RER → Golgi → vesícula → membrana → exterior."
    },

    {
        id: 231,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "meiosis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una función fundamental de la meiosis en la reproducción sexual humana?",

        options: [
            "Producir células haploides a partir de células diploides",
            "Generar dos células diploides genéticamente idénticas",
            "Duplicar permanentemente el número de cromosomas",
            "Reparar directamente todos los daños del ADN"
        ],

        correctAnswer: 0,

        explanation:
            "La meiosis reduce a la mitad el número de cromosomas y permite formar células haploides. Esto hace posible que durante la fecundación se restablezca el número diploide característico de la especie.",

        keyConcept:
            "Meiosis → reducción cromosómica → células haploides."
    },


    {
        id: 232,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "meiosis",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué diferencia importante existe entre la meiosis I y la mitosis?",

        options: [
            "En la meiosis I se separan cromosomas homólogos, mientras que en la mitosis normalmente se separan cromátidas hermanas",
            "La meiosis I no involucra cromosomas",
            "La mitosis reduce siempre el número cromosómico a la mitad",
            "La meiosis I produce cuatro células directamente"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la meiosis I, los cromosomas homólogos de cada par se separan hacia células diferentes. En la mitosis, en cambio, el evento característico de la anafase es la separación de las cromátidas hermanas.",

        keyConcept:
            "Meiosis I separa homólogos; mitosis separa cromátidas hermanas."
    },


    {
        id: 233,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "recombinacion",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué proceso de la meiosis contribuye directamente a generar nuevas combinaciones de alelos entre cromosomas homólogos?",

        options: [
            "Entrecruzamiento o crossing-over",
            "Citocinesis mitótica exclusivamente",
            "Difusión simple",
            "Traducción ribosomal"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la profase I de la meiosis, cromosomas homólogos apareados pueden intercambiar segmentos entre cromátidas no hermanas. Este proceso de recombinación contribuye a la variabilidad genética.",

        keyConcept:
            "Crossing-over → intercambio entre cromátidas no hermanas → variabilidad genética."
    },


    {
        id: 234,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "meiosis",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Además del entrecruzamiento, ¿qué fenómeno de la meiosis contribuye a que los gametos presenten distintas combinaciones de cromosomas maternos y paternos?",

        options: [
            "Distribución independiente de los cromosomas homólogos",
            "Producción de ATP en las mitocondrias",
            "Difusión de agua por ósmosis",
            "Síntesis de proteínas en ribosomas"
        ],

        correctAnswer: 0,

        explanation:
            "La orientación de cada par de cromosomas homólogos durante la meiosis I es independiente de la de otros pares. Esto permite diferentes combinaciones de cromosomas de origen materno y paterno en los gametos.",

        keyConcept:
            "Distribución independiente + recombinación → diversidad genética."
    },


    {
        id: 235,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "no-disyuncion",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Si un par de cromosomas homólogos no se separa correctamente durante la meiosis I, ¿qué fenómeno ha ocurrido?",

        options: [
            "No disyunción",
            "Transcripción",
            "Difusión facilitada",
            "Apoptosis"
        ],

        correctAnswer: 0,

        explanation:
            "La no disyunción es una falla en la separación adecuada de cromosomas durante la división celular. Si ocurre en meiosis, puede producir gametos con un número anormal de cromosomas.",

        keyConcept:
            "No disyunción = falla en la separación cromosómica."
    },


    {
        id: 236,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "estructura-adn",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuáles son los componentes básicos de un nucleótido de ADN?",

        options: [
            "Fosfato, desoxirribosa y base nitrogenada",
            "Aminoácido, glucosa y fosfato",
            "Ribosa, ácido graso y proteína",
            "Colesterol, fosfolípido y glucógeno"
        ],

        correctAnswer: 0,

        explanation:
            "Cada nucleótido del ADN contiene un grupo fosfato, una pentosa denominada desoxirribosa y una base nitrogenada. Las bases del ADN son adenina, timina, citosina y guanina.",

        keyConcept:
            "Nucleótido de ADN = fosfato + desoxirribosa + base nitrogenada."
    },


    {
        id: 237,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "estructura-adn",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En una molécula de ADN de doble cadena, ¿qué base se aparea normalmente con la adenina?",

        options: [
            "Timina",
            "Citosina",
            "Guanina",
            "Uracilo"
        ],

        correctAnswer: 0,

        explanation:
            "En el ADN, la adenina se aparea con la timina y la citosina con la guanina. El uracilo aparece normalmente en ARN en lugar de timina.",

        keyConcept:
            "ADN: A–T y C–G."
    },


    {
        id: 238,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "replicacion-adn",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué significa que la replicación del ADN sea semiconservativa?",

        options: [
            "Cada molécula nueva conserva una cadena parental y contiene una cadena recién sintetizada",
            "Cada molécula nueva contiene únicamente cadenas antiguas",
            "El ADN se replica solamente en la mitad de las células",
            "La mitad de los cromosomas desaparece después de cada replicación"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la replicación, las dos cadenas parentales se separan y cada una sirve como molde para sintetizar una cadena complementaria. Por ello, cada molécula hija contiene una cadena original y una nueva.",

        keyConcept:
            "Replicación semiconservativa = una cadena parental + una cadena nueva."
    },


    {
        id: 239,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "replicacion-adn",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué enzima participa principalmente en la síntesis de nuevas cadenas de ADN durante la replicación?",

        options: [
            "ADN polimerasa",
            "ARN polimerasa exclusivamente",
            "Pepsina",
            "ATP sintasa"
        ],

        correctAnswer: 0,

        explanation:
            "Las ADN polimerasas catalizan la incorporación de desoxirribonucleótidos a una cadena de ADN en crecimiento utilizando una cadena molde.",

        keyConcept:
            "ADN polimerasa → síntesis de ADN."
    },


    {
        id: 240,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "replicacion-adn",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué la replicación precisa del ADN es fundamental antes de la división celular?",

        options: [
            "Porque permite que las células hijas reciban una copia adecuada de la información genética",
            "Porque convierte el ADN en proteínas antes de la mitosis",
            "Porque elimina todos los cromosomas originales",
            "Porque impide permanentemente cualquier cambio genético"
        ],

        correctAnswer: 0,

        explanation:
            "Antes de dividirse, una célula debe duplicar su ADN para que la información genética pueda distribuirse entre las células hijas. Los mecanismos de fidelidad y reparación reducen errores, aunque no los eliminan por completo.",

        keyConcept:
            "Replicación previa a división → permite transmitir información genética a las células hijas."
    },


    {
        id: 241,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "transcripcion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué proceso utiliza una secuencia de ADN como molde para producir una molécula de ARN?",

        options: [
            "Transcripción",
            "Traducción",
            "Replicación cromosómica",
            "Fosforilación oxidativa"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la transcripción, una ARN polimerasa utiliza una cadena de ADN como molde para sintetizar ARN. En genes codificantes de proteínas, el producto puede procesarse para originar ARN mensajero.",

        keyConcept:
            "Transcripción = ADN → ARN."
    },


    {
        id: 242,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "arn",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué base nitrogenada aparece normalmente en el ARN en lugar de la timina?",

        options: [
            "Uracilo",
            "Guanina",
            "Citosina",
            "Adenina"
        ],

        correctAnswer: 0,

        explanation:
            "El ARN contiene adenina, guanina, citosina y uracilo. En el ADN, la base correspondiente es la timina.",

        keyConcept:
            "ARN contiene uracilo; ADN contiene timina."
    },


    {
        id: 243,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "arn-mensajero",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la función principal del ARN mensajero en la síntesis de proteínas?",

        options: [
            "Transportar la información codificante hacia los ribosomas para su traducción",
            "Transportar oxígeno en la sangre",
            "Formar directamente la membrana plasmática",
            "Duplicar los centriolos"
        ],

        correctAnswer: 0,

        explanation:
            "El ARN mensajero contiene una secuencia derivada de la información genética y es utilizada por el ribosoma como plantilla para determinar el orden de aminoácidos de una proteína.",

        keyConcept:
            "ARNm → lleva información que será traducida por el ribosoma."
    },


    {
        id: 244,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "traduccion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Dónde ocurre la traducción de ARN mensajero a proteína?",

        options: [
            "En los ribosomas",
            "En los lisosomas",
            "En el aparato de Golgi exclusivamente",
            "En el centrosoma"
        ],

        correctAnswer: 0,

        explanation:
            "Los ribosomas leen los codones del ARN mensajero y coordinan la incorporación de aminoácidos para sintetizar una cadena polipeptídica.",

        keyConcept:
            "Traducción = ARNm → proteína en el ribosoma."
    },


    {
        id: 245,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "arn-transferencia",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué función desempeña el ARN de transferencia durante la traducción?",

        options: [
            "Transporta aminoácidos y reconoce codones del ARNm mediante su anticodón",
            "Replica el ADN nuclear",
            "Forma la membrana mitocondrial",
            "Degrada proteínas dentro del lisosoma"
        ],

        correctAnswer: 0,

        explanation:
            "Cada ARNt puede transportar un aminoácido específico y posee un anticodón capaz de reconocer un codón complementario del ARN mensajero. Esto permite incorporar los aminoácidos en el orden indicado por la información genética.",

        keyConcept:
            "ARNt = aminoácido + anticodón."
    },


    {
        id: 246,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "codigo-genetico",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es un codón?",

        options: [
            "Una secuencia de tres nucleótidos del ARNm que especifica un aminoácido o una señal de terminación",
            "Una proteína que replica el ADN",
            "Un organelo encargado de producir ATP",
            "Una molécula formada exclusivamente por lípidos"
        ],

        correctAnswer: 0,

        explanation:
            "El ribosoma interpreta el ARN mensajero en grupos de tres nucleótidos llamados codones. Muchos codones especifican aminoácidos y algunos funcionan como señales de terminación.",

        keyConcept:
            "Codón = triplete del ARNm interpretado durante la traducción."
    },


    {
        id: 247,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "expresion-genica",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos tipos celulares de una misma persona contienen esencialmente el mismo ADN, pero producen conjuntos diferentes de proteínas. ¿Cuál es la mejor explicación?",

        options: [
            "Expresan diferentes conjuntos de genes",
            "Cada tejido posee necesariamente un código genético diferente",
            "Una de las células carece de cromosomas",
            "Todas las proteínas se producen independientemente de la información genética"
        ],

        correctAnswer: 0,

        explanation:
            "La diferenciación celular depende en gran medida de qué genes están activos o reprimidos. Aunque numerosas células de un organismo contienen esencialmente el mismo genoma, sus patrones de expresión génica pueden ser muy diferentes.",

        keyConcept:
            "Mismo genoma puede producir fenotipos celulares distintos mediante expresión génica diferencial."
    },


    {
        id: 248,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mutaciones",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es una mutación genética?",

        options: [
            "Un cambio en la secuencia del material genético",
            "La síntesis normal de proteínas",
            "El movimiento de agua por ósmosis",
            "La separación normal de cromátidas durante mitosis"
        ],

        correctAnswer: 0,

        explanation:
            "Una mutación es una modificación de la secuencia del material genético. Sus consecuencias pueden variar ampliamente dependiendo del tipo de cambio, su localización y el contexto celular.",

        keyConcept:
            "Mutación = cambio en la secuencia genética."
    },


    {
        id: 249,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mutaciones",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una sustitución de un nucleótido modifica un codón, pero el nuevo codón especifica el mismo aminoácido. ¿Cómo puede describirse esta mutación?",

        options: [
            "Silenciosa",
            "De cambio de marco obligatoriamente",
            "No disyunción",
            "Deleción cromosómica completa"
        ],

        correctAnswer: 0,

        explanation:
            "Debido a la redundancia del código genético, diferentes codones pueden especificar el mismo aminoácido. Por ello, algunas sustituciones no modifican la secuencia de aminoácidos de la proteína y se denominan mutaciones silenciosas.",

        keyConcept:
            "Mutación silenciosa → cambia el codón pero no el aminoácido."
    },


    {
        id: 250,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mutaciones",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "La inserción de un solo nucleótido dentro de una región codificante puede modificar numerosos codones posteriores. ¿Qué fenómeno explica este efecto?",

        options: [
            "Cambio del marco de lectura",
            "Difusión facilitada",
            "Entrecruzamiento normal",
            "Replicación semiconservativa"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando se insertan o eliminan nucleótidos en cantidades no múltiplos de tres dentro de una región codificante, puede desplazarse el marco de lectura. Esto modifica los tripletes interpretados desde el sitio de la alteración.",

        keyConcept:
            "Inserción/deleción no múltiplo de 3 → posible cambio de marco de lectura."
    },


    {
        id: 251,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "reparacion-adn",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué los mecanismos celulares de reparación del ADN son importantes?",

        options: [
            "Ayudan a corregir determinados daños y reducen la acumulación de alteraciones genéticas",
            "Garantizan que nunca ocurra ninguna mutación",
            "Sustituyen completamente a la replicación",
            "Eliminan la necesidad de puntos de control"
        ],

        correctAnswer: 0,

        explanation:
            "El ADN puede sufrir daños por procesos metabólicos y agentes externos. Los sistemas de reparación detectan y corrigen muchos de estos daños, contribuyendo a mantener la estabilidad del genoma, aunque no son infalibles.",

        keyConcept:
            "Reparación del ADN → mantenimiento de la estabilidad genómica."
    },


    {
        id: 252,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "señalizacion-celular",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Para que una célula responda específicamente a una señal química, normalmente necesita:",

        options: [
            "Un receptor capaz de reconocer esa señal",
            "Duplicar primero todos sus cromosomas",
            "Eliminar su membrana plasmática",
            "Poseer necesariamente cilios"
        ],

        correctAnswer: 0,

        explanation:
            "La respuesta a muchas señales depende de la presencia de receptores específicos. Una célula que no posee el receptor adecuado puede no responder a una señal aunque esté expuesta a ella.",

        keyConcept:
            "Señal + receptor específico → posibilidad de respuesta celular."
    },


    {
        id: 253,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "receptores-membrana",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una molécula señalizadora no puede atravesar fácilmente la bicapa lipídica. ¿Dónde puede localizarse el receptor que inicia su respuesta celular?",

        options: [
            "En la membrana plasmática",
            "Exclusivamente dentro del nucléolo",
            "Únicamente dentro de la mitocondria",
            "Fuera de la célula sin contacto con ella"
        ],

        correctAnswer: 0,

        explanation:
            "Muchas moléculas hidrosolubles no atraviesan libremente la bicapa lipídica y se unen a receptores situados en la superficie celular. La activación del receptor transmite la señal hacia el interior mediante mecanismos intracelulares.",

        keyConcept:
            "Señales que no cruzan la membrana suelen utilizar receptores de superficie."
    },


    {
        id: 254,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "receptores-intracelulares",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una hormona liposoluble atraviesa la membrana plasmática y modifica la expresión de determinados genes. ¿Qué tipo de receptor puede participar directamente?",

        options: [
            "Receptor intracelular",
            "Canal de agua exclusivamente",
            "Ribosoma extracelular",
            "Receptor situado únicamente en una bacteria"
        ],

        correctAnswer: 0,

        explanation:
            "Algunas moléculas liposolubles pueden atravesar la membrana plasmática y unirse a receptores intracelulares. El complejo resultante puede influir directa o indirectamente sobre la transcripción de genes.",

        keyConcept:
            "Señal liposoluble → receptor intracelular → regulación de expresión génica."
    },


    {
        id: 255,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "segundos-mensajeros",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Cuál es una función general de los segundos mensajeros en la señalización celular?",

        options: [
            "Transmitir y, en muchos casos, amplificar señales dentro de la célula",
            "Transportar cromosomas entre células",
            "Sustituir permanentemente al ADN",
            "Formar la pared de todas las células humanas"
        ],

        correctAnswer: 0,

        explanation:
            "Moléculas intracelulares como AMPc o determinados iones pueden actuar como segundos mensajeros. Se generan o modifican después de la activación de un receptor y permiten transmitir la información hacia diferentes efectores celulares.",

        keyConcept:
            "Segundo mensajero = transmisión intracelular y posible amplificación de una señal."
    },


    {
        id: 256,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "atp",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es la función general del ATP en la célula?",

        options: [
            "Actuar como intermediario energético utilizado en numerosos procesos celulares",
            "Almacenar toda la información hereditaria",
            "Formar exclusivamente la membrana plasmática",
            "Transportar oxígeno en eritrocitos"
        ],

        correctAnswer: 0,

        explanation:
            "El ATP permite acoplar procesos que liberan energía con procesos que la requieren. Se utiliza en transporte activo, síntesis de moléculas, movimiento celular y muchas otras funciones.",

        keyConcept:
            "ATP = principal intermediario energético de numerosos procesos celulares."
    },


    {
        id: 257,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "glucolisis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Dónde ocurre la glucólisis en una célula eucariota?",

        options: [
            "En el citosol",
            "Dentro del núcleo",
            "Exclusivamente en el aparato de Golgi",
            "Dentro del lisosoma"
        ],

        correctAnswer: 0,

        explanation:
            "La glucólisis ocurre en el citosol y transforma una molécula de glucosa en productos que incluyen piruvato, generando una cantidad neta de ATP y NADH.",

        keyConcept:
            "Glucólisis → citosol."
    },


    {
        id: 258,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "respiracion-celular",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "En condiciones aerobias, ¿qué ventaja proporciona la respiración mitocondrial respecto a depender únicamente de la glucólisis?",

        options: [
            "Permite obtener mucho más ATP por molécula de glucosa",
            "Impide completamente la utilización de glucosa",
            "Elimina la necesidad de transferir electrones",
            "Produce ADN en lugar de energía"
        ],

        correctAnswer: 0,

        explanation:
            "La oxidación aerobia de los productos derivados de la glucosa, incluyendo el ciclo del ácido cítrico y la fosforilación oxidativa, permite obtener considerablemente más ATP que la glucólisis por sí sola.",

        keyConcept:
            "Respiración aerobia → rendimiento energético mayor que glucólisis aislada."
    },


    {
        id: 259,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "fosforilacion-oxidativa",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Qué función cumple el gradiente de protones generado a través de la membrana interna mitocondrial?",

        options: [
            "Proporciona energía para que la ATP sintasa produzca ATP",
            "Replica directamente el ADN nuclear",
            "Transporta proteínas hacia el aparato de Golgi",
            "Provoca necesariamente la división celular"
        ],

        correctAnswer: 0,

        explanation:
            "La cadena de transporte de electrones utiliza energía para generar un gradiente electroquímico de protones a través de la membrana interna mitocondrial. El retorno de protones mediante ATP sintasa proporciona energía para sintetizar ATP.",

        keyConcept:
            "Gradiente de H+ → ATP sintasa → producción de ATP."
    },


    {
        id: 260,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "integracion-celular",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una sustancia inhibe la producción de ATP mitocondrial en una célula con alta demanda energética. ¿Cuál de las siguientes funciones podría afectarse directamente por la reducción de ATP?",

        options: [
            "El transporte activo de iones a través de la membrana",
            "El apareamiento complementario entre bases del ADN ya existente",
            "La presencia de fosfolípidos en una membrana previamente formada",
            "La identidad química de las bases nitrogenadas"
        ],

        correctAnswer: 0,

        explanation:
            "Numerosos procesos celulares requieren energía derivada del ATP. El transporte activo, como el realizado por la Na+/K+ ATPasa, depende directamente de ATP. Una disminución importante de su disponibilidad puede alterar gradientes iónicos y, posteriormente, múltiples funciones celulares.",

        keyConcept:
            "Menor ATP → falla de procesos energéticamente dependientes, como transporte activo."
    },

    {
        id: 261,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "enzimas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la función principal de una enzima en una reacción bioquímica?",

        options: [
            "Disminuir la energía de activación y acelerar la reacción",
            "Modificar permanentemente el equilibrio químico de la reacción",
            "Aumentar necesariamente la temperatura celular",
            "Convertirse por completo en producto durante la reacción"
        ],

        correctAnswer: 0,

        explanation:
            "Las enzimas actúan como catalizadores biológicos. Facilitan una ruta de reacción con menor energía de activación, aumentando su velocidad sin consumirse de manera permanente ni modificar el equilibrio químico final.",

        keyConcept:
            "Enzima → disminuye energía de activación y acelera la reacción."
    },


    {
        id: 262,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "enzimas",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una enzima pierde gran parte de su estructura tridimensional debido a una temperatura excesivamente alta. ¿Qué consecuencia es probable?",

        options: [
            "Puede disminuir su actividad porque se altera la forma necesaria para interactuar con el sustrato",
            "Su actividad aumenta indefinidamente",
            "Se transforma necesariamente en ADN",
            "Comienza a producir ATP sin sustrato"
        ],

        correctAnswer: 0,

        explanation:
            "La función de una enzima depende de su estructura tridimensional. Una temperatura excesiva puede provocar desnaturalización y alterar regiones esenciales para la unión al sustrato o la catálisis.",

        keyConcept:
            "Estructura proteica adecuada → función enzimática adecuada."
    },


    {
        id: 263,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "enzimas",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Un inhibidor compite con el sustrato por el mismo sitio de unión de una enzima. ¿Qué tipo de inhibición describe mejor este mecanismo?",

        options: [
            "Competitiva",
            "No competitiva exclusivamente",
            "Irreversible obligatoria",
            "Osmótica"
        ],

        correctAnswer: 0,

        explanation:
            "En la inhibición competitiva, inhibidor y sustrato compiten por el sitio activo de la enzima. El efecto puede depender de sus concentraciones relativas y de sus afinidades por la enzima.",

        keyConcept:
            "Inhibición competitiva → sustrato e inhibidor compiten por el sitio activo."
    },


    {
        id: 264,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "metabolismo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué diferencia general existe entre catabolismo y anabolismo?",

        options: [
            "El catabolismo degrada moléculas y el anabolismo sintetiza moléculas complejas",
            "El catabolismo sintetiza exclusivamente ADN y el anabolismo lo destruye",
            "Ambos términos describen exactamente el mismo proceso",
            "El anabolismo ocurre únicamente fuera de las células"
        ],

        correctAnswer: 0,

        explanation:
            "Las rutas catabólicas degradan moléculas y suelen liberar energía que puede capturarse en formas aprovechables. Las rutas anabólicas utilizan energía y precursores para sintetizar estructuras y moléculas más complejas.",

        keyConcept:
            "Catabolismo = degradación; anabolismo = síntesis."
    },


    {
        id: 265,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "metabolismo",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué las células organizan muchas reacciones metabólicas en rutas con múltiples pasos enzimáticos?",

        options: [
            "Permite regular y coordinar de manera más precisa el flujo metabólico",
            "Impide que las enzimas participen en el metabolismo",
            "Hace innecesario cualquier intercambio de energía",
            "Garantiza que todas las reacciones sean irreversibles"
        ],

        correctAnswer: 0,

        explanation:
            "Las rutas metabólicas permiten transformar gradualmente unas moléculas en otras y ofrecen múltiples puntos de regulación. Esto facilita ajustar la actividad metabólica según las necesidades celulares.",

        keyConcept:
            "Rutas metabólicas → transformación secuencial y regulación coordinada."
    },


    {
        id: 266,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "fermentacion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Cuando la disponibilidad de oxígeno es limitada, ¿qué ventaja proporciona la formación de lactato a partir de piruvato en determinadas células humanas?",

        options: [
            "Permite regenerar NAD+ y mantener temporalmente la glucólisis",
            "Produce más ATP que toda la respiración aerobia",
            "Sustituye permanentemente a las mitocondrias",
            "Duplica directamente el ADN"
        ],

        correctAnswer: 0,

        explanation:
            "La conversión de piruvato en lactato permite regenerar NAD+, necesario para que continúe la glucólisis. Esto ayuda a mantener una producción limitada de ATP cuando la oxidación mitocondrial no cubre la demanda.",

        keyConcept:
            "Producción de lactato → regeneración de NAD+ → continuidad de glucólisis."
    },


    {
        id: 267,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "peroxisomas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué función se relaciona con los peroxisomas?",

        options: [
            "Participar en determinadas reacciones oxidativas y en el metabolismo del peróxido de hidrógeno",
            "Traducir directamente ARN mensajero",
            "Almacenar todos los cromosomas celulares",
            "Formar el huso mitótico como función principal"
        ],

        correctAnswer: 0,

        explanation:
            "Los peroxisomas contienen enzimas involucradas en diversas reacciones oxidativas. También poseen mecanismos, como la actividad de catalasa, que participan en el manejo del peróxido de hidrógeno.",

        keyConcept:
            "Peroxisoma = reacciones oxidativas y manejo de H2O2."
    },


    {
        id: 268,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "especies-reactivas-oxigeno",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué una acumulación excesiva de especies reactivas de oxígeno puede ser perjudicial para una célula?",

        options: [
            "Puede dañar lípidos, proteínas y material genético",
            "Convierte necesariamente todas las proteínas en glucosa",
            "Impide únicamente la entrada de agua",
            "Produce cromosomas adicionales de manera inmediata"
        ],

        correctAnswer: 0,

        explanation:
            "Las especies reactivas de oxígeno pueden reaccionar con componentes celulares y producir daño oxidativo en membranas, proteínas y ácidos nucleicos. Las células poseen sistemas antioxidantes para limitar estos efectos.",

        keyConcept:
            "Exceso de especies reactivas → estrés oxidativo y daño celular."
    },


    {
        id: 269,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "endocitosis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe la endocitosis?",

        options: [
            "La incorporación de materiales mediante invaginación de la membrana y formación de vesículas",
            "La síntesis de ADN durante la fase S",
            "La salida de sodio mediante la Na+/K+ ATPasa exclusivamente",
            "La producción de ATP en la mitocondria"
        ],

        correctAnswer: 0,

        explanation:
            "La endocitosis permite introducir materiales desde el medio extracelular mediante deformación de la membrana plasmática y formación de vesículas intracelulares.",

        keyConcept:
            "Endocitosis = entrada de material mediante vesículas."
    },


    {
        id: 270,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "endocitosis-receptor",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una célula internaliza selectivamente una molécula después de que esta se une a un receptor específico de su membrana. ¿Qué mecanismo describe mejor el proceso?",

        options: [
            "Endocitosis mediada por receptor",
            "Difusión simple",
            "Ósmosis",
            "Transcripción"
        ],

        correctAnswer: 0,

        explanation:
            "La endocitosis mediada por receptor permite captar selectivamente determinadas moléculas. El ligando se une a su receptor y el complejo puede concentrarse en regiones de membrana que posteriormente forman vesículas.",

        keyConcept:
            "Receptor específico + internalización vesicular = endocitosis mediada por receptor."
    },


    {
        id: 271,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "exocitosis",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una célula secretora libera una proteína almacenada en una vesícula mediante fusión de esta con la membrana plasmática. ¿Qué proceso ocurre?",

        options: [
            "Exocitosis",
            "Endocitosis",
            "Difusión simple",
            "Replicación"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la exocitosis, una vesícula intracelular se fusiona con la membrana plasmática y libera su contenido hacia el espacio extracelular. Este mecanismo es fundamental para la secreción celular.",

        keyConcept:
            "Exocitosis = vesícula + membrana → liberación al exterior."
    },


    {
        id: 272,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "autofagia",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué función general cumple la autofagia?",

        options: [
            "Contribuye al reciclaje de componentes celulares y a la eliminación de estructuras dañadas",
            "Duplica automáticamente todos los cromosomas",
            "Transporta oxígeno entre tejidos",
            "Produce anticuerpos fuera de las células"
        ],

        correctAnswer: 0,

        explanation:
            "La autofagia es un proceso regulado mediante el cual componentes citoplasmáticos pueden dirigirse hacia compartimentos degradativos para ser reciclados. Participa en mantenimiento celular y respuesta a determinadas condiciones de estrés.",

        keyConcept:
            "Autofagia = degradación y reciclaje controlado de componentes celulares."
    },


    {
        id: 273,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "uniones-estrechas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué función desempeñan principalmente las uniones estrechas entre células epiteliales?",

        options: [
            "Limitan el paso de sustancias entre células vecinas y ayudan a mantener la polaridad epitelial",
            "Generan ATP para todas las células",
            "Separan cromátidas durante la mitosis",
            "Sintetizan proteínas secretoras"
        ],

        correctAnswer: 0,

        explanation:
            "Las uniones estrechas forman barreras entre células adyacentes que regulan el paso paracelular de sustancias. También ayudan a mantener diferencias entre dominios de la membrana celular.",

        keyConcept:
            "Uniones estrechas → barrera paracelular y mantenimiento de polaridad."
    },


    {
        id: 274,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "desmosomas",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Un tejido está sometido repetidamente a fuerzas mecánicas y necesita mantener una adhesión fuerte entre sus células. ¿Qué estructura resulta especialmente importante?",

        options: [
            "Desmosomas",
            "Ribosomas libres",
            "Nucléolos",
            "Peroxisomas"
        ],

        correctAnswer: 0,

        explanation:
            "Los desmosomas son uniones celulares que proporcionan adhesión mecánica entre células y se conectan con filamentos intermedios. Son especialmente útiles en tejidos sometidos a tensión.",

        keyConcept:
            "Desmosomas → resistencia mecánica entre células."
    },


    {
        id: 275,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "uniones-gap",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué permiten las uniones comunicantes o gap junctions?",

        options: [
            "El paso directo de pequeños solutos e iones entre células vecinas",
            "La transferencia completa de núcleos entre células",
            "La síntesis de ADN extracelular",
            "El almacenamiento de proteínas dentro del Golgi"
        ],

        correctAnswer: 0,

        explanation:
            "Las uniones comunicantes forman canales entre células adyacentes que permiten el intercambio de determinados iones y moléculas pequeñas. Esto facilita la comunicación y coordinación celular.",

        keyConcept:
            "Gap junctions → comunicación directa entre células vecinas."
    },


    {
        id: 276,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "matriz-extracelular",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una función importante de la matriz extracelular?",

        options: [
            "Proporcionar soporte estructural y participar en señales que influyen sobre las células",
            "Almacenar todo el ADN del organismo",
            "Sustituir los ribosomas durante la traducción",
            "Generar directamente potenciales de acción"
        ],

        correctAnswer: 0,

        explanation:
            "La matriz extracelular contiene proteínas y otros componentes que proporcionan soporte a los tejidos. Además, puede interactuar con receptores celulares e influir en adhesión, migración, proliferación y diferenciación.",

        keyConcept:
            "Matriz extracelular = soporte + interacción y señalización celular."
    },


    {
        id: 277,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "integrinas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Qué función general desempeñan las integrinas?",

        options: [
            "Conectan interacciones de la matriz extracelular con estructuras y señales dentro de la célula",
            "Replican directamente el ADN",
            "Funcionan exclusivamente como enzimas digestivas",
            "Transportan oxígeno en la sangre"
        ],

        correctAnswer: 0,

        explanation:
            "Las integrinas son proteínas transmembrana que permiten la adhesión a componentes de la matriz extracelular y conectan estas interacciones con el citoesqueleto y vías de señalización intracelular.",

        keyConcept:
            "Integrinas → conexión matriz extracelular-citoesqueleto y señalización."
    },


    {
        id: 278,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "diferenciacion-celular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Durante el desarrollo, una célula adquiere características estructurales y funcionales propias de una neurona. ¿Qué proceso describe esta especialización?",

        options: [
            "Diferenciación celular",
            "Ósmosis",
            "Replicación semiconservativa",
            "Difusión simple"
        ],

        correctAnswer: 0,

        explanation:
            "La diferenciación celular es el proceso mediante el cual las células adquieren características especializadas. Involucra cambios regulados en expresión génica y organización celular sin requerir que cada tipo celular posea un genoma completamente distinto.",

        keyConcept:
            "Diferenciación = adquisición de identidad y función celular especializada."
    },


    {
        id: 279,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "celulas-madre",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica general define a una célula madre?",

        options: [
            "Capacidad de autorrenovarse y generar células que pueden diferenciarse",
            "Incapacidad absoluta para dividirse",
            "Ausencia completa de ADN",
            "Producción exclusiva de eritrocitos en cualquier tejido"
        ],

        correctAnswer: 0,

        explanation:
            "Las células madre poseen capacidad de autorrenovación y pueden originar células que siguen diferentes programas de diferenciación. El alcance de esa capacidad depende del tipo de célula madre.",

        keyConcept:
            "Célula madre = autorrenovación + potencial de diferenciación."
    },


    {
        id: 280,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "celulas-madre",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué describe mejor a una célula pluripotente?",

        options: [
            "Puede generar numerosos tipos celulares derivados de las tres capas germinales, pero no por sí sola un organismo completo",
            "Solamente puede generar un único tipo celular",
            "Carece de capacidad de división",
            "Puede producir únicamente células sanguíneas"
        ],

        correctAnswer: 0,

        explanation:
            "La pluripotencia implica capacidad para generar una gran variedad de tipos celulares correspondientes a las tres capas germinales. Es distinta de la totipotencia, que posee un potencial de desarrollo aún más amplio.",

        keyConcept:
            "Pluripotencia = capacidad de originar múltiples tipos celulares de las tres capas germinales."
    },


    {
        id: 281,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "apoptosis",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Por qué la apoptosis es importante durante el desarrollo y mantenimiento de los tejidos?",

        options: [
            "Permite eliminar de forma regulada células que ya no son necesarias o presentan determinadas alteraciones",
            "Provoca necesariamente inflamación intensa en todos los casos",
            "Hace que todas las células se dividan",
            "Sustituye completamente a la diferenciación celular"
        ],

        correctAnswer: 0,

        explanation:
            "La apoptosis permite retirar células de manera organizada y regulada. Participa en la formación de estructuras durante el desarrollo, renovación tisular y eliminación de determinadas células alteradas.",

        keyConcept:
            "Apoptosis → eliminación celular regulada con funciones fisiológicas."
    },


    {
        id: 282,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "apoptosis",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué grupo de enzimas desempeña un papel central en la ejecución de la apoptosis?",

        options: [
            "Caspasas",
            "ADN polimerasas",
            "Lipasas pancreáticas",
            "ATP sintasas"
        ],

        correctAnswer: 0,

        explanation:
            "Las caspasas son proteasas que participan en cascadas de señalización apoptótica. Una vez activadas, degradan proteínas celulares específicas y contribuyen a ejecutar el programa de muerte celular.",

        keyConcept:
            "Caspasas = proteasas centrales en la apoptosis."
    },


    {
        id: 283,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "proliferacion-celular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una célula recibe una señal que activa proteínas reguladoras y favorece su entrada al ciclo celular. ¿Qué tipo de señal puede representar?",

        options: [
            "Una señal mitogénica",
            "Una señal osmótica exclusivamente",
            "Una señal de traducción genética",
            "Una señal de difusión simple"
        ],

        correctAnswer: 0,

        explanation:
            "Los mitógenos son señales que favorecen la progresión del ciclo celular mediante vías que regulan proteínas implicadas en proliferación. La respuesta depende del tipo celular y de su contexto.",

        keyConcept:
            "Mitógeno → señal que favorece progresión del ciclo y proliferación."
    },


    {
        id: 284,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "ciclinas-cdk",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué función general tienen las ciclinas y las quinasas dependientes de ciclina en el ciclo celular?",

        options: [
            "Regulan transiciones entre distintas etapas del ciclo celular",
            "Transportan oxígeno hacia las mitocondrias",
            "Forman la bicapa lipídica",
            "Degradan exclusivamente glucosa"
        ],

        correctAnswer: 0,

        explanation:
            "Las ciclinas cambian su concentración a lo largo del ciclo y regulan la actividad de quinasas dependientes de ciclina. Estos complejos modifican proteínas que permiten o controlan transiciones entre etapas.",

        keyConcept:
            "Ciclinas + CDK → control de progresión del ciclo celular."
    },


    {
        id: 285,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "supresores-tumorales",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cuál es una función general de las proteínas supresoras tumorales?",

        options: [
            "Limitar proliferación inapropiada y favorecer respuestas ante daño celular",
            "Obligar a todas las células a dividirse continuamente",
            "Aumentar necesariamente todas las mutaciones",
            "Eliminar la necesidad de reparar ADN"
        ],

        correctAnswer: 0,

        explanation:
            "Las proteínas supresoras tumorales participan en mecanismos que restringen la proliferación, controlan puntos de vigilancia y pueden favorecer reparación, senescencia o muerte celular ante determinadas alteraciones.",

        keyConcept:
            "Supresores tumorales → frenos de proliferación y protección de estabilidad celular."
    },


    {
        id: 286,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "p53",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una célula detecta daño importante en su ADN. ¿Qué función puede desempeñar la proteína p53?",

        options: [
            "Favorecer la detención del ciclo y activar respuestas como reparación o apoptosis según el contexto",
            "Acelerar siempre la división sin importar el daño",
            "Transportar sodio a través de la membrana",
            "Sintetizar directamente fosfolípidos"
        ],

        correctAnswer: 0,

        explanation:
            "p53 es una proteína reguladora que puede responder a daño genético promoviendo la detención del ciclo celular. Dependiendo de la magnitud y contexto del daño, puede favorecer reparación u otras respuestas como apoptosis.",

        keyConcept:
            "p53 → vigilancia del daño genético y control de proliferación."
    },


    {
        id: 287,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "cancer",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué la acumulación de alteraciones en genes que regulan proliferación, reparación y muerte celular puede favorecer el desarrollo de cáncer?",

        options: [
            "Porque puede permitir supervivencia y proliferación inapropiada de células alteradas",
            "Porque todas las mutaciones provocan inmediatamente cáncer",
            "Porque elimina necesariamente todos los cromosomas",
            "Porque impide cualquier división celular"
        ],

        correctAnswer: 0,

        explanation:
            "El desarrollo tumoral puede involucrar la acumulación progresiva de alteraciones que afectan mecanismos de crecimiento, reparación, supervivencia y muerte celular. No toda mutación causa cáncer, pero ciertas combinaciones pueden favorecer expansión celular anormal.",

        keyConcept:
            "Cáncer = alteración acumulativa de mecanismos que controlan crecimiento y supervivencia celular."
    },


    {
        id: 288,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "receptores-señalizacion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula posee un receptor de membrana mutado que permanece activo incluso en ausencia de su ligando. ¿Qué consecuencia podría producirse?",

        options: [
            "Activación persistente de la vía de señalización asociada",
            "Desaparición automática de todo el ADN",
            "Imposibilidad absoluta de producir ATP",
            "Conversión inmediata de la célula en un eritrocito"
        ],

        correctAnswer: 0,

        explanation:
            "Si un receptor permanece activo sin requerir su señal normal, puede transmitir continuamente información hacia el interior celular. Dependiendo de la vía afectada, esto puede alterar procesos como proliferación, supervivencia o metabolismo.",

        keyConcept:
            "Receptor constitutivamente activo → señalización persistente."
    },


    {
        id: 289,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "homeostasis-celular",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula pierde la capacidad de mantener sus gradientes de sodio y potasio debido a una reducción grave de ATP. ¿Qué consecuencia puede aparecer?",

        options: [
            "Alteración del potencial de membrana y del equilibrio osmótico celular",
            "Duplicación inmediata de todos los cromosomas",
            "Aumento ilimitado de la síntesis proteica",
            "Conversión del sodio en potasio"
        ],

        correctAnswer: 0,

        explanation:
            "La Na+/K+ ATPasa depende de ATP para mantener gradientes iónicos. Una reducción grave de energía puede alterar estos gradientes, modificar el potencial de membrana y afectar el movimiento osmótico de agua y el volumen celular.",

        keyConcept:
            "ATP → gradientes iónicos → potencial de membrana y homeostasis celular."
    },


    {
        id: 290,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "integracion-celular",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula detecta una señal extracelular, activa una cascada intracelular, modifica la expresión de varios genes y posteriormente cambia su comportamiento. ¿Qué principio celular ilustra mejor esta secuencia?",

        options: [
            "Las células integran señales del entorno y pueden convertirlas en respuestas funcionales mediante vías de señalización y regulación génica",
            "Toda respuesta celular depende únicamente de difusión simple",
            "La expresión génica es independiente de las señales celulares",
            "Los receptores solamente sirven para transportar nutrientes"
        ],

        correctAnswer: 0,

        explanation:
            "La señalización celular permite detectar información externa mediante receptores y transmitirla mediante redes intracelulares. Estas vías pueden modificar proteínas existentes o cambiar la expresión génica, generando respuestas como proliferación, diferenciación, secreción o adaptación metabólica.",

        keyConcept:
            "Señal → receptor → transducción → respuesta celular."
    },

    {
        id: 291,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "membrana-plasmatica",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una célula disminuye considerablemente el colesterol de su membrana plasmática. ¿Qué propiedad podría verse alterada?",

        options: [
            "La regulación de la fluidez y estabilidad de la membrana",
            "La secuencia de bases del ADN nuclear",
            "El número de cromosomas de manera inmediata",
            "La síntesis de ARN ribosomal en el nucléolo"
        ],

        correctAnswer: 0,

        explanation:
            "El colesterol se intercala entre los fosfolípidos y contribuye a regular la fluidez y estabilidad de las membranas celulares. Su efecto depende de condiciones como la temperatura y la composición lipídica.",

        keyConcept:
            "Colesterol de membrana → regulación de fluidez y estabilidad."
    },


    {
        id: 292,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "receptores",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una hormona se encuentra en concentración normal, pero una célula presenta una disminución marcada de sus receptores específicos. ¿Qué consecuencia es más probable?",

        options: [
            "La respuesta celular a la hormona puede disminuir",
            "La hormona se convierte automáticamente en ATP",
            "La célula duplica su ADN inmediatamente",
            "La hormona atraviesa cualquier membrana sin importar sus propiedades"
        ],

        correctAnswer: 0,

        explanation:
            "La respuesta celular depende no solo de la concentración de una señal, sino también de la presencia y funcionalidad de sus receptores. Una reducción importante del número de receptores puede disminuir la sensibilidad celular.",

        keyConcept:
            "Respuesta celular depende de señal + receptor + vía intracelular funcional."
    },


    {
        id: 293,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "transporte-membrana",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una sustancia utiliza una proteína transportadora para atravesar la membrana a favor de su gradiente. Al aumentar mucho su concentración, la velocidad de transporte alcanza un límite. ¿Qué explica este comportamiento?",

        options: [
            "La cantidad disponible de transportadores puede saturarse",
            "La difusión facilitada comienza a consumir ADN",
            "La membrana deja de contener fosfolípidos",
            "El gradiente desaparece necesariamente al aumentar la concentración"
        ],

        correctAnswer: 0,

        explanation:
            "En la difusión facilitada interviene un número limitado de proteínas transportadoras. Cuando una gran proporción está ocupada, aumentar todavía más la concentración del soluto produce incrementos cada vez menores en la velocidad de transporte.",

        keyConcept:
            "Transporte mediado por proteínas → puede presentar saturación."
    },


    {
        id: 294,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "citoesqueleto",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Un compuesto impide la polimerización adecuada de los microtúbulos. ¿Qué proceso celular puede afectarse directamente?",

        options: [
            "La separación de cromosomas durante la división celular",
            "El apareamiento A-T del ADN",
            "La formación de enlaces peptídicos como única consecuencia",
            "La difusión simple de oxígeno a través de la bicapa"
        ],

        correctAnswer: 0,

        explanation:
            "Los microtúbulos son componentes esenciales del huso mitótico. Si su organización se altera, puede afectarse la unión, movimiento y separación adecuada de los cromosomas durante la división.",

        keyConcept:
            "Microtúbulos → huso mitótico → segregación cromosómica."
    },


    {
        id: 295,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "proteinas",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una proteína recién sintetizada debe adquirir una estructura tridimensional adecuada para funcionar. ¿Por qué es importante este plegamiento?",

        options: [
            "La función de muchas proteínas depende de su conformación tridimensional",
            "Toda proteína debe convertirse primero en ADN",
            "El plegamiento determina el número de cromosomas",
            "Las proteínas solamente funcionan cuando permanecen completamente lineales"
        ],

        correctAnswer: 0,

        explanation:
            "La secuencia de aminoácidos condiciona el plegamiento de una proteína y su estructura tridimensional. Esta conformación es fundamental para propiedades como reconocimiento molecular, actividad enzimática y unión a otras moléculas.",

        keyConcept:
            "Estructura tridimensional de una proteína → determina gran parte de su función."
    },


    {
        id: 296,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "mitocondria",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una sustancia hace que la membrana interna mitocondrial sea excesivamente permeable a protones. ¿Qué proceso se afecta de forma directa?",

        options: [
            "La producción de ATP mediante fosforilación oxidativa",
            "La transcripción nuclear exclusivamente",
            "La formación de lisosomas",
            "La difusión de oxígeno a través de la membrana plasmática"
        ],

        correctAnswer: 0,

        explanation:
            "La fosforilación oxidativa depende de un gradiente electroquímico de protones a través de la membrana interna mitocondrial. Si los protones regresan sin pasar adecuadamente por la ATP sintasa, disminuye la eficiencia de producción de ATP.",

        keyConcept:
            "Gradiente de protones mitocondrial → indispensable para síntesis eficiente de ATP."
    },


    {
        id: 297,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "regulacion-genica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula aumenta la transcripción de un gen después de recibir una señal extracelular. ¿Qué cambio puede producirse posteriormente?",

        options: [
            "Puede aumentar la cantidad del producto génico correspondiente",
            "Debe disminuir obligatoriamente todo el ARN celular",
            "El gen desaparece del cromosoma",
            "La célula pierde necesariamente su membrana plasmática"
        ],

        correctAnswer: 0,

        explanation:
            "Un aumento de la transcripción puede producir más ARN derivado de un gen. Si se trata de un gen codificante y existen las demás condiciones necesarias, esto puede favorecer una mayor producción de su proteína.",

        keyConcept:
            "Regulación transcripcional → modifica la cantidad de ARN y potencialmente del producto génico."
    },


    {
        id: 298,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "control-celular",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula presenta daño genético grave que no puede repararse adecuadamente. ¿Qué respuesta protege mejor al organismo frente a la propagación de ese daño?",

        options: [
            "Activar mecanismos que impidan su proliferación y, cuando corresponda, apoptosis",
            "Acelerar inmediatamente su división",
            "Ignorar los puntos de control del ciclo",
            "Duplicar continuamente el ADN dañado"
        ],

        correctAnswer: 0,

        explanation:
            "Los mecanismos de vigilancia celular pueden detener la proliferación cuando existe daño genético. Si el daño es grave o incompatible con una función segura, pueden activarse programas como apoptosis para evitar la expansión de células alteradas.",

        keyConcept:
            "Daño genético grave → freno del ciclo y posible eliminación celular."
    },


    {
        id: 299,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "comunicacion-celular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos células reciben la misma señal química, pero solamente una responde. ¿Cuál es una explicación fisiológicamente válida?",

        options: [
            "Las células pueden diferir en receptores o componentes de la vía de señalización",
            "Toda señal produce obligatoriamente la misma respuesta en cualquier célula",
            "La célula que responde necesariamente posee más cromosomas",
            "Las señales químicas actúan sin necesidad de mecanismos de reconocimiento"
        ],

        correctAnswer: 0,

        explanation:
            "La respuesta a una señal depende del receptor y de la maquinaria intracelular disponible. Diferentes tipos celulares pueden responder de manera distinta a una misma señal o incluso no responder a ella.",

        keyConcept:
            "La respuesta depende del contexto molecular de cada célula."
    },


    {
        id: 300,
        module: "premedicina",
        topic: "biologia-celular",
        subtopic: "integracion-celular",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula necesita responder a una señal, producir una proteína y secretarla. ¿Qué secuencia integra correctamente estos procesos?",

        options: [
            "Recepción de señal → transducción → regulación génica → síntesis proteica → procesamiento → exocitosis",
            "Exocitosis → replicación → ósmosis → mitosis",
            "Traducción → eliminación del ADN → endocitosis → meiosis",
            "Difusión simple → destrucción del núcleo → formación del cromosoma"
        ],

        correctAnswer: 0,

        explanation:
            "Una señal puede activar receptores y vías intracelulares que modifican la expresión génica. La proteína resultante puede sintetizarse y procesarse mediante la vía secretora y finalmente liberarse por exocitosis.",

        keyConcept:
            "Señalización, expresión génica y vía secretora pueden integrarse en una respuesta celular."
    },


    {
        id: 301,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "conceptos-basicos",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes afirmaciones describe correctamente a los microorganismos?",

        options: [
            "Incluyen diversos agentes y organismos microscópicos, y no todos producen enfermedad",
            "Todos producen enfermedad en seres humanos",
            "Todos poseen exactamente la misma organización celular",
            "Solamente pueden existir dentro del cuerpo humano"
        ],

        correctAnswer: 0,

        explanation:
            "El estudio microbiológico incluye diversos microorganismos y agentes infecciosos. Muchos microorganismos son ambientales o forman parte de microbiotas normales, mientras que solo algunos poseen capacidad patógena en determinadas condiciones.",

        keyConcept:
            "Microorganismo no equivale necesariamente a patógeno."
    },


    {
        id: 302,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "bacterias",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué tipo de organización celular presentan las bacterias?",

        options: [
            "Procariota",
            "Eucariota multicelular",
            "Acelular exclusivamente",
            "Eucariota con núcleo verdadero"
        ],

        correctAnswer: 0,

        explanation:
            "Las bacterias son organismos procariotas. Poseen membrana plasmática, material genético y ribosomas, pero no presentan un núcleo delimitado por una envoltura nuclear.",

        keyConcept:
            "Bacteria = organismo procariota."
    },


    {
        id: 303,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "bacterias",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Dónde se encuentra principalmente el ADN cromosómico de una bacteria?",

        options: [
            "En una región denominada nucleoide",
            "Dentro de un núcleo rodeado por membrana",
            "Dentro del aparato de Golgi",
            "Exclusivamente dentro de lisosomas"
        ],

        correctAnswer: 0,

        explanation:
            "Las bacterias carecen de un núcleo membranoso. Su cromosoma se localiza principalmente en una región del citoplasma denominada nucleoide.",

        keyConcept:
            "Nucleoide = región bacteriana que contiene el cromosoma principal."
    },


    {
        id: 304,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "pared-bacteriana",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué componente constituye una parte fundamental de la pared celular de muchas bacterias?",

        options: [
            "Peptidoglucano",
            "Colágeno",
            "Glucógeno exclusivamente",
            "Quitina en todas las especies"
        ],

        correctAnswer: 0,

        explanation:
            "El peptidoglucano es un componente característico de la pared celular bacteriana. Su cantidad y organización varían entre diferentes grupos de bacterias.",

        keyConcept:
            "Pared bacteriana → peptidoglucano."
    },


    {
        id: 305,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "gram",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica general distingue a las bacterias Gram positivas?",

        options: [
            "Poseen una capa relativamente gruesa de peptidoglucano",
            "Carecen completamente de pared celular",
            "Poseen siempre una membrana externa rica en lipopolisacárido",
            "Son necesariamente patógenas"
        ],

        correctAnswer: 0,

        explanation:
            "Las bacterias Gram positivas presentan una pared con una capa gruesa de peptidoglucano. Esta estructura contribuye a que retengan el complejo colorante utilizado en la tinción de Gram.",

        keyConcept:
            "Gram positiva → pared gruesa de peptidoglucano."
    },


    {
        id: 306,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "gram",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué estructura característica poseen las bacterias Gram negativas además de una capa delgada de peptidoglucano?",

        options: [
            "Una membrana externa",
            "Un núcleo verdadero",
            "Mitocondrias",
            "Retículo endoplásmico rugoso"
        ],

        correctAnswer: 0,

        explanation:
            "Las bacterias Gram negativas poseen una capa relativamente delgada de peptidoglucano y una membrana externa adicional. Esta membrana contiene componentes como lipopolisacáridos.",

        keyConcept:
            "Gram negativa → peptidoglucano delgado + membrana externa."
    },


    {
        id: 307,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "morfologia-bacteriana",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cómo se denomina generalmente a una bacteria de forma aproximadamente esférica?",

        options: [
            "Coco",
            "Bacilo",
            "Espiroqueta",
            "Hifa"
        ],

        correctAnswer: 0,

        explanation:
            "Los cocos son bacterias de morfología aproximadamente esférica. Los bacilos presentan forma alargada y existen otras configuraciones morfológicas bacterianas.",

        keyConcept:
            "Coco = forma esférica; bacilo = forma alargada."
    },


    {
        id: 308,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "reproduccion-bacteriana",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es el mecanismo habitual de reproducción de muchas bacterias?",

        options: [
            "Fisión binaria",
            "Meiosis",
            "Fecundación",
            "Mitosis con huso mitótico"
        ],

        correctAnswer: 0,

        explanation:
            "Muchas bacterias se reproducen mediante fisión binaria. El ADN se replica y posteriormente la célula se divide, originando dos células descendientes.",

        keyConcept:
            "Bacterias → reproducción principalmente mediante fisión binaria."
    },


    {
        id: 309,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "crecimiento-bacteriano",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una población bacteriana duplica su número en intervalos regulares bajo condiciones favorables. ¿Qué patrón de crecimiento puede observarse inicialmente?",

        options: [
            "Crecimiento exponencial",
            "Disminución lineal obligatoria",
            "Ausencia de reproducción",
            "Meiosis continua"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando las bacterias se dividen a intervalos relativamente constantes y los recursos no son limitantes, el número de células puede aumentar exponencialmente.",

        keyConcept:
            "Duplicaciones sucesivas → crecimiento exponencial."
    },


    {
        id: 310,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "microbiota",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué se entiende por microbiota normal?",

        options: [
            "Conjunto de microorganismos que habitan normalmente determinados sitios del organismo",
            "Conjunto exclusivo de microorganismos que siempre producen enfermedad",
            "Únicamente los virus presentes en sangre",
            "Todas las células humanas del intestino"
        ],

        correctAnswer: 0,

        explanation:
            "La microbiota comprende comunidades de microorganismos asociadas normalmente con determinados sitios corporales. Sus integrantes pueden establecer relaciones diversas con el huésped y contribuir a funciones fisiológicas.",

        keyConcept:
            "Microbiota = comunidad microbiana asociada normalmente con un ambiente o huésped."
    },


    {
        id: 311,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "microbiota",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cómo puede la microbiota normal contribuir a proteger al huésped frente a algunos microorganismos potencialmente patógenos?",

        options: [
            "Compitiendo por nutrientes y sitios de colonización",
            "Eliminando permanentemente todo microorganismo externo",
            "Impidiendo el funcionamiento del sistema inmunitario",
            "Transformando todas las bacterias en virus"
        ],

        correctAnswer: 0,

        explanation:
            "Los microorganismos de la microbiota pueden ocupar nichos ecológicos y consumir recursos, dificultando la colonización de otros microorganismos. También pueden producir sustancias y participar en interacciones con el sistema inmunitario.",

        keyConcept:
            "Microbiota → resistencia a colonización mediante competencia y otras interacciones."
    },


    {
        id: 312,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "patogenicidad",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe mejor el término patogenicidad?",

        options: [
            "La capacidad de un microorganismo para producir enfermedad",
            "La velocidad con la que cualquier célula se divide",
            "La capacidad de producir ATP",
            "El tamaño microscópico de un organismo"
        ],

        correctAnswer: 0,

        explanation:
            "La patogenicidad se refiere a la capacidad de un microorganismo o agente infeccioso para causar enfermedad en un huésped susceptible.",

        keyConcept:
            "Patogenicidad = capacidad de causar enfermedad."
    },


    {
        id: 313,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "virulencia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe generalmente la virulencia de un microorganismo?",

        options: [
            "El grado de capacidad patógena o severidad potencial asociada al agente",
            "La presencia obligatoria de una cápsula",
            "La cantidad de ADN humano que contiene",
            "Su capacidad de realizar mitosis"
        ],

        correctAnswer: 0,

        explanation:
            "La virulencia expresa el grado de patogenicidad de un agente. Puede estar relacionada con diversos factores que favorecen colonización, invasión, evasión de defensas o daño al huésped.",

        keyConcept:
            "Virulencia = grado de patogenicidad."
    },


    {
        id: 314,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "factores-virulencia",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una bacteria posee estructuras que le permiten adherirse con mayor eficacia a células del huésped. ¿Por qué esto puede favorecer una infección?",

        options: [
            "La adhesión puede facilitar la colonización y evitar que el microorganismo sea eliminado fácilmente",
            "La adhesión convierte inmediatamente la bacteria en virus",
            "Impide que la bacteria utilice nutrientes",
            "Destruye necesariamente el ADN bacteriano"
        ],

        correctAnswer: 0,

        explanation:
            "La capacidad de adherirse a tejidos puede favorecer que un microorganismo permanezca en un sitio del huésped y establezca colonización. Por ello, determinadas moléculas de adhesión pueden actuar como factores de virulencia.",

        keyConcept:
            "Adhesión microbiana → facilita colonización."
    },


    {
        id: 315,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "capsula-bacteriana",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "¿Qué ventaja puede proporcionar una cápsula a determinadas bacterias patógenas?",

        options: [
            "Puede dificultar mecanismos de eliminación como la fagocitosis",
            "Les proporciona un núcleo eucariota",
            "Permite realizar meiosis",
            "Sustituye completamente su membrana plasmática"
        ],

        correctAnswer: 0,

        explanation:
            "Las cápsulas bacterianas pueden contribuir a la virulencia mediante diferentes mecanismos. En determinadas especies, dificultan el reconocimiento o la fagocitosis y favorecen la supervivencia dentro del huésped.",

        keyConcept:
            "Cápsula bacteriana → puede favorecer evasión de defensas y virulencia."
    },


    {
        id: 316,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "biofilm",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué describe mejor una biopelícula o biofilm?",

        options: [
            "Una comunidad de microorganismos adherida a una superficie y asociada con una matriz producida por la comunidad",
            "Una única bacteria que realiza meiosis",
            "Una membrana exclusiva de los virus",
            "Un tipo de cromosoma humano"
        ],

        correctAnswer: 0,

        explanation:
            "Las biopelículas son comunidades microbianas organizadas sobre superficies y embebidas en una matriz extracelular. Esta organización puede modificar el comportamiento de los microorganismos y aumentar su persistencia.",

        keyConcept:
            "Biofilm = comunidad microbiana adherida y organizada en una matriz."
    },


    {
        id: 317,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "toxinas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es una exotoxina bacteriana?",

        options: [
            "Una sustancia proteica producida por ciertas bacterias capaz de alterar funciones del huésped",
            "El cromosoma principal de cualquier bacteria",
            "La membrana nuclear bacteriana",
            "Una molécula de ATP humana"
        ],

        correctAnswer: 0,

        explanation:
            "Determinadas bacterias producen proteínas con actividad tóxica que pueden liberarse o actuar sobre células del huésped. Estas sustancias se denominan exotoxinas y sus mecanismos varían ampliamente.",

        keyConcept:
            "Exotoxina = proteína bacteriana con actividad tóxica."
    },


    {
        id: 318,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "virus",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes características describe correctamente a los virus?",

        options: [
            "Son agentes acelulares que dependen de células huésped para su replicación",
            "Son células procariotas completas",
            "Poseen siempre metabolismo autónomo",
            "Se reproducen mediante fisión binaria"
        ],

        correctAnswer: 0,

        explanation:
            "Los virus son agentes infecciosos acelulares formados por material genético y estructuras asociadas. Carecen de la maquinaria celular necesaria para reproducirse de forma independiente y utilizan componentes de células huésped.",

        keyConcept:
            "Virus = agente acelular dependiente de una célula huésped para replicarse."
    },


    {
        id: 319,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "virus",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué estructura rodea directamente el material genético de un virus?",

        options: [
            "Cápside",
            "Núcleo",
            "Pared de peptidoglucano obligatoria",
            "Mitocondria"
        ],

        correctAnswer: 0,

        explanation:
            "La cápside es una cubierta proteica que protege y organiza el material genético viral. Algunos virus poseen además una envoltura lipídica externa.",

        keyConcept:
            "Cápside = cubierta proteica del genoma viral."
    },


    {
        id: 320,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "replicacion-viral",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué un virus no puede multiplicarse por sí solo en un medio que contiene nutrientes pero carece de células susceptibles?",

        options: [
            "Porque depende de la maquinaria y recursos de una célula huésped para completar su replicación",
            "Porque necesita realizar meiosis antes de dividirse",
            "Porque todos los virus requieren oxígeno atmosférico directamente",
            "Porque su cápside impide cualquier síntesis de material genético"
        ],

        correctAnswer: 0,

        explanation:
            "Los virus carecen de sistemas celulares autónomos suficientes para llevar a cabo por sí mismos procesos como síntesis proteica y reproducción completa. Para generar nuevas partículas virales necesitan infectar células susceptibles y utilizar su maquinaria.",

        keyConcept:
            "Replicación viral → dependencia obligada de células huésped."
    },

    {
        id: 321,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "envoltura-viral",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿De dónde procede principalmente la envoltura lipídica de muchos virus envueltos?",

        options: [
            "De membranas de la célula huésped durante procesos de salida viral",
            "De una pared propia de peptidoglucano",
            "De ribosomas fabricados por el virus",
            "De una cápsula bacteriana"
        ],

        correctAnswer: 0,

        explanation:
            "Muchos virus envueltos adquieren su membrana lipídica a partir de membranas de la célula huésped durante procesos como la gemación. En esa envoltura pueden encontrarse proteínas virales importantes para reconocer e ingresar a nuevas células.",

        keyConcept:
            "Virus envuelto → envoltura lipídica derivada generalmente de membranas del huésped."
    },


    {
        id: 322,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "tropismo-viral",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un virus puede entrar eficientemente en células respiratorias, pero no en otros tipos celulares que carecen de una molécula necesaria para su entrada. ¿Qué principio explica mejor esta diferencia?",

        options: [
            "El tropismo viral depende, entre otros factores, de la presencia de receptores y condiciones celulares compatibles",
            "Todos los virus pueden infectar cualquier célula con igual eficacia",
            "La cápside viral determina por sí sola el número de cromosomas de la célula",
            "Las células sin receptor producen automáticamente anticuerpos"
        ],

        correctAnswer: 0,

        explanation:
            "El tropismo describe la preferencia de un virus por determinadas células o tejidos. La presencia de receptores adecuados y de condiciones intracelulares compatibles influye en qué células pueden ser infectadas productivamente.",

        keyConcept:
            "Tropismo viral → depende de receptores y compatibilidad celular."
    },


    {
        id: 323,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "ciclo-viral",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué evento ocurre al inicio de muchas infecciones virales?",

        options: [
            "Unión del virus a moléculas específicas de la superficie celular",
            "Fisión binaria del virus",
            "Formación de una pared de peptidoglucano",
            "Producción autónoma de ribosomas virales"
        ],

        correctAnswer: 0,

        explanation:
            "Para iniciar una infección, muchos virus deben reconocer y unirse a moléculas de la superficie de una célula susceptible. Después pueden ocurrir entrada, liberación del genoma y otras etapas del ciclo viral.",

        keyConcept:
            "Ciclo viral: unión → entrada → replicación/expresión → ensamblaje → salida."
    },


    {
        id: 324,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "ciclo-viral",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Después de producir genomas y proteínas virales dentro de una célula, ¿qué etapa permite formar nuevas partículas virales completas?",

        options: [
            "Ensamblaje",
            "Ósmosis",
            "Fisión binaria",
            "Meiosis"
        ],

        correctAnswer: 0,

        explanation:
            "Durante el ensamblaje, los componentes virales producidos dentro de la célula se organizan para formar nuevas partículas. Posteriormente, estas pueden liberarse mediante distintos mecanismos dependiendo del virus.",

        keyConcept:
            "Ensamblaje viral = organización de componentes para formar nuevos viriones."
    },


    {
        id: 325,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "virus-adn-arn",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué afirmación sobre el material genético viral es correcta?",

        options: [
            "Dependiendo del virus, el genoma puede estar constituido por ADN o ARN",
            "Todos los virus contienen simultáneamente un cromosoma humano completo",
            "Todos los virus poseen exclusivamente ADN bicatenario",
            "El material hereditario viral siempre está formado por proteínas"
        ],

        correctAnswer: 0,

        explanation:
            "Los virus pueden clasificarse, entre otros criterios, según la naturaleza de su genoma. Existen virus con ADN y virus con ARN, con diferentes organizaciones y estrategias de replicación.",

        keyConcept:
            "Genoma viral → puede ser ADN o ARN según el virus."
    },


    {
        id: 326,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "hongos",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué tipo de organización celular presentan los hongos?",

        options: [
            "Eucariota",
            "Procariota",
            "Acelular",
            "Viral"
        ],

        correctAnswer: 0,

        explanation:
            "Los hongos son organismos eucariotas. Sus células poseen núcleo y organelos membranosos, lo que los diferencia de las bacterias procariotas y de los virus acelulares.",

        keyConcept:
            "Hongo = organismo eucariota."
    },


    {
        id: 327,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "hongos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué componente se encuentra característicamente en la pared celular de los hongos?",

        options: [
            "Quitina",
            "Peptidoglucano como componente característico",
            "Colágeno",
            "Hemoglobina"
        ],

        correctAnswer: 0,

        explanation:
            "La pared celular de los hongos contiene componentes como quitina y diversos polisacáridos. Esto la diferencia de la pared bacteriana, cuyo componente característico es el peptidoglucano.",

        keyConcept:
            "Hongos → pared celular con quitina; bacterias → peptidoglucano."
    },


    {
        id: 328,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "levaduras",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe mejor a una levadura?",

        options: [
            "Un hongo que generalmente presenta organización unicelular",
            "Una bacteria Gram positiva obligatoria",
            "Un virus con envoltura",
            "Un protozoario multicelular"
        ],

        correctAnswer: 0,

        explanation:
            "Las levaduras son hongos que habitualmente presentan organización unicelular. Algunas especies pueden formar estructuras adicionales bajo determinadas condiciones.",

        keyConcept:
            "Levadura = hongo generalmente unicelular."
    },


    {
        id: 329,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "hongos-filamentosos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cómo se denominan las estructuras filamentosas que forman el cuerpo de muchos hongos?",

        options: [
            "Hifas",
            "Cocos",
            "Cápsides",
            "Flagelos bacterianos"
        ],

        correctAnswer: 0,

        explanation:
            "Muchos hongos crecen mediante estructuras filamentosas llamadas hifas. El conjunto organizado de hifas recibe el nombre de micelio.",

        keyConcept:
            "Hifa = filamento fúngico; micelio = conjunto de hifas."
    },


    {
        id: 330,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "protozoarios",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué característica general presentan los protozoarios?",

        options: [
            "Son organismos eucariotas generalmente unicelulares",
            "Son virus con pared celular",
            "Son bacterias que poseen núcleo",
            "Son proteínas infecciosas exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Los protozoarios son organismos eucariotas generalmente unicelulares. Existen numerosos grupos con diferentes estructuras, ciclos de vida y relaciones con otros organismos.",

        keyConcept:
            "Protozoario = eucariota generalmente unicelular."
    },


    {
        id: 331,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "parasitos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué relación describe mejor el parasitismo?",

        options: [
            "Un organismo obtiene beneficio a expensas de otro organismo huésped",
            "Ambos organismos obtienen siempre el mismo beneficio",
            "Dos organismos viven juntos sin producir ningún efecto posible",
            "Un microorganismo se transforma en una célula humana"
        ],

        correctAnswer: 0,

        explanation:
            "En una relación parasitaria, el parásito obtiene recursos o ventajas del huésped y puede producirle algún grado de perjuicio. La intensidad y consecuencias de esta relación pueden variar.",

        keyConcept:
            "Parasitismo → beneficio del parásito a expensas del huésped."
    },


    {
        id: 332,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "colonizacion-infeccion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una persona presenta microorganismos en una superficie corporal sin invasión tisular ni manifestaciones de enfermedad. ¿Qué concepto describe mejor esta situación?",

        options: [
            "Colonización",
            "Enfermedad infecciosa necesariamente",
            "Sepsis",
            "Intoxicación obligatoria"
        ],

        correctAnswer: 0,

        explanation:
            "La colonización implica la presencia y multiplicación de microorganismos en un sitio del huésped sin que necesariamente exista invasión, daño o enfermedad clínica.",

        keyConcept:
            "Colonización ≠ enfermedad infecciosa."
    },


    {
        id: 333,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "infeccion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes afirmaciones sobre infección y enfermedad es correcta?",

        options: [
            "Una infección no siempre produce manifestaciones clínicas de enfermedad",
            "Toda infección produce necesariamente síntomas graves",
            "Colonización e infección significan exactamente lo mismo",
            "La presencia de microorganismos siempre implica daño tisular"
        ],

        correctAnswer: 0,

        explanation:
            "Una infección puede permanecer asintomática o producir manifestaciones clínicas dependiendo del agente, la respuesta del huésped y otros factores. Por ello, infección y enfermedad clínica no son conceptos equivalentes.",

        keyConcept:
            "Puede existir infección sin enfermedad clínica manifiesta."
    },


    {
        id: 334,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "cadena-infeccion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué representa una vía de transmisión dentro de la cadena de infección?",

        options: [
            "El mecanismo mediante el cual un agente pasa desde una fuente hacia un huésped susceptible",
            "El lugar donde se sintetiza ATP en una bacteria",
            "El proceso de replicación del ADN humano",
            "La producción de anticuerpos por un virus"
        ],

        correctAnswer: 0,

        explanation:
            "La vía de transmisión describe cómo un agente infeccioso se desplaza desde su fuente o reservorio hasta otro huésped. Interrumpir esta vía puede contribuir a prevenir nuevas infecciones.",

        keyConcept:
            "Vía de transmisión = mecanismo de propagación del agente."
    },


    {
        id: 335,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "reservorio",

        difficulty: "medio",
        type: "conceptual",

        question:
            "En epidemiología de enfermedades infecciosas, ¿qué es un reservorio?",

        options: [
            "El hábitat donde un agente puede mantenerse y desde el cual puede transmitirse",
            "Una proteína que destruye bacterias",
            "Una vacuna aplicada antes de una infección",
            "Un receptor presente únicamente en virus"
        ],

        correctAnswer: 0,

        explanation:
            "Un reservorio es el ambiente, organismo o población donde un agente infeccioso puede mantenerse. Dependiendo del agente, el reservorio puede ser humano, animal o ambiental.",

        keyConcept:
            "Reservorio = fuente ecológica donde el agente se mantiene."
    },


    {
        id: 336,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "transmision",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Una infección se propaga mediante objetos contaminados que participan indirectamente en el traslado del agente. ¿Cómo se denominan estos objetos?",

        options: [
            "Fómites",
            "Antígenos",
            "Plásmidos",
            "Cromosomas"
        ],

        correctAnswer: 0,

        explanation:
            "Los fómites son objetos o superficies contaminadas que pueden participar en la transmisión indirecta de determinados agentes infecciosos.",

        keyConcept:
            "Fómite = objeto inanimado que puede participar en transmisión indirecta."
    },


    {
        id: 337,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "vectores",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es un vector biológico en la transmisión de una infección?",

        options: [
            "Un organismo vivo que participa en la transmisión de un agente infeccioso",
            "Cualquier superficie hospitalaria",
            "Una proteína de membrana bacteriana",
            "Un medicamento antimicrobiano"
        ],

        correctAnswer: 0,

        explanation:
            "Un vector es un organismo vivo capaz de participar en la transmisión de determinados agentes entre huéspedes. En un vector biológico, el agente desarrolla parte de su ciclo o se multiplica dentro del vector.",

        keyConcept:
            "Vector biológico = organismo vivo que participa activamente en el ciclo de transmisión."
    },


    {
        id: 338,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "huesped-susceptible",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos personas tienen contacto con el mismo microorganismo, pero solamente una desarrolla enfermedad. ¿Qué explica mejor esta diferencia?",

        options: [
            "La susceptibilidad del huésped puede variar según sus defensas y otros factores individuales",
            "El microorganismo necesariamente desapareció de una de ellas antes del contacto",
            "Todo contacto debería producir exactamente el mismo resultado",
            "La enfermedad depende exclusivamente del tamaño del microorganismo"
        ],

        correctAnswer: 0,

        explanation:
            "El resultado de una exposición depende tanto de características del agente como del huésped. Estado inmunitario, barreras, edad, exposición previa y otros factores pueden modificar la susceptibilidad.",

        keyConcept:
            "Enfermedad infecciosa = interacción entre agente, huésped y contexto."
    },


    {
        id: 339,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "inmunidad-innata",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica corresponde a la inmunidad innata?",

        options: [
            "Responde rápidamente mediante mecanismos presentes antes de una exposición específica",
            "Depende exclusivamente de anticuerpos específicos",
            "Necesita siempre una infección previa para funcionar",
            "Solamente aparece después de una vacuna"
        ],

        correctAnswer: 0,

        explanation:
            "La inmunidad innata incluye barreras, células y moléculas capaces de responder rápidamente ante patrones asociados con microorganismos o daño, sin requerir una exposición específica previa.",

        keyConcept:
            "Inmunidad innata = respuesta rápida y mecanismos preexistentes."
    },


    {
        id: 340,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "fagocitosis",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un neutrófilo reconoce un microorganismo, lo engloba y lo incorpora dentro de una vesícula intracelular. ¿Qué proceso está realizando?",

        options: [
            "Fagocitosis",
            "Transcripción",
            "Fisión binaria",
            "Gemación viral"
        ],

        correctAnswer: 0,

        explanation:
            "La fagocitosis permite que determinadas células inmunitarias reconozcan y engloben partículas, incluyendo microorganismos. El material internalizado puede posteriormente ser procesado mediante compartimentos intracelulares.",

        keyConcept:
            "Fagocitosis = reconocimiento, internalización y procesamiento de partículas."
    },


    {
        id: 341,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "inflamacion",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Durante una infección local aumenta el flujo sanguíneo y la permeabilidad vascular en el tejido afectado. ¿Qué proceso fisiológico describe principalmente estos cambios?",

        options: [
            "Respuesta inflamatoria",
            "Replicación viral",
            "Meiosis",
            "Difusión facilitada bacteriana"
        ],

        correctAnswer: 0,

        explanation:
            "La inflamación incluye cambios vasculares y celulares que facilitan la llegada de componentes defensivos al tejido afectado. El aumento del flujo sanguíneo y de la permeabilidad vascular son características importantes de esta respuesta.",

        keyConcept:
            "Inflamación → cambios vasculares + reclutamiento de mecanismos defensivos."
    },


    {
        id: 342,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "inmunidad-adaptativa",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué característica distingue a la inmunidad adaptativa de la innata?",

        options: [
            "Presenta reconocimiento altamente específico y puede generar memoria inmunológica",
            "Carece completamente de células especializadas",
            "Actúa únicamente mediante barreras físicas",
            "Responde de forma idéntica frente a todos los antígenos"
        ],

        correctAnswer: 0,

        explanation:
            "La inmunidad adaptativa utiliza linfocitos con receptores específicos y puede generar memoria después del contacto con determinados antígenos, permitiendo respuestas posteriores modificadas.",

        keyConcept:
            "Inmunidad adaptativa = especificidad + memoria."
    },


    {
        id: 343,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "antibioticos",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Por qué los antibióticos dirigidos específicamente contra estructuras bacterianas no son útiles para tratar directamente una infección viral?",

        options: [
            "Los virus carecen de muchas de las estructuras y procesos bacterianos sobre los que actúan esos antibióticos",
            "Los virus poseen paredes bacterianas más gruesas",
            "Los virus neutralizan automáticamente todos los medicamentos",
            "Las infecciones virales siempre desaparecen inmediatamente sin respuesta inmunitaria"
        ],

        correctAnswer: 0,

        explanation:
            "Los antibióticos antibacterianos actúan sobre blancos propios de bacterias, como determinadas estructuras o procesos celulares. Los virus poseen una organización y ciclo biológico distintos, por lo que requieren otras estrategias terapéuticas cuando existe tratamiento específico.",

        keyConcept:
            "Antibiótico antibacteriano ≠ tratamiento directo de virus."
    },


    {
        id: 344,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "resistencia-antimicrobiana",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En una población bacteriana existen algunas variantes resistentes a un antibiótico. Después de la exposición al medicamento, las bacterias susceptibles disminuyen y las resistentes representan una mayor proporción de la población. ¿Qué proceso explica mejor este cambio?",

        options: [
            "Selección de variantes resistentes",
            "El antibiótico transforma intencionalmente a todas las bacterias en resistentes",
            "Meiosis bacteriana",
            "Conversión de bacterias en virus"
        ],

        correctAnswer: 0,

        explanation:
            "El antibiótico ejerce una presión selectiva. Las bacterias susceptibles tienen menor probabilidad de sobrevivir o reproducirse, mientras que variantes resistentes pueden persistir y aumentar su representación en la población.",

        keyConcept:
            "Antibiótico + variación bacteriana → selección de resistencia."
    },


    {
        id: 345,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "resistencia-antimicrobiana",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Cuál de los siguientes mecanismos puede producir resistencia bacteriana a un antimicrobiano?",

        options: [
            "Modificación del blanco sobre el que actúa el fármaco",
            "Adquisición obligatoria de un núcleo eucariota",
            "Transformación de la bacteria en un hongo",
            "Pérdida de todo su material genético"
        ],

        correctAnswer: 0,

        explanation:
            "La resistencia puede surgir mediante distintos mecanismos, entre ellos modificación del blanco, inactivación del fármaco, reducción de su entrada o aumento de su expulsión. El mecanismo específico depende del microorganismo y del antimicrobiano.",

        keyConcept:
            "Resistencia antimicrobiana puede involucrar blanco, entrada, expulsión o inactivación del fármaco."
    },


    {
        id: 346,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "plasmidos",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué es un plásmido bacteriano?",

        options: [
            "Una molécula de ADN extracromosómico que puede portar genes adicionales",
            "Un organelo encargado de producir ATP",
            "Una cápside que rodea a todas las bacterias",
            "Una estructura formada exclusivamente por peptidoglucano"
        ],

        correctAnswer: 0,

        explanation:
            "Los plásmidos son moléculas de ADN que se replican de forma independiente del cromosoma bacteriano principal. Pueden contener genes que proporcionen determinadas características, incluidos algunos mecanismos de resistencia.",

        keyConcept:
            "Plásmido = ADN extracromosómico con genes adicionales potencialmente transferibles."
    },


    {
        id: 347,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "transferencia-horizontal",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué la transferencia horizontal de genes es relevante para la resistencia antimicrobiana?",

        options: [
            "Puede permitir que genes de resistencia pasen entre bacterias",
            "Obliga a las bacterias a realizar meiosis",
            "Convierte los antibióticos en nutrientes",
            "Elimina todas las mutaciones de una población"
        ],

        correctAnswer: 0,

        explanation:
            "Las bacterias pueden intercambiar material genético mediante distintos mecanismos. Cuando el ADN transferido contiene genes de resistencia, estos pueden propagarse entre bacterias y contribuir a la expansión del fenotipo resistente.",

        keyConcept:
            "Transferencia horizontal → puede diseminar genes de resistencia."
    },


    {
        id: 348,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "desinfeccion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe mejor la desinfección?",

        options: [
            "Un proceso destinado a reducir o eliminar muchos microorganismos patógenos en objetos inanimados, sin implicar necesariamente eliminación de todas las formas microbianas",
            "La eliminación garantizada de absolutamente toda forma de vida microbiana",
            "La administración de una vacuna",
            "La producción de anticuerpos por linfocitos"
        ],

        correctAnswer: 0,

        explanation:
            "La desinfección se aplica habitualmente a objetos o superficies y busca eliminar o reducir microorganismos relevantes. A diferencia de la esterilización, no implica necesariamente la eliminación de todas las formas microbianas.",

        keyConcept:
            "Desinfección ≠ esterilización."
    },


    {
        id: 349,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "esterilizacion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué objetivo distingue a la esterilización?",

        options: [
            "Eliminar todas las formas de vida microbiana viables del material tratado, incluidas formas altamente resistentes",
            "Reducir parcialmente microorganismos sin buscar su eliminación completa",
            "Eliminar únicamente virus envueltos",
            "Estimular la respuesta inmunitaria del paciente"
        ],

        correctAnswer: 0,

        explanation:
            "La esterilización busca eliminar todas las formas viables de microorganismos del material tratado, incluyendo estructuras microbianas altamente resistentes como las endosporas bacterianas.",

        keyConcept:
            "Esterilización = eliminación completa de formas microbianas viables."
    },


    {
        id: 350,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "integracion-infeccion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un microorganismo llega a un huésped, se adhiere a un tejido, evade parcialmente las defensas, se multiplica y provoca daño. ¿Qué interpretación integra mejor estos acontecimientos?",

        options: [
            "El desarrollo de una enfermedad infecciosa depende de una secuencia de interacciones entre el agente y las defensas del huésped",
            "La presencia del microorganismo garantiza enfermedad independientemente del huésped",
            "La adhesión es el único factor necesario para producir cualquier infección",
            "La respuesta inmunitaria no influye en el resultado de una infección"
        ],

        correctAnswer: 0,

        explanation:
            "La enfermedad infecciosa es resultado de múltiples interacciones. Exposición, adhesión, colonización o invasión, mecanismos de virulencia y respuesta del huésped contribuyen al resultado final, que puede variar desde ausencia de enfermedad hasta manifestaciones clínicas.",

        keyConcept:
            "Infección = interacción dinámica entre agente, huésped y mecanismos de defensa."
    },

    {
        id: 351,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "endosporas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la función principal de las endosporas producidas por ciertas bacterias?",

        options: [
            "Permitir la supervivencia frente a condiciones ambientales desfavorables",
            "Aumentar directamente la velocidad de reproducción",
            "Realizar fotosíntesis",
            "Permitir la reproducción sexual bacteriana"
        ],

        correctAnswer: 0,

        explanation:
            "Las endosporas son estructuras de resistencia producidas por determinadas bacterias cuando las condiciones ambientales son desfavorables. Pueden tolerar condiciones que destruirían con mayor facilidad a las células vegetativas y germinar cuando el ambiente vuelve a ser adecuado.",

        keyConcept:
            "Endospora = estructura de resistencia, no mecanismo reproductivo."
    },


    {
        id: 352,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "endosporas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Después de un procedimiento inadecuado de descontaminación, algunas endosporas bacterianas permanecen viables. ¿Qué conclusión es correcta?",

        options: [
            "La eliminación de células vegetativas no garantiza la esterilización",
            "Las endosporas son virus",
            "Toda desinfección destruye necesariamente las endosporas",
            "Las endosporas solamente sobreviven dentro de células humanas"
        ],

        correctAnswer: 0,

        explanation:
            "Las endosporas presentan una resistencia considerable frente a diversas condiciones físicas y químicas. Un procedimiento capaz de eliminar numerosas células vegetativas puede no ser suficiente para lograr esterilización.",

        keyConcept:
            "Esterilización requiere considerar formas microbianas altamente resistentes."
    },


    {
        id: 353,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "metabolismo-bacteriano",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza a un microorganismo aerobio obligado?",

        options: [
            "Requiere oxígeno para su crecimiento mediante su metabolismo habitual",
            "El oxígeno siempre resulta tóxico para él",
            "Solamente puede crecer dentro de virus",
            "Carece de metabolismo energético"
        ],

        correctAnswer: 0,

        explanation:
            "Los aerobios obligados dependen del oxígeno para procesos esenciales de su metabolismo energético y, por ello, requieren su presencia para crecer adecuadamente.",

        keyConcept:
            "Aerobio obligado → requiere oxígeno."
    },


    {
        id: 354,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "metabolismo-bacteriano",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza a un anaerobio obligado?",

        options: [
            "El oxígeno puede resultar perjudicial y su crecimiento ocurre en ausencia de él",
            "Necesita concentraciones elevadas de oxígeno",
            "Siempre realiza fotosíntesis",
            "Es necesariamente un virus"
        ],

        correctAnswer: 0,

        explanation:
            "Los anaerobios obligados están adaptados a condiciones sin oxígeno y pueden carecer de mecanismos suficientes para manejar determinados productos reactivos derivados de este, por lo que su exposición puede inhibirlos o dañarlos.",

        keyConcept:
            "Anaerobio obligado → crecimiento sin oxígeno y sensibilidad variable a su presencia."
    },


    {
        id: 355,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "metabolismo-bacteriano",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una bacteria puede crecer tanto en presencia como en ausencia de oxígeno, aunque obtiene mayor rendimiento energético cuando dispone de él. ¿Cómo se clasifica mejor?",

        options: [
            "Anaerobia facultativa",
            "Aerobia obligada",
            "Anaerobia obligada",
            "Virus facultativo"
        ],

        correctAnswer: 0,

        explanation:
            "Los anaerobios facultativos pueden adaptar su metabolismo según la disponibilidad de oxígeno. Cuando está disponible pueden aprovechar procesos respiratorios más eficientes, pero también pueden crecer mediante otras rutas en su ausencia.",

        keyConcept:
            "Anaerobio facultativo → puede crecer con o sin oxígeno."
    },


    {
        id: 356,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "cultivo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es el propósito general de un medio de cultivo microbiológico?",

        options: [
            "Proporcionar condiciones y nutrientes que permitan el crecimiento de determinados microorganismos",
            "Transformar bacterias en virus",
            "Eliminar automáticamente todo microorganismo presente",
            "Producir anticuerpos humanos"
        ],

        correctAnswer: 0,

        explanation:
            "Los medios de cultivo proporcionan nutrientes y condiciones físico-químicas que permiten el crecimiento de determinados microorganismos. Su composición puede adaptarse según el objetivo diagnóstico o experimental.",

        keyConcept:
            "Medio de cultivo → condiciones controladas para crecimiento microbiano."
    },


    {
        id: 357,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "cultivo",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un medio contiene sustancias que inhiben algunos microorganismos mientras permiten el crecimiento de otros. ¿Cómo se describe este tipo de medio?",

        options: [
            "Selectivo",
            "Estéril exclusivamente",
            "Universal obligatorio",
            "Viral"
        ],

        correctAnswer: 0,

        explanation:
            "Un medio selectivo contiene condiciones o sustancias que favorecen el crecimiento de determinados microorganismos y limitan el de otros. Esto facilita recuperar grupos específicos de una muestra mixta.",

        keyConcept:
            "Medio selectivo → favorece unos microorganismos e inhibe otros."
    },


    {
        id: 358,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "cultivo",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué característica distingue principalmente a un medio diferencial?",

        options: [
            "Permite distinguir microorganismos mediante diferencias observables derivadas de sus características metabólicas o bioquímicas",
            "Impide necesariamente el crecimiento de todas las bacterias",
            "Solamente permite cultivar virus",
            "Elimina la necesidad de identificar microorganismos"
        ],

        correctAnswer: 0,

        explanation:
            "Los medios diferenciales incorporan componentes que permiten observar diferencias entre microorganismos que crecen en ellos, por ejemplo mediante cambios de color asociados con determinadas actividades metabólicas.",

        keyConcept:
            "Medio diferencial → revela diferencias observables entre microorganismos."
    },


    {
        id: 359,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "muestra-clinica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una muestra microbiológica se contamina durante su obtención con microorganismos que no proceden del sitio que se desea estudiar. ¿Cuál es una consecuencia posible?",

        options: [
            "Los resultados pueden interpretarse erróneamente al detectar microorganismos ajenos al proceso estudiado",
            "La contaminación aumenta siempre la sensibilidad diagnóstica",
            "Todos los microorganismos contaminantes son necesariamente patógenos",
            "La contaminación no afecta ninguna prueba microbiológica"
        ],

        correctAnswer: 0,

        explanation:
            "La calidad de la muestra es fundamental. Una contaminación puede introducir microorganismos que no representan el sitio o proceso clínico investigado y generar resultados difíciles de interpretar o conclusiones incorrectas.",

        keyConcept:
            "Diagnóstico microbiológico confiable comienza con una muestra adecuada."
    },


    {
        id: 360,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "diagnostico",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué diferencia general existe entre métodos microbiológicos directos e indirectos?",

        options: [
            "Los directos buscan al agente o componentes del agente; los indirectos pueden detectar la respuesta del huésped",
            "Los directos siempre detectan anticuerpos y los indirectos siempre cultivan bacterias",
            "No existe ninguna diferencia",
            "Los métodos indirectos solamente pueden utilizarse en hongos"
        ],

        correctAnswer: 0,

        explanation:
            "Los métodos directos buscan demostrar la presencia del microorganismo, su material genético, antígenos u otros componentes. Los métodos indirectos pueden evaluar la respuesta inmunológica desarrollada por el huésped.",

        keyConcept:
            "Diagnóstico directo → agente; indirecto → respuesta del huésped."
    },


    {
        id: 361,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "pruebas-diagnosticas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Una prueba diagnóstica con sensibilidad elevada se caracteriza por:",

        options: [
            "Identificar correctamente una alta proporción de personas que realmente presentan la condición",
            "Identificar únicamente a personas sin enfermedad",
            "Producir siempre cero falsos positivos",
            "Determinar la gravedad de cualquier infección"
        ],

        correctAnswer: 0,

        explanation:
            "La sensibilidad mide la capacidad de una prueba para detectar correctamente a quienes realmente tienen la condición estudiada. Una sensibilidad alta se asocia con una menor proporción de falsos negativos.",

        keyConcept:
            "Sensibilidad → capacidad de detectar verdaderos positivos."
    },


    {
        id: 362,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "pruebas-diagnosticas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Una prueba con especificidad elevada se caracteriza por:",

        options: [
            "Identificar correctamente una alta proporción de personas que no presentan la condición",
            "Detectar necesariamente todos los casos verdaderos",
            "Producir siempre cero falsos negativos",
            "Ser positiva en toda persona evaluada"
        ],

        correctAnswer: 0,

        explanation:
            "La especificidad expresa la capacidad de una prueba para clasificar correctamente a quienes no presentan la condición. Una especificidad elevada se relaciona con una menor proporción de falsos positivos.",

        keyConcept:
            "Especificidad → capacidad de reconocer verdaderos negativos."
    },


    {
        id: 363,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "pruebas-diagnosticas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En una estrategia de detección inicial se desea reducir al máximo la posibilidad de pasar por alto personas que realmente presentan una enfermedad. ¿Qué característica de la prueba resulta especialmente importante?",

        options: [
            "Alta sensibilidad",
            "Baja sensibilidad",
            "Ausencia de controles",
            "Que todos los resultados sean positivos"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando el objetivo inicial es detectar la mayor proporción posible de casos verdaderos, una sensibilidad elevada resulta especialmente útil porque reduce la frecuencia de falsos negativos.",

        keyConcept:
            "Tamizaje orientado a no perder casos → alta sensibilidad."
    },


    {
        id: 364,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "pruebas-diagnosticas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una prueba confirmatoria busca reducir la probabilidad de clasificar como enferma a una persona que realmente no presenta la condición. ¿Qué característica resulta especialmente útil?",

        options: [
            "Alta especificidad",
            "Baja especificidad",
            "Alta frecuencia de falsos positivos",
            "Ausencia de un criterio diagnóstico"
        ],

        correctAnswer: 0,

        explanation:
            "Una prueba con alta especificidad identifica correctamente a una gran proporción de personas sin la condición, reduciendo falsos positivos. Por ello puede ser especialmente valiosa en etapas confirmatorias.",

        keyConcept:
            "Confirmación orientada a reducir falsos positivos → alta especificidad."
    },


    {
        id: 365,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "antigenos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es un antígeno?",

        options: [
            "Una molécula o estructura que puede ser reconocida específicamente por componentes de la respuesta inmunitaria adaptativa",
            "Cualquier antibiótico administrado a un paciente",
            "Una célula que necesariamente destruye bacterias",
            "Una molécula exclusiva de los seres humanos"
        ],

        correctAnswer: 0,

        explanation:
            "Los antígenos contienen estructuras que pueden ser reconocidas específicamente por anticuerpos o receptores de linfocitos. Pueden proceder de microorganismos, sustancias ambientales o incluso componentes propios en determinados contextos.",

        keyConcept:
            "Antígeno → estructura reconocible específicamente por la inmunidad adaptativa."
    },


    {
        id: 366,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "anticuerpos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué células producen anticuerpos en grandes cantidades durante una respuesta inmunitaria humoral?",

        options: [
            "Células plasmáticas derivadas de linfocitos B",
            "Eritrocitos",
            "Plaquetas",
            "Fibroblastos exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Después de su activación y diferenciación, determinados linfocitos B originan células plasmáticas especializadas en producir y secretar anticuerpos.",

        keyConcept:
            "Linfocito B → célula plasmática → producción de anticuerpos."
    },


    {
        id: 367,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "anticuerpos",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un anticuerpo se une específicamente a una molécula de la superficie de un microorganismo e impide que esta interactúe con un receptor celular. ¿Qué mecanismo está ocurriendo?",

        options: [
            "Neutralización",
            "Fisión binaria",
            "Replicación cromosómica",
            "Fermentación"
        ],

        correctAnswer: 0,

        explanation:
            "Los anticuerpos pueden neutralizar agentes o moléculas al bloquear interacciones necesarias para su acción, como la unión de un virus a un receptor celular o la actividad de determinadas toxinas.",

        keyConcept:
            "Neutralización → anticuerpo bloquea una interacción funcional."
    },


    {
        id: 368,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "inmunidad-humoral",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué componente desempeña un papel central en la inmunidad adaptativa humoral?",

        options: [
            "Anticuerpos producidos por células derivadas de linfocitos B",
            "Microtúbulos",
            "Eritrocitos",
            "Peptidoglucano"
        ],

        correctAnswer: 0,

        explanation:
            "La inmunidad humoral está mediada principalmente por anticuerpos producidos por células plasmáticas derivadas de linfocitos B. Estos anticuerpos pueden reconocer antígenos específicos.",

        keyConcept:
            "Inmunidad humoral → linfocitos B y anticuerpos."
    },


    {
        id: 369,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "inmunidad-celular",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué células tienen un papel fundamental en la inmunidad adaptativa celular?",

        options: [
            "Linfocitos T",
            "Eritrocitos",
            "Adipocitos",
            "Plaquetas"
        ],

        correctAnswer: 0,

        explanation:
            "Los linfocitos T participan en la inmunidad celular. Diferentes poblaciones pueden coordinar respuestas inmunitarias o reconocer y actuar sobre células que presentan determinados antígenos.",

        keyConcept:
            "Inmunidad celular → participación central de linfocitos T."
    },


    {
        id: 370,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "linfocitos-t",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una célula del organismo está infectada por un virus y presenta antígenos virales asociados con moléculas de MHC clase I. ¿Qué población puede reconocer directamente esta situación?",

        options: [
            "Linfocitos T citotóxicos CD8+",
            "Eritrocitos",
            "Plaquetas",
            "Células plasmáticas exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Los linfocitos T CD8+ pueden reconocer péptidos presentados mediante moléculas de MHC clase I. Esto permite identificar determinadas células infectadas o alteradas y participar en su eliminación.",

        keyConcept:
            "MHC I + antígeno → reconocimiento por linfocitos T CD8+."
    },


    {
        id: 371,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "linfocitos-t",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Cuál es una función importante de los linfocitos T colaboradores CD4+?",

        options: [
            "Coordinar respuestas inmunitarias mediante señales que influyen sobre otras células",
            "Transportar oxígeno",
            "Formar la pared bacteriana",
            "Producir peptidoglucano"
        ],

        correctAnswer: 0,

        explanation:
            "Los linfocitos T CD4+ pueden producir señales reguladoras que influyen sobre linfocitos B, macrófagos y otras células, contribuyendo a coordinar diferentes componentes de la respuesta inmunitaria.",

        keyConcept:
            "T CD4+ → coordinación y regulación de respuestas inmunitarias."
    },


    {
        id: 372,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "memoria-inmunologica",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una persona entra nuevamente en contacto con un antígeno al que había respondido previamente y desarrolla una respuesta adaptativa más rápida. ¿Qué fenómeno contribuye a esta respuesta?",

        options: [
            "Memoria inmunológica",
            "Fisión binaria",
            "Ósmosis",
            "Mutación bacteriana obligatoria"
        ],

        correctAnswer: 0,

        explanation:
            "Después de una respuesta adaptativa pueden persistir poblaciones de células de memoria. Una exposición posterior al mismo antígeno puede desencadenar una respuesta más rápida y eficiente.",

        keyConcept:
            "Memoria inmunológica → respuesta posterior más rápida y eficaz."
    },


    {
        id: 373,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "vacunas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es el objetivo inmunológico fundamental de una vacuna?",

        options: [
            "Inducir una respuesta adaptativa y memoria inmunológica frente a antígenos específicos sin requerir padecer la enfermedad correspondiente",
            "Eliminar directamente todos los microorganismos del ambiente",
            "Sustituir permanentemente al sistema inmunitario",
            "Producir resistencia bacteriana"
        ],

        correctAnswer: 0,

        explanation:
            "Las vacunas presentan al sistema inmunitario antígenos o instrucciones antigénicas de manera controlada para inducir una respuesta adaptativa y generar memoria que contribuya a una respuesta posterior frente al agente correspondiente.",

        keyConcept:
            "Vacunación → respuesta adaptativa + memoria inmunológica."
    },


    {
        id: 374,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "inmunidad-activa-pasiva",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una persona produce sus propios anticuerpos y células de memoria después de una vacunación. ¿Qué tipo de inmunidad adquirida se ha generado?",

        options: [
            "Inmunidad activa",
            "Inmunidad pasiva",
            "Inmunidad exclusivamente innata",
            "Ausencia de respuesta inmunitaria"
        ],

        correctAnswer: 0,

        explanation:
            "La inmunidad activa ocurre cuando el propio sistema inmunitario responde a un antígeno y puede generar memoria. Puede producirse tras una infección o mediante vacunación.",

        keyConcept:
            "Inmunidad activa → el propio organismo genera la respuesta."
    },


    {
        id: 375,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "inmunidad-activa-pasiva",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un recién nacido recibe anticuerpos maternos que le proporcionan protección temporal. ¿Qué tipo de inmunidad representa?",

        options: [
            "Inmunidad pasiva",
            "Inmunidad activa",
            "Respuesta autoinmunitaria",
            "Resistencia antimicrobiana"
        ],

        correctAnswer: 0,

        explanation:
            "La inmunidad pasiva ocurre cuando una persona recibe anticuerpos producidos por otro organismo. Puede proporcionar protección inmediata, pero generalmente es temporal y no genera por sí misma memoria inmunológica en el receptor.",

        keyConcept:
            "Inmunidad pasiva → anticuerpos recibidos desde otra fuente."
    },


    {
        id: 376,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "barreras",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Por qué la piel intacta constituye una defensa importante frente a microorganismos?",

        options: [
            "Actúa como barrera física y posee condiciones que dificultan la entrada o proliferación de muchos microorganismos",
            "Produce anticuerpos específicos contra cualquier microorganismo antes de conocerlo",
            "Es completamente estéril en todo momento",
            "Impide absolutamente cualquier infección"
        ],

        correctAnswer: 0,

        explanation:
            "La piel forma una barrera física y presenta características químicas y biológicas que limitan la colonización o entrada de numerosos agentes. Sin embargo, no constituye una protección absoluta.",

        keyConcept:
            "Piel = primera línea de defensa física, química y biológica."
    },


    {
        id: 377,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "complemento",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué función puede desempeñar el sistema del complemento durante una respuesta frente a microorganismos?",

        options: [
            "Favorecer inflamación, opsonización y, en determinados casos, daño de membranas microbianas",
            "Replicar el ADN de los linfocitos",
            "Formar anticuerpos directamente",
            "Convertir virus en bacterias"
        ],

        correctAnswer: 0,

        explanation:
            "El complemento es un conjunto de proteínas plasmáticas que puede activarse en cascada. Sus productos participan en inflamación, facilitan la fagocitosis mediante opsonización y pueden contribuir al daño de determinadas membranas.",

        keyConcept:
            "Complemento → inflamación + opsonización + mecanismos efectores."
    },


    {
        id: 378,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "opsonizacion",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un microorganismo queda cubierto por moléculas que facilitan su reconocimiento e ingestión por fagocitos. ¿Qué proceso describe esta situación?",

        options: [
            "Opsonización",
            "Fermentación",
            "Transcripción",
            "Fisión binaria"
        ],

        correctAnswer: 0,

        explanation:
            "La opsonización consiste en recubrir una partícula o microorganismo con moléculas que facilitan su reconocimiento por receptores de células fagocíticas. Algunos anticuerpos y componentes del complemento pueden actuar como opsoninas.",

        keyConcept:
            "Opsonización → facilita reconocimiento y fagocitosis."
    },


    {
        id: 379,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "diagnostico-integrado",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una prueba altamente sensible resulta negativa en una persona evaluada en condiciones donde la prueba es apropiada y la sospecha clínica previa no es extrema. ¿Qué interpretación general puede ser razonable?",

        options: [
            "El resultado negativo puede disminuir considerablemente la probabilidad de la condición, aunque debe interpretarse en contexto",
            "El resultado confirma necesariamente la enfermedad",
            "La sensibilidad no guarda relación con falsos negativos",
            "Todo resultado negativo elimina cualquier posibilidad de enfermedad"
        ],

        correctAnswer: 0,

        explanation:
            "Las pruebas altamente sensibles tienden a producir menos falsos negativos, por lo que un resultado negativo puede ser útil para disminuir la probabilidad de una condición. Sin embargo, ninguna prueba debe interpretarse aisladamente de su desempeño, momento de aplicación y contexto clínico.",

        keyConcept:
            "Resultado de prueba → siempre se interpreta junto con desempeño diagnóstico y contexto."
    },


    {
        id: 380,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "integracion-inmunologica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un microorganismo atraviesa una barrera epitelial, activa inflamación y fagocitosis y posteriormente induce expansión de linfocitos específicos y células de memoria. ¿Qué secuencia describe mejor el proceso?",

        options: [
            "Defensas de barrera → respuesta innata → activación de respuesta adaptativa → memoria inmunológica",
            "Respuesta adaptativa → desaparición de la inmunidad innata → fisión binaria",
            "Memoria inmunológica → primera exposición → pérdida de receptores",
            "Anticuerpos → formación del microorganismo → inflamación"
        ],

        correctAnswer: 0,

        explanation:
            "Las barreras constituyen una primera defensa. Si un agente las supera, mecanismos innatos pueden reconocerlo y contenerlo mientras contribuyen a activar la respuesta adaptativa. Esta última puede generar linfocitos efectores y poblaciones de memoria.",

        keyConcept:
            "Barrera → inmunidad innata → inmunidad adaptativa → memoria."
    },

    {
        id: 381,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "antisepsia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué diferencia principalmente a la antisepsia de la desinfección?",

        options: [
            "La antisepsia se aplica sobre tejidos vivos, mientras que la desinfección se aplica habitualmente sobre objetos o superficies",
            "La antisepsia elimina necesariamente todas las endosporas",
            "La desinfección solamente puede realizarse dentro del organismo",
            "Ambos términos describen exclusivamente la esterilización"
        ],

        correctAnswer: 0,

        explanation:
            "La antisepsia utiliza agentes apropiados sobre tejidos vivos para reducir o inhibir microorganismos. La desinfección se refiere principalmente al control microbiano sobre objetos y superficies inanimadas.",

        keyConcept:
            "Antisepsia → tejido vivo; desinfección → objetos y superficies."
    },


    {
        id: 382,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "asepsia",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Durante un procedimiento médico se aplican medidas destinadas a evitar que microorganismos contaminen un campo previamente preparado. ¿Qué principio se está aplicando?",

        options: [
            "Asepsia",
            "Mutación",
            "Fermentación",
            "Opsonización"
        ],

        correctAnswer: 0,

        explanation:
            "La asepsia comprende prácticas destinadas a prevenir la contaminación por microorganismos. Es especialmente importante durante procedimientos donde se busca mantener materiales o campos libres de contaminación.",

        keyConcept:
            "Asepsia = prevención de contaminación microbiana."
    },


    {
        id: 383,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "infecciones-oportunistas",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Un microorganismo que habitualmente no produce enfermedad provoca una infección cuando las defensas del huésped disminuyen considerablemente. ¿Cómo se describe mejor?",

        options: [
            "Patógeno oportunista",
            "Vector biológico",
            "Antígeno exclusivamente",
            "Endospora"
        ],

        correctAnswer: 0,

        explanation:
            "Los microorganismos oportunistas pueden producir enfermedad cuando existen condiciones que favorecen su proliferación o reducen las defensas del huésped, aunque en otras circunstancias no causen enfermedad.",

        keyConcept:
            "Oportunista → causa enfermedad favorecido por alteraciones del huésped o del entorno."
    },


    {
        id: 384,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "microbiota",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Después de una alteración importante de la microbiota intestinal, un microorganismo previamente controlado aumenta considerablemente su población. ¿Qué principio explica mejor este fenómeno?",

        options: [
            "La alteración del equilibrio microbiano puede disminuir la resistencia a la colonización",
            "Toda microbiota impide permanentemente cualquier infección",
            "Los microorganismos intestinales carecen de interacción entre sí",
            "La microbiota solamente existe durante una enfermedad"
        ],

        correctAnswer: 0,

        explanation:
            "La microbiota normal puede limitar el crecimiento de otros microorganismos mediante competencia por nutrientes, espacio y otras interacciones. Alterar este equilibrio puede favorecer la expansión de determinadas poblaciones.",

        keyConcept:
            "Equilibrio de microbiota → contribuye a resistencia frente a colonización."
    },


    {
        id: 385,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "transferencia-horizontal",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué mecanismo de transferencia genética bacteriana implica contacto entre células y puede permitir el paso de ADN mediante estructuras especializadas?",

        options: [
            "Conjugación",
            "Transcripción",
            "Traducción",
            "Gemación viral"
        ],

        correctAnswer: 0,

        explanation:
            "La conjugación permite la transferencia de material genético entre bacterias mediante contacto celular. Determinados elementos genéticos, incluidos algunos plásmidos, pueden propagarse mediante este mecanismo.",

        keyConcept:
            "Conjugación → transferencia horizontal de ADN mediante contacto bacteriano."
    },


    {
        id: 386,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "transferencia-horizontal",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "Una bacteria incorpora ADN libre presente en su entorno y adquiere una nueva característica heredable. ¿Qué proceso ha ocurrido?",

        options: [
            "Transformación",
            "Conjugación obligatoria",
            "Traducción",
            "Fagocitosis"
        ],

        correctAnswer: 0,

        explanation:
            "La transformación bacteriana consiste en la captación de ADN libre del ambiente por una bacteria competente. Si el material se mantiene o integra adecuadamente, puede modificar su genotipo y fenotipo.",

        keyConcept:
            "Transformación → captación bacteriana de ADN libre."
    },


    {
        id: 387,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "transferencia-horizontal",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué mecanismo puede transferir ADN bacteriano de una célula a otra mediante un bacteriófago?",

        options: [
            "Transducción",
            "Transformación",
            "Meiosis",
            "Ósmosis"
        ],

        correctAnswer: 0,

        explanation:
            "La transducción ocurre cuando bacteriófagos participan en el traslado de material genético bacteriano entre células. Es uno de los mecanismos de transferencia horizontal de genes.",

        keyConcept:
            "Transducción → transferencia genética mediada por bacteriófagos."
    },


    {
        id: 388,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "bacteriofagos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es un bacteriófago?",

        options: [
            "Un virus capaz de infectar bacterias",
            "Una bacteria que fagocita virus",
            "Un anticuerpo antibacteriano",
            "Una célula inmunitaria"
        ],

        correctAnswer: 0,

        explanation:
            "Los bacteriófagos son virus cuyos huéspedes son bacterias. Al igual que otros virus, dependen de células susceptibles para completar su replicación.",

        keyConcept:
            "Bacteriófago = virus que infecta bacterias."
    },


    {
        id: 389,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "resistencia-antimicrobiana",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una bacteria produce una enzima capaz de inactivar un determinado antibiótico antes de que alcance eficazmente su blanco. ¿Qué mecanismo de resistencia representa?",

        options: [
            "Inactivación enzimática del antimicrobiano",
            "Pérdida completa del ADN bacteriano",
            "Conversión en virus",
            "Aumento de la fagocitosis"
        ],

        correctAnswer: 0,

        explanation:
            "Algunas bacterias producen enzimas capaces de modificar o degradar determinados antimicrobianos, reduciendo su actividad antes de que puedan ejercer adecuadamente su efecto.",

        keyConcept:
            "Resistencia → puede ocurrir por inactivación enzimática del fármaco."
    },


    {
        id: 390,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "resistencia-antimicrobiana",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una bacteria aumenta la actividad de proteínas que expulsan un antimicrobiano hacia el exterior. ¿Cómo puede favorecer esto la resistencia?",

        options: [
            "Reduce la concentración intracelular efectiva del fármaco",
            "Convierte el antimicrobiano en ADN",
            "Elimina necesariamente el blanco del medicamento",
            "Transforma la bacteria en una célula eucariota"
        ],

        correctAnswer: 0,

        explanation:
            "Las bombas de eflujo pueden expulsar determinadas sustancias desde la célula bacteriana. Si reducen suficientemente la concentración interna de un antimicrobiano, pueden disminuir su eficacia.",

        keyConcept:
            "Bomba de eflujo → menor concentración intracelular del antimicrobiano."
    },


    {
        id: 391,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "susceptibilidad-antimicrobiana",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Cuál es el propósito general de una prueba de susceptibilidad antimicrobiana?",

        options: [
            "Evaluar la respuesta de un microorganismo aislado frente a determinados antimicrobianos",
            "Determinar el grupo sanguíneo del paciente",
            "Medir exclusivamente la cantidad de anticuerpos",
            "Transformar bacterias resistentes en sensibles"
        ],

        correctAnswer: 0,

        explanation:
            "Las pruebas de susceptibilidad evalúan si un microorganismo presenta un patrón compatible con sensibilidad o resistencia frente a determinados agentes antimicrobianos bajo criterios estandarizados.",

        keyConcept:
            "Susceptibilidad antimicrobiana → evalúa respuesta del microorganismo frente al fármaco."
    },


    {
        id: 392,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "diagnostico-molecular",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "Una prueba detecta directamente una secuencia específica del material genético de un microorganismo. ¿Qué tipo de estrategia diagnóstica representa?",

        options: [
            "Detección molecular directa",
            "Diagnóstico indirecto basado exclusivamente en anticuerpos",
            "Cultivo diferencial obligatorio",
            "Prueba de inmunidad pasiva"
        ],

        correctAnswer: 0,

        explanation:
            "Las técnicas moleculares pueden detectar secuencias específicas de ADN o ARN asociadas con un agente. Por ello constituyen métodos directos de detección del material genético microbiano.",

        keyConcept:
            "Diagnóstico molecular directo → detección de ADN o ARN del agente."
    },


    {
        id: 393,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "diagnostico-molecular",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una prueba molecular detecta material genético de un microorganismo. ¿Por qué el resultado debe interpretarse junto con el contexto clínico?",

        options: [
            "Detectar material genético no siempre demuestra por sí solo que el agente sea responsable de la enfermedad actual",
            "Toda detección molecular es necesariamente falsa",
            "El material genético solamente existe en microorganismos muertos",
            "Las pruebas moleculares nunca son específicas"
        ],

        correctAnswer: 0,

        explanation:
            "Un resultado puede demostrar presencia de material genético, pero su significado depende de la muestra, el momento, la prueba utilizada y el contexto clínico. La detección del agente no establece automáticamente causalidad.",

        keyConcept:
            "Detección microbiológica + contexto clínico → interpretación diagnóstica."
    },


    {
        id: 394,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "periodo-incubacion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué se entiende por periodo de incubación de una enfermedad infecciosa?",

        options: [
            "Intervalo entre la exposición o infección y la aparición de manifestaciones clínicas",
            "Tiempo necesario para esterilizar cualquier instrumento",
            "Periodo durante el cual una bacteria realiza meiosis",
            "Duración de toda respuesta inmunitaria"
        ],

        correctAnswer: 0,

        explanation:
            "El periodo de incubación es el intervalo entre la adquisición del agente y la aparición de manifestaciones clínicas. Su duración varía según el agente, la dosis, la vía de exposición y factores del huésped.",

        keyConcept:
            "Incubación = infección/exposición → aparición de manifestaciones."
    },


    {
        id: 395,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "portador",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una persona alberga un agente infeccioso sin presentar manifestaciones clínicas y puede contribuir a su transmisión. ¿Qué concepto describe esta situación?",

        options: [
            "Estado de portador",
            "Esterilización",
            "Mutación silenciosa",
            "Inmunidad pasiva obligatoria"
        ],

        correctAnswer: 0,

        explanation:
            "Un portador puede albergar un agente sin mostrar enfermedad clínica y, dependiendo del microorganismo y de la situación, participar en su transmisión.",

        keyConcept:
            "Portador → puede albergar y transmitir un agente sin enfermedad manifiesta."
    },


    {
        id: 396,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "prevencion-infecciones",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una medida preventiva interrumpe eficazmente la transmisión de un agente antes de que alcance nuevos huéspedes susceptibles. ¿Qué efecto epidemiológico se espera?",

        options: [
            "Disminución de nuevas infecciones asociadas con esa vía de transmisión",
            "Aumento obligatorio de la virulencia del microorganismo",
            "Desaparición inmediata de todos los reservorios",
            "Conversión del agente en microbiota normal"
        ],

        correctAnswer: 0,

        explanation:
            "La transmisión constituye un eslabón de la cadena de infección. Si una intervención interrumpe eficazmente esa ruta, disminuyen las oportunidades del agente para alcanzar nuevos huéspedes.",

        keyConcept:
            "Romper una vía de transmisión → reduce oportunidades de nuevas infecciones."
    },


    {
        id: 397,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "respuesta-inmunitaria",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un paciente elimina eficazmente una infección y conserva linfocitos específicos durante años. ¿Qué ventaja puede proporcionar esta persistencia?",

        options: [
            "Responder con mayor rapidez ante una exposición posterior al mismo antígeno",
            "Impedir permanentemente cualquier infección por cualquier agente",
            "Eliminar la necesidad de inmunidad innata",
            "Transformar linfocitos en bacterias"
        ],

        correctAnswer: 0,

        explanation:
            "Las células de memoria generadas durante una respuesta adaptativa pueden persistir y responder con mayor rapidez y eficacia ante exposiciones posteriores al antígeno correspondiente.",

        keyConcept:
            "Células de memoria → respuesta secundaria más rápida."
    },


    {
        id: 398,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "vacunacion",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué una alta proporción de personas inmunes dentro de una población puede reducir la propagación de determinadas infecciones transmisibles?",

        options: [
            "Disminuye la disponibilidad de huéspedes susceptibles y puede dificultar las cadenas de transmisión",
            "Hace que los microorganismos pierdan automáticamente su material genético",
            "Garantiza que ningún individuo pueda infectarse",
            "Elimina instantáneamente todos los reservorios ambientales"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando disminuye la proporción de huéspedes susceptibles, un agente transmisible puede encontrar menos oportunidades para continuar algunas cadenas de transmisión. El efecto depende de las características epidemiológicas del agente y de la protección generada.",

        keyConcept:
            "Menos huéspedes susceptibles → menor potencial de transmisión poblacional."
    },


    {
        id: 399,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "integracion-diagnostica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un paciente presenta manifestaciones compatibles con una infección, pero una prueba inicial resulta negativa. ¿Cuál es la conducta de razonamiento más adecuada?",

        options: [
            "Interpretar el resultado considerando sensibilidad, momento de toma, calidad de la muestra y probabilidad clínica",
            "Descartar automáticamente cualquier infección",
            "Considerar que toda prueba negativa es un error",
            "Iniciar un diagnóstico definitivo sin considerar otros datos"
        ],

        correctAnswer: 0,

        explanation:
            "Un resultado negativo no tiene el mismo significado en todos los escenarios. El desempeño de la prueba, el momento de la enfermedad, la calidad de la muestra y la probabilidad previa influyen en su interpretación.",

        keyConcept:
            "Una prueba diagnóstica nunca se interpreta de forma aislada."
    },


    {
        id: 400,
        module: "premedicina",
        topic: "microbiologia",
        subtopic: "integracion-microbiologica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un agente alcanza un huésped susceptible, supera barreras, se multiplica, activa respuestas innatas y posteriormente una respuesta adaptativa específica. ¿Qué determina finalmente si aparece enfermedad y su gravedad?",

        options: [
            "La interacción entre características del agente, respuesta del huésped y contexto de la infección",
            "Únicamente el tamaño físico del microorganismo",
            "Exclusivamente la presencia de anticuerpos",
            "Solamente la cantidad de cromosomas del huésped"
        ],

        correctAnswer: 0,

        explanation:
            "El resultado de una infección depende de múltiples variables: dosis y virulencia del agente, vía de entrada, tejidos afectados, inmunidad del huésped y otros factores. La enfermedad infecciosa surge de esta interacción, no de un único elemento.",

        keyConcept:
            "Agente + huésped + ambiente/contexto → resultado de la infección."
    },


    {
        id: 401,
        module: "premedicina",
        topic: "genetica",
        subtopic: "conceptos-basicos",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué estudia principalmente la genética?",

        options: [
            "La herencia, la variación y la transmisión de información biológica",
            "Exclusivamente la anatomía de los huesos",
            "Únicamente las enfermedades infecciosas",
            "El movimiento de agua por membranas"
        ],

        correctAnswer: 0,

        explanation:
            "La genética estudia cómo se organiza, expresa y transmite la información hereditaria, así como las variaciones que pueden presentarse entre individuos y generaciones.",

        keyConcept:
            "Genética = herencia + variación + información biológica."
    },


    {
        id: 402,
        module: "premedicina",
        topic: "genetica",
        subtopic: "gen",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué es un gen?",

        options: [
            "Una región de material genético que contribuye a producir un producto funcional",
            "Un cromosoma completo necesariamente",
            "Una proteína que contiene ADN",
            "Una célula reproductora"
        ],

        correctAnswer: 0,

        explanation:
            "Un gen es una región del material genético cuya información contribuye a producir un producto funcional, como un ARN o, mediante expresión y traducción, una proteína.",

        keyConcept:
            "Gen = unidad funcional de información genética."
    },


    {
        id: 403,
        module: "premedicina",
        topic: "genetica",
        subtopic: "alelos",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué son los alelos?",

        options: [
            "Variantes de un mismo gen",
            "Organelos encargados de sintetizar proteínas",
            "Tipos diferentes de cromosomas sexuales exclusivamente",
            "Moléculas que forman la membrana plasmática"
        ],

        correctAnswer: 0,

        explanation:
            "Los alelos son versiones alternativas de un gen que ocupan el mismo locus en cromosomas homólogos. Diferencias en su secuencia pueden contribuir a variaciones fenotípicas.",

        keyConcept:
            "Alelo = variante de un gen."
    },


    {
        id: 404,
        module: "premedicina",
        topic: "genetica",
        subtopic: "locus",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué significa el término locus en genética?",

        options: [
            "La posición de un gen o secuencia genética en un cromosoma",
            "El número total de proteínas de una célula",
            "Una etapa de la mitosis",
            "La forma tridimensional de una enzima"
        ],

        correctAnswer: 0,

        explanation:
            "Un locus es una ubicación determinada dentro de un cromosoma donde se encuentra un gen o una secuencia genética concreta.",

        keyConcept:
            "Locus = ubicación genética dentro de un cromosoma."
    },


    {
        id: 405,
        module: "premedicina",
        topic: "genetica",
        subtopic: "genotipo-fenotipo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la diferencia general entre genotipo y fenotipo?",

        options: [
            "El genotipo se refiere a la composición genética y el fenotipo a características observables derivadas de la interacción entre genética y ambiente",
            "El fenotipo es el ADN y el genotipo es exclusivamente la apariencia externa",
            "Ambos términos significan exactamente lo mismo",
            "El genotipo solamente existe en células reproductoras"
        ],

        correctAnswer: 0,

        explanation:
            "El genotipo describe la composición genética relevante de un individuo, mientras que el fenotipo comprende características resultantes de la expresión genética y su interacción con factores ambientales.",

        keyConcept:
            "Genotipo + ambiente → contribuyen al fenotipo."
    },


    {
        id: 406,
        module: "premedicina",
        topic: "genetica",
        subtopic: "homocigosis-heterocigosis",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un individuo posee dos alelos diferentes, A y a, para un mismo locus. ¿Cómo se describe su genotipo en ese locus?",

        options: [
            "Heterocigoto",
            "Homocigoto",
            "Haploide necesariamente",
            "Trisómico"
        ],

        correctAnswer: 0,

        explanation:
            "Un individuo heterocigoto posee dos alelos diferentes para un locus determinado. Un homocigoto posee dos copias iguales del alelo considerado.",

        keyConcept:
            "Aa = heterocigoto; AA o aa = homocigoto."
    },


    {
        id: 407,
        module: "premedicina",
        topic: "genetica",
        subtopic: "dominancia",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "En un modelo mendeliano simple, un individuo Aa presenta el mismo fenotipo que un individuo AA. ¿Qué relación describe mejor al alelo A respecto de a?",

        options: [
            "A es dominante sobre a",
            "A es necesariamente letal",
            "a es dominante sobre A",
            "Ambos alelos han desaparecido"
        ],

        correctAnswer: 0,

        explanation:
            "En dominancia completa, el fenotipo del heterocigoto coincide con el asociado al alelo dominante. Esto no significa que el alelo recesivo haya desaparecido del genotipo.",

        keyConcept:
            "Dominancia completa → heterocigoto expresa el fenotipo dominante."
    },


    {
        id: 408,
        module: "premedicina",
        topic: "genetica",
        subtopic: "recesividad",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En una característica autosómica con dominancia completa, ¿qué genotipo expresa normalmente un fenotipo recesivo?",

        options: [
            "aa",
            "AA",
            "Aa",
            "AA y Aa obligatoriamente"
        ],

        correctAnswer: 0,

        explanation:
            "En un modelo autosómico recesivo simple, el fenotipo recesivo aparece cuando el individuo posee dos copias del alelo recesivo. Los heterocigotos pueden portar el alelo sin expresar ese fenotipo.",

        keyConcept:
            "Fenotipo autosómico recesivo simple → homocigosis recesiva."
    },


    {
        id: 409,
        module: "premedicina",
        topic: "genetica",
        subtopic: "segregacion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Un individuo heterocigoto Aa forma gametos. Según el principio de segregación mendeliana, ¿qué ocurre con sus alelos?",

        options: [
            "Los alelos A y a se separan de modo que cada gameto recibe uno de ellos",
            "Cada gameto recibe siempre A y a simultáneamente",
            "Los dos alelos desaparecen durante la meiosis",
            "Todos los gametos reciben exclusivamente A"
        ],

        correctAnswer: 0,

        explanation:
            "Los dos alelos de un locus se separan durante la formación de gametos. En un modelo simple, un individuo Aa puede producir gametos que contienen A o gametos que contienen a.",

        keyConcept:
            "Ley de segregación → los dos alelos se separan durante formación de gametos."
    },


    {
        id: 410,
        module: "premedicina",
        topic: "genetica",
        subtopic: "cruce-monohibrido",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "En un modelo mendeliano simple se cruzan dos individuos heterocigotos Aa × Aa. ¿Cuál es la probabilidad de obtener un descendiente con genotipo aa?",

        options: [
            "25 %",
            "50 %",
            "75 %",
            "100 %"
        ],

        correctAnswer: 0,

        explanation:
            "Cada progenitor puede aportar A o a. Las combinaciones posibles son AA, Aa, Aa y aa. Una de las cuatro combinaciones corresponde a aa, por lo que la probabilidad es 1/4 o 25 %.",

        keyConcept:
            "Aa × Aa → 1/4 AA, 1/2 Aa, 1/4 aa."
    },

    {
        id: 411,
        module: "premedicina",
        topic: "genetica",
        subtopic: "cruce-monohibrido",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En un modelo mendeliano con dominancia completa, se cruza un individuo heterocigoto Aa con uno homocigoto recesivo aa. ¿Cuál es la probabilidad de obtener descendencia aa?",

        options: [
            "50 %",
            "25 %",
            "75 %",
            "100 %"
        ],

        correctAnswer: 0,

        explanation:
            "El individuo Aa produce gametos A y a, mientras que el individuo aa solamente produce gametos a. Las combinaciones posibles son Aa y aa en proporciones iguales, por lo que la probabilidad de aa es 50 %.",

        keyConcept:
            "Aa × aa → 50 % Aa y 50 % aa."
    },


    {
        id: 412,
        module: "premedicina",
        topic: "genetica",
        subtopic: "probabilidad",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una pareja tiene una probabilidad de 1/4 de tener un hijo con determinada condición genética en cada embarazo. Ya tuvieron un hijo afectado. Si los eventos son independientes, ¿cuál es la probabilidad de que el siguiente hijo también presente la condición?",

        options: [
            "25 %",
            "0 %",
            "50 %",
            "100 %"
        ],

        correctAnswer: 0,

        explanation:
            "Cuando cada embarazo constituye un evento independiente, el resultado de embarazos anteriores no modifica la probabilidad genética establecida para el siguiente. Por tanto, continúa siendo 1/4 o 25 %.",

        keyConcept:
            "Eventos independientes → un resultado previo no modifica la probabilidad del siguiente."
    },


    {
        id: 413,
        module: "premedicina",
        topic: "genetica",
        subtopic: "probabilidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Si dos eventos genéticos independientes tienen probabilidades de 1/2 y 1/4 respectivamente, ¿cuál es la probabilidad de que ambos ocurran simultáneamente?",

        options: [
            "1/8",
            "1/2",
            "3/4",
            "1/6"
        ],

        correctAnswer: 0,

        explanation:
            "Para dos eventos independientes que deben ocurrir simultáneamente se aplica la regla del producto. Se multiplica 1/2 por 1/4, obteniendo 1/8.",

        keyConcept:
            "Regla del producto → P(A y B) = P(A) × P(B) cuando son independientes."
    },


    {
        id: 414,
        module: "premedicina",
        topic: "genetica",
        subtopic: "autosomica-recesiva",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Dos padres clínicamente sanos tienen un hijo con una condición autosómica recesiva. En un modelo mendeliano simple y suponiendo que ambos padres biológicos aportaron los alelos correspondientes, ¿qué genotipos parentales son compatibles con esta situación?",

        options: [
            "Ambos pueden ser heterocigotos portadores",
            "Ambos deben ser homocigotos dominantes",
            "Uno debe ser AA y el otro necesariamente AA",
            "La herencia autosómica recesiva impide que padres sanos tengan hijos afectados"
        ],

        correctAnswer: 0,

        explanation:
            "Para que un descendiente sea aa debe recibir un alelo recesivo de cada progenitor. Dos padres heterocigotos Aa pueden ser fenotípicamente sanos y tener descendencia aa.",

        keyConcept:
            "Autosómica recesiva → padres portadores pueden tener descendencia afectada."
    },


    {
        id: 415,
        module: "premedicina",
        topic: "genetica",
        subtopic: "autosomica-recesiva",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Dos portadores heterocigotos de una condición autosómica recesiva tienen descendencia. ¿Cuál es la probabilidad de que un hijo sea portador pero no esté afectado?",

        options: [
            "50 %",
            "25 %",
            "75 %",
            "100 %"
        ],

        correctAnswer: 0,

        explanation:
            "En Aa × Aa las combinaciones son 25 % AA, 50 % Aa y 25 % aa. Los individuos Aa son portadores heterocigotos y no expresan el fenotipo recesivo en el modelo considerado.",

        keyConcept:
            "Aa × Aa → 50 % de probabilidad de descendencia heterocigota."
    },


    {
        id: 416,
        module: "premedicina",
        topic: "genetica",
        subtopic: "autosomica-dominante",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué patrón es compatible con una condición autosómica dominante de penetrancia completa en un árbol genealógico simple?",

        options: [
            "Puede observarse en generaciones sucesivas y afectar a ambos sexos",
            "Solamente afecta a varones",
            "Siempre aparece en hijos de dos padres no afectados",
            "Solamente se transmite por la madre"
        ],

        correctAnswer: 0,

        explanation:
            "Una condición autosómica dominante puede afectar a hombres y mujeres y suele observarse en generaciones consecutivas cuando existe penetrancia completa y el alelo se transmite dentro de la familia.",

        keyConcept:
            "Autosómica dominante → patrón vertical y ambos sexos pueden afectarse."
    },


    {
        id: 417,
        module: "premedicina",
        topic: "genetica",
        subtopic: "autosomica-dominante",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una persona heterocigota Aa para una condición autosómica dominante de penetrancia completa tiene hijos con una persona aa. ¿Cuál es la probabilidad de transmitir el alelo A en cada embarazo?",

        options: [
            "50 %",
            "25 %",
            "75 %",
            "100 %"
        ],

        correctAnswer: 0,

        explanation:
            "El progenitor Aa produce aproximadamente la mitad de sus gametos con A y la mitad con a. El progenitor aa solamente aporta a. Por ello, cada descendiente tiene 50 % de probabilidad de recibir A.",

        keyConcept:
            "Aa × aa → 50 % de probabilidad de heredar A."
    },


    {
        id: 418,
        module: "premedicina",
        topic: "genetica",
        subtopic: "pedigree",

        difficulty: "medio",
        type: "conceptual",

        question:
            "En un árbol genealógico genético convencional, ¿qué representa una línea horizontal que conecta a dos individuos como pareja reproductiva?",

        options: [
            "Una unión entre los progenitores",
            "Una mutación",
            "Un cromosoma",
            "Una relación de dominancia entre alelos"
        ],

        correctAnswer: 0,

        explanation:
            "Los pedigrees utilizan símbolos estandarizados para representar individuos y relaciones familiares. Una línea horizontal entre dos individuos representa una unión parental, de la cual pueden derivarse líneas hacia su descendencia.",

        keyConcept:
            "Pedigree → representación gráfica de relaciones familiares y fenotipos."
    },


    {
        id: 419,
        module: "premedicina",
        topic: "genetica",
        subtopic: "pedigree",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una característica aparece en hermanos de ambos sexos, mientras que sus padres no presentan el fenotipo. ¿Qué patrón mendeliano sería una hipótesis inicial razonable?",

        options: [
            "Autosómico recesivo",
            "Ligado al cromosoma Y",
            "Autosómico dominante con penetrancia completa necesariamente",
            "Herencia exclusivamente mitocondrial"
        ],

        correctAnswer: 0,

        explanation:
            "La aparición de una característica en hijos de padres no afectados y en ambos sexos es compatible con un patrón autosómico recesivo. Sin embargo, un pedigree completo debe evaluarse antes de establecer una conclusión definitiva.",

        keyConcept:
            "Padres sanos + descendencia afectada de ambos sexos → considerar herencia autosómica recesiva."
    },


    {
        id: 420,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ligada-x-recesiva",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Por qué un varón puede expresar un alelo recesivo ligado al cromosoma X con una sola copia?",

        options: [
            "Porque normalmente posee una sola copia del cromosoma X",
            "Porque posee dos cromosomas X idénticos",
            "Porque todos sus genes son dominantes",
            "Porque el cromosoma Y contiene una copia idéntica de todos los genes del X"
        ],

        correctAnswer: 0,

        explanation:
            "En el sistema cromosómico sexual XY, muchos genes del cromosoma X no poseen una copia equivalente en el cromosoma Y. Por ello, un alelo recesivo ligado al X puede expresarse con una sola copia en un varón.",

        keyConcept:
            "Varón XY → hemicigosis para muchos genes del cromosoma X."
    },


    {
        id: 421,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ligada-x-recesiva",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En una condición recesiva ligada al X, una mujer portadora tiene hijos con un varón no afectado. ¿Cuál es la probabilidad de que un hijo varón sea afectado, considerando únicamente a los hijos varones?",

        options: [
            "50 %",
            "25 %",
            "75 %",
            "100 %"
        ],

        correctAnswer: 0,

        explanation:
            "Los hijos varones reciben el cromosoma Y del padre y su cromosoma X de la madre. Una madre portadora tiene 50 % de probabilidad de transmitir el X que contiene el alelo recesivo a cada hijo varón.",

        keyConcept:
            "Madre portadora → cada hijo varón tiene 50 % de riesgo de recibir el X con el alelo."
    },


    {
        id: 422,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ligada-x",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué un padre no transmite directamente su cromosoma X a sus hijos varones en el sistema XY?",

        options: [
            "Porque los hijos varones reciben el cromosoma Y paterno y el X materno",
            "Porque el cromosoma X paterno se destruye antes de la fecundación",
            "Porque los varones no poseen material genético materno",
            "Porque el padre transmite ambos cromosomas sexuales a cada hijo"
        ],

        correctAnswer: 0,

        explanation:
            "Un hijo XY recibe normalmente el cromosoma X de la madre y el cromosoma Y del padre. Por ello, un alelo ubicado en el X paterno no pasa directamente de padre a hijo varón.",

        keyConcept:
            "No existe transmisión directa padre → hijo varón de genes ligados al X."
    },


    {
        id: 423,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ligada-x-dominante",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Un padre presenta una característica dominante ligada al X y la madre no posee el alelo. ¿Qué patrón se espera en sus hijas bajo un modelo simple de penetrancia completa?",

        options: [
            "Todas reciben el cromosoma X paterno con el alelo",
            "Ninguna recibe cromosomas del padre",
            "Solamente los hijos varones reciben el X paterno",
            "La mitad de las hijas recibe obligatoriamente el cromosoma Y paterno"
        ],

        correctAnswer: 0,

        explanation:
            "Todas las hijas reciben un cromosoma X de su padre. Si ese X porta un alelo dominante y existe penetrancia completa, todas heredarán el alelo y se espera que expresen la característica.",

        keyConcept:
            "Padre con alelo dominante ligado al X → transmite ese X a todas sus hijas."
    },


    {
        id: 424,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ligada-y",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué patrón caracteriza a una característica determinada por un gen localizado exclusivamente en el cromosoma Y?",

        options: [
            "Puede transmitirse de padre a hijo varón",
            "Se transmite de madre a todas sus hijas",
            "Afecta por igual a individuos XX y XY",
            "Se transmite de padre a todas sus hijas"
        ],

        correctAnswer: 0,

        explanation:
            "El cromosoma Y se transmite normalmente del padre a sus hijos varones. Una característica determinada por un gen exclusivo de este cromosoma seguiría una línea de transmisión paterna hacia descendientes varones.",

        keyConcept:
            "Herencia ligada al Y → transmisión paterna a descendencia masculina."
    },


    {
        id: 425,
        module: "premedicina",
        topic: "genetica",
        subtopic: "dominancia-incompleta",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza a la dominancia incompleta?",

        options: [
            "El heterocigoto presenta un fenotipo intermedio respecto de los dos homocigotos",
            "Un alelo elimina físicamente al otro",
            "Ambos alelos desaparecen en el heterocigoto",
            "Solamente se expresa el alelo recesivo"
        ],

        correctAnswer: 0,

        explanation:
            "En dominancia incompleta, el fenotipo del heterocigoto es intermedio respecto de los fenotipos asociados con los dos homocigotos.",

        keyConcept:
            "Dominancia incompleta → fenotipo heterocigoto intermedio."
    },


    {
        id: 426,
        module: "premedicina",
        topic: "genetica",
        subtopic: "codominancia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué ocurre en una relación de codominancia?",

        options: [
            "Los productos asociados con ambos alelos pueden expresarse en el heterocigoto",
            "Un alelo siempre elimina al otro",
            "El heterocigoto carece de fenotipo",
            "Los alelos se fusionan para formar un tercer gen"
        ],

        correctAnswer: 0,

        explanation:
            "En codominancia, ambos alelos contribuyen de manera detectable al fenotipo del heterocigoto. El sistema ABO proporciona un ejemplo clásico mediante los alelos IA e IB.",

        keyConcept:
            "Codominancia → ambos alelos se expresan en el heterocigoto."
    },


    {
        id: 427,
        module: "premedicina",
        topic: "genetica",
        subtopic: "sistema-abo",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Qué genotipo corresponde a una persona con grupo sanguíneo AB en el sistema ABO?",

        options: [
            "IAIB",
            "IAi",
            "IBi",
            "ii"
        ],

        correctAnswer: 0,

        explanation:
            "Los alelos IA e IB son codominantes. Cuando una persona hereda ambos, expresa los antígenos A y B y presenta el fenotipo sanguíneo AB.",

        keyConcept:
            "Grupo AB → genotipo IAIB."
    },


    {
        id: 428,
        module: "premedicina",
        topic: "genetica",
        subtopic: "sistema-abo",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "¿Qué genotipo produce el grupo sanguíneo O en el sistema ABO?",

        options: [
            "ii",
            "IAIA",
            "IAIB",
            "IBIB"
        ],

        correctAnswer: 0,

        explanation:
            "El fenotipo O aparece cuando una persona posee dos copias del alelo i, es decir, genotipo ii. Los alelos IA e IB producen los antígenos A y B respectivamente.",

        keyConcept:
            "Grupo O → ii."
    },


    {
        id: 429,
        module: "premedicina",
        topic: "genetica",
        subtopic: "sistema-abo",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una persona de grupo A heterocigota IAi tiene descendencia con una persona de grupo B heterocigota IBi. ¿Cuál de los siguientes grupos sanguíneos puede aparecer en su descendencia?",

        options: [
            "A, B, AB u O",
            "Solamente AB",
            "Solamente A y B",
            "Solamente O"
        ],

        correctAnswer: 0,

        explanation:
            "Los gametos pueden contener IA o i por un progenitor e IB o i por el otro. Las combinaciones IAIB, IAi, IBi e ii producen respectivamente grupos AB, A, B y O.",

        keyConcept:
            "IAi × IBi → pueden aparecer A, B, AB y O."
    },


    {
        id: 430,
        module: "premedicina",
        topic: "genetica",
        subtopic: "alelos-multiples",

        difficulty: "medio",
        type: "conceptual",

        question:
            "El sistema ABO demuestra el concepto de alelos múltiples porque:",

        options: [
            "En la población existen más de dos variantes alélicas principales para el mismo locus",
            "Cada persona posee tres alelos ABO simultáneamente",
            "Cada cromosoma contiene todos los grupos sanguíneos",
            "El sistema carece de herencia genética"
        ],

        correctAnswer: 0,

        explanation:
            "En la población existen tres alelos principales del sistema ABO: IA, IB e i. Sin embargo, un individuo diploide posee normalmente solo dos alelos para ese locus, uno heredado de cada progenitor.",

        keyConcept:
            "Alelos múltiples → más de dos alelos posibles en la población, aunque cada individuo diploide posee dos."
    },


    {
        id: 431,
        module: "premedicina",
        topic: "genetica",
        subtopic: "penetrancia",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué describe la penetrancia de un genotipo?",

        options: [
            "La proporción de individuos con un genotipo determinado que manifiestan el fenotipo asociado",
            "La cantidad de cromosomas de una célula",
            "El número de genes existentes en un cromosoma",
            "La velocidad de replicación del ADN"
        ],

        correctAnswer: 0,

        explanation:
            "La penetrancia indica qué proporción de individuos que poseen un determinado genotipo manifiestan el fenotipo correspondiente. Cuando no todos lo expresan, se habla de penetrancia incompleta.",

        keyConcept:
            "Penetrancia → probabilidad de que un genotipo se manifieste fenotípicamente."
    },


    {
        id: 432,
        module: "premedicina",
        topic: "genetica",
        subtopic: "expresividad",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "Dos personas con el mismo genotipo asociado a una condición presentan manifestaciones de distinta intensidad. ¿Qué concepto describe mejor esta variación?",

        options: [
            "Expresividad variable",
            "Segregación",
            "Codominancia obligatoria",
            "No disyunción"
        ],

        correctAnswer: 0,

        explanation:
            "La expresividad describe el grado o intensidad con que un genotipo se manifiesta en el fenotipo. Personas con una misma variante genética pueden presentar manifestaciones diferentes.",

        keyConcept:
            "Expresividad → grado de manifestación de un fenotipo."
    },


    {
        id: 433,
        module: "premedicina",
        topic: "genetica",
        subtopic: "cromosomas",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuántos cromosomas posee normalmente una célula somática humana diploide?",

        options: [
            "46",
            "23",
            "92",
            "44"
        ],

        correctAnswer: 0,

        explanation:
            "Las células somáticas humanas poseen normalmente 46 cromosomas organizados en 23 pares. Uno de cada par procede de cada progenitor.",

        keyConcept:
            "Célula somática humana → 46 cromosomas, 23 pares."
    },


    {
        id: 434,
        module: "premedicina",
        topic: "genetica",
        subtopic: "cromosomas",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuántos cromosomas contiene normalmente un gameto humano?",

        options: [
            "23",
            "46",
            "44",
            "92"
        ],

        correctAnswer: 0,

        explanation:
            "Los gametos humanos son haploides y contienen normalmente 23 cromosomas. La fecundación combina dos conjuntos haploides y restablece el número diploide de 46.",

        keyConcept:
            "Gameto humano → n = 23."
    },


    {
        id: 435,
        module: "premedicina",
        topic: "genetica",
        subtopic: "cariotipo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Para qué resulta especialmente útil un cariotipo?",

        options: [
            "Evaluar el número y grandes características estructurales de los cromosomas",
            "Determinar directamente la secuencia de cada nucleótido del genoma",
            "Medir la concentración de glucosa",
            "Identificar proteínas de membrana"
        ],

        correctAnswer: 0,

        explanation:
            "El cariotipo permite observar y organizar cromosomas para evaluar su número y alteraciones estructurales suficientemente grandes. No proporciona la secuencia completa del ADN.",

        keyConcept:
            "Cariotipo → número y estructura cromosómica a gran escala."
    },


    {
        id: 436,
        module: "premedicina",
        topic: "genetica",
        subtopic: "aneuploidia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es una aneuploidía?",

        options: [
            "Una alteración en el número de cromosomas individuales",
            "La duplicación exacta de todo el genoma en cualquier circunstancia",
            "Una sustitución de una sola base exclusivamente",
            "La expresión simultánea de dos alelos"
        ],

        correctAnswer: 0,

        explanation:
            "La aneuploidía implica ganancia o pérdida de uno o más cromosomas individuales respecto del número esperado, como ocurre en trisomías y monosomías.",

        keyConcept:
            "Aneuploidía → número anormal de cromosomas individuales."
    },


    {
        id: 437,
        module: "premedicina",
        topic: "genetica",
        subtopic: "trisomia",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un cariotipo muestra tres copias del cromosoma 21. ¿Cómo se describe esta alteración?",

        options: [
            "Trisomía 21",
            "Monosomía 21",
            "Triploidía",
            "Mutación puntual"
        ],

        correctAnswer: 0,

        explanation:
            "Una trisomía consiste en la presencia de tres copias de un cromosoma específico en lugar de las dos habituales. Tres copias del cromosoma 21 corresponden a trisomía 21.",

        keyConcept:
            "Tres copias del cromosoma 21 → trisomía 21."
    },


    {
        id: 438,
        module: "premedicina",
        topic: "genetica",
        subtopic: "monosomia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué significa monosomía?",

        options: [
            "Presencia de una sola copia de un cromosoma que normalmente forma parte de un par",
            "Presencia de tres copias de un cromosoma",
            "Duplicación de todos los cromosomas",
            "Ausencia completa de ADN"
        ],

        correctAnswer: 0,

        explanation:
            "Una monosomía ocurre cuando falta una de las dos copias esperadas de un cromosoma determinado en una célula diploide.",

        keyConcept:
            "Monosomía → una copia en lugar de dos."
    },


    {
        id: 439,
        module: "premedicina",
        topic: "genetica",
        subtopic: "no-disyuncion",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Durante la meiosis, determinados cromosomas no se separan correctamente y se originan gametos con un número anormal de cromosomas. ¿Qué fenómeno ocurrió?",

        options: [
            "No disyunción",
            "Traducción",
            "Transcripción",
            "Dominancia incompleta"
        ],

        correctAnswer: 0,

        explanation:
            "La no disyunción es un fallo en la separación cromosómica durante una división celular. En meiosis puede originar gametos con cromosomas adicionales o faltantes y contribuir a aneuploidías después de la fecundación.",

        keyConcept:
            "No disyunción → segregación cromosómica incorrecta."
    },


    {
        id: 440,
        module: "premedicina",
        topic: "genetica",
        subtopic: "no-disyuncion",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Un gameto humano contiene 24 cromosomas debido a una no disyunción. Si participa en la fecundación con un gameto normal de 23 cromosomas, ¿cuántos cromosomas tendrá inicialmente el cigoto?",

        options: [
            "47",
            "46",
            "45",
            "48"
        ],

        correctAnswer: 0,

        explanation:
            "El gameto anormal aporta 24 cromosomas y el gameto normal aporta 23. Al combinarse durante la fecundación se obtiene un cigoto con 47 cromosomas, compatible con una aneuploidía.",

        keyConcept:
            "24 + 23 = 47 cromosomas."
    },

    {
    id: 441,
    module: "premedicina",
    topic: "genetica",
    subtopic: "mutaciones",

    difficulty: "dificil",
    type: "razonamiento",

    question:
        "Una mutación ocurre en una célula somática de un individuo. ¿Cuál es una diferencia fundamental respecto de una mutación presente en la línea germinal?",

    options: [
        "Toda mutación somática modifica necesariamente todos los tejidos",
        "Una mutación somática siempre produce una enfermedad hereditaria",
        "Las mutaciones somáticas únicamente pueden ocurrir antes del nacimiento",
        "Una mutación somática generalmente no se transmite a la descendencia mediante los gametos"
    ],

    correctAnswer: 3,

    explanation:
        "Las mutaciones somáticas aparecen en células no germinales y pueden afectar a las células derivadas de ellas, pero normalmente no se transmiten a la descendencia a través de los gametos.",

    keyConcept:
        "Mutación somática → generalmente no heredable mediante los gametos."
   },


    {
        id: 442,
        module: "premedicina",
        topic: "genetica",
        subtopic: "mutacion-puntual",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe una sustitución de nucleótido?",

        options: [
            "El reemplazo de un nucleótido por otro en una secuencia",
            "La duplicación obligatoria de un cromosoma completo",
            "La eliminación de todos los genes de una célula",
            "La separación de cromátidas hermanas"
        ],

        correctAnswer: 0,

        explanation:
            "Una sustitución ocurre cuando un nucleótido de una secuencia es reemplazado por otro. Dependiendo de dónde ocurra y del cambio producido, sus efectos funcionales pueden ser distintos.",

        keyConcept:
            "Sustitución = un nucleótido es reemplazado por otro."
    },


    {
        id: 443,
        module: "premedicina",
        topic: "genetica",
        subtopic: "mutacion-silenciosa",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Una sustitución cambia un codón del ARN mensajero, pero el nuevo codón especifica el mismo aminoácido. ¿Cómo se clasifica este cambio en la región codificante?",

        options: [
            "Mutación silenciosa",
            "Mutación nonsense",
            "Frameshift",
            "Translocación"
        ],

        correctAnswer: 0,

        explanation:
            "Debido a la redundancia del código genético, diferentes codones pueden especificar el mismo aminoácido. Una sustitución que no cambia el aminoácido codificado se denomina silenciosa o sinónima.",

        keyConcept:
            "Mutación silenciosa → cambia el codón, pero no el aminoácido."
    },


    {
        id: 444,
        module: "premedicina",
        topic: "genetica",
        subtopic: "mutacion-missense",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Una sustitución provoca que un codón especifique un aminoácido diferente. ¿Cómo se denomina este tipo de cambio?",

        options: [
            "Mutación missense",
            "Mutación silenciosa",
            "No disyunción",
            "Monosomía"
        ],

        correctAnswer: 0,

        explanation:
            "Una mutación missense cambia un codón de forma que durante la traducción se incorpora un aminoácido diferente. Su efecto depende de la posición y de la importancia funcional del residuo afectado.",

        keyConcept:
            "Missense → sustitución que cambia el aminoácido codificado."
    },


    {
        id: 445,
        module: "premedicina",
        topic: "genetica",
        subtopic: "mutacion-nonsense",

        difficulty: "medio",
        type: "conceptual",

        question:
            "Una mutación convierte un codón que especificaba un aminoácido en un codón de terminación. ¿Cómo se denomina?",

        options: [
            "Mutación nonsense",
            "Mutación silenciosa",
            "Codominancia",
            "Transducción"
        ],

        correctAnswer: 0,

        explanation:
            "Una mutación nonsense genera prematuramente un codón de terminación dentro de una región codificante. Esto puede producir una proteína truncada o afectar la estabilidad del ARN mensajero.",

        keyConcept:
            "Nonsense → aparición prematura de un codón de terminación."
    },


    {
        id: 446,
        module: "premedicina",
        topic: "genetica",
        subtopic: "frameshift",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En una región codificante se inserta un solo nucleótido. ¿Por qué este cambio puede alterar numerosos aminoácidos posteriores?",

        options: [
            "Puede desplazar el marco de lectura de los codones",
            "Duplica automáticamente todos los cromosomas",
            "Convierte el ADN en proteína",
            "Impide necesariamente la transcripción de todos los genes"
        ],

        correctAnswer: 0,

        explanation:
            "Los codones se leen en grupos de tres nucleótidos. Una inserción de un número de bases que no sea múltiplo de tres puede desplazar el marco de lectura y modificar numerosos codones posteriores.",

        keyConcept:
            "Frameshift → desplazamiento del marco de lectura."
    },


    {
        id: 447,
        module: "premedicina",
        topic: "genetica",
        subtopic: "frameshift",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "¿Cuál de las siguientes alteraciones en una región codificante tiene mayor probabilidad de producir un desplazamiento del marco de lectura?",

        options: [
            "Deleción de un nucleótido",
            "Deleción exacta de tres nucleótidos",
            "Sustitución silenciosa",
            "Cambio de un aminoácido por otro sin alterar la longitud"
        ],

        correctAnswer: 0,

        explanation:
            "Eliminar un solo nucleótido modifica la agrupación de las bases en tripletes desde el sitio de la deleción. En cambio, eliminar exactamente tres nucleótidos puede retirar un codón completo sin desplazar necesariamente el marco posterior.",

        keyConcept:
            "Inserción/deleción no múltiplo de 3 → riesgo de frameshift."
    },


    {
        id: 448,
        module: "premedicina",
        topic: "genetica",
        subtopic: "efecto-mutaciones",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos mutaciones distintas afectan el mismo gen. Una no modifica la función de la proteína y otra elimina prácticamente su actividad. ¿Qué conclusión es correcta?",

        options: [
            "El efecto de una mutación depende de su naturaleza y localización, entre otros factores",
            "Todas las mutaciones producen exactamente el mismo efecto",
            "Toda mutación causa necesariamente enfermedad",
            "Las mutaciones solamente afectan el número de cromosomas"
        ],

        correctAnswer: 0,

        explanation:
            "Las consecuencias de una mutación dependen de factores como el sitio afectado, el tipo de cambio, la función de la región genética y su impacto sobre la expresión o el producto génico.",

        keyConcept:
            "Mutación no equivale automáticamente a pérdida de función o enfermedad."
    },


    {
        id: 449,
        module: "premedicina",
        topic: "genetica",
        subtopic: "mutagenos",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es un mutágeno?",

        options: [
            "Un agente capaz de aumentar la frecuencia de alteraciones en el material genético",
            "Una proteína que siempre repara el ADN",
            "Un cromosoma adicional",
            "Un alelo dominante"
        ],

        correctAnswer: 0,

        explanation:
            "Los mutágenos son agentes físicos, químicos o biológicos capaces de aumentar la frecuencia de daño o cambios genéticos respecto de las condiciones basales.",

        keyConcept:
            "Mutágeno → aumenta la probabilidad de alteraciones genéticas."
    },


    {
        id: 450,
        module: "premedicina",
        topic: "genetica",
        subtopic: "reparacion-adn",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué los mecanismos de reparación del ADN son importantes para la estabilidad genética?",

        options: [
            "Pueden reconocer y corregir determinados daños antes de que se conviertan en alteraciones permanentes",
            "Impiden absolutamente cualquier mutación posible",
            "Eliminan la necesidad de replicar el ADN",
            "Producen cromosomas adicionales cuando existe daño"
        ],

        correctAnswer: 0,

        explanation:
            "El ADN puede sufrir daños espontáneos o inducidos. Los sistemas de reparación corrigen muchos de estos cambios y disminuyen la probabilidad de que persistan como mutaciones después de la replicación.",

        keyConcept:
            "Reparación del ADN → preserva la integridad del genoma."
    },


    {
        id: 451,
        module: "premedicina",
        topic: "genetica",
        subtopic: "reparacion-adn",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una célula pierde funcionalidad en un mecanismo encargado de reparar determinado tipo de daño del ADN. ¿Qué consecuencia general puede esperarse?",

        options: [
            "Puede aumentar la acumulación de alteraciones genéticas",
            "El ADN se vuelve imposible de modificar por cualquier causa",
            "La célula se convierte necesariamente en un gameto",
            "Todos los genes comienzan a expresarse simultáneamente"
        ],

        correctAnswer: 0,

        explanation:
            "Si un sistema de reparación pierde eficacia, determinados daños pueden persistir y convertirse en mutaciones. Esto puede aumentar la inestabilidad genética, aunque las consecuencias dependen del mecanismo y de los genes afectados.",

        keyConcept:
            "Defecto de reparación → mayor riesgo de acumulación de mutaciones."
    },


    {
        id: 452,
        module: "premedicina",
        topic: "genetica",
        subtopic: "mutaciones-somaticas-germinales",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué diferencia general existe entre una mutación somática y una mutación de la línea germinal?",

        options: [
            "La germinal puede transmitirse a la descendencia si está presente en un gameto; la somática generalmente no",
            "Toda mutación somática se transmite a todos los descendientes",
            "Las mutaciones germinales solamente ocurren después del nacimiento",
            "No existe diferencia entre ellas"
        ],

        correctAnswer: 0,

        explanation:
            "Las mutaciones de la línea germinal pueden formar parte de gametos y transmitirse a la descendencia. Las mutaciones somáticas afectan células no germinales y normalmente permanecen restringidas al individuo.",

        keyConcept:
            "Germinal → potencialmente heredable; somática → generalmente no heredable."
    },


    {
        id: 453,
        module: "premedicina",
        topic: "genetica",
        subtopic: "delecion-cromosomica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué ocurre en una deleción cromosómica?",

        options: [
            "Se pierde un segmento de un cromosoma",
            "Se añade necesariamente un cromosoma completo",
            "Se intercambian siempre dos cromosomas completos",
            "Se duplican todos los genes del genoma"
        ],

        correctAnswer: 0,

        explanation:
            "Una deleción cromosómica implica la pérdida de un fragmento de un cromosoma. Dependiendo de su extensión y de los genes afectados, sus consecuencias pueden variar.",

        keyConcept:
            "Deleción cromosómica → pérdida de un segmento."
    },


    {
        id: 454,
        module: "premedicina",
        topic: "genetica",
        subtopic: "duplicacion-cromosomica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe una duplicación cromosómica?",

        options: [
            "La presencia de una copia adicional de un segmento cromosómico",
            "La pérdida de un cromosoma completo",
            "La sustitución de una sola base exclusivamente",
            "La separación normal de cromátidas"
        ],

        correctAnswer: 0,

        explanation:
            "Una duplicación genera una copia adicional de una región cromosómica. Esto puede modificar la dosis de los genes contenidos en el segmento afectado.",

        keyConcept:
            "Duplicación → copia adicional de una región cromosómica."
    },


    {
        id: 455,
        module: "premedicina",
        topic: "genetica",
        subtopic: "inversion-cromosomica",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué ocurre en una inversión cromosómica?",

        options: [
            "Un segmento cromosómico se reinserta con orientación invertida",
            "Todo el cromosoma desaparece",
            "Se añade siempre un cromosoma homólogo completo",
            "Una proteína se convierte en ADN"
        ],

        correctAnswer: 0,

        explanation:
            "En una inversión, un segmento del cromosoma se rompe y se reintegra con orientación opuesta. Puede ser balanceada respecto de la cantidad total de ADN, aunque puede tener consecuencias según los puntos de ruptura.",

        keyConcept:
            "Inversión → segmento cromosómico cambia de orientación."
    },


    {
        id: 456,
        module: "premedicina",
        topic: "genetica",
        subtopic: "translocacion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué describe una translocación cromosómica?",

        options: [
            "El desplazamiento de material cromosómico hacia otra localización, frecuentemente entre cromosomas no homólogos",
            "La sustitución de un nucleótido por otro",
            "La separación normal de cromátidas hermanas",
            "La producción de ARN mensajero"
        ],

        correctAnswer: 0,

        explanation:
            "Las translocaciones implican el desplazamiento de segmentos cromosómicos. En una translocación recíproca, por ejemplo, pueden intercambiarse fragmentos entre cromosomas no homólogos.",

        keyConcept:
            "Translocación → reubicación de material cromosómico."
    },


    {
        id: 457,
        module: "premedicina",
        topic: "genetica",
        subtopic: "alteraciones-balanceadas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una persona posee una translocación balanceada y no presenta manifestaciones clínicas importantes. ¿Por qué aun así puede existir relevancia reproductiva?",

        options: [
            "Durante la meiosis pueden generarse gametos con cantidades desequilibradas de material cromosómico",
            "Toda translocación balanceada elimina los gametos",
            "Una translocación balanceada siempre produce trisomía 21",
            "Los cromosomas dejan de participar en meiosis"
        ],

        correctAnswer: 0,

        explanation:
            "Una persona puede conservar una cantidad global equilibrada de material genético y presentar un fenotipo normal. Sin embargo, la segregación durante meiosis puede originar gametos con duplicaciones o deleciones de determinadas regiones.",

        keyConcept:
            "Alteración balanceada en progenitor → posible desequilibrio cromosómico en gametos."
    },


    {
    id: 458,
    module: "premedicina",
    topic: "genetica",
    subtopic: "meiosis",

    difficulty: "dificil",
    type: "razonamiento",

    question:
        "¿Qué consecuencia tiene la separación de los cromosomas homólogos durante la meiosis I?",

    options: [
        "Cada célula hija recibe ambos cromosomas de cada par homólogo",
        "Se reduce el número de juegos cromosómicos en las células resultantes",
        "Se duplica nuevamente el ADN antes de la meiosis II",
        "Las cromátidas hermanas se separan durante esa misma etapa"
    ],

    correctAnswer: 1,

    explanation:
        "Durante la meiosis I se separan los cromosomas homólogos. Como resultado, cada célula recibe un miembro de cada par, produciendo la reducción del número de juegos cromosómicos.",

    keyConcept:
        "Meiosis I → separación de homólogos y división reduccional."
    },


    {
        id: 459,
        module: "premedicina",
        topic: "genetica",
        subtopic: "meiosis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué se separa normalmente durante la meiosis I?",

        options: [
            "Los cromosomas homólogos",
            "Los aminoácidos de una proteína",
            "Los nucleótidos del ADN",
            "Los ribosomas"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la primera división meiótica se separan los miembros de cada par de cromosomas homólogos. Las cromátidas hermanas permanecen inicialmente asociadas.",

        keyConcept:
            "Meiosis I → separación de cromosomas homólogos."
    },


    {
        id: 460,
        module: "premedicina",
        topic: "genetica",
        subtopic: "meiosis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué se separa normalmente durante la meiosis II?",

        options: [
            "Las cromátidas hermanas",
            "Los cromosomas homólogos apareados",
            "Los genes de cada cromosoma",
            "Los nucleótidos de cada codón"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la meiosis II se separan las cromátidas hermanas, de manera semejante a la separación que ocurre durante la mitosis.",

        keyConcept:
            "Meiosis II → separación de cromátidas hermanas."
    },


    {
        id: 461,
        module: "premedicina",
        topic: "genetica",
        subtopic: "crossing-over",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es el crossing-over o entrecruzamiento?",

        options: [
            "Intercambio de segmentos entre cromátidas de cromosomas homólogos durante la meiosis",
            "Duplicación completa del genoma",
            "Separación de aminoácidos",
            "Producción de ARN a partir de ADN"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la meiosis, cromosomas homólogos pueden intercambiar segmentos entre cromátidas no hermanas. Este proceso genera nuevas combinaciones de alelos.",

        keyConcept:
            "Crossing-over → recombinación entre cromosomas homólogos."
    },


    {
        id: 462,
        module: "premedicina",
        topic: "genetica",
        subtopic: "recombinacion",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cómo contribuye el crossing-over a la variabilidad genética?",

        options: [
            "Genera nuevas combinaciones de alelos dentro de los cromosomas",
            "Hace que todos los gametos sean genéticamente idénticos",
            "Elimina todos los alelos recesivos",
            "Duplica necesariamente el número de cromosomas"
        ],

        correctAnswer: 0,

        explanation:
            "El intercambio de segmentos entre cromosomas homólogos produce cromátidas recombinantes con combinaciones de alelos distintas de las configuraciones parentales.",

        keyConcept:
            "Recombinación → nuevas combinaciones alélicas."
    },


    {
        id: 463,
        module: "premedicina",
        topic: "genetica",
        subtopic: "distribucion-independiente",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué contribuye a la distribución independiente de cromosomas durante la meiosis?",

        options: [
            "La orientación de los pares de cromosomas homólogos puede generar diferentes combinaciones en los gametos",
            "Todos los cromosomas maternos deben ir al mismo gameto",
            "Los cromosomas homólogos nunca se separan",
            "Cada gameto recibe ambos miembros de cada par"
        ],

        correctAnswer: 0,

        explanation:
            "La orientación de los pares homólogos durante la meiosis I permite diferentes combinaciones de cromosomas de origen materno y paterno en los gametos.",

        keyConcept:
            "Distribución independiente → variabilidad en combinaciones cromosómicas."
    },


    {
        id: 464,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ligamiento",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué significa que dos genes estén ligados?",

        options: [
            "Se encuentran en el mismo cromosoma y pueden heredarse juntos con mayor frecuencia de la esperada por distribución independiente",
            "Poseen necesariamente la misma secuencia",
            "Siempre producen el mismo fenotipo",
            "Están localizados en cromosomas diferentes"
        ],

        correctAnswer: 0,

        explanation:
            "Los genes localizados en un mismo cromosoma forman parte de un grupo de ligamiento. La probabilidad de separarlos mediante recombinación depende, entre otros factores, de la distancia entre ellos.",

        keyConcept:
            "Genes ligados → ubicados en el mismo cromosoma."
    },


    {
        id: 465,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ligamiento",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos genes se encuentran muy próximos entre sí en un mismo cromosoma. ¿Qué comportamiento general se espera?",

        options: [
            "Tienden a recombinarse con menor frecuencia que genes más separados",
            "Siempre se segregan como si estuvieran en cromosomas diferentes",
            "Nunca pueden heredarse juntos",
            "Su proximidad obliga a que tengan alelos idénticos"
        ],

        correctAnswer: 0,

        explanation:
            "Cuanto menor es la distancia entre dos loci, menor es la probabilidad de que ocurra un entrecruzamiento entre ellos. Por ello suelen heredarse juntos con mayor frecuencia.",

        keyConcept:
            "Menor distancia entre genes → menor frecuencia de recombinación."
    },


    {
        id: 466,
        module: "premedicina",
        topic: "genetica",
        subtopic: "mapa-genetico",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si el par de genes A-B presenta una frecuencia de recombinación mayor que el par A-C, ¿qué inferencia general es razonable?",

        options: [
            "A y B probablemente están más separados que A y C en el cromosoma",
            "A y B deben ser el mismo gen",
            "A y C necesariamente están en cromosomas distintos",
            "La frecuencia de recombinación no guarda ninguna relación con la distancia genética"
        ],

        correctAnswer: 0,

        explanation:
            "Dentro de los límites útiles del mapeo genético, una mayor frecuencia de recombinación suele indicar una mayor distancia entre loci, porque existe mayor oportunidad de que ocurra un crossing-over entre ellos.",

        keyConcept:
            "Mayor recombinación → generalmente mayor distancia genética."
    },


    {
        id: 467,
        module: "premedicina",
        topic: "genetica",
        subtopic: "variabilidad-genetica",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cuál de las siguientes combinaciones explica mejor por qué dos hermanos, salvo gemelos monocigóticos, pueden recibir combinaciones genéticas diferentes de los mismos padres?",

        options: [
            "Distribución independiente, recombinación y combinación aleatoria de gametos",
            "Todos los gametos de cada progenitor son idénticos",
            "La mitosis produce gametos genéticamente diferentes",
            "Cada hijo recibe exactamente los mismos cromosomas parentales"
        ],

        correctAnswer: 0,

        explanation:
            "La meiosis genera variabilidad mediante distribución cromosómica y recombinación. Además, la combinación de gametos durante la fecundación añade otra fuente de variación entre descendientes.",

        keyConcept:
            "Meiosis + fecundación → gran diversidad genética."
    },


    {
        id: 468,
        module: "premedicina",
        topic: "genetica",
        subtopic: "caso-mendeliano",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una condición autosómica recesiva tiene genotipo afectado aa. Dos padres heterocigotos tienen un hijo que se sabe que no está afectado. ¿Cuál es la probabilidad de que ese hijo no afectado sea portador?",

        options: [
            "2/3",
            "1/2",
            "1/4",
            "3/4"
        ],

        correctAnswer: 0,

        explanation:
            "En Aa × Aa las probabilidades iniciales son 1/4 AA, 1/2 Aa y 1/4 aa. Al saber que el hijo no está afectado se excluye aa. Entre los tres resultados no afectados equivalentes, dos corresponden a Aa, por lo que la probabilidad condicional de ser portador es 2/3.",

        keyConcept:
            "Aa × Aa + descendiente no afectado → P(portador) = 2/3."
    },


    {
        id: 469,
        module: "premedicina",
        topic: "genetica",
        subtopic: "caso-cromosomico",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una alteración genética afecta una región cromosómica que contiene numerosos genes. ¿Por qué puede producir efectos más amplios que una sustitución puntual localizada dentro de un solo gen?",

        options: [
            "Porque una alteración cromosómica extensa puede modificar simultáneamente la dosis o función de múltiples genes",
            "Porque toda sustitución puntual carece de consecuencias",
            "Porque los cromosomas no contienen genes",
            "Porque las alteraciones cromosómicas solamente modifican proteínas ya sintetizadas"
        ],

        correctAnswer: 0,

        explanation:
            "Una alteración cromosómica grande puede abarcar muchos genes y regiones reguladoras, modificando su dosis, posición o función. Una variante puntual suele afectar una región mucho más limitada, aunque también puede tener efectos importantes.",

        keyConcept:
            "Escala de la alteración genética influye en la amplitud potencial de sus efectos."
    },


    {
        id: 470,
        module: "premedicina",
        topic: "genetica",
        subtopic: "integracion-genetica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una pareja clínicamente sana tiene un hijo con una condición autosómica recesiva. Además, un hermano sano del hijo desea conocer su probabilidad de ser portador. ¿Qué razonamiento integra correctamente la información?",

        options: [
            "Los padres pueden ser Aa × Aa y, si el hermano se sabe no afectado, su probabilidad de ser portador es 2/3",
            "Los padres deben ser AA × AA y el hermano tiene probabilidad 0 de portar el alelo",
            "La condición recesiva implica que solamente uno de los padres aporta información genética",
            "Todo hermano sano de una persona afectada debe ser necesariamente AA"
        ],

        correctAnswer: 0,

        explanation:
            "Si dos padres sanos tienen un hijo aa bajo un modelo autosómico recesivo simple, ambos pueden ser portadores Aa. Para otro hijo de Aa × Aa, las posibilidades son AA, Aa, Aa y aa. Al conocer que no está afectado se excluye aa, quedando una probabilidad de 2/3 de ser Aa.",

        keyConcept:
            "Autosómica recesiva + probabilidad condicional → hermano sano de afectado: 2/3 de ser portador."
    },

      {
        id: 471,
        module: "premedicina",
        topic: "genetica",
        subtopic: "adn",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál es la función principal del ADN en las células?",

        options: [
            "Almacenar información genética utilizada para el funcionamiento y la reproducción celular",
            "Transportar oxígeno hacia los tejidos",
            "Producir ATP directamente en todos los procesos celulares",
            "Formar exclusivamente la membrana plasmática"
        ],

        correctAnswer: 0,

        explanation:
            "El ADN constituye el principal depósito de información genética celular. Sus secuencias contienen información que puede heredarse y utilizarse mediante procesos de expresión génica.",

        keyConcept:
            "ADN = almacenamiento de información genética."
    },


    {
        id: 472,
        module: "premedicina",
        topic: "genetica",
        subtopic: "replicacion-adn",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es el propósito fundamental de la replicación del ADN antes de una división celular?",

        options: [
            "Generar una copia del material genético para que pueda distribuirse a las células resultantes",
            "Convertir todo el ADN en ARN",
            "Reducir permanentemente el número de genes",
            "Sintetizar directamente proteínas"
        ],

        correctAnswer: 0,

        explanation:
            "La replicación permite duplicar el ADN antes de la división celular. Esto posibilita que las células resultantes reciban la información genética correspondiente.",

        keyConcept:
            "Replicación → duplicación del ADN antes de la división."
    },


    {
        id: 473,
        module: "premedicina",
        topic: "genetica",
        subtopic: "replicacion-adn",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Por qué se describe la replicación del ADN como semiconservativa?",

        options: [
            "Cada molécula resultante contiene una hebra parental y una hebra recién sintetizada",
            "Solamente se replica la mitad de cada cromosoma",
            "La mitad de los genes desaparece durante cada replicación",
            "Cada molécula nueva está formada únicamente por ARN"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la replicación, cada hebra parental sirve como molde para sintetizar una nueva hebra complementaria. Por ello, cada molécula hija conserva una hebra de la molécula original.",

        keyConcept:
            "Replicación semiconservativa → una hebra antigua + una nueva."
    },


    {
        id: 474,
        module: "premedicina",
        topic: "genetica",
        subtopic: "transcripcion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué ocurre durante la transcripción?",

        options: [
            "Se sintetiza ARN utilizando una secuencia de ADN como molde",
            "Se sintetiza ADN utilizando una proteína como molde",
            "Se ensamblan aminoácidos directamente sobre el ADN",
            "Se separan cromosomas homólogos"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la transcripción, la información de una región de ADN se utiliza como molde para producir una molécula de ARN. Este proceso constituye una etapa fundamental de la expresión de muchos genes.",

        keyConcept:
            "Transcripción → ADN a ARN."
    },


    {
        id: 475,
        module: "premedicina",
        topic: "genetica",
        subtopic: "arn-mensajero",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué función desempeña principalmente el ARN mensajero en la síntesis de proteínas?",

        options: [
            "Transporta la información codificante que puede ser interpretada por los ribosomas",
            "Duplica los cromosomas",
            "Almacena permanentemente todo el genoma",
            "Forma exclusivamente la membrana nuclear"
        ],

        correctAnswer: 0,

        explanation:
            "El ARN mensajero contiene una secuencia de codones derivada de la información genética. Los ribosomas utilizan esa información durante la síntesis de una cadena polipeptídica.",

        keyConcept:
            "ARNm → lleva información para la síntesis proteica."
    },


    {
        id: 476,
        module: "premedicina",
        topic: "genetica",
        subtopic: "traduccion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué ocurre durante la traducción?",

        options: [
            "La información del ARN mensajero se utiliza para sintetizar una cadena de aminoácidos",
            "El ADN se duplica",
            "Los cromosomas homólogos se separan",
            "El ARN se convierte nuevamente en cromosoma"
        ],

        correctAnswer: 0,

        explanation:
            "Durante la traducción, los ribosomas leen los codones del ARN mensajero y coordinan la incorporación de aminoácidos para formar un polipéptido.",

        keyConcept:
            "Traducción → ARNm a polipéptido."
    },


    {
    id: 477,
    module: "premedicina",
    topic: "genetica",
    subtopic: "codigo-genetico",

    difficulty: "medio",
    type: "conceptual",

    question:
        "¿Qué significa que el código genético sea degenerado?",

    options: [
        "Que un mismo codón codifica simultáneamente varios aminoácidos",
        "Que solamente existen codones para algunos aminoácidos",
        "Que varios codones diferentes pueden especificar el mismo aminoácido",
        "Que los codones dejan de funcionar después de una división celular"
    ],

    correctAnswer: 2,

    explanation:
        "El código genético es degenerado porque distintos codones pueden especificar el mismo aminoácido. Esto no significa que un codón determine varios aminoácidos diferentes.",

    keyConcept:
        "Degeneración del código → varios codones pueden codificar el mismo aminoácido."
},

    {
        id: 478,
        module: "premedicina",
        topic: "genetica",
        subtopic: "arn-transferencia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una función fundamental del ARN de transferencia durante la traducción?",

        options: [
            "Relacionar determinados codones con los aminoácidos correspondientes",
            "Duplicar cromosomas completos",
            "Eliminar intrones directamente del ADN",
            "Formar la envoltura nuclear"
        ],

        correctAnswer: 0,

        explanation:
            "El ARN de transferencia transporta aminoácidos y contiene un anticodón capaz de reconocer un codón compatible del ARN mensajero, contribuyendo a incorporar el aminoácido correspondiente.",

        keyConcept:
            "ARNt → conecta codones con aminoácidos."
    },


    {
        id: 479,
        module: "premedicina",
        topic: "genetica",
        subtopic: "ribosomas",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es la función principal de los ribosomas en la expresión génica?",

        options: [
            "Realizar la traducción del ARN mensajero y participar en la síntesis de proteínas",
            "Replicar todo el ADN nuclear",
            "Separar cromosomas durante la meiosis",
            "Almacenar permanentemente genes"
        ],

        correctAnswer: 0,

        explanation:
            "Los ribosomas son complejos de ARN ribosomal y proteínas que leen el ARN mensajero y catalizan etapas fundamentales de la síntesis de polipéptidos.",

        keyConcept:
            "Ribosoma → maquinaria de traducción."
    },


    {
        id: 480,
        module: "premedicina",
        topic: "genetica",
        subtopic: "flujo-informacion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "En una representación simplificada de la expresión de un gen codificante, ¿qué secuencia describe correctamente el flujo de información?",

        options: [
            "ADN → ARN → proteína",
            "Proteína → ADN → ARN",
            "ARN → proteína → ADN obligatoriamente",
            "Proteína → cromosoma → ADN"
        ],

        correctAnswer: 0,

        explanation:
            "En la expresión de genes codificantes, la información del ADN puede transcribirse a ARN mensajero y posteriormente utilizarse durante la traducción para sintetizar una proteína.",

        keyConcept:
            "Flujo básico de expresión génica → ADN → ARN → proteína."
    },


    {
        id: 481,
        module: "premedicina",
        topic: "genetica",
        subtopic: "expresion-genica",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos tipos celulares de una misma persona contienen esencialmente el mismo genoma, pero producen conjuntos diferentes de proteínas. ¿Cuál es una explicación fundamental?",

        options: [
            "Expresan diferentes conjuntos de genes",
            "Cada tipo celular posee necesariamente cromosomas completamente diferentes",
            "Uno de los tipos celulares carece de ADN",
            "Todos los genes se expresan por igual en todas las células"
        ],

        correctAnswer: 0,

        explanation:
            "La diferenciación celular depende en gran medida de patrones distintos de expresión génica. Aunque muchas células comparten prácticamente el mismo genoma, activan y regulan genes diferentes según su función.",

        keyConcept:
            "Mismo genoma no significa misma expresión génica."
    },


    {
        id: 482,
        module: "premedicina",
        topic: "genetica",
        subtopic: "regulacion-genica",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué significa regular la expresión de un gen?",

        options: [
            "Controlar cuándo, dónde o en qué cantidad se produce su producto funcional",
            "Cambiar necesariamente la secuencia del gen",
            "Eliminar el cromosoma donde se encuentra",
            "Duplicar todo el genoma"
        ],

        correctAnswer: 0,

        explanation:
            "La regulación génica controla la actividad de los genes. Puede modificar el momento, el lugar o la cantidad de ARN o proteína producida sin necesidad de cambiar la secuencia del ADN.",

        keyConcept:
            "Regulación génica → control de la actividad de los genes."
    },


    {
        id: 483,
        module: "premedicina",
        topic: "genetica",
        subtopic: "promotor",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué función general desempeña un promotor en la expresión génica?",

        options: [
            "Proporciona una región reguladora donde puede iniciarse y controlarse la transcripción",
            "Codifica necesariamente toda la proteína",
            "Transporta aminoácidos hacia el ribosoma",
            "Separa cromosomas homólogos"
        ],

        correctAnswer: 0,

        explanation:
            "Un promotor es una región de ADN asociada con el inicio de la transcripción. Allí interactúan componentes de la maquinaria transcripcional y factores reguladores.",

        keyConcept:
            "Promotor → región de ADN relacionada con el inicio de la transcripción."
    },


    {
        id: 484,
        module: "premedicina",
        topic: "genetica",
        subtopic: "splicing",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "Durante el procesamiento de determinados ARN precursores eucariotas, ¿qué ocurre generalmente con los intrones?",

        options: [
            "Se eliminan durante el procesamiento del ARN",
            "Se traducen necesariamente como proteínas independientes",
            "Se convierten en cromosomas",
            "Se duplican durante la meiosis"
        ],

        correctAnswer: 0,

        explanation:
            "En muchos genes eucariotas, el transcrito precursor contiene intrones y exones. Durante el splicing se eliminan los intrones y se unen las regiones que permanecerán en el ARN maduro.",

        keyConcept:
            "Splicing → eliminación de intrones y unión de exones."
    },


    {
        id: 485,
        module: "premedicina",
        topic: "genetica",
        subtopic: "splicing-alternativo",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cómo puede el splicing alternativo aumentar la diversidad de productos derivados de un gen?",

        options: [
            "Permite combinar exones de distintas maneras para generar diferentes ARN maduros",
            "Duplica necesariamente el cromosoma completo",
            "Transforma proteínas en ADN",
            "Elimina todos los exones del gen"
        ],

        correctAnswer: 0,

        explanation:
            "El splicing alternativo permite seleccionar diferentes combinaciones de exones de un mismo transcrito precursor. Esto puede generar distintos ARN y productos proteicos a partir de un mismo gen.",

        keyConcept:
            "Splicing alternativo → un gen puede originar diferentes productos."
    },


    {
        id: 486,
        module: "premedicina",
        topic: "genetica",
        subtopic: "epigenetica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué estudia principalmente la epigenética?",

        options: [
            "Cambios en la regulación o actividad génica que pueden persistir sin modificar la secuencia de ADN",
            "Únicamente cambios en el número de cromosomas",
            "La traducción de todos los ARN celulares",
            "Exclusivamente mutaciones puntuales"
        ],

        correctAnswer: 0,

        explanation:
            "La epigenética estudia mecanismos que modifican estados de expresión génica sin alterar necesariamente la secuencia de nucleótidos del ADN. Algunos estados epigenéticos pueden mantenerse durante divisiones celulares.",

        keyConcept:
            "Epigenética → regulación heredable celularmente sin cambiar necesariamente la secuencia del ADN."
    },


    {
        id: 487,
        module: "premedicina",
        topic: "genetica",
        subtopic: "metilacion-adn",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En determinadas regiones reguladoras, un aumento de la metilación del ADN se asocia con disminución de la expresión de un gen. ¿Qué demuestra este fenómeno?",

        options: [
            "La actividad génica puede modificarse sin cambiar necesariamente la secuencia de nucleótidos",
            "La metilación siempre elimina físicamente el gen",
            "Toda regulación génica requiere una mutación",
            "El ADN metilado deja de formar parte del cromosoma"
        ],

        correctAnswer: 0,

        explanation:
            "Las modificaciones epigenéticas pueden influir en la accesibilidad y actividad de regiones del genoma. Esto permite cambiar patrones de expresión sin modificar necesariamente la secuencia genética.",

        keyConcept:
            "Regulación epigenética ≠ mutación de la secuencia."
    },


    {
        id: 488,
        module: "premedicina",
        topic: "genetica",
        subtopic: "herencia-mitocondrial",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿De qué progenitor procede normalmente la mayor parte del ADN mitocondrial de una persona?",

        options: [
            "De la madre",
            "Del padre",
            "La mitad de cada progenitor",
            "De los abuelos paternos exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "En humanos, las mitocondrias del cigoto proceden principalmente del ovocito. Por ello, el ADN mitocondrial presenta un patrón de herencia predominantemente materno.",

        keyConcept:
            "ADN mitocondrial humano → herencia materna."
    },


    {
        id: 489,
        module: "premedicina",
        topic: "genetica",
        subtopic: "herencia-mitocondrial",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En un modelo simplificado de herencia mitocondrial, un padre posee una variante en su ADN mitocondrial. ¿Qué patrón de transmisión se espera hacia sus hijos?",

        options: [
            "Generalmente no transmite su ADN mitocondrial a la descendencia",
            "Lo transmite a todos sus hijos varones",
            "Lo transmite a todas sus hijas",
            "Cada hijo recibe exactamente la mitad de su ADN mitocondrial del padre"
        ],

        correctAnswer: 0,

        explanation:
            "La herencia mitocondrial humana es predominantemente materna porque las mitocondrias del cigoto proceden principalmente del ovocito. Por ello, un padre normalmente no transmite sus variantes mitocondriales a la descendencia.",

        keyConcept:
            "Herencia mitocondrial → transmisión predominantemente materna."
    },


    {
        id: 490,
        module: "premedicina",
        topic: "genetica",
        subtopic: "heteroplasmia",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué significa heteroplasmia mitocondrial?",

        options: [
            "La coexistencia de diferentes variantes de ADN mitocondrial dentro de una célula o individuo",
            "La presencia de tres cromosomas 21",
            "La pérdida completa de todas las mitocondrias",
            "La existencia de dos alelos nucleares idénticos"
        ],

        correctAnswer: 0,

        explanation:
            "La heteroplasmia describe la coexistencia de distintas poblaciones de ADN mitocondrial. La proporción de determinadas variantes puede influir en la expresión de algunos trastornos mitocondriales.",

        keyConcept:
            "Heteroplasmia → mezcla de variantes de ADN mitocondrial."
    },


    {
        id: 491,
        module: "premedicina",
        topic: "genetica",
        subtopic: "herencia-multifactorial",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza a una característica multifactorial?",

        options: [
            "Resulta de la interacción de múltiples factores genéticos y ambientales",
            "Depende necesariamente de un único alelo dominante",
            "Solamente puede heredarse por el cromosoma Y",
            "No posee ningún componente genético"
        ],

        correctAnswer: 0,

        explanation:
            "Las características multifactoriales dependen de la contribución conjunta de múltiples variantes genéticas y factores ambientales. Por ello no suelen seguir proporciones mendelianas simples.",

        keyConcept:
            "Multifactorial → múltiples genes + ambiente."
    },


    {
        id: 492,
        module: "premedicina",
        topic: "genetica",
        subtopic: "herencia-poligenica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué significa que una característica sea poligénica?",

        options: [
            "Que múltiples genes contribuyen a su variación",
            "Que solamente existe un gen en todo el organismo",
            "Que siempre está ligada al cromosoma X",
            "Que no puede estar influida por el ambiente"
        ],

        correctAnswer: 0,

        explanation:
            "Una característica poligénica recibe contribuciones de múltiples loci genéticos. La combinación de estos efectos puede generar una amplia variación fenotípica.",

        keyConcept:
            "Poligénico → múltiples genes contribuyen al fenotipo."
    },


    {
        id: 493,
        module: "premedicina",
        topic: "genetica",
        subtopic: "gen-ambiente",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos personas con predisposición genética semejante desarrollan fenotipos diferentes después de exposiciones ambientales distintas. ¿Qué principio ilustra mejor esta situación?",

        options: [
            "Interacción entre genética y ambiente",
            "No disyunción obligatoria",
            "Dominancia completa exclusivamente",
            "Ausencia de influencia genética"
        ],

        correctAnswer: 0,

        explanation:
            "El fenotipo puede resultar de la interacción entre variantes genéticas y factores ambientales. Una predisposición genética no determina necesariamente un resultado idéntico en todas las personas.",

        keyConcept:
            "Fenotipo = interacción entre componentes genéticos y ambientales."
    },


    {
        id: 494,
        module: "premedicina",
        topic: "genetica",
        subtopic: "pedigree",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una característica aparece en todas las generaciones observadas, afecta a hombres y mujeres y una persona afectada suele tener al menos un progenitor afectado. ¿Qué patrón constituye una hipótesis razonable?",

        options: [
            "Autosómico dominante",
            "Autosómico recesivo necesariamente",
            "Ligado al Y necesariamente",
            "Mitocondrial exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "Un patrón vertical, presente en generaciones consecutivas y en ambos sexos, es compatible con herencia autosómica dominante. El análisis completo del pedigree y otros factores sigue siendo necesario.",

        keyConcept:
            "Patrón vertical + ambos sexos → considerar autosómica dominante."
    },


    {
        id: 495,
        module: "premedicina",
        topic: "genetica",
        subtopic: "pedigree",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una mujer presenta una variante mitocondrial y todos sus hijos pueden recibir mitocondrias procedentes de ella, mientras que un varón con la misma variante normalmente no la transmite. ¿Qué patrón representa?",

        options: [
            "Herencia mitocondrial",
            "Herencia ligada al Y",
            "Autosómica dominante",
            "Codominancia"
        ],

        correctAnswer: 0,

        explanation:
            "El ADN mitocondrial humano se transmite predominantemente a través del ovocito. Por ello, las variantes mitocondriales presentan un patrón de transmisión materna.",

        keyConcept:
            "Madre → puede transmitir ADN mitocondrial; padre → normalmente no."
    },


    {
        id: 496,
        module: "premedicina",
        topic: "genetica",
        subtopic: "variacion-genetica",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una variante genética se encuentra con frecuencia en una población y no produce necesariamente enfermedad. ¿Qué conclusión es más adecuada?",

        options: [
            "La presencia de una variante genética no implica automáticamente que sea patogénica",
            "Toda diferencia de secuencia produce enfermedad",
            "Toda variante frecuente es necesariamente letal",
            "Las personas sanas poseen secuencias genéticas idénticas"
        ],

        correctAnswer: 0,

        explanation:
            "Existe una gran cantidad de variación genética entre individuos. Muchas variantes son benignas o tienen efectos pequeños, por lo que identificar una diferencia de secuencia no demuestra por sí sola causalidad patológica.",

        keyConcept:
            "Variante genética ≠ variante patogénica."
    },


    {
        id: 497,
        module: "premedicina",
        topic: "genetica",
        subtopic: "genotipo-fenotipo",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Dos personas poseen la misma variante asociada a una característica genética, pero una presenta manifestaciones intensas y la otra leves. ¿Qué concepto explica directamente la diferencia en intensidad?",

        options: [
            "Expresividad variable",
            "Penetrancia completa",
            "No disyunción",
            "Transcripción inversa"
        ],

        correctAnswer: 0,

        explanation:
            "La expresividad se refiere al grado con el que un genotipo se manifiesta. Si dos individuos expresan la característica pero con diferente intensidad, existe expresividad variable.",

        keyConcept:
            "Expresividad variable → mismo genotipo, diferente intensidad fenotípica."
    },


    {
        id: 498,
        module: "premedicina",
        topic: "genetica",
        subtopic: "genotipo-fenotipo",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Varias personas poseen una variante genética dominante, pero algunas no manifiestan el fenotipo asociado. ¿Qué concepto explica mejor esta observación?",

        options: [
            "Penetrancia incompleta",
            "Codominancia",
            "Trisomía",
            "Ligamiento completo"
        ],

        correctAnswer: 0,

        explanation:
            "Existe penetrancia incompleta cuando no todas las personas que poseen un genotipo asociado manifiestan el fenotipo esperado. Esto puede modificar la apariencia de un patrón hereditario dentro de una familia.",

        keyConcept:
            "Penetrancia incompleta → algunas personas con el genotipo no expresan el fenotipo."
    },


    {
        id: 499,
        module: "premedicina",
        topic: "genetica",
        subtopic: "integracion-molecular",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una mutación reduce considerablemente la actividad del promotor de un gen, pero no modifica la secuencia que codifica la proteína. ¿Cuál es una consecuencia posible?",

        options: [
            "Puede disminuir la cantidad de ARN y, en consecuencia, la cantidad de proteína producida",
            "La proteína necesariamente cambia todos sus aminoácidos",
            "El cromosoma desaparece",
            "Se produce obligatoriamente una trisomía"
        ],

        correctAnswer: 0,

        explanation:
            "Una variante reguladora puede alterar cuánto se transcribe un gen sin modificar directamente la secuencia codificante. Si disminuye la actividad del promotor, puede reducirse la cantidad de ARN mensajero y del producto proteico.",

        keyConcept:
            "Mutación reguladora → puede cambiar cantidad de producto sin cambiar su secuencia."
    },


    {
        id: 500,
        module: "premedicina",
        topic: "genetica",
        subtopic: "integracion-genetica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Una persona posee una variante genética, pero el efecto clínico depende de su expresión, del ambiente y de otros genes. ¿Qué conclusión integra mejor los principios de genética humana?",

        options: [
            "La relación entre genotipo y fenotipo puede depender de múltiples mecanismos y no siempre es determinista",
            "Un genotipo produce siempre exactamente el mismo fenotipo en todas las personas",
            "El ambiente nunca modifica características biológicas",
            "Todas las características humanas siguen herencia mendeliana simple"
        ],

        correctAnswer: 0,

        explanation:
            "La relación genotipo-fenotipo puede estar influida por penetrancia, expresividad, regulación génica, variantes en otros genes y factores ambientales. Por ello, muchas características humanas no pueden explicarse mediante una relación genética simple y determinista.",

        keyConcept:
            "Genotipo influye en el fenotipo, pero su expresión puede depender de múltiples factores."
    },

    {
        id: 501,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "poblacion-muestra",

        difficulty: "facil",
        type: "conceptual",

        question:
            "En un estudio científico, ¿qué se entiende por población?",

        options: [
            "El conjunto completo de individuos o elementos sobre los que se desea obtener información",
            "Únicamente las personas que aceptaron participar",
            "El resultado promedio obtenido en el estudio",
            "Una variable medida en un solo individuo"
        ],

        correctAnswer: 0,

        explanation:
            "La población corresponde al conjunto total de individuos, elementos o unidades sobre los cuales se desea estudiar una característica. Una muestra es un subconjunto de esa población.",

        keyConcept:
            "Población = conjunto total de interés; muestra = subconjunto estudiado."
    },


    {
        id: 502,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "poblacion-muestra",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un investigador desea conocer la presión arterial de todos los estudiantes de una universidad, pero selecciona 300 estudiantes para realizar las mediciones. ¿Qué representan esos 300 estudiantes?",

        options: [
            "La población completa",
            "La muestra",
            "Una variable dependiente",
            "La prevalencia"
        ],

        correctAnswer: 1,

        explanation:
            "La población está formada por todos los estudiantes sobre quienes se desea obtener información. Los 300 estudiantes seleccionados constituyen una muestra de esa población.",

        keyConcept:
            "Muestra = subconjunto de la población utilizado para realizar el estudio."
    },


    {
        id: 503,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "variables",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes variables es cuantitativa?",

        options: [
            "Grupo sanguíneo",
            "Estado civil",
            "Frecuencia cardiaca en latidos por minuto",
            "Tipo de tratamiento recibido"
        ],

        correctAnswer: 2,

        explanation:
            "Una variable cuantitativa expresa una cantidad numérica sobre la cual pueden realizarse operaciones matemáticas con significado. La frecuencia cardiaca puede medirse numéricamente en latidos por minuto.",

        keyConcept:
            "Variable cuantitativa → representa cantidades numéricas medibles."
    },


    {
        id: 504,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "variables",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes es una variable cualitativa?",

        options: [
            "Temperatura corporal",
            "Peso corporal",
            "Concentración de glucosa",
            "Grupo sanguíneo"
        ],

        correctAnswer: 3,

        explanation:
            "Las variables cualitativas representan categorías o cualidades. El grupo sanguíneo clasifica a las personas en categorías como A, B, AB u O, mientras que las demás opciones son mediciones numéricas.",

        keyConcept:
            "Variable cualitativa → clasifica mediante categorías."
    },


    {
        id: 505,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "media",

        difficulty: "facil",
        type: "aplicacion",

        question:
            "Las edades de cinco pacientes son 20, 22, 24, 26 y 28 años. ¿Cuál es la media aritmética?",

        options: [
            "22 años",
            "23 años",
            "24 años",
            "25 años"
        ],

        correctAnswer: 2,

        explanation:
            "La media se obtiene sumando todos los valores y dividiendo entre el número de observaciones: (20 + 22 + 24 + 26 + 28) / 5 = 120 / 5 = 24.",

        keyConcept:
            "Media = suma de los valores / número de observaciones."
    },


    {
        id: 506,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "mediana",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Los tiempos de espera de cinco pacientes fueron 5, 7, 8, 10 y 35 minutos. ¿Cuál es la mediana?",

        options: [
            "7 minutos",
            "8 minutos",
            "10 minutos",
            "13 minutos"
        ],

        correctAnswer: 1,

        explanation:
            "Al ordenar cinco observaciones, la mediana corresponde al valor situado en la posición central. En 5, 7, 8, 10 y 35, el tercer valor es 8.",

        keyConcept:
            "Mediana = valor central de los datos ordenados."
    },


    {
        id: 507,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "media-mediana",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En un conjunto de datos aparece un valor extremadamente alto respecto del resto. ¿Qué medida de tendencia central suele ser menos afectada por ese valor extremo?",

        options: [
            "Media",
            "Varianza",
            "Mediana",
            "Rango"
        ],

        correctAnswer: 2,

        explanation:
            "La mediana depende de la posición de los datos ordenados y no directamente de la magnitud de todos los valores. Por ello suele ser más resistente a valores extremos que la media.",

        keyConcept:
            "Mediana → medida robusta frente a valores extremos."
    },


    {
        id: 508,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "moda",

        difficulty: "facil",
        type: "conceptual",

        question:
            "¿Qué representa la moda de un conjunto de datos?",

        options: [
            "El valor más frecuente",
            "La diferencia entre máximo y mínimo",
            "El promedio de todos los valores",
            "El valor situado siempre exactamente en la mitad"
        ],

        correctAnswer: 0,

        explanation:
            "La moda es el valor o categoría que aparece con mayor frecuencia en un conjunto de observaciones. Puede existir más de una moda o incluso no existir una moda única.",

        keyConcept:
            "Moda = valor o categoría de mayor frecuencia."
    },


    {
        id: 509,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "rango",

        difficulty: "facil",
        type: "aplicacion",

        question:
            "En una muestra, la presión sistólica mínima es 100 mmHg y la máxima 160 mmHg. ¿Cuál es el rango?",

        options: [
            "50 mmHg",
            "60 mmHg",
            "130 mmHg",
            "260 mmHg"
        ],

        correctAnswer: 1,

        explanation:
            "El rango se calcula restando el valor mínimo al máximo. En este caso: 160 - 100 = 60 mmHg.",

        keyConcept:
            "Rango = máximo - mínimo."
    },


    {
        id: 510,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "desviacion-estandar",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué información proporciona principalmente la desviación estándar?",

        options: [
            "La cantidad de participantes del estudio",
            "La dispersión de los valores alrededor de la media",
            "El valor más frecuente",
            "La causa de una enfermedad"
        ],

        correctAnswer: 1,

        explanation:
            "La desviación estándar es una medida de dispersión. Indica qué tan separados tienden a encontrarse los valores respecto de la media del conjunto.",

        keyConcept:
            "Desviación estándar → dispersión alrededor de la media."
    },


    {
        id: 511,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "dispersion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Dos grupos tienen la misma media de presión arterial, pero el grupo A presenta una desviación estándar mucho mayor que el grupo B. ¿Qué significa?",

        options: [
            "El grupo A tiene necesariamente más participantes",
            "El grupo B tiene una media mayor",
            "Los valores del grupo A presentan mayor dispersión",
            "Los dos grupos tienen distribuciones idénticas"
        ],

        correctAnswer: 2,

        explanation:
            "Si las medias son iguales pero una desviación estándar es mayor, los datos de ese grupo se encuentran, en términos generales, más dispersos alrededor de su media.",

        keyConcept:
            "Mayor desviación estándar → mayor dispersión."
    },


    {
        id: 512,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "proporcion",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "En un grupo de 200 personas, 50 presentan una determinada característica. ¿Qué proporción del grupo presenta esa característica?",

        options: [
            "10 %",
            "20 %",
            "25 %",
            "40 %"
        ],

        correctAnswer: 2,

        explanation:
            "La proporción se calcula dividiendo el número de personas con la característica entre el total: 50 / 200 = 0.25, equivalente a 25 %.",

        keyConcept:
            "Proporción = parte / total."
    },


    {
        id: 513,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "prevalencia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué mide la prevalencia de una enfermedad?",

        options: [
            "La proporción de una población que presenta la enfermedad en un momento o periodo determinado",
            "Solamente las muertes producidas por la enfermedad",
            "Exclusivamente los casos nuevos aparecidos en una hora",
            "La sensibilidad de una prueba diagnóstica"
        ],

        correctAnswer: 0,

        explanation:
            "La prevalencia cuantifica la proporción de individuos de una población que presentan una condición en un momento específico o durante un periodo definido.",

        keyConcept:
            "Prevalencia → casos existentes respecto de la población."
    },


    {
        id: 514,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "incidencia",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué diferencia fundamentalmente a la incidencia de la prevalencia?",

        options: [
            "La incidencia considera únicamente personas fallecidas",
            "La incidencia se centra en la aparición de casos nuevos",
            "La prevalencia siempre es una medida de mortalidad",
            "No existe diferencia entre ambas"
        ],

        correctAnswer: 1,

        explanation:
            "La incidencia estudia la aparición de casos nuevos en una población susceptible durante un intervalo determinado. La prevalencia considera la presencia de casos existentes.",

        keyConcept:
            "Incidencia → casos nuevos; prevalencia → casos existentes."
    },


    {
        id: 515,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "incidencia",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Al inicio de un seguimiento, 1,000 personas están libres de una enfermedad. Durante el periodo estudiado aparecen 50 casos nuevos. En una aproximación simple, ¿qué proporción desarrolló la enfermedad?",

        options: [
            "2 %",
            "5 %",
            "10 %",
            "20 %"
        ],

        correctAnswer: 1,

        explanation:
            "Se divide el número de casos nuevos entre las personas inicialmente en riesgo: 50 / 1000 = 0.05, equivalente a 5 %.",

        keyConcept:
            "Incidencia acumulada simple = casos nuevos / población inicialmente en riesgo."
    },


    {
        id: 516,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "sensibilidad",

        difficulty: "medio",
        type: "conceptual",

        question:
            "La sensibilidad de una prueba diagnóstica representa su capacidad para:",

        options: [
            "Identificar correctamente a las personas que realmente tienen la enfermedad",
            "Identificar correctamente únicamente a quienes no tienen la enfermedad",
            "Determinar la prevalencia sin estudiar una población",
            "Eliminar los falsos positivos de cualquier prueba"
        ],

        correctAnswer: 0,

        explanation:
            "La sensibilidad corresponde a la proporción de personas con la enfermedad que son correctamente identificadas como positivas por la prueba.",

        keyConcept:
            "Sensibilidad = verdaderos positivos / personas realmente enfermas."
    },


    {
        id: 517,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "especificidad",

        difficulty: "medio",
        type: "conceptual",

        question:
            "La especificidad de una prueba diagnóstica representa su capacidad para:",

        options: [
            "Detectar todos los casos nuevos",
            "Identificar correctamente a las personas que no tienen la enfermedad",
            "Calcular la media de una población",
            "Determinar la gravedad clínica"
        ],

        correctAnswer: 1,

        explanation:
            "La especificidad corresponde a la proporción de personas sin la enfermedad que son correctamente clasificadas como negativas por la prueba.",

        keyConcept:
            "Especificidad = verdaderos negativos / personas realmente no enfermas."
    },


    {
        id: 518,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "falsos-negativos",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Si aumenta la sensibilidad de una prueba manteniendo comparables las demás condiciones, ¿qué tipo de error se busca reducir especialmente?",

        options: [
            "Falsos positivos",
            "Falsos negativos",
            "Verdaderos positivos",
            "Verdaderos negativos"
        ],

        correctAnswer: 1,

        explanation:
            "Una prueba muy sensible identifica una alta proporción de las personas realmente enfermas. Por ello, su objetivo es reducir especialmente la cantidad de casos enfermos clasificados incorrectamente como negativos.",

        keyConcept:
            "Alta sensibilidad → menos falsos negativos."
    },


    {
        id: 519,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "falsos-positivos",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una prueba con especificidad muy alta resulta especialmente útil para reducir:",

        options: [
            "Los verdaderos negativos",
            "Los falsos negativos",
            "Los falsos positivos",
            "La prevalencia"
        ],

        correctAnswer: 2,

        explanation:
            "La especificidad mide qué tan bien una prueba reconoce a quienes no presentan la enfermedad. Una especificidad elevada disminuye la proporción de personas sanas clasificadas erróneamente como positivas.",

        keyConcept:
            "Alta especificidad → menos falsos positivos."
    },


    {
    id: 520,
    module: "razonamiento",
    topic: "bioestadistica",
    subtopic: "valor-predictivo-positivo",

    difficulty: "dificil",
    type: "aplicacion",

    question:
        "En una población se obtienen 60 resultados positivos en una prueba diagnóstica. De ellos, 45 corresponden a personas que realmente tienen la enfermedad. ¿Cuál es el valor predictivo positivo?",

    options: [
        "25 %",
        "60 %",
        "75 %",
        "80 %"
    ],

    correctAnswer: 2,

    explanation:
        "El valor predictivo positivo es la proporción de resultados positivos que corresponden realmente a personas enfermas. Se calcula como 45 / 60 = 0.75, equivalente a 75 %.",

    keyConcept:
        "VPP = verdaderos positivos / total de resultados positivos."
},

    {
        id: 521,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "valor-predictivo-negativo",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué expresa el valor predictivo negativo?",

        options: [
            "La probabilidad de estar enfermo después de un resultado positivo",
            "La probabilidad de no presentar la enfermedad dado un resultado negativo",
            "La proporción de positivos entre toda la población",
            "La incidencia acumulada"
        ],

        correctAnswer: 1,

        explanation:
            "El valor predictivo negativo expresa qué proporción de quienes obtienen un resultado negativo realmente no presenta la enfermedad.",

        keyConcept:
            "VPN = probabilidad de no enfermedad dado un resultado negativo."
    },


    {
        id: 522,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "prevalencia-pruebas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una misma prueba se utiliza en dos poblaciones y la enfermedad es mucho más frecuente en una de ellas. Si sensibilidad y especificidad permanecen constantes, ¿qué medida puede cambiar debido a esa diferencia de prevalencia?",

        options: [
            "La definición de verdadero positivo",
            "El valor predictivo positivo",
            "El número de opciones de la prueba",
            "La definición de sensibilidad"
        ],

        correctAnswer: 1,

        explanation:
            "Los valores predictivos dependen de la prevalencia o probabilidad previa de enfermedad en la población evaluada. Cuando la enfermedad es más frecuente, un resultado positivo tiende a tener mayor valor predictivo positivo, manteniendo constantes otros factores.",

        keyConcept:
            "Valores predictivos dependen de la prevalencia."
    },


    {
        id: 523,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "probabilidad",

        difficulty: "facil",
        type: "aplicacion",

        question:
            "Si un evento tiene una probabilidad de 0.20 de ocurrir, ¿a qué porcentaje equivale?",

        options: [
            "2 %",
            "20 %",
            "50 %",
            "80 %"
        ],

        correctAnswer: 1,

        explanation:
            "Para convertir una probabilidad decimal a porcentaje se multiplica por 100. Así, 0.20 × 100 = 20 %.",

        keyConcept:
            "Probabilidad 0.20 = 20 %."
    },


    {
        id: 524,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "probabilidad-complementaria",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "La probabilidad de que ocurra un evento es 0.30. ¿Cuál es la probabilidad de que no ocurra?",

        options: [
            "0.30",
            "0.40",
            "0.70",
            "1.30"
        ],

        correctAnswer: 2,

        explanation:
            "La probabilidad de un evento y la de su complemento suman 1. Por tanto, P(no evento) = 1 - 0.30 = 0.70.",

        keyConcept:
            "P(no A) = 1 - P(A)."
    },


    {
        id: 525,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "riesgo-relativo",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "En términos generales, ¿qué compara un riesgo relativo?",

        options: [
            "La media y la mediana de un mismo grupo",
            "El riesgo de un evento entre un grupo expuesto y un grupo de referencia",
            "La sensibilidad con la especificidad",
            "El número de genes entre dos personas"
        ],

        correctAnswer: 1,

        explanation:
            "El riesgo relativo compara la probabilidad o riesgo de un evento en un grupo expuesto con el riesgo observado en un grupo no expuesto o de referencia.",

        keyConcept:
            "RR = riesgo en expuestos / riesgo en grupo de referencia."
    },


    {
        id: 526,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "riesgo-relativo",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un estudio obtiene un riesgo relativo de 1 para una determinada exposición y un desenlace. ¿Qué significa este resultado de forma aislada?",

        options: [
            "El riesgo observado es igual en los dos grupos comparados",
            "La exposición duplica el riesgo",
            "La exposición elimina completamente el riesgo",
            "El desenlace ocurre en el 100 % de los participantes"
        ],

        correctAnswer: 0,

        explanation:
            "Un riesgo relativo de 1 indica que el riesgo del desenlace es igual en el grupo expuesto y en el grupo de referencia. Para evaluar precisión y significancia deben considerarse además otras medidas, como intervalos de confianza.",

        keyConcept:
            "RR = 1 → mismo riesgo en los grupos comparados."
    },


    {
        id: 527,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "correlacion",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Un estudio encuentra una correlación entre dos variables. ¿Qué conclusión NO puede establecerse únicamente a partir de esa correlación?",

        options: [
            "Que existe una asociación estadística entre las variables",
            "Que una de las variables necesariamente causa los cambios de la otra",
            "Que puede estudiarse la dirección de su asociación",
            "Que sería razonable investigar posibles explicaciones adicionales"
        ],

        correctAnswer: 1,

        explanation:
            "Una correlación muestra asociación, pero no demuestra por sí sola causalidad. Pueden existir factores de confusión, causalidad inversa u otras explicaciones.",

        keyConcept:
            "Correlación no implica causalidad."
    },


    {
        id: 528,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "sesgo",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué caracteriza a un sesgo en un estudio?",

        options: [
            "Una desviación sistemática que puede afectar la validez de los resultados",
            "Cualquier diferencia numérica entre dos participantes",
            "Únicamente un error de cálculo aritmético",
            "La variabilidad aleatoria que desaparece siempre al duplicar una medición"
        ],

        correctAnswer: 0,

        explanation:
            "El sesgo es un error sistemático relacionado con el diseño, selección, medición, análisis u otros componentes del estudio que puede desplazar los resultados respecto de la realidad.",

        keyConcept:
            "Sesgo = error sistemático."
    },


    {
        id: 529,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "confusion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un estudio observa una asociación entre una exposición y una enfermedad, pero una tercera variable está relacionada tanto con la exposición como con el desenlace y explica parte de la asociación. ¿Qué fenómeno debe considerarse?",

        options: [
            "Mutación",
            "Confusión",
            "Codominancia",
            "No disyunción"
        ],

        correctAnswer: 1,

        explanation:
            "Un factor de confusión puede distorsionar la asociación observada cuando está relacionado con la exposición y con el desenlace. Su efecto debe considerarse mediante el diseño o el análisis del estudio.",

        keyConcept:
            "Confusor → tercera variable que puede distorsionar una asociación."
    },


    {
        id: 530,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "interpretacion-datos",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un estudio encuentra una asociación estadística entre una exposición y una enfermedad. ¿Cuál es la interpretación científicamente más adecuada antes de afirmar causalidad?",

        options: [
            "La asociación demuestra automáticamente que la exposición causa la enfermedad",
            "Debe evaluarse el diseño, posibles sesgos, confusión, temporalidad y otras explicaciones",
            "Toda asociación estadística carece de utilidad",
            "Si existe asociación, no es necesario reproducir los resultados"
        ],

        correctAnswer: 1,

        explanation:
            "Una asociación constituye evidencia que debe interpretarse dentro del diseño del estudio. La inferencia causal requiere considerar temporalidad, sesgos, confusión, plausibilidad y otras fuentes de evidencia.",

        keyConcept:
            "Asociación estadística ≠ causalidad demostrada."
    },

        {
        id: 531,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "tabla-2x2",

        difficulty: "medio",
        type: "conceptual",

        question:
            "En una tabla diagnóstica 2×2, ¿qué representa un verdadero positivo?",

        options: [
            "Una persona sin enfermedad cuya prueba es positiva",
            "Una persona con enfermedad cuya prueba es positiva",
            "Una persona con enfermedad cuya prueba es negativa",
            "Una persona sin enfermedad cuya prueba es negativa"
        ],

        correctAnswer: 1,

        explanation:
            "Un verdadero positivo corresponde a una persona que realmente presenta la enfermedad y que además obtiene un resultado positivo en la prueba diagnóstica.",

        keyConcept:
            "Verdadero positivo = enfermedad presente + prueba positiva."
    },


    {
        id: 532,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "tabla-2x2",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál de las siguientes situaciones corresponde a un falso negativo?",

        options: [
            "La persona está enferma, pero la prueba resulta negativa",
            "La persona está sana y la prueba resulta negativa",
            "La persona está enferma y la prueba resulta positiva",
            "La persona está sana, pero la prueba resulta positiva"
        ],

        correctAnswer: 0,

        explanation:
            "Un falso negativo ocurre cuando la enfermedad realmente está presente, pero la prueba no la detecta y proporciona un resultado negativo.",

        keyConcept:
            "Falso negativo = enfermedad presente + prueba negativa."
    },


    {
        id: 533,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "sensibilidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una prueba se aplica a 100 personas que realmente tienen una enfermedad. La prueba identifica correctamente a 90 y clasifica a 10 como negativas. ¿Cuál es su sensibilidad?",

        options: [
            "10 %",
            "50 %",
            "90 %",
            "100 %"
        ],

        correctAnswer: 2,

        explanation:
            "La sensibilidad se calcula como verdaderos positivos divididos entre todas las personas realmente enfermas: 90 / (90 + 10) = 0.90, equivalente a 90 %.",

        keyConcept:
            "Sensibilidad = VP / (VP + FN)."
    },


    {
        id: 534,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "especificidad",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Entre 200 personas sin una enfermedad, una prueba clasifica correctamente como negativas a 180 y produce 20 falsos positivos. ¿Cuál es la especificidad?",

        options: [
            "20 %",
            "80 %",
            "95 %",
            "90 %"
        ],

        correctAnswer: 3,

        explanation:
            "La especificidad se calcula como verdaderos negativos entre todas las personas realmente sanas: 180 / (180 + 20) = 180 / 200 = 0.90, equivalente a 90 %.",

        keyConcept:
            "Especificidad = VN / (VN + FP)."
    },


    {
        id: 535,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "valor-predictivo-positivo",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una prueba produce 80 verdaderos positivos y 20 falsos positivos. ¿Cuál es su valor predictivo positivo?",

        options: [
            "80 %",
            "20 %",
            "60 %",
            "100 %"
        ],

        correctAnswer: 0,

        explanation:
            "El valor predictivo positivo corresponde a los verdaderos positivos entre todos los resultados positivos: 80 / (80 + 20) = 80 / 100 = 80 %.",

        keyConcept:
            "VPP = VP / (VP + FP)."
    },


    {
        id: 536,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "valor-predictivo-negativo",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una prueba registra 95 verdaderos negativos y 5 falsos negativos. ¿Cuál es su valor predictivo negativo?",

        options: [
            "5 %",
            "90 %",
            "95 %",
            "100 %"
        ],

        correctAnswer: 2,

        explanation:
            "El valor predictivo negativo se calcula como VN / (VN + FN). En este caso: 95 / (95 + 5) = 95 / 100 = 95 %.",

        keyConcept:
            "VPN = VN / (VN + FN)."
    },


    {
        id: 537,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "tamizaje",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Para una prueba inicial de tamizaje de una enfermedad grave, se desea reducir especialmente la posibilidad de pasar por alto personas enfermas. ¿Qué característica debería priorizarse?",

        options: [
            "Baja sensibilidad",
            "Alta sensibilidad",
            "Baja especificidad como único criterio",
            "Una prevalencia elevada"
        ],

        correctAnswer: 1,

        explanation:
            "Una prueba de tamizaje con alta sensibilidad detecta una gran proporción de quienes realmente presentan la enfermedad y reduce los falsos negativos.",

        keyConcept:
            "Tamizaje → suele priorizar alta sensibilidad para minimizar falsos negativos."
    },


    {
        id: 538,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "confirmacion-diagnostica",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Después de una prueba de tamizaje positiva, se utiliza otra prueba para confirmar el diagnóstico y se desea reducir especialmente los falsos positivos. ¿Qué característica resulta importante?",

        options: [
            "Alta incidencia",
            "Alta sensibilidad exclusivamente",
            "Mayor tamaño de muestra",
            "Alta especificidad"
        ],

        correctAnswer: 3,

        explanation:
            "Una prueba altamente específica clasifica correctamente a una gran proporción de personas sin la enfermedad, por lo que reduce falsos positivos y puede ser útil en procesos confirmatorios.",

        keyConcept:
            "Confirmación → alta especificidad ayuda a reducir falsos positivos."
    },


    {
        id: 539,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "prevalencia-pruebas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Una prueba se utiliza en una población donde la enfermedad es extremadamente infrecuente. ¿Qué problema puede presentarse incluso si la prueba tiene buenas características diagnósticas?",

        options: [
            "Todos los resultados positivos serán verdaderos",
            "La sensibilidad necesariamente se vuelve cero",
            "Una proporción importante de los resultados positivos puede corresponder a falsos positivos",
            "La enfermedad aumenta automáticamente su incidencia"
        ],

        correctAnswer: 2,

        explanation:
            "Cuando una enfermedad es muy poco frecuente, existen muchas más personas sanas que enfermas. Incluso una pequeña tasa de falsos positivos puede generar un número importante de resultados positivos en personas sin la enfermedad, disminuyendo el valor predictivo positivo.",

        keyConcept:
            "Baja prevalencia → puede disminuir el valor predictivo positivo."
    },


    {
        id: 540,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "riesgo-relativo",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "En un estudio, el riesgo de una enfermedad es 20 % entre los expuestos y 10 % entre los no expuestos. ¿Cuál es el riesgo relativo?",

        options: [
            "2",
            "0.5",
            "10",
            "30"
        ],

        correctAnswer: 0,

        explanation:
            "El riesgo relativo se calcula dividiendo el riesgo en expuestos entre el riesgo en no expuestos: 0.20 / 0.10 = 2.",

        keyConcept:
            "RR = riesgo expuestos / riesgo no expuestos."
    },


    {
        id: 541,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "riesgo-relativo",

        difficulty: "dificil",
        type: "interpretacion",

        question:
            "Un estudio encuentra un riesgo relativo de 2.5 en un grupo expuesto respecto de uno no expuesto. ¿Cuál es la interpretación correcta?",

        options: [
            "El riesgo es 2.5 % en todos los participantes",
            "El grupo expuesto presenta 2.5 veces el riesgo observado en el grupo de referencia",
            "La exposición causa necesariamente la enfermedad",
            "El grupo no expuesto tiene 2.5 veces más riesgo"
        ],

        correctAnswer: 1,

        explanation:
            "Un RR de 2.5 significa que el riesgo observado en el grupo expuesto es 2.5 veces el riesgo del grupo utilizado como referencia. Por sí solo, el RR no demuestra causalidad.",

        keyConcept:
            "RR > 1 → mayor riesgo en expuestos respecto del grupo de referencia."
    },


    {
        id: 542,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "riesgo-relativo",

        difficulty: "medio",
        type: "interpretacion",

        question:
            "Un riesgo relativo de 0.5 indica que:",

        options: [
            "Los dos grupos tienen exactamente el mismo riesgo",
            "El riesgo del grupo expuesto es cinco veces mayor",
            "El desenlace ocurre en la mitad de toda la población",
            "El riesgo del grupo expuesto es la mitad del observado en el grupo de referencia"
        ],

        correctAnswer: 3,

        explanation:
            "Un RR de 0.5 indica que el riesgo en el grupo expuesto equivale al 50 % del riesgo observado en el grupo de referencia.",

        keyConcept:
            "RR < 1 → menor riesgo en el grupo expuesto respecto del grupo de referencia."
    },


    {
        id: 543,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "odds-ratio",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué medida de asociación se utiliza con frecuencia en estudios de casos y controles?",

        options: [
            "Media aritmética",
            "Desviación estándar",
            "Odds ratio",
            "Sensibilidad"
        ],

        correctAnswer: 2,

        explanation:
            "En estudios de casos y controles, la frecuencia de exposición se compara entre casos y controles. El odds ratio es una medida de asociación especialmente utilizada en este diseño.",

        keyConcept:
            "Casos y controles → odds ratio como medida de asociación habitual."
    },


    {
        id: 544,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "odds-ratio",

        difficulty: "dificil",
        type: "interpretacion",

        question:
            "Si un estudio obtiene un odds ratio de 1, ¿qué indica respecto de la asociación estudiada?",

        options: [
            "Las odds del evento son iguales en los grupos comparados",
            "Existe una asociación positiva perfecta",
            "La exposición reduce el riesgo a cero",
            "El 100 % de los expuestos presenta el desenlace"
        ],

        correctAnswer: 0,

        explanation:
            "Un odds ratio igual a 1 representa ausencia de diferencia en las odds del desenlace entre los grupos comparados. La interpretación completa debe considerar también precisión e incertidumbre.",

        keyConcept:
            "OR = 1 → no diferencia en las odds entre grupos."
    },


    {
        id: 545,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "intervalo-confianza",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué proporciona un intervalo de confianza alrededor de una estimación?",

        options: [
            "Una demostración absoluta de causalidad",
            "Información sobre la incertidumbre y precisión de la estimación",
            "La garantía de que todos los participantes tienen el mismo resultado",
            "El número exacto de casos futuros"
        ],

        correctAnswer: 1,

        explanation:
            "Un intervalo de confianza proporciona un rango de valores compatibles con la estimación bajo el procedimiento estadístico utilizado y permite valorar su precisión.",

        keyConcept:
            "Intervalo de confianza → información sobre precisión e incertidumbre."
    },


    {
        id: 546,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "intervalo-confianza",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Dos estudios estiman el mismo efecto, pero uno presenta un intervalo de confianza mucho más estrecho. En términos generales, ¿qué indica?",

        options: [
            "Menor precisión",
            "Mayor sesgo necesariamente",
            "Mayor precisión de la estimación",
            "Ausencia absoluta de error"
        ],

        correctAnswer: 2,

        explanation:
            "Un intervalo de confianza más estrecho suele reflejar mayor precisión estadística de la estimación, aunque no garantiza ausencia de sesgos u otros problemas metodológicos.",

        keyConcept:
            "Intervalo más estrecho → estimación generalmente más precisa."
    },


    {
        id: 547,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "intervalo-confianza",

        difficulty: "dificil",
        type: "interpretacion",

        question:
            "Un estudio estima un riesgo relativo de 1.8 con un intervalo de confianza del 95 % de 1.3 a 2.4. ¿Qué característica destaca de este intervalo respecto del valor nulo del riesgo relativo?",

        options: [
            "Incluye el valor 0",
            "Incluye necesariamente todos los riesgos posibles",
            "Demuestra causalidad",
            "No incluye el valor 1"
        ],

        correctAnswer: 3,

        explanation:
            "Para el riesgo relativo, el valor nulo es 1. El intervalo de 1.3 a 2.4 no contiene ese valor, lo que es compatible con una asociación estadísticamente distinta del valor nulo al nivel correspondiente, bajo los supuestos del análisis.",

        keyConcept:
            "Para RR y OR, el valor nulo es 1."
    },


    {
        id: 548,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "hipotesis-nula",

        difficulty: "medio",
        type: "conceptual",

        question:
            "En una prueba estadística, ¿qué suele plantear la hipótesis nula?",

        options: [
            "Ausencia de una diferencia o asociación del tipo que se está evaluando",
            "Que la hipótesis del investigador siempre es verdadera",
            "Que los datos no deben analizarse",
            "Que existe causalidad demostrada"
        ],

        correctAnswer: 0,

        explanation:
            "La hipótesis nula suele representar una situación de ausencia de efecto, diferencia o asociación según el parámetro analizado. Los datos se utilizan para evaluar su compatibilidad con esa hipótesis.",

        keyConcept:
            "H0 → generalmente representa ausencia de efecto o diferencia."
    },


    {
        id: 549,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "valor-p",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Cuál describe mejor un valor p?",

        options: [
            "La probabilidad de que la hipótesis nula sea verdadera",
            "La probabilidad, suponiendo el modelo nulo y sus supuestos, de observar un resultado al menos tan extremo como el obtenido",
            "La probabilidad de que el estudio no tenga ningún sesgo",
            "La magnitud clínica del efecto"
        ],

        correctAnswer: 1,

        explanation:
            "El valor p se calcula bajo la hipótesis nula y expresa qué tan compatibles son los datos observados, o resultados más extremos según la prueba, con ese modelo. No representa la probabilidad de que la hipótesis nula sea verdadera.",

        keyConcept:
            "Valor p ≠ probabilidad de que H0 sea verdadera."
    },


    {
        id: 550,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "significancia",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un resultado es estadísticamente significativo, pero el efecto observado es extremadamente pequeño. ¿Qué conclusión es adecuada?",

        options: [
            "El efecto debe ser clínicamente importante",
            "La significancia estadística demuestra causalidad",
            "La importancia clínica debe evaluarse por separado de la significancia estadística",
            "El tamaño del efecto deja de ser relevante"
        ],

        correctAnswer: 2,

        explanation:
            "La significancia estadística y la relevancia clínica son conceptos diferentes. Un efecto pequeño puede alcanzar significancia estadística, especialmente con muestras grandes, sin que necesariamente sea importante en la práctica.",

        keyConcept:
            "Significancia estadística ≠ importancia clínica."
    },


    {
        id: 551,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "error-tipo-i",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué es un error tipo I en una prueba de hipótesis?",

        options: [
            "No detectar un efecto que realmente existe",
            "Rechazar la hipótesis nula cuando en realidad es verdadera",
            "Calcular incorrectamente una media",
            "Seleccionar una muestra grande"
        ],

        correctAnswer: 1,

        explanation:
            "El error tipo I consiste en rechazar una hipótesis nula que realmente es verdadera, produciendo un resultado falso positivo en el contexto de la prueba estadística.",

        keyConcept:
            "Error tipo I → falso positivo estadístico."
    },


    {
        id: 552,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "error-tipo-ii",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué representa un error tipo II?",

        options: [
            "Detectar una diferencia inexistente",
            "Obtener siempre un valor p menor que 0.05",
            "No rechazar la hipótesis nula cuando existe un efecto que el estudio buscaba detectar",
            "Confundir media con mediana"
        ],

        correctAnswer: 2,

        explanation:
            "Un error tipo II ocurre cuando el análisis no detecta un efecto real y no rechaza la hipótesis nula. Puede interpretarse como un falso negativo estadístico dentro del marco de la prueba.",

        keyConcept:
            "Error tipo II → falso negativo estadístico."
    },


    {
        id: 553,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "potencia-estadistica",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué representa la potencia estadística de un estudio?",

        options: [
            "La probabilidad de detectar un efecto cuando dicho efecto realmente existe, bajo las condiciones especificadas",
            "La probabilidad de cometer un error tipo I exclusivamente",
            "La prevalencia de una enfermedad",
            "El porcentaje de participantes expuestos"
        ],

        correctAnswer: 0,

        explanation:
            "La potencia es la probabilidad de rechazar correctamente la hipótesis nula cuando existe el efecto que el estudio está diseñado para detectar. Se relaciona con 1 menos la probabilidad de error tipo II.",

        keyConcept:
            "Potencia = 1 - β."
    },


    {
        id: 554,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "tamano-muestra",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Manteniendo comparables otros factores, ¿qué suele ocurrir con la precisión de una estimación cuando aumenta adecuadamente el tamaño de la muestra?",

        options: [
            "Disminuye siempre",
            "Elimina automáticamente cualquier sesgo",
            "No cambia bajo ninguna circunstancia",
            "Suele aumentar"
        ],

        correctAnswer: 3,

        explanation:
            "Una muestra mayor suele disminuir el error aleatorio y aumentar la precisión de las estimaciones. Sin embargo, aumentar el tamaño de muestra no corrige automáticamente errores sistemáticos o sesgos.",

        keyConcept:
            "Mayor muestra → generalmente mayor precisión, no necesariamente menor sesgo."
    },


    {
        id: 555,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "muestreo",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una ventaja fundamental del muestreo aleatorio?",

        options: [
            "Garantiza que nunca exista error",
            "Ayuda a reducir sesgos de selección y favorece la representatividad probabilística",
            "Hace innecesario definir una población",
            "Garantiza causalidad"
        ],

        correctAnswer: 1,

        explanation:
            "En un muestreo aleatorio, las unidades tienen una probabilidad definida de selección. Esto ayuda a disminuir determinados sesgos de selección y favorece inferencias hacia la población.",

        keyConcept:
            "Muestreo aleatorio → selección probabilística."
    },


    {
        id: 556,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "estudio-transversal",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza principalmente a un estudio transversal?",

        options: [
            "Asigna aleatoriamente tratamientos durante años",
            "Selecciona únicamente personas con enfermedad",
            "Evalúa exposición y desenlace en una población en un momento o periodo definido",
            "Siempre demuestra qué ocurrió primero"
        ],

        correctAnswer: 2,

        explanation:
            "Los estudios transversales evalúan características de una población en un punto o periodo temporal definido. Son útiles, entre otras cosas, para estimar prevalencia, pero pueden presentar limitaciones para establecer temporalidad.",

        keyConcept:
            "Estudio transversal → fotografía de una población en un momento o periodo."
    },


    {
        id: 557,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "cohorte",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza a un estudio de cohorte?",

        options: [
            "Compara grupos según exposición y observa la aparición de desenlaces",
            "Incluye exclusivamente personas con el desenlace",
            "No permite calcular riesgos",
            "Debe ser siempre retrospectivo"
        ],

        correctAnswer: 0,

        explanation:
            "Los estudios de cohorte comparan grupos definidos por exposición u otras características y evalúan la aparición de desenlaces. Pueden diseñarse de manera prospectiva o retrospectiva.",

        keyConcept:
            "Cohorte → exposición y posterior comparación de desenlaces."
    },


    {
        id: 558,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "casos-controles",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cómo se seleccionan típicamente los participantes en un estudio de casos y controles?",

        options: [
            "Según su presión arterial",
            "Únicamente mediante asignación aleatoria",
            "Según el tamaño de la población",
            "Según la presencia o ausencia del desenlace estudiado"
        ],

        correctAnswer: 3,

        explanation:
            "En un estudio de casos y controles se seleccionan personas con el desenlace de interés, los casos, y personas sin él, los controles, para comparar exposiciones previas.",

        keyConcept:
            "Casos y controles → selección según desenlace."
    },


    {
        id: 559,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "ensayo-clinico",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es una característica central de un ensayo clínico aleatorizado?",

        options: [
            "Todos los participantes reciben obligatoriamente el mismo tratamiento",
            "La intervención se asigna mediante un mecanismo aleatorio entre los grupos definidos",
            "Se seleccionan participantes exclusivamente después de conocer el desenlace",
            "No existe grupo de comparación"
        ],

        correctAnswer: 1,

        explanation:
            "La asignación aleatoria distribuye a los participantes entre grupos mediante un mecanismo basado en azar. Esto ayuda a equilibrar factores pronósticos conocidos y desconocidos entre los grupos.",

        keyConcept:
            "Ensayo aleatorizado → asignación de intervención mediante azar."
    },


    {
        id: 560,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "integracion-estadistica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un estudio encuentra una asociación con valor p pequeño y un intervalo de confianza estrecho, pero presenta un sesgo de selección importante. ¿Cuál es la conclusión más adecuada?",

        options: [
            "Los resultados son necesariamente verdaderos porque el valor p es pequeño",
            "Un intervalo estrecho elimina cualquier problema metodológico",
            "La precisión estadística no corrige un sesgo sistemático del diseño",
            "El sesgo solamente importa cuando el resultado no es significativo"
        ],

        correctAnswer: 2,

        explanation:
            "Un estudio puede producir estimaciones estadísticamente precisas y, al mismo tiempo, estar sistemáticamente sesgado. Un tamaño de muestra grande, un valor p pequeño o un intervalo estrecho no corrigen por sí mismos errores de diseño.",

        keyConcept:
            "Precisión estadística ≠ ausencia de sesgo."
    },

    {
        id: 561,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "aleatorizacion",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Cuál es uno de los principales objetivos de la asignación aleatoria en un ensayo clínico?",

        options: [
            "Garantizar que todos los participantes mejoren",
            "Eliminar completamente el error aleatorio",
            "Favorecer que factores pronósticos se distribuyan de manera comparable entre los grupos",
            "Aumentar necesariamente la prevalencia del desenlace"
        ],

        correctAnswer: 2,

        explanation:
            "La aleatorización busca que los grupos sean comparables respecto de factores pronósticos conocidos y desconocidos. No garantiza equilibrio perfecto en cada estudio, pero reduce la asignación sistemática de esos factores.",

        keyConcept:
            "Aleatorización → favorece comparabilidad entre grupos."
    },


    {
        id: 562,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "cegamiento",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Para qué puede utilizarse el cegamiento en un estudio clínico?",

        options: [
            "Para aumentar artificialmente el tamaño de la muestra",
            "Para reducir determinados sesgos relacionados con conocer la intervención asignada",
            "Para asegurar que el tratamiento experimental sea eficaz",
            "Para reemplazar la aleatorización"
        ],

        correctAnswer: 1,

        explanation:
            "El cegamiento puede disminuir sesgos de conducta, evaluación o medición derivados de conocer qué intervención recibió cada participante. No sustituye a la aleatorización.",

        keyConcept:
            "Cegamiento → reduce sesgos asociados al conocimiento de la intervención."
    },


    {
        id: 563,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "placebo",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "Cuando es ética y metodológicamente apropiado utilizarlo, ¿qué función puede cumplir un grupo placebo en un ensayo?",

        options: [
            "Servir como comparación para estimar el efecto atribuible a la intervención estudiada",
            "Garantizar que ningún participante presente síntomas",
            "Eliminar cualquier factor de confusión posible",
            "Convertir automáticamente el estudio en observacional"
        ],

        correctAnswer: 0,

        explanation:
            "Un grupo placebo puede proporcionar una referencia para comparar resultados y ayudar a distinguir el efecto de la intervención de otros factores. Su uso debe ser metodológica y éticamente justificable.",

        keyConcept:
            "Placebo → grupo de comparación cuando su uso es apropiado."
    },


    {
        id: 564,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "sesgo-seleccion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un estudio sobre hábitos de ejercicio recluta exclusivamente personas que asisten regularmente a gimnasios. ¿Qué problema puede limitar la generalización de sus resultados a toda la población?",

        options: [
            "Error tipo II necesariamente",
            "Mutación estadística",
            "Aumento de sensibilidad diagnóstica",
            "Sesgo de selección"
        ],

        correctAnswer: 3,

        explanation:
            "Las personas reclutadas en gimnasios pueden diferir sistemáticamente de la población general respecto de actividad física y otras características. La forma de selección puede producir una muestra no representativa.",

        keyConcept:
            "Sesgo de selección → la muestra difiere sistemáticamente de la población relevante."
    },


    {
        id: 565,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "sesgo-recuerdo",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "En un estudio de casos y controles, las personas con una enfermedad recuerdan exposiciones pasadas con mayor detalle que los controles. ¿Qué sesgo puede presentarse?",

        options: [
            "Sesgo de recuerdo",
            "Sesgo de publicación",
            "Error tipo I",
            "Aleatorización"
        ],

        correctAnswer: 0,

        explanation:
            "El sesgo de recuerdo aparece cuando la precisión o forma de recordar exposiciones previas difiere entre los grupos comparados, algo especialmente relevante en algunos estudios retrospectivos.",

        keyConcept:
            "Sesgo de recuerdo → diferencias sistemáticas al recordar exposiciones previas."
    },


    {
        id: 566,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "sesgo-medicion",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un instrumento mide sistemáticamente 5 unidades por encima del valor real en todos los participantes. ¿Qué tipo general de problema representa?",

        options: [
            "Variación genética",
            "Error sistemático de medición",
            "Distribución independiente",
            "Aumento de potencia"
        ],

        correctAnswer: 1,

        explanation:
            "Cuando un instrumento desplaza consistentemente las mediciones en una misma dirección existe un error sistemático. Repetir muchas veces la medición no elimina necesariamente ese desplazamiento.",

        keyConcept:
            "Error sistemático → desviación consistente respecto del valor real."
    },


    {
        id: 567,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "error-aleatorio",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza principalmente al error aleatorio?",

        options: [
            "Desplaza necesariamente todos los resultados en la misma dirección",
            "Demuestra que existe confusión",
            "Produce variabilidad impredecible entre observaciones",
            "Es equivalente a fraude científico"
        ],

        correctAnswer: 2,

        explanation:
            "El error aleatorio produce fluctuaciones impredecibles alrededor de un valor. A diferencia del sesgo sistemático, no desplaza necesariamente las observaciones en una dirección constante.",

        keyConcept:
            "Error aleatorio → variabilidad no sistemática."
    },


    {
        id: 568,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "precision-exactitud",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un instrumento produce mediciones muy similares entre sí, pero todas están alejadas del valor real. ¿Cómo se describe mejor?",

        options: [
            "Exacto y poco preciso",
            "Exacto y preciso",
            "Ni preciso ni reproducible",
            "Preciso, pero poco exacto"
        ],

        correctAnswer: 3,

        explanation:
            "La precisión se relaciona con la cercanía entre mediciones repetidas, mientras que la exactitud se refiere a la cercanía respecto del valor verdadero. Mediciones agrupadas pero desplazadas pueden ser precisas sin ser exactas.",

        keyConcept:
            "Precisión = reproducibilidad; exactitud = cercanía al valor real."
    },


    {
        id: 569,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "confusion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Se observa que quienes consumen más café presentan mayor frecuencia de una enfermedad. Sin embargo, el tabaquismo es más frecuente entre quienes consumen más café y también está asociado con la enfermedad. ¿Qué papel podría desempeñar el tabaquismo?",

        options: [
            "Factor de confusión",
            "Variable imposible de estudiar",
            "Resultado falso negativo",
            "Medida de tendencia central"
        ],

        correctAnswer: 0,

        explanation:
            "Si el tabaquismo se relaciona tanto con la exposición estudiada como con el desenlace, puede distorsionar la asociación observada entre consumo de café y enfermedad.",

        keyConcept:
            "Confusión → una tercera variable distorsiona la asociación exposición-desenlace."
    },


    {
        id: 570,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "causalidad",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Qué condición es esencial para considerar que una exposición pudo causar un desenlace?",

        options: [
            "Que el desenlace ocurra antes que la exposición",
            "Que la exposición preceda temporalmente al desenlace",
            "Que exista únicamente un valor p menor de 0.05",
            "Que la muestra tenga exactamente 100 participantes"
        ],

        correctAnswer: 1,

        explanation:
            "Una causa debe preceder temporalmente a su efecto. La temporalidad es indispensable para una interpretación causal, aunque por sí sola no demuestra causalidad.",

        keyConcept:
            "Causalidad → la causa debe preceder al efecto."
    },


    {
        id: 571,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "significancia-clinica",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un tratamiento reduce en promedio un síntoma de 8.00 a 7.98 puntos y el resultado es estadísticamente significativo debido a una muestra enorme. ¿Qué debe analizarse además?",

        options: [
            "Solamente si el valor p puede hacerse todavía menor",
            "Si todos los pacientes tienen exactamente la misma edad",
            "Si la magnitud del beneficio tiene relevancia clínica",
            "Si puede eliminarse la media del análisis"
        ],

        correctAnswer: 2,

        explanation:
            "Una diferencia puede ser estadísticamente detectable y, sin embargo, demasiado pequeña para tener importancia práctica. Deben considerarse el tamaño del efecto, la relevancia clínica y el contexto.",

        keyConcept:
            "Efecto estadísticamente significativo puede no ser clínicamente relevante."
    },


    {
        id: 572,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "reduccion-riesgo-absoluto",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "El riesgo de un evento es 10 % en el grupo control y 6 % en el grupo tratado. ¿Cuál es la reducción absoluta del riesgo?",

        options: [
            "60 %",
            "16 %",
            "40 %",
            "4 puntos porcentuales"
        ],

        correctAnswer: 3,

        explanation:
            "La reducción absoluta del riesgo es la diferencia entre ambos riesgos: 10 % - 6 % = 4 puntos porcentuales.",

        keyConcept:
            "RAR = riesgo control - riesgo tratamiento."
    },


    {
        id: 573,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "reduccion-riesgo-relativo",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Si el riesgo disminuye de 10 % en el grupo control a 6 % con una intervención, ¿cuál es la reducción relativa del riesgo?",

        options: [
            "40 %",
            "4 %",
            "60 %",
            "10 %"
        ],

        correctAnswer: 0,

        explanation:
            "La reducción absoluta es 0.10 - 0.06 = 0.04. La reducción relativa se obtiene dividiendo 0.04 entre el riesgo del control, 0.10, dando 0.40 o 40 %.",

        keyConcept:
            "RRR = (riesgo control - riesgo tratamiento) / riesgo control."
    },


    {
        id: 574,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "numero-necesario-tratar",

        difficulty: "dificil",
        type: "aplicacion",

        question:
            "Una intervención produce una reducción absoluta del riesgo de 0.05. ¿Cuál es aproximadamente el número necesario a tratar para evitar un evento adicional?",

        options: [
            "5",
            "20",
            "50",
            "100"
        ],

        correctAnswer: 1,

        explanation:
            "El número necesario a tratar se calcula como 1 dividido entre la reducción absoluta del riesgo expresada como proporción: 1 / 0.05 = 20.",

        keyConcept:
            "NNT = 1 / reducción absoluta del riesgo."
    },


    {
        id: 575,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "riesgo-absoluto-relativo",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué conviene conocer tanto medidas relativas como absolutas al evaluar el efecto de una intervención?",

        options: [
            "Porque siempre tienen exactamente el mismo valor",
            "Porque las medidas absolutas sustituyen toda evaluación clínica",
            "Porque una reducción relativa puede parecer grande aunque el cambio absoluto sea pequeño",
            "Porque el riesgo relativo indica directamente cuántos pacientes deben tratarse"
        ],

        correctAnswer: 2,

        explanation:
            "Las medidas relativas describen el cambio proporcional, mientras que las absolutas muestran cuánto cambia realmente el riesgo. Ambas aportan información complementaria para interpretar la magnitud del efecto.",

        keyConcept:
            "Riesgo relativo y riesgo absoluto aportan perspectivas diferentes del efecto."
    },


    {
        id: 576,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "intervalo-confianza",

        difficulty: "dificil",
        type: "interpretacion",

        question:
            "Un estudio reporta un riesgo relativo de 0.80 con intervalo de confianza del 95 % de 0.55 a 1.15. ¿Qué característica importante tiene ese intervalo?",

        options: [
            "Demuestra que el tratamiento funciona",
            "Incluye el valor nulo 1",
            "Demuestra ausencia de cualquier efecto posible",
            "Indica un riesgo relativo de 55 %"
        ],

        correctAnswer: 1,

        explanation:
            "Para un riesgo relativo, 1 representa ausencia de diferencia relativa entre los grupos. Como el intervalo de 0.55 a 1.15 incluye 1, los datos son compatibles con el valor nulo al nivel correspondiente.",

        keyConcept:
            "IC de RR que incluye 1 → incluye el valor nulo."
    },


    {
        id: 577,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "tamano-muestra",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un estudio pequeño no encuentra una diferencia estadísticamente significativa, pero su intervalo de confianza es muy amplio. ¿Cuál es una interpretación razonable?",

        options: [
            "Puede existir imprecisión y el estudio quizá no permita descartar efectos relevantes",
            "Se demostró definitivamente que no existe efecto",
            "La muestra pequeña garantiza ausencia de sesgo",
            "Un intervalo amplio significa precisión elevada"
        ],

        correctAnswer: 0,

        explanation:
            "Un intervalo amplio refleja imprecisión y puede incluir desde efectos pequeños hasta efectos clínicamente relevantes. La ausencia de significancia no demuestra por sí sola equivalencia o ausencia de efecto.",

        keyConcept:
            "No significativo ≠ evidencia automática de ausencia de efecto."
    },


    {
        id: 578,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "estudio-transversal",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Un investigador encuesta hoy a 5,000 personas para determinar cuántas presentan hipertensión actualmente. ¿Qué medida puede estimar directamente este diseño?",

        options: [
            "Incidencia futura a 20 años",
            "Riesgo relativo de un ensayo",
            "Número necesario a tratar",
            "Prevalencia"
        ],

        correctAnswer: 3,

        explanation:
            "Un estudio transversal que determina cuántas personas presentan una condición en un momento determinado permite estimar su prevalencia en la población estudiada.",

        keyConcept:
            "Transversal → útil para estimar prevalencia."
    },


    {
        id: 579,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "cohorte",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Se seleccionan personas con y sin una determinada exposición y se les sigue durante varios años para observar quién desarrolla una enfermedad. ¿Qué diseño describe mejor el estudio?",

        options: [
            "Estudio ecológico exclusivamente",
            "Estudio de cohorte",
            "Estudio de casos y controles",
            "Serie de casos"
        ],

        correctAnswer: 1,

        explanation:
            "En una cohorte se comparan grupos según una exposición y se observa la aparición posterior de desenlaces. Este seguimiento permite estimar riesgos e incidencia.",

        keyConcept:
            "Cohorte → exposición seguida de observación del desenlace."
    },


    {
        id: 580,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "casos-controles",

        difficulty: "medio",
        type: "aplicacion",

        question:
            "Se seleccionan personas con una enfermedad poco frecuente y controles sin ella, y después se investigan exposiciones previas. ¿Qué diseño corresponde?",

        options: [
            "Ensayo clínico",
            "Estudio transversal",
            "Estudio de casos y controles",
            "Cohorte prospectiva obligatoriamente"
        ],

        correctAnswer: 2,

        explanation:
            "El diseño comienza seleccionando participantes según la presencia o ausencia del desenlace y posteriormente compara exposiciones previas, lo que corresponde a casos y controles.",

        keyConcept:
            "Casos y controles → se parte del desenlace y se investigan exposiciones."
    },


    {
        id: 581,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "ensayo-clinico",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Qué característica distingue fundamentalmente un ensayo clínico de un estudio observacional?",

        options: [
            "El investigador asigna una intervención según el diseño del estudio",
            "Siempre incluye exactamente dos grupos",
            "Nunca puede utilizar cegamiento",
            "Solamente estudia enfermedades infecciosas"
        ],

        correctAnswer: 0,

        explanation:
            "En un estudio experimental, el investigador asigna una intervención. En los estudios observacionales, las exposiciones no son asignadas por el investigador como parte del protocolo.",

        keyConcept:
            "Ensayo clínico → intervención asignada por el estudio."
    },


    {
        id: 582,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "generalizacion",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Un ensayo incluye exclusivamente adultos jóvenes sanos. ¿Qué aspecto debe considerarse antes de aplicar sus resultados a adultos mayores con múltiples enfermedades?",

        options: [
            "La sensibilidad de una prueba",
            "La moda",
            "La validez externa o generalización",
            "La segregación cromosómica"
        ],

        correctAnswer: 2,

        explanation:
            "La validez externa se refiere a qué tan aplicables son los resultados a otras poblaciones o contextos. Diferencias importantes entre la muestra estudiada y los pacientes objetivo pueden limitar la generalización.",

        keyConcept:
            "Validez externa → aplicabilidad de resultados a otras poblaciones."
    },


    {
        id: 583,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "validez-interna",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué describe principalmente la validez interna de un estudio?",

        options: [
            "La cantidad de países donde se publicó",
            "Qué tan confiablemente el diseño y análisis permiten interpretar los resultados dentro de la población estudiada",
            "El costo económico del estudio",
            "El número de referencias bibliográficas"
        ],

        correctAnswer: 1,

        explanation:
            "La validez interna depende de que el estudio controle adecuadamente fuentes de sesgo, confusión y otros problemas que puedan distorsionar la asociación o efecto estimado.",

        keyConcept:
            "Validez interna → credibilidad metodológica de los resultados dentro del estudio."
    },


    {
        id: 584,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "jerarquia-evidencia",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué no debe evaluarse la calidad de evidencia únicamente por el nombre del diseño del estudio?",

        options: [
            "Porque todos los diseños producen evidencia idéntica",
            "Porque los ensayos clínicos nunca son útiles",
            "Porque solamente importa el tamaño de la muestra",
            "Porque la calidad también depende de ejecución, sesgos, precisión, consistencia y pertinencia"
        ],

        correctAnswer: 3,

        explanation:
            "El diseño aporta información importante, pero un estudio puede estar bien o mal ejecutado. La calidad de la evidencia requiere valorar múltiples dimensiones metodológicas y contextuales.",

        keyConcept:
            "Tipo de estudio ≠ calidad automática de evidencia."
    },


    {
        id: 585,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "revision-sistematica",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué caracteriza a una revisión sistemática?",

        options: [
            "Utiliza métodos explícitos y reproducibles para buscar, seleccionar y sintetizar evidencia sobre una pregunta definida",
            "Selecciona únicamente estudios que apoyan una conclusión previa",
            "Es una opinión sin metodología definida",
            "Debe incluir siempre un experimento nuevo con pacientes"
        ],

        correctAnswer: 0,

        explanation:
            "Una revisión sistemática utiliza una pregunta definida y métodos estructurados para identificar, seleccionar, evaluar y sintetizar estudios relevantes, buscando reducir sesgos en el proceso.",

        keyConcept:
            "Revisión sistemática → síntesis estructurada y reproducible de evidencia."
    },


    {
        id: 586,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "metaanalisis",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es un metaanálisis?",

        options: [
            "Una prueba diagnóstica",
            "Un método estadístico para combinar cuantitativamente resultados de estudios compatibles",
            "Una forma de aleatorización",
            "Un estudio de un solo paciente"
        ],

        correctAnswer: 1,

        explanation:
            "El metaanálisis utiliza técnicas estadísticas para combinar resultados de estudios cuando hacerlo es metodológica y clínicamente apropiado.",

        keyConcept:
            "Metaanálisis → síntesis cuantitativa de resultados."
    },


    {
        id: 587,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "heterogeneidad",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "En un metaanálisis, los estudios incluidos muestran efectos muy diferentes entre sí. ¿Qué aspecto debe investigarse?",

        options: [
            "Únicamente el número de páginas de cada artículo",
            "La presencia de cromosomas homólogos",
            "La heterogeneidad entre estudios",
            "La moda de las edades exclusivamente"
        ],

        correctAnswer: 2,

        explanation:
            "La heterogeneidad refleja variación entre los resultados de los estudios. Puede relacionarse con diferencias clínicas, metodológicas o estadísticas y debe considerarse al interpretar una estimación combinada.",

        keyConcept:
            "Heterogeneidad → variación entre los efectos observados en distintos estudios."
    },


    {
        id: 588,
        module: "razonamiento",
        topic: "bioestadistica",
        subtopic: "sesgo-publicacion",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué es el sesgo de publicación?",

        options: [
            "Un error producido únicamente por muestras pequeñas",
            "La publicación o disponibilidad de estudios puede depender de la naturaleza o dirección de sus resultados",
            "La obligación de publicar todos los resultados negativos",
            "Una forma de error tipo II"
        ],

        correctAnswer: 1,

        explanation:
            "Si determinados resultados tienen mayor probabilidad de publicarse o estar disponibles que otros, la literatura accesible puede ofrecer una imagen distorsionada de la evidencia total.",

        keyConcept:
            "Sesgo de publicación → disponibilidad selectiva según resultados."
    },


    {
        id: 589,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "datos-relevantes",

        difficulty: "medio",
        type: "caso-clinico",

        question:
            "Ante un paciente con numerosos datos clínicos, ¿cuál es una acción inicial fundamental para organizar el razonamiento?",

        options: [
            "Prescribir inmediatamente antes de interpretar los datos",
            "Elegir el diagnóstico más raro",
            "Ignorar los antecedentes",
            "Identificar problemas, datos relevantes y posibles signos de alarma"
        ],

        correctAnswer: 3,

        explanation:
            "El razonamiento clínico comienza organizando la información relevante, reconociendo problemas principales, antecedentes, factores de riesgo y señales que puedan requerir atención prioritaria.",

        keyConcept:
            "Juicio clínico → primero organizar e identificar información relevante."
    },


    {
        id: 590,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "hipotesis-diagnostica",

        difficulty: "medio",
        type: "razonamiento",

        question:
            "¿Qué función cumple una hipótesis diagnóstica durante el razonamiento clínico?",

        options: [
            "Organizar una posible explicación que debe contrastarse con la evidencia disponible",
            "Sustituir cualquier necesidad de obtener más información",
            "Confirmar automáticamente el diagnóstico",
            "Evitar considerar diagnósticos alternativos"
        ],

        correctAnswer: 0,

        explanation:
            "Una hipótesis diagnóstica es una explicación provisional que orienta la búsqueda e interpretación de información. Debe evaluarse frente a los datos y compararse con alternativas.",

        keyConcept:
            "Hipótesis diagnóstica → explicación provisional, no conclusión automática."
    },


    {
        id: 591,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "diagnostico-diferencial",

        difficulty: "medio",
        type: "conceptual",

        question:
            "¿Qué es un diagnóstico diferencial?",

        options: [
            "Una lista aleatoria de todas las enfermedades conocidas",
            "El resultado de una prueba de laboratorio",
            "Un conjunto priorizado de posibles explicaciones que deben compararse según el caso",
            "El tratamiento definitivo"
        ],

        correctAnswer: 2,

        explanation:
            "El diagnóstico diferencial reúne hipótesis plausibles capaces de explicar el cuadro. Estas se priorizan según probabilidad, gravedad, datos clínicos y necesidad de descartarlas.",

        keyConcept:
            "Diagnóstico diferencial → alternativas diagnósticas razonadas y priorizadas."
    },


    {
        id: 592,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "signos-alarma",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Dos diagnósticos son posibles: uno es frecuente y generalmente leve; otro es menos frecuente, pero podría producir consecuencias graves si no se identifica rápidamente. ¿Qué principio debe incorporarse al razonamiento?",

        options: [
            "Considerar únicamente la frecuencia",
            "Valorar tanto probabilidad como gravedad y urgencia",
            "Descartar siempre la enfermedad menos frecuente",
            "Elegir automáticamente el diagnóstico más grave"
        ],

        correctAnswer: 1,

        explanation:
            "La priorización clínica no depende únicamente de qué diagnóstico sea más probable. También debe considerar las consecuencias de omitir enfermedades graves y la necesidad de actuar con rapidez.",

        keyConcept:
            "Prioridad clínica = probabilidad + gravedad + urgencia."
    },


    {
        id: 593,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "probabilidad-preprueba",

        difficulty: "dificil",
        type: "conceptual",

        question:
            "¿Qué representa la probabilidad preprueba de una enfermedad?",

        options: [
            "La estimación de la posibilidad de enfermedad antes de conocer el resultado de una prueba específica",
            "La certeza absoluta después de una prueba positiva",
            "La sensibilidad de la prueba",
            "La probabilidad de error del laboratorio exclusivamente"
        ],

        correctAnswer: 0,

        explanation:
            "La probabilidad preprueba resume qué tan probable parece una enfermedad antes de incorporar el resultado de una prueba concreta, considerando información como síntomas, antecedentes y contexto epidemiológico.",

        keyConcept:
            "Probabilidad preprueba → estimación previa al resultado diagnóstico."
    },


    {
        id: 594,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "interpretacion-pruebas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Por qué el mismo resultado positivo de una prueba puede tener interpretaciones diferentes en dos pacientes?",

        options: [
            "Porque la sensibilidad cambia obligatoriamente en cada individuo",
            "Porque una prueba positiva siempre significa enfermedad",
            "Porque el resultado debe interpretarse junto con la probabilidad previa y el contexto clínico",
            "Porque los valores predictivos nunca dependen del contexto"
        ],

        correctAnswer: 2,

        explanation:
            "La interpretación de una prueba depende no solo de sus características, sino también de la probabilidad previa de enfermedad. Un mismo resultado puede modificar de manera diferente la valoración clínica según el contexto.",

        keyConcept:
            "Resultado diagnóstico + probabilidad previa → interpretación clínica."
    },


    {
        id: 595,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "pruebas-diagnosticas",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "¿Cuál es un criterio importante antes de solicitar una prueba diagnóstica?",

        options: [
            "Que sea la prueba más costosa disponible",
            "Que el resultado pueda aportar información relevante para una decisión clínica",
            "Que se solicite a todos los pacientes independientemente del contexto",
            "Que produzca siempre un resultado positivo o negativo sin incertidumbre"
        ],

        correctAnswer: 1,

        explanation:
            "Una prueba resulta especialmente útil cuando su resultado puede modificar de manera relevante la valoración diagnóstica, el manejo o alguna decisión clínica.",

        keyConcept:
            "Prueba útil → su resultado puede influir en decisiones."
    },


    {
        id: 596,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "sesgo-confirmacion",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un estudiante decide muy pronto que un paciente tiene una enfermedad y después presta atención principalmente a los datos que apoyan esa idea, ignorando información contradictoria. ¿Qué error de razonamiento ejemplifica?",

        options: [
            "Error aleatorio",
            "Sesgo de selección poblacional",
            "Sesgo de confirmación",
            "Distribución normal"
        ],

        correctAnswer: 2,

        explanation:
            "El sesgo de confirmación consiste en favorecer información compatible con una hipótesis previa y restar importancia a evidencia que podría cuestionarla.",

        keyConcept:
            "Sesgo de confirmación → buscar o valorar preferentemente evidencia favorable a la hipótesis inicial."
    },


    {
        id: 597,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "cierre-prematuro",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Después de encontrar una explicación plausible para los síntomas, un estudiante deja de considerar otras posibilidades antes de comprobar adecuadamente su hipótesis. ¿Qué problema describe mejor esta conducta?",

        options: [
            "Cierre prematuro",
            "Aumento de especificidad",
            "Muestreo aleatorio",
            "Error tipo II"
        ],

        correctAnswer: 0,

        explanation:
            "El cierre prematuro ocurre cuando se acepta una explicación diagnóstica demasiado pronto y se interrumpe la búsqueda o evaluación adecuada de alternativas.",

        keyConcept:
            "Cierre prematuro → detener el razonamiento antes de evaluar suficientemente las alternativas."
    },


    {
        id: 598,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "actualizacion-hipotesis",

        difficulty: "dificil",
        type: "razonamiento",

        question:
            "Aparece nueva información clínica que contradice fuertemente la hipótesis diagnóstica inicial. ¿Cuál es la respuesta más adecuada?",

        options: [
            "Ignorar el nuevo dato para mantener la hipótesis",
            "Reevaluar la hipótesis y modificar el diagnóstico diferencial si es necesario",
            "Eliminar todos los datos obtenidos anteriormente",
            "Mantener siempre el primer diagnóstico considerado"
        ],

        correctAnswer: 1,

        explanation:
            "El razonamiento clínico debe actualizarse conforme aparece nueva evidencia. Una hipótesis inicial puede perder probabilidad y otras alternativas pueden adquirir mayor relevancia.",

        keyConcept:
            "Nueva evidencia → actualizar probabilidades e hipótesis."
    },


    {
        id: 599,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "integracion-evidencia",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Un paciente presenta síntomas compatibles con varias enfermedades y una prueba diagnóstica aislada ofrece un resultado ligeramente anormal. ¿Cuál es la mejor estrategia de interpretación?",

        options: [
            "Considerar el resultado como diagnóstico definitivo",
            "Ignorar la prueba porque no confirma por sí sola una enfermedad",
            "Integrar síntomas, antecedentes, exploración, probabilidad previa y características de la prueba",
            "Seleccionar siempre la enfermedad más frecuente"
        ],

        correctAnswer: 2,

        explanation:
            "Las decisiones diagnósticas deben integrar múltiples fuentes de información. Un resultado aislado adquiere significado dentro del contexto clínico y de las características de rendimiento de la prueba.",

        keyConcept:
            "Juicio clínico → integración contextual de múltiples fuentes de evidencia."
    },


    {
        id: 600,
        module: "razonamiento",
        topic: "juicio-clinico",
        subtopic: "razonamiento-integrado",

        difficulty: "dificil",
        type: "caso-clinico",

        question:
            "Ante un problema clínico complejo, ¿qué secuencia representa mejor un proceso de razonamiento estructurado?",

        options: [
            "Elegir tratamiento → ignorar antecedentes → solicitar pruebas → formular diagnóstico",
            "Solicitar todas las pruebas posibles → elegir la primera alterada → terminar el análisis",
            "Elegir el diagnóstico más frecuente → descartar cualquier alternativa → buscar datos favorables",
            "Identificar datos relevantes → formular y priorizar hipótesis → obtener evidencia útil → reinterpretar y actualizar las hipótesis"
        ],

        correctAnswer: 3,

        explanation:
            "El razonamiento clínico es iterativo. Primero se organiza la información, después se generan y priorizan hipótesis, se obtiene evidencia que pueda discriminarlas y finalmente se actualiza la valoración según los nuevos datos.",

        keyConcept:
            "Razonamiento clínico = identificar → formular → comprobar → actualizar."
    },

// ============================================================
// BIOQUÍMICA — TANDA 1
// IDs 601–630
// ============================================================

{
    id: 601,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "agua-y-pH",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué propiedad del agua explica principalmente su capacidad para disolver numerosos compuestos iónicos y polares presentes en los líquidos corporales?",
    options: [
        "Su polaridad molecular",
        "Su elevada masa molecular",
        "Su carácter hidrofóbico",
        "Su ausencia de enlaces de hidrógeno"
    ],
    correctAnswer: 0,
    explanation: "El agua posee una distribución desigual de carga eléctrica. Esta polaridad permite establecer interacciones con iones y grupos polares, favoreciendo su disolución.",
    keyConcept: "La polaridad del agua determina gran parte de su capacidad como disolvente biológico."
},

{
    id: 602,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "amortiguadores",
    difficulty: "medio",
    type: "aplicacion",
    question: "Durante el metabolismo se producen continuamente sustancias capaces de modificar el pH. ¿Cuál es la función principal de un sistema amortiguador en los líquidos corporales?",
    options: [
        "Eliminar completamente los ácidos del organismo",
        "Limitar cambios bruscos de pH al captar o liberar protones",
        "Mantener una concentración de protones igual a cero",
        "Impedir cualquier reacción ácido-base"
    ],
    correctAnswer: 1,
    explanation: "Los sistemas amortiguadores pueden aceptar o donar protones, reduciendo las variaciones de pH cuando se incorporan ácidos o bases.",
    keyConcept: "Un buffer resiste cambios bruscos de pH mediante intercambio reversible de protones."
},

{
    id: 603,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "aminoacidos",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué característica estructural distingue principalmente a un aminoácido de otro?",
    options: [
        "La presencia del grupo amino",
        "La presencia del grupo carboxilo",
        "La naturaleza de su cadena lateral o grupo R",
        "La presencia de un carbono central"
    ],
    correctAnswer: 2,
    explanation: "Los aminoácidos comparten una estructura básica con grupos amino y carboxilo. Las propiedades particulares de cada uno dependen principalmente de su cadena lateral R.",
    keyConcept: "El grupo R determina las propiedades químicas particulares de cada aminoácido."
},

{
    id: 604,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "proteinas",
    difficulty: "medio",
    type: "razonamiento",
    question: "Una mutación sustituye un aminoácido hidrofóbico situado en el interior de una proteína por uno cargado. ¿Cuál podría ser una consecuencia directa?",
    options: [
        "Conversión de la proteína en un carbohidrato",
        "Duplicación automática de la proteína",
        "Formación de nuevos nucleótidos",
        "Alteración de su plegamiento tridimensional"
    ],
    correctAnswer: 3,
    explanation: "Las interacciones entre cadenas laterales contribuyen al plegamiento proteico. Introducir una carga en una región hidrofóbica puede alterar la conformación y, con ello, la función.",
    keyConcept: "La secuencia de aminoácidos condiciona la estructura tridimensional de una proteína."
},

{
    id: 605,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "estructura-proteica",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué nivel de organización de una proteína corresponde exclusivamente al orden lineal de sus aminoácidos?",
    options: [
        "Estructura primaria",
        "Estructura secundaria",
        "Estructura terciaria",
        "Estructura cuaternaria"
    ],
    correctAnswer: 0,
    explanation: "La estructura primaria corresponde a la secuencia específica de aminoácidos unidos mediante enlaces peptídicos.",
    keyConcept: "Estructura primaria = secuencia de aminoácidos."
},

{
    id: 606,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "desnaturalizacion",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una proteína globular es expuesta a condiciones extremas de temperatura y pierde su actividad, aunque sus enlaces peptídicos permanecen intactos. ¿Qué fenómeno explica mejor el resultado?",
    options: [
        "Replicación",
        "Desnaturalización",
        "Transcripción",
        "Glucosilación"
    ],
    correctAnswer: 1,
    explanation: "La desnaturalización puede alterar estructuras secundaria, terciaria o cuaternaria sin necesariamente romper la secuencia primaria de enlaces peptídicos.",
    keyConcept: "La desnaturalización altera la conformación proteica y puede causar pérdida de función."
},

{
    id: 607,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "enzimas",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Por qué una enzima puede acelerar una reacción sin modificar el equilibrio químico final de la reacción?",
    options: [
        "Porque incrementa permanentemente la energía de los productos",
        "Porque transforma una reacción reversible en irreversible",
        "Porque proporciona una ruta con menor energía de activación",
        "Porque modifica la variación de energía libre de la reacción"
    ],
    correctAnswer: 2,
    explanation: "Las enzimas reducen la energía de activación necesaria para alcanzar el estado de transición, acelerando tanto la aproximación al equilibrio como las velocidades correspondientes sin cambiar el equilibrio termodinámico.",
    keyConcept: "Las enzimas modifican la velocidad de reacción, no el equilibrio químico."
},

{
    id: 608,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "inhibicion-enzimatica",
    difficulty: "dificil",
    type: "razonamiento",
    question: "En un experimento, el efecto de un inhibidor disminuye considerablemente cuando se incrementa mucho la concentración del sustrato. ¿Qué mecanismo es más compatible con esta observación?",
    options: [
        "Desnaturalización irreversible",
        "Ausencia completa de enzima",
        "Inhibición no competitiva pura",
        "Inhibición competitiva"
    ],
    correctAnswer: 3,
    explanation: "En la inhibición competitiva, sustrato e inhibidor compiten por el sitio activo. Una concentración elevada de sustrato puede reducir el efecto relativo del inhibidor.",
    keyConcept: "La inhibición competitiva puede contrarrestarse aumentando la concentración de sustrato."
},

{
    id: 609,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "regulacion-enzimatica",
    difficulty: "dificil",
    type: "aplicacion",
    question: "El producto final de una vía metabólica se une a una enzima que actúa al inicio de esa misma vía y reduce su actividad. ¿Qué mecanismo regulador representa?",
    options: [
        "Retroinhibición",
        "Difusión facilitada",
        "Desnaturalización térmica",
        "Replicación semiconservativa"
    ],
    correctAnswer: 0,
    explanation: "En la retroinhibición, un producto final reduce la actividad de una etapa previa de la vía, evitando la producción excesiva del mismo producto.",
    keyConcept: "Feedback negativo metabólico: el producto final inhibe etapas previas."
},

{
    id: 610,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "bioenergetica",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué característica permite al ATP funcionar como intermediario energético entre reacciones celulares?",
    options: [
        "Almacena permanentemente toda la energía celular",
        "Puede acoplar su hidrólisis a procesos que requieren energía",
        "Forma directamente la información genética",
        "Solo puede sintetizarse una vez durante la vida celular"
    ],
    correctAnswer: 1,
    explanation: "La hidrólisis de ATP puede acoplarse a procesos endergónicos, como transporte activo, síntesis molecular y movimiento celular.",
    keyConcept: "El ATP permite acoplar procesos energéticamente favorables y desfavorables."
},

{
    id: 611,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glucolisis",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál es el destino inmediato del carbono de una molécula de glucosa al finalizar la glucólisis?",
    options: [
        "Se convierte completamente en dióxido de carbono",
        "Forma directamente glucógeno",
        "Queda distribuido en dos moléculas de piruvato",
        "Se incorpora exclusivamente a aminoácidos"
    ],
    correctAnswer: 2,
    explanation: "Una glucosa de seis carbonos se transforma durante la glucólisis en dos moléculas de piruvato de tres carbonos cada una.",
    keyConcept: "Glucólisis: glucosa de 6C → dos piruvatos de 3C."
},

{
    id: 612,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "metabolismo-anaerobio",
    difficulty: "dificil",
    type: "razonamiento",
    question: "En una célula con disponibilidad limitada de oxígeno, la conversión de piruvato en lactato permite que la glucólisis continúe principalmente porque:",
    options: [
        "Produce directamente grandes cantidades de ATP mitocondrial",
        "Convierte lactato en glucógeno dentro de la misma reacción",
        "Elimina la necesidad de glucosa",
        "Regenera NAD+ necesario para reacciones glucolíticas"
    ],
    correctAnswer: 3,
    explanation: "La formación de lactato oxida NADH a NAD+, permitiendo mantener disponible este cofactor para la glucólisis.",
    keyConcept: "La formación de lactato regenera NAD+ y permite mantener la glucólisis."
},

{
    id: 613,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "acetil-CoA",
    difficulty: "medio",
    type: "integracion",
    question: "¿Qué molécula constituye un punto de convergencia metabólica porque puede originarse del catabolismo de carbohidratos, ácidos grasos y determinados aminoácidos?",
    options: [
        "Acetil-CoA",
        "ADN",
        "Glucógeno",
        "Urea"
    ],
    correctAnswer: 0,
    explanation: "El acetil-CoA puede producirse a partir del piruvato, de la beta-oxidación y del catabolismo de ciertos aminoácidos, conectando diversas rutas metabólicas.",
    keyConcept: "Acetil-CoA es un nodo central del metabolismo energético."
},

{
    id: 614,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "ciclo-krebs",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál es una función fundamental del ciclo del ácido cítrico?",
    options: [
        "Duplicar el ADN mitocondrial",
        "Oxidar acetil-CoA y generar transportadores reducidos de electrones",
        "Sintetizar glucosa directamente a partir de oxígeno",
        "Degradar proteínas exclusivamente en lisosomas"
    ],
    correctAnswer: 1,
    explanation: "El ciclo oxida los carbonos del acetil-CoA y genera NADH y FADH2, que posteriormente pueden transferir electrones a la cadena respiratoria.",
    keyConcept: "Ciclo de Krebs → oxidación de acetil-CoA y producción de NADH/FADH2."
},

{
    id: 615,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "cadena-respiratoria",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Si la cadena de transporte de electrones mitocondrial deja de transferir electrones al oxígeno, ¿qué proceso se afecta directamente?",
    options: [
        "La secuencia de nucleótidos del ADN",
        "La formación de enlaces peptídicos en ribosomas",
        "El establecimiento del gradiente de protones utilizado para sintetizar ATP",
        "La absorción intestinal de todos los nutrientes"
    ],
    correctAnswer: 2,
    explanation: "El transporte de electrones impulsa el bombeo de protones a través de la membrana mitocondrial interna. Si se detiene, disminuye el gradiente electroquímico que utiliza la ATP sintasa.",
    keyConcept: "Cadena respiratoria → gradiente de protones → síntesis de ATP."
},

{
    id: 616,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "fosforilacion-oxidativa",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Un compuesto permite que los protones regresen a la matriz mitocondrial sin atravesar la ATP sintasa. ¿Qué consecuencia es esperable?",
    options: [
        "Aumento obligatorio de la síntesis de glucógeno",
        "Producción directa de ADN",
        "Bloqueo de todos los procesos citosólicos",
        "Disminución de la eficiencia de síntesis de ATP"
    ],
    correctAnswer: 3,
    explanation: "Si los protones regresan sin impulsar la ATP sintasa, parte de la energía del gradiente se disipa y disminuye la eficiencia de la fosforilación oxidativa.",
    keyConcept: "Desacoplar el gradiente de protones reduce la producción eficiente de ATP."
},

{
    id: 617,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glucogeno",
    difficulty: "medio",
    type: "aplicacion",
    question: "Después de una comida rica en carbohidratos, parte de la glucosa excedente puede almacenarse temporalmente en hígado y músculo. ¿En qué forma?",
    options: [
        "Glucógeno",
        "Colesterol",
        "ADN",
        "Urea"
    ],
    correctAnswer: 0,
    explanation: "El glucógeno es el polisacárido de reserva de glucosa en animales y se almacena principalmente en hígado y músculo.",
    keyConcept: "Glucógeno = reserva de glucosa en hígado y músculo."
},

{
    id: 618,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "gluconeogenesis",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Tras varias horas sin consumir alimentos, el glucógeno hepático comienza a disminuir. ¿Qué proceso permite sintetizar glucosa a partir de precursores no glucídicos?",
    options: [
        "Glucólisis",
        "Gluconeogénesis",
        "Beta-oxidación",
        "Glucogenogénesis"
    ],
    correctAnswer: 1,
    explanation: "La gluconeogénesis permite formar glucosa utilizando precursores como lactato, glicerol y determinados aminoácidos.",
    keyConcept: "Gluconeogénesis = síntesis de glucosa a partir de precursores no glucídicos."
},

{
    id: 619,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "lipidos",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué característica de los fosfolípidos favorece la formación espontánea de bicapas en un medio acuoso?",
    options: [
        "Todos sus grupos son hidrofóbicos",
        "Carecen completamente de ácidos grasos",
        "Poseen una región hidrofílica y otra hidrofóbica",
        "Son polímeros formados por aminoácidos"
    ],
    correctAnswer: 2,
    explanation: "Los fosfolípidos son anfipáticos: sus cabezas polares interactúan con el agua mientras sus colas hidrofóbicas tienden a asociarse entre sí.",
    keyConcept: "El carácter anfipático de los fosfolípidos permite formar bicapas."
},

{
    id: 620,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "beta-oxidacion",
    difficulty: "medio",
    type: "integracion",
    question: "Durante un periodo prolongado de demanda energética, los ácidos grasos almacenados pueden utilizarse como combustible. ¿Qué proceso los degrada progresivamente para producir unidades de acetil-CoA?",
    options: [
        "Glucogenólisis",
        "Transcripción",
        "Traducción",
        "Beta-oxidación"
    ],
    correctAnswer: 3,
    explanation: "La beta-oxidación degrada ácidos grasos en ciclos sucesivos y genera acetil-CoA, además de NADH y FADH2.",
    keyConcept: "Beta-oxidación → degradación de ácidos grasos."
},

{
    id: 621,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "lipoproteinas",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Por qué los triacilglicéridos y el colesterol necesitan asociarse con lipoproteínas para circular eficazmente por el plasma?",
    options: [
        "Porque presentan baja solubilidad en el medio acuoso plasmático",
        "Porque son moléculas con carga eléctrica muy alta",
        "Porque el plasma contiene exclusivamente lípidos",
        "Porque solo pueden existir dentro de eritrocitos"
    ],
    correctAnswer: 0,
    explanation: "Muchos lípidos son poco solubles en agua. Las lipoproteínas permiten transportarlos en el medio acuoso de la sangre.",
    keyConcept: "Las lipoproteínas permiten transportar lípidos hidrofóbicos en plasma."
},

{
    id: 622,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "aminoacidos-metabolismo",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Durante el catabolismo de aminoácidos se genera nitrógeno que, en exceso, puede resultar tóxico. ¿Qué compuesto permite al organismo humano eliminar una proporción importante de ese nitrógeno por la orina?",
    options: [
        "Glucógeno",
        "Urea",
        "Colesterol",
        "Piruvato"
    ],
    correctAnswer: 1,
    explanation: "El nitrógeno derivado del metabolismo de aminoácidos puede incorporarse a urea, que posteriormente es eliminada principalmente por los riñones.",
    keyConcept: "Urea = vía importante para eliminar nitrógeno procedente del catabolismo de aminoácidos."
},

{
    id: 623,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "acidos-nucleicos",
    difficulty: "medio",
    type: "comparacion",
    question: "¿Qué característica distingue al ARN del ADN en cuanto al azúcar presente en sus nucleótidos?",
    options: [
        "El ARN contiene glucosa y el ADN fructosa",
        "Ambos contienen exclusivamente desoxirribosa",
        "El ARN contiene ribosa y el ADN desoxirribosa",
        "El ADN carece de cualquier azúcar"
    ],
    correctAnswer: 2,
    explanation: "Los nucleótidos del ARN contienen ribosa, mientras que los del ADN contienen desoxirribosa.",
    keyConcept: "ARN → ribosa; ADN → desoxirribosa."
},

{
    id: 624,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "expresion-genica",
    difficulty: "medio",
    type: "aplicacion",
    question: "Durante la síntesis de proteínas, ¿qué función desempeña principalmente el ARN de transferencia (ARNt)?",
    options: [
        "Transportar aminoácidos al ribosoma y reconocer codones del ARNm mediante su anticodón",
        "Almacenar permanentemente la información genética de la célula",
        "Catalizar la replicación completa del ADN nuclear",
        "Transportar proteínas recién sintetizadas hacia el núcleo"
    ],
    correctAnswer: 0,
    explanation: "El ARNt transporta aminoácidos específicos hacia el ribosoma. Su anticodón reconoce de manera complementaria un codón del ARNm, permitiendo incorporar el aminoácido correspondiente durante la traducción.",
    keyConcept: "ARNt → transporta aminoácidos y reconoce codones mediante el anticodón."
},

{
    id: 625,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "transcripcion",
    difficulty: "medio",
    type: "conceptual",
    question: "Durante la expresión de un gen, ¿qué proceso utiliza una secuencia de ADN como molde para producir una molécula de ARN?",
    options: [
        "Transcripción",
        "Traducción",
        "Replicación cromosómica",
        "Beta-oxidación"
    ],
    correctAnswer: 0,
    explanation: "En la transcripción, una ARN polimerasa utiliza una hebra de ADN como molde para sintetizar ARN.",
    keyConcept: "Transcripción = transferencia de información de ADN a ARN."
},

{
    id: 626,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "traduccion",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una molécula de ARNm ya fue sintetizada y procesada. ¿Qué estructura celular interpreta sus codones para dirigir el ensamblaje de un polipéptido?",
    options: [
        "Lisosoma",
        "Ribosoma",
        "Centrosoma",
        "Peroxisoma"
    ],
    correctAnswer: 1,
    explanation: "Los ribosomas leen los codones del ARNm y coordinan la incorporación de aminoácidos durante la traducción.",
    keyConcept: "Ribosoma = maquinaria central de la traducción."
},

{
    id: 627,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "mutaciones",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Una sustitución de un nucleótido modifica un codón del ARNm, pero el nuevo codón especifica exactamente el mismo aminoácido. ¿Cómo puede explicarse?",
    options: [
        "Todos los codones codifican el mismo aminoácido",
        "La traducción no utiliza codones",
        "El código genético es degenerado y distintos codones pueden especificar el mismo aminoácido",
        "Los aminoácidos determinan retroactivamente la secuencia del ADN"
    ],
    correctAnswer: 2,
    explanation: "El código genético es degenerado: varios codones diferentes pueden codificar un mismo aminoácido. Por ello existen sustituciones que no modifican la secuencia proteica.",
    keyConcept: "Degeneración del código genético → varios codones pueden codificar un mismo aminoácido."
},

{
    id: 628,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "cofactores",
    difficulty: "medio",
    type: "conceptual",
    question: "Una enzima requiere un ion metálico para alcanzar su actividad catalítica normal. ¿Cómo se clasifica ese componente auxiliar?",
    options: [
        "Sustrato",
        "Producto",
        "Polipéptido",
        "Cofactor"
    ],
    correctAnswer: 3,
    explanation: "Los cofactores son componentes no proteicos necesarios para la actividad de determinadas enzimas y pueden incluir iones metálicos.",
    keyConcept: "Cofactor = componente no proteico necesario para la función de algunas enzimas."
},

{
    id: 629,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "metabolismo-integrado",
    difficulty: "dificil",
    type: "caso",
    question: "Después de una comida abundante, aumenta la disponibilidad de glucosa y la señal de insulina. ¿Qué patrón metabólico es más congruente con el estado alimentado?",
    options: [
        "Favorecer almacenamiento de energía y síntesis de reservas",
        "Activar exclusivamente la degradación de reservas",
        "Impedir la entrada de glucosa en cualquier tejido",
        "Detener toda síntesis de lípidos y glucógeno"
    ],
    correctAnswer: 0,
    explanation: "En el estado alimentado predominan señales anabólicas que favorecen utilización de nutrientes y almacenamiento de energía, incluyendo síntesis de glucógeno y, cuando corresponde, lípidos.",
    keyConcept: "Estado alimentado → predominio de almacenamiento y procesos anabólicos."
},

{
    id: 630,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "errores-metabolicos",
    difficulty: "dificil",
    type: "caso",
    question: "Una alteración genética provoca pérdida casi completa de una enzima situada en una vía metabólica. ¿Qué patrón bioquímico sería más razonable buscar alrededor de la reacción afectada?",
    options: [
        "Desaparición de todas las moléculas celulares",
        "Acumulación del sustrato y disminución del producto de esa reacción",
        "Aumento obligatorio de todos los productos metabólicos",
        "Conversión espontánea del sustrato en ADN"
    ],
    correctAnswer: 1,
    explanation: "Cuando una reacción queda limitada por deficiencia enzimática, puede acumularse el compuesto previo al bloqueo y reducirse la formación del producto y de metabolitos posteriores.",
    keyConcept: "Bloqueo enzimático → posible acumulación de sustrato y déficit de producto."
},

// ============================================================
// BIOQUÍMICA — TANDA 2
// IDs 631–660
// ============================================================

{
    id: 631,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "carbohidratos",
    difficulty: "medio",
    type: "clasificacion",
    question: "¿Cuál de las siguientes moléculas es un disacárido formado por glucosa y galactosa?",
    options: [
        "Almidón",
        "Lactosa",
        "Glucógeno",
        "Fructosa"
    ],
    correctAnswer: 1,
    explanation: "La lactosa está constituida por glucosa y galactosa. Es el principal carbohidrato de la leche.",
    keyConcept: "Lactosa = glucosa + galactosa."
},

{
    id: 632,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "carbohidratos",
    difficulty: "medio",
    type: "comparacion",
    question: "El almidón y el glucógeno están formados principalmente por glucosa. ¿Cuál es una diferencia importante entre ellos?",
    options: [
        "El almidón contiene aminoácidos y el glucógeno nucleótidos",
        "El glucógeno solo existe en bacterias",
        "El almidón es una reserva vegetal y el glucógeno una reserva animal",
        "El glucógeno carece de enlaces covalentes"
    ],
    correctAnswer: 2,
    explanation: "Ambos son polisacáridos de glucosa, pero el almidón funciona principalmente como reserva vegetal y el glucógeno como reserva en animales.",
    keyConcept: "Almidón → reserva vegetal; glucógeno → reserva animal."
},

{
    id: 633,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "digestion-carbohidratos",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una persona presenta deficiencia de lactasa intestinal. ¿Qué proceso se afecta directamente después de consumir leche?",
    options: [
        "La hidrólisis de lactosa en sus monosacáridos",
        "La síntesis de ADN",
        "La beta-oxidación de ácidos grasos",
        "La formación de enlaces peptídicos"
    ],
    correctAnswer: 0,
    explanation: "La lactasa hidroliza la lactosa para producir glucosa y galactosa. Su deficiencia dificulta la digestión de este disacárido.",
    keyConcept: "Lactasa → hidrólisis intestinal de lactosa."
},

{
    id: 634,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "via-pentosas",
    difficulty: "dificil",
    type: "conceptual",
    question: "¿Qué producto de la vía de las pentosas fosfato resulta especialmente importante para mantener sistemas celulares reductores y participar en biosíntesis?",
    options: [
        "ADN polimerasa",
        "Urea",
        "Pepsina",
        "NADPH"
    ],
    correctAnswer: 3,
    explanation: "La vía de las pentosas fosfato genera NADPH, utilizado en reacciones reductoras y en mecanismos de protección frente al estrés oxidativo.",
    keyConcept: "Vía de pentosas fosfato → fuente importante de NADPH."
},

{
    id: 635,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glucogenolisis",
    difficulty: "medio",
    type: "integracion",
    question: "Durante un periodo breve sin ingerir alimentos, ¿qué proceso hepático permite movilizar rápidamente la glucosa almacenada en forma de glucógeno?",
    options: [
        "Lipogénesis",
        "Glucogenólisis",
        "Traducción",
        "Cetogénesis"
    ],
    correctAnswer: 1,
    explanation: "La glucogenólisis degrada el glucógeno almacenado. En el hígado contribuye al mantenimiento de la glucosa sanguínea durante periodos iniciales de ayuno.",
    keyConcept: "Glucogenólisis = movilización del glucógeno almacenado."
},

{
    id: 636,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glucogeno-hepatico-muscular",
    difficulty: "dificil",
    type: "comparacion",
    question: "¿Qué diferencia funcional existe entre las reservas de glucógeno hepático y muscular?",
    options: [
        "El glucógeno muscular se utiliza principalmente para obtener colesterol",
        "El glucógeno hepático solo puede utilizarse durante la digestión",
        "El hepático puede contribuir a mantener la glucemia, mientras el muscular abastece principalmente al propio músculo",
        "Ambos tienen funciones completamente independientes del metabolismo energético"
    ],
    correctAnswer: 2,
    explanation: "El hígado puede aportar glucosa a la circulación, mientras que el glucógeno muscular se utiliza principalmente como combustible local durante la contracción.",
    keyConcept: "Glucógeno hepático → glucemia; muscular → combustible local."
},

{
    id: 637,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "fructosa",
    difficulty: "medio",
    type: "clasificacion",
    question: "¿Cómo se clasifica bioquímicamente la fructosa?",
    options: [
        "Monosacárido",
        "Disacárido",
        "Polisacárido",
        "Aminoácido"
    ],
    correctAnswer: 0,
    explanation: "La fructosa es un monosacárido de seis carbonos presente de forma natural en diversos alimentos.",
    keyConcept: "Fructosa = monosacárido."
},

{
    id: 638,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "lipidos",
    difficulty: "medio",
    type: "estructura",
    question: "¿Qué componentes forman un triacilglicérido?",
    options: [
        "Tres aminoácidos y una ribosa",
        "Tres nucleótidos y colesterol",
        "Una glucosa y tres fosfatos",
        "Glicerol unido a tres ácidos grasos"
    ],
    correctAnswer: 3,
    explanation: "Los triacilglicéridos están constituidos por una molécula de glicerol esterificada con tres ácidos grasos.",
    keyConcept: "Triacilglicérido = glicerol + tres ácidos grasos."
},

{
    id: 639,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "acidos-grasos",
    difficulty: "medio",
    type: "comparacion",
    question: "¿Qué característica distingue a un ácido graso insaturado de uno saturado?",
    options: [
        "Carece completamente de carbono",
        "Presenta uno o más dobles enlaces carbono-carbono",
        "Contiene necesariamente nitrógeno",
        "Está formado por nucleótidos"
    ],
    correctAnswer: 1,
    explanation: "Los ácidos grasos insaturados contienen uno o más dobles enlaces en su cadena hidrocarbonada; los saturados no los presentan.",
    keyConcept: "Insaturación = presencia de dobles enlaces C=C."
},

{
    id: 640,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "colesterol",
    difficulty: "medio",
    type: "integracion",
    question: "Además de formar parte de las membranas celulares, ¿para qué sirve el colesterol como precursor?",
    options: [
        "Para producir directamente glucógeno",
        "Para formar la secuencia primaria de proteínas",
        "Para sintetizar moléculas como hormonas esteroideas",
        "Para replicar cromosomas sin enzimas"
    ],
    correctAnswer: 2,
    explanation: "El colesterol es precursor de moléculas biológicamente importantes, entre ellas hormonas esteroideas, ácidos biliares y vitamina D.",
    keyConcept: "Colesterol → precursor de diversos compuestos esteroideos."
},

{
    id: 641,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "lipolisis",
    difficulty: "medio",
    type: "aplicacion",
    question: "Cuando el tejido adiposo moviliza sus reservas energéticas, ¿qué proceso libera ácidos grasos a partir de triacilglicéridos almacenados?",
    options: [
        "Lipólisis",
        "Glucogénesis",
        "Transcripción",
        "Replicación"
    ],
    correctAnswer: 0,
    explanation: "La lipólisis hidroliza triacilglicéridos almacenados y libera ácidos grasos y glicerol.",
    keyConcept: "Lipólisis → movilización de triacilglicéridos."
},

{
    id: 642,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "cetogenesis",
    difficulty: "dificil",
    type: "integracion",
    question: "Durante un ayuno prolongado aumenta considerablemente la oxidación hepática de ácidos grasos. ¿Qué combustible alternativo puede producir el hígado a partir del exceso de acetil-CoA?",
    options: [
        "ADN",
        "Cuerpos cetónicos",
        "Glucógeno muscular",
        "Hemoglobina"
    ],
    correctAnswer: 1,
    explanation: "Durante condiciones de elevada oxidación de grasas, el hígado puede convertir acetil-CoA en cuerpos cetónicos, utilizados por otros tejidos como combustible.",
    keyConcept: "Cetogénesis → formación hepática de cuerpos cetónicos."
},

{
    id: 643,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "lipogenesis",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Una persona mantiene durante un periodo prolongado una ingesta energética superior a sus necesidades. ¿Qué destino puede tener parte del exceso de carbono disponible?",
    options: [
        "Transformarse exclusivamente en ADN",
        "Eliminarse siempre sin metabolismo",
        "Utilizarse para sintetizar ácidos grasos y almacenar triacilglicéridos",
        "Convertirse únicamente en urea"
    ],
    correctAnswer: 2,
    explanation: "Cuando existe abundancia energética, intermediarios metabólicos pueden destinarse a la síntesis de ácidos grasos y posteriormente almacenarse como triacilglicéridos.",
    keyConcept: "Exceso energético → puede favorecer lipogénesis y almacenamiento."
},

{
    id: 644,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "membranas",
    difficulty: "medio",
    type: "razonamiento",
    question: "¿Qué efecto general puede tener un mayor contenido de ácidos grasos insaturados en los fosfolípidos de una membrana?",
    options: [
        "Eliminar todas las proteínas de membrana",
        "Convertir la membrana en una pared rígida",
        "Impedir cualquier movimiento molecular",
        "Favorecer mayor fluidez al dificultar el empaquetamiento de las cadenas"
    ],
    correctAnswer: 3,
    explanation: "Los dobles enlaces, especialmente cis, generan curvaturas en las cadenas y dificultan su empaquetamiento estrecho, favoreciendo la fluidez.",
    keyConcept: "Mayor insaturación suele favorecer fluidez de membrana."
},

{
    id: 645,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "proteinas",
    difficulty: "medio",
    type: "clasificacion",
    question: "¿Cuál de las siguientes proteínas cumple principalmente una función estructural en tejidos conectivos?",
    options: [
        "Colágeno",
        "Insulina",
        "Amilasa",
        "Hemoglobina"
    ],
    correctAnswer: 0,
    explanation: "El colágeno es una proteína fibrosa que proporciona resistencia estructural a numerosos tejidos conectivos.",
    keyConcept: "Colágeno → proteína estructural."
},

{
    id: 646,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "hemoglobina",
    difficulty: "dificil",
    type: "estructura-funcion",
    question: "La hemoglobina funcional está formada por varias cadenas polipeptídicas asociadas. ¿Qué nivel de estructura proteica describe esa organización?",
    options: [
        "Primaria",
        "Cuaternaria",
        "Secundaria exclusivamente",
        "Ninguna estructura proteica"
    ],
    correctAnswer: 1,
    explanation: "La estructura cuaternaria describe la asociación de múltiples subunidades polipeptídicas para formar un complejo funcional.",
    keyConcept: "Estructura cuaternaria = asociación de varias cadenas polipeptídicas."
},

{
    id: 647,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "enlace-peptidico",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué tipo de enlace covalente une consecutivamente a los aminoácidos dentro de una cadena polipeptídica?",
    options: [
        "Fosfodiéster",
        "Glucosídico",
        "Peptídico",
        "Fosfolipídico"
    ],
    correctAnswer: 2,
    explanation: "El enlace peptídico se establece entre el grupo carboxilo de un aminoácido y el grupo amino de otro.",
    keyConcept: "Enlace peptídico → unión covalente entre aminoácidos."
},

{
    id: 648,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "proteolisis",
    difficulty: "medio",
    type: "aplicacion",
    question: "¿Qué ocurre durante la proteólisis?",
    options: [
        "Se sintetizan nucleótidos a partir de glucosa",
        "Se forman triacilglicéridos",
        "Se duplican cromosomas",
        "Se rompen enlaces peptídicos y se degradan proteínas"
    ],
    correctAnswer: 3,
    explanation: "La proteólisis comprende la ruptura de enlaces peptídicos y permite degradar proteínas en péptidos más pequeños o aminoácidos.",
    keyConcept: "Proteólisis = degradación de proteínas."
},

{
    id: 649,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "aminoacidos-esenciales",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué significa que un aminoácido sea esencial en la dieta humana?",
    options: [
        "Que el organismo no puede sintetizarlo en cantidad suficiente y debe obtenerlo de la alimentación",
        "Que únicamente puede utilizarse para formar glucosa",
        "Que nunca forma parte de proteínas",
        "Que el organismo lo produce siempre en exceso"
    ],
    correctAnswer: 0,
    explanation: "Los aminoácidos esenciales no se sintetizan en cantidades suficientes para cubrir las necesidades y deben obtenerse mediante la dieta.",
    keyConcept: "Aminoácido esencial → requiere aporte dietético suficiente."
},

{
    id: 650,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "transaminacion",
    difficulty: "dificil",
    type: "conceptual",
    question: "¿Qué ocurre fundamentalmente en una reacción de transaminación?",
    options: [
        "Un ácido graso recibe una molécula de glucosa",
        "Se transfiere un grupo amino entre un aminoácido y un cetoácido",
        "El ADN se transforma en ARN",
        "Se hidroliza un triacilglicérido"
    ],
    correctAnswer: 1,
    explanation: "Las transaminasas transfieren grupos amino entre aminoácidos y cetoácidos, proceso central en el metabolismo de aminoácidos.",
    keyConcept: "Transaminación → transferencia de grupos amino."
},

{
    id: 651,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "vitaminas",
    difficulty: "medio",
    type: "clasificacion",
    question: "¿Cuál de las siguientes vitaminas pertenece al grupo de vitaminas liposolubles?",
    options: [
        "Vitamina C",
        "Vitamina B1",
        "Vitamina D",
        "Vitamina B12"
    ],
    correctAnswer: 2,
    explanation: "Las vitaminas A, D, E y K son liposolubles. Las vitaminas del complejo B y la vitamina C son hidrosolubles.",
    keyConcept: "Vitaminas liposolubles: A, D, E y K."
},

{
    id: 652,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "coenzimas",
    difficulty: "dificil",
    type: "integracion",
    question: "Muchas vitaminas del complejo B son importantes metabólicamente porque sus derivados pueden funcionar como:",
    options: [
        "Cromosomas",
        "Reservas principales de glucógeno",
        "Fosfolípidos estructurales",
        "Coenzimas o componentes de coenzimas"
    ],
    correctAnswer: 3,
    explanation: "Diversas vitaminas B originan coenzimas que participan en transferencia de electrones o grupos químicos durante reacciones metabólicas.",
    keyConcept: "Muchas vitaminas B participan en metabolismo mediante coenzimas."
},

{
    id: 653,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "oxidacion-reduccion",
    difficulty: "medio",
    type: "conceptual",
    question: "En una reacción de oxidación-reducción, una molécula que pierde electrones experimenta:",
    options: [
        "Oxidación",
        "Reducción",
        "Hidrólisis obligatoria",
        "Polimerización"
    ],
    correctAnswer: 0,
    explanation: "La oxidación implica pérdida de electrones, mientras que la reducción implica ganancia de electrones.",
    keyConcept: "Oxidación = pérdida de electrones; reducción = ganancia."
},

{
    id: 654,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "NAD",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Cuando NAD+ acepta electrones durante una reacción metabólica, ¿en qué forma se convierte?",
    options: [
        "ATP",
        "NADH",
        "ADN",
        "Acetil-CoA"
    ],
    correctAnswer: 1,
    explanation: "NAD+ funciona como aceptor de electrones y, al reducirse, forma NADH, que puede transportar esos electrones hacia otras reacciones.",
    keyConcept: "NAD+ reducido → NADH."
},

{
    id: 655,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "homeostasis-glucosa",
    difficulty: "dificil",
    type: "caso",
    question: "Tras una comida, la concentración sanguínea de glucosa aumenta. ¿Qué efecto metabólico general de la insulina contribuye a restablecer la homeostasis?",
    options: [
        "Estimular exclusivamente la producción hepática de glucosa",
        "Bloquear permanentemente el metabolismo de carbohidratos",
        "Favorecer utilización y almacenamiento de glucosa en tejidos sensibles",
        "Impedir toda síntesis de glucógeno"
    ],
    correctAnswer: 2,
    explanation: "La insulina favorece procesos asociados al estado alimentado, incluyendo captación de glucosa en tejidos sensibles y almacenamiento energético.",
    keyConcept: "Insulina → favorece utilización y almacenamiento de nutrientes."
},

{
    id: 656,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glucagon",
    difficulty: "dificil",
    type: "caso",
    question: "Durante el ayuno disminuye la glucosa sanguínea y aumenta la señal de glucagón. ¿Qué respuesta hepática resulta coherente con este estado?",
    options: [
        "Detener cualquier producción de glucosa",
        "Convertir toda la glucosa en ácidos grasos",
        "Bloquear simultáneamente glucogenólisis y gluconeogénesis",
        "Favorecer vías que contribuyen a mantener glucosa disponible en sangre"
    ],
    correctAnswer: 3,
    explanation: "El glucagón promueve respuestas hepáticas propias del ayuno, entre ellas movilización de glucógeno y producción de glucosa.",
    keyConcept: "Glucagón → respuesta hepática orientada a mantener glucemia."
},

{
    id: 657,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "marcadores-enzimaticos",
    difficulty: "dificil",
    type: "aplicacion-clinica",
    question: "¿Por qué la medición de determinadas enzimas en sangre puede aportar información sobre lesión de un tejido?",
    options: [
        "Porque el daño celular puede liberar al plasma moléculas que normalmente se encuentran en mayor concentración dentro de las células",
        "Porque cualquier enzima elevada identifica de manera absoluta una sola enfermedad",
        "Porque las enzimas sanguíneas nunca cambian en personas sanas",
        "Porque una enzima elevada demuestra siempre una alteración genética"
    ],
    correctAnswer: 0,
    explanation: "La lesión celular puede aumentar la liberación de determinadas enzimas. Su interpretación depende del tejido, patrón, magnitud y contexto clínico.",
    keyConcept: "Daño celular puede modificar concentraciones plasmáticas de enzimas."
},

{
    id: 658,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "bilirrubina",
    difficulty: "dificil",
    type: "integracion-clinica",
    question: "La degradación del grupo hemo de la hemoglobina contribuye finalmente a la formación de ¿qué pigmento que posteriormente debe ser procesado y eliminado?",
    options: [
        "Glucógeno",
        "Bilirrubina",
        "Insulina",
        "Creatina"
    ],
    correctAnswer: 1,
    explanation: "El catabolismo del hemo genera bilirrubina, que es transportada al hígado, procesada y finalmente eliminada principalmente a través de la bilis.",
    keyConcept: "Catabolismo del hemo → bilirrubina."
},

{
    id: 659,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "albumina",
    difficulty: "medio",
    type: "funcion",
    question: "¿Cuál es una función importante de la albúmina plasmática?",
    options: [
        "Almacenar la información genética",
        "Catalizar la replicación del ADN",
        "Contribuir a la presión oncótica plasmática y transportar diversas moléculas",
        "Formar directamente eritrocitos"
    ],
    correctAnswer: 2,
    explanation: "La albúmina es una proteína plasmática abundante que contribuye de manera importante a la presión oncótica y transporta diversas sustancias.",
    keyConcept: "Albúmina → presión oncótica y transporte plasmático."
},

{
    id: 660,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "estres-oxidativo",
    difficulty: "dificil",
    type: "razonamiento",
    question: "¿Qué describe mejor el estrés oxidativo?",
    options: [
        "La ausencia completa de oxígeno en cualquier célula",
        "La producción normal de ATP durante el reposo",
        "La síntesis de proteínas en el ribosoma",
        "Un desequilibrio en el que especies oxidantes superan la capacidad de los sistemas de defensa y pueden dañar biomoléculas"
    ],
    correctAnswer: 3,
    explanation: "El estrés oxidativo aparece cuando la producción de especies oxidantes supera suficientemente las defensas antioxidantes, favoreciendo daño en lípidos, proteínas y ácidos nucleicos.",
    keyConcept: "Estrés oxidativo = desequilibrio entre oxidantes y defensas antioxidantes."
},

// ============================================================
// BIOQUÍMICA — TANDA 3
// IDs 661–690
// ============================================================

{
    id: 661,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "cinetica-enzimatica",
    difficulty: "dificil",
    type: "interpretacion",
    question: "Una enzima alcanza prácticamente la misma velocidad de reacción aunque se siga aumentando mucho la concentración de sustrato. ¿Cuál es la explicación más probable?",
    options: [
        "La enzima se convirtió en producto",
        "La mayoría de sus sitios activos están ocupados",
        "El sustrato dejó de tener enlaces químicos",
        "La reacción perdió todas sus moléculas de agua"
    ],
    correctAnswer: 1,
    explanation: "Cuando la concentración de sustrato es suficientemente alta, la mayor parte de los sitios activos permanece ocupada y la velocidad se aproxima a su valor máximo.",
    keyConcept: "Saturación enzimática → aproximación a Vmax."
},

{
    id: 662,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "cinetica-enzimatica",
    difficulty: "dificil",
    type: "conceptual",
    question: "En el modelo de Michaelis-Menten, ¿qué representa Km para una enzima que sigue este comportamiento?",
    options: [
        "La cantidad total de ATP producido",
        "La masa molecular de la enzima",
        "La concentración de sustrato a la que la velocidad es la mitad de Vmax",
        "La temperatura a la que la proteína se desnaturaliza"
    ],
    correctAnswer: 2,
    explanation: "Km corresponde a la concentración de sustrato necesaria para alcanzar la mitad de la velocidad máxima en el modelo de Michaelis-Menten.",
    keyConcept: "Km → [S] cuando v = 1/2 Vmax."
},

{
    id: 663,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "inhibicion-enzimatica",
    difficulty: "dificil",
    type: "comparacion",
    question: "Un inhibidor se une a una región distinta del sitio activo y disminuye la capacidad catalítica de la enzima. Aumentar mucho el sustrato no recupera la velocidad máxima original. ¿Qué mecanismo es más compatible?",
    options: [
        "Inhibición no competitiva",
        "Activación por sustrato",
        "Síntesis de glucógeno",
        "Transaminación"
    ],
    correctAnswer: 0,
    explanation: "En la inhibición no competitiva ideal, el inhibidor reduce la actividad catalítica sin competir directamente por el sitio activo, por lo que aumentar el sustrato no restaura Vmax.",
    keyConcept: "Inhibición no competitiva → Vmax disminuye."
},

{
    id: 664,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "regulacion-alosterica",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Una molécula reguladora se une a una enzima lejos del sitio activo y modifica su actividad al cambiar su conformación. ¿Qué tipo de regulación describe?",
    options: [
        "Proteólisis digestiva",
        "Replicación",
        "Difusión simple",
        "Regulación alostérica"
    ],
    correctAnswer: 3,
    explanation: "Los efectores alostéricos se unen a sitios reguladores distintos del sitio activo y modifican la conformación y actividad de la enzima.",
    keyConcept: "Alosterismo → regulación mediante unión en un sitio distinto del activo."
},

{
    id: 665,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "termodinamica",
    difficulty: "medio",
    type: "conceptual",
    question: "Una reacción presenta una variación de energía libre de Gibbs negativa en determinadas condiciones celulares. ¿Qué indica este dato?",
    options: [
        "La reacción es termodinámicamente favorable en esas condiciones",
        "La reacción necesita obligatoriamente una enzima para existir",
        "La reacción no puede ocurrir nunca",
        "Todos sus productos poseen energía igual a cero"
    ],
    correctAnswer: 0,
    explanation: "Un ΔG negativo indica que el proceso es exergónico y termodinámicamente favorable bajo las condiciones especificadas.",
    keyConcept: "ΔG < 0 → proceso termodinámicamente favorable."
},

{
    id: 666,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "acoplamiento-energetico",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Una reacción biosintética posee ΔG positivo y por sí sola no es favorable. ¿Cómo puede realizarse dentro de la célula?",
    options: [
        "Eliminando todas las enzimas",
        "Acoplándola a una reacción suficientemente favorable, como la hidrólisis de ATP",
        "Convirtiendo el producto en ADN",
        "Disminuyendo a cero la concentración de agua"
    ],
    correctAnswer: 1,
    explanation: "Las células pueden acoplar una reacción endergónica a otra exergónica de modo que el ΔG global del proceso resulte favorable.",
    keyConcept: "Acoplamiento energético → la suma de ΔG determina la favorabilidad global."
},

{
    id: 667,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "fosforilacion-sustrato",
    difficulty: "dificil",
    type: "comparacion",
    question: "¿Qué distingue a la fosforilación a nivel de sustrato de la fosforilación oxidativa?",
    options: [
        "Solo ocurre en el núcleo",
        "Necesita siempre oxígeno molecular de manera directa",
        "Produce ATP mediante transferencia directa de un fosfato desde un intermediario de alta energía",
        "Utiliza obligatoriamente la ATP sintasa"
    ],
    correctAnswer: 2,
    explanation: "En la fosforilación a nivel de sustrato, un intermediario fosforilado transfiere directamente un grupo fosfato al ADP.",
    keyConcept: "Fosforilación a nivel de sustrato → transferencia directa de fosfato a ADP."
},

{
    id: 668,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "mitocondria",
    difficulty: "dificil",
    type: "estructura-funcion",
    question: "¿Por qué la membrana mitocondrial interna es esencial para la fosforilación oxidativa?",
    options: [
        "Porque almacena cromosomas nucleares",
        "Porque sintetiza todos los aminoácidos",
        "Porque degrada glucógeno por sí sola",
        "Porque permite mantener una separación de protones y contiene componentes de la cadena respiratoria y ATP sintasa"
    ],
    correctAnswer: 3,
    explanation: "La membrana interna contiene la cadena de transporte de electrones y ATP sintasa, además de permitir establecer el gradiente electroquímico de protones.",
    keyConcept: "Membrana mitocondrial interna → cadena respiratoria + gradiente de H+ + ATP sintasa."
},

{
    id: 669,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "lanzaderas-metabolicas",
    difficulty: "dificil",
    type: "integracion",
    question: "El NADH producido en el citosol no atraviesa libremente la membrana mitocondrial interna. ¿Cómo pueden aprovecharse sus electrones para la respiración mitocondrial?",
    options: [
        "Mediante sistemas lanzadera que transfieren sus equivalentes reductores",
        "Transformando NADH directamente en ADN",
        "Transportando la molécula completa a través de cualquier poro",
        "Convirtiendo NADH en glucógeno"
    ],
    correctAnswer: 0,
    explanation: "Sistemas como las lanzaderas malato-aspartato y glicerol-3-fosfato permiten transferir equivalentes reductores del citosol hacia la mitocondria.",
    keyConcept: "Lanzaderas → transferencia de equivalentes reductores citosólicos."
},

{
    id: 670,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "piruvato-deshidrogenasa",
    difficulty: "dificil",
    type: "integracion",
    question: "¿Qué reacción conecta directamente la glucólisis con el ciclo del ácido cítrico en condiciones aerobias?",
    options: [
        "Conversión de glucosa en glucógeno",
        "Conversión oxidativa de piruvato en acetil-CoA",
        "Conversión de colesterol en fosfolípidos",
        "Hidrólisis de proteínas"
    ],
    correctAnswer: 1,
    explanation: "El complejo piruvato deshidrogenasa convierte el piruvato en acetil-CoA, que puede ingresar al ciclo del ácido cítrico.",
    keyConcept: "Piruvato → acetil-CoA conecta glucólisis con ciclo de Krebs."
},

{
    id: 671,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "ciclo-cori",
    difficulty: "dificil",
    type: "integracion",
    question: "Durante ejercicio intenso, el músculo produce lactato. Parte de este lactato llega al hígado, donde puede utilizarse para formar glucosa que vuelve a la circulación. ¿Qué relación metabólica describe?",
    options: [
        "Ciclo de la urea",
        "Beta-oxidación",
        "Ciclo de Cori",
        "Síntesis de colesterol"
    ],
    correctAnswer: 2,
    explanation: "El ciclo de Cori conecta la producción periférica de lactato con su utilización hepática como precursor gluconeogénico.",
    keyConcept: "Ciclo de Cori → lactato periférico ↔ gluconeogénesis hepática."
},

{
    id: 672,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "ciclo-alanina",
    difficulty: "dificil",
    type: "integracion",
    question: "El músculo puede transportar hacia el hígado carbono y nitrógeno en forma de un aminoácido que posteriormente contribuye a gluconeogénesis y eliminación de nitrógeno. ¿Cuál es?",
    options: [
        "Colesterol",
        "Glicerol",
        "Lactosa",
        "Alanina"
    ],
    correctAnswer: 3,
    explanation: "En el ciclo glucosa-alanina, la alanina transporta nitrógeno y esqueletos carbonados desde músculo hacia hígado.",
    keyConcept: "Ciclo glucosa-alanina → transporte de nitrógeno y carbono músculo-hígado."
},

{
    id: 673,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "ciclo-urea",
    difficulty: "dificil",
    type: "funcion",
    question: "¿Cuál es la finalidad metabólica principal del ciclo de la urea?",
    options: [
        "Convertir nitrógeno potencialmente tóxico en una forma que pueda eliminarse",
        "Sintetizar ácidos grasos",
        "Generar la mayor parte del ATP celular",
        "Duplicar el material genético"
    ],
    correctAnswer: 0,
    explanation: "El ciclo de la urea permite incorporar nitrógeno a urea, reduciendo la toxicidad asociada al amonio y facilitando su eliminación.",
    keyConcept: "Ciclo de la urea → eliminación segura de nitrógeno."
},

{
    id: 674,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "amonio",
    difficulty: "dificil",
    type: "caso",
    question: "Una alteración grave de la capacidad hepática para procesar nitrógeno puede favorecer acumulación de amonio. ¿Por qué este cambio resulta especialmente preocupante?",
    options: [
        "Porque el amonio es la principal reserva energética muscular",
        "Porque concentraciones elevadas pueden resultar tóxicas, particularmente para el sistema nervioso",
        "Porque convierte todos los lípidos en proteínas",
        "Porque bloquea físicamente los eritrocitos"
    ],
    correctAnswer: 1,
    explanation: "La hiperamonemia puede alterar el metabolismo cerebral y producir manifestaciones neurológicas importantes.",
    keyConcept: "Amonio elevado → neurotoxicidad."
},

{
    id: 675,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "sintesis-acidos-grasos",
    difficulty: "dificil",
    type: "localizacion",
    question: "En células humanas, ¿en qué compartimento ocurre principalmente la síntesis de novo de ácidos grasos?",
    options: [
        "Lisosoma",
        "Nucleolo",
        "Citosol",
        "Matriz extracelular"
    ],
    correctAnswer: 2,
    explanation: "La síntesis de ácidos grasos ocurre principalmente en el citosol, mientras que su beta-oxidación se desarrolla principalmente en mitocondrias.",
    keyConcept: "Síntesis de ácidos grasos → principalmente citosólica."
},

{
    id: 676,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "malonil-CoA",
    difficulty: "dificil",
    type: "regulacion",
    question: "Durante la síntesis activa de ácidos grasos, el malonil-CoA ayuda a evitar que simultáneamente se degraden esos mismos ácidos grasos. ¿Qué proceso inhibe indirectamente al limitar su entrada mitocondrial?",
    options: [
        "Transcripción",
        "Glucólisis",
        "Síntesis de proteínas",
        "Beta-oxidación"
    ],
    correctAnswer: 3,
    explanation: "El malonil-CoA inhibe CPT-I, reduciendo la entrada de ácidos grasos de cadena larga a la mitocondria y, por tanto, su beta-oxidación.",
    keyConcept: "Malonil-CoA → inhibe entrada mitocondrial de ácidos grasos y coordina síntesis/oxidación."
},

{
    id: 677,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "carnitina",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una alteración del sistema de carnitina limita el transporte mitocondrial de ácidos grasos de cadena larga. ¿Qué proceso energético se afectaría especialmente?",
    options: [
        "Oxidación mitocondrial de ácidos grasos",
        "Replicación nuclear",
        "Síntesis ribosomal de proteínas",
        "Formación de glucógeno"
    ],
    correctAnswer: 0,
    explanation: "La lanzadera de carnitina permite que ácidos grasos de cadena larga ingresen a la matriz mitocondrial para su beta-oxidación.",
    keyConcept: "Carnitina → transporte de ácidos grasos de cadena larga hacia matriz mitocondrial."
},

{
    id: 678,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "colesterol",
    difficulty: "dificil",
    type: "regulacion",
    question: "¿Qué enzima constituye un punto regulador importante de la síntesis endógena de colesterol?",
    options: [
        "Lactasa",
        "HMG-CoA reductasa",
        "Pepsina",
        "ADN ligasa"
    ],
    correctAnswer: 1,
    explanation: "La HMG-CoA reductasa cataliza una etapa reguladora fundamental en la biosíntesis de colesterol.",
    keyConcept: "HMG-CoA reductasa → enzima reguladora de síntesis de colesterol."
},

{
    id: 679,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "LDL",
    difficulty: "medio",
    type: "funcion",
    question: "¿Cuál es una función principal de las partículas LDL?",
    options: [
        "Transportar oxígeno dentro de eritrocitos",
        "Sintetizar proteínas plasmáticas",
        "Transportar colesterol hacia tejidos periféricos",
        "Convertir amonio en urea"
    ],
    correctAnswer: 2,
    explanation: "Las LDL transportan colesterol en sangre y permiten su entrega a células mediante mecanismos como el receptor de LDL.",
    keyConcept: "LDL → transporte de colesterol hacia tejidos."
},

{
    id: 680,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "quilomicrones",
    difficulty: "medio",
    type: "funcion",
    question: "Después de absorber lípidos de una comida, el intestino los empaqueta en partículas especializadas. ¿Qué lipoproteínas transportan principalmente los triacilglicéridos dietarios desde el intestino?",
    options: [
        "HDL exclusivamente",
        "Albúmina",
        "Hemoglobina",
        "Quilomicrones"
    ],
    correctAnswer: 3,
    explanation: "Los quilomicrones se forman en enterocitos y transportan principalmente triacilglicéridos provenientes de la dieta hacia los tejidos.",
    keyConcept: "Quilomicrones → transporte de lípidos dietarios."
},

{
    id: 681,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "purinas",
    difficulty: "dificil",
    type: "metabolismo",
    question: "¿Cuál es un producto final importante del catabolismo de purinas en seres humanos?",
    options: [
        "Ácido úrico",
        "Glucógeno",
        "Lactosa",
        "Colágeno"
    ],
    correctAnswer: 0,
    explanation: "Las purinas se degradan hasta ácido úrico en humanos, que posteriormente se elimina principalmente por vía renal.",
    keyConcept: "Catabolismo de purinas → ácido úrico."
},

{
    id: 682,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "nucleotidos",
    difficulty: "medio",
    type: "estructura",
    question: "¿Qué diferencia estructural existe entre un nucleósido y un nucleótido?",
    options: [
        "El nucleósido siempre contiene una proteína",
        "El nucleótido incluye uno o más grupos fosfato además de base y azúcar",
        "El nucleótido carece de base nitrogenada",
        "El nucleósido contiene obligatoriamente tres fosfatos"
    ],
    correctAnswer: 1,
    explanation: "Un nucleósido está formado por una base nitrogenada y una pentosa; al añadir uno o más fosfatos se obtiene un nucleótido.",
    keyConcept: "Nucleósido = base + azúcar; nucleótido = base + azúcar + fosfato."
},

{
    id: 683,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "ATP-estructura",
    difficulty: "medio",
    type: "integracion",
    question: "Además de su papel energético, el ATP pertenece estructuralmente a ¿qué clase de moléculas?",
    options: [
        "Triacilglicéridos",
        "Aminoácidos",
        "Nucleótidos",
        "Polisacáridos"
    ],
    correctAnswer: 2,
    explanation: "El ATP es un nucleótido formado por adenina, ribosa y tres grupos fosfato.",
    keyConcept: "ATP = nucleótido con adenina, ribosa y tres fosfatos."
},

{
    id: 684,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "complementariedad-ADN",
    difficulty: "medio",
    type: "razonamiento",
    question: "Si una región de una hebra de ADN contiene la secuencia 5'-A-G-C-T-3', ¿qué principio permite determinar la secuencia de la hebra complementaria?",
    options: [
        "Todos los nucleótidos se aparean con adenina",
        "Las bases se unen al azar",
        "Los aminoácidos determinan cada base",
        "El apareamiento específico A-T y G-C"
    ],
    correctAnswer: 3,
    explanation: "La complementariedad de bases establece que adenina se aparea con timina y guanina con citosina en el ADN.",
    keyConcept: "ADN → complementariedad A-T y G-C."
},

{
    id: 685,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "puentes-hidrogeno-ADN",
    difficulty: "dificil",
    type: "estructura-funcion",
    question: "¿Qué interacción contribuye a mantener asociadas las bases complementarias de las dos hebras de ADN y, al mismo tiempo, permite separarlas durante procesos celulares?",
    options: [
        "Puentes de hidrógeno entre bases complementarias",
        "Enlaces peptídicos",
        "Enlaces glucosídicos entre las dos hebras",
        "Enlaces covalentes entre adenina y timina"
    ],
    correctAnswer: 0,
    explanation: "Las bases complementarias de hebras opuestas interactúan mediante puentes de hidrógeno, suficientemente estables para contribuir a la doble hélice pero reversibles durante replicación y transcripción.",
    keyConcept: "Puentes de hidrógeno → asociación reversible entre bases complementarias."
},

{
    id: 686,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "creatinina",
    difficulty: "dificil",
    type: "bioquimica-clinica",
    question: "¿Por qué la creatinina sanguínea se utiliza junto con otras variables para estimar la función de filtración renal?",
    options: [
        "Porque es la principal hormona producida por el riñón",
        "Porque su eliminación depende en gran medida de la filtración renal y su concentración puede cambiar cuando esta se altera",
        "Porque mide directamente el número de nefronas al microscopio",
        "Porque únicamente aparece en sangre cuando existe infección"
    ],
    correctAnswer: 1,
    explanation: "La creatinina procede del metabolismo de creatina y se elimina principalmente por los riñones; por ello forma parte de las estimaciones clínicas de filtración glomerular.",
    keyConcept: "Creatinina → marcador utilizado para estimar función de filtración renal."
},

{
    id: 687,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "lactato",
    difficulty: "dificil",
    type: "bioquimica-clinica",
    question: "Un tejido presenta producción de piruvato más rápida que su utilización oxidativa y aumenta la regeneración de NAD+ mediante lactato deshidrogenasa. ¿Qué metabolito tenderá a aumentar?",
    options: [
        "Colágeno",
        "ADN",
        "Lactato",
        "Glucógeno por esa reacción directa"
    ],
    correctAnswer: 2,
    explanation: "La lactato deshidrogenasa reduce piruvato a lactato mientras regenera NAD+, por lo que una mayor utilización de esta vía aumenta la producción de lactato.",
    keyConcept: "Piruvato + NADH ↔ lactato + NAD+."
},

{
    id: 688,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "proteinas-plasmaticas",
    difficulty: "dificil",
    type: "caso",
    question: "Una disminución marcada de albúmina plasmática reduce una fuerza que normalmente favorece la permanencia de agua dentro del compartimento vascular. ¿Qué consecuencia puede favorecer?",
    options: [
        "Duplicación del ADN",
        "Producción inmediata de eritrocitos",
        "Aumento de la presión oncótica plasmática",
        "Salida de líquido hacia el intersticio y formación de edema"
    ],
    correctAnswer: 3,
    explanation: "La albúmina contribuye a la presión oncótica plasmática. Su reducción puede favorecer movimiento de líquido hacia el espacio intersticial.",
    keyConcept: "Hipoalbuminemia → menor presión oncótica → tendencia al edema."
},

{
    id: 689,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "enzimas-diagnostico",
    difficulty: "dificil",
    type: "interpretacion-clinica",
    question: "Dos tejidos contienen diferentes cantidades de determinadas enzimas. ¿Por qué un patrón combinado de varias enzimas plasmáticas puede ser más informativo que interpretar una sola de forma aislada?",
    options: [
        "Porque la distribución tisular y el patrón conjunto pueden aportar mayor contexto sobre el origen del cambio",
        "Porque todas las enzimas son exclusivas de un solo órgano",
        "Porque cualquier elevación enzimática identifica automáticamente una enfermedad",
        "Porque las concentraciones enzimáticas no dependen del tejido"
    ],
    correctAnswer: 0,
    explanation: "Muchas enzimas no son absolutamente específicas de un órgano. Analizar el patrón, magnitud y contexto de varios marcadores puede aportar mayor información.",
    keyConcept: "Bioquímica clínica → interpretar patrones y contexto, no un marcador aislado."
},

{
    id: 690,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "integracion-metabolica",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "Durante un ayuno prolongado, disminuye la insulina y predominan señales que movilizan reservas. ¿Qué combinación metabólica es la más coherente?",
    options: [
        "Mayor síntesis de glucógeno y menor movilización de grasas",
        "Mayor lipólisis, uso de ácidos grasos y producción hepática de combustibles alternativos",
        "Detención completa del metabolismo hepático",
        "Conversión obligatoria de todos los aminoácidos en proteínas"
    ],
    correctAnswer: 1,
    explanation: "El ayuno prolongado favorece movilización de triacilglicéridos, oxidación de ácidos grasos, gluconeogénesis y mayor producción de cuerpos cetónicos.",
    keyConcept: "Ayuno prolongado → movilización de reservas y cambio de combustible."
},

// ============================================================
// BIOQUÍMICA — CIERRE
// IDs 691–700
// ============================================================

{
    id: 691,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "enzimas-isoenzimas",
    difficulty: "dificil",
    type: "conceptual",
    question: "Dos proteínas catalizan la misma reacción química, pero presentan diferente estructura, regulación y distribución entre tejidos. ¿Cómo se denominan estas formas enzimáticas?",
    options: [
        "Isoenzimas",
        "Ribozimas",
        "Anticodones",
        "Fosfolípidos"
    ],
    correctAnswer: 0,
    explanation: "Las isoenzimas catalizan la misma reacción, pero difieren en propiedades moleculares y pueden presentar distribuciones tisulares distintas.",
    keyConcept: "Isoenzimas = formas moleculares diferentes que catalizan una misma reacción."
},

{
    id: 692,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "zimogenos",
    difficulty: "medio",
    type: "aplicacion",
    question: "Algunas enzimas digestivas se producen inicialmente como precursores inactivos y se activan después mediante modificaciones específicas. ¿Qué ventaja proporciona este mecanismo?",
    options: [
        "Impide que puedan degradarse nutrientes",
        "Reduce el riesgo de actividad proteolítica en el tejido que las produce",
        "Permite convertir proteínas en ADN",
        "Hace innecesaria cualquier regulación enzimática"
    ],
    correctAnswer: 1,
    explanation: "Producir determinadas proteasas como zimógenos ayuda a evitar que ejerzan su actividad antes de llegar al lugar donde deben actuar.",
    keyConcept: "Zimógeno = precursor enzimático inactivo que permite controlar dónde y cuándo ocurre la actividad."
},

{
    id: 693,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "modificacion-covalente",
    difficulty: "dificil",
    type: "regulacion",
    question: "Una enzima cambia rápidamente de actividad cuando otra enzima añade de forma reversible un grupo fosfato. ¿Qué mecanismo de regulación está ocurriendo?",
    options: [
        "Cambio de la secuencia del ADN",
        "Desnaturalización irreversible",
        "Modificación covalente reversible",
        "Degradación completa de la enzima"
    ],
    correctAnswer: 2,
    explanation: "La fosforilación y desfosforilación son modificaciones covalentes reversibles que permiten regular rápidamente la actividad de numerosas proteínas.",
    keyConcept: "Fosforilación reversible = mecanismo de regulación proteica."
},

{
    id: 694,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "compartimentalizacion",
    difficulty: "dificil",
    type: "razonamiento",
    question: "¿Qué ventaja metabólica proporciona que determinadas rutas celulares se realicen en compartimentos distintos?",
    options: [
        "Evita que existan enzimas en la célula",
        "Hace que todas las reacciones ocurran a la misma velocidad",
        "Elimina la necesidad de transportar metabolitos",
        "Permite regular procesos incompatibles y mantener microambientes adecuados para distintas reacciones"
    ],
    correctAnswer: 3,
    explanation: "La compartimentalización separa rutas y permite controlar concentraciones, enzimas y condiciones locales, facilitando una regulación metabólica más precisa.",
    keyConcept: "Compartimentalización → separación y regulación coordinada de rutas metabólicas."
},

{
    id: 695,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glicerol",
    difficulty: "dificil",
    type: "integracion",
    question: "Durante la movilización de triacilglicéridos en el tejido adiposo se liberan ácidos grasos y glicerol. ¿Qué destino metabólico puede tener el glicerol después de llegar al hígado?",
    options: [
        "Incorporarse al metabolismo de carbohidratos y servir como precursor gluconeogénico",
        "Transformarse directamente en una proteína sin intermediarios",
        "Convertirse exclusivamente en colesterol",
        "Utilizarse para replicar ADN sin nucleótidos"
    ],
    correctAnswer: 0,
    explanation: "El hígado puede metabolizar glicerol hasta intermediarios que ingresan a rutas como la gluconeogénesis.",
    keyConcept: "Glicerol procedente de lipólisis puede contribuir a gluconeogénesis."
},

{
    id: 696,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glutamina",
    difficulty: "dificil",
    type: "integracion",
    question: "¿Qué ventaja ofrece transportar parte del nitrógeno de los tejidos en forma de glutamina?",
    options: [
        "Permite almacenar oxígeno dentro de la glucosa",
        "Facilita transportar nitrógeno en una forma orgánica menos reactiva que el amonio libre",
        "Impide completamente el metabolismo de aminoácidos",
        "Convierte el nitrógeno directamente en ácidos grasos"
    ],
    correctAnswer: 1,
    explanation: "La glutamina permite transportar nitrógeno entre tejidos evitando que todo circule como amonio libre, que puede resultar tóxico.",
    keyConcept: "Glutamina → vehículo importante para transporte de nitrógeno."
},

{
    id: 697,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "glutation",
    difficulty: "dificil",
    type: "funcion",
    question: "¿Qué función bioquímica cumple el glutatión reducido en la protección celular?",
    options: [
        "Almacenar información genética",
        "Formar la bicapa lipídica como su componente principal",
        "Participar en sistemas antioxidantes que ayudan a neutralizar especies oxidantes",
        "Transportar oxígeno como función exclusiva"
    ],
    correctAnswer: 2,
    explanation: "El glutatión participa en sistemas celulares de defensa antioxidante y ayuda a mantener grupos químicos en estados reducidos.",
    keyConcept: "Glutatión reducido → defensa antioxidante celular."
},

{
    id: 698,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "hemoglobina-afinidad",
    difficulty: "dificil",
    type: "razonamiento",
    question: "En un tejido metabólicamente activo aumentan CO2 y protones. ¿Qué efecto favorece este ambiente sobre la hemoglobina?",
    options: [
        "Transformarla en una enzima digestiva",
        "Impedir permanentemente su unión al oxígeno en los pulmones",
        "Convertir el grupo hemo en glucógeno",
        "Disminuir su afinidad por el oxígeno y favorecer su liberación en el tejido"
    ],
    correctAnswer: 3,
    explanation: "El aumento de CO2 y H+ en tejidos activos favorece una menor afinidad de la hemoglobina por el oxígeno, facilitando su entrega.",
    keyConcept: "Efecto Bohr → H+ y CO2 favorecen liberación de O2."
},

{
    id: 699,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "desnaturalizacion-ADN",
    difficulty: "medio",
    type: "comparacion",
    question: "Cuando el ADN de doble cadena se calienta suficientemente, sus hebras pueden separarse sin romper el esqueleto covalente de cada una. ¿Qué interacciones se alteran principalmente?",
    options: [
        "Interacciones no covalentes que estabilizan la doble hélice, incluido el apareamiento entre bases",
        "Enlaces peptídicos entre aminoácidos",
        "Enlaces que unen glicerol con ácidos grasos",
        "Todos los enlaces fosfodiéster de manera obligatoria"
    ],
    correctAnswer: 0,
    explanation: "La desnaturalización del ADN separa las hebras al alterar interacciones no covalentes sin requerir la ruptura del esqueleto fosfodiéster.",
    keyConcept: "Desnaturalización del ADN → separación de hebras sin romper necesariamente enlaces fosfodiéster."
},

{
    id: 700,
    module: "premedicina",
    topic: "bioquimica",
    subtopic: "homeostasis-metabolica",
    difficulty: "dificil",
    type: "integracion",
    question: "Dos rutas metabólicas opuestas no suelen mantenerse simultáneamente a máxima actividad dentro de una misma célula. ¿Cuál es la principal ventaja de su regulación recíproca?",
    options: [
        "Eliminar la necesidad de producir ATP",
        "Evitar ciclos inútiles que consuman energía sin producir un cambio metabólico neto",
        "Impedir que existan metabolitos compartidos",
        "Mantener todas las enzimas permanentemente inactivas"
    ],
    correctAnswer: 1,
    explanation: "Regular recíprocamente rutas opuestas evita que síntesis y degradación ocurran intensamente al mismo tiempo, lo que desperdiciaría energía.",
    keyConcept: "Regulación recíproca → evita ciclos fútiles y desperdicio energético."
},

// ============================================================
// FARMACOLOGÍA — TANDA 1
// IDs 701–720
// ============================================================

{
    id: 701,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "conceptos-basicos",
    difficulty: "medio",
    type: "conceptual",
    question: "En farmacología, ¿qué término describe el conjunto de efectos que un fármaco produce sobre el organismo y los mecanismos responsables de esos efectos?",
    options: [
        "Farmacocinética",
        "Biodisponibilidad",
        "Farmacodinamia",
        "Excreción"
    ],
    correctAnswer: 2,
    explanation: "La farmacodinamia estudia lo que el fármaco hace al organismo, incluyendo sus efectos, mecanismos y relación entre concentración y respuesta.",
    keyConcept: "Farmacodinamia = efectos y mecanismos del fármaco sobre el organismo."
},

{
    id: 702,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "farmacocinetica",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué conjunto de procesos describe principalmente la farmacocinética?",
    options: [
        "Afinidad, eficacia y potencia",
        "Diagnóstico, pronóstico y tratamiento",
        "Mutación, transcripción y traducción",
        "Absorción, distribución, metabolismo y excreción"
    ],
    correctAnswer: 3,
    explanation: "La farmacocinética estudia la evolución del fármaco en el organismo mediante absorción, distribución, metabolismo y excreción.",
    keyConcept: "Farmacocinética = ADME."
},

{
    id: 703,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "absorcion",
    difficulty: "medio",
    type: "conceptual",
    question: "Después de administrar un medicamento por vía oral, ¿qué describe mejor su absorción?",
    options: [
        "El paso del fármaco desde el sitio de administración hacia la circulación sistémica",
        "La unión del fármaco exclusivamente a su receptor",
        "Su transformación química en el hígado",
        "Su eliminación definitiva por el riñón"
    ],
    correctAnswer: 0,
    explanation: "La absorción corresponde al movimiento del fármaco desde su sitio de administración hasta la circulación.",
    keyConcept: "Absorción → entrada del fármaco a la circulación."
},

{
    id: 704,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "biodisponibilidad",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué expresa la biodisponibilidad de un medicamento?",
    options: [
        "El número de receptores existentes en un tejido",
        "La fracción de la dosis administrada que alcanza la circulación sistémica sin cambios",
        "La cantidad de metabolitos presentes exclusivamente en orina",
        "La intensidad máxima posible de cualquier medicamento"
    ],
    correctAnswer: 1,
    explanation: "La biodisponibilidad indica qué proporción de una dosis administrada llega a la circulación sistémica como fármaco sin modificar.",
    keyConcept: "Biodisponibilidad → fracción de dosis que alcanza circulación sistémica."
},

{
    id: 705,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "vias-administracion",
    difficulty: "medio",
    type: "comparacion",
    question: "¿Qué característica distingue a la administración intravenosa respecto a una dosis oral convencional?",
    options: [
        "Necesita absorción intestinal antes de llegar a sangre",
        "Siempre produce un efecto más prolongado",
        "Introduce el fármaco directamente en la circulación sistémica",
        "Impide que el fármaco pueda distribuirse a tejidos"
    ],
    correctAnswer: 2,
    explanation: "La administración intravenosa introduce directamente el fármaco en la circulación y, por definición, evita una etapa de absorción desde un sitio extravascular.",
    keyConcept: "Vía IV → acceso directo a circulación sistémica."
},

{
    id: 706,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "primer-paso",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un fármaco oral se absorbe adecuadamente en el intestino, pero una proporción considerable se metaboliza antes de alcanzar la circulación sistémica. ¿Qué fenómeno explica esta pérdida?",
    options: [
        "Tolerancia farmacológica",
        "Distribución tisular",
        "Eliminación pulmonar",
        "Metabolismo de primer paso"
    ],
    correctAnswer: 3,
    explanation: "Tras la absorción gastrointestinal, determinados fármacos pueden sufrir metabolismo presistémico intestinal y hepático antes de alcanzar la circulación general.",
    keyConcept: "Primer paso → metabolismo presistémico que puede reducir biodisponibilidad oral."
},

{
    id: 707,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "distribucion",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Un fármaco permanece unido en gran proporción a proteínas plasmáticas. ¿Qué fracción puede atravesar membranas y distribuirse con mayor facilidad hacia tejidos?",
    options: [
        "La fracción libre",
        "Únicamente la fracción unida a proteínas",
        "Solo los metabolitos inactivos",
        "Ninguna fracción"
    ],
    correctAnswer: 0,
    explanation: "En términos generales, la fracción libre está disponible para atravesar membranas, distribuirse, interactuar con blancos y ser eliminada.",
    keyConcept: "Fracción libre → disponible para distribución y acción."
},

{
    id: 708,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "volumen-distribucion",
    difficulty: "dificil",
    type: "interpretacion",
    question: "Un medicamento presenta un volumen aparente de distribución muy grande respecto al volumen plasmático. ¿Qué sugiere principalmente?",
    options: [
        "Que permanece confinado casi por completo al plasma",
        "Que se distribuye ampliamente fuera del compartimento plasmático",
        "Que no puede atravesar ninguna membrana",
        "Que necesariamente se elimina sin metabolismo"
    ],
    correctAnswer: 1,
    explanation: "Un volumen aparente de distribución elevado suele indicar que una proporción importante del fármaco se encuentra fuera del plasma, distribuida o unida en tejidos.",
    keyConcept: "Vd alto → distribución extensa fuera del plasma."
},

{
    id: 709,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "barrera-hematoencefalica",
    difficulty: "dificil",
    type: "razonamiento",
    question: "¿Qué característica molecular suele favorecer la difusión pasiva de un fármaco a través de la barrera hematoencefálica?",
    options: [
        "Elevada ionización permanente",
        "Gran tamaño y alta polaridad",
        "Mayor liposolubilidad en su forma no ionizada",
        "Unión irreversible a proteínas plasmáticas"
    ],
    correctAnswer: 2,
    explanation: "La barrera hematoencefálica restringe especialmente moléculas polares e ionizadas; moléculas liposolubles y no ionizadas suelen atravesarla con mayor facilidad por difusión.",
    keyConcept: "Liposolubilidad y forma no ionizada favorecen difusión a través de barreras lipídicas."
},

{
    id: 710,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "metabolismo",
    difficulty: "medio",
    type: "funcion",
    question: "¿Cuál es una consecuencia frecuente del metabolismo de fármacos?",
    options: [
        "Convertir siempre un fármaco en una sustancia más potente",
        "Impedir cualquier eliminación renal",
        "Duplicar automáticamente la dosis administrada",
        "Generar compuestos generalmente más polares que pueden eliminarse con mayor facilidad"
    ],
    correctAnswer: 3,
    explanation: "Muchas reacciones metabólicas transforman moléculas liposolubles en compuestos más polares, facilitando su excreción. Sin embargo, algunos metabolitos conservan o adquieren actividad.",
    keyConcept: "Biotransformación → frecuentemente aumenta polaridad y facilita eliminación."
},

{
    id: 711,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "fase-I",
    difficulty: "medio",
    type: "clasificacion",
    question: "¿Cuál de los siguientes procesos pertenece típicamente a las reacciones de fase I del metabolismo farmacológico?",
    options: [
        "Oxidación",
        "Glucuronidación",
        "Acetilación exclusivamente",
        "Conjugación con sulfato"
    ],
    correctAnswer: 0,
    explanation: "Las reacciones de fase I incluyen principalmente oxidación, reducción e hidrólisis y pueden introducir o exponer grupos funcionales.",
    keyConcept: "Fase I → oxidación, reducción e hidrólisis."
},

{
    id: 712,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "fase-II",
    difficulty: "medio",
    type: "clasificacion",
    question: "¿Qué característica corresponde mejor a una reacción de fase II?",
    options: [
        "Destrucción obligatoria del receptor farmacológico",
        "Conjugación del compuesto con una molécula endógena",
        "Absorción del fármaco desde el intestino",
        "Filtración glomerular del fármaco"
    ],
    correctAnswer: 1,
    explanation: "Las reacciones de fase II suelen conjugar el fármaco o un metabolito con moléculas endógenas, aumentando frecuentemente su polaridad.",
    keyConcept: "Fase II → reacciones de conjugación."
},

{
    id: 713,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "profarmacos",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un medicamento se administra en una forma con poca actividad y adquiere su principal efecto después de ser transformado metabólicamente. ¿Cómo se denomina esa forma administrada?",
    options: [
        "Antagonista irreversible",
        "Placebo",
        "Profármaco",
        "Excipiente"
    ],
    correctAnswer: 2,
    explanation: "Un profármaco requiere transformación dentro del organismo para producir una forma con mayor actividad farmacológica.",
    keyConcept: "Profármaco → precursor que requiere biotransformación para generar su forma activa."
},

{
    id: 714,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "excrecion-renal",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué órgano desempeña un papel central en la excreción de numerosos fármacos y metabolitos hidrosolubles?",
    options: [
        "Bazo",
        "Páncreas",
        "Tiroides",
        "Riñón"
    ],
    correctAnswer: 3,
    explanation: "Los riñones participan en filtración, secreción y reabsorción de sustancias y son fundamentales para la eliminación de numerosos fármacos.",
    keyConcept: "Riñón → órgano fundamental de excreción farmacológica."
},

{
    id: 715,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "depuracion",
    difficulty: "dificil",
    type: "conceptual",
    question: "¿Qué representa el aclaramiento o clearance de un fármaco?",
    options: [
        "El volumen aparente de plasma del que el fármaco es eliminado por unidad de tiempo",
        "La cantidad máxima de receptores celulares",
        "La dosis total absorbida durante toda la vida",
        "El tiempo necesario para alcanzar cualquier efecto"
    ],
    correctAnswer: 0,
    explanation: "El clearance expresa la eficiencia de eliminación mediante un volumen aparente de plasma depurado del fármaco por unidad de tiempo.",
    keyConcept: "Clearance → capacidad del organismo para eliminar un fármaco."
},

{
    id: 716,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "vida-media",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué describe la vida media de eliminación de un fármaco?",
    options: [
        "El tiempo que tarda en absorberse exactamente toda la dosis",
        "El tiempo necesario para que su concentración disminuya aproximadamente a la mitad durante la fase de eliminación",
        "El tiempo que tarda en unirse al primer receptor",
        "La duración obligatoria de su efecto clínico"
    ],
    correctAnswer: 1,
    explanation: "La vida media expresa el tiempo requerido para que la concentración o cantidad corporal del fármaco disminuya aproximadamente 50% bajo las condiciones correspondientes.",
    keyConcept: "Vida media → reducción aproximada del 50% durante eliminación."
},

{
    id: 717,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "estado-estacionario",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un medicamento se administra repetidamente a intervalos regulares. Después de varias dosis, la cantidad administrada por unidad de tiempo se equilibra aproximadamente con la cantidad eliminada. ¿Qué estado se ha alcanzado?",
    options: [
        "Primer paso",
        "Desensibilización obligatoria",
        "Estado estacionario",
        "Biodisponibilidad cero"
    ],
    correctAnswer: 2,
    explanation: "En estado estacionario, la velocidad promedio de entrada del fármaco se iguala a la velocidad promedio de eliminación y la concentración fluctúa alrededor de un nivel relativamente estable.",
    keyConcept: "Estado estacionario → velocidad de entrada ≈ velocidad de eliminación."
},

{
    id: 718,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "receptores",
    difficulty: "medio",
    type: "conceptual",
    question: "En farmacodinamia, ¿qué describe mejor a un receptor farmacológico?",
    options: [
        "Una vía de eliminación renal",
        "Una sustancia que siempre destruye al fármaco",
        "Una proteína que únicamente transporta oxígeno",
        "Una diana molecular cuya interacción con un ligando puede modificar una función biológica"
    ],
    correctAnswer: 3,
    explanation: "Los receptores son blancos moleculares que reconocen ligandos y cuya interacción puede iniciar o modificar respuestas celulares.",
    keyConcept: "Receptor → blanco molecular capaz de mediar una respuesta."
},

{
    id: 719,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "agonistas",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué característica define a un agonista farmacológico?",
    options: [
        "Se une a un receptor y posee capacidad para activarlo",
        "Impide necesariamente la absorción intestinal de otros fármacos",
        "Solo puede actuar fuera de las células",
        "Carece de cualquier afinidad por su blanco"
    ],
    correctAnswer: 0,
    explanation: "Un agonista presenta afinidad por su receptor y eficacia para activarlo y producir una respuesta.",
    keyConcept: "Agonista → afinidad + capacidad de activar el receptor."
},

{
    id: 720,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "antagonistas",
    difficulty: "medio",
    type: "comparacion",
    question: "¿Qué distingue a un antagonista receptor clásico de un agonista?",
    options: [
        "El antagonista nunca puede unirse a un receptor",
        "El antagonista puede unirse al receptor sin producir la activación característica del agonista y bloquear su efecto",
        "El antagonista necesariamente destruye el receptor",
        "El antagonista siempre posee mayor eficacia que el agonista"
    ],
    correctAnswer: 1,
    explanation: "Un antagonista posee afinidad por el receptor, pero carece de la eficacia necesaria para producir la activación del agonista y puede impedir su acción.",
    keyConcept: "Antagonista → afinidad sin activación característica; bloquea al agonista."
},

// ============================================================
// FARMACOLOGÍA — TANDA 2
// IDs 721–750
// ============================================================

{
    id: 721,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "potencia",
    difficulty: "medio",
    type: "comparacion",
    question: "Dos fármacos producen el mismo efecto máximo, pero el fármaco A necesita una dosis menor que el fármaco B para alcanzar el 50% de ese efecto. ¿Qué puede afirmarse?",
    options: [
        "A es más potente que B",
        "B posee necesariamente mayor eficacia",
        "A tiene menor afinidad obligatoriamente",
        "Ambos presentan exactamente la misma potencia"
    ],
    correctAnswer: 0,
    explanation: "La potencia se relaciona con la cantidad o concentración necesaria para producir un efecto determinado. Si A alcanza el mismo nivel de respuesta con menor dosis, es más potente.",
    keyConcept: "Mayor potencia → menor dosis o concentración para alcanzar un efecto determinado."
},

{
    id: 722,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "eficacia",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué propiedad farmacodinámica describe la magnitud máxima de respuesta que un fármaco puede producir?",
    options: [
        "Biodisponibilidad",
        "Eficacia",
        "Aclaramiento",
        "Vida media"
    ],
    correctAnswer: 1,
    explanation: "La eficacia se refiere al efecto máximo que puede alcanzar un fármaco, independientemente de la dosis necesaria para conseguirlo.",
    keyConcept: "Eficacia → capacidad de producir un efecto máximo."
},

{
    id: 723,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "potencia-eficacia",
    difficulty: "dificil",
    type: "interpretacion",
    question: "El fármaco X alcanza un efecto máximo mayor que el fármaco Y, aunque Y requiere una concentración menor para producir una respuesta moderada. ¿Cuál es la interpretación correcta?",
    options: [
        "Y es necesariamente más eficaz y más potente",
        "X y Y poseen la misma eficacia",
        "X presenta mayor eficacia, mientras Y puede ser más potente",
        "La potencia y la eficacia significan exactamente lo mismo"
    ],
    correctAnswer: 2,
    explanation: "El efecto máximo determina la eficacia, mientras que la concentración necesaria para obtener una respuesta determinada refleja potencia.",
    keyConcept: "Potencia y eficacia son propiedades diferentes."
},

{
    id: 724,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "agonista-parcial",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un fármaco ocupa los mismos receptores que un agonista pleno, pero incluso cuando ocupa prácticamente todos produce una respuesta máxima menor. ¿Cómo se clasifica?",
    options: [
        "Antagonista químico",
        "Agonista inverso obligatoriamente",
        "Inhibidor enzimático irreversible",
        "Agonista parcial"
    ],
    correctAnswer: 3,
    explanation: "Un agonista parcial activa el receptor, pero posee menor eficacia que un agonista pleno y no alcanza la misma respuesta máxima aun con ocupación elevada.",
    keyConcept: "Agonista parcial → activa receptor con menor eficacia que un agonista pleno."
},

{
    id: 725,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "agonista-parcial",
    difficulty: "dificil",
    type: "aplicacion",
    question: "¿Por qué un agonista parcial puede reducir la respuesta producida por un agonista pleno cuando ambos compiten por el mismo receptor?",
    options: [
        "Porque ocupa receptores pero genera menor respuesta por receptor que el agonista pleno",
        "Porque destruye necesariamente al agonista pleno",
        "Porque aumenta siempre el número de receptores",
        "Porque impide la eliminación renal del agonista pleno"
    ],
    correctAnswer: 0,
    explanation: "Al competir por los mismos receptores, el agonista parcial puede desplazar al agonista pleno y sustituirlo por una activación de menor eficacia.",
    keyConcept: "Un agonista parcial puede comportarse funcionalmente como antagonista frente a un agonista pleno."
},

{
    id: 726,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "antagonismo-competitivo",
    difficulty: "dificil",
    type: "interpretacion",
    question: "En presencia de un antagonista, se necesita una concentración mayor del agonista para obtener una respuesta determinada, pero aún puede alcanzarse el mismo efecto máximo. ¿Qué mecanismo sugiere?",
    options: [
        "Destrucción irreversible del tejido",
        "Antagonismo competitivo reversible",
        "Ausencia completa de receptores",
        "Disminución irreversible de la eficacia del agonista"
    ],
    correctAnswer: 1,
    explanation: "Un antagonista competitivo reversible puede ser desplazado aumentando la concentración del agonista, por lo que el efecto máximo puede conservarse.",
    keyConcept: "Antagonismo competitivo reversible → menor potencia aparente del agonista sin reducir necesariamente Emax."
},

{
    id: 727,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "antagonismo-no-competitivo",
    difficulty: "dificil",
    type: "comparacion",
    question: "Un antagonista reduce el efecto máximo alcanzable por un agonista y aumentar mucho la concentración del agonista no restaura completamente la respuesta. ¿Qué patrón describe mejor?",
    options: [
        "Aumento de biodisponibilidad",
        "Agonismo pleno",
        "Antagonismo no competitivo o insuperable",
        "Absorción acelerada"
    ],
    correctAnswer: 2,
    explanation: "Cuando el bloqueo no puede superarse aumentando el agonista y disminuye la respuesta máxima disponible, el patrón es compatible con antagonismo insuperable.",
    keyConcept: "Antagonismo insuperable → reducción del efecto máximo."
},

{
    id: 728,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "antagonismo-fisiologico",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Dos sustancias actúan sobre receptores diferentes y producen efectos fisiológicos opuestos sobre una misma variable corporal. ¿Cómo se denomina esta relación?",
    options: [
        "Agonismo parcial",
        "Inducción metabólica",
        "Antagonismo competitivo",
        "Antagonismo fisiológico"
    ],
    correctAnswer: 3,
    explanation: "En el antagonismo fisiológico, dos agentes actúan mediante mecanismos o receptores distintos pero generan efectos opuestos sobre una función fisiológica.",
    keyConcept: "Antagonismo fisiológico → mecanismos distintos, efectos fisiológicos opuestos."
},

{
    id: 729,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "afinidad",
    difficulty: "medio",
    type: "conceptual",
    question: "En el contexto de interacción fármaco-receptor, ¿qué describe la afinidad?",
    options: [
        "La tendencia del fármaco a unirse a su receptor",
        "La velocidad con la que el riñón elimina el fármaco",
        "El efecto máximo producido por cualquier medicamento",
        "La fracción de dosis absorbida"
    ],
    correctAnswer: 0,
    explanation: "La afinidad describe la capacidad o tendencia de un ligando para unirse a su receptor y es diferente de la eficacia para activarlo.",
    keyConcept: "Afinidad → capacidad de unión al receptor."
},

{
    id: 730,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "selectividad",
    difficulty: "medio",
    type: "razonamiento",
    question: "Un fármaco actúa preferentemente sobre un subtipo de receptor a concentraciones bajas, pero a concentraciones mayores comienza a afectar otros receptores. ¿Qué principio ilustra?",
    options: [
        "La selectividad siempre es absoluta",
        "La selectividad puede depender de la concentración",
        "La eficacia desaparece al aumentar la dosis",
        "Todo fármaco solo puede unirse a un único blanco"
    ],
    correctAnswer: 1,
    explanation: "La selectividad suele ser relativa. Al aumentar la concentración, un fármaco puede interactuar con blancos adicionales y producir nuevos efectos.",
    keyConcept: "Selectividad farmacológica suele ser dependiente de concentración."
},

{
    id: 731,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "curva-dosis-respuesta",
    difficulty: "dificil",
    type: "interpretacion",
    question: "En una curva dosis-respuesta gradual, ¿qué representa Emax?",
    options: [
        "La dosis eliminada por minuto",
        "La concentración plasmática inicial",
        "La respuesta máxima que el fármaco puede producir en ese sistema",
        "La cantidad de fármaco unida a albúmina"
    ],
    correctAnswer: 2,
    explanation: "Emax corresponde al efecto máximo observable del fármaco en el sistema experimental o biológico considerado.",
    keyConcept: "Emax → respuesta máxima."
},

{
    id: 732,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "EC50",
    difficulty: "dificil",
    type: "conceptual",
    question: "En una curva concentración-respuesta gradual, ¿qué representa EC50?",
    options: [
        "La concentración tóxica para exactamente la mitad de todos los pacientes",
        "La concentración que elimina 50% del fármaco",
        "La concentración a la que todos los receptores están necesariamente ocupados",
        "La concentración que produce 50% del efecto máximo del fármaco"
    ],
    correctAnswer: 3,
    explanation: "EC50 es la concentración necesaria para producir la mitad del efecto máximo en una curva concentración-respuesta gradual.",
    keyConcept: "EC50 → concentración que genera 50% de Emax."
},

{
    id: 733,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "curva-cuantica",
    difficulty: "dificil",
    type: "interpretacion",
    question: "En una curva dosis-respuesta cuantal se registra si cada individuo presenta o no un efecto definido. ¿Qué indica ED50?",
    options: [
        "La dosis que produce el efecto definido en 50% de la población estudiada",
        "La dosis que genera exactamente la mitad de Emax en una célula individual",
        "La cantidad de fármaco metabolizada por el hígado",
        "La concentración libre en plasma"
    ],
    correctAnswer: 0,
    explanation: "En respuestas cuantales, ED50 corresponde a la dosis efectiva para el criterio definido en 50% de los individuos.",
    keyConcept: "ED50 cuantal → efecto definido en 50% de una población."
},

{
    id: 734,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "indice-terapeutico",
    difficulty: "dificil",
    type: "seguridad",
    question: "En términos generales, ¿qué pretende comparar el índice terapéutico?",
    options: [
        "Absorción oral con absorción intravenosa",
        "Una medida de dosis tóxica con una medida de dosis efectiva",
        "Afinidad con biodisponibilidad",
        "Vida media con volumen plasmático"
    ],
    correctAnswer: 1,
    explanation: "El índice terapéutico relaciona medidas de toxicidad y eficacia, clásicamente mediante una razón como TD50/ED50.",
    keyConcept: "Índice terapéutico → relación entre dosis tóxica y dosis efectiva."
},

{
    id: 735,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "ventana-terapeutica",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Un medicamento tiene un intervalo pequeño entre las concentraciones que producen beneficio y aquellas asociadas con toxicidad importante. ¿Qué característica presenta?",
    options: [
        "Biodisponibilidad necesariamente nula",
        "Volumen de distribución infinito",
        "Ventana terapéutica estrecha",
        "Ausencia de efectos adversos"
    ],
    correctAnswer: 2,
    explanation: "Una ventana terapéutica estrecha significa que existe poca separación entre exposiciones eficaces y potencialmente tóxicas, lo que puede exigir mayor vigilancia clínica.",
    keyConcept: "Ventana terapéutica estrecha → margen reducido entre eficacia y toxicidad."
},

{
    id: 736,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "efecto-adverso",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué describe mejor una reacción adversa a un medicamento?",
    options: [
        "Únicamente una sobredosis intencional",
        "Cualquier cambio de color del medicamento",
        "El efecto terapéutico buscado",
        "Una respuesta nociva y no deseada asociada con el uso del medicamento"
    ],
    correctAnswer: 3,
    explanation: "Las reacciones adversas son respuestas perjudiciales y no deseadas relacionadas con el uso de un medicamento; su evaluación depende del contexto y exposición.",
    keyConcept: "Reacción adversa → respuesta nociva y no deseada."
},

{
    id: 737,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "efecto-secundario",
    difficulty: "medio",
    type: "razonamiento",
    question: "Un medicamento activa el blanco farmacológico esperado y produce el beneficio buscado, pero esa misma acción genera además otro efecto predecible no deseado. ¿Qué explica mejor esta situación?",
    options: [
        "Un efecto secundario relacionado con su mecanismo farmacológico",
        "Ausencia total de farmacodinamia",
        "Contaminación obligatoria del medicamento",
        "Pérdida completa de biodisponibilidad"
    ],
    correctAnswer: 0,
    explanation: "Una acción farmacológica puede producir varios efectos fisiológicos. Algunos son terapéuticos y otros pueden ser no deseados aunque deriven del mismo mecanismo.",
    keyConcept: "Un mismo mecanismo farmacológico puede producir efectos terapéuticos y secundarios."
},

{
    id: 738,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "receptor-ionotropico",
    difficulty: "dificil",
    type: "mecanismo",
    question: "Un receptor cambia rápidamente el flujo de iones a través de la membrana cuando un ligando se une a él. ¿A qué familia pertenece?",
    options: [
        "Receptor nuclear",
        "Canal iónico regulado por ligando",
        "Enzima digestiva soluble",
        "Transportador renal exclusivamente"
    ],
    correctAnswer: 1,
    explanation: "Los receptores ionotrópicos son canales iónicos cuya apertura o cierre es controlado por la unión de un ligando.",
    keyConcept: "Receptor ionotrópico → canal iónico regulado por ligando."
},

{
    id: 739,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "GPCR",
    difficulty: "dificil",
    type: "mecanismo",
    question: "Un receptor de membrana transmite la señal mediante proteínas G y modifica la producción de segundos mensajeros intracelulares. ¿Qué tipo de receptor es?",
    options: [
        "Canal iónico voltaje-dependiente necesariamente",
        "Receptor intracelular de ADN exclusivamente",
        "Receptor acoplado a proteína G",
        "Proteína estructural del citoesqueleto"
    ],
    correctAnswer: 2,
    explanation: "Los receptores acoplados a proteínas G transmiten señales mediante proteínas G heterotriméricas que regulan efectores y segundos mensajeros.",
    keyConcept: "GPCR → proteína G → efectores/segundos mensajeros."
},

{
    id: 740,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "receptores-nucleares",
    difficulty: "dificil",
    type: "mecanismo",
    question: "Un ligando liposoluble atraviesa la membrana y se une a un receptor intracelular que modifica la expresión de genes. ¿Qué característica temporal suele esperarse?",
    options: [
        "Un efecto exclusivamente instantáneo de milisegundos",
        "Imposibilidad de producir cambios celulares",
        "Apertura directa obligatoria de un canal de sodio",
        "Inicio relativamente más lento y efectos potencialmente prolongados"
    ],
    correctAnswer: 3,
    explanation: "Los receptores intracelulares pueden modificar transcripción y síntesis proteica; estos procesos suelen iniciar más lentamente que la apertura directa de canales.",
    keyConcept: "Receptores intracelulares → regulación génica, inicio relativamente lento."
},

{
    id: 741,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "segundos-mensajeros",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál de las siguientes moléculas puede funcionar como segundo mensajero intracelular después de activar determinados receptores de membrana?",
    options: [
        "AMP cíclico",
        "Colágeno",
        "Hemoglobina",
        "Albúmina"
    ],
    correctAnswer: 0,
    explanation: "El AMPc es un segundo mensajero clásico producido por adenilato ciclasa en respuesta a determinadas señales receptoras.",
    keyConcept: "AMPc → segundo mensajero intracelular."
},

{
    id: 742,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "amplificacion-senal",
    difficulty: "dificil",
    type: "razonamiento",
    question: "¿Cómo puede la unión de un número relativamente pequeño de moléculas de agonista producir una respuesta celular considerable?",
    options: [
        "Porque cada agonista se transforma en miles de receptores",
        "Porque las cascadas de señalización pueden amplificar la señal en etapas sucesivas",
        "Porque desaparecen todos los mecanismos reguladores",
        "Porque cada receptor produce directamente una nueva célula"
    ],
    correctAnswer: 1,
    explanation: "Las cascadas intracelulares pueden amplificar una señal: la activación de pocos receptores puede generar muchos segundos mensajeros y activar numerosas moléculas efectoras.",
    keyConcept: "Cascadas de señalización → amplificación de la respuesta."
},

{
    id: 743,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "desensibilizacion",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una célula expuesta de manera persistente a un agonista responde cada vez menos aunque el fármaco siga presente. ¿Qué fenómeno puede contribuir a este cambio?",
    options: [
        "Aumento ilimitado de sensibilidad",
        "Mayor absorción gastrointestinal",
        "Desensibilización del sistema receptor",
        "Conversión del agonista en nutriente"
    ],
    correctAnswer: 2,
    explanation: "La estimulación sostenida puede reducir la respuesta mediante modificaciones del receptor o de sus vías de señalización.",
    keyConcept: "Desensibilización → menor respuesta tras estimulación persistente."
},

{
    id: 744,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "downregulation",
    difficulty: "dificil",
    type: "mecanismo",
    question: "La exposición prolongada a un agonista provoca disminución del número de receptores disponibles en la superficie celular. ¿Qué proceso describe?",
    options: [
        "Bioequivalencia",
        "Primer paso",
        "Filtración",
        "Down-regulation"
    ],
    correctAnswer: 3,
    explanation: "La regulación a la baja implica reducción de receptores disponibles y puede contribuir a una menor respuesta ante estimulación persistente.",
    keyConcept: "Down-regulation → disminución de receptores disponibles."
},

{
    id: 745,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "upregulation",
    difficulty: "dificil",
    type: "razonamiento",
    question: "El bloqueo prolongado de ciertos receptores puede provocar un aumento compensatorio de su número o sensibilidad. ¿Cómo se denomina esta adaptación?",
    options: [
        "Up-regulation",
        "Metabolismo de primer paso",
        "Excreción tubular",
        "Antagonismo químico"
    ],
    correctAnswer: 0,
    explanation: "La regulación al alza puede aparecer cuando disminuye crónicamente la estimulación de un sistema receptor, aumentando su disponibilidad o sensibilidad.",
    keyConcept: "Up-regulation → incremento compensatorio de receptores o sensibilidad."
},

{
    id: 746,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "tolerancia",
    difficulty: "medio",
    type: "conceptual",
    question: "Una persona requiere con el tiempo una exposición mayor a un medicamento para conseguir un efecto similar al obtenido inicialmente. ¿Qué fenómeno describe?",
    options: [
        "Biodisponibilidad",
        "Tolerancia",
        "Afinidad",
        "Distribución"
    ],
    correctAnswer: 1,
    explanation: "La tolerancia implica disminución de la respuesta a una exposición determinada después del uso repetido, aunque sus mecanismos pueden ser diversos.",
    keyConcept: "Tolerancia → menor respuesta a una misma exposición tras uso repetido."
},

{
    id: 747,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "taquifilaxia",
    difficulty: "dificil",
    type: "comparacion",
    question: "Un medicamento pierde gran parte de su efecto después de varias administraciones repetidas en un periodo corto. ¿Qué término describe mejor una disminución rápida de respuesta de este tipo?",
    options: [
        "Teratogenicidad",
        "Bioequivalencia",
        "Taquifilaxia",
        "Distribución"
    ],
    correctAnswer: 2,
    explanation: "La taquifilaxia es una reducción rápida de la respuesta después de administraciones repetidas en un intervalo relativamente corto.",
    keyConcept: "Taquifilaxia → tolerancia de aparición rápida."
},

{
    id: 748,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "induccion-enzimatica",
    difficulty: "dificil",
    type: "interaccion",
    question: "El fármaco A aumenta la expresión de enzimas que metabolizan al fármaco B. Si B es un fármaco activo y no cambian otros factores, ¿qué consecuencia puede producirse?",
    options: [
        "B deja obligatoriamente de absorberse",
        "B aumenta siempre su afinidad por el receptor",
        "B se convierte necesariamente en un antagonista",
        "B puede metabolizarse más rápido y disminuir su exposición"
    ],
    correctAnswer: 3,
    explanation: "La inducción de enzimas metabolizadoras puede aumentar el aclaramiento de determinados sustratos y reducir sus concentraciones o duración de exposición.",
    keyConcept: "Inducción enzimática → puede aumentar metabolismo y reducir exposición de un sustrato."
},

{
    id: 749,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "inhibicion-enzimatica",
    difficulty: "dificil",
    type: "interaccion",
    question: "Un segundo medicamento inhibe una enzima responsable de eliminar al fármaco A. Si la dosis de A permanece igual, ¿qué consecuencia es razonable prever?",
    options: [
        "Puede aumentar la exposición a A y el riesgo de efectos dependientes de concentración",
        "A necesariamente pierde toda actividad",
        "A deja de distribuirse por el organismo",
        "La vida media de A siempre disminuye"
    ],
    correctAnswer: 0,
    explanation: "Si disminuye el metabolismo de un fármaco activo, puede reducirse su aclaramiento y aumentar su exposición, dependiendo de la importancia de la vía inhibida.",
    keyConcept: "Inhibición metabólica → puede aumentar exposición del fármaco sustrato."
},

{
    id: 750,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "interaccion-farmacodinamica",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Dos medicamentos actúan mediante mecanismos diferentes, pero ambos disminuyen la misma función fisiológica. Al administrarlos juntos, el efecto resulta mayor. ¿Qué tipo general de interacción representa?",
    options: [
        "Una interacción que necesariamente modifica la absorción",
        "Una interacción farmacodinámica por efectos que se suman o potencian",
        "Una interacción que solo puede explicarse por excreción renal",
        "Una pérdida obligatoria de biodisponibilidad"
    ],
    correctAnswer: 1,
    explanation: "Dos fármacos pueden interactuar farmacodinámicamente cuando sus efectos sobre una misma función se combinan, aunque uno no modifique la concentración del otro.",
    keyConcept: "Interacción farmacodinámica → modificación del efecto sin requerir cambio farmacocinético."
},

// ============================================================
// FARMACOLOGÍA — TANDA 3
// IDs 751–780
// ============================================================

{
    id: 751,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "eliminacion-primer-orden",
    difficulty: "dificil",
    type: "conceptual",
    question: "En la cinética de eliminación de primer orden, ¿qué característica se mantiene aproximadamente constante?",
    options: [
        "La fracción del fármaco eliminada por unidad de tiempo",
        "La cantidad absoluta eliminada por unidad de tiempo",
        "La concentración plasmática durante todo el tratamiento",
        "La cantidad absorbida desde el intestino"
    ],
    correctAnswer: 0,
    explanation: "En la eliminación de primer orden se elimina una fracción aproximadamente constante del fármaco por unidad de tiempo, por lo que la cantidad absoluta eliminada depende de la concentración.",
    keyConcept: "Primer orden → fracción constante eliminada por unidad de tiempo."
},

{
    id: 752,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "eliminacion-orden-cero",
    difficulty: "dificil",
    type: "comparacion",
    question: "¿Qué caracteriza a una eliminación de orden cero cuando el mecanismo de eliminación está saturado?",
    options: [
        "La vida media permanece necesariamente constante",
        "Se elimina aproximadamente una cantidad constante por unidad de tiempo",
        "La eliminación aumenta proporcionalmente sin límite con la concentración",
        "El fármaco deja completamente de eliminarse"
    ],
    correctAnswer: 1,
    explanation: "Cuando el sistema está saturado, puede eliminarse una cantidad aproximadamente constante por unidad de tiempo en lugar de una fracción constante.",
    keyConcept: "Orden cero → cantidad aproximadamente constante eliminada por unidad de tiempo."
},

{
    id: 753,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "saturacion-metabolica",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un fármaco utiliza una vía metabólica con capacidad limitada. Al aumentar la dosis, la concentración plasmática crece de forma desproporcionada. ¿Qué explicación es más probable?",
    options: [
        "Disminución del número de comprimidos",
        "Ausencia de absorción",
        "Saturación de un mecanismo de eliminación",
        "Aumento obligatorio del volumen plasmático"
    ],
    correctAnswer: 2,
    explanation: "Cuando una vía de eliminación se aproxima a su capacidad máxima, incrementos adicionales de dosis pueden producir aumentos desproporcionados de concentración.",
    keyConcept: "Saturación de eliminación → farmacocinética no lineal."
},

{
    id: 754,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "vida-media",
    difficulty: "dificil",
    type: "integracion",
    question: "Para un fármaco con cinética lineal, ¿qué combinación tiende a prolongar su vida media de eliminación?",
    options: [
        "Menor volumen de distribución y mayor aclaramiento",
        "Mayor aclaramiento sin cambio del volumen",
        "Menor volumen y menor biodisponibilidad",
        "Mayor volumen de distribución y menor aclaramiento"
    ],
    correctAnswer: 3,
    explanation: "En condiciones de cinética lineal, la vida media depende directamente del volumen de distribución e inversamente del aclaramiento.",
    keyConcept: "t1/2 aumenta con Vd y disminuye con clearance."
},

{
    id: 755,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "dosis-carga",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Se necesita alcanzar rápidamente una concentración terapéutica de un medicamento que posee una vida media prolongada. ¿Qué estrategia farmacocinética puede utilizarse?",
    options: [
        "Administrar una dosis de carga apropiada",
        "Esperar obligatoriamente varias semanas sin administrar el fármaco",
        "Eliminar la dosis de mantenimiento",
        "Reducir su biodisponibilidad"
    ],
    correctAnswer: 0,
    explanation: "La dosis de carga permite alcanzar con mayor rapidez una concentración objetivo sin tener que esperar varias vidas medias.",
    keyConcept: "Dosis de carga → alcanzar rápidamente una concentración objetivo."
},

{
    id: 756,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "dosis-mantenimiento",
    difficulty: "dificil",
    type: "conceptual",
    question: "Una vez alcanzada una concentración terapéutica, ¿qué pretende compensar principalmente una pauta de mantenimiento?",
    options: [
        "El volumen total de sangre",
        "La cantidad de fármaco eliminada durante el intervalo de dosificación",
        "El número de receptores celulares",
        "La cantidad de alimento ingerida"
    ],
    correctAnswer: 1,
    explanation: "La dosis de mantenimiento busca reponer aproximadamente la cantidad de fármaco que el organismo elimina para conservar la exposición deseada.",
    keyConcept: "Mantenimiento → compensar eliminación."
},

{
    id: 757,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "acumulacion",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Si un medicamento se administra nuevamente antes de que la dosis anterior haya sido eliminada por completo, ¿qué fenómeno puede ocurrir durante las primeras dosis?",
    options: [
        "Desaparición instantánea de todas las dosis anteriores",
        "Biodisponibilidad obligatoriamente cero",
        "Acumulación hasta aproximarse al estado estacionario",
        "Conversión del fármaco en receptor"
    ],
    correctAnswer: 2,
    explanation: "La administración repetida produce acumulación cuando quedan cantidades de dosis previas, hasta que la entrada y eliminación promedio se equilibran.",
    keyConcept: "Dosificación repetida → acumulación hasta estado estacionario."
},

{
    id: 758,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "estado-estacionario",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Si se duplica la dosis de mantenimiento de un fármaco con farmacocinética lineal sin modificar su vida media, ¿qué sucede con el tiempo aproximado necesario para alcanzar el nuevo estado estacionario?",
    options: [
        "Se duplica necesariamente",
        "Se reduce exactamente a la mitad",
        "Se vuelve independiente de la eliminación",
        "Permanece determinado principalmente por la vida media, no por el tamaño de la dosis"
    ],
    correctAnswer: 3,
    explanation: "El tiempo para aproximarse al estado estacionario depende fundamentalmente de la vida media del fármaco en farmacocinética lineal.",
    keyConcept: "Tiempo a steady state → depende principalmente de t1/2."
},

{
    id: 759,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "intervalo-dosis",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Para una misma dosis diaria total, administrar pequeñas dosis con mayor frecuencia puede reducir las fluctuaciones entre concentración máxima y mínima. ¿Qué variable se está modificando directamente?",
    options: [
        "El intervalo de dosificación",
        "La afinidad del receptor",
        "La estructura química del fármaco",
        "La eficacia intrínseca"
    ],
    correctAnswer: 0,
    explanation: "Modificar la frecuencia cambia el intervalo entre dosis y puede alterar la magnitud de las fluctuaciones plasmáticas.",
    keyConcept: "Intervalo de dosificación → influye en fluctuaciones pico-valle."
},

{
    id: 760,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "concentracion-maxima",
    difficulty: "medio",
    type: "conceptual",
    question: "En una curva de concentración plasmática frente al tiempo, ¿qué representa Cmax?",
    options: [
        "El tiempo de eliminación total",
        "La concentración máxima observada",
        "La concentración mínima efectiva universal",
        "La cantidad excretada en orina"
    ],
    correctAnswer: 1,
    explanation: "Cmax es la concentración plasmática máxima observada después de una administración en las condiciones evaluadas.",
    keyConcept: "Cmax → concentración máxima observada."
},

{
    id: 761,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "Tmax",
    difficulty: "medio",
    type: "interpretacion",
    question: "¿Qué representa Tmax después de administrar una dosis de un medicamento?",
    options: [
        "La dosis tóxica máxima",
        "La duración total de la eliminación",
        "El tiempo en el que se alcanza Cmax",
        "La cantidad máxima de receptores"
    ],
    correctAnswer: 2,
    explanation: "Tmax corresponde al tiempo transcurrido desde la administración hasta alcanzar la concentración plasmática máxima observada.",
    keyConcept: "Tmax → tiempo hasta Cmax."
},

{
    id: 762,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "AUC",
    difficulty: "dificil",
    type: "interpretacion",
    question: "¿Qué información proporciona principalmente el área bajo la curva concentración-tiempo, o AUC?",
    options: [
        "El número exacto de receptores ocupados",
        "La eficacia máxima del fármaco",
        "La velocidad de síntesis de receptores",
        "Una medida de la exposición sistémica total al fármaco"
    ],
    correctAnswer: 3,
    explanation: "El AUC integra las concentraciones a lo largo del tiempo y constituye una medida de la exposición sistémica al medicamento.",
    keyConcept: "AUC → exposición sistémica total."
},

{
    id: 763,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "bioequivalencia",
    difficulty: "dificil",
    type: "conceptual",
    question: "Al comparar dos formulaciones del mismo principio activo, ¿qué parámetros farmacocinéticos suelen ser relevantes para evaluar si presentan exposición sistémica comparable?",
    options: [
        "AUC y Cmax, entre otros criterios establecidos",
        "Únicamente el color de la tableta",
        "Solo el número de excipientes",
        "La cantidad de receptores del paciente"
    ],
    correctAnswer: 0,
    explanation: "La evaluación de bioequivalencia utiliza parámetros como AUC y Cmax para comparar extensión y características de exposición entre formulaciones.",
    keyConcept: "Bioequivalencia → comparación farmacocinética de formulaciones."
},

{
    id: 764,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "acidos-bases",
    difficulty: "dificil",
    type: "conceptual",
    question: "Para un fármaco ácido o básico débil, ¿qué determina en gran medida la proporción entre sus formas ionizada y no ionizada?",
    options: [
        "Únicamente su masa molecular",
        "La relación entre el pH del medio y su pKa",
        "El número de eritrocitos",
        "La concentración de albúmina exclusivamente"
    ],
    correctAnswer: 1,
    explanation: "La relación entre pH y pKa determina el grado de ionización de ácidos y bases débiles mediante el equilibrio ácido-base.",
    keyConcept: "pH y pKa → determinan ionización."
},

{
    id: 765,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "difusion-membranas",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Para muchos fármacos que atraviesan membranas por difusión pasiva, ¿qué forma suele cruzar con mayor facilidad la bicapa lipídica?",
    options: [
        "La forma permanentemente cargada",
        "La fracción unida a proteínas",
        "La forma no ionizada y suficientemente liposoluble",
        "La fracción transformada en metabolito polar"
    ],
    correctAnswer: 2,
    explanation: "Las moléculas no ionizadas y liposolubles suelen atravesar membranas biológicas por difusión pasiva con mayor facilidad.",
    keyConcept: "Forma no ionizada → generalmente mayor difusión a través de membranas lipídicas."
},

{
    id: 766,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "atrapamiento-ionico",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un fármaco débilmente ácido atraviesa una membrana y llega a un compartimento donde se encuentra proporcionalmente más ionizado. ¿Qué puede ocurrir?",
    options: [
        "Desaparece su estructura molecular",
        "Se transforma necesariamente en proteína",
        "Atraviesa cualquier membrana más rápidamente al ionizarse",
        "Puede quedar relativamente atrapado en ese compartimento"
    ],
    correctAnswer: 3,
    explanation: "Cuando un fármaco se ioniza después de atravesar una membrana, la forma cargada puede difundir de regreso con menor facilidad, produciendo atrapamiento iónico relativo.",
    keyConcept: "Atrapamiento iónico → acumulación relativa por diferencias de pH."
},

{
    id: 767,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "filtracion-glomerular",
    difficulty: "dificil",
    type: "mecanismo",
    question: "¿Qué fracción plasmática de un fármaco es la que puede filtrarse con mayor facilidad a través del glomérulo renal?",
    options: [
        "La fracción libre no unida a proteínas plasmáticas",
        "La fracción unida firmemente a albúmina",
        "Únicamente el fármaco almacenado en tejido adiposo",
        "Solo los fármacos administrados por vía oral"
    ],
    correctAnswer: 0,
    explanation: "La fracción libre del fármaco está disponible para filtración glomerular; la unida a proteínas grandes permanece principalmente en plasma.",
    keyConcept: "Filtración glomerular → principalmente fracción libre."
},

{
    id: 768,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "secrecion-tubular",
    difficulty: "dificil",
    type: "mecanismo",
    question: "Dos medicamentos utilizan el mismo transportador de secreción tubular renal. ¿Qué puede ocurrir si compiten por dicho sistema?",
    options: [
        "Ambos se transforman en proteínas",
        "Puede disminuir la secreción renal de uno de ellos",
        "Aumenta necesariamente la filtración glomerular de ambos",
        "Desaparece la unión a receptores"
    ],
    correctAnswer: 1,
    explanation: "Los transportadores de secreción tubular pueden presentar competencia entre sustratos, modificando la eliminación renal de determinados medicamentos.",
    keyConcept: "Competencia por transportadores renales → posible interacción farmacocinética."
},

{
    id: 769,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "reabsorcion-renal",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Después de ser filtrado, un fármaco liposoluble y no ionizado se encuentra en el túbulo renal. ¿Qué proceso puede disminuir su eliminación urinaria?",
    options: [
        "Destrucción del glomérulo",
        "Conversión obligatoria en glucosa",
        "Reabsorción pasiva hacia la circulación",
        "Unión al receptor farmacológico"
    ],
    correctAnswer: 2,
    explanation: "Las formas no ionizadas y liposolubles pueden atravesar el epitelio tubular y regresar a la circulación mediante difusión pasiva.",
    keyConcept: "Reabsorción tubular → puede reducir excreción de compuestos liposolubles."
},

{
    id: 770,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "funcion-renal",
    difficulty: "dificil",
    type: "caso",
    question: "Un paciente presenta disminución importante de la función renal y recibe un medicamento que se elimina principalmente sin cambios por los riñones. ¿Qué puede suceder si se mantiene la misma pauta?",
    options: [
        "La biodisponibilidad se vuelve siempre cero",
        "El medicamento deja de unirse a receptores",
        "Su metabolismo hepático desaparece necesariamente",
        "Puede acumularse y aumentar el riesgo de efectos adversos"
    ],
    correctAnswer: 3,
    explanation: "Una disminución del aclaramiento renal puede prolongar la exposición a medicamentos dependientes de eliminación renal y requerir ajustes de dosificación.",
    keyConcept: "Menor función renal → menor eliminación de ciertos fármacos → riesgo de acumulación."
},

{
    id: 771,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "ajuste-dosis",
    difficulty: "dificil",
    type: "aplicacion",
    question: "En un fármaco cuya eliminación depende principalmente del riñón, ¿qué estrategia puede considerarse cuando el aclaramiento renal disminuye significativamente?",
    options: [
        "Reducir la dosis de mantenimiento, ampliar el intervalo o aplicar una combinación apropiada según el fármaco",
        "Aumentar siempre la dosis sin evaluar exposición",
        "Eliminar automáticamente la dosis de carga de todos los medicamentos",
        "Cambiar la afinidad del receptor"
    ],
    correctAnswer: 0,
    explanation: "El ajuste puede realizarse modificando dosis, intervalo o ambos, según farmacocinética, objetivo terapéutico y grado de deterioro renal.",
    keyConcept: "Ajuste renal → modificar mantenimiento según capacidad de eliminación."
},

{
    id: 772,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "funcion-hepatica",
    difficulty: "dificil",
    type: "caso",
    question: "Una enfermedad hepática grave reduce la capacidad metabólica para un medicamento que depende extensamente del hígado. ¿Qué consecuencia farmacocinética puede aparecer?",
    options: [
        "El fármaco se elimina necesariamente más rápido",
        "Puede disminuir su aclaramiento y prolongarse su exposición",
        "Desaparece obligatoriamente su absorción",
        "La eficacia del receptor aumenta siempre"
    ],
    correctAnswer: 1,
    explanation: "La reducción de capacidad metabólica hepática puede disminuir el aclaramiento de ciertos medicamentos y aumentar o prolongar sus concentraciones.",
    keyConcept: "Disfunción hepática → puede reducir metabolismo y clearance."
},

{
    id: 773,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "flujo-hepatico",
    difficulty: "dificil",
    type: "integracion",
    question: "Para un medicamento con extracción hepática muy alta, ¿qué factor puede influir especialmente en su aclaramiento hepático?",
    options: [
        "El color de la formulación",
        "La densidad ósea",
        "El flujo sanguíneo hepático",
        "La cantidad de ADN nuclear"
    ],
    correctAnswer: 2,
    explanation: "El aclaramiento de fármacos con alta extracción hepática puede depender en gran medida del flujo de sangre que llega al hígado.",
    keyConcept: "Alta extracción hepática → clearance sensible al flujo hepático."
},

{
    id: 774,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "union-proteinas",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un fármaco está altamente unido a albúmina. Si disminuye significativamente la albúmina plasmática, ¿qué cambio inicial puede producirse?",
    options: [
        "Desaparición de la fracción libre",
        "Conversión del medicamento en albúmina",
        "Eliminación total instantánea",
        "Aumento de la fracción libre del fármaco"
    ],
    correctAnswer: 3,
    explanation: "Si existen menos sitios de unión disponibles, puede aumentar inicialmente la proporción libre de un medicamento altamente unido a albúmina.",
    keyConcept: "Menor unión proteica → posible aumento inicial de fracción libre."
},

{
    id: 775,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "monitorizacion-terapeutica",
    difficulty: "dificil",
    type: "aplicacion",
    question: "¿En qué situación resulta especialmente útil considerar monitorización de concentraciones plasmáticas de un medicamento?",
    options: [
        "Cuando tiene margen terapéutico estrecho y existe una relación útil entre concentración, eficacia y toxicidad",
        "Cuando su concentración no guarda ninguna relación con sus efectos",
        "Cuando carece completamente de efectos adversos",
        "En todos los medicamentos sin ninguna excepción"
    ],
    correctAnswer: 0,
    explanation: "La monitorización terapéutica es especialmente útil en ciertos fármacos con margen estrecho, variabilidad farmacocinética y relación conocida entre concentración y respuesta.",
    keyConcept: "TDM → útil en determinados fármacos de margen terapéutico estrecho."
},

{
    id: 776,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "concentracion-valle",
    difficulty: "dificil",
    type: "interpretacion",
    question: "En un tratamiento con dosis repetidas, ¿cuándo se obtiene una concentración valle o trough?",
    options: [
        "Inmediatamente después de cada dosis intravenosa",
        "Cerca del momento previo a la siguiente dosis",
        "Solo después de suspender el tratamiento durante semanas",
        "Exactamente cuando se alcanza Cmax"
    ],
    correctAnswer: 1,
    explanation: "La concentración valle corresponde al nivel bajo del intervalo de dosificación y suele medirse inmediatamente antes de la siguiente dosis cuando está indicado.",
    keyConcept: "Trough → concentración cercana al final del intervalo de dosificación."
},

{
    id: 777,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "farmacogenetica",
    difficulty: "dificil",
    type: "conceptual",
    question: "¿Qué estudia la farmacogenética?",
    options: [
        "La fabricación industrial de tabletas",
        "Únicamente las alergias alimentarias",
        "Cómo variantes genéticas pueden modificar la respuesta o el manejo de medicamentos",
        "La anatomía microscópica del riñón"
    ],
    correctAnswer: 2,
    explanation: "La farmacogenética analiza cómo diferencias genéticas pueden influir en farmacocinética, farmacodinamia, eficacia o riesgo de reacciones adversas.",
    keyConcept: "Farmacogenética → influencia de variantes genéticas en respuesta a fármacos."
},

{
    id: 778,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "variabilidad-metabolica",
    difficulty: "dificil",
    type: "caso",
    question: "Dos personas reciben la misma dosis de un fármaco, pero una presenta actividad muy reducida de la enzima que lo inactiva. ¿Qué resultado puede esperarse en esa persona?",
    options: [
        "El fármaco necesariamente no se absorbe",
        "La dosis administrada se transforma en receptor",
        "La concentración siempre será menor",
        "Puede presentar mayor exposición al fármaco activo"
    ],
    correctAnswer: 3,
    explanation: "Una menor capacidad para inactivar un fármaco puede disminuir su aclaramiento metabólico y aumentar la exposición, dependiendo de la vía involucrada.",
    keyConcept: "Variabilidad metabólica → misma dosis puede producir exposiciones distintas."
},

{
    id: 779,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "edad-farmacocinetica",
    difficulty: "dificil",
    type: "integracion",
    question: "¿Por qué la edad puede modificar la farmacocinética de un medicamento?",
    options: [
        "Porque composición corporal, función renal, función hepática y otros procesos fisiológicos pueden variar con la edad",
        "Porque los receptores desaparecen obligatoriamente después de cierta edad",
        "Porque las personas mayores no absorben ningún medicamento",
        "Porque la farmacocinética depende exclusivamente del peso"
    ],
    correctAnswer: 0,
    explanation: "Cambios relacionados con edad pueden afectar distribución, metabolismo y eliminación, aunque su importancia depende del medicamento y de la persona.",
    keyConcept: "Edad → puede modificar múltiples componentes de ADME."
},

{
    id: 780,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "individualizacion",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "Dos pacientes con el mismo diagnóstico reciben el mismo medicamento, pero presentan función renal, medicamentos concomitantes y características fisiológicas diferentes. ¿Qué principio farmacológico refleja mejor esta situación?",
    options: [
        "Todos los pacientes requieren exactamente la misma exposición",
        "La dosificación puede necesitar individualización según factores que modifican farmacocinética y respuesta",
        "La eficacia de un medicamento nunca varía entre individuos",
        "Las interacciones farmacológicas solo ocurren en laboratorio"
    ],
    correctAnswer: 1,
    explanation: "La respuesta y exposición farmacológica presentan variabilidad interindividual, por lo que determinados tratamientos requieren considerar características específicas del paciente.",
    keyConcept: "Farmacoterapia → individualizar cuando factores del paciente modifican exposición o respuesta."
},

// ============================================================
// FARMACOLOGÍA — CIERRE CORRECTO
// IDs 781–800
// ============================================================

{
    id: 781,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "dianas-farmacologicas",
    difficulty: "medio",
    type: "integracion",
    question: "Un fármaco no se une a un receptor clásico, sino que disminuye directamente la actividad de una proteína que cataliza una reacción celular. ¿Qué tipo de diana farmacológica está modificando?",
    options: [
        "Una enzima",
        "Un fosfolípido de reserva",
        "Un cromosoma completo",
        "Un eritrocito"
    ],
    correctAnswer: 0,
    explanation: "Las enzimas pueden actuar como dianas farmacológicas. Un fármaco puede modificar su actividad y alterar así una ruta bioquímica.",
    keyConcept: "Las dianas farmacológicas incluyen receptores, enzimas, canales iónicos y transportadores."
},

{
    id: 782,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "estructura-actividad",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Dos moléculas presentan estructuras químicas muy parecidas, pero una pequeña modificación hace que la segunda se una con mayor facilidad a su receptor. ¿Qué propiedad cambió directamente?",
    options: [
        "Excreción",
        "Afinidad",
        "Volumen sanguíneo",
        "Filtración glomerular"
    ],
    correctAnswer: 1,
    explanation: "La afinidad expresa la capacidad de un fármaco para unirse a su receptor. Cambios estructurales pueden modificar esa interacción.",
    keyConcept: "Estructura química → puede modificar afinidad por la diana."
},

{
    id: 783,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "estructura-actividad",
    difficulty: "dificil",
    type: "integracion",
    question: "Se modifica químicamente un fármaco y la nueva molécula produce el mismo efecto utilizando una cantidad menor. Si las demás condiciones son comparables, ¿qué propiedad aumentó?",
    options: [
        "Toxicidad necesariamente",
        "Excreción renal necesariamente",
        "Potencia",
        "Volumen plasmático"
    ],
    correctAnswer: 2,
    explanation: "Un fármaco más potente requiere una cantidad menor para producir un efecto determinado.",
    keyConcept: "Mayor potencia → menor cantidad necesaria para producir un mismo efecto."
},

{
    id: 784,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "farmacodinamia",
    difficulty: "dificil",
    type: "caso",
    question: "Un fármaco se une a una diana celular y desencadena una cascada que finalmente modifica la síntesis de determinadas proteínas. ¿Qué proceso pertenece principalmente al estudio de la farmacodinamia?",
    options: [
        "La salida del medicamento por la orina",
        "Su absorción intestinal",
        "Su transporte unido a albúmina",
        "La respuesta celular generada después de interactuar con su diana"
    ],
    correctAnswer: 3,
    explanation: "La farmacodinamia estudia los mecanismos de acción y las respuestas producidas por la interacción del fármaco con sus dianas.",
    keyConcept: "Farmacodinamia → mecanismo de acción y respuesta biológica."
},

{
    id: 785,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "dosis-respuesta",
    difficulty: "dificil",
    type: "interpretacion",
    question: "Al aumentar progresivamente la dosis de un fármaco, el efecto crece hasta alcanzar un nivel a partir del cual dosis mayores ya no incrementan la respuesta. ¿Qué representa ese punto?",
    options: [
        "El efecto máximo alcanzable",
        "La ausencia de absorción",
        "La eliminación completa",
        "La pérdida de toda afinidad"
    ],
    correctAnswer: 0,
    explanation: "La relación dosis-respuesta puede alcanzar una meseta correspondiente al efecto máximo que el fármaco produce en ese sistema.",
    keyConcept: "Dosis-respuesta → el efecto aumenta hasta alcanzar un máximo."
},

{
    id: 786,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "potencia-eficacia",
    difficulty: "dificil",
    type: "comparacion",
    question: "El fármaco A alcanza un efecto máximo de 100 unidades y el B uno de 60. Sin embargo, B necesita menor dosis para alcanzar 30 unidades de efecto. ¿Cuál interpretación es correcta?",
    options: [
        "B posee mayor eficacia porque requiere menor dosis",
        "A posee mayor eficacia, mientras B puede ser más potente para ese nivel de respuesta",
        "A y B tienen necesariamente igual potencia",
        "La eficacia depende únicamente de la absorción"
    ],
    correctAnswer: 1,
    explanation: "La eficacia se relaciona con el efecto máximo; la potencia, con la cantidad necesaria para producir un efecto determinado.",
    keyConcept: "Eficacia y potencia describen propiedades diferentes."
},

{
    id: 787,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "absorcion",
    difficulty: "medio",
    type: "caso",
    question: "Un medicamento administrado por vía oral permanece dentro del tubo digestivo y no consigue pasar hacia el torrente sanguíneo. ¿Qué etapa farmacocinética está fallando principalmente?",
    options: [
        "Distribución",
        "Metabolismo",
        "Absorción",
        "Excreción"
    ],
    correctAnswer: 2,
    explanation: "La absorción corresponde al paso del fármaco desde su sitio de administración hacia la circulación.",
    keyConcept: "Absorción → entrada del fármaco al torrente sanguíneo."
},

{
    id: 788,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "vias-administracion",
    difficulty: "medio",
    type: "comparacion",
    question: "¿Qué diferencia fundamental presenta una administración intravenosa frente a una administración oral respecto a la llegada inicial del fármaco a la sangre?",
    options: [
        "La intravenosa necesita absorción intestinal",
        "La oral introduce directamente toda la dosis en sangre",
        "Ambas necesitan atravesar primero la piel",
        "La intravenosa introduce el fármaco directamente en la circulación"
    ],
    correctAnswer: 3,
    explanation: "La vía intravenosa introduce el medicamento directamente en el torrente sanguíneo, mientras las vías extravasculares requieren una etapa de absorción.",
    keyConcept: "Vía intravenosa → acceso directo a circulación."
},

{
    id: 789,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "distribucion",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Dos tejidos reciben el mismo fármaco, pero uno posee un flujo sanguíneo considerablemente mayor. Si los demás factores son semejantes, ¿qué consecuencia inicial es más probable?",
    options: [
        "El fármaco puede llegar más rápidamente al tejido con mayor perfusión",
        "El tejido menos perfundido siempre recibirá primero el medicamento",
        "El flujo sanguíneo no influye en la distribución",
        "El medicamento se convierte en metabolito antes de entrar en sangre"
    ],
    correctAnswer: 0,
    explanation: "El flujo sanguíneo es uno de los factores que influye en la velocidad con la que un fármaco se distribuye hacia los tejidos.",
    keyConcept: "Distribución → depende, entre otros factores, de la perfusión tisular."
},

{
    id: 790,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "union-proteinas",
    difficulty: "dificil",
    type: "caso",
    question: "Un fármaco circula en gran proporción unido a proteínas plasmáticas. ¿Qué función cumplen estas proteínas en su farmacocinética?",
    options: [
        "Transforman siempre el fármaco en un compuesto tóxico",
        "Pueden influir en la fracción disponible para distribuirse hacia los tejidos",
        "Eliminan directamente el medicamento por los pulmones",
        "Convierten el medicamento en una hormona"
    ],
    correctAnswer: 1,
    explanation: "La unión a proteínas plasmáticas influye en la distribución porque la fracción unida y la libre presentan diferente disponibilidad para abandonar el plasma.",
    keyConcept: "Unión a proteínas plasmáticas → factor que modifica distribución."
},

{
    id: 791,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "citocromo-p450",
    difficulty: "medio",
    type: "aplicacion",
    question: "Un medicamento llega al hígado y es transformado por enzimas del sistema citocromo P450. ¿A qué proceso farmacocinético pertenece esta transformación?",
    options: [
        "Absorción",
        "Distribución",
        "Metabolismo",
        "Excreción"
    ],
    correctAnswer: 2,
    explanation: "El citocromo P450 participa en el metabolismo hepático de numerosos fármacos.",
    keyConcept: "Citocromo P450 → metabolismo de numerosos medicamentos."
},

{
    id: 792,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "metabolismo-excrecion",
    difficulty: "dificil",
    type: "integracion",
    question: "El hígado transforma un fármaco en un compuesto que puede eliminarse con mayor facilidad y posteriormente el riñón lo expulsa por la orina. ¿Qué secuencia describe el caso?",
    options: [
        "Distribución → absorción",
        "Excreción → absorción",
        "Absorción → farmacodinamia",
        "Metabolismo → excreción"
    ],
    correctAnswer: 3,
    explanation: "El metabolismo puede transformar el fármaco y la excreción posteriormente retirar del organismo el fármaco o sus metabolitos.",
    keyConcept: "Metabolismo y excreción son procesos distintos pero relacionados."
},

{
    id: 793,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "receptor-canal",
    difficulty: "medio",
    type: "caso",
    question: "Un fármaco se une a una proteína de membrana y en milisegundos modifica el paso de iones a través de ella. ¿Qué tipo de receptor explica mejor esta respuesta?",
    options: [
        "Receptor canal",
        "Receptor intracelular",
        "Receptor nuclear de acción génica",
        "Proteína plasmática transportadora"
    ],
    correctAnswer: 0,
    explanation: "Los receptores canal regulan el movimiento de iones y pueden producir respuestas muy rápidas.",
    keyConcept: "Receptor canal → flujo iónico y respuesta rápida."
},

{
    id: 794,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "receptor-proteina-g",
    difficulty: "dificil",
    type: "mecanismo",
    question: "Un fármaco activa un receptor de membrana que no es un canal, pero inicia una señal mediante una proteína G y posteriormente modifica segundos mensajeros. ¿Qué receptor está involucrado?",
    options: [
        "Receptor intracelular",
        "Receptor acoplado a proteína G",
        "Receptor canal",
        "Proteína de almacenamiento"
    ],
    correctAnswer: 1,
    explanation: "Los receptores acoplados a proteínas G transmiten señales hacia el interior celular mediante proteínas G y sistemas de segundos mensajeros.",
    keyConcept: "GPCR → proteína G → segundos mensajeros."
},

{
    id: 795,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "receptor-enzimatico",
    difficulty: "dificil",
    type: "mecanismo",
    question: "Después de unirse un ligando, un receptor de membrana activa una cascada de fosforilación dentro de la célula. Según la clasificación de la guía, ¿qué tipo de receptor corresponde mejor?",
    options: [
        "Receptor canal",
        "Receptor intracelular",
        "Receptor enzimático",
        "Proteína plasmática"
    ],
    correctAnswer: 2,
    explanation: "Los receptores enzimáticos pueden activar procesos intracelulares de fosforilación después de reconocer su ligando.",
    keyConcept: "Receptor enzimático → señalización mediante procesos de fosforilación."
},

{
    id: 796,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "receptor-intracelular",
    difficulty: "dificil",
    type: "comparacion",
    question: "Un fármaco produce cambios que tardan horas en manifestarse porque su diana modifica expresión genética y síntesis de proteínas. ¿Qué tipo de receptor es más compatible?",
    options: [
        "Canal iónico de respuesta inmediata",
        "Transportador renal",
        "Proteína plasmática",
        "Receptor intracelular"
    ],
    correctAnswer: 3,
    explanation: "Los receptores intracelulares pueden regular expresión génica; sus efectos suelen desarrollarse más lentamente porque implican cambios en síntesis proteica.",
    keyConcept: "Receptor intracelular → regulación génica y respuesta relativamente lenta."
},

{
    id: 797,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "velocidad-respuesta",
    difficulty: "dificil",
    type: "comparacion",
    question: "Dos fármacos actúan sobre dianas diferentes. El primero modifica directamente un canal iónico y el segundo regula transcripción génica. ¿Cuál respuesta suele comenzar más rápidamente?",
    options: [
        "La producida mediante el canal iónico",
        "La regulación de la transcripción",
        "Ambas necesariamente tardan horas",
        "La velocidad no depende del mecanismo receptor"
    ],
    correctAnswer: 0,
    explanation: "La regulación directa de canales puede generar respuestas en milisegundos, mientras la modificación de expresión génica requiere procesos celulares más prolongados.",
    keyConcept: "Canal iónico → rápido; receptor nuclear/intracelular → respuesta más lenta."
},

{
    id: 798,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "efectos-adversos",
    difficulty: "dificil",
    type: "caso",
    question: "A una dosis baja, un medicamento actúa principalmente sobre la diana buscada. Al aumentar mucho la dosis, comienza a interactuar también con otras dianas y aparecen efectos no deseados. ¿Qué principio farmacológico ilustra?",
    options: [
        "La absorción impide cualquier efecto adverso",
        "Los efectos adversos pueden aparecer por acción sobre dianas no deseadas",
        "La potencia elimina la toxicidad",
        "Todos los receptores producen exactamente la misma respuesta"
    ],
    correctAnswer: 1,
    explanation: "La pérdida de selectividad a exposiciones mayores puede favorecer interacción con otras dianas y aparición de efectos adversos.",
    keyConcept: "Acción sobre dianas no deseadas → posible origen de efectos adversos."
},

{
    id: 799,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "margen-terapeutico",
    difficulty: "dificil",
    type: "razonamiento-clinico",
    question: "El fármaco A produce beneficio a 20 mg y toxicidad importante a partir de 200 mg. El fármaco B produce beneficio a 20 mg y toxicidad importante a partir de 25 mg. Considerando solo estos datos, ¿cuál ofrece mayor separación entre dosis efectiva y tóxica?",
    options: [
        "El fármaco B",
        "Ambos presentan la misma separación",
        "El fármaco A",
        "No existe ninguna diferencia porque ambos son eficaces a 20 mg"
    ],
    correctAnswer: 2,
    explanation: "A presenta una separación mucho mayor entre la dosis que produce beneficio y aquella asociada con toxicidad.",
    keyConcept: "Mayor margen terapéutico → mayor separación entre dosis efectiva y tóxica."
},

{
    id: 800,
    module: "premedicina",
    topic: "farmacologia",
    subtopic: "integracion",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "Un medicamento oral se absorbe, circula unido parcialmente a proteínas plasmáticas, llega a un receptor en un tejido, produce una respuesta y posteriormente es transformado en el hígado y eliminado por el riñón. ¿Qué opción separa correctamente farmacocinética de farmacodinamia?",
    options: [
        "Solo la unión a proteínas pertenece a farmacodinamia",
        "Absorción, distribución, metabolismo y excreción corresponden a farmacocinética; interacción con la diana y respuesta corresponden a farmacodinamia",
        "La respuesta celular corresponde a farmacocinética y la excreción a farmacodinamia",
        "Todos los procesos descritos pertenecen exclusivamente a farmacodinamia"
    ],
    correctAnswer: 1,
    explanation: "La farmacocinética describe lo que el organismo hace con el fármaco mediante ADME; la farmacodinamia estudia la interacción con la diana, el mecanismo y los efectos producidos.",
    keyConcept: "Farmacocinética = ADME; farmacodinamia = mecanismo y efectos."
},

// ============================================================
// MATEMÁTICAS APLICADAS A CIENCIAS DE LA SALUD
// TANDA 1 — IDs 801–830
// ============================================================

{
    id: 801,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-peso",
    difficulty: "facil",
    type: "aplicacion",
    question: "La indicación de un medicamento es de 6 mg/kg por dosis. Si un paciente pesa 35 kg, ¿qué cantidad debe recibir en cada administración?",
    options: [
        "210 mg",
        "175 mg",
        "41 mg",
        "350 mg"
    ],
    correctAnswer: 0,
    explanation: "Se multiplica la dosis indicada por el peso: 6 mg/kg × 35 kg = 210 mg.",
    keyConcept: "Dosis por peso = mg/kg × peso en kg."
},

{
    id: 802,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-volumen",
    difficulty: "medio",
    type: "aplicacion",
    question: "Se requieren 375 mg de un medicamento. La presentación disponible contiene 250 mg en 5 mL. ¿Qué volumen corresponde a la dosis indicada?",
    options: [
        "5 mL",
        "7.5 mL",
        "3 mL",
        "12.5 mL"
    ],
    correctAnswer: 1,
    explanation: "250 mg corresponden a 5 mL. Entonces: (375 × 5) / 250 = 7.5 mL.",
    keyConcept: "Volumen = dosis requerida × volumen disponible / dosis disponible."
},

{
    id: 803,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-diaria-dividida",
    difficulty: "dificil",
    type: "multietapa",
    question: "Un medicamento se indica a 18 mg/kg/día, dividido en 3 dosis iguales. Si el paciente pesa 25 kg, ¿cuántos miligramos corresponden a cada dosis?",
    options: [
        "450 mg",
        "75 mg",
        "150 mg",
        "225 mg"
    ],
    correctAnswer: 2,
    explanation: "La dosis diaria es 18 × 25 = 450 mg/día. Al dividirla entre 3 administraciones: 450 / 3 = 150 mg por dosis.",
    keyConcept: "mg/kg/día → calcular dosis diaria y después dividir entre administraciones."
},

{
    id: 804,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "conversion-unidades",
    difficulty: "facil",
    type: "conversion",
    question: "Una dosis prescrita es de 0.625 g. ¿Cuántos miligramos representa?",
    options: [
        "62.5 mg",
        "6,250 mg",
        "0.625 mg",
        "625 mg"
    ],
    correctAnswer: 3,
    explanation: "1 g equivale a 1000 mg. Entonces 0.625 × 1000 = 625 mg.",
    keyConcept: "1 g = 1000 mg."
},

{
    id: 805,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "concentracion",
    difficulty: "medio",
    type: "calculo",
    question: "Después de preparar un medicamento, el frasco contiene 750 mg en un volumen total de 15 mL. ¿Cuál es la concentración resultante?",
    options: [
        "50 mg/mL",
        "75 mg/mL",
        "5 mg/mL",
        "112.5 mg/mL"
    ],
    correctAnswer: 0,
    explanation: "Concentración = 750 mg / 15 mL = 50 mg/mL.",
    keyConcept: "Concentración = cantidad de medicamento / volumen."
},

{
    id: 806,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "microgramos",
    difficulty: "medio",
    type: "conversion",
    question: "Una solución aporta 250 microgramos de un medicamento. ¿A cuántos miligramos equivale esta cantidad?",
    options: [
        "2.5 mg",
        "0.25 mg",
        "25 mg",
        "0.025 mg"
    ],
    correctAnswer: 1,
    explanation: "Como 1000 µg = 1 mg, entonces 250 µg / 1000 = 0.25 mg.",
    keyConcept: "1000 µg = 1 mg."
},

{
    id: 807,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-peso-volumen",
    difficulty: "dificil",
    type: "multietapa",
    question: "Un paciente de 28 kg requiere 5 mg/kg por dosis. La solución disponible contiene 70 mg/mL. ¿Qué volumen debe administrarse por dosis?",
    options: [
        "5 mL",
        "1 mL",
        "2 mL",
        "4 mL"
    ],
    correctAnswer: 2,
    explanation: "La dosis es 5 × 28 = 140 mg. Con 70 mg/mL, el volumen es 140 / 70 = 2 mL.",
    keyConcept: "Primero calcular mg por peso y después convertir la dosis a volumen."
},

{
    id: 808,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-maxima",
    difficulty: "dificil",
    type: "razonamiento-clinico",
    question: "La indicación establece 9 mg/kg por dosis para un paciente de 40 kg, con una dosis máxima permitida de 300 mg por administración. ¿Qué cantidad corresponde según los datos proporcionados?",
    options: [
        "360 mg",
        "40 mg",
        "9 mg",
        "300 mg"
    ],
    correctAnswer: 3,
    explanation: "El cálculo por peso produce 9 × 40 = 360 mg, pero el enunciado establece un máximo de 300 mg. Por ello se respeta el límite de 300 mg.",
    keyConcept: "Si la dosis calculada supera un máximo establecido, se aplica el límite indicado."
},

{
    id: 809,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "porcentaje-masa-volumen",
    difficulty: "medio",
    type: "interpretacion",
    question: "Una solución al 2% m/v contiene 2 g de soluto por cada 100 mL. ¿Cuántos gramos de soluto hay en 350 mL?",
    options: [
        "7 g",
        "3.5 g",
        "70 g",
        "0.7 g"
    ],
    correctAnswer: 0,
    explanation: "2 g corresponden a 100 mL. Para 350 mL: 2 × 350 / 100 = 7 g.",
    keyConcept: "Porcentaje m/v = gramos de soluto por cada 100 mL de solución."
},

{
    id: 810,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "diluciones",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Se necesitan preparar 200 mL de una solución al 3% a partir de una solución madre al 12%. Utilizando C1V1 = C2V2, ¿qué volumen de la solución madre se requiere?",
    options: [
        "25 mL",
        "50 mL",
        "75 mL",
        "100 mL"
    ],
    correctAnswer: 1,
    explanation: "12 × V1 = 3 × 200. Entonces V1 = 600 / 12 = 50 mL.",
    keyConcept: "Dilución: C1V1 = C2V2."
},

{
    id: 811,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dilucion-concentracion-final",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Se toman 20 mL de una solución de 30 mg/mL y se añade diluyente hasta obtener un volumen total de 120 mL. ¿Cuál es la concentración final?",
    options: [
        "30 mg/mL",
        "180 mg/mL",
        "5 mg/mL",
        "6 mg/mL"
    ],
    correctAnswer: 2,
    explanation: "Los 20 mL contienen 20 × 30 = 600 mg. Al distribuir 600 mg en 120 mL, la concentración final es 600 / 120 = 5 mg/mL.",
    keyConcept: "En una dilución se conserva la cantidad de soluto mientras cambia el volumen."
},

{
    id: 812,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "volumen-final",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una preparación contiene inicialmente 25 mL de medicamento y se agregan 75 mL de diluyente. Suponiendo volúmenes aditivos, ¿cuál es el volumen final?",
    options: [
        "50 mL",
        "75 mL",
        "25 mL",
        "100 mL"
    ],
    correctAnswer: 3,
    explanation: "El volumen final es 25 mL + 75 mL = 100 mL.",
    keyConcept: "Cuando el problema asume volúmenes aditivos, volumen final = suma de los volúmenes."
},

{
    id: 813,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "superficie-corporal",
    difficulty: "medio",
    type: "aplicacion",
    question: "La dosis de un medicamento se establece en 180 mg/m². Si la superficie corporal del paciente ya fue calculada en 1.5 m², ¿qué dosis corresponde?",
    options: [
        "270 mg",
        "120 mg",
        "181.5 mg",
        "360 mg"
    ],
    correctAnswer: 0,
    explanation: "180 mg/m² × 1.5 m² = 270 mg.",
    keyConcept: "Dosis por superficie corporal = mg/m² × superficie corporal."
},

{
    id: 814,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "superficie-corporal-volumen",
    difficulty: "dificil",
    type: "multietapa",
    question: "Un medicamento está indicado a 100 mg/m². Un paciente tiene una superficie corporal de 1.7 m² y la presentación disponible contiene 50 mg/mL. ¿Qué volumen corresponde?",
    options: [
        "1.7 mL",
        "3.4 mL",
        "5 mL",
        "8.5 mL"
    ],
    correctAnswer: 1,
    explanation: "La dosis es 100 × 1.7 = 170 mg. El volumen necesario es 170 / 50 = 3.4 mL.",
    keyConcept: "Dosis por m² → obtener mg → convertir a mL según concentración."
},

{
    id: 815,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "proporcionalidad",
    difficulty: "medio",
    type: "razonamiento",
    question: "Una preparación contiene 80 mg en 4 mL. Manteniendo la misma concentración, ¿cuántos miligramos habrá en 7 mL?",
    options: [
        "87 mg",
        "560 mg",
        "140 mg",
        "20 mg"
    ],
    correctAnswer: 2,
    explanation: "80/4 = 20 mg/mL. En 7 mL habrá 20 × 7 = 140 mg.",
    keyConcept: "Con concentración constante, cantidad y volumen son directamente proporcionales."
},

{
    id: 816,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-intervalos",
    difficulty: "medio",
    type: "aplicacion",
    question: "Un medicamento debe administrarse cada 6 horas durante 24 horas. ¿Cuántas administraciones corresponden en ese periodo si se mantienen intervalos regulares?",
    options: [
        "3",
        "6",
        "8",
        "4"
    ],
    correctAnswer: 3,
    explanation: "24 horas / 6 horas por intervalo = 4 administraciones en 24 horas.",
    keyConcept: "Número de dosis diarias = 24 / intervalo en horas."
},

{
    id: 817,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-diaria",
    difficulty: "dificil",
    type: "integracion",
    question: "Un paciente recibe 175 mg de un medicamento cada 8 horas. ¿Cuál es la cantidad total administrada en 24 horas?",
    options: [
        "525 mg",
        "350 mg",
        "1,400 mg",
        "175 mg"
    ],
    correctAnswer: 0,
    explanation: "Cada 8 horas corresponden 24/8 = 3 dosis diarias. Entonces 175 × 3 = 525 mg en 24 horas.",
    keyConcept: "Dosis diaria total = dosis individual × número de administraciones."
},

{
    id: 818,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "porcentaje",
    difficulty: "medio",
    type: "aplicacion",
    question: "En una muestra clínica de 320 personas, 64 presentan un resultado positivo. ¿Qué porcentaje de la muestra representa?",
    options: [
        "25%",
        "20%",
        "16%",
        "5%"
    ],
    correctAnswer: 1,
    explanation: "64/320 × 100 = 20%.",
    keyConcept: "Porcentaje = parte / total × 100."
},

{
    id: 819,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "proporcion-clinica",
    difficulty: "medio",
    type: "interpretacion",
    question: "En un grupo hay 30 pacientes con una característica y 120 sin ella. ¿Qué proporción del total presenta la característica?",
    options: [
        "30%",
        "25%",
        "20%",
        "15%"
    ],
    correctAnswer: 2,
    explanation: "El total es 30 + 120 = 150. La proporción es 30/150 = 0.20, equivalente a 20%.",
    keyConcept: "Una proporción compara una parte con el total."
},

{
    id: 820,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "cambio-porcentual",
    difficulty: "medio",
    type: "razonamiento",
    question: "El número de casos registrados disminuye de 160 a 120. ¿Cuál es la disminución porcentual respecto al valor inicial?",
    options: [
        "40%",
        "33.3%",
        "20%",
        "25%"
    ],
    correctAnswer: 3,
    explanation: "La disminución es 160 - 120 = 40. Respecto al valor inicial: 40/160 × 100 = 25%.",
    keyConcept: "Cambio porcentual = diferencia / valor inicial × 100."
},

{
    id: 821,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "concentracion-porcentual",
    difficulty: "dificil",
    type: "conversion",
    question: "Una solución al 1% m/v contiene 1 g de soluto en 100 mL. ¿Cuál es su concentración equivalente en mg/mL?",
    options: [
        "10 mg/mL",
        "1 mg/mL",
        "100 mg/mL",
        "0.1 mg/mL"
    ],
    correctAnswer: 0,
    explanation: "1 g = 1000 mg. Entonces 1000 mg / 100 mL = 10 mg/mL.",
    keyConcept: "1% m/v equivale a 10 mg/mL."
},

{
    id: 822,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "reconstitucion",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Después de reconstituir un vial, hay 1.5 g de medicamento en un volumen final de 6 mL. ¿Qué volumen contiene una dosis de 500 mg?",
    options: [
        "3 mL",
        "2 mL",
        "0.5 mL",
        "4 mL"
    ],
    correctAnswer: 1,
    explanation: "1.5 g = 1500 mg. La concentración es 1500/6 = 250 mg/mL. Para 500 mg se requieren 500/250 = 2 mL.",
    keyConcept: "Reconstitución → calcular concentración final antes de obtener el volumen de dosis."
},

{
    id: 823,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-peso-dia",
    difficulty: "dificil",
    type: "multietapa",
    question: "Un paciente de 16 kg tiene indicada una dosis de 30 mg/kg/día dividida cada 8 horas. ¿Cuántos miligramos corresponden a cada administración?",
    options: [
        "480 mg",
        "90 mg",
        "160 mg",
        "240 mg"
    ],
    correctAnswer: 2,
    explanation: "La dosis diaria es 30 × 16 = 480 mg. Cada 8 horas corresponden 3 dosis al día. 480/3 = 160 mg por dosis.",
    keyConcept: "Combinar dosis por peso con frecuencia de administración."
},

{
    id: 824,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "comparacion-concentraciones",
    difficulty: "dificil",
    type: "comparacion",
    question: "La presentación A contiene 300 mg en 6 mL y la presentación B contiene 400 mg en 10 mL. ¿Cuál tiene mayor concentración?",
    options: [
        "La presentación B",
        "Tienen la misma concentración",
        "No puede determinarse",
        "La presentación A"
    ],
    correctAnswer: 3,
    explanation: "A = 300/6 = 50 mg/mL. B = 400/10 = 40 mg/mL. Por tanto, A es más concentrada.",
    keyConcept: "Para comparar presentaciones, convertir ambas a la misma unidad de concentración."
},

{
    id: 825,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "balance-hidrico",
    difficulty: "medio",
    type: "aplicacion",
    question: "Durante un periodo de observación se registran ingresos de líquidos por 2,100 mL y egresos por 1,650 mL. ¿Cuál es el balance hídrico neto?",
    options: [
        "+450 mL",
        "-450 mL",
        "+3,750 mL",
        "-3,750 mL"
    ],
    correctAnswer: 0,
    explanation: "Balance = ingresos - egresos = 2100 - 1650 = +450 mL.",
    keyConcept: "Balance hídrico = ingresos - egresos."
},

{
    id: 826,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "balance-hidrico",
    difficulty: "medio",
    type: "interpretacion",
    question: "Un paciente registra 1,400 mL de ingresos y 1,850 mL de egresos durante un periodo. ¿Cuál es su balance neto?",
    options: [
        "+450 mL",
        "-450 mL",
        "-250 mL",
        "+3,250 mL"
    ],
    correctAnswer: 1,
    explanation: "1400 - 1850 = -450 mL. El signo negativo indica que los egresos superaron a los ingresos.",
    keyConcept: "Balance negativo → egresos mayores que ingresos."
},

{
    id: 827,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "imc",
    difficulty: "medio",
    type: "calculo",
    question: "Para un ejercicio clínico, utilice IMC = peso / talla². Si una persona pesa 72 kg y mide 1.80 m, ¿cuál es su IMC aproximado?",
    options: [
        "40.0 kg/m²",
        "18.0 kg/m²",
        "22.2 kg/m²",
        "25.9 kg/m²"
    ],
    correctAnswer: 2,
    explanation: "1.80² = 3.24. Entonces 72/3.24 ≈ 22.2 kg/m².",
    keyConcept: "IMC = peso en kg / talla en metros al cuadrado."
},

{
    id: 828,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "interpretacion-laboratorio",
    difficulty: "medio",
    type: "razonamiento",
    question: "Un valor de laboratorio aumenta de 80 unidades a 92 unidades. ¿En qué porcentaje aumentó respecto al valor inicial?",
    options: [
        "12%",
        "8%",
        "92%",
        "15%"
    ],
    correctAnswer: 3,
    explanation: "El aumento es 12. Entonces 12/80 × 100 = 15%.",
    keyConcept: "Aumento porcentual = incremento / valor inicial × 100."
},

{
    id: 829,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "prevalencia",
    difficulty: "medio",
    type: "aplicacion",
    question: "En una población de 2,000 personas se identifican 160 personas que presentan una condición en un momento determinado. ¿Cuál es la proporción expresada como porcentaje?",
    options: [
        "8%",
        "16%",
        "12.5%",
        "80%"
    ],
    correctAnswer: 0,
    explanation: "160/2000 × 100 = 8%. Cuando se trata de casos existentes en una población en un momento determinado, esta proporción puede utilizarse como medida de prevalencia.",
    keyConcept: "Prevalencia proporcional = casos existentes / población × 100."
},

{
    id: 830,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "integracion-dosis",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "Un paciente de 30 kg requiere 24 mg/kg/día de un medicamento, dividido en 4 dosis iguales. La presentación contiene 180 mg en 3 mL. ¿Qué volumen debe administrarse en cada dosis?",
    options: [
        "12 mL",
        "4 mL",
        "3 mL",
        "1.5 mL"
    ],
    correctAnswer: 2,
    explanation: "Dosis diaria = 24 × 30 = 720 mg. Cada dosis = 720/4 = 180 mg. La presentación contiene 180 mg en 3 mL, por lo que corresponden 3 mL por administración.",
    keyConcept: "Integración: mg/kg/día → dosis diaria → dosis individual → volumen."
},

// ============================================================
// MATEMÁTICAS APLICADAS A CIENCIAS DE LA SALUD
// TANDA 2 — IDs 831–860
// ============================================================

{
    id: 831,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "media-aritmetica",
    difficulty: "medio",
    type: "bioestadistica",
    question: "Las concentraciones de una sustancia medidas en cinco pacientes son 80, 90, 100, 110 y 120 mg/dL. ¿Cuál es la media aritmética?",
    options: [
        "100 mg/dL",
        "90 mg/dL",
        "105 mg/dL",
        "110 mg/dL"
    ],
    correctAnswer: 0,
    explanation: "La suma es 500 mg/dL. Al dividir entre 5 observaciones: 500/5 = 100 mg/dL.",
    keyConcept: "Media = suma de los valores / número de observaciones."
},

{
    id: 832,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "mediana",
    difficulty: "medio",
    type: "bioestadistica",
    question: "Los tiempos de recuperación de cinco pacientes fueron 3, 4, 5, 7 y 15 días. ¿Cuál es la mediana?",
    options: [
        "4 días",
        "5 días",
        "6.8 días",
        "7 días"
    ],
    correctAnswer: 1,
    explanation: "Los datos ya están ordenados. Al haber cinco observaciones, la mediana es el valor central: 5 días.",
    keyConcept: "Mediana → valor central de los datos ordenados."
},

{
    id: 833,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "moda",
    difficulty: "facil",
    type: "bioestadistica",
    question: "En un registro clínico aparecen los siguientes valores: 72, 75, 75, 75, 80, 82 y 90. ¿Cuál es la moda?",
    options: [
        "72",
        "80",
        "75",
        "90"
    ],
    correctAnswer: 2,
    explanation: "75 aparece tres veces y es el valor con mayor frecuencia.",
    keyConcept: "Moda → valor que aparece con mayor frecuencia."
},

{
    id: 834,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "rango",
    difficulty: "facil",
    type: "bioestadistica",
    question: "En una serie de mediciones, el valor mínimo es 62 y el máximo es 104. ¿Cuál es el rango?",
    options: [
        "166",
        "83",
        "52",
        "42"
    ],
    correctAnswer: 3,
    explanation: "Rango = valor máximo - valor mínimo = 104 - 62 = 42.",
    keyConcept: "Rango = máximo - mínimo."
},

{
    id: 835,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "media-ponderada",
    difficulty: "dificil",
    type: "bioestadistica",
    question: "En un estudio, 20 pacientes presentan una media de 70 unidades y otros 30 una media de 80 unidades. ¿Cuál es la media conjunta de los 50 pacientes?",
    options: [
        "76 unidades",
        "75 unidades",
        "74 unidades",
        "80 unidades"
    ],
    correctAnswer: 0,
    explanation: "Se ponderan las medias por el tamaño de cada grupo: (20×70 + 30×80)/50 = 3800/50 = 76.",
    keyConcept: "Media conjunta → ponderar cada media por el número de observaciones."
},

{
    id: 836,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "incidencia-acumulada",
    difficulty: "medio",
    type: "epidemiologia",
    question: "Al inicio de un seguimiento, 500 personas están libres de una enfermedad. Durante el periodo aparecen 25 casos nuevos. ¿Qué porcentaje desarrolló la enfermedad durante el seguimiento?",
    options: [
        "2.5%",
        "5%",
        "20%",
        "25%"
    ],
    correctAnswer: 1,
    explanation: "25/500 × 100 = 5%.",
    keyConcept: "Incidencia acumulada = casos nuevos / población inicialmente en riesgo."
},

{
    id: 837,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "prevalencia",
    difficulty: "medio",
    type: "epidemiologia",
    question: "En una comunidad de 1,500 habitantes existen 120 personas con una enfermedad en la fecha del estudio. ¿Cuál es la prevalencia expresada como porcentaje?",
    options: [
        "12%",
        "15%",
        "8%",
        "5%"
    ],
    correctAnswer: 2,
    explanation: "120/1500 × 100 = 8%.",
    keyConcept: "Prevalencia = casos existentes / población total."
},

{
    id: 838,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "riesgo-absoluto",
    difficulty: "medio",
    type: "epidemiologia",
    question: "En un grupo de 400 personas, 32 presentan un evento durante el seguimiento. ¿Cuál es el riesgo observado del evento?",
    options: [
        "32%",
        "12.5%",
        "0.8%",
        "8%"
    ],
    correctAnswer: 3,
    explanation: "32/400 = 0.08, equivalente a 8%.",
    keyConcept: "Riesgo = número de personas con el evento / número total en riesgo."
},

{
    id: 839,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "riesgo-relativo",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "En un grupo expuesto, 20 de 100 personas presentan un evento. En un grupo no expuesto, lo presentan 10 de 100. ¿Cuál es el riesgo relativo del grupo expuesto respecto al no expuesto?",
    options: [
        "2",
        "0.5",
        "10",
        "20"
    ],
    correctAnswer: 0,
    explanation: "Riesgo en expuestos = 20/100 = 0.20. Riesgo en no expuestos = 10/100 = 0.10. RR = 0.20/0.10 = 2.",
    keyConcept: "Riesgo relativo = riesgo en expuestos / riesgo en no expuestos."
},

{
    id: 840,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "interpretacion-riesgo-relativo",
    difficulty: "dificil",
    type: "interpretacion",
    question: "En un estudio se obtiene un riesgo relativo de 1.0 al comparar dos grupos. ¿Qué indica este resultado?",
    options: [
        "El grupo expuesto tiene el doble de riesgo",
        "Los riesgos observados son iguales",
        "El grupo expuesto no presenta ningún evento",
        "El riesgo disminuyó 100%"
    ],
    correctAnswer: 1,
    explanation: "Un riesgo relativo de 1 indica igualdad entre el riesgo del grupo expuesto y el del grupo de comparación.",
    keyConcept: "RR = 1 → ausencia de diferencia relativa de riesgo entre los grupos."
},

{
    id: 841,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "reduccion-absoluta-riesgo",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "El riesgo de un evento es de 18% en un grupo control y de 12% en un grupo que recibió una intervención. ¿Cuál es la reducción absoluta del riesgo?",
    options: [
        "33%",
        "1.5%",
        "30%",
        "6 puntos porcentuales"
    ],
    correctAnswer: 3,
    explanation: "La reducción absoluta del riesgo es 18% - 12% = 6 puntos porcentuales.",
    keyConcept: "Reducción absoluta del riesgo = riesgo control - riesgo intervención."
},

{
    id: 842,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "reduccion-relativa-riesgo",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "El riesgo disminuye de 20% en un grupo control a 15% en el grupo de intervención. ¿Cuál es la reducción relativa del riesgo?",
    options: [
        "5%",
        "75%",
        "25%",
        "33.3%"
    ],
    correctAnswer: 2,
    explanation: "La reducción absoluta es 20% - 15% = 5%. Respecto al riesgo inicial: 5/20 = 0.25 = 25%.",
    keyConcept: "Reducción relativa = reducción absoluta / riesgo del grupo control."
},

{
    id: 843,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "numero-necesario-tratar",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "Una intervención reduce el riesgo de un evento de 30% a 20%. Utilizando NNT = 1 / reducción absoluta del riesgo expresada como proporción, ¿cuál es el número necesario a tratar?",
    options: [
        "10",
        "5",
        "20",
        "100"
    ],
    correctAnswer: 0,
    explanation: "La reducción absoluta es 0.30 - 0.20 = 0.10. NNT = 1/0.10 = 10.",
    keyConcept: "NNT = 1 / reducción absoluta del riesgo."
},

{
    id: 844,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "sensibilidad",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "Una prueba se aplica a 100 personas que realmente tienen una enfermedad. La prueba identifica correctamente como positivas a 90 de ellas. ¿Cuál es su sensibilidad?",
    options: [
        "10%",
        "90%",
        "100%",
        "50%"
    ],
    correctAnswer: 1,
    explanation: "Sensibilidad = verdaderos positivos / total de personas enfermas = 90/100 = 90%.",
    keyConcept: "Sensibilidad → capacidad para identificar correctamente a quienes tienen la enfermedad."
},

{
    id: 845,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "especificidad",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "De 200 personas que realmente no tienen una enfermedad, una prueba clasifica correctamente como negativas a 180. ¿Cuál es la especificidad?",
    options: [
        "20%",
        "80%",
        "90%",
        "10%"
    ],
    correctAnswer: 2,
    explanation: "Especificidad = verdaderos negativos / total de personas sin enfermedad = 180/200 = 90%.",
    keyConcept: "Especificidad → capacidad para identificar correctamente a quienes no tienen la enfermedad."
},

{
    id: 846,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "falsos-negativos",
    difficulty: "medio",
    type: "prueba-diagnostica",
    question: "Entre 80 pacientes que realmente presentan una enfermedad, una prueba detecta correctamente a 68. ¿Cuántos falsos negativos hubo?",
    options: [
        "68",
        "80",
        "148",
        "12"
    ],
    correctAnswer: 3,
    explanation: "De los 80 enfermos, 68 fueron identificados. Los restantes 80 - 68 = 12 son falsos negativos.",
    keyConcept: "Falso negativo → paciente enfermo cuya prueba resulta negativa."
},

{
    id: 847,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "falsos-positivos",
    difficulty: "medio",
    type: "prueba-diagnostica",
    question: "En 150 personas sin una enfermedad, 135 obtienen correctamente un resultado negativo. ¿Cuántas presentan un resultado falso positivo?",
    options: [
        "15",
        "135",
        "10",
        "285"
    ],
    correctAnswer: 0,
    explanation: "150 - 135 = 15 personas sin enfermedad fueron clasificadas como positivas.",
    keyConcept: "Falso positivo → resultado positivo en una persona que no presenta la enfermedad."
},

{
    id: 848,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "valor-predictivo-positivo",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "Una prueba produce 80 resultados positivos. Después de confirmar el diagnóstico, se determina que 60 corresponden a personas que realmente tienen la enfermedad. ¿Cuál es el valor predictivo positivo?",
    options: [
        "60%",
        "75%",
        "80%",
        "25%"
    ],
    correctAnswer: 1,
    explanation: "VPP = verdaderos positivos / todos los resultados positivos = 60/80 = 75%.",
    keyConcept: "VPP → proporción de resultados positivos que corresponden a verdaderos enfermos."
},

{
    id: 849,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "valor-predictivo-negativo",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "Una prueba genera 120 resultados negativos. De ellos, 108 pertenecen a personas que realmente no tienen la enfermedad. ¿Cuál es el valor predictivo negativo?",
    options: [
        "12%",
        "108%",
        "90%",
        "80%"
    ],
    correctAnswer: 2,
    explanation: "VPN = verdaderos negativos / todos los resultados negativos = 108/120 = 90%.",
    keyConcept: "VPN → proporción de resultados negativos que son verdaderos negativos."
},

{
    id: 850,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "tabla-diagnostica",
    difficulty: "dificil",
    type: "integracion",
    question: "En un estudio diagnóstico hay 70 verdaderos positivos, 10 falsos negativos, 20 falsos positivos y 100 verdaderos negativos. ¿Cuántas personas participaron en total?",
    options: [
        "180",
        "200",
        "190",
        "210"
    ],
    correctAnswer: 1,
    explanation: "El total corresponde a la suma de las cuatro categorías: 70 + 10 + 20 + 100 = 200.",
    keyConcept: "Total de una tabla diagnóstica = VP + FN + FP + VN."
},

{
    id: 851,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "sensibilidad-integrada",
    difficulty: "dificil",
    type: "multietapa",
    question: "Una prueba se evalúa en 250 personas. Ochenta realmente tienen la enfermedad; de ellas, 72 obtienen resultado positivo. ¿Cuál es la sensibilidad de la prueba?",
    options: [
        "90%",
        "72%",
        "32%",
        "28.8%"
    ],
    correctAnswer: 0,
    explanation: "Para calcular sensibilidad solo se consideran las personas enfermas: 72/80 × 100 = 90%.",
    keyConcept: "El denominador de sensibilidad es el total de personas realmente enfermas."
},

{
    id: 852,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "especificidad-integrada",
    difficulty: "dificil",
    type: "multietapa",
    question: "En una evaluación participan 300 personas. Sesenta presentan la enfermedad, por lo que 240 no la presentan. Si 216 de las personas sin enfermedad obtienen resultado negativo, ¿cuál es la especificidad?",
    options: [
        "72%",
        "90%",
        "80%",
        "20%"
    ],
    correctAnswer: 1,
    explanation: "Especificidad = 216/240 × 100 = 90%.",
    keyConcept: "Para especificidad se utilizan verdaderos negativos y total de personas sin enfermedad."
},

{
    id: 853,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "tasa",
    difficulty: "medio",
    type: "epidemiologia",
    question: "Durante un año se registran 45 casos nuevos de una condición en una población de 9,000 personas. Si se expresa el resultado por cada 1,000 personas, ¿cuántos casos corresponden?",
    options: [
        "0.5 por 1,000",
        "45 por 1,000",
        "5 por 1,000",
        "50 por 1,000"
    ],
    correctAnswer: 2,
    explanation: "45/9000 × 1000 = 5 casos por cada 1000 personas.",
    keyConcept: "Una frecuencia puede expresarse utilizando una base común como 1,000 habitantes."
},

{
    id: 854,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "tasa-100000",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "En una población de 250,000 habitantes se registran 125 casos de una enfermedad. ¿Cuál es la frecuencia expresada por cada 100,000 habitantes?",
    options: [
        "125 por 100,000",
        "25 por 100,000",
        "500 por 100,000",
        "50 por 100,000"
    ],
    correctAnswer: 3,
    explanation: "125/250000 × 100000 = 50 casos por cada 100,000 habitantes.",
    keyConcept: "Frecuencia estandarizada = casos / población × base elegida."
},

{
    id: 855,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "mortalidad",
    difficulty: "medio",
    type: "epidemiologia",
    question: "En una población de 20,000 personas se registran 100 defunciones durante un periodo. ¿Qué porcentaje de la población representan esas defunciones?",
    options: [
        "0.5%",
        "5%",
        "2%",
        "0.05%"
    ],
    correctAnswer: 0,
    explanation: "100/20000 × 100 = 0.5%.",
    keyConcept: "Proporción porcentual = eventos / población × 100."
},

{
    id: 856,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "letalidad",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "Durante un brote se identifican 400 personas con una enfermedad y se registran 20 defunciones entre ellas. ¿Qué porcentaje de los casos falleció?",
    options: [
        "20%",
        "5%",
        "0.05%",
        "2%"
    ],
    correctAnswer: 1,
    explanation: "20/400 × 100 = 5%. El denominador está formado por las personas que presentaron la enfermedad.",
    keyConcept: "Letalidad proporcional = defunciones entre los casos / total de casos × 100."
},

{
    id: 857,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "razon",
    difficulty: "medio",
    type: "bioestadistica",
    question: "En un estudio hay 60 personas del grupo A y 40 del grupo B. ¿Cuál es la razón A:B simplificada?",
    options: [
        "2:3",
        "3:1",
        "3:2",
        "5:4"
    ],
    correctAnswer: 2,
    explanation: "60:40 se simplifica dividiendo ambos términos entre 20, obteniendo 3:2.",
    keyConcept: "Una razón compara dos cantidades entre sí."
},

{
    id: 858,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "probabilidad",
    difficulty: "medio",
    type: "razonamiento",
    question: "Si 30 de 200 personas seleccionadas presentan una característica, ¿cuál es la probabilidad empírica de seleccionar al azar una persona con esa característica dentro de ese grupo?",
    options: [
        "30%",
        "6.7%",
        "85%",
        "15%"
    ],
    correctAnswer: 3,
    explanation: "30/200 = 0.15, equivalente a 15%.",
    keyConcept: "Probabilidad empírica = casos favorables / total de observaciones."
},

{
    id: 859,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "interpretacion-media-mediana",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Los días de estancia hospitalaria de cinco pacientes son 2, 3, 3, 4 y 28. ¿Qué medida representa mejor el valor central típico del grupo frente a la presencia del dato extremo de 28 días?",
    options: [
        "La mediana",
        "El rango",
        "El máximo",
        "La suma"
    ],
    correctAnswer: 0,
    explanation: "La mediana es 3 días y es menos sensible al valor extremo de 28 que la media aritmética.",
    keyConcept: "La mediana es resistente a valores extremos."
},

{
    id: 860,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "caso-integrador",
    difficulty: "dificil",
    type: "bioestadistica-clinica",
    question: "En un estudio de 500 personas, 100 tienen una enfermedad. Una prueba identifica correctamente a 85 de las personas enfermas y produce resultado positivo en otras 40 personas que no tienen la enfermedad. ¿Cuántos verdaderos negativos hay?",
    options: [
        "360",
        "400",
        "375",
        "315"
    ],
    correctAnswer: 0,
    explanation: "De 500 personas, 100 tienen la enfermedad y 400 no la tienen. Entre las 400 sin enfermedad, 40 son falsos positivos. Por tanto, 400 - 40 = 360 verdaderos negativos.",
    keyConcept: "Construcción de tabla diagnóstica a partir de población, enfermedad y resultados de prueba."
},

// ============================================================
// MATEMÁTICAS APLICADAS A CIENCIAS DE LA SALUD
// TANDA 3 — IDs 861–890
// ============================================================

{
    id: 861,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "tabla-2x2",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "En un estudio diagnóstico se registran 96 verdaderos positivos, 24 falsos negativos, 30 falsos positivos y 150 verdaderos negativos. ¿Cuántas personas realmente presentan la enfermedad?",
    options: [
        "120",
        "126",
        "174",
        "300"
    ],
    correctAnswer: 0,
    explanation: "Las personas realmente enfermas son los verdaderos positivos más los falsos negativos: 96 + 24 = 120.",
    keyConcept: "Total de enfermos = verdaderos positivos + falsos negativos."
},

{
    id: 862,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "sensibilidad",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "Una prueba produce 108 verdaderos positivos y 12 falsos negativos. ¿Cuál es su sensibilidad?",
    options: [
        "80%",
        "90%",
        "88%",
        "10%"
    ],
    correctAnswer: 1,
    explanation: "Sensibilidad = VP / (VP + FN) = 108 / 120 = 0.90 = 90%.",
    keyConcept: "Sensibilidad = VP / (VP + FN)."
},

{
    id: 863,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "especificidad",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "En una evaluación diagnóstica se registran 171 verdaderos negativos y 19 falsos positivos. ¿Cuál es la especificidad?",
    options: [
        "81%",
        "19%",
        "90%",
        "95%"
    ],
    correctAnswer: 2,
    explanation: "Especificidad = VN / (VN + FP) = 171 / 190 = 0.90 = 90%.",
    keyConcept: "Especificidad = VN / (VN + FP)."
},

{
    id: 864,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "valor-predictivo-positivo",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "Una prueba genera 75 verdaderos positivos y 25 falsos positivos. Si una persona obtiene un resultado positivo dentro de este grupo estudiado, ¿qué porcentaje de los resultados positivos corresponde realmente a personas enfermas?",
    options: [
        "25%",
        "50%",
        "100%",
        "75%"
    ],
    correctAnswer: 3,
    explanation: "VPP = VP / (VP + FP) = 75 / 100 = 75%.",
    keyConcept: "Valor predictivo positivo = VP / total de resultados positivos."
},

{
    id: 865,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "valor-predictivo-negativo",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "Una prueba presenta 184 verdaderos negativos y 16 falsos negativos. ¿Cuál es el valor predictivo negativo en la población estudiada?",
    options: [
        "92%",
        "84%",
        "16%",
        "8%"
    ],
    correctAnswer: 0,
    explanation: "VPN = VN / (VN + FN) = 184 / 200 = 0.92 = 92%.",
    keyConcept: "Valor predictivo negativo = VN / total de resultados negativos."
},

{
    id: 866,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "exactitud-diagnostica",
    difficulty: "dificil",
    type: "integracion",
    question: "En 400 personas, una prueba clasifica correctamente a 90 personas enfermas y a 270 personas sanas. ¿Qué porcentaje del total fue clasificado correctamente?",
    options: [
        "80%",
        "90%",
        "75%",
        "92.5%"
    ],
    correctAnswer: 1,
    explanation: "Clasificaciones correctas = 90 + 270 = 360. Exactitud = 360/400 × 100 = 90%.",
    keyConcept: "Exactitud = (VP + VN) / total."
},

{
    id: 867,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "prevalencia-tabla",
    difficulty: "dificil",
    type: "integracion",
    question: "En una muestra de 600 personas hay 90 verdaderos positivos, 30 falsos negativos, 60 falsos positivos y 420 verdaderos negativos. ¿Cuál es la prevalencia de la enfermedad en la muestra?",
    options: [
        "15%",
        "25%",
        "20%",
        "30%"
    ],
    correctAnswer: 2,
    explanation: "Personas enfermas = 90 + 30 = 120. Prevalencia = 120/600 × 100 = 20%.",
    keyConcept: "Prevalencia = personas realmente enfermas / población total."
},

{
    id: 868,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "riesgo-relativo",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "En 250 personas expuestas se observan 50 eventos. En 500 personas no expuestas se observan 50 eventos. ¿Cuál es el riesgo relativo de los expuestos respecto a los no expuestos?",
    options: [
        "0.5",
        "1",
        "4",
        "2"
    ],
    correctAnswer: 3,
    explanation: "Riesgo expuestos = 50/250 = 0.20. Riesgo no expuestos = 50/500 = 0.10. RR = 0.20/0.10 = 2.",
    keyConcept: "RR compara riesgos, no números absolutos de eventos."
},

{
    id: 869,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "interpretacion-riesgo",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un estudio obtiene un riesgo relativo de 0.60 para un evento en el grupo de intervención respecto al grupo control. ¿Cuál es la interpretación matemática más adecuada?",
    options: [
        "El riesgo del grupo de intervención equivale al 60% del riesgo observado en el grupo control",
        "El evento ocurre en exactamente 60 personas",
        "El riesgo aumentó 60 puntos porcentuales",
        "El grupo control tiene riesgo cero"
    ],
    correctAnswer: 0,
    explanation: "Un RR de 0.60 significa que el riesgo en el grupo de intervención es 0.60 veces el riesgo del grupo de referencia.",
    keyConcept: "RR < 1 indica menor riesgo relativo en el grupo del numerador."
},

{
    id: 870,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "reduccion-riesgo",
    difficulty: "dificil",
    type: "multietapa",
    question: "En un grupo control, 40 de 200 personas presentan un evento. En el grupo de intervención, lo presentan 20 de 200. ¿Cuál es la reducción absoluta del riesgo?",
    options: [
        "50 puntos porcentuales",
        "10 puntos porcentuales",
        "20 puntos porcentuales",
        "5 puntos porcentuales"
    ],
    correctAnswer: 1,
    explanation: "Riesgo control = 40/200 = 20%. Riesgo intervención = 20/200 = 10%. Reducción absoluta = 20% - 10% = 10 puntos porcentuales.",
    keyConcept: "RAR = riesgo control - riesgo intervención."
},

{
    id: 871,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "nnt",
    difficulty: "dificil",
    type: "multietapa",
    question: "Una intervención reduce el riesgo de una complicación de 16% a 12%. Utilizando NNT = 1/RAR, con la reducción expresada como proporción, ¿cuál es el NNT?",
    options: [
        "4",
        "12",
        "25",
        "40"
    ],
    correctAnswer: 2,
    explanation: "RAR = 0.16 - 0.12 = 0.04. NNT = 1/0.04 = 25.",
    keyConcept: "Para calcular NNT, la reducción absoluta debe expresarse como proporción decimal."
},

{
    id: 872,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "aumento-absoluto-riesgo",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "Un efecto adverso ocurre en 3% del grupo control y en 8% del grupo que recibe una intervención. ¿Cuál es el aumento absoluto del riesgo?",
    options: [
        "11%",
        "2.67%",
        "37.5%",
        "5 puntos porcentuales"
    ],
    correctAnswer: 3,
    explanation: "Aumento absoluto = 8% - 3% = 5 puntos porcentuales.",
    keyConcept: "Aumento absoluto del riesgo = riesgo intervención - riesgo control."
},

{
    id: 873,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "probabilidad-complementaria",
    difficulty: "medio",
    type: "probabilidad",
    question: "En una población, la probabilidad de presentar un determinado resultado es 0.18. ¿Cuál es la probabilidad de no presentarlo?",
    options: [
        "0.82",
        "0.18",
        "1.18",
        "0.72"
    ],
    correctAnswer: 0,
    explanation: "La probabilidad complementaria es 1 - 0.18 = 0.82.",
    keyConcept: "P(no A) = 1 - P(A)."
},

{
    id: 874,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "probabilidad-conjunta",
    difficulty: "dificil",
    type: "probabilidad",
    question: "Para un ejercicio teórico, dos eventos independientes tienen probabilidades de 0.5 y 0.2. ¿Cuál es la probabilidad de que ambos ocurran?",
    options: [
        "0.70",
        "0.10",
        "0.30",
        "0.025"
    ],
    correctAnswer: 1,
    explanation: "Para eventos independientes: P(A y B) = P(A) × P(B) = 0.5 × 0.2 = 0.10.",
    keyConcept: "Eventos independientes → multiplicar probabilidades para obtener la intersección."
},

{
    id: 875,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "probabilidad-union",
    difficulty: "dificil",
    type: "probabilidad",
    question: "En un ejercicio, dos eventos son mutuamente excluyentes y tienen probabilidades de 0.25 y 0.15. ¿Cuál es la probabilidad de que ocurra uno u otro?",
    options: [
        "0.10",
        "0.0375",
        "0.40",
        "0.60"
    ],
    correctAnswer: 2,
    explanation: "Al ser mutuamente excluyentes, no pueden ocurrir simultáneamente. P(A o B) = 0.25 + 0.15 = 0.40.",
    keyConcept: "Eventos mutuamente excluyentes → P(A ∪ B) = P(A) + P(B)."
},

{
    id: 876,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "media-valores-extremos",
    difficulty: "dificil",
    type: "bioestadistica",
    question: "Las estancias hospitalarias son 2, 3, 3, 4 y 28 días. ¿Cuál es la media aritmética?",
    options: [
        "3 días",
        "5 días",
        "28 días",
        "8 días"
    ],
    correctAnswer: 3,
    explanation: "La suma es 40 y existen 5 observaciones. Media = 40/5 = 8 días. El valor extremo de 28 eleva considerablemente la media.",
    keyConcept: "La media es sensible a valores extremos."
},

{
    id: 877,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "mediana-par",
    difficulty: "medio",
    type: "bioestadistica",
    question: "Los valores ordenados de seis mediciones son 10, 12, 14, 18, 20 y 26. ¿Cuál es la mediana?",
    options: [
        "16",
        "14",
        "18",
        "15"
    ],
    correctAnswer: 0,
    explanation: "Con seis valores se promedian los dos centrales: (14 + 18)/2 = 16.",
    keyConcept: "Con un número par de observaciones, la mediana es la media de los dos valores centrales."
},

{
    id: 878,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dispersion",
    difficulty: "medio",
    type: "interpretacion",
    question: "Dos grupos tienen la misma media. En el grupo A los valores están muy próximos entre sí, mientras que en el grupo B están mucho más separados. ¿Qué grupo presenta mayor dispersión?",
    options: [
        "El grupo A necesariamente",
        "El grupo B",
        "Ambos necesariamente tienen dispersión cero",
        "La media permite afirmar que la dispersión es idéntica"
    ],
    correctAnswer: 1,
    explanation: "La dispersión describe cuánto se separan los valores entre sí o respecto a una medida central. Valores más extendidos implican mayor dispersión.",
    keyConcept: "Misma media no implica misma variabilidad."
},

{
    id: 879,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "desviacion-estandar",
    difficulty: "dificil",
    type: "interpretacion",
    question: "Dos muestras tienen una media de 100. La muestra A tiene desviación estándar de 4 y la muestra B de 18. ¿Qué afirmación es correcta?",
    options: [
        "A presenta mayor variabilidad",
        "Ambas tienen exactamente la misma distribución",
        "B presenta mayor dispersión alrededor de la media",
        "La desviación estándar determina cuál media es mayor"
    ],
    correctAnswer: 2,
    explanation: "Una desviación estándar mayor indica que, en general, los valores presentan mayor dispersión alrededor de la media.",
    keyConcept: "Mayor desviación estándar → mayor dispersión."
},

{
    id: 880,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "percentiles",
    difficulty: "dificil",
    type: "interpretacion",
    question: "Una medición se encuentra en el percentil 80 de una población de referencia. ¿Qué significa matemáticamente?",
    options: [
        "La medición es 80 veces mayor que la media",
        "Exactamente 80 personas tienen el mismo valor",
        "El valor representa 80% de la media",
        "Aproximadamente 80% de los valores de referencia se encuentran en ese valor o por debajo de él"
    ],
    correctAnswer: 3,
    explanation: "El percentil 80 señala una posición relativa: aproximadamente 80% de las observaciones se encuentran en ese valor o por debajo.",
    keyConcept: "Percentil → posición relativa dentro de una distribución."
},

{
    id: 881,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "frecuencia-relativa",
    difficulty: "medio",
    type: "bioestadistica",
    question: "En una muestra de 250 registros, una categoría aparece 45 veces. ¿Cuál es su frecuencia relativa expresada como porcentaje?",
    options: [
        "18%",
        "45%",
        "5.6%",
        "11.25%"
    ],
    correctAnswer: 0,
    explanation: "45/250 × 100 = 18%.",
    keyConcept: "Frecuencia relativa = frecuencia de la categoría / total."
},

{
    id: 882,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "frecuencia-acumulada",
    difficulty: "medio",
    type: "interpretacion-tabla",
    question: "Una tabla registra 12 pacientes en la categoría A, 18 en B y 25 en C. ¿Cuál es la frecuencia acumulada hasta incluir la categoría B?",
    options: [
        "18",
        "30",
        "43",
        "55"
    ],
    correctAnswer: 1,
    explanation: "La frecuencia acumulada hasta B incluye A y B: 12 + 18 = 30.",
    keyConcept: "Frecuencia acumulada → suma progresiva de frecuencias."
},

{
    id: 883,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "proporcion-cambio",
    difficulty: "dificil",
    type: "interpretacion",
    question: "La proporción de pacientes con determinado hallazgo pasa de 0.40 a 0.30. ¿Cuál fue la disminución relativa respecto al valor inicial?",
    options: [
        "10%",
        "75%",
        "25%",
        "33.3%"
    ],
    correctAnswer: 2,
    explanation: "La disminución absoluta es 0.10. Respecto al valor inicial: 0.10/0.40 = 0.25 = 25%.",
    keyConcept: "Cambio relativo = cambio absoluto / valor inicial."
},

{
    id: 884,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "incidencia",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "Se siguen 800 personas inicialmente libres de una enfermedad. Durante el periodo, 32 desarrollan la enfermedad. ¿Cuál es la incidencia acumulada porcentual?",
    options: [
        "2%",
        "8%",
        "25%",
        "4%"
    ],
    correctAnswer: 3,
    explanation: "32/800 × 100 = 4%.",
    keyConcept: "Incidencia acumulada → casos nuevos / población inicialmente en riesgo."
},

{
    id: 885,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "prevalencia-incidencia",
    difficulty: "dificil",
    type: "comparacion",
    question: "Al inicio de un año, una población de 1,000 personas tiene 50 casos existentes de una enfermedad. Durante el año aparecen 20 casos nuevos. Si se pregunta únicamente por la prevalencia al inicio del año, ¿qué porcentaje corresponde?",
    options: [
        "5%",
        "2%",
        "7%",
        "20%"
    ],
    correctAnswer: 0,
    explanation: "La prevalencia inicial utiliza los casos existentes en ese momento: 50/1000 × 100 = 5%. Los 20 casos posteriores no pertenecen a la prevalencia inicial.",
    keyConcept: "El momento de medición determina qué casos se incluyen en una prevalencia."
},

{
    id: 886,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "tasa-poblacional",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "En una población de 80,000 habitantes se registran 240 eventos. ¿Cuál es la frecuencia expresada por cada 10,000 habitantes?",
    options: [
        "3 por 10,000",
        "30 por 10,000",
        "240 por 10,000",
        "300 por 10,000"
    ],
    correctAnswer: 1,
    explanation: "240/80000 × 10000 = 30 por cada 10,000 habitantes.",
    keyConcept: "Para cambiar la base de una frecuencia se multiplica la proporción por la base deseada."
},

{
    id: 887,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-estadistica",
    difficulty: "dificil",
    type: "integracion-clinica",
    question: "Cuatro pacientes reciben dosis de 120, 140, 160 y 180 mg. ¿Cuál es la dosis media administrada?",
    options: [
        "160 mg",
        "140 mg",
        "150 mg",
        "600 mg"
    ],
    correctAnswer: 2,
    explanation: "La suma es 600 mg. Media = 600/4 = 150 mg.",
    keyConcept: "Las medidas estadísticas pueden aplicarse a variables clínicas cuantitativas."
},

{
    id: 888,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "conversion-clinica",
    difficulty: "dificil",
    type: "multietapa",
    question: "Una solución contiene 0.8 g de medicamento en 20 mL. ¿Qué volumen contiene 120 mg?",
    options: [
        "1.5 mL",
        "6 mL",
        "15 mL",
        "3 mL"
    ],
    correctAnswer: 3,
    explanation: "0.8 g = 800 mg. Concentración = 800/20 = 40 mg/mL. Volumen = 120/40 = 3 mL.",
    keyConcept: "Conversión de masa → concentración → volumen requerido."
},

{
    id: 889,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-superficie",
    difficulty: "dificil",
    type: "multietapa",
    question: "Un medicamento se indica a 125 mg/m². La superficie corporal del paciente es 1.44 m² y la presentación contiene 60 mg/mL. ¿Qué volumen corresponde?",
    options: [
        "3 mL",
        "1.8 mL",
        "2.4 mL",
        "4.8 mL"
    ],
    correctAnswer: 0,
    explanation: "Dosis = 125 × 1.44 = 180 mg. Volumen = 180/60 = 3 mL.",
    keyConcept: "Integrar dosis por superficie corporal con concentración de la presentación."
},

{
    id: 890,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "caso-integrador",
    difficulty: "dificil",
    type: "razonamiento-clinico",
    question: "Un estudio incluye 1,000 personas. Doscientas presentan una enfermedad. Una prueba identifica correctamente a 180 de ellas y clasifica como positivas a 80 personas que no tienen la enfermedad. ¿Cuál es la especificidad de la prueba?",
    options: [
        "80%",
        "90%",
        "72%",
        "92%"
    ],
    correctAnswer: 1,
    explanation: "Hay 800 personas sin enfermedad. Si 80 son falsos positivos, 720 son verdaderos negativos. Especificidad = 720/800 × 100 = 90%.",
    keyConcept: "Caso integrado: población → sanos → falsos positivos → verdaderos negativos → especificidad."
},

// ============================================================
// MATEMÁTICAS APLICADAS A CIENCIAS DE LA SALUD
// TANDA FINAL — IDs 891–900
// ============================================================

{
    id: 891,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dosis-multietapa",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "Un paciente de 36 kg debe recibir 20 mg/kg/día de un medicamento dividido en 4 administraciones iguales. La presentación disponible contiene 120 mg en 2 mL. ¿Qué volumen corresponde a cada administración?",
    options: [
        "3 mL",
        "1.5 mL",
        "6 mL",
        "2 mL"
    ],
    correctAnswer: 0,
    explanation: "La dosis diaria es 20 × 36 = 720 mg. Cada administración contiene 720/4 = 180 mg. La concentración disponible es 120/2 = 60 mg/mL. Por tanto, 180/60 = 3 mL.",
    keyConcept: "Integración de dosis por peso, dosis diaria dividida y concentración."
},

{
    id: 892,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "dilucion",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Se necesitan preparar 300 mL de una solución al 2% a partir de una solución concentrada al 15%. Utilizando C1V1 = C2V2, ¿qué volumen de la solución al 15% debe utilizarse?",
    options: [
        "20 mL",
        "40 mL",
        "30 mL",
        "45 mL"
    ],
    correctAnswer: 1,
    explanation: "15 × V1 = 2 × 300 = 600. Entonces V1 = 600/15 = 40 mL.",
    keyConcept: "Dilución: C1V1 = C2V2."
},

{
    id: 893,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "concentracion-dilucion",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Se tienen 8 mL de una solución con concentración de 75 mg/mL. Se añade diluyente hasta alcanzar un volumen final de 30 mL. ¿Cuál es la concentración final?",
    options: [
        "75 mg/mL",
        "12.5 mg/mL",
        "20 mg/mL",
        "281.25 mg/mL"
    ],
    correctAnswer: 2,
    explanation: "La cantidad de soluto es 8 × 75 = 600 mg. Después de diluir hasta 30 mL, la concentración es 600/30 = 20 mg/mL.",
    keyConcept: "En una dilución se conserva la cantidad de soluto."
},

{
    id: 894,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "tabla-2x2",
    difficulty: "dificil",
    type: "prueba-diagnostica",
    question: "En 500 personas se obtienen 90 verdaderos positivos, 10 falsos negativos, 60 falsos positivos y 340 verdaderos negativos. ¿Qué porcentaje de las personas estudiadas realmente presenta la enfermedad?",
    options: [
        "18%",
        "30%",
        "90%",
        "20%"
    ],
    correctAnswer: 3,
    explanation: "Las personas enfermas son VP + FN = 90 + 10 = 100. La proporción es 100/500 = 0.20, equivalente a 20%.",
    keyConcept: "Enfermos reales = VP + FN; prevalencia = enfermos / total."
},

{
    id: 895,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "prueba-diagnostica",
    difficulty: "dificil",
    type: "integracion",
    question: "Una prueba se evalúa en 300 personas. Sesenta realmente tienen una enfermedad y la prueba identifica correctamente a 54 de ellas. Entre las 240 personas sin enfermedad, 24 obtienen un resultado positivo. ¿Cuál es la especificidad?",
    options: [
        "90%",
        "80%",
        "96%",
        "76%"
    ],
    correctAnswer: 0,
    explanation: "De las 240 personas sin enfermedad, 24 son falsos positivos y 216 verdaderos negativos. Especificidad = 216/240 = 0.90 = 90%.",
    keyConcept: "Especificidad = VN / (VN + FP)."
},

{
    id: 896,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "riesgo-relativo",
    difficulty: "dificil",
    type: "epidemiologia",
    question: "En un grupo de 600 personas expuestas, 72 desarrollan un evento. En otro grupo de 400 personas no expuestas, 24 desarrollan el mismo evento. ¿Cuál es el riesgo relativo asociado con la exposición?",
    options: [
        "0.5",
        "2",
        "3",
        "6"
    ],
    correctAnswer: 1,
    explanation: "Riesgo en expuestos = 72/600 = 0.12. Riesgo en no expuestos = 24/400 = 0.06. RR = 0.12/0.06 = 2.",
    keyConcept: "Riesgo relativo = riesgo en expuestos / riesgo en no expuestos."
},

{
    id: 897,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "nnt",
    difficulty: "dificil",
    type: "razonamiento-clinico",
    question: "Una intervención reduce la frecuencia de un evento de 25% a 15%. Si NNT = 1 dividido entre la reducción absoluta del riesgo expresada como proporción, ¿cuál es el NNT?",
    options: [
        "4",
        "25",
        "10",
        "40"
    ],
    correctAnswer: 2,
    explanation: "La reducción absoluta es 25% - 15% = 10%, equivalente a 0.10. NNT = 1/0.10 = 10.",
    keyConcept: "NNT = 1/RAR."
},

{
    id: 898,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "estadistica-descriptiva",
    difficulty: "dificil",
    type: "interpretacion",
    question: "Los valores de una variable clínica son 4, 5, 5, 6 y 30. Si se busca describir el centro de los datos reduciendo la influencia del valor extremo, ¿qué medida es la más apropiada?",
    options: [
        "Rango",
        "Media aritmética",
        "Valor máximo",
        "Mediana"
    ],
    correctAnswer: 3,
    explanation: "La mediana es 5 y es menos sensible al valor extremo de 30 que la media aritmética.",
    keyConcept: "La mediana es una medida de tendencia central resistente a valores extremos."
},

{
    id: 899,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "superficie-corporal",
    difficulty: "dificil",
    type: "multietapa",
    question: "Un medicamento se prescribe a 160 mg/m². La superficie corporal de un paciente es de 1.25 m². Si la presentación contiene 100 mg en 2 mL, ¿qué volumen corresponde a la dosis calculada?",
    options: [
        "4 mL",
        "2 mL",
        "2.5 mL",
        "5 mL"
    ],
    correctAnswer: 0,
    explanation: "Dosis = 160 × 1.25 = 200 mg. La presentación contiene 100 mg en 2 mL, equivalente a 50 mg/mL. Para 200 mg se requieren 4 mL.",
    keyConcept: "Dosis por superficie corporal seguida de conversión a volumen."
},

{
    id: 900,
    module: "razonamiento",
    topic: "matematicas",
    subtopic: "integracion-bioestadistica",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "En un estudio de 800 personas, 160 realmente presentan una enfermedad. Una prueba detecta correctamente a 144 de ellas. De las personas sin enfermedad, 64 reciben un resultado falso positivo. ¿Cuáles son, respectivamente, la sensibilidad y la especificidad de la prueba?",
    options: [
        "80% y 90%",
        "90% y 90%",
        "90% y 80%",
        "80% y 80%"
    ],
    correctAnswer: 1,
    explanation: "Sensibilidad = 144/160 = 90%. Hay 640 personas sin enfermedad; 64 son falsos positivos, por lo que 576 son verdaderos negativos. Especificidad = 576/640 = 90%.",
    keyConcept: "Integración de sensibilidad y especificidad a partir de una tabla diagnóstica implícita."
},

// ============================================================
// FÍSICA / BIOFÍSICA APLICADA A CIENCIAS DE LA SALUD
// TANDA 1 — IDs 901–930
// Fluidos, gases y termodinámica
// ============================================================

{
    id: 901,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "presion",
    difficulty: "facil",
    type: "conceptual",
    question: "La presión se define como la fuerza aplicada sobre una determinada área. Si la misma fuerza actúa sobre un área menor, ¿qué ocurre con la presión?",
    options: [
        "Aumenta",
        "Disminuye",
        "Permanece igual",
        "Se vuelve cero"
    ],
    correctAnswer: 0,
    explanation: "Como P = F/A, manteniendo constante la fuerza, una disminución del área produce un aumento de la presión.",
    keyConcept: "Presión = fuerza / área."
},

{
    id: 902,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "presion",
    difficulty: "medio",
    type: "calculo",
    question: "Una fuerza de 120 N actúa perpendicularmente sobre un área de 0.04 m². ¿Qué presión ejerce?",
    options: [
        "480 Pa",
        "3,000 Pa",
        "30 Pa",
        "4.8 Pa"
    ],
    correctAnswer: 1,
    explanation: "P = F/A = 120/0.04 = 3,000 Pa.",
    keyConcept: "Pascal = N/m²."
},

{
    id: 903,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "densidad",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una muestra tiene una masa de 180 g y ocupa un volumen de 150 mL. ¿Cuál es su densidad?",
    options: [
        "0.83 g/mL",
        "27 g/mL",
        "1.2 g/mL",
        "330 g/mL"
    ],
    correctAnswer: 2,
    explanation: "Densidad = masa/volumen = 180/150 = 1.2 g/mL.",
    keyConcept: "Densidad = masa / volumen."
},

{
    id: 904,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "presion-hidrostatica",
    difficulty: "medio",
    type: "razonamiento",
    question: "En un líquido en reposo, ¿qué ocurre con la presión hidrostática al aumentar la profundidad, manteniendo constantes la densidad y la gravedad?",
    options: [
        "Disminuye",
        "No cambia",
        "Desaparece",
        "Aumenta"
    ],
    correctAnswer: 3,
    explanation: "La presión hidrostática depende de P = ρgh. Al aumentar la profundidad h, aumenta la presión.",
    keyConcept: "Presión hidrostática → aumenta con profundidad."
},

{
    id: 905,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "presion-hidrostatica",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Dos puntos se encuentran dentro del mismo líquido en reposo. El punto A está a mayor profundidad que el punto B. ¿Cuál presenta mayor presión hidrostática?",
    options: [
        "El punto A",
        "El punto B",
        "Ambos tienen presión cero",
        "La profundidad no influye"
    ],
    correctAnswer: 0,
    explanation: "Dentro del mismo líquido, la presión hidrostática aumenta conforme aumenta la profundidad.",
    keyConcept: "Mayor profundidad → mayor presión hidrostática."
},

{
    id: 906,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "principio-pascal",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué establece el principio de Pascal para un fluido confinado?",
    options: [
        "La presión solo se transmite hacia abajo",
        "Un cambio de presión se transmite a través del fluido",
        "Todo fluido posee densidad cero",
        "La presión desaparece al aumentar el volumen"
    ],
    correctAnswer: 1,
    explanation: "El principio de Pascal establece que un cambio de presión aplicado a un fluido confinado se transmite a través del fluido.",
    keyConcept: "Pascal → transmisión de presión en un fluido confinado."
},

{
    id: 907,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "flujo",
    difficulty: "medio",
    type: "calculo",
    question: "Un sistema desplaza 600 mL de líquido en 4 minutos a velocidad constante. ¿Cuál es el flujo volumétrico promedio?",
    options: [
        "2,400 mL/min",
        "604 mL/min",
        "150 mL/min",
        "100 mL/min"
    ],
    correctAnswer: 2,
    explanation: "Flujo = volumen/tiempo = 600/4 = 150 mL/min.",
    keyConcept: "Flujo volumétrico = volumen / tiempo."
},

{
    id: 908,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "resistencia-flujo",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Si aumenta considerablemente la resistencia al paso de un fluido por un conducto mientras se mantiene el mismo gradiente de presión, ¿qué tendencia presenta el flujo?",
    options: [
        "Aumenta necesariamente",
        "Se vuelve infinito",
        "No puede cambiar",
        "Disminuye"
    ],
    correctAnswer: 3,
    explanation: "Para un mismo gradiente de presión, un aumento de la resistencia dificulta el movimiento del fluido y reduce el flujo.",
    keyConcept: "Mayor resistencia → menor flujo si el gradiente de presión permanece constante."
},

{
    id: 909,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "radio-vascular",
    difficulty: "dificil",
    type: "aplicacion",
    question: "En un vaso sanguíneo se produce vasoconstricción, disminuyendo su radio. Si los demás factores permanecen comparables, ¿qué efecto tiene esto sobre la resistencia al flujo?",
    options: [
        "La resistencia aumenta",
        "La resistencia desaparece",
        "La resistencia disminuye siempre a cero",
        "El radio no influye en la resistencia"
    ],
    correctAnswer: 0,
    explanation: "Una disminución del radio vascular incrementa notablemente la resistencia al flujo.",
    keyConcept: "Menor radio del conducto → mayor resistencia al flujo."
},

{
    id: 910,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "viscosidad",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Dos líquidos circulan por conductos idénticos bajo condiciones comparables, pero uno posee mayor viscosidad. ¿Cuál ofrece mayor resistencia al flujo?",
    options: [
        "El de menor viscosidad",
        "El de mayor viscosidad",
        "Ambos necesariamente presentan resistencia cero",
        "La viscosidad solo afecta a los gases"
    ],
    correctAnswer: 1,
    explanation: "Una mayor viscosidad representa mayor fricción interna y, por tanto, mayor resistencia al movimiento del fluido.",
    keyConcept: "Mayor viscosidad → mayor resistencia al flujo."
},

{
    id: 911,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "continuidad",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Un líquido incompresible circula de forma continua por un conducto que se hace más estrecho. ¿Qué ocurre con la velocidad del fluido en la región estrecha?",
    options: [
        "Disminuye necesariamente a cero",
        "Permanece siempre idéntica",
        "Aumenta",
        "El líquido deja de conservarse"
    ],
    correctAnswer: 2,
    explanation: "Por continuidad, para conservar el flujo en un conducto de menor área transversal debe aumentar la velocidad.",
    keyConcept: "Continuidad: menor área → mayor velocidad para un flujo constante."
},

{
    id: 912,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "continuidad",
    difficulty: "dificil",
    type: "calculo",
    question: "Un fluido incompresible circula por un conducto. En una región el área transversal es 4 cm² y la velocidad es 2 m/s. Si el área disminuye a 2 cm², ¿qué velocidad tendrá el fluido, suponiendo flujo constante?",
    options: [
        "1 m/s",
        "2 m/s",
        "8 m/s",
        "4 m/s"
    ],
    correctAnswer: 3,
    explanation: "A1v1 = A2v2. Entonces 4×2 = 2×v2, por lo que v2 = 4 m/s.",
    keyConcept: "Ecuación de continuidad: A1v1 = A2v2."
},

{
    id: 913,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "gases",
    difficulty: "medio",
    type: "conceptual",
    question: "En un gas confinado a temperatura constante, ¿qué ocurre con la presión si el volumen disminuye?",
    options: [
        "Aumenta",
        "Disminuye siempre a cero",
        "Permanece necesariamente constante",
        "La presión deja de existir"
    ],
    correctAnswer: 0,
    explanation: "A temperatura constante existe una relación inversa entre presión y volumen: al disminuir el volumen, aumenta la presión.",
    keyConcept: "Ley de Boyle → presión y volumen son inversamente proporcionales a temperatura constante."
},

{
    id: 914,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "ley-boyle",
    difficulty: "dificil",
    type: "calculo",
    question: "Un gas ocupa 6 L a una presión de 100 kPa. Si la temperatura permanece constante y el volumen disminuye a 3 L, ¿cuál será la presión final?",
    options: [
        "50 kPa",
        "200 kPa",
        "100 kPa",
        "300 kPa"
    ],
    correctAnswer: 1,
    explanation: "P1V1 = P2V2. 100×6 = P2×3. P2 = 200 kPa.",
    keyConcept: "Ley de Boyle: P1V1 = P2V2."
},

{
    id: 915,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "temperatura-gases",
    difficulty: "medio",
    type: "razonamiento",
    question: "En un recipiente rígido y cerrado, un gas aumenta su temperatura absoluta mientras el volumen permanece constante. ¿Qué tendencia presenta su presión?",
    options: [
        "Disminuye",
        "Se vuelve cero",
        "Aumenta",
        "No existe relación entre temperatura y presión"
    ],
    correctAnswer: 2,
    explanation: "A volumen constante, un aumento de la temperatura absoluta produce un aumento de la presión del gas.",
    keyConcept: "A volumen constante, presión y temperatura absoluta presentan relación directa."
},

{
    id: 916,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "difusion-gases",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Si existe una diferencia de presión parcial de un gas entre dos regiones separadas por una membrana permeable, ¿hacia dónde tenderá a difundirse el gas?",
    options: [
        "Únicamente hacia la región de mayor presión parcial",
        "En ninguna dirección",
        "Solo si ambas presiones son iguales",
        "Desde mayor hacia menor presión parcial"
    ],
    correctAnswer: 3,
    explanation: "La diferencia de presión parcial constituye un gradiente que favorece la difusión neta desde la región de mayor hacia la de menor presión parcial.",
    keyConcept: "Difusión gaseosa → sigue el gradiente de presión parcial."
},

{
    id: 917,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "intercambio-gaseoso",
    difficulty: "dificil",
    type: "razonamiento-clinico",
    question: "Si aumenta el grosor de una membrana a través de la cual debe difundirse un gas, manteniendo constantes los demás factores, ¿qué ocurre con la velocidad de difusión?",
    options: [
        "Disminuye",
        "Aumenta proporcionalmente al grosor",
        "No cambia",
        "Se hace independiente del gradiente"
    ],
    correctAnswer: 0,
    explanation: "Una mayor distancia o grosor de difusión dificulta el intercambio y reduce la velocidad con la que el gas atraviesa la membrana.",
    keyConcept: "Mayor grosor de membrana → menor difusión."
},

{
    id: 918,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "area-difusion",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Si disminuye considerablemente el área disponible para intercambio gaseoso y los demás factores permanecen constantes, ¿qué efecto se espera sobre la difusión total?",
    options: [
        "Aumenta indefinidamente",
        "Disminuye",
        "Permanece idéntica",
        "El área no participa en la difusión"
    ],
    correctAnswer: 1,
    explanation: "Una menor superficie disponible reduce la cantidad total de gas que puede difundirse en un intervalo determinado.",
    keyConcept: "Mayor área de intercambio favorece mayor difusión."
},

{
    id: 919,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "temperatura",
    difficulty: "medio",
    type: "conversion",
    question: "Para utilizar una relación física que requiere temperatura absoluta, una muestra se encuentra aproximadamente a 27 °C. ¿Cuál es su temperatura aproximada en kelvin?",
    options: [
        "246 K",
        "27 K",
        "300 K",
        "373 K"
    ],
    correctAnswer: 2,
    explanation: "K ≈ °C + 273. Entonces 27 + 273 ≈ 300 K.",
    keyConcept: "Temperatura absoluta: K ≈ °C + 273."
},

{
    id: 920,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "calor-temperatura",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál diferencia describe mejor los conceptos de calor y temperatura?",
    options: [
        "Son exactamente la misma magnitud",
        "La temperatura mide directamente la masa",
        "El calor solo existe por debajo de 0 °C",
        "La temperatura describe el estado térmico, mientras el calor corresponde a transferencia de energía por diferencia de temperatura"
    ],
    correctAnswer: 3,
    explanation: "La temperatura caracteriza el estado térmico de un sistema; el calor es energía transferida entre sistemas debido a una diferencia de temperatura.",
    keyConcept: "Calor ≠ temperatura."
},

{
    id: 921,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "transferencia-calor",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una compresa caliente entra en contacto directo con la piel y transfiere energía térmica hacia ella. ¿Qué mecanismo predomina en la zona de contacto?",
    options: [
        "Conducción",
        "Radiación ionizante",
        "Evaporación exclusivamente",
        "Difusión gaseosa"
    ],
    correctAnswer: 0,
    explanation: "La conducción es transferencia de energía térmica mediante contacto directo entre materiales con diferente temperatura.",
    keyConcept: "Conducción → transferencia térmica por contacto."
},

{
    id: 922,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "conveccion",
    difficulty: "medio",
    type: "aplicacion",
    question: "El movimiento de aire alrededor del cuerpo facilita transferencia de calor al renovar continuamente el aire en contacto con la piel. ¿Qué mecanismo describe mejor este proceso?",
    options: [
        "Conducción exclusivamente",
        "Convección",
        "Fusión nuclear",
        "Osmosis"
    ],
    correctAnswer: 1,
    explanation: "La convección implica transferencia térmica asociada con el movimiento de un fluido, como aire o agua.",
    keyConcept: "Convección → transferencia térmica mediante movimiento de fluidos."
},

{
    id: 923,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "evaporacion",
    difficulty: "medio",
    type: "fisiologia-aplicada",
    question: "¿Por qué la evaporación del sudor puede contribuir a disminuir la temperatura corporal?",
    options: [
        "Porque genera masa corporal adicional",
        "Porque impide cualquier transferencia de energía",
        "Porque el cambio de líquido a vapor requiere energía que puede obtenerse de la superficie corporal",
        "Porque convierte el agua en hielo"
    ],
    correctAnswer: 2,
    explanation: "La evaporación requiere energía. Cuando el sudor se evapora, parte de esa energía procede de la superficie corporal, favoreciendo pérdida de calor.",
    keyConcept: "Evaporación → mecanismo de pérdida térmica."
},

{
    id: 924,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "homeostasis-termica",
    difficulty: "dificil",
    type: "integracion",
    question: "En un ambiente muy caluroso, la temperatura ambiental se aproxima a la temperatura de la piel. ¿Qué mecanismo puede seguir siendo especialmente importante para perder calor si el sudor logra evaporarse?",
    options: [
        "Aumento de presión hidrostática",
        "Compresión de gases",
        "Sedimentación",
        "Evaporación"
    ],
    correctAnswer: 3,
    explanation: "La evaporación puede eliminar energía térmica incluso cuando el gradiente de temperatura entre piel y ambiente limita otros mecanismos.",
    keyConcept: "Evaporación → mecanismo relevante de disipación térmica."
},

{
    id: 925,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "energia",
    difficulty: "medio",
    type: "conceptual",
    question: "Desde la perspectiva termodinámica, ¿qué establece el principio de conservación de la energía?",
    options: [
        "La energía puede transformarse y transferirse, pero no crearse ni destruirse",
        "Toda energía desaparece al realizar trabajo",
        "La energía solo existe en organismos vivos",
        "El calor no es una forma de transferencia energética"
    ],
    correctAnswer: 0,
    explanation: "La primera ley de la termodinámica expresa la conservación de la energía: puede cambiar de forma o transferirse, pero la energía total se conserva.",
    keyConcept: "Primera ley de la termodinámica → conservación de energía."
},

{
    id: 926,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "trabajo-energia",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una fuerza constante de 50 N desplaza un objeto 4 m en la misma dirección de la fuerza. ¿Cuánto trabajo mecánico se realiza?",
    options: [
        "12.5 J",
        "200 J",
        "54 J",
        "400 J"
    ],
    correctAnswer: 1,
    explanation: "Cuando fuerza y desplazamiento tienen la misma dirección, W = F×d = 50×4 = 200 J.",
    keyConcept: "Trabajo mecánico = fuerza × desplazamiento en la dirección de la fuerza."
},

{
    id: 927,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "potencia",
    difficulty: "medio",
    type: "calculo",
    question: "Se realizan 600 J de trabajo en 3 segundos. ¿Cuál es la potencia media desarrollada?",
    options: [
        "1,800 W",
        "603 W",
        "200 W",
        "0.005 W"
    ],
    correctAnswer: 2,
    explanation: "Potencia = trabajo/tiempo = 600/3 = 200 W.",
    keyConcept: "Potencia = trabajo / tiempo."
},

{
    id: 928,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "equilibrio-termico",
    difficulty: "medio",
    type: "razonamiento",
    question: "Dos cuerpos a diferente temperatura se ponen en contacto dentro de un sistema aislado. ¿Qué tendencia presentan con el tiempo?",
    options: [
        "El más frío se enfría indefinidamente",
        "Ambos aumentan necesariamente su temperatura",
        "Mantienen para siempre temperaturas diferentes sin intercambio",
        "Tienden hacia el equilibrio térmico"
    ],
    correctAnswer: 3,
    explanation: "La energía térmica se transfiere debido a la diferencia de temperatura hasta que el sistema tiende al equilibrio térmico.",
    keyConcept: "Equilibrio térmico → ausencia de transferencia neta de calor por diferencia de temperatura."
},

{
    id: 929,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "flujo-presion",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "En un conducto aumenta la resistencia al flujo. Si se desea mantener el mismo flujo volumétrico, ¿qué cambio general debe compensar ese aumento de resistencia?",
    options: [
        "Aumentar el gradiente de presión",
        "Eliminar toda diferencia de presión",
        "Reducir el gradiente de presión a cero",
        "Impedir cualquier movimiento del fluido"
    ],
    correctAnswer: 0,
    explanation: "El flujo depende del gradiente de presión y de la resistencia. Si aumenta la resistencia y se desea conservar el mismo flujo, debe aumentar el gradiente de presión.",
    keyConcept: "Flujo ∝ gradiente de presión / resistencia."
},

{
    id: 930,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "integracion-biofisica",
    difficulty: "dificil",
    type: "razonamiento-clinico",
    question: "Un conducto biológico se estrecha, aumentando la resistencia al movimiento de un fluido. Simultáneamente, el sistema incrementa la diferencia de presión entre los extremos del conducto. ¿Por qué este segundo cambio puede compensar parcialmente el primero?",
    options: [
        "Porque una mayor presión elimina la viscosidad del fluido",
        "Porque un mayor gradiente de presión favorece el flujo frente al aumento de resistencia",
        "Porque la resistencia deja de depender del conducto",
        "Porque la presión convierte el líquido en un sólido"
    ],
    correctAnswer: 1,
    explanation: "El flujo resulta del balance entre la fuerza impulsora, representada por el gradiente de presión, y la resistencia. Aumentar el gradiente puede compensar parcialmente una resistencia mayor.",
    keyConcept: "La circulación de fluidos depende conjuntamente del gradiente de presión y la resistencia."
},

// ============================================================
// FÍSICA / BIOFÍSICA APLICADA A CIENCIAS DE LA SALUD
// TANDA 2 — IDs 931–960
// Bioelectromagnetismo, óptica y biomecánica
// ============================================================

{
    id: 931,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "carga-electrica",
    difficulty: "facil",
    type: "conceptual",
    question: "Dos partículas poseen cargas eléctricas del mismo signo. ¿Qué interacción electrostática presentan entre sí?",
    options: [
        "Se repelen",
        "Se atraen",
        "Pierden automáticamente su carga",
        "No pueden ejercer fuerzas entre sí"
    ],
    correctAnswer: 0,
    explanation: "Las cargas eléctricas del mismo signo se repelen, mientras que las de signos opuestos se atraen.",
    keyConcept: "Cargas iguales se repelen; cargas opuestas se atraen."
},

{
    id: 932,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "potencial-electrico",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué representa una diferencia de potencial eléctrico entre dos puntos?",
    options: [
        "La cantidad total de materia entre ambos puntos",
        "La diferencia de energía potencial eléctrica por unidad de carga",
        "La resistencia mecánica de un tejido",
        "La cantidad de calor transferida por segundo"
    ],
    correctAnswer: 1,
    explanation: "El voltaje o diferencia de potencial expresa la diferencia de energía potencial eléctrica por unidad de carga entre dos puntos.",
    keyConcept: "Voltaje = diferencia de potencial eléctrico."
},

{
    id: 933,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "corriente-electrica",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué magnitud describe la cantidad de carga eléctrica que atraviesa una sección por unidad de tiempo?",
    options: [
        "Presión",
        "Potencia mecánica",
        "Corriente eléctrica",
        "Índice de refracción"
    ],
    correctAnswer: 2,
    explanation: "La corriente eléctrica representa el flujo de carga por unidad de tiempo.",
    keyConcept: "Corriente eléctrica I = Q/t."
},

{
    id: 934,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "corriente-electrica",
    difficulty: "medio",
    type: "calculo",
    question: "Si 12 coulombs de carga atraviesan una sección de un conductor en 4 segundos, ¿cuál es la corriente promedio?",
    options: [
        "48 A",
        "16 A",
        "0.33 A",
        "3 A"
    ],
    correctAnswer: 3,
    explanation: "I = Q/t = 12 C / 4 s = 3 A.",
    keyConcept: "Ampere = coulomb/segundo."
},

{
    id: 935,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "ley-ohm",
    difficulty: "medio",
    type: "calculo",
    question: "Un elemento presenta una resistencia de 20 Ω y se establece una diferencia de potencial de 10 V entre sus extremos. Según la ley de Ohm, ¿qué corriente circula?",
    options: [
        "0.5 A",
        "2 A",
        "200 A",
        "30 A"
    ],
    correctAnswer: 0,
    explanation: "I = V/R = 10/20 = 0.5 A.",
    keyConcept: "Ley de Ohm: V = IR."
},

{
    id: 936,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "resistencia-electrica",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Manteniendo constante la diferencia de potencial, la resistencia eléctrica de un sistema aumenta al doble. Según la ley de Ohm, ¿qué ocurre con la corriente?",
    options: [
        "Se duplica",
        "Se reduce a la mitad",
        "Se cuadruplica",
        "Permanece necesariamente igual"
    ],
    correctAnswer: 1,
    explanation: "Como I = V/R, si V permanece constante y R se duplica, la corriente se reduce a la mitad.",
    keyConcept: "A voltaje constante, corriente y resistencia son inversamente proporcionales."
},

{
    id: 937,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "potencia-electrica",
    difficulty: "medio",
    type: "calculo",
    question: "Un dispositivo opera con una diferencia de potencial de 12 V y una corriente de 2 A. ¿Cuál es su potencia eléctrica?",
    options: [
        "6 W",
        "14 W",
        "24 W",
        "144 W"
    ],
    correctAnswer: 2,
    explanation: "P = VI = 12 × 2 = 24 W.",
    keyConcept: "Potencia eléctrica = voltaje × corriente."
},

{
    id: 938,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "membrana-celular",
    difficulty: "dificil",
    type: "biofisica",
    question: "Una membrana celular mantiene una distribución desigual de iones entre el interior y el exterior de la célula. ¿Qué fenómeno eléctrico puede originarse como consecuencia?",
    options: [
        "Desaparición de toda carga eléctrica",
        "Aumento automático de la masa celular",
        "Ausencia de cualquier gradiente",
        "Una diferencia de potencial eléctrico a través de la membrana"
    ],
    correctAnswer: 3,
    explanation: "La distribución desigual de iones puede generar separación de cargas y una diferencia de potencial a través de la membrana.",
    keyConcept: "Gradientes iónicos → potencial de membrana."
},

{
    id: 939,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "bioelectricidad",
    difficulty: "medio",
    type: "aplicacion",
    question: "¿Por qué la actividad eléctrica es relevante para el funcionamiento de neuronas y fibras musculares?",
    options: [
        "Porque los cambios de potencial de membrana participan en la generación y propagación de señales",
        "Porque las células eliminan permanentemente todos sus iones",
        "Porque la electricidad sustituye al metabolismo celular",
        "Porque los tejidos biológicos poseen resistencia exactamente igual a cero"
    ],
    correctAnswer: 0,
    explanation: "Los cambios en el potencial de membrana permiten señales eléctricas esenciales para la función neuronal y muscular.",
    keyConcept: "Potenciales eléctricos → señalización excitable."
},

{
    id: 940,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "electrocardiografia",
    difficulty: "medio",
    type: "aplicacion",
    question: "Desde el punto de vista biofísico, ¿qué tipo de fenómeno permite registrar un electrocardiograma mediante electrodos colocados sobre la superficie corporal?",
    options: [
        "La refracción de la luz en el corazón",
        "Diferencias de potencial asociadas con la actividad eléctrica cardiaca",
        "La presión hidrostática del aire",
        "La densidad ósea"
    ],
    correctAnswer: 1,
    explanation: "El ECG registra diferencias de potencial en la superficie corporal relacionadas con la actividad eléctrica del corazón.",
    keyConcept: "ECG → registro de señales eléctricas cardiacas."
},

{
    id: 941,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "campo-magnetico",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué puede generar un campo magnético alrededor de un conductor?",
    options: [
        "Una masa completamente inmóvil",
        "Una temperatura constante",
        "Una corriente eléctrica",
        "Una presión atmosférica constante"
    ],
    correctAnswer: 2,
    explanation: "El movimiento de cargas eléctricas, es decir, una corriente, genera un campo magnético alrededor del conductor.",
    keyConcept: "Corriente eléctrica → campo magnético."
},

{
    id: 942,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "induccion-electromagnetica",
    difficulty: "dificil",
    type: "conceptual",
    question: "¿Qué fenómeno describe la generación de una fuerza electromotriz cuando cambia el flujo magnético asociado con un circuito?",
    options: [
        "Convección",
        "Refracción",
        "Presión osmótica",
        "Inducción electromagnética"
    ],
    correctAnswer: 3,
    explanation: "La inducción electromagnética relaciona un cambio en el flujo magnético con la aparición de una fuerza electromotriz inducida.",
    keyConcept: "Cambio de flujo magnético → inducción electromagnética."
},

{
    id: 943,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "ondas-electromagneticas",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál de las siguientes afirmaciones describe correctamente a la luz visible?",
    options: [
        "Es una forma de radiación electromagnética",
        "Es una corriente de líquido",
        "Solo puede propagarse dentro de tejidos",
        "Es una onda exclusivamente mecánica"
    ],
    correctAnswer: 0,
    explanation: "La luz visible pertenece al espectro electromagnético y puede propagarse incluso en el vacío.",
    keyConcept: "Luz visible → radiación electromagnética."
},

{
    id: 944,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "frecuencia-longitud-onda",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Para una onda electromagnética que se propaga en el vacío, si aumenta su frecuencia, ¿qué ocurre con su longitud de onda?",
    options: [
        "También aumenta",
        "Disminuye",
        "Permanece siempre igual",
        "Se vuelve infinita"
    ],
    correctAnswer: 1,
    explanation: "Como c = λf y la velocidad de la luz en el vacío es constante, un aumento de frecuencia implica una disminución de longitud de onda.",
    keyConcept: "c = λf → frecuencia y longitud de onda son inversamente proporcionales."
},

{
    id: 945,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "reflexion",
    difficulty: "medio",
    type: "conceptual",
    question: "Un rayo de luz incide sobre una superficie reflectante con un ángulo de 35° respecto a la normal. ¿Cuál es el ángulo de reflexión?",
    options: [
        "70°",
        "55°",
        "35°",
        "17.5°"
    ],
    correctAnswer: 2,
    explanation: "La ley de la reflexión establece que el ángulo de incidencia es igual al ángulo de reflexión, ambos medidos respecto a la normal.",
    keyConcept: "Ángulo de incidencia = ángulo de reflexión."
},

{
    id: 946,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "refraccion",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué fenómeno ocurre cuando la luz cambia de dirección al pasar oblicuamente de un medio transparente a otro con diferente índice de refracción?",
    options: [
        "Conducción",
        "Inducción",
        "Convección",
        "Refracción"
    ],
    correctAnswer: 3,
    explanation: "La refracción es el cambio de dirección de la luz al pasar entre medios en los que su velocidad de propagación es diferente.",
    keyConcept: "Refracción → cambio de dirección al pasar entre medios."
},

{
    id: 947,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "indice-refraccion",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un medio posee un índice de refracción mayor que otro. ¿Qué indica esto respecto a la velocidad de la luz en ese medio?",
    options: [
        "La luz se propaga más lentamente",
        "La luz deja de propagarse necesariamente",
        "La luz siempre se propaga más rápido que en el vacío",
        "El índice de refracción no se relaciona con la velocidad"
    ],
    correctAnswer: 0,
    explanation: "El índice de refracción se define como n = c/v. Un índice mayor corresponde a una velocidad de propagación menor dentro del medio.",
    keyConcept: "n = c/v."
},

{
    id: 948,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "lentes-convergentes",
    difficulty: "medio",
    type: "optica",
    question: "¿Qué efecto produce una lente convergente sobre rayos luminosos que llegan paralelos al eje principal?",
    options: [
        "Los hace permanecer paralelos indefinidamente",
        "Tiende a hacerlos converger hacia un foco",
        "Elimina la luz",
        "Los transforma en ondas sonoras"
    ],
    correctAnswer: 1,
    explanation: "Una lente convergente desvía rayos paralelos de manera que convergen aproximadamente hacia el foco.",
    keyConcept: "Lente convergente → concentra rayos paralelos."
},

{
    id: 949,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "lentes-divergentes",
    difficulty: "medio",
    type: "optica",
    question: "¿Qué comportamiento caracteriza a una lente divergente cuando recibe rayos paralelos?",
    options: [
        "Los concentra necesariamente en un foco real",
        "No interactúa con la luz",
        "Los separa como si procedieran de un foco virtual",
        "Produce reflexión total en todos los casos"
    ],
    correctAnswer: 2,
    explanation: "Una lente divergente separa los rayos paralelos; sus prolongaciones parecen originarse en un foco virtual.",
    keyConcept: "Lente divergente → separación de rayos."
},

{
    id: 950,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "ojo",
    difficulty: "medio",
    type: "aplicacion",
    question: "En condiciones normales, ¿sobre qué estructura debe enfocarse la imagen para obtener una visión nítida?",
    options: [
        "Nervio óptico",
        "Esclerótica",
        "Iris",
        "Retina"
    ],
    correctAnswer: 3,
    explanation: "El sistema óptico del ojo refracta la luz para formar una imagen enfocada sobre la retina.",
    keyConcept: "Visión nítida → imagen enfocada en la retina."
},

{
    id: 951,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "miopia",
    difficulty: "dificil",
    type: "aplicacion",
    question: "En la miopía, sin corrección óptica, los rayos procedentes de objetos lejanos tienden a enfocarse antes de alcanzar la retina. ¿Qué tipo de lente se utiliza para desplazar el foco hacia la retina?",
    options: [
        "Lente divergente",
        "Lente convergente de gran potencia positiva",
        "Prisma exclusivamente",
        "Espejo cóncavo"
    ],
    correctAnswer: 0,
    explanation: "La miopía se corrige con lentes divergentes, que reducen la convergencia del sistema óptico y permiten llevar el foco hacia la retina.",
    keyConcept: "Miopía → corrección con lente divergente."
},

{
    id: 952,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "hipermetropia",
    difficulty: "dificil",
    type: "aplicacion",
    question: "En la hipermetropía, el sistema óptico presenta insuficiente convergencia para determinadas condiciones visuales. ¿Qué tipo de lente puede utilizarse para aumentar la convergencia?",
    options: [
        "Lente divergente",
        "Lente convergente",
        "Filtro opaco",
        "Espejo plano"
    ],
    correctAnswer: 1,
    explanation: "Las lentes convergentes aportan potencia óptica positiva y pueden utilizarse para corregir la hipermetropía.",
    keyConcept: "Hipermetropía → corrección con lente convergente."
},

{
    id: 953,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "fuerza",
    difficulty: "medio",
    type: "biomecanica",
    question: "Una masa de 5 kg experimenta una aceleración de 3 m/s². ¿Cuál es la fuerza neta que actúa sobre ella?",
    options: [
        "8 N",
        "1.67 N",
        "15 N",
        "125 N"
    ],
    correctAnswer: 2,
    explanation: "Según la segunda ley de Newton, F = ma = 5 × 3 = 15 N.",
    keyConcept: "Segunda ley de Newton: F = ma."
},

{
    id: 954,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "inercia",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué propiedad explica la tendencia de un cuerpo a mantener su estado de reposo o movimiento rectilíneo uniforme si no actúa una fuerza neta externa?",
    options: [
        "Viscosidad",
        "Refracción",
        "Potencia",
        "Inercia"
    ],
    correctAnswer: 3,
    explanation: "La inercia es la propiedad asociada con la primera ley de Newton: un cuerpo mantiene su estado de movimiento si la fuerza neta es cero.",
    keyConcept: "Inercia → resistencia al cambio del estado de movimiento."
},

{
    id: 955,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "torque",
    difficulty: "dificil",
    type: "calculo",
    question: "Una fuerza perpendicular de 40 N se aplica a 0.30 m de un eje de rotación. ¿Cuál es la magnitud del torque producido?",
    options: [
        "12 N·m",
        "133.3 N·m",
        "40.3 N·m",
        "0.0075 N·m"
    ],
    correctAnswer: 0,
    explanation: "Para una fuerza perpendicular, τ = F×r = 40×0.30 = 12 N·m.",
    keyConcept: "Torque = fuerza × brazo de palanca perpendicular."
},

{
    id: 956,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "palancas",
    difficulty: "dificil",
    type: "biomecanica",
    question: "En un sistema de palanca, ¿qué modificación permite obtener el mismo torque utilizando una fuerza menor?",
    options: [
        "Reducir el brazo de palanca",
        "Aumentar el brazo de palanca",
        "Aplicar la fuerza exactamente en el eje",
        "Eliminar toda distancia entre fuerza y eje"
    ],
    correctAnswer: 1,
    explanation: "Como τ = F×r, aumentar el brazo de palanca permite producir el mismo torque con una fuerza menor.",
    keyConcept: "Mayor brazo de palanca → menor fuerza necesaria para un torque determinado."
},

{
    id: 957,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "equilibrio-mecanico",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Para que un cuerpo rígido permanezca en equilibrio mecánico, ¿qué condición general debe cumplirse?",
    options: [
        "La fuerza neta debe ser máxima",
        "El torque neto debe ser necesariamente positivo",
        "La fuerza neta y el torque neto deben ser cero",
        "El cuerpo debe carecer de masa"
    ],
    correctAnswer: 2,
    explanation: "El equilibrio traslacional requiere fuerza neta cero y el equilibrio rotacional requiere torque neto cero.",
    keyConcept: "Equilibrio mecánico → ΣF = 0 y Στ = 0."
},

{
    id: 958,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "centro-gravedad",
    difficulty: "dificil",
    type: "biomecanica",
    question: "En términos generales, ¿qué cambio favorece la estabilidad de una persona de pie frente a una perturbación externa?",
    options: [
        "Elevar el centro de gravedad y reducir la base de apoyo",
        "Reducir la base de apoyo al mínimo",
        "Colocar el centro de gravedad fuera de la base de apoyo",
        "Ampliar la base de apoyo y mantener bajo el centro de gravedad"
    ],
    correctAnswer: 3,
    explanation: "Una base de apoyo mayor y un centro de gravedad más bajo suelen incrementar la estabilidad mecánica.",
    keyConcept: "Estabilidad → base amplia y centro de gravedad bajo."
},

{
    id: 959,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "trabajo-biomecanico",
    difficulty: "dificil",
    type: "calculo",
    question: "Durante un ejercicio, una persona eleva verticalmente una carga aplicando una fuerza de 150 N a lo largo de 0.8 m en la dirección del movimiento. ¿Qué trabajo mecánico realiza sobre la carga?",
    options: [
        "120 J",
        "187.5 J",
        "150.8 J",
        "1,200 J"
    ],
    correctAnswer: 0,
    explanation: "W = F×d = 150×0.8 = 120 J.",
    keyConcept: "Trabajo = fuerza × desplazamiento cuando ambos tienen la misma dirección."
},

{
    id: 960,
    module: "razonamiento",
    topic: "fisica",
    subtopic: "biomecanica-integrada",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "Durante la flexión del antebrazo, un músculo genera una fuerza de 300 N perpendicularmente a 0.04 m del eje de la articulación. Una carga externa produce un torque opuesto de 10 N·m. ¿Cuál es el torque muscular y qué tendencia inicial tendría el sistema si se consideran únicamente estos dos torques?",
    options: [
        "7.5 N·m; predomina la carga externa",
        "12 N·m; predomina el torque muscular",
        "10 N·m; existe equilibrio exacto",
        "300 N·m; no puede producirse rotación"
    ],
    correctAnswer: 1,
    explanation: "Torque muscular = 300×0.04 = 12 N·m. Como supera los 10 N·m del torque externo, queda un torque neto de 2 N·m en la dirección producida por el músculo.",
    keyConcept: "Torque neto = suma algebraica de los torques que actúan alrededor de una articulación."
},

// ============================================================
// PSICOLOGÍA Y SALUD MENTAL
// TANDA 1 — IDs 961–990
// ============================================================

{
    id: 961,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "sistema-nervioso",
    difficulty: "facil",
    type: "conceptual",
    question: "¿Qué estructuras constituyen principalmente el sistema nervioso central?",
    options: [
        "Encéfalo y médula espinal",
        "Nervios y ganglios exclusivamente",
        "Músculos y tendones",
        "Glándulas endocrinas y vasos sanguíneos"
    ],
    correctAnswer: 0,
    explanation: "El sistema nervioso central está constituido por el encéfalo y la médula espinal.",
    keyConcept: "SNC = encéfalo + médula espinal."
},

{
    id: 962,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "sistema-nervioso-autonomo",
    difficulty: "medio",
    type: "aplicacion",
    question: "Ante una situación percibida como amenazante, una persona presenta aumento de la frecuencia cardiaca y mayor estado de alerta. ¿Qué división del sistema nervioso autónomo participa principalmente en esta respuesta inmediata?",
    options: [
        "Sistema somático sensorial",
        "Sistema simpático",
        "Sistema parasimpático",
        "Sistema nervioso entérico exclusivamente"
    ],
    correctAnswer: 1,
    explanation: "La activación simpática participa en la respuesta fisiológica ante situaciones que requieren mayor activación del organismo.",
    keyConcept: "Sistema simpático → activación fisiológica ante demandas inmediatas."
},

{
    id: 963,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "sistema-parasimpatico",
    difficulty: "medio",
    type: "aplicacion",
    question: "Después de desaparecer una situación estresante, la frecuencia cardiaca disminuye y el organismo retorna gradualmente a condiciones de reposo. ¿Qué división autonómica favorece este proceso?",
    options: [
        "Sistema simpático",
        "Sistema motor somático",
        "Sistema parasimpático",
        "Sistema sensorial"
    ],
    correctAnswer: 2,
    explanation: "El sistema parasimpático favorece funciones asociadas con reposo, recuperación y conservación de energía.",
    keyConcept: "Parasimpático → reposo y recuperación."
},

{
    id: 964,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "corteza-prefrontal",
    difficulty: "medio",
    type: "neuropsicologia",
    question: "¿Qué función se relaciona especialmente con la corteza prefrontal?",
    options: [
        "Producción de eritrocitos",
        "Filtración glomerular",
        "Intercambio gaseoso pulmonar",
        "Planificación, toma de decisiones y control ejecutivo"
    ],
    correctAnswer: 3,
    explanation: "La corteza prefrontal participa de forma importante en funciones ejecutivas como planificación, toma de decisiones, control inhibitorio y regulación de la conducta.",
    keyConcept: "Corteza prefrontal → funciones ejecutivas."
},

{
    id: 965,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "amigdala",
    difficulty: "medio",
    type: "neuropsicologia",
    question: "¿Qué estructura cerebral se relaciona de manera importante con el procesamiento de la relevancia emocional de los estímulos, especialmente ante posibles amenazas?",
    options: [
        "Amígdala",
        "Médula ósea",
        "Tiroides",
        "Cerebelo exclusivamente motor"
    ],
    correctAnswer: 0,
    explanation: "La amígdala participa en el procesamiento emocional y en la valoración de estímulos relevantes, incluidos aquellos asociados con amenaza.",
    keyConcept: "Amígdala → procesamiento emocional."
},

{
    id: 966,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "hipocampo",
    difficulty: "medio",
    type: "neuropsicologia",
    question: "Una lesión bilateral importante del hipocampo afectaría especialmente la capacidad para:",
    options: [
        "Regular directamente la filtración renal",
        "Formar nuevos recuerdos declarativos de manera normal",
        "Producir insulina",
        "Contraer el músculo cardiaco"
    ],
    correctAnswer: 1,
    explanation: "El hipocampo participa de manera fundamental en procesos relacionados con la formación y consolidación de nuevos recuerdos declarativos.",
    keyConcept: "Hipocampo → memoria y consolidación."
},

{
    id: 967,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "hipotalamo",
    difficulty: "medio",
    type: "integracion",
    question: "¿Cuál de las siguientes funciones se relaciona con el hipotálamo?",
    options: [
        "Síntesis de hemoglobina",
        "Formación del esmalte dental",
        "Regulación de variables homeostáticas y participación en respuestas neuroendocrinas",
        "Producción de anticuerpos"
    ],
    correctAnswer: 2,
    explanation: "El hipotálamo participa en regulación homeostática, control autonómico y coordinación de respuestas neuroendocrinas.",
    keyConcept: "Hipotálamo → homeostasis y regulación neuroendocrina."
},

{
    id: 968,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "neurotransmision",
    difficulty: "medio",
    type: "conceptual",
    question: "En una sinapsis química, ¿qué función desempeñan los neurotransmisores?",
    options: [
        "Forman hueso",
        "Transportan oxígeno en eritrocitos",
        "Digieren proteínas",
        "Transmiten señales químicas entre células mediante receptores"
    ],
    correctAnswer: 3,
    explanation: "Los neurotransmisores son mensajeros químicos liberados por una célula que pueden modificar la actividad de otra al interactuar con receptores.",
    keyConcept: "Neurotransmisores → comunicación química neuronal."
},

{
    id: 969,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "estres",
    difficulty: "medio",
    type: "conceptual",
    question: "En psicología de la salud, ¿qué describe mejor una respuesta de estrés?",
    options: [
        "Una respuesta del organismo ante demandas o situaciones valoradas como desafiantes o amenazantes",
        "Una enfermedad infecciosa específica",
        "Una pérdida permanente de toda emoción",
        "Una respuesta que ocurre únicamente durante el sueño"
    ],
    correctAnswer: 0,
    explanation: "El estrés comprende respuestas fisiológicas, cognitivas y conductuales ante demandas que requieren adaptación.",
    keyConcept: "Estrés → respuesta ante demandas y necesidad de adaptación."
},

{
    id: 970,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "estres-agudo-cronico",
    difficulty: "medio",
    type: "comparacion",
    question: "¿Cuál es una diferencia fundamental entre estrés agudo y estrés crónico?",
    options: [
        "El estrés agudo siempre dura varios años",
        "El estrés crónico implica persistencia o repetición prolongada de las demandas estresantes",
        "El estrés crónico carece de respuestas fisiológicas",
        "Ambos términos significan exactamente lo mismo"
    ],
    correctAnswer: 1,
    explanation: "El estrés agudo se relaciona con demandas de duración limitada, mientras que el crónico persiste o se repite durante periodos prolongados.",
    keyConcept: "Estrés crónico → exposición prolongada o repetida."
},

{
    id: 971,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "afrontamiento",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Un estudiante identifica que su carga académica es excesiva, organiza un calendario, divide las tareas y busca asesoría para resolver los temas que no comprende. ¿Qué estrategia de afrontamiento predomina?",
    options: [
        "Negación permanente",
        "Evitación absoluta",
        "Afrontamiento centrado en el problema",
        "Supresión de toda actividad"
    ],
    correctAnswer: 2,
    explanation: "El afrontamiento centrado en el problema intenta modificar la situación que genera estrés mediante acciones concretas.",
    keyConcept: "Afrontamiento centrado en el problema → actuar sobre la fuente del estrés."
},

{
    id: 972,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "afrontamiento-emocional",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Ante una situación que no puede modificar inmediatamente, una persona utiliza técnicas de relajación y busca apoyo emocional para manejar lo que siente. ¿Qué tipo de afrontamiento predomina?",
    options: [
        "Condicionamiento clásico",
        "Memoria procedimental",
        "Afrontamiento centrado exclusivamente en modificar el estímulo externo",
        "Afrontamiento centrado en la emoción"
    ],
    correctAnswer: 3,
    explanation: "El afrontamiento centrado en la emoción busca regular la respuesta emocional provocada por una situación.",
    keyConcept: "Afrontamiento emocional → regulación de la respuesta emocional."
},

{
    id: 973,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "atencion",
    difficulty: "medio",
    type: "cognicion",
    question: "Una persona estudia en una cafetería y logra concentrarse en su lectura a pesar de las conversaciones cercanas. ¿Qué proceso cognitivo permite priorizar información relevante e inhibir parcialmente distractores?",
    options: [
        "Atención selectiva",
        "Reflejo rotuliano",
        "Homeostasis térmica",
        "Digestión"
    ],
    correctAnswer: 0,
    explanation: "La atención selectiva permite focalizar recursos cognitivos en ciertos estímulos mientras se reduce el procesamiento de distractores.",
    keyConcept: "Atención selectiva → priorización de información relevante."
},

{
    id: 974,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "memoria-trabajo",
    difficulty: "medio",
    type: "cognicion",
    question: "Una persona escucha un número telefónico y lo mantiene mentalmente durante unos segundos mientras lo escribe. ¿Qué sistema cognitivo participa especialmente?",
    options: [
        "Memoria autobiográfica remota exclusivamente",
        "Memoria de trabajo",
        "Condicionamiento operante",
        "Percepción olfatoria"
    ],
    correctAnswer: 1,
    explanation: "La memoria de trabajo permite mantener y manipular temporalmente información necesaria para una tarea inmediata.",
    keyConcept: "Memoria de trabajo → mantenimiento y manipulación temporal de información."
},

{
    id: 975,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "memoria-largo-plazo",
    difficulty: "medio",
    type: "cognicion",
    question: "Recordar conscientemente conceptos estudiados para un examen corresponde principalmente a:",
    options: [
        "Un reflejo autónomo",
        "Una respuesta inmunológica",
        "Memoria declarativa",
        "Difusión simple"
    ],
    correctAnswer: 2,
    explanation: "La memoria declarativa almacena información que puede recuperarse conscientemente, como hechos y conocimientos.",
    keyConcept: "Memoria declarativa → hechos y conocimientos conscientes."
},

{
    id: 976,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "memoria-procedimental",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una habilidad motora aprendida que puede ejecutarse de forma relativamente automática, como realizar una secuencia practicada repetidamente, se relaciona principalmente con:",
    options: [
        "Memoria sensorial exclusivamente",
        "Memoria semántica únicamente",
        "Percepción visual",
        "Memoria procedimental"
    ],
    correctAnswer: 3,
    explanation: "La memoria procedimental se relaciona con habilidades y procedimientos adquiridos mediante la práctica.",
    keyConcept: "Memoria procedimental → habilidades aprendidas."
},

{
    id: 977,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "percepcion",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál describe mejor la percepción?",
    options: [
        "Proceso mediante el cual se organiza e interpreta información sensorial",
        "Producción de hormonas tiroideas",
        "Transporte de oxígeno",
        "Contracción muscular involuntaria exclusivamente"
    ],
    correctAnswer: 0,
    explanation: "La percepción implica organizar e interpretar la información obtenida a través de los sistemas sensoriales.",
    keyConcept: "Percepción → interpretación de información sensorial."
},

{
    id: 978,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "aprendizaje",
    difficulty: "medio",
    type: "conceptual",
    question: "En términos psicológicos, ¿qué describe mejor el aprendizaje?",
    options: [
        "Un cambio momentáneo producido únicamente por fatiga",
        "Un cambio relativamente duradero en conocimientos o conducta asociado con la experiencia",
        "Una característica determinada exclusivamente al nacimiento",
        "Una respuesta que no puede modificarse con experiencia"
    ],
    correctAnswer: 1,
    explanation: "El aprendizaje implica cambios relativamente persistentes derivados de la experiencia o la práctica.",
    keyConcept: "Aprendizaje → cambio relativamente duradero asociado con experiencia."
},

{
    id: 979,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "condicionamiento-clasico",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Un estímulo inicialmente neutro se presenta repetidamente junto con otro que provoca una respuesta automática. Después, el estímulo inicialmente neutro provoca por sí mismo una respuesta similar. ¿Qué proceso describe?",
    options: [
        "Aprendizaje observacional exclusivamente",
        "Razonamiento deductivo",
        "Condicionamiento clásico",
        "Memoria episódica"
    ],
    correctAnswer: 2,
    explanation: "En el condicionamiento clásico, un estímulo inicialmente neutro adquiere capacidad para provocar una respuesta tras asociarse repetidamente con otro estímulo.",
    keyConcept: "Condicionamiento clásico → aprendizaje por asociación entre estímulos."
},

{
    id: 980,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "condicionamiento-operante",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una conducta aumenta su frecuencia porque después de realizarla se presenta una consecuencia favorable. ¿Qué principio explica mejor el cambio?",
    options: [
        "Extinción sensorial",
        "Reflejo incondicionado exclusivamente",
        "Habituación fisiológica",
        "Reforzamiento"
    ],
    correctAnswer: 3,
    explanation: "En condicionamiento operante, un reforzador es una consecuencia que incrementa la probabilidad futura de una conducta.",
    keyConcept: "Reforzamiento → aumenta la frecuencia de una conducta."
},

{
    id: 981,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "refuerzo-positivo",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Después de cumplir una meta de estudio, un estudiante recibe una consecuencia agradable y posteriormente aumenta la frecuencia con que cumple esa meta. ¿Qué proceso ocurrió?",
    options: [
        "Reforzamiento positivo",
        "Castigo positivo",
        "Extinción",
        "Generalización sensorial"
    ],
    correctAnswer: 0,
    explanation: "El reforzamiento positivo consiste en presentar una consecuencia después de una conducta y aumentar así su frecuencia futura.",
    keyConcept: "Refuerzo positivo → se añade una consecuencia que fortalece la conducta."
},

{
    id: 982,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "refuerzo-negativo",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una conducta aumenta porque al realizarla desaparece un estímulo desagradable. ¿Cómo se denomina este proceso?",
    options: [
        "Castigo negativo",
        "Reforzamiento negativo",
        "Castigo positivo",
        "Condicionamiento clásico necesariamente"
    ],
    correctAnswer: 1,
    explanation: "En el reforzamiento negativo se elimina o evita un estímulo aversivo después de una conducta, aumentando la probabilidad de que esa conducta se repita.",
    keyConcept: "Refuerzo negativo → retirar algo aversivo para fortalecer una conducta."
},

{
    id: 983,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "aprendizaje-observacional",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una persona aprende una nueva conducta después de observar cómo otra persona la realiza y las consecuencias que obtiene. ¿Qué tipo de aprendizaje ejemplifica?",
    options: [
        "Condicionamiento fisiológico",
        "Memoria sensorial",
        "Aprendizaje observacional",
        "Adaptación retiniana"
    ],
    correctAnswer: 2,
    explanation: "El aprendizaje observacional ocurre mediante la observación de modelos y de las consecuencias asociadas con sus conductas.",
    keyConcept: "Aprendizaje observacional → aprendizaje mediante modelos."
},

{
    id: 984,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "motivacion",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué describe mejor la motivación desde una perspectiva psicológica?",
    options: [
        "La cantidad de oxígeno transportado por la sangre",
        "Un reflejo medular exclusivamente",
        "La capacidad renal de filtración",
        "Procesos que activan, orientan y mantienen una conducta dirigida hacia objetivos"
    ],
    correctAnswer: 3,
    explanation: "La motivación comprende procesos relacionados con iniciar, dirigir y mantener conductas orientadas hacia metas.",
    keyConcept: "Motivación → activación, dirección y persistencia de la conducta."
},

{
    id: 985,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "motivacion-intrinseca",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una estudiante investiga un tema adicional porque disfruta comprenderlo, aunque no recibirá puntos ni otra recompensa externa. ¿Qué tipo de motivación predomina?",
    options: [
        "Motivación intrínseca",
        "Castigo",
        "Motivación exclusivamente extrínseca",
        "Respuesta refleja"
    ],
    correctAnswer: 0,
    explanation: "La motivación intrínseca surge del interés, satisfacción o valor inherente de realizar una actividad.",
    keyConcept: "Motivación intrínseca → interés o satisfacción inherente."
},

{
    id: 986,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "motivacion-extrinseca",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una persona realiza una actividad principalmente para obtener una recompensa externa. ¿Qué tipo de motivación describe mejor esta situación?",
    options: [
        "Motivación intrínseca",
        "Motivación extrínseca",
        "Memoria implícita",
        "Percepción subliminal"
    ],
    correctAnswer: 1,
    explanation: "La motivación extrínseca se relaciona con consecuencias externas, como recompensas, calificaciones o reconocimiento.",
    keyConcept: "Motivación extrínseca → incentivos externos."
},

{
    id: 987,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "habitos",
    difficulty: "medio",
    type: "salud",
    question: "¿Qué característica favorece la formación de un hábito?",
    options: [
        "Cambiar completamente el contexto cada vez",
        "Evitar toda repetición",
        "Repetir una conducta de manera consistente en contextos o señales similares",
        "Depender exclusivamente de decisiones complejas en cada ocasión"
    ],
    correctAnswer: 2,
    explanation: "La repetición consistente asociada con señales contextuales puede hacer que una conducta se vuelva progresivamente más automática.",
    keyConcept: "Hábito → repetición consistente asociada con señales."
},

{
    id: 988,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "sueno-cognicion",
    difficulty: "medio",
    type: "salud",
    question: "¿Qué efecto puede producir una privación importante de sueño sobre el rendimiento cognitivo?",
    options: [
        "Garantiza una memoria perfecta",
        "Aumenta indefinidamente la atención",
        "Elimina la necesidad de descanso posterior",
        "Puede deteriorar atención, memoria de trabajo y desempeño"
    ],
    correctAnswer: 3,
    explanation: "La falta de sueño puede afectar procesos cognitivos como atención, memoria de trabajo, velocidad de respuesta y desempeño.",
    keyConcept: "Sueño adecuado → relevante para funcionamiento cognitivo."
},

{
    id: 989,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "modelo-biopsicosocial",
    difficulty: "dificil",
    type: "integracion",
    question: "Una persona presenta un problema de salud cuyo curso está influido por factores fisiológicos, estrés, conductas cotidianas y apoyo social. ¿Qué enfoque permite integrar mejor estos componentes?",
    options: [
        "Modelo biopsicosocial",
        "Modelo exclusivamente anatómico",
        "Modelo que considera únicamente microorganismos",
        "Modelo que excluye factores conductuales y sociales"
    ],
    correctAnswer: 0,
    explanation: "El modelo biopsicosocial considera la interacción de factores biológicos, psicológicos y sociales en la salud y la enfermedad.",
    keyConcept: "Biopsicosocial → integración de factores biológicos, psicológicos y sociales."
},

{
    id: 990,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "caso-integrador",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Un estudiante se enfrenta a una evaluación importante. Inicialmente presenta activación fisiológica y preocupación. Después organiza un plan de estudio, duerme adecuadamente, solicita ayuda en los temas difíciles y practica técnicas para regular la tensión. ¿Cuál interpretación integra mejor el caso?",
    options: [
        "La respuesta demuestra que el estrés no posee componentes fisiológicos",
        "Existe una respuesta de estrés acompañada por estrategias de afrontamiento y hábitos que pueden favorecer la adaptación",
        "Solicitar ayuda constituye necesariamente una conducta de evitación",
        "Dormir adecuadamente elimina cualquier necesidad de preparación académica"
    ],
    correctAnswer: 1,
    explanation: "El caso combina una respuesta de estrés con afrontamiento centrado en el problema, regulación emocional, apoyo social y hábitos de sueño.",
    keyConcept: "La adaptación ante demandas puede integrar respuestas fisiológicas, cognitivas, conductuales y sociales."
},

// ============================================================
// PSICOLOGÍA Y SALUD MENTAL
// TANDA 2 — IDs 991–1020
// Desarrollo, personalidad, cognición, conducta y enfoques
// ============================================================

{
    id: 991,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "desarrollo-humano",
    difficulty: "medio",
    type: "conceptual",
    question: "Desde la psicología del desarrollo, ¿qué afirmación describe mejor el desarrollo humano?",
    options: [
        "Comprende cambios y continuidades biológicas, cognitivas y socioemocionales a lo largo de la vida",
        "Finaliza completamente al terminar la infancia",
        "Depende únicamente de la herencia genética",
        "Consiste exclusivamente en crecimiento físico"
    ],
    correctAnswer: 0,
    explanation: "El desarrollo humano comprende cambios y continuidades en múltiples dimensiones durante todo el ciclo vital y resulta de la interacción de diversos factores.",
    keyConcept: "Desarrollo humano → proceso multidimensional a lo largo del ciclo vital."
},

{
    id: 992,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "herencia-ambiente",
    difficulty: "medio",
    type: "razonamiento",
    question: "Dos personas con predisposiciones biológicas similares desarrollan características conductuales diferentes después de crecer en ambientes distintos. ¿Qué principio ilustra mejor esta situación?",
    options: [
        "El ambiente determina absolutamente toda conducta",
        "El desarrollo puede resultar de la interacción entre factores biológicos y ambientales",
        "La herencia deja de influir después del nacimiento",
        "La conducta humana es independiente de la experiencia"
    ],
    correctAnswer: 1,
    explanation: "El desarrollo psicológico no suele explicarse mediante una oposición absoluta entre herencia y ambiente, sino mediante su interacción.",
    keyConcept: "Desarrollo → interacción entre factores biológicos y ambientales."
},

{
    id: 993,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "plasticidad",
    difficulty: "medio",
    type: "aplicacion",
    question: "La capacidad del sistema nervioso para modificar su organización o funcionamiento como consecuencia de la experiencia se denomina:",
    options: [
        "Homeostasis renal",
        "Hemostasia",
        "Plasticidad neural",
        "Presión osmótica"
    ],
    correctAnswer: 2,
    explanation: "La plasticidad neural describe la capacidad del sistema nervioso para experimentar modificaciones funcionales o estructurales relacionadas con experiencia, aprendizaje y otros procesos.",
    keyConcept: "Plasticidad neural → capacidad de modificación del sistema nervioso."
},

{
    id: 994,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "desarrollo-cognitivo",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué estudia principalmente el desarrollo cognitivo?",
    options: [
        "Únicamente el crecimiento de huesos largos",
        "Exclusivamente los cambios de frecuencia cardiaca",
        "Solo la aparición de reflejos",
        "Cambios en procesos como pensamiento, memoria, lenguaje y resolución de problemas"
    ],
    correctAnswer: 3,
    explanation: "El desarrollo cognitivo estudia cómo cambian capacidades relacionadas con conocimiento, pensamiento, memoria, lenguaje y solución de problemas.",
    keyConcept: "Desarrollo cognitivo → evolución de procesos mentales."
},

{
    id: 995,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "esquemas-cognitivos",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Una persona interpreta situaciones nuevas utilizando estructuras mentales formadas a partir de experiencias y conocimientos previos. ¿Qué concepto describe mejor estas estructuras organizadoras?",
    options: [
        "Esquemas cognitivos",
        "Arcos reflejos",
        "Hormonas tróficas",
        "Gradientes electroquímicos"
    ],
    correctAnswer: 0,
    explanation: "Los esquemas son estructuras cognitivas utilizadas para organizar conocimientos e interpretar información y experiencias.",
    keyConcept: "Esquemas → estructuras que organizan e interpretan información."
},

{
    id: 996,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "lenguaje",
    difficulty: "medio",
    type: "cognicion",
    question: "¿Qué característica distingue al lenguaje humano como sistema de comunicación?",
    options: [
        "Carece de reglas para combinar elementos",
        "Permite utilizar símbolos y reglas para producir y comprender mensajes",
        "Solo puede comunicar estados emocionales",
        "Es independiente de cualquier proceso cognitivo"
    ],
    correctAnswer: 1,
    explanation: "El lenguaje utiliza sistemas simbólicos y reglas que permiten construir, transmitir e interpretar una gran variedad de mensajes.",
    keyConcept: "Lenguaje → sistema simbólico organizado mediante reglas."
},

{
    id: 997,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "resolucion-problemas",
    difficulty: "medio",
    type: "cognicion",
    question: "Una estudiante analiza un problema, identifica el objetivo, compara varias alternativas y selecciona una estrategia para resolverlo. ¿Qué proceso cognitivo está utilizando principalmente?",
    options: [
        "Habituación sensorial",
        "Respuesta autonómica",
        "Resolución de problemas",
        "Reflejo condicionado exclusivamente"
    ],
    correctAnswer: 2,
    explanation: "La resolución de problemas implica identificar una situación, evaluar alternativas y aplicar estrategias dirigidas hacia una solución.",
    keyConcept: "Resolución de problemas → estrategias cognitivas orientadas a alcanzar una solución."
},

{
    id: 998,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "heuristicos",
    difficulty: "dificil",
    type: "cognicion",
    question: "Una persona utiliza una regla mental rápida para tomar una decisión sin analizar exhaustivamente todas las alternativas. ¿Cómo se denomina este tipo de estrategia?",
    options: [
        "Potencial de acción",
        "Memoria procedimental",
        "Condicionamiento respondiente",
        "Heurístico"
    ],
    correctAnswer: 3,
    explanation: "Los heurísticos son estrategias mentales simplificadas que permiten realizar juicios o decisiones con rapidez, aunque pueden producir errores sistemáticos.",
    keyConcept: "Heurístico → estrategia mental rápida y simplificada."
},

{
    id: 999,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "sesgo-confirmacion",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una persona sostiene una creencia y busca principalmente información que la apoye, mientras resta importancia a evidencia que la contradice. ¿Qué sesgo cognitivo ejemplifica?",
    options: [
        "Sesgo de confirmación",
        "Habituación",
        "Extinción operante",
        "Memoria sensorial"
    ],
    correctAnswer: 0,
    explanation: "El sesgo de confirmación consiste en favorecer la búsqueda o interpretación de información compatible con creencias previas.",
    keyConcept: "Sesgo de confirmación → favorecer evidencia congruente con creencias previas."
},

{
    id: 1000,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "emociones",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál de las siguientes opciones refleja mejor la naturaleza de una emoción?",
    options: [
        "Es únicamente una modificación de la frecuencia cardiaca",
        "Puede involucrar experiencia subjetiva, cambios fisiológicos y tendencias conductuales",
        "Carece de cualquier componente cognitivo",
        "Es siempre una respuesta voluntaria"
    ],
    correctAnswer: 1,
    explanation: "Las emociones pueden integrar componentes subjetivos, fisiológicos, cognitivos, expresivos y conductuales.",
    keyConcept: "Emoción → fenómeno con múltiples componentes."
},

{
    id: 1001,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "regulacion-emocional",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Antes de una evaluación, una estudiante interpreta su activación fisiológica como una señal de preparación en lugar de asumir que significa que fracasará. ¿Qué proceso psicológico ejemplifica mejor?",
    options: [
        "Pérdida de memoria procedimental",
        "Condicionamiento clásico",
        "Reevaluación cognitiva",
        "Supresión sensorial"
    ],
    correctAnswer: 2,
    explanation: "La reevaluación cognitiva modifica la interpretación de una situación para influir en la respuesta emocional resultante.",
    keyConcept: "Reevaluación cognitiva → modificar la interpretación para regular la emoción."
},

{
    id: 1002,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "personalidad",
    difficulty: "medio",
    type: "conceptual",
    question: "En psicología, el concepto de personalidad se refiere principalmente a:",
    options: [
        "La capacidad pulmonar de una persona",
        "Una emoción momentánea",
        "El resultado de una única conducta aislada",
        "Patrones relativamente consistentes de pensamiento, emoción y comportamiento"
    ],
    correctAnswer: 3,
    explanation: "La personalidad comprende patrones relativamente estables en la forma de pensar, sentir y comportarse.",
    keyConcept: "Personalidad → patrones relativamente consistentes de funcionamiento psicológico."
},

{
    id: 1003,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "rasgos",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué es un rasgo de personalidad?",
    options: [
        "Una tendencia relativamente estable a responder de determinadas maneras",
        "Una conducta que ocurre exactamente igual en cualquier situación",
        "Una enfermedad neurológica",
        "Una respuesta fisiológica exclusiva del sistema autónomo"
    ],
    correctAnswer: 0,
    explanation: "Un rasgo representa una tendencia relativamente estable, aunque la conducta concreta también depende del contexto.",
    keyConcept: "Rasgo → tendencia relativamente estable."
},

{
    id: 1004,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "modelo-cinco-factores",
    difficulty: "dificil",
    type: "personalidad",
    question: "¿Cuál de las siguientes dimensiones pertenece al modelo de los cinco grandes factores de personalidad?",
    options: [
        "Presión arterial",
        "Apertura a la experiencia",
        "Agudeza visual",
        "Velocidad de conducción cardiaca"
    ],
    correctAnswer: 1,
    explanation: "El modelo de los cinco grandes incluye apertura a la experiencia, responsabilidad, extraversión, amabilidad y neuroticismo.",
    keyConcept: "Big Five → cinco dimensiones amplias de personalidad."
},

{
    id: 1005,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "conductismo",
    difficulty: "medio",
    type: "corrientes-psicologicas",
    question: "¿Qué aspecto recibió especial énfasis en las aproximaciones conductistas clásicas?",
    options: [
        "Interpretar exclusivamente sueños",
        "Estudiar únicamente estructuras anatómicas",
        "Analizar la conducta observable y sus relaciones con el ambiente",
        "Negar la posibilidad del aprendizaje"
    ],
    correctAnswer: 2,
    explanation: "El conductismo puso especial énfasis en el estudio objetivo de la conducta observable y en las relaciones entre ambiente, aprendizaje y conducta.",
    keyConcept: "Conductismo → conducta observable y aprendizaje."
},

{
    id: 1006,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "cognitivismo",
    difficulty: "medio",
    type: "corrientes-psicologicas",
    question: "¿Qué estudia especialmente el enfoque cognitivo?",
    options: [
        "Solo movimientos reflejos",
        "Únicamente secreciones endocrinas",
        "Exclusivamente anatomía macroscópica",
        "Procesos como atención, memoria, pensamiento, interpretación y toma de decisiones"
    ],
    correctAnswer: 3,
    explanation: "La psicología cognitiva estudia procesos mentales relacionados con adquisición, procesamiento, almacenamiento y utilización de información.",
    keyConcept: "Cognitivismo → procesamiento de información y procesos mentales."
},

{
    id: 1007,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "humanismo",
    difficulty: "medio",
    type: "corrientes-psicologicas",
    question: "¿Qué aspecto enfatizaron las perspectivas humanistas en psicología?",
    options: [
        "Experiencia subjetiva, desarrollo personal y capacidad de elección",
        "Únicamente respuestas reflejas",
        "Exclusivamente anatomía cerebral",
        "La imposibilidad del cambio personal"
    ],
    correctAnswer: 0,
    explanation: "Las perspectivas humanistas dieron importancia a la experiencia subjetiva, el crecimiento personal y la capacidad humana para tomar decisiones.",
    keyConcept: "Humanismo → experiencia subjetiva y desarrollo personal."
},

{
    id: 1008,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "psicodinamico",
    difficulty: "medio",
    type: "corrientes-psicologicas",
    question: "¿Qué elemento recibió especial atención en las teorías psicodinámicas?",
    options: [
        "Solo la conducta observable actual",
        "Procesos inconscientes y conflictos psicológicos",
        "Únicamente factores nutricionales",
        "Exclusivamente reflejos espinales"
    ],
    correctAnswer: 1,
    explanation: "Las perspectivas psicodinámicas históricamente han destacado la influencia de procesos inconscientes y conflictos internos sobre la conducta.",
    keyConcept: "Perspectiva psicodinámica → procesos inconscientes y conflictos."
},

{
    id: 1009,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "enfoque-biologico",
    difficulty: "medio",
    type: "corrientes-psicologicas",
    question: "Un investigador analiza cómo la actividad cerebral, neurotransmisores y factores genéticos se relacionan con la conducta. ¿Qué perspectiva utiliza principalmente?",
    options: [
        "Perspectiva exclusivamente social",
        "Perspectiva literaria",
        "Perspectiva biológica",
        "Perspectiva que rechaza el sistema nervioso"
    ],
    correctAnswer: 2,
    explanation: "La perspectiva biológica estudia las relaciones entre procesos biológicos y fenómenos psicológicos o conductuales.",
    keyConcept: "Perspectiva biológica → bases fisiológicas y neurales de la conducta."
},

{
    id: 1010,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "enfoque-sociocultural",
    difficulty: "medio",
    type: "corrientes-psicologicas",
    question: "¿Qué factores enfatiza una perspectiva sociocultural de la conducta?",
    options: [
        "Solo actividad neuronal",
        "Únicamente rasgos hereditarios",
        "Exclusivamente respuestas reflejas",
        "Contexto social, relaciones, normas y cultura"
    ],
    correctAnswer: 3,
    explanation: "La perspectiva sociocultural examina cómo los contextos sociales y culturales influyen en cognición, conducta y experiencia.",
    keyConcept: "Sociocultural → influencia del contexto social y cultural."
},

{
    id: 1011,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "autoeficacia",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una persona considera que posee las capacidades necesarias para seguir correctamente un nuevo plan de actividad física. ¿Qué concepto describe mejor esa creencia sobre su propia capacidad para ejecutar la conducta?",
    options: [
        "Autoeficacia",
        "Memoria sensorial",
        "Reflejo condicionado",
        "Percepción subliminal"
    ],
    correctAnswer: 0,
    explanation: "La autoeficacia es la creencia de una persona sobre su capacidad para organizar y ejecutar acciones necesarias para afrontar una tarea o alcanzar un objetivo.",
    keyConcept: "Autoeficacia → creencia sobre la propia capacidad para ejecutar una conducta."
},

{
    id: 1012,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "metas",
    difficulty: "dificil",
    type: "conducta-salud",
    question: "¿Cuál de las siguientes metas está formulada de manera más específica y susceptible de seguimiento?",
    options: [
        "Quiero mejorar algún día",
        "Realizaré una caminata de 30 minutos los lunes, miércoles y viernes durante las próximas cuatro semanas",
        "Haré todo lo posible siempre",
        "Cambiaré completamente mi vida"
    ],
    correctAnswer: 1,
    explanation: "Una meta específica define claramente la conducta, frecuencia y periodo, facilitando seguimiento y evaluación.",
    keyConcept: "Metas específicas → conducta y criterios claramente definidos."
},

{
    id: 1013,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "autocontrol",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una persona registra diariamente una conducta para identificar cuándo ocurre, qué la precede y cómo cambia con el tiempo. ¿Qué estrategia está utilizando?",
    options: [
        "Amnesia inducida",
        "Generalización de estímulos",
        "Autoobservación o autorregistro",
        "Supresión de información"
    ],
    correctAnswer: 2,
    explanation: "El autorregistro consiste en observar y registrar sistemáticamente la propia conducta y variables relacionadas.",
    keyConcept: "Autorregistro → seguimiento sistemático de la propia conducta."
},

{
    id: 1014,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "adherencia",
    difficulty: "dificil",
    type: "salud",
    question: "Una persona comprende una recomendación de salud, pero tiene dificultades para incorporarla de manera constante a su rutina. ¿Qué concepto resulta especialmente relevante para analizar esta situación?",
    options: [
        "Índice de refracción",
        "Potencial eléctrico",
        "Presión hidrostática",
        "Adherencia"
    ],
    correctAnswer: 3,
    explanation: "La adherencia se relaciona con el grado en que una persona sigue de manera acordada recomendaciones o planes relacionados con su salud.",
    keyConcept: "Adherencia → seguimiento de recomendaciones acordadas."
},

{
    id: 1015,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "apoyo-social",
    difficulty: "medio",
    type: "salud",
    question: "¿Cuál es un ejemplo de apoyo social instrumental?",
    options: [
        "Ayudar concretamente a una persona con transporte para acudir a una cita",
        "Pensar individualmente sobre un problema",
        "Recordar un evento de la infancia",
        "Experimentar una emoción sin comunicarla"
    ],
    correctAnswer: 0,
    explanation: "El apoyo instrumental consiste en ayuda práctica o material, como transporte, asistencia con tareas o recursos concretos.",
    keyConcept: "Apoyo instrumental → ayuda práctica."
},

{
    id: 1016,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "apoyo-emocional",
    difficulty: "medio",
    type: "salud",
    question: "Escuchar a una persona, mostrar comprensión y ofrecer acompañamiento ante una situación difícil constituye principalmente:",
    options: [
        "Apoyo instrumental",
        "Apoyo emocional",
        "Condicionamiento aversivo",
        "Memoria procedimental"
    ],
    correctAnswer: 1,
    explanation: "El apoyo emocional incluye empatía, escucha, comprensión, afecto y acompañamiento.",
    keyConcept: "Apoyo emocional → empatía y acompañamiento."
},

{
    id: 1017,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "estres-salud",
    difficulty: "dificil",
    type: "integracion",
    question: "¿Por qué el estrés prolongado puede analizarse como un fenómeno relevante para la salud?",
    options: [
        "Porque afecta únicamente el estado de ánimo y nunca otros procesos",
        "Porque elimina todas las respuestas fisiológicas",
        "Porque puede interactuar con procesos fisiológicos, cognitivos y conductuales a lo largo del tiempo",
        "Porque cualquier estrés produce necesariamente una enfermedad"
    ],
    correctAnswer: 2,
    explanation: "El estrés persistente puede relacionarse con cambios fisiológicos, cognitivos y conductuales, pero no implica que toda persona expuesta desarrolle necesariamente una enfermedad.",
    keyConcept: "Estrés y salud → interacción de múltiples mecanismos."
},

{
    id: 1018,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "conductas-salud",
    difficulty: "medio",
    type: "aplicacion",
    question: "¿Cuál de los siguientes ejemplos representa una conducta relacionada directamente con la promoción de la salud?",
    options: [
        "Ignorar sistemáticamente información relevante",
        "Dormir cada vez menos para aumentar horas disponibles",
        "Evitar cualquier actividad física durante toda la vida",
        "Mantener hábitos de sueño adecuados, actividad física apropiada y seguimiento preventivo"
    ],
    correctAnswer: 3,
    explanation: "Las conductas de salud incluyen acciones que pueden favorecer el mantenimiento de la salud y la prevención de problemas.",
    keyConcept: "Conductas de salud → hábitos y acciones relacionados con mantenimiento y prevención."
},

{
    id: 1019,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "prevencion",
    difficulty: "dificil",
    type: "salud",
    question: "Una intervención busca modificar factores conductuales antes de que aparezca un problema de salud, promoviendo hábitos protectores en una población sin la enfermedad. ¿Qué objetivo describe mejor?",
    options: [
        "Prevención primaria",
        "Rehabilitación exclusivamente",
        "Diagnóstico diferencial",
        "Prevención de recaídas exclusivamente"
    ],
    correctAnswer: 0,
    explanation: "La prevención primaria actúa antes de la aparición de una enfermedad o problema, buscando reducir factores de riesgo y fortalecer factores protectores.",
    keyConcept: "Prevención primaria → intervenir antes de que aparezca el problema."
},

{
    id: 1020,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "integracion-biopsicosocial",
    difficulty: "dificil",
    type: "caso-integrador",
    question: "Dos pacientes presentan una condición médica semejante, pero muestran diferencias importantes en adherencia, percepción del problema, apoyo familiar y estrategias de afrontamiento. ¿Qué conclusión es más congruente con un enfoque biopsicosocial?",
    options: [
        "Una misma condición biológica produce necesariamente idéntica experiencia y conducta en todas las personas",
        "Factores psicológicos y sociales pueden interactuar con los biológicos y contribuir a diferencias en adaptación y conducta de salud",
        "Los factores sociales sustituyen completamente a los procesos biológicos",
        "La conducta de salud depende exclusivamente de la personalidad"
    ],
    correctAnswer: 1,
    explanation: "El enfoque biopsicosocial considera que los resultados y experiencias de salud pueden estar influidos por la interacción de variables biológicas, psicológicas y sociales.",
    keyConcept: "Salud → interacción dinámica de dimensiones biológicas, psicológicas y sociales."
},

// ============================================================
// PSICOLOGÍA Y SALUD MENTAL
// TANDA 3 — IDs 1021–1050
// Salud mental, cognición, conducta y factores psicosociales
// ============================================================

{
    id: 1021,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "salud-mental",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Cuál de las siguientes opciones describe mejor la salud mental desde una perspectiva integral?",
    options: [
        "Un estado relacionado con bienestar, funcionamiento y capacidad para afrontar las demandas de la vida",
        "La ausencia absoluta de emociones desagradables",
        "La capacidad de evitar cualquier situación difícil",
        "Un estado determinado únicamente por factores biológicos"
    ],
    correctAnswer: 0,
    explanation: "La salud mental no consiste simplemente en ausencia de malestar; incluye bienestar, funcionamiento y capacidad de adaptación ante las demandas de la vida.",
    keyConcept: "Salud mental → bienestar, funcionamiento y adaptación."
},

{
    id: 1022,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "factores-protectores",
    difficulty: "medio",
    type: "aplicacion",
    question: "¿Cuál de los siguientes puede funcionar como factor protector para la salud mental?",
    options: [
        "Aislamiento social persistente",
        "Red de apoyo social estable",
        "Privación crónica de sueño",
        "Exposición continua a situaciones estresantes sin recursos de afrontamiento"
    ],
    correctAnswer: 1,
    explanation: "El apoyo social puede proporcionar recursos emocionales, informativos y prácticos que favorecen la adaptación.",
    keyConcept: "Factores protectores → recursos que favorecen adaptación y bienestar."
},

{
    id: 1023,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "factores-riesgo",
    difficulty: "medio",
    type: "razonamiento",
    question: "¿Qué significa considerar una característica como factor de riesgo?",
    options: [
        "Que necesariamente producirá el resultado en todas las personas",
        "Que constituye por sí misma un diagnóstico",
        "Que se asocia con una mayor probabilidad de determinado resultado, sin implicar certeza",
        "Que protege siempre contra el problema estudiado"
    ],
    correctAnswer: 2,
    explanation: "Un factor de riesgo modifica la probabilidad de un resultado, pero no implica que este vaya a ocurrir necesariamente.",
    keyConcept: "Factor de riesgo → aumenta probabilidad, no determina el resultado."
},

{
    id: 1024,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "resiliencia",
    difficulty: "medio",
    type: "conceptual",
    question: "En psicología, ¿qué describe mejor el concepto de resiliencia?",
    options: [
        "Evitar permanentemente cualquier dificultad",
        "No experimentar nunca emociones desagradables",
        "Responder exactamente igual ante cualquier situación",
        "Proceso de adaptación frente a adversidades utilizando recursos personales y contextuales"
    ],
    correctAnswer: 3,
    explanation: "La resiliencia se refiere a procesos de adaptación ante adversidades y puede depender tanto de recursos individuales como sociales y ambientales.",
    keyConcept: "Resiliencia → adaptación frente a adversidad."
},

{
    id: 1025,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "estresores",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una persona experimenta durante meses dificultades económicas, presión académica y conflictos familiares. ¿Cómo pueden describirse estas condiciones dentro del estudio del estrés?",
    options: [
        "Estresores",
        "Refuerzos positivos necesariamente",
        "Recuerdos procedimentales",
        "Estímulos visuales neutros exclusivamente"
    ],
    correctAnswer: 0,
    explanation: "Los estresores son demandas, acontecimientos o condiciones que pueden desencadenar respuestas de estrés.",
    keyConcept: "Estresor → demanda o condición asociada con respuesta de estrés."
},

{
    id: 1026,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "valoracion-cognitiva",
    difficulty: "dificil",
    type: "razonamiento",
    question: "Dos personas enfrentan la misma situación. Una la considera manejable y otra la interpreta como una amenaza que supera sus recursos. ¿Qué concepto ayuda a explicar sus diferentes respuestas de estrés?",
    options: [
        "Condicionamiento exclusivamente motor",
        "Valoración cognitiva",
        "Memoria sensorial",
        "Percepción del color"
    ],
    correctAnswer: 1,
    explanation: "La valoración cognitiva implica interpretar las demandas de una situación y los recursos disponibles para afrontarla, influyendo en la respuesta de estrés.",
    keyConcept: "Valoración cognitiva → interpretación de demandas y recursos."
},

{
    id: 1027,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "control-percibido",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Ante una tarea exigente, una persona considera que dispone de recursos y estrategias para influir sobre el resultado. ¿Qué variable psicológica describe mejor esta percepción?",
    options: [
        "Amnesia",
        "Habituación",
        "Control percibido",
        "Reflejo pupilar"
    ],
    correctAnswer: 2,
    explanation: "El control percibido se refiere a la percepción de que se poseen recursos o posibilidades para influir sobre acontecimientos o resultados.",
    keyConcept: "Control percibido → percepción de capacidad para influir sobre una situación."
},

{
    id: 1028,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "emocion-cognicion",
    difficulty: "dificil",
    type: "integracion",
    question: "Una emoción intensa modifica temporalmente la atención de una persona, haciendo que priorice determinados estímulos del ambiente. ¿Qué demuestra este ejemplo?",
    options: [
        "Que emoción y cognición son procesos completamente independientes",
        "Que la atención no puede modificarse",
        "Que toda emoción impide pensar",
        "Que los procesos emocionales y cognitivos pueden interactuar"
    ],
    correctAnswer: 3,
    explanation: "Las emociones pueden influir en procesos como atención, memoria, interpretación y toma de decisiones.",
    keyConcept: "Emoción y cognición → procesos interrelacionados."
},

{
    id: 1029,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "memoria-episodica",
    difficulty: "medio",
    type: "cognicion",
    question: "Recordar conscientemente lo ocurrido durante una celebración específica del año anterior es un ejemplo de:",
    options: [
        "Memoria episódica",
        "Memoria procedimental",
        "Reflejo condicionado",
        "Atención dividida"
    ],
    correctAnswer: 0,
    explanation: "La memoria episódica almacena experiencias autobiográficas asociadas con contextos particulares de tiempo y lugar.",
    keyConcept: "Memoria episódica → acontecimientos autobiográficos."
},

{
    id: 1030,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "memoria-semantica",
    difficulty: "medio",
    type: "cognicion",
    question: "Conocer el significado de una palabra sin necesidad de recordar cuándo se aprendió corresponde principalmente a:",
    options: [
        "Memoria muscular",
        "Memoria semántica",
        "Condicionamiento clásico",
        "Atención sostenida"
    ],
    correctAnswer: 1,
    explanation: "La memoria semántica contiene conocimientos generales, conceptos y significados que no requieren recordar un episodio específico de aprendizaje.",
    keyConcept: "Memoria semántica → conocimientos generales y conceptos."
},

{
    id: 1031,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "codificacion",
    difficulty: "medio",
    type: "cognicion",
    question: "Durante el aprendizaje, ¿qué proceso transforma la información de manera que pueda incorporarse a un sistema de memoria?",
    options: [
        "Extinción",
        "Generalización",
        "Codificación",
        "Castigo"
    ],
    correctAnswer: 2,
    explanation: "La codificación comprende los procesos mediante los cuales la información es transformada para poder ser almacenada.",
    keyConcept: "Codificación → procesamiento de información para su almacenamiento."
},

{
    id: 1032,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "recuperacion-memoria",
    difficulty: "medio",
    type: "cognicion",
    question: "Durante un examen, un estudiante accede a información que había estudiado y almacenado previamente. ¿Qué proceso de memoria está utilizando?",
    options: [
        "Percepción",
        "Habituación",
        "Sensibilización",
        "Recuperación"
    ],
    correctAnswer: 3,
    explanation: "La recuperación consiste en acceder a información almacenada previamente en la memoria.",
    keyConcept: "Recuperación → acceso a información almacenada."
},

{
    id: 1033,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "practica-distribuida",
    difficulty: "dificil",
    type: "aprendizaje",
    question: "Un estudiante reparte cinco horas de estudio en varias sesiones a lo largo de la semana en lugar de concentrarlas todas inmediatamente antes del examen. ¿Qué estrategia utiliza?",
    options: [
        "Práctica distribuida",
        "Castigo negativo",
        "Interferencia sensorial",
        "Extinción"
    ],
    correctAnswer: 0,
    explanation: "La práctica distribuida separa el aprendizaje en sesiones a lo largo del tiempo y suele favorecer la retención frente a concentrar toda la práctica en una sola sesión.",
    keyConcept: "Práctica distribuida → aprendizaje espaciado en el tiempo."
},

{
    id: 1034,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "recuperacion-activa",
    difficulty: "dificil",
    type: "aprendizaje",
    question: "Después de estudiar un tema, una estudiante cierra sus apuntes e intenta responder preguntas sobre el contenido sin consultarlos. ¿Qué estrategia está empleando?",
    options: [
        "Lectura pasiva exclusivamente",
        "Práctica de recuperación",
        "Habituación",
        "Castigo positivo"
    ],
    correctAnswer: 1,
    explanation: "La práctica de recuperación consiste en intentar recordar activamente información previamente aprendida.",
    keyConcept: "Recuperación activa → practicar el acceso a la información."
},

{
    id: 1035,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "interferencia",
    difficulty: "dificil",
    type: "memoria",
    question: "Después de aprender una contraseña nueva, una persona tiene dificultades para recordar la contraseña anterior porque la información nueva interfiere con la antigua. ¿Qué fenómeno ejemplifica?",
    options: [
        "Refuerzo positivo",
        "Memoria icónica",
        "Interferencia retroactiva",
        "Atención selectiva"
    ],
    correctAnswer: 2,
    explanation: "La interferencia retroactiva ocurre cuando información nueva dificulta recuperar información aprendida previamente.",
    keyConcept: "Interferencia retroactiva → lo nuevo dificulta recordar lo anterior."
},

{
    id: 1036,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "interferencia-proactiva",
    difficulty: "dificil",
    type: "memoria",
    question: "Una persona cambia de número telefónico, pero continúa escribiendo automáticamente el número antiguo cuando intenta recordar el nuevo. ¿Qué fenómeno puede explicar esta dificultad?",
    options: [
        "Reevaluación cognitiva",
        "Condicionamiento operante",
        "Percepción selectiva",
        "Interferencia proactiva"
    ],
    correctAnswer: 3,
    explanation: "La interferencia proactiva ocurre cuando información previamente aprendida dificulta adquirir o recuperar información más reciente.",
    keyConcept: "Interferencia proactiva → lo anterior dificulta recordar lo nuevo."
},

{
    id: 1037,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "atencion-sostenida",
    difficulty: "medio",
    type: "cognicion",
    question: "Un profesional debe mantener la concentración durante un periodo prolongado para detectar cambios poco frecuentes en una pantalla de monitoreo. ¿Qué tipo de atención resulta especialmente necesaria?",
    options: [
        "Atención sostenida",
        "Memoria episódica",
        "Condicionamiento operante",
        "Percepción gustativa"
    ],
    correctAnswer: 0,
    explanation: "La atención sostenida permite mantener el estado de vigilancia y concentración durante periodos prolongados.",
    keyConcept: "Atención sostenida → mantener concentración a lo largo del tiempo."
},

{
    id: 1038,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "atencion-dividida",
    difficulty: "dificil",
    type: "cognicion",
    question: "Una persona intenta realizar simultáneamente dos tareas que demandan recursos cognitivos importantes. ¿Qué fenómeno puede esperarse con mayor probabilidad?",
    options: [
        "El rendimiento siempre mejora en ambas tareas",
        "Puede disminuir el rendimiento debido a la división de recursos atencionales",
        "La memoria de trabajo se vuelve ilimitada",
        "Las tareas dejan de requerir atención"
    ],
    correctAnswer: 1,
    explanation: "Cuando dos tareas requieren recursos cognitivos simultáneamente, pueden competir por una capacidad atencional limitada y deteriorar el desempeño.",
    keyConcept: "Atención dividida → competencia por recursos cognitivos."
},

{
    id: 1039,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "percepcion-contexto",
    difficulty: "dificil",
    type: "razonamiento",
    question: "El mismo estímulo ambiguo puede interpretarse de manera diferente dependiendo del contexto en que aparece. ¿Qué demuestra este fenómeno?",
    options: [
        "Que la percepción reproduce siempre exactamente la estimulación física",
        "Que el contexto solo influye en reflejos espinales",
        "Que la interpretación perceptiva puede estar influida por el contexto",
        "Que la percepción ocurre sin procesamiento cerebral"
    ],
    correctAnswer: 2,
    explanation: "La percepción implica interpretación y puede verse influida por contexto, expectativas, experiencia previa y otros factores.",
    keyConcept: "Percepción → construcción influida por información contextual."
},

{
    id: 1040,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "expectativas",
    difficulty: "dificil",
    type: "conducta",
    question: "Una persona considera que realizar determinada conducta probablemente producirá un resultado que valora positivamente. ¿Qué factor puede favorecer su motivación para realizarla?",
    options: [
        "Ausencia total de expectativas",
        "Pérdida de memoria",
        "Reducción de toda capacidad de decisión",
        "Expectativa favorable sobre las consecuencias de la conducta"
    ],
    correctAnswer: 3,
    explanation: "Las expectativas sobre los resultados de una conducta pueden influir en la motivación y en la decisión de realizarla.",
    keyConcept: "Expectativas de resultado → anticipación de consecuencias."
},

{
    id: 1041,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "locus-control",
    difficulty: "dificil",
    type: "conceptual",
    question: "Una persona considera que muchas de sus acciones pueden influir en determinados resultados de su vida. ¿Qué concepto describe mejor esta orientación?",
    options: [
        "Locus de control interno",
        "Memoria procedimental",
        "Percepción subliminal",
        "Condicionamiento respondiente"
    ],
    correctAnswer: 0,
    explanation: "Un locus de control interno implica una mayor tendencia a percibir resultados como relacionados con las propias acciones o decisiones.",
    keyConcept: "Locus interno → percepción de influencia personal sobre resultados."
},

{
    id: 1042,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "comunicacion",
    difficulty: "medio",
    type: "aplicacion",
    question: "Durante una conversación, una persona presta atención, evita interrumpir y verifica que comprendió correctamente lo expresado por la otra persona. ¿Qué habilidad demuestra principalmente?",
    options: [
        "Condicionamiento clásico",
        "Escucha activa",
        "Memoria implícita",
        "Generalización"
    ],
    correctAnswer: 1,
    explanation: "La escucha activa implica prestar atención, mostrar interés y comprobar la comprensión del mensaje.",
    keyConcept: "Escucha activa → atención y verificación de comprensión."
},

{
    id: 1043,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "comunicacion-asertiva",
    difficulty: "medio",
    type: "aplicacion",
    question: "Una persona expresa claramente sus necesidades y límites respetando al mismo tiempo los derechos de los demás. ¿Qué estilo de comunicación representa?",
    options: [
        "Pasivo",
        "Agresivo",
        "Asertivo",
        "Evitativo necesariamente"
    ],
    correctAnswer: 2,
    explanation: "La comunicación asertiva permite expresar necesidades, opiniones y límites de manera clara y respetuosa.",
    keyConcept: "Asertividad → expresión clara y respetuosa."
},

{
    id: 1044,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "empatia",
    difficulty: "medio",
    type: "conceptual",
    question: "¿Qué describe mejor la empatía?",
    options: [
        "Aceptar necesariamente todas las opiniones ajenas",
        "Resolver automáticamente los problemas de otra persona",
        "Experimentar exactamente las mismas emociones que otra persona",
        "Comprender la perspectiva o experiencia emocional de otra persona sin que ello implique necesariamente estar de acuerdo"
    ],
    correctAnswer: 3,
    explanation: "La empatía implica comprender o aproximarse a la perspectiva y experiencia de otra persona, sin requerir acuerdo con sus opiniones.",
    keyConcept: "Empatía → comprensión de la perspectiva o experiencia ajena."
},

{
    id: 1045,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "relacion-profesional",
    difficulty: "dificil",
    type: "salud",
    question: "En una interacción relacionada con salud, ¿qué conducta favorece una comunicación centrada en la persona?",
    options: [
        "Explorar sus preocupaciones y comprobar que comprendió la información relevante",
        "Utilizar únicamente lenguaje técnico sin explicaciones",
        "Interrumpir sistemáticamente sus respuestas",
        "Ignorar sus preferencias cuando existen alternativas razonables"
    ],
    correctAnswer: 0,
    explanation: "Una comunicación centrada en la persona considera sus preocupaciones, comprensión, necesidades y participación en decisiones pertinentes.",
    keyConcept: "Comunicación centrada en la persona → escucha, comprensión y participación."
},

{
    id: 1046,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "cambio-conducta",
    difficulty: "dificil",
    type: "aplicacion",
    question: "Una persona desea modificar un hábito. Primero identifica las situaciones que desencadenan la conducta y después cambia esas señales ambientales. ¿Qué principio está aplicando?",
    options: [
        "La conducta es independiente del contexto",
        "Los antecedentes ambientales pueden influir en la probabilidad de una conducta",
        "Toda conducta es exclusivamente genética",
        "Los hábitos no pueden modificarse"
    ],
    correctAnswer: 1,
    explanation: "Las señales antecedentes pueden aumentar la probabilidad de determinadas conductas, por lo que modificar el contexto puede facilitar un cambio conductual.",
    keyConcept: "Antecedentes → señales que pueden influir en la conducta."
},

{
    id: 1047,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "mantenimiento-conducta",
    difficulty: "dificil",
    type: "salud",
    question: "Una persona logra iniciar una conducta saludable durante una semana, pero desea mantenerla durante meses. ¿Qué aspecto adquiere especial importancia?",
    options: [
        "Evitar establecer cualquier rutina",
        "Cambiar de objetivo diariamente",
        "Desarrollar estrategias de mantenimiento y manejar situaciones que puedan interrumpir la conducta",
        "Depender exclusivamente de la motivación inicial"
    ],
    correctAnswer: 2,
    explanation: "Iniciar una conducta y mantenerla son retos diferentes. El mantenimiento requiere planificación, consistencia y estrategias frente a obstáculos.",
    keyConcept: "Cambio conductual → inicio y mantenimiento son procesos distintos."
},

{
    id: 1048,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "habitos-salud",
    difficulty: "dificil",
    type: "integracion",
    question: "Una persona coloca su ropa para actividad física junto a la puerta cada noche y realiza su rutina a la misma hora cada mañana. ¿Qué mecanismo busca aprovechar principalmente?",
    options: [
        "Interferencia retroactiva",
        "Amnesia",
        "Castigo positivo",
        "Asociación consistente entre señales contextuales y conducta"
    ],
    correctAnswer: 3,
    explanation: "Las señales estables del contexto y la repetición consistente pueden facilitar la automatización progresiva de una conducta.",
    keyConcept: "Hábitos → repetición asociada con señales contextuales estables."
},

{
    id: 1049,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "determinantes-sociales",
    difficulty: "dificil",
    type: "salud",
    question: "Dos personas desean seguir la misma recomendación de salud, pero una dispone de transporte, tiempo y apoyo familiar, mientras la otra carece de estos recursos. ¿Qué muestra esta diferencia?",
    options: [
        "Las condiciones sociales y ambientales pueden facilitar o dificultar conductas relacionadas con salud",
        "Toda conducta depende exclusivamente de fuerza de voluntad",
        "Los recursos del entorno no influyen en la conducta",
        "La motivación elimina cualquier barrera externa"
    ],
    correctAnswer: 0,
    explanation: "La conducta de salud está influida no solo por variables individuales, sino también por recursos, oportunidades y condiciones sociales.",
    keyConcept: "Conducta de salud → interacción entre individuo y contexto."
},

{
    id: 1050,
    module: "psicologia",
    topic: "psicologia",
    subtopic: "caso-integrador",
    difficulty: "dificil",
    type: "razonamiento-biopsicosocial",
    question: "Una persona quiere adoptar un nuevo hábito saludable. Considera que puede lograrlo, establece una meta específica, registra su progreso, modifica señales de su entorno y recibe apoyo de su familia. ¿Qué interpretación integra mejor estos elementos?",
    options: [
        "El cambio depende exclusivamente de factores biológicos",
        "El cambio conductual puede favorecerse mediante autoeficacia, planificación, autorregulación y apoyo contextual",
        "El apoyo social impide desarrollar autonomía",
        "Establecer metas elimina automáticamente cualquier obstáculo"
    ],
    correctAnswer: 1,
    explanation: "El caso integra autoeficacia, establecimiento de metas, autorregistro, modificación ambiental y apoyo social, factores que pueden contribuir al cambio y mantenimiento de conductas.",
    keyConcept: "Cambio conductual → interacción de factores cognitivos, conductuales y sociales."
},

];





