// =============================================
// MOTOR DEL SIMULACRO
// =============================================

const SimulationEngine = (() => {

    const SIMULATION_SIZE = 100;

   let session = {
    questions: [],
    currentIndex: 0,
    answers: {},
    marked: new Set(),
    startedAt: null,
    finished: false,
    result: null
   };

    // =========================================
    // ELEMENTOS DEL DOM
    // =========================================

    function getElements() {

        return {

            simulationScreen:
                document.getElementById(
                    "simulationScreen"
                ),

            simulationQuestionCounter:
                document.getElementById(
                    "simulationQuestionCounter"
                ),

            simulationQuestionTopic:
                document.getElementById(
                    "simulationQuestionTopic"
                ),

            simulationQuestionText:
                document.getElementById(
                    "simulationQuestionText"
                ),

            simulationAnswersGrid:
                document.getElementById(
                    "simulationAnswersGrid"
                ),

            simulationMarkButton:
                document.getElementById(
                    "simulationMarkButton"
                ),

            simulationMarkText:
                document.getElementById(
                    "simulationMarkText"
                ),

            simulationPreviousButton:
                document.getElementById(
                    "simulationPreviousButton"
                ),

            simulationNextButton:
                document.getElementById(
                    "simulationNextButton"
                ),

            simulationQuestionNavigator:
                document.getElementById(
                    "simulationQuestionNavigator"
                ),

            simulationAnsweredCount:
                document.getElementById(
                    "simulationAnsweredCount"
                ),

            simulationTotalHeader:
                document.getElementById(
                    "simulationTotalHeader"
                ),

            simulationAnsweredSummary:
                document.getElementById(
                    "simulationAnsweredSummary"
                ),

            simulationPendingSummary:
                document.getElementById(
                    "simulationPendingSummary"
                ),

            simulationMarkedSummary:
                document.getElementById(
                    "simulationMarkedSummary"
                ),

            simulationProgressBar:
                document.getElementById(
                    "simulationProgressBar"
                ),

            openSubmitSimulationButton:
                document.getElementById(
                    "openSubmitSimulationButton"
                ),

            simulationSubmitModal:
                document.getElementById(
                    "simulationSubmitModal"
                ),

            modalAnsweredCount:
                document.getElementById(
                    "modalAnsweredCount"
                ),

            modalPendingCount:
                document.getElementById(
                    "modalPendingCount"
                ),

            modalMarkedCount:
                document.getElementById(
                    "modalMarkedCount"
                ),

            simulationPendingWarning:
                document.getElementById(
                    "simulationPendingWarning"
                ),

            continueSimulationButton:
                document.getElementById(
                    "continueSimulationButton"
                ),

            confirmSubmitSimulationButton:
                document.getElementById(
                    "confirmSubmitSimulationButton"
                ),

            simulationExitButton:
                document.getElementById(
                    "simulationExitButton"
                )

        };

    }


    // =========================================
    // BARAJAR ARRAY
    // =========================================

    function shuffle(array) {

        const copy = [...array];

        for (
            let i = copy.length - 1;
            i > 0;
            i--
        ) {

            const j =
                Math.floor(
                    Math.random() * (i + 1)
                );

            [
                copy[i],
                copy[j]
            ] = [
                copy[j],
                copy[i]
            ];

        }

        return copy;

    }


    // =========================================
    // INICIAR SIMULACRO
    // =========================================

    function start() {

        if (
            typeof questionBank === "undefined" ||
            !Array.isArray(questionBank) ||
            questionBank.length === 0
        ) {

            console.error(
                "No hay preguntas disponibles."
            );

            return;

        }


        const availableQuestions =
            shuffle(questionBank);


        const amount =
            Math.min(
                SIMULATION_SIZE,
                availableQuestions.length
            );


        session = {

    questions:
        availableQuestions.slice(
            0,
            amount
        ),

    currentIndex: 0,

    answers: {},

    marked: new Set(),

    startedAt:
        new Date().toISOString(),

    finished: false,

    result: null

   };


        createNavigator();

        attachEvents();

        renderQuestion();

        updateStatus();

    }


    // =========================================
    // MOSTRAR PREGUNTA
    // =========================================

    function renderQuestion() {

        const elements =
            getElements();


        const question =
            session.questions[
                session.currentIndex
            ];


        if (!question) {
            return;
        }


        const total =
            session.questions.length;


        elements
            .simulationQuestionCounter
            .textContent =
                `Pregunta ${
                    session.currentIndex + 1
                } de ${total}`;


        elements
            .simulationQuestionTopic
            .textContent =
                formatTopic(
                    question.topic
                );


        elements
            .simulationQuestionText
            .textContent =
                question.question;


        renderAnswers(question);

        updateMarkButton();

        updateNavigationButtons();

        updateNavigator();

        updateStatus();

    }


    // =========================================
    // MOSTRAR RESPUESTAS
    // =========================================

    function renderAnswers(question) {

        const elements =
            getElements();


        const container =
            elements.simulationAnswersGrid;


        container.innerHTML = "";


        const letters =
            ["A", "B", "C", "D", "E", "F"];


        question.options.forEach(
            (option, index) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "simulation-answer-option";


                const selectedAnswer =
                    session.answers[
                        question.id
                    ];


                if (
                    selectedAnswer === index
                ) {

                    button.classList.add(
                        "selected"
                    );

                }


                button.innerHTML = `

                    <span
                        class="simulation-answer-letter"
                    >
                        ${letters[index]}
                    </span>

                    <span
                        class="simulation-answer-text"
                    ></span>

                `;


                button.querySelector(
                    ".simulation-answer-text"
                ).textContent =
                    option;


                button.addEventListener(
                    "click",
                    () => {

                        selectAnswer(
                            question.id,
                            index
                        );

                    }
                );


                container.appendChild(
                    button
                );

            }
        );

    }


    // =========================================
    // SELECCIONAR RESPUESTA
    // =========================================

    function selectAnswer(
        questionId,
        answerIndex
    ) {

        if (session.finished) {
            return;
        }


        session.answers[
            questionId
        ] = answerIndex;


        renderQuestion();

    }


    // =========================================
    // ANTERIOR
    // =========================================

    function previousQuestion() {

        if (
            session.currentIndex <= 0
        ) {
            return;
        }


        session.currentIndex--;

        renderQuestion();

        scrollToQuestion();

    }


    // =========================================
    // SIGUIENTE
    // =========================================

    function nextQuestion() {

        if (
            session.currentIndex >=
            session.questions.length - 1
        ) {
            return;
        }


        session.currentIndex++;

        renderQuestion();

        scrollToQuestion();

    }


    // =========================================
    // IR A PREGUNTA
    // =========================================

    function goToQuestion(index) {

        if (
            index < 0 ||
            index >=
            session.questions.length
        ) {
            return;
        }


        session.currentIndex =
            index;


        renderQuestion();

        scrollToQuestion();

    }


    // =========================================
    // MARCAR PREGUNTA
    // =========================================

    function toggleMarked() {

        const question =
            session.questions[
                session.currentIndex
            ];


        if (!question) {
            return;
        }


        if (
            session.marked.has(
                question.id
            )
        ) {

            session.marked.delete(
                question.id
            );

        } else {

            session.marked.add(
                question.id
            );

        }


        updateMarkButton();

        updateNavigator();

        updateStatus();

    }


    // =========================================
    // BOTÓN MARCAR
    // =========================================

    function updateMarkButton() {

        const elements =
            getElements();


        const question =
            session.questions[
                session.currentIndex
            ];


        const isMarked =
            session.marked.has(
                question.id
            );


        elements
            .simulationMarkButton
            .classList.toggle(
                "marked",
                isMarked
            );


        elements
            .simulationMarkText
            .textContent =
                isMarked
                    ? "Marcada para revisar"
                    : "Marcar para revisar";

    }


    // =========================================
    // CREAR NAVEGADOR
    // =========================================

    function createNavigator() {

        const elements =
            getElements();


        const navigator =
            elements
                .simulationQuestionNavigator;


        navigator.innerHTML = "";


        session.questions.forEach(
            (_, index) => {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";


                button.className =
                    "simulation-question-number";


                button.textContent =
                    index + 1;


                button.dataset.index =
                    index;


                button.addEventListener(
                    "click",
                    () => {

                        goToQuestion(index);

                    }
                );


                navigator.appendChild(
                    button
                );

            }
        );

    }


    // =========================================
    // ACTUALIZAR NAVEGADOR
    // =========================================

    function updateNavigator() {

        const elements =
            getElements();


        const buttons =
            elements
                .simulationQuestionNavigator
                .querySelectorAll(
                    ".simulation-question-number"
                );


        buttons.forEach(
            (button, index) => {

                const question =
                    session.questions[index];


                const answered =
                    Object.prototype
                        .hasOwnProperty.call(
                            session.answers,
                            question.id
                        );


                const marked =
                    session.marked.has(
                        question.id
                    );


                button.classList.remove(
                    "current",
                    "answered",
                    "marked"
                );


                if (answered) {

                    button.classList.add(
                        "answered"
                    );

                }


                if (marked) {

                    button.classList.add(
                        "marked"
                    );

                }


                if (
                    index ===
                    session.currentIndex
                ) {

                    button.classList.add(
                        "current"
                    );

                }

            }
        );

    }


    // =========================================
    // CONTADORES
    // =========================================

    function getCounts() {

        const answered =
            Object.keys(
                session.answers
            ).length;


        const total =
            session.questions.length;


        const pending =
            total - answered;


        const marked =
            session.marked.size;


        return {
            answered,
            pending,
            marked,
            total
        };

    }


    function updateStatus() {

        const elements =
            getElements();


        const {
            answered,
            pending,
            marked,
            total
        } = getCounts();


        elements
            .simulationAnsweredCount
            .textContent =
                answered;


        elements
            .simulationTotalHeader
            .textContent =
                `/ ${total} respondidas`;


        elements
            .simulationAnsweredSummary
            .textContent =
                answered;


        elements
            .simulationPendingSummary
            .textContent =
                pending;


        elements
            .simulationMarkedSummary
            .textContent =
                marked;


        const progress =
            total > 0
                ? (
                    answered /
                    total
                ) * 100
                : 0;


        elements
            .simulationProgressBar
            .style.width =
                `${progress}%`;

    }


    // =========================================
    // BOTONES ANTERIOR / SIGUIENTE
    // =========================================

    function updateNavigationButtons() {

        const elements =
            getElements();


        elements
            .simulationPreviousButton
            .disabled =
                session.currentIndex === 0;


        const isLastQuestion =
            session.currentIndex ===
            session.questions.length - 1;


        elements
            .simulationNextButton
            .disabled =
                isLastQuestion;

    }


    // =========================================
    // ABRIR MODAL DE ENTREGA
    // =========================================

    function openSubmitModal() {

        const elements =
            getElements();


        const {
            answered,
            pending,
            marked
        } = getCounts();


        elements
            .modalAnsweredCount
            .textContent =
                answered;


        elements
            .modalPendingCount
            .textContent =
                pending;


        elements
            .modalMarkedCount
            .textContent =
                marked;


        elements
            .simulationPendingWarning
            .classList.toggle(
                "hidden",
                pending === 0
            );


        elements
            .simulationSubmitModal
            .classList.remove(
                "hidden"
            );

    }


    // =========================================
    // CERRAR MODAL
    // =========================================

    function closeSubmitModal() {

        getElements()
            .simulationSubmitModal
            .classList.add(
                "hidden"
            );

    }


// =========================================
// OBTENER RESPUESTA CORRECTA
// =========================================

function getCorrectAnswer(question) {

    if (
        Number.isInteger(
            question.correctAnswer
        )
    ) {
        return question.correctAnswer;
    }


    if (
        Number.isInteger(
            question.correct
        )
    ) {
        return question.correct;
    }


    if (
        Number.isInteger(
            question.answer
        )
    ) {
        return question.answer;
    }


    return null;

 }

 // =========================================
// CALCULAR RESULTADO
// =========================================

function calculateResult() {

    let correct = 0;
    let incorrect = 0;
    let omitted = 0;


    const review =
        session.questions.map(
            question => {

                const answered =
                    Object.prototype
                        .hasOwnProperty.call(
                            session.answers,
                            question.id
                        );


                const selectedAnswer =
                    answered
                        ? session.answers[
                            question.id
                        ]
                        : null;


                const correctAnswer =
                    getCorrectAnswer(
                        question
                    );


                const isCorrect =
                    answered &&
                    selectedAnswer ===
                        correctAnswer;


                if (!answered) {

                    omitted++;

                } else if (isCorrect) {

                    correct++;

                } else {

                    incorrect++;

                }


                return {

                    questionId:
                        question.id,

                    topic:
                        question.topic,

                    selectedAnswer,

                    correctAnswer,

                    answered,

                    correct:
                        isCorrect

                };

            }
        );


    const total =
        session.questions.length;


    const percentage =
        total > 0
            ? Math.round(
                (
                    correct /
                    total
                ) * 100
            )
            : 0;


    return {

        total,

        correct,

        incorrect,

        omitted,

        percentage,

        review

    };

 }

 // =========================================
// RESULTADO POR ÁREA
// =========================================

function calculateAreaResults(
    review
) {

    const areas = {};


    review.forEach(item => {

        const topic =
            item.topic ||
            "general";


        if (!areas[topic]) {

            areas[topic] = {

                topic,

                total: 0,

                correct: 0,

                incorrect: 0,

                omitted: 0,

                percentage: 0

            };

        }


        const area =
            areas[topic];


        area.total++;


        if (!item.answered) {

            area.omitted++;

        } else if (item.correct) {

            area.correct++;

        } else {

            area.incorrect++;

        }

    });


    Object.values(
        areas
    ).forEach(area => {

        area.percentage =
            area.total > 0
                ? Math.round(
                    (
                        area.correct /
                        area.total
                    ) * 100
                )
                : 0;

    });


    return Object.values(
        areas
    );

 }


// =========================================
// ABRIR REVISIÓN
// =========================================

function openReview() {

    if (
        !session.result ||
        !session.result.review
    ) {
        return;
    }


    const resultsScreen =
        document.getElementById(
            "simulationResultsScreen"
        );


    const reviewScreen =
        document.getElementById(
            "simulationReviewScreen"
        );


    resultsScreen.classList.add(
        "hidden"
    );


    reviewScreen.classList.remove(
        "hidden"
    );


    reviewScreen.classList.remove(
        "entering"
    );


    void reviewScreen.offsetWidth;


    reviewScreen.classList.add(
        "entering"
    );


    renderReview("all");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// =========================================
// RENDERIZAR REVISIÓN
// =========================================

function renderReview(
    filter = "all"
) {

    const result =
        session.result;


    if (!result) {
        return;
    }


    document.getElementById(
        "reviewCorrectCount"
    ).textContent =
        result.correct;


    document.getElementById(
        "reviewIncorrectCount"
    ).textContent =
        result.incorrect;


    document.getElementById(
        "reviewOmittedCount"
    ).textContent =
        result.omitted;


    const container =
        document.getElementById(
            "simulationReviewList"
        );


    const empty =
        document.getElementById(
            "simulationReviewEmpty"
        );


    container.innerHTML = "";


    let visibleQuestions = 0;


    session.questions.forEach(
        (question, index) => {

            const reviewItem =
                result.review.find(
                    item =>
                        item.questionId ===
                        question.id
                );


            if (!reviewItem) {
                return;
            }


            let status;


            if (!reviewItem.answered) {

                status = "omitted";

            } else if (
                reviewItem.correct
            ) {

                status = "correct";

            } else {

                status = "incorrect";

            }


            if (
                filter !== "all" &&
                filter !== status
            ) {
                return;
            }


            visibleQuestions++;


            const card =
                createReviewQuestion(
                    question,
                    reviewItem,
                    index,
                    status
                );


            container.appendChild(
                card
            );

        }
    );


    empty.classList.toggle(
        "hidden",
        visibleQuestions !== 0
    );

 }

 // =========================================
// CREAR PREGUNTA DE REVISIÓN
// =========================================

function createReviewQuestion(
    question,
    reviewItem,
    index,
    status
) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "simulation-review-question";


    card.dataset.status =
        status;


    const statusData = {

        correct: {
            icon: "✓",
            text: "Correcta"
        },

        incorrect: {
            icon: "×",
            text: "Incorrecta"
        },

        omitted: {
            icon: "—",
            text: "Sin responder"
        }

    };


    const currentStatus =
        statusData[status];


    const header =
        document.createElement(
            "div"
        );


    header.className =
        "simulation-review-question-header";


    header.innerHTML = `

        <div
            class="simulation-review-question-number"
        >

            Pregunta ${index + 1}

            <span
                class="simulation-review-topic"
            >
                ${formatTopic(question.topic)}
            </span>

        </div>


        <span
            class="simulation-review-status ${status}"
        >
            ${currentStatus.icon}
            ${currentStatus.text}
        </span>

    `;


    card.appendChild(
        header
    );


    const body =
        document.createElement(
            "div"
        );


    body.className =
        "simulation-review-question-body";


    const title =
        document.createElement(
            "h3"
        );


    title.textContent =
        question.question;


    body.appendChild(
        title
    );


    const options =
        document.createElement(
            "div"
        );


    options.className =
        "simulation-review-options";


    const letters =
        ["A", "B", "C", "D", "E", "F"];


    question.options.forEach(
        (option, optionIndex) => {

            const optionElement =
                document.createElement(
                    "div"
                );


            optionElement.className =
                "simulation-review-option";


            const isCorrectAnswer =
                optionIndex ===
                reviewItem.correctAnswer;


            const isSelected =
                reviewItem.answered &&
                optionIndex ===
                    reviewItem.selectedAnswer;


            if (isCorrectAnswer) {

                optionElement.classList.add(
                    "correct-answer"
                );

            }


            if (
                isSelected &&
                !isCorrectAnswer
            ) {

                optionElement.classList.add(
                    "wrong-answer"
                );

            }


            const letter =
                document.createElement(
                    "span"
                );


            letter.className =
                "simulation-review-letter";


            letter.textContent =
                letters[optionIndex];


            const text =
                document.createElement(
                    "span"
                );


            text.className =
                "simulation-review-option-text";


            text.textContent =
                option;


            const badge =
                document.createElement(
                    "span"
                );


            badge.className =
                "simulation-review-option-badge";


            if (
                isCorrectAnswer &&
                isSelected
            ) {

                badge.textContent =
                    "Tu respuesta · Correcta";

            } else if (
                isCorrectAnswer
            ) {

                badge.textContent =
                    "Respuesta correcta";

            } else if (
                isSelected
            ) {

                badge.textContent =
                    "Tu respuesta";

            }


            optionElement.append(
                letter,
                text,
                badge
            );


            options.appendChild(
                optionElement
            );

        }
    );


    body.appendChild(
        options
    );


    // EXPLICACIÓN

    const explanation =
        document.createElement(
            "div"
        );


    explanation.className =
        "simulation-review-explanation";


    const explanationTitle =
        document.createElement(
            "span"
        );


    explanationTitle.textContent =
        "EXPLICACIÓN";


    const explanationText =
        document.createElement(
            "p"
        );


    explanationText.textContent =
        question.explanation ||
        "La explicación de este reactivo se agregará al banco de preguntas.";


    explanation.append(
        explanationTitle,
        explanationText
    );


    body.appendChild(
        explanation
    );


    card.appendChild(
        body
    );


    return card;

 }

 // =========================================
// MOSTRAR RESULTADOS
// =========================================

function renderResults() {

    const result =
        session.result;


    if (!result) {
        return;
    }


    const percentage =
        result.percentage;


    document.getElementById(
        "simulationScorePercentage"
    ).textContent =
        `${percentage}%`;


    document.getElementById(
        "simulationScoreRing"
    ).style.setProperty(
        "--score",
        percentage
    );


    document.getElementById(
        "simulationCorrectCount"
    ).textContent =
        result.correct;


    document.getElementById(
        "simulationIncorrectCount"
    ).textContent =
        result.incorrect;


    document.getElementById(
        "simulationOmittedCount"
    ).textContent =
        result.omitted;


    document.getElementById(
        "simulationResultTotal"
    ).textContent =
        result.total;


    renderPerformanceMessage(
        percentage
    );


    renderAreaResults(
        result.areaResults
    );

 }

 // =========================================
// MENSAJE SEGÚN RESULTADO
// =========================================

function renderPerformanceMessage(
    percentage
) {

    const title =
        document.getElementById(
            "simulationPerformanceTitle"
        );


    const text =
        document.getElementById(
            "simulationPerformanceText"
        );


    const motivationTitle =
        document.getElementById(
            "simulationMotivationTitle"
        );


    const motivationText =
        document.getElementById(
            "simulationMotivationText"
        );


    if (percentage >= 90) {

        title.textContent =
            "Desempeño sobresaliente";

        text.textContent =
            "Mostraste un dominio muy sólido de los contenidos evaluados.";

        motivationTitle.textContent =
            "Excelente trabajo";

        motivationText.textContent =
            "Mantén la constancia y utiliza la revisión para pulir los detalles que todavía puedan mejorar.";

    } else if (percentage >= 80) {

        title.textContent =
            "Muy buen desempeño";

        text.textContent =
            "Tu resultado refleja un buen dominio general, aunque todavía existen oportunidades de mejora.";

        motivationTitle.textContent =
            "Vas construyendo un resultado sólido";

        motivationText.textContent =
            "Revisa los errores y concentra tus próximas prácticas en los temas con menor precisión.";

    } else if (percentage >= 70) {

        title.textContent =
            "Buen avance";

        text.textContent =
            "Tienes una base importante. El análisis por área te ayudará a decidir dónde concentrar el estudio.";

        motivationTitle.textContent =
            "Continúa reforzando";

        motivationText.textContent =
            "Convierte cada error en un tema concreto para repasar antes del siguiente simulacro.";

    } else {

        title.textContent =
            "Hay temas por reforzar";

        text.textContent =
            "Este intento permite identificar contenidos que necesitan más práctica antes del siguiente simulacro.";

        motivationTitle.textContent =
            "Cada intento aporta información";

        motivationText.textContent =
            "Revisa las explicaciones, practica los temas con menor precisión y vuelve a intentarlo cuando estés lista.";

    }

 }

 // =========================================
// MOSTRAR ÁREAS
// =========================================

function renderAreaResults(
    areas
) {

    const container =
        document.getElementById(
            "simulationAreaResults"
        );


    container.innerHTML = "";


    const ordered =
        [...areas].sort(
            (a, b) =>
                b.percentage -
                a.percentage
        );


    ordered.forEach(area => {

        const item =
            document.createElement(
                "div"
            );


        item.className =
            "simulation-area-result";


        item.innerHTML = `

            <div
                class="simulation-area-result-top"
            >

                <span
                    class="simulation-area-result-name"
                >
                    ${formatTopic(area.topic)}
                </span>


                <span
                    class="simulation-area-result-score"
                >

                    ${area.correct}/${area.total}
                    aciertos

                    <strong>
                        ${area.percentage}%
                    </strong>

                </span>

            </div>


            <div
                class="simulation-area-result-track"
            >

                <div
                    class="simulation-area-result-bar"
                    style="width: ${area.percentage}%"
                ></div>

            </div>

        `;


        container.appendChild(
            item
        );

    });

 }

    // =========================================
    // ENTREGA PROVISIONAL
    // =========================================

    function submitSimulation() {

    if (session.finished) {
        return;
    }


    const result =
        calculateResult();


    result.areaResults =
        calculateAreaResults(
            result.review
        );


    result.startedAt =
        session.startedAt;


    result.finishedAt =
        new Date().toISOString();


    session.result =
        result;

        StudyStorage.saveSimulation(
        result
        );


    session.finished =
        true;


    closeSubmitModal();


    const elements =
        getElements();


    elements
        .simulationScreen
        .classList.add(
            "hidden"
        );


    const resultsScreen =
        document.getElementById(
            "simulationResultsScreen"
        );


    resultsScreen.classList.remove(
        "hidden"
    );


    resultsScreen.classList.remove(
        "entering"
    );


    void resultsScreen.offsetWidth;


    resultsScreen.classList.add(
        "entering"
    );


    renderResults();


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

  }


    // =========================================
    // SALIR
    // =========================================

    function exitSimulation() {

        const confirmed =
            window.confirm(
                "¿Seguro que quieres salir del simulacro? El intento actual se perderá."
            );


        if (!confirmed) {
            return;
        }


        session.finished =
            true;


        const elements =
            getElements();


        elements
            .simulationScreen
            .classList.add(
                "hidden"
            );


        const homeScreen =
            document.getElementById(
                "homeScreen"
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


    // =========================================
// REVISIÓN → RESULTADOS
// =========================================

function backToSimulationResults() {

    const reviewScreen =
        document.getElementById(
            "simulationReviewScreen"
        );


    const resultsScreen =
        document.getElementById(
            "simulationResultsScreen"
        );


    reviewScreen.classList.add(
        "hidden"
    );


    resultsScreen.classList.remove(
        "hidden"
    );


    resultsScreen.classList.remove(
        "entering"
    );


    void resultsScreen.offsetWidth;


    resultsScreen.classList.add(
        "entering"
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

    // =========================================
    // EVENTOS
    // =========================================

    let eventsAttached =
        false;


    function attachEvents() {

        if (eventsAttached) {
            return;
        }


        const elements =
            getElements();


        elements
            .simulationPreviousButton
            .addEventListener(
                "click",
                previousQuestion
            );


        elements
            .simulationNextButton
            .addEventListener(
                "click",
                nextQuestion
            );


        elements
            .simulationMarkButton
            .addEventListener(
                "click",
                toggleMarked
            );


        elements
            .openSubmitSimulationButton
            .addEventListener(
                "click",
                openSubmitModal
            );


        elements
            .continueSimulationButton
            .addEventListener(
                "click",
                closeSubmitModal
            );


        elements
            .confirmSubmitSimulationButton
            .addEventListener(
                "click",
                submitSimulation
            );


        elements
            .simulationExitButton
            .addEventListener(
                "click",
                exitSimulation
            );


        const backdrop =
            elements
                .simulationSubmitModal
                .querySelector(
                    ".simulation-modal-backdrop"
                );


        backdrop.addEventListener(
            "click",
            closeSubmitModal
        );
      

        const reviewSimulationButton =
    document.getElementById(
        "reviewSimulationButton"
    );


const backToSimulationResultsButton =
    document.getElementById(
        "backToSimulationResultsButton"
    );


const reviewBackResultsButton =
    document.getElementById(
        "reviewBackResultsButton"
    );

    reviewSimulationButton.addEventListener(
    "click",
    openReview
);


backToSimulationResultsButton.addEventListener(
    "click",
    backToSimulationResults
);


reviewBackResultsButton.addEventListener(
    "click",
    backToSimulationResults
);

        const repeatSimulationButton =
    document.getElementById(
        "repeatSimulationButton"
    );


const simulationResultsHomeButton =
    document.getElementById(
        "simulationResultsHomeButton"
    );


repeatSimulationButton.addEventListener(
    "click",
    () => {

        const resultsScreen =
            document.getElementById(
                "simulationResultsScreen"
            );


        resultsScreen.classList.add(
            "hidden"
        );


        elements
            .simulationScreen
            .classList.remove(
                "hidden"
            );


        start();


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


simulationResultsHomeButton.addEventListener(
    "click",
    () => {

        document.getElementById(
            "simulationResultsScreen"
        ).classList.add(
            "hidden"
        );


        const homeScreen =
            document.getElementById(
                "homeScreen"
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
       
            const reviewFilters =
    document.querySelectorAll(
        ".simulation-review-filter"
    );


reviewFilters.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                reviewFilters.forEach(
                    item => {

                        item.classList.remove(
                            "active"
                        );

                    }
                );


                button.classList.add(
                    "active"
                );


                renderReview(
                    button.dataset.filter
                );

            }
        );

        }
      );
      
        eventsAttached =
            true;

    }


    // =========================================
    // FORMATEAR TEMA
    // =========================================

    function formatTopic(topic) {

        const names = {

            "salud-publica":
                "Salud pública",

            "anatomia-fisiologia":
                "Anatomía y fisiología",

            "biologia-celular":
                "Biología celular",

            "genetica":
                "Genética",

            "microbiologia":
                "Microbiología",

            "bioquimica":
                "Bioquímica",

            "matematicas":
                "Matemáticas",

            "bioestadistica":
                "Bioestadística",

            "psicologia":
                "Psicología",

            "juicio-clinico":
                "Juicio clínico",

            "enfermedades":
                "Enfermedades"

        };


        return names[topic] ||
            "Área general";

    }


    // =========================================
    // SCROLL
    // =========================================

    function scrollToQuestion() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    return {

        start

    };

})();