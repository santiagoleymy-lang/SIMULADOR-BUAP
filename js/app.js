document.addEventListener("DOMContentLoaded", () => {

    // =========================================
    // PANTALLAS
    // =========================================

    const welcomeScreen =
        document.getElementById("welcomeScreen");

    const homeScreen =
        document.getElementById("homeScreen");

    const studyScreen =
        document.getElementById("studyScreen");

    const progressScreen =
    document.getElementById("progressScreen");

    const simulationIntroScreen =
    document.getElementById(
        "simulationIntroScreen"
    );

    const simulationScreen =
    document.getElementById(
        "simulationScreen"
    );


    // =========================================
    // ELEMENTOS GENERALES
    // =========================================

    const motivationMessage =
        document.getElementById("motivationMessage");

    const startButton =
        document.getElementById("startButton");

    const backHomeButton =
        document.getElementById("backHomeButton");

    const progressHomeButton =
    document.getElementById("progressHomeButton");

    const simulationIntroHomeButton =
    document.getElementById(
        "simulationIntroHomeButton"
    );

    const startSimulationButton =
    document.getElementById(
        "startSimulationButton"
    );


    // =========================================
    // CONFIGURACIÓN DE ESTUDIO
    // =========================================

    const moduleOptions =
        document.querySelectorAll(".module-option");

    const topicSection =
        document.getElementById("topicSection");

    const topicGrid =
        document.getElementById("topicGrid");

    const quantitySection =
        document.getElementById("quantitySection");

    const quantityOptions =
        document.querySelectorAll(".quantity-option");

    const practiceSummaryTitle =
        document.getElementById("practiceSummaryTitle");

    const practiceSummaryText =
        document.getElementById("practiceSummaryText");

    const beginPracticeButton =
        document.getElementById("beginPracticeButton");


    // =========================================
    // TEMAS DISPONIBLES
    // =========================================

    const studyTopics = {

        premedicina: [

            {
                id: "todos",
                icon: "✨",
                name: "Todos los temas"
            },

            {
                id: "salud-publica",
                icon: "🏥",
                name: "Salud pública y medicina comunitaria"
            },

            {
                id: "anatomia-fisiologia",
                icon: "🫀",
                name: "Anatomía y fisiología"
            },

            {
                id: "biologia-celular",
                icon: "🔬",
                name: "Biología celular"
            },

            {
                id: "genetica",
                icon: "🧬",
                name: "Genética y herencia"
            },

            {
                id: "microbiologia",
                icon: "🦠",
                name: "Microbiología y parasitología"
            },

            {
                id: "bioquimica",
                icon: "⚗️",
                name: "Bioquímica y biología molecular"
            },

            {
                id: "farmacologia",
                icon: "💊",
                name: "Farmacología"
           }

        ],


        razonamiento: [

            {
                id: "todos",
                icon: "✨",
                name: "Todos los temas"
            },

            {
                id: "matematicas",
                icon: "📐",
                name: "Matemáticas aplicadas"
            },

            {
                id: "bioestadistica",
                icon: "📊",
                name: "Bioestadística y probabilidad"
            },

           {
    id: "psicologia",
    module: "psicologia",
    icon: "🧠",
    name: "Psicología y salud mental"
},

            {
                id: "juicio-clinico",
                icon: "🩺",
                name: "Juicio clínico situacional"
            },

            {
                id: "enfermedades",
                icon: "📋",
                name: "Enfermedades de importancia médica"
            }

        ]

    };


    // =========================================
    // ESTADO DE LA CONFIGURACIÓN
    // =========================================

    const practiceConfiguration = {
        module: null,
        moduleName: null,
        topic: null,
        topicName: null,
        quantity: null
    };


    // =========================================
    // MENSAJE ALEATORIO
    // =========================================

    motivationMessage.textContent =
        getRandomMotivationMessage();


    // =========================================
    // BIENVENIDA → INICIO
    // =========================================

    startButton.addEventListener("click", () => {

        welcomeScreen.classList.add("leaving");

        setTimeout(() => {

            welcomeScreen.classList.add("hidden");
            welcomeScreen.classList.remove("leaving");

            homeScreen.classList.remove("hidden");
            homeScreen.classList.add("entering");

        }, 500);

    });


    // =========================================
    // MENÚ PRINCIPAL
    // =========================================

    const modeCards =
        document.querySelectorAll(".mode-card");


    modeCards.forEach(card => {

        card.addEventListener("click", () => {

            const mode =
                card.dataset.mode;


            if (mode === "study") {

                homeScreen.classList.add("hidden");

                studyScreen.classList.remove("hidden");
                studyScreen.classList.add("entering");

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });

            }


            if (mode === "exam") {

    homeScreen.classList.add(
        "hidden"
    );

    simulationIntroScreen.classList.remove(
        "hidden"
    );

    simulationIntroScreen.classList.remove(
        "entering"
    );

    void simulationIntroScreen.offsetWidth;

    simulationIntroScreen.classList.add(
        "entering"
    );

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


            if (mode === "progress") {

           homeScreen.classList.add("hidden");

          progressScreen.classList.remove("hidden");
          progressScreen.classList.add("entering");
 

          ProgressDashboard.render();


           window.scrollTo({
           top: 0,
           behavior: "smooth"
           });

         }

        });

    });


    // =========================================
    // VOLVER AL INICIO
    // =========================================

    backHomeButton.addEventListener("click", () => {

        studyScreen.classList.add("hidden");

        homeScreen.classList.remove("hidden");
        homeScreen.classList.add("entering");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
    
    progressHomeButton.addEventListener(
    "click",
    () => {

        progressScreen.classList.add(
            "hidden"
        );


        homeScreen.classList.remove(
            "hidden"
        );


        homeScreen.classList.remove(
            "entering"
        );


        void homeScreen.offsetWidth;


        homeScreen.classList.add(
            "entering"
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
 );

 simulationIntroHomeButton.addEventListener(
    "click",
    () => {

        simulationIntroScreen.classList.add(
            "hidden"
        );

        homeScreen.classList.remove(
            "hidden"
        );

        homeScreen.classList.remove(
            "entering"
        );

        void homeScreen.offsetWidth;

        homeScreen.classList.add(
            "entering"
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
 );

 startSimulationButton.addEventListener(
    "click",
    () => {

        simulationIntroScreen.classList.add(
            "hidden"
        );


        simulationScreen.classList.remove(
            "hidden"
        );


        simulationScreen.classList.remove(
            "entering"
        );


        void simulationScreen.offsetWidth;


        simulationScreen.classList.add(
            "entering"
        );


        SimulationEngine.start();


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
  );

    // =========================================
    // SELECCIONAR MÓDULO
    // =========================================

    moduleOptions.forEach(option => {

        option.addEventListener("click", () => {

            moduleOptions.forEach(item => {
                item.classList.remove("selected");
            });


            option.classList.add("selected");


            const selectedModule =
                option.dataset.module;


            practiceConfiguration.module =
                selectedModule;


            practiceConfiguration.moduleName =
                selectedModule === "premedicina"
                    ? "Premedicina"
                    : "Razonamiento Clínico";


            // Reiniciar selecciones posteriores

            practiceConfiguration.topic = null;
            practiceConfiguration.topicName = null;
            practiceConfiguration.quantity = null;


            quantityOptions.forEach(item => {
                item.classList.remove("selected");
            });


            quantitySection.classList.add(
                "disabled-section"
            );


            topicSection.classList.remove(
                "disabled-section"
            );


            renderTopics(selectedModule);

            updatePracticeSummary();

        });

    });


    // =========================================
    // GENERAR TEMAS
    // =========================================

    function renderTopics(module) {

        topicGrid.innerHTML = "";


        studyTopics[module].forEach(topic => {

            const button =
                document.createElement("button");


            button.className =
                "topic-option";


            button.dataset.topic =
                topic.id;


            button.innerHTML = `
                <div class="topic-icon">
                    ${topic.icon}
                </div>

                <span class="topic-name">
                    ${topic.name}
                </span>
            `;


            button.addEventListener(
                "click",
                () => selectTopic(button, topic)
            );


            topicGrid.appendChild(button);

        });

    }


    // =========================================
    // SELECCIONAR TEMA
    // =========================================

    function selectTopic(button, topic) {

        const topicOptions =
            document.querySelectorAll(".topic-option");


        topicOptions.forEach(item => {
            item.classList.remove("selected");
        });


        button.classList.add("selected");


        practiceConfiguration.topic =
            topic.id;


        practiceConfiguration.topicName =
            topic.name;


        practiceConfiguration.quantity =
            null;


        quantityOptions.forEach(item => {
            item.classList.remove("selected");
        });


        quantitySection.classList.remove(
            "disabled-section"
        );


        updatePracticeSummary();

    }


    // =========================================
    // SELECCIONAR CANTIDAD
    // =========================================

    quantityOptions.forEach(option => {

        option.addEventListener("click", () => {

            quantityOptions.forEach(item => {
                item.classList.remove("selected");
            });


            option.classList.add("selected");


            practiceConfiguration.quantity =
                Number(option.dataset.quantity);


            updatePracticeSummary();

        });

    });


    // =========================================
    // ACTUALIZAR RESUMEN
    // =========================================

    function updatePracticeSummary() {

        const {
            module,
            moduleName,
            topic,
            topicName,
            quantity
        } = practiceConfiguration;


        if (!module) {

            practiceSummaryTitle.textContent =
                "Configura tu sesión";

            practiceSummaryText.textContent =
                "Selecciona módulo, tema y número de preguntas.";

            beginPracticeButton.disabled =
                true;

            return;

        }


        if (!topic) {

            practiceSummaryTitle.textContent =
                moduleName;

            practiceSummaryText.textContent =
                "Ahora selecciona el tema que quieres practicar.";

            beginPracticeButton.disabled =
                true;

            return;

        }


        if (!quantity) {

            practiceSummaryTitle.textContent =
                topicName;

            practiceSummaryText.textContent =
                "Selecciona cuántas preguntas quieres responder.";

            beginPracticeButton.disabled =
                true;

            return;

        }


        practiceSummaryTitle.textContent =
            topicName;


        practiceSummaryText.textContent =
            `${moduleName} · ${quantity} preguntas`;


        beginPracticeButton.disabled =
            false;

    }


    // =========================================
    // COMENZAR PRÁCTICA
    // =========================================

     beginPracticeButton.addEventListener(
    "click",
    () => {

        if (
            !practiceConfiguration.module ||
            !practiceConfiguration.topic ||
            !practiceConfiguration.quantity
        ) {
            return;
        }


        ExamEngine.startPractice(
            practiceConfiguration
        );

    }
  );

});