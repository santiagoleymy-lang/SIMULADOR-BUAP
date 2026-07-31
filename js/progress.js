// =============================================
// DASHBOARD DE PROGRESO
// =============================================

const ProgressDashboard = (() => {

    // Para declarar una tendencia fuerte/débil
    // exigimos al menos 5 respuestas del tema.

    const MINIMUM_TOPIC_ANSWERS = 5;


    const topicNames = {

        "salud-publica":
            "Salud pública y medicina comunitaria",

        "anatomia-fisiologia":
            "Anatomía y fisiología",

        "biologia-celular":
            "Biología celular",

        "genetica":
            "Genética y herencia",

        "microbiologia":
            "Microbiología y parasitología",

        "bioquimica":
            "Bioquímica y biología molecular",

        "farmacologia":
            "Farmacología",

        "matematicas":
            "Matemáticas aplicadas",

        "bioestadistica":
            "Bioestadística y probabilidad",

        "psicologia":
            "Psicología y salud mental",

        "juicio-clinico":
            "Juicio clínico situacional",

        "enfermedades":
            "Enfermedades de importancia médica"

    };


    function formatTopic(topic) {

        return topicNames[topic] || topic;

    }


    // =========================================
    // RENDER PRINCIPAL
    // =========================================

    function render() {

    // =========================================
    // PRÁCTICAS
    // =========================================

    const statistics =
        StudyStorage.getStatistics();


    const topicStatistics =
        StudyStorage.getTopicStatistics();


    const recentPractices =
        StudyStorage.getRecentPractices(5);


    // =========================================
    // SIMULACROS
    // =========================================

    const simulationStatistics =
        StudyStorage.getSimulationStatistics();


    const recentSimulations =
        StudyStorage.getRecentSimulations(5);


    const simulationTopicStatistics =
        StudyStorage.getSimulationTopicStatistics();


    // =========================================
    // RENDER
    // =========================================

    renderGeneralStatistics(
        statistics
    );


    renderInsights(
        topicStatistics
    );


    renderTopics(
        topicStatistics
    );


    renderRecentPractices(
        recentPractices
    );


    renderSimulationStatistics(
        simulationStatistics
    );


    renderSimulationHistory(
        recentSimulations
    );


    renderSimulationTopics(
        simulationTopicStatistics
    );

  }


    // =========================================
    // ESTADÍSTICAS GENERALES
    // =========================================

    function renderGeneralStatistics(stats) {

        document.getElementById(
            "overallAccuracy"
        ).textContent =
            `${stats.accuracy}%`;


        document.getElementById(
            "totalSessionsProgress"
        ).textContent =
            stats.totalSessions;


        document.getElementById(
            "totalQuestionsProgress"
        ).textContent =
            stats.totalQuestions;


        document.getElementById(
            "totalCorrectProgress"
        ).textContent =
            stats.totalCorrect;


        const accuracyText =
            document.getElementById(
                "overallAccuracyText"
            );


        const statusBadge =
            document.getElementById(
                "progressStatusBadge"
            );


        if (stats.totalQuestions === 0) {

            accuracyText.textContent =
                "Completa prácticas para generar estadísticas.";

            statusBadge.textContent =
                "Comenzando";

            return;

        }


        accuracyText.textContent =
            `${stats.totalCorrect} respuestas correctas de ${stats.totalQuestions}.`;


        if (stats.accuracy >= 90) {

            statusBadge.textContent =
                "Dominio sobresaliente";

        } else if (stats.accuracy >= 80) {

            statusBadge.textContent =
                "Muy buen progreso";

        } else if (stats.accuracy >= 70) {

            statusBadge.textContent =
                "Buen progreso";

        } else {

            statusBadge.textContent =
                "En entrenamiento";

        }

    }


    // =========================================
    // FORTALEZA Y REFUERZO
    // =========================================

    function renderInsights(topicStats) {

        const strongestTitle =
            document.getElementById(
                "strongestTopic"
            );


        const strongestText =
            document.getElementById(
                "strongestTopicText"
            );


        const weakestTitle =
            document.getElementById(
                "weakestTopic"
            );


        const weakestText =
            document.getElementById(
                "weakestTopicText"
            );


        const reliableTopics =
            topicStats.filter(
                topic =>
                    topic.total >=
                    MINIMUM_TOPIC_ANSWERS
            );


        if (reliableTopics.length === 0) {

            strongestTitle.textContent =
                "Sin datos suficientes";

            strongestText.textContent =
                "Responde al menos 5 preguntas de un mismo tema para comenzar a detectar fortalezas.";


            weakestTitle.textContent =
                "Sin datos suficientes";

            weakestText.textContent =
                "Aún no hay suficientes respuestas para identificar un área de refuerzo.";

            return;

        }


        const ordered =
            [...reliableTopics].sort(
                (a, b) =>
                    b.accuracy -
                    a.accuracy
            );


        const strongest =
            ordered[0];


        const weakest =
            ordered[
                ordered.length - 1
            ];


        strongestTitle.textContent =
            formatTopic(
                strongest.topic
            );


        strongestText.textContent =
            `${strongest.accuracy}% de precisión en ${strongest.total} respuestas registradas.`;


        // Si solo existe un tema confiable,
        // no tiene sentido llamarlo también "débil".

        if (reliableTopics.length < 2) {

            weakestTitle.textContent =
                "Sin datos suficientes";

            weakestText.textContent =
                "Practica otros temas para poder comparar tu rendimiento entre áreas.";

            return;

        }


        weakestTitle.textContent =
            formatTopic(
                weakest.topic
            );


        weakestText.textContent =
            `${weakest.accuracy}% de precisión en ${weakest.total} respuestas. Puede ser una buena área para reforzar.`;

    }


    // =========================================
    // RENDIMIENTO POR TEMA
    // =========================================

    function renderTopics(topicStats) {

        const container =
            document.getElementById(
                "progressTopicsList"
            );


        container.innerHTML = "";


        if (topicStats.length === 0) {

            container.innerHTML = `

                <div class="progress-empty-state">

                    Todavía no hay datos por tema.
                    Completa una práctica para comenzar
                    a generar tu análisis.

                </div>

            `;

            return;

        }


        const ordered =
            [...topicStats].sort(
                (a, b) =>
                    b.total - a.total
            );


        ordered.forEach(topic => {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "progress-topic-item";


            const reliabilityText =
                topic.total <
                MINIMUM_TOPIC_ANSWERS

                    ? " · datos iniciales"

                    : "";


            item.innerHTML = `

                <div class="progress-topic-top">

                    <span class="progress-topic-name">
                        ${formatTopic(topic.topic)}
                    </span>


                    <span class="progress-topic-data">

                        ${topic.correct}/${topic.total}

                        ·

                        <strong>
                            ${topic.accuracy}%
                        </strong>

                        ${reliabilityText}

                    </span>

                </div>


                <div class="progress-topic-track">

                    <div
                        class="progress-topic-bar"
                        style="width: ${topic.accuracy}%"
                    ></div>

                </div>

            `;


            container.appendChild(
                item
            );

        });

    }


    // =========================================
    // ACTIVIDAD RECIENTE
    // =========================================

    function renderRecentPractices(practices) {

        const container =
            document.getElementById(
                "recentPracticesList"
            );


        container.innerHTML = "";


        if (practices.length === 0) {

            container.innerHTML = `

                <div class="progress-empty-state">

                    Aún no has completado prácticas.

                </div>

            `;

            return;

        }


        practices.forEach(practice => {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "recent-practice";


            const date =
                new Date(
                    practice.date
                );


            const formattedDate =
                date.toLocaleDateString(
                    "es-MX",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );


            item.innerHTML = `

                <div>

                    <div class="recent-practice-topic">

                        ${practice.topicName ||
                          practice.moduleName}

                    </div>


                    <div class="recent-practice-meta">

                        ${practice.moduleName}
                        ·
                        ${practice.correct}/${practice.total}
                        aciertos

                    </div>

                </div>


                <div class="recent-practice-score">

                    ${practice.percentage}%

                </div>


                <div class="recent-practice-date">

                    ${formattedDate}

                </div>

            `;


            container.appendChild(
                item
            );

        });

    }

    // =========================================
// ESTADÍSTICAS DE SIMULACROS
// =========================================

function renderSimulationStatistics(
    stats
) {

    document.getElementById(
        "totalSimulationsProgress"
    ).textContent =
        stats.totalSimulations;


    document.getElementById(
        "simulationAverageProgress"
    ).textContent =
        `${stats.averagePercentage}%`;


    document.getElementById(
        "simulationBestProgress"
    ).textContent =
        `${stats.bestPercentage}%`;


    document.getElementById(
        "simulationLatestProgress"
    ).textContent =
        `${stats.latestPercentage}%`;


    const message =
        document.getElementById(
            "simulationProgressMessage"
        );


    if (stats.totalSimulations === 0) {

        message.textContent =
            "Completa tu primer simulacro para comenzar a medir tu evolución.";

        return;

    }


    if (stats.totalSimulations === 1) {

        message.textContent =
            "Ya tienes tu primer punto de referencia. Los siguientes intentos permitirán medir tu evolución.";

        return;

    }


    if (
        stats.latestPercentage >
        stats.averagePercentage
    ) {

        message.textContent =
            "Tu último resultado está por encima de tu promedio general. Sigue consolidando ese avance.";

    } else if (
        stats.latestPercentage ===
        stats.averagePercentage
    ) {

        message.textContent =
            "Tu último resultado coincide con tu promedio. Revisa las áreas débiles para impulsar el siguiente intento.";

    } else {

        message.textContent =
            "Tu último resultado quedó por debajo de tu promedio. Utiliza la revisión para detectar qué contenidos conviene reforzar.";

    }

 }

 // =========================================
// HISTORIAL DE SIMULACROS
// =========================================

function renderSimulationHistory(
    simulations
) {

    const container =
        document.getElementById(
            "recentSimulationsList"
        );


    container.innerHTML = "";


    if (simulations.length === 0) {

        container.innerHTML = `

            <div class="progress-empty-state">

                Aún no has completado simulacros.

            </div>

        `;

        return;

    }


    simulations.forEach(
        (simulation, index) => {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "recent-simulation";


            const date =
                new Date(
                    simulation.date
                );


            const formattedDate =
                date.toLocaleDateString(
                    "es-MX",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );


            const formattedTime =
                date.toLocaleTimeString(
                    "es-MX",
                    {
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                );


            let durationText =
                "Duración no disponible";


            if (
                Number.isFinite(
                    simulation.durationSeconds
                )
            ) {

                durationText =
                    formatDuration(
                        simulation.durationSeconds
                    );

            }


            item.innerHTML = `

                <div
                    class="recent-simulation-number"
                >
                    ${simulations.length - index}
                </div>


                <div
                    class="recent-simulation-info"
                >

                    <strong>
                        Simulacro de admisión
                    </strong>


                    <span>

                        ${simulation.correct}/${simulation.total}
                        aciertos

                        ·

                        ${simulation.omitted}
                        sin responder

                        ·

                        ${durationText}

                    </span>

                </div>


                <div
                    class="recent-simulation-score"
                >
                    ${simulation.percentage}%
                </div>


                <div
                    class="recent-simulation-date"
                >

                    ${formattedDate}

                    <span>
                        ${formattedTime}
                    </span>

                </div>

            `;


            container.appendChild(
                item
            );

        }
    );

 }

 // =========================================
// FORMATEAR DURACIÓN
// =========================================

function formatDuration(
    seconds
) {

    const totalSeconds =
        Math.max(
            0,
            Math.round(seconds)
        );


    const hours =
        Math.floor(
            totalSeconds / 3600
        );


    const minutes =
        Math.floor(
            (
                totalSeconds % 3600
            ) / 60
        );


    const remainingSeconds =
        totalSeconds % 60;


    if (hours > 0) {

        return `${hours} h ${minutes} min`;

    }


    if (minutes > 0) {

        return `${minutes} min ${remainingSeconds} s`;

    }


    return `${remainingSeconds} s`;

 }

 // =========================================
// RENDIMIENTO POR ÁREA — SIMULACROS
// =========================================

function renderSimulationTopics(
    topicStats
) {

    const container =
        document.getElementById(
            "simulationTopicsList"
        );


    container.innerHTML = "";


    if (topicStats.length === 0) {

        container.innerHTML = `

            <div class="progress-empty-state">

                Completa simulacros para generar
                el análisis por área.

            </div>

        `;

        return;

    }


    const ordered =
        [...topicStats].sort(
            (a, b) =>
                b.total - a.total
        );


    ordered.forEach(
        topic => {

            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "simulation-progress-topic";


            item.innerHTML = `

                <div
                    class="simulation-progress-topic-top"
                >

                    <span
                        class="simulation-progress-topic-name"
                    >
                        ${formatTopic(topic.topic)}
                    </span>


                    <span
                        class="simulation-progress-topic-data"
                    >

                        ${topic.correct}/${topic.total}

                        ·

                        <strong>
                            ${topic.accuracy}%
                        </strong>

                    </span>

                </div>


                <div
                    class="simulation-progress-topic-track"
                >

                    <div
                        class="simulation-progress-topic-bar"
                        style="width: ${topic.accuracy}%"
                    ></div>

                </div>

            `;


            container.appendChild(
                item
            );

        }
    );

 }


    return {
        render
    };

})();