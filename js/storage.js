// =============================================
// SISTEMA DE ALMACENAMIENTO
// =============================================

const StudyStorage = (() => {

    const STORAGE_KEY =
        "simuladorBUAP_data";


    // =========================================
    // ESTRUCTURA INICIAL
    // =========================================

    function createDefaultData() {

        return {

      version: 2,

       practices: [],

       simulations: [],

      statistics: {
        totalSessions: 0,
        totalQuestions: 0,
        totalCorrect: 0,
        totalIncorrect: 0
       }

      };

    }


    // =========================================
    // OBTENER DATOS
    // =========================================

    function getData() {

        const storedData =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (!storedData) {

            const defaultData =
                createDefaultData();

            saveData(defaultData);

            return defaultData;

        }


       try {

    const data =
        JSON.parse(
            storedData
        );


    // =========================================
    // MIGRACIÓN DE DATOS ANTIGUOS
    // =========================================

    if (
        !Array.isArray(
            data.practices
        )
    ) {

        data.practices = [];

    }


    if (
        !Array.isArray(
            data.simulations
        )
    ) {

        data.simulations = [];

    }


    if (!data.statistics) {

        data.statistics = {
            totalSessions: 0,
            totalQuestions: 0,
            totalCorrect: 0,
            totalIncorrect: 0
        };

    }


    if (
        !data.version ||
        data.version < 2
    ) {

        data.version = 2;

        saveData(data);

      }


        return data;

           } catch (error) {

            console.error(
                "No fue posible leer los datos guardados:",
                error
            );

            const defaultData =
                createDefaultData();

            saveData(defaultData);

            return defaultData;

        }

    }


    // =========================================
    // GUARDAR DATOS
    // =========================================

    function saveData(data) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

    }


    // =========================================
    // GUARDAR PRÁCTICA
    // =========================================

    function savePractice(results) {

        const data =
            getData();


        const practice = {

            id:
                generateId(),

            date:
                new Date().toISOString(),

            module:
                results.configuration.module,

            moduleName:
                results.configuration.moduleName,

            topic:
                results.configuration.topic,

            topicName:
                results.configuration.topicName,

            requestedQuestions:
                results.configuration.quantity,

            total:
                results.total,

            correct:
                results.correct,

            incorrect:
                results.incorrect,

            percentage:
                results.percentage,

            answers:
                results.answers.map(
                    answer => ({

                        questionId:
                            answer.questionId,

                        selectedAnswer:
                            answer.selectedAnswer,

                        correctAnswer:
                            answer.correctAnswer,

                        correct:
                            answer.correct

                    })
                )

        };


        data.practices.push(
            practice
        );


        // Actualizar estadísticas generales

        data.statistics.totalSessions++;

        data.statistics.totalQuestions +=
            practice.total;

        data.statistics.totalCorrect +=
            practice.correct;

        data.statistics.totalIncorrect +=
            practice.incorrect;


        saveData(data);


        console.log(
            "Práctica guardada:",
            practice
        );


        return practice;

    }

    // =========================================
// GUARDAR SIMULACRO
// =========================================

function saveSimulation(results) {

    const data =
        getData();


    const simulation = {

        id:
            generateId(),

        date:
            results.finishedAt ||
            new Date().toISOString(),

        startedAt:
            results.startedAt ||
            null,

        finishedAt:
            results.finishedAt ||
            new Date().toISOString(),

        total:
            results.total,

        correct:
            results.correct,

        incorrect:
            results.incorrect,

        omitted:
            results.omitted,

        percentage:
            results.percentage,

        answers:
            results.review.map(
                answer => ({

                    questionId:
                        answer.questionId,

                    topic:
                        answer.topic,

                    selectedAnswer:
                        answer.selectedAnswer,

                    correctAnswer:
                        answer.correctAnswer,

                    answered:
                        answer.answered,

                    correct:
                        answer.correct

                })
            ),

        areaResults:
            results.areaResults.map(
                area => ({

                    topic:
                        area.topic,

                    total:
                        area.total,

                    correct:
                        area.correct,

                    incorrect:
                        area.incorrect,

                    omitted:
                        area.omitted,

                    percentage:
                        area.percentage

                })
            )

    };


    // Calcular duración

    if (
        simulation.startedAt &&
        simulation.finishedAt
    ) {

        const start =
            new Date(
                simulation.startedAt
            ).getTime();


        const finish =
            new Date(
                simulation.finishedAt
            ).getTime();


        simulation.durationSeconds =
            Math.max(
                0,
                Math.round(
                    (
                        finish -
                        start
                    ) / 1000
                )
            );

    } else {

        simulation.durationSeconds =
            null;

    }


    data.simulations.push(
        simulation
    );


    saveData(data);


    console.log(
        "Simulacro guardado:",
        simulation
    );


    return simulation;

  }


    // =========================================
    // HISTORIAL
    // =========================================

    function getPractices() {

        const data =
            getData();

        return [
            ...data.practices
        ];

    }

    // =========================================
// HISTORIAL DE SIMULACROS
// =========================================

function getSimulations() {

    const data =
        getData();


    return [
        ...data.simulations
    ];

 }

 // =========================================
// ÚLTIMOS SIMULACROS
// =========================================

function getRecentSimulations(
    limit = 5
) {

    const simulations =
        getSimulations();


    return simulations
        .slice()
        .reverse()
        .slice(
            0,
            limit
        );

 }

 // =========================================
// ESTADÍSTICAS DE SIMULACROS
// =========================================

// =========================================
// ESTADÍSTICAS DE SIMULACROS
// =========================================

function getSimulationStatistics() {

    const simulations =
        getSimulations();


    if (simulations.length === 0) {

        return {

            totalSimulations: 0,

            averagePercentage: 0,

            bestPercentage: 0,

            latestPercentage: 0,

            totalQuestions: 0,

            totalCorrect: 0,

            totalIncorrect: 0,

            totalOmitted: 0

        };

    }


    let totalPercentage = 0;

    let totalQuestions = 0;

    let totalCorrect = 0;

    let totalIncorrect = 0;

    let totalOmitted = 0;

    let bestPercentage = 0;


    simulations.forEach(
        simulation => {

            totalPercentage +=
                Number(
                    simulation.percentage
                ) || 0;


            totalQuestions +=
                Number(
                    simulation.total
                ) || 0;


            totalCorrect +=
                Number(
                    simulation.correct
                ) || 0;


            totalIncorrect +=
                Number(
                    simulation.incorrect
                ) || 0;


            totalOmitted +=
                Number(
                    simulation.omitted
                ) || 0;


            if (
                simulation.percentage >
                bestPercentage
            ) {

                bestPercentage =
                    simulation.percentage;

            }

        }
    );


    const averagePercentage =
        Math.round(
            totalPercentage /
            simulations.length
        );


    const latest =
        simulations[
            simulations.length - 1
        ];


    return {

        totalSimulations:
            simulations.length,

        averagePercentage:
            averagePercentage,

        bestPercentage:
            bestPercentage,

        latestPercentage:
            Number(
                latest.percentage
            ) || 0,

        totalQuestions:
            totalQuestions,

        totalCorrect:
            totalCorrect,

        totalIncorrect:
            totalIncorrect,

        totalOmitted:
            totalOmitted

    };

}

  


// =========================================
// ESTADÍSTICAS DE SIMULACRO POR TEMA
// =========================================

function getSimulationTopicStatistics() {

    const simulations =
        getSimulations();


    const topics = {};


    simulations.forEach(
        simulation => {

            simulation.answers.forEach(
                answer => {

                    const topic =
                        answer.topic ||
                        "general";


                    if (!topics[topic]) {

                        topics[topic] = {

                            topic,

                            total: 0,

                            correct: 0,

                            incorrect: 0,

                            omitted: 0,

                            accuracy: 0

                        };

                    }


                    const current =
                        topics[topic];


                    current.total++;


                    if (!answer.answered) {

                        current.omitted++;

                    } else if (
                        answer.correct
                    ) {

                        current.correct++;

                    } else {

                        current.incorrect++;

                    }

                }
            );

        }
    );


    Object.values(
        topics
    ).forEach(
        topic => {

            topic.accuracy =
                topic.total > 0
                    ? Math.round(
                        (
                            topic.correct /
                            topic.total
                        ) * 100
                    )
                    : 0;

        }
    );


    return Object.values(
        topics
    );

}

// =========================================
// SIMULACROS — ESTADÍSTICAS POR SUBTEMA
// =========================================

function getSimulationSubtopicStatistics() {

    const simulations =
        getSimulations();


    const subtopics = {};


    simulations.forEach(
        simulation => {

            simulation.answers.forEach(
                answer => {

                    const question =
                        questionBank.find(
                            item =>
                                item.id ===
                                answer.questionId
                        );


                    if (
                        !question ||
                        !question.subtopic
                    ) {
                        return;
                    }


                    const key =
                        `${question.topic}::${question.subtopic}`;


                    if (!subtopics[key]) {

                        subtopics[key] = {

                            topic:
                                question.topic,

                            subtopic:
                                question.subtopic,

                            total: 0,

                            correct: 0,

                            incorrect: 0,

                            omitted: 0,

                            accuracy: 0

                        };

                    }


                    const current =
                        subtopics[key];


                    current.total++;


                    if (!answer.answered) {

                        current.omitted++;

                    } else if (
                        answer.correct
                    ) {

                        current.correct++;

                    } else {

                        current.incorrect++;

                    }

                }
            );

        }
    );


    Object.values(
        subtopics
    ).forEach(
        subtopic => {

            subtopic.accuracy =
                subtopic.total > 0
                    ? Math.round(
                        (
                            subtopic.correct /
                            subtopic.total
                        ) * 100
                    )
                    : 0;

        }
    );


    return Object.values(
        subtopics
    );

}

// =========================================
// GENERAR ID
// =========================================

function generateId() {

    return (
        Date.now().toString(36) +
        Math.random()
            .toString(36)
            .substring(2, 8)
    );

 }


    // =========================================
    // ÚLTIMAS PRÁCTICAS
    // =========================================

    function getRecentPractices(
        limit = 5
    ) {

        const practices =
            getPractices();


        return practices
            .slice()
            .reverse()
            .slice(0, limit);

    }


    // =========================================
    // ESTADÍSTICAS GENERALES
    // =========================================

    function getStatistics() {

        const data =
            getData();


        const stats =
            data.statistics;


        const accuracy =
            stats.totalQuestions > 0
                ? Math.round(
                    (
                        stats.totalCorrect /
                        stats.totalQuestions
                    ) * 100
                )
                : 0;


        return {

            ...stats,

            accuracy

        };

    }


    // =========================================
    // ERRORES POR PREGUNTA
    // =========================================

    function getQuestionErrors() {

        const practices =
            getPractices();


        const errors = {};


        practices.forEach(
            practice => {

                practice.answers.forEach(
                    answer => {

                        if (!answer.correct) {

                            errors[
                                answer.questionId
                            ] =
                                (
                                    errors[
                                        answer.questionId
                                    ] || 0
                                ) + 1;

                        }

                    }
                );

            }
        );


        return errors;

    }


    // =========================================
    // PREGUNTAS CON MÁS ERRORES
    // =========================================

    function getMostMissedQuestions(
        limit = 10
    ) {

        const errors =
            getQuestionErrors();


        return Object.entries(errors)

            .map(
                ([questionId, count]) => ({

                    questionId:
                        Number(questionId),

                    errors:
                        count

                })
            )

            .sort(
                (a, b) =>
                    b.errors - a.errors
            )

            .slice(
                0,
                limit
            );

    }


    // =========================================
    // GENERAR ID
    // =========================================

    function generateId() {

        return (
            Date.now().toString(36) +
            Math.random()
                .toString(36)
                .substring(2, 8)
        );

    }


    // =========================================
    // BORRAR DATOS
    // Solo lo usaremos durante desarrollo.
    // =========================================

    function clearAllData() {

        localStorage.removeItem(
            STORAGE_KEY
        );

        console.log(
            "Datos del simulador eliminados."
        );

    }


    // =========================================
// ESTADÍSTICAS POR TEMA
// =========================================

function getTopicStatistics() {

    const practices =
        getPractices();


    const topics = {};


    practices.forEach(practice => {

        practice.answers.forEach(answer => {

            const question =
                questionBank.find(
                    item =>
                        item.id ===
                        answer.questionId
                );


            if (!question) {
                return;
            }


            if (!topics[question.topic]) {

                topics[question.topic] = {
                    topic: question.topic,
                    total: 0,
                    correct: 0,
                    incorrect: 0,
                    accuracy: 0
                };

            }


            topics[question.topic].total++;


            if (answer.correct) {

                topics[question.topic].correct++;

            } else {

                topics[question.topic].incorrect++;

            }

        });

    });


    Object.values(topics).forEach(
        topic => {

            topic.accuracy =
                topic.total > 0
                    ? Math.round(
                        (
                            topic.correct /
                            topic.total
                        ) * 100
                    )
                    : 0;

        }
    );


    return Object.values(topics);

 }

 // =========================================
// ESTADÍSTICAS POR SUBTEMA
// =========================================

function getSubtopicStatistics() {

    const practices =
        getPractices();


    const subtopics = {};


    practices.forEach(
        practice => {

            practice.answers.forEach(
                answer => {

                    const question =
                        questionBank.find(
                            item =>
                                item.id ===
                                answer.questionId
                        );


                    if (
                        !question ||
                        !question.subtopic
                    ) {
                        return;
                    }


                    const key =
                        `${question.topic}::${question.subtopic}`;


                    if (!subtopics[key]) {

                        subtopics[key] = {

                            topic:
                                question.topic,

                            subtopic:
                                question.subtopic,

                            total: 0,

                            correct: 0,

                            incorrect: 0,

                            accuracy: 0

                        };

                    }


                    subtopics[key].total++;


                    if (answer.correct) {

                        subtopics[key].correct++;

                    } else {

                        subtopics[key].incorrect++;

                    }

                }
            );

        }
    );


    Object.values(
        subtopics
    ).forEach(
        subtopic => {

            subtopic.accuracy =
                subtopic.total > 0
                    ? Math.round(
                        (
                            subtopic.correct /
                            subtopic.total
                        ) * 100
                    )
                    : 0;

        }
    );


    return Object.values(
        subtopics
    );

 }

    // =========================================
    // API PÚBLICA
    // =========================================

    return {

    // PRÁCTICAS

    savePractice,

    getPractices,

    getRecentPractices,

    getStatistics,

    getTopicStatistics,

    getSubtopicStatistics,

    getQuestionErrors,

    getMostMissedQuestions,


    // SIMULACROS

    saveSimulation,

    getSimulations,

    getRecentSimulations,

    getSimulationStatistics,

    getSimulationTopicStatistics,

    getSimulationSubtopicStatistics,


    // DESARROLLO

    clearAllData

};

})();