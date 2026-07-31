// =============================================
// MOTOR DE PRÁCTICA
// =============================================

const ExamEngine = (() => {

    const letters = ["A", "B", "C", "D"];

    let session = {
        questions: [],
        currentIndex: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        answers: [],
        configuration: null,
        answered: false
    };


    // =========================================
    // UTILIDADES
    // =========================================

    function shuffle(array) {

        const copy = [...array];

        for (let i = copy.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [copy[i], copy[j]] =
                [copy[j], copy[i]];
        }

        return copy;
    }


    function formatDifficulty(difficulty) {

        const names = {
            facil: "Fácil",
            medio: "Medio",
            dificil: "Difícil"
        };

        return names[difficulty] || difficulty;
    }


    function formatTopic(topic) {

        const names = {
            "salud-publica":
                "Salud pública",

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

            "matematicas":
                "Matemáticas aplicadas",

            "bioestadistica":
                "Bioestadística",

            "psicologia":
                "Psicología y salud mental",

            "juicio-clinico":
                "Juicio clínico",

            "enfermedades":
                "Enfermedades de importancia médica"
        };

        return names[topic] || topic;
    }


    // =========================================
    // CREAR SESIÓN
    // =========================================

    function startPractice(configuration) {


       let availableQuestions;

// Psicología tiene su propio módulo en questionBank,
// aunque aparezca dentro de Razonamiento en la interfaz.
if (configuration.topic === "psicologia") {

    availableQuestions = questionBank.filter(question =>
        question.module === "psicologia" &&
        question.topic === "psicologia"
    );

} else {

    availableQuestions = questionBank.filter(question =>
        question.module === configuration.module
    );

    if (configuration.topic !== "todos") {
        availableQuestions = availableQuestions.filter(question =>
            question.topic === configuration.topic
        );
    }
}


        if (availableQuestions.length === 0) {

            alert(
                "Todavía no hay preguntas disponibles para este tema."
            );

            return false;
        }


        const shuffledQuestions =
            shuffle(availableQuestions);


        const selectedQuestions =
            shuffledQuestions.slice(
                0,
                configuration.quantity
            );


        session = {

            questions: selectedQuestions,

            currentIndex: 0,

            correctAnswers: 0,

            incorrectAnswers: 0,

            answers: [],

            configuration: {
                ...configuration
            },

            answered: false

        };


        showPracticeScreen();

        renderQuestion();

        return true;
    }


    // =========================================
    // MOSTRAR PANTALLA
    // =========================================

    function showPracticeScreen() {

        const studyScreen =
            document.getElementById("studyScreen");

        const practiceScreen =
            document.getElementById("practiceScreen");

        studyScreen.classList.add("hidden");

        practiceScreen.classList.remove("hidden");
        practiceScreen.classList.add("entering");


        document.getElementById(
            "practiceModuleName"
        ).textContent =
            session.configuration.moduleName;


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // =========================================
    // MOSTRAR PREGUNTA
    // =========================================

    function renderQuestion() {

        session.answered = false;


        const question =
            session.questions[session.currentIndex];


        const total =
            session.questions.length;


        const current =
            session.currentIndex + 1;


        const percentage =
            Math.round(
                (current / total) * 100
            );


        // CONTADOR

        document.getElementById(
            "questionCounter"
        ).textContent =
            `Pregunta ${current} de ${total}`;


        document.getElementById(
            "progressPercentage"
        ).textContent =
            `${percentage}%`;


        document.getElementById(
            "progressBar"
        ).style.width =
            `${percentage}%`;


        // METADATOS

        document.getElementById(
            "questionTopic"
        ).textContent =
            formatTopic(question.topic);


        document.getElementById(
            "questionDifficulty"
        ).textContent =
            formatDifficulty(question.difficulty);


        // PREGUNTA

        document.getElementById(
            "questionText"
        ).textContent =
            question.question;


        // OCULTAR FEEDBACK ANTERIOR

        const feedbackPanel =
            document.getElementById("feedbackPanel");


        feedbackPanel.classList.add("hidden");

        feedbackPanel.classList.remove(
            "incorrect-feedback"
        );


        // GENERAR RESPUESTAS

        renderAnswers(question);


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // =========================================
    // GENERAR RESPUESTAS
    // =========================================

    function renderAnswers(question) {

        const answersGrid =
            document.getElementById("answersGrid");


        answersGrid.innerHTML = "";


        question.options.forEach(
            (option, index) => {

                const button =
                    document.createElement("button");


                button.className =
                    "answer-option";


                button.innerHTML = `

                    <span class="answer-letter">
                        ${letters[index]}
                    </span>

                    <span class="answer-text">
                        ${option}
                    </span>

                `;


                button.addEventListener(
                    "click",
                    () => answerQuestion(index)
                );


                answersGrid.appendChild(button);

            }
        );
    }


    // =========================================
    // RESPONDER
    // =========================================

    function answerQuestion(selectedIndex) {

        if (session.answered) {
            return;
        }


        session.answered = true;


        const question =
            session.questions[session.currentIndex];


        const isCorrect =
            selectedIndex === question.correctAnswer;


        const answerButtons =
            document.querySelectorAll(
                ".answer-option"
            );


        answerButtons.forEach(
            (button, index) => {

                button.disabled = true;


                if (
                    index === question.correctAnswer
                ) {

                    button.classList.add(
                        "correct"
                    );
                }


                if (
                    index === selectedIndex &&
                    !isCorrect
                ) {

                    button.classList.add(
                        "incorrect"
                    );
                }

            }
        );


        if (isCorrect) {

            session.correctAnswers++;

        } else {

            session.incorrectAnswers++;

        }


        session.answers.push({

            questionId:
                question.id,

            selectedAnswer:
                selectedIndex,

            correctAnswer:
                question.correctAnswer,

            correct:
                isCorrect

        });


        showFeedback(
            question,
            isCorrect
        );
    }


    // =========================================
    // RETROALIMENTACIÓN
    // =========================================

    function showFeedback(
        question,
        isCorrect
    ) {

        const feedbackPanel =
            document.getElementById(
                "feedbackPanel"
            );


        const feedbackIcon =
            document.getElementById(
                "feedbackIcon"
            );


        const feedbackLabel =
            document.getElementById(
                "feedbackLabel"
            );


        const feedbackTitle =
            document.getElementById(
                "feedbackTitle"
            );


        if (isCorrect) {

            feedbackPanel.classList.remove(
                "incorrect-feedback"
            );

            feedbackIcon.textContent =
                "✓";

            feedbackLabel.textContent =
                "¡CORRECTO!";

            feedbackTitle.textContent =
                getPositiveMessage();

        } else {

            feedbackPanel.classList.add(
                "incorrect-feedback"
            );

            feedbackIcon.textContent =
                "×";

            feedbackLabel.textContent =
                "RESPUESTA INCORRECTA";

            feedbackTitle.textContent =
                "Esta era la respuesta correcta";

        }


        const correctIndex =
            question.correctAnswer;


        document.getElementById(
            "correctAnswerText"
        ).textContent =
            `${letters[correctIndex]} · ${question.options[correctIndex]}`;


        document.getElementById(
            "explanationText"
        ).textContent =
            question.explanation;


        document.getElementById(
            "keyConceptText"
        ).textContent =
            question.keyConcept;


        const nextButton =
            document.getElementById(
                "nextQuestionButton"
            );


        const isLastQuestion =
            session.currentIndex ===
            session.questions.length - 1;


        nextButton.innerHTML =
            isLastQuestion
                ? `Ver resultados <span>→</span>`
                : `Siguiente pregunta <span>→</span>`;


        feedbackPanel.classList.remove(
            "hidden"
        );


        setTimeout(() => {

            feedbackPanel.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 150);
    }


    // =========================================
    // MENSAJES DE ACIERTO
    // =========================================

    function getPositiveMessage() {

        const messages = [
            "¡Muy bien!",
            "¡Excelente!",
            "¡Eso es!",
            "¡Gran trabajo!",
            "¡Respuesta correcta!"
        ];


        return messages[
            Math.floor(
                Math.random() *
                messages.length
            )
        ];
    }


    // =========================================
    // SIGUIENTE
    // =========================================

    function nextQuestion() {

        if (!session.answered) {
            return;
        }


        const isLastQuestion =
            session.currentIndex ===
            session.questions.length - 1;


        if (isLastQuestion) {

            finishPractice();

            return;
        }


        session.currentIndex++;

        renderQuestion();
    }


    // =========================================
    // FINALIZAR
    // =========================================

    function finishPractice() {

    const total =
        session.questions.length;


    const percentage =
        Math.round(
            (
                session.correctAnswers /
                total
            ) * 100
        );


    const results = {

        total,

        correct:
            session.correctAnswers,

        incorrect:
            session.incorrectAnswers,

        percentage,

        answers:
            [...session.answers],

        questions:
            [...session.questions],

        configuration:
            {...session.configuration}

    };

  StudyStorage.savePractice(
    results
  );
    showResults(results);
  }

  // =========================================
// MOSTRAR RESULTADOS
// =========================================

function showResults(results) {

    const practiceScreen =
        document.getElementById(
            "practiceScreen"
        );


    const resultsScreen =
        document.getElementById(
            "resultsScreen"
        );


    practiceScreen.classList.add("hidden");

    resultsScreen.classList.remove("hidden");
    resultsScreen.classList.add("entering");


    // RESULTADO GENERAL

    document.getElementById(
        "resultPercentage"
    ).textContent =
        `${results.percentage}%`;


    document.getElementById(
        "correctResult"
    ).textContent =
        results.correct;


    document.getElementById(
        "incorrectResult"
    ).textContent =
        results.incorrect;


    document.getElementById(
        "totalResult"
    ).textContent =
        results.total;


    const scoreCircle =
        document.getElementById(
            "scoreCircle"
        );


    scoreCircle.style.setProperty(
        "--score",
        results.percentage
    );


    // MENSAJES

    setResultMessage(
        results.percentage
    );


    // RESULTADO POR TEMA

    renderTopicResults(
        results
    );


    // RECOMENDACIÓN

    renderRecommendation(
        results
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =========================================
// MENSAJE SEGÚN RESULTADO
// =========================================

function setResultMessage(percentage) {

    const mainTitle =
        document.getElementById(
            "resultsMainTitle"
        );


    const mainMessage =
        document.getElementById(
            "resultsMainMessage"
        );


    const description =
        document.getElementById(
            "scoreDescription"
        );


    const scoreMessage =
        document.getElementById(
            "scoreMessage"
        );


    if (percentage >= 90) {

        mainTitle.textContent =
            "¡Resultado excelente!";

        mainMessage.textContent =
            "Demostraste un dominio muy sólido de los temas de esta práctica.";

        description.textContent =
            "Dominio sobresaliente";

        scoreMessage.textContent =
            "Tu nivel de aciertos es muy alto. Mantén el repaso para consolidar lo aprendido.";

        return;
    }


    if (percentage >= 80) {

        mainTitle.textContent =
            "¡Muy buen trabajo!";

        mainMessage.textContent =
            "Tienes un buen dominio y estás construyendo una base sólida.";

        description.textContent =
            "Muy buen desempeño";

        scoreMessage.textContent =
            "Hay pocos conceptos por reforzar. Revisar tus errores puede ayudarte a cerrar esas brechas.";

        return;
    }


    if (percentage >= 70) {

        mainTitle.textContent =
            "¡Buen progreso!";

        mainMessage.textContent =
            "Ya dominas una parte importante del contenido y puedes seguir fortaleciendo algunos temas.";

        description.textContent =
            "Buen desempeño";

        scoreMessage.textContent =
            "Usa tus errores para identificar los conceptos que necesitan un repaso adicional.";

        return;
    }


    if (percentage >= 60) {

        mainTitle.textContent =
            "Sigamos construyendo";

        mainMessage.textContent =
            "La práctica ya está mostrando qué conceptos necesitan mayor atención.";

        description.textContent =
            "En proceso de consolidación";

        scoreMessage.textContent =
            "Conviene repasar las áreas con menor porcentaje y volver a intentarlo después.";

        return;
    }


    mainTitle.textContent =
        "Cada intento cuenta";

    mainMessage.textContent =
        "Este resultado sirve para detectar exactamente qué contenidos conviene reforzar.";

    description.textContent =
        "Hay temas por reforzar";

    scoreMessage.textContent =
        "Revisa las explicaciones de tus errores y practica nuevamente esos conceptos antes de avanzar.";
}


// =========================================
// RESULTADOS POR TEMA
// =========================================

function renderTopicResults(results) {

    const container =
        document.getElementById(
            "topicResultsList"
        );


    container.innerHTML = "";


    const topicStats = {};


    results.questions.forEach(
        question => {

            if (!topicStats[question.topic]) {

                topicStats[question.topic] = {
                    total: 0,
                    correct: 0
                };

            }


            topicStats[
                question.topic
            ].total++;

        }
    );


    results.answers.forEach(
        answer => {

            const question =
                results.questions.find(
                    item =>
                        item.id ===
                        answer.questionId
                );


            if (
                question &&
                answer.correct
            ) {

                topicStats[
                    question.topic
                ].correct++;

            }

        }
    );


    Object.entries(
        topicStats
    ).forEach(
        ([topic, stats]) => {

            const percentage =
                Math.round(
                    (
                        stats.correct /
                        stats.total
                    ) * 100
                );


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "topic-result";


            item.innerHTML = `

                <div class="topic-result-top">

                    <span class="topic-result-name">
                        ${formatTopic(topic)}
                    </span>

                    <span class="topic-result-score">
                        ${stats.correct}/${stats.total}
                        ·
                        ${percentage}%
                    </span>

                </div>


                <div class="topic-progress-track">

                    <div
                        class="topic-progress-bar"
                        style="width: ${percentage}%"
                    ></div>

                </div>

            `;


            container.appendChild(
                item
            );

        }
    );
}


// =========================================
// RECOMENDACIÓN PERSONALIZADA
// =========================================

function renderRecommendation(results) {

    const title =
        document.getElementById(
            "recommendationTitle"
        );


    const text =
        document.getElementById(
            "recommendationText"
        );


    const incorrectAnswers =
        results.answers.filter(
            answer => !answer.correct
        );


    if (
        incorrectAnswers.length === 0
    ) {

        title.textContent =
            "Dominaste esta práctica";

        text.textContent =
            "No tuviste errores en esta sesión. Puedes continuar con otro tema o aumentar la variedad de preguntas para seguir comprobando tu dominio.";

        return;
    }


    const errorsByTopic = {};


    incorrectAnswers.forEach(
        answer => {

            const question =
                results.questions.find(
                    item =>
                        item.id ===
                        answer.questionId
                );


            if (!question) {
                return;
            }


            errorsByTopic[
                question.topic
            ] =
                (
                    errorsByTopic[
                        question.topic
                    ] || 0
                ) + 1;

        }
    );


    const weakestTopic =
        Object.entries(
            errorsByTopic
        ).sort(
            (a, b) =>
                b[1] - a[1]
        )[0][0];


    title.textContent =
        `Refuerza ${formatTopic(weakestTopic)}`;


    text.textContent =
        `Fue el área en la que acumulaste más errores durante esta sesión. Revisa las explicaciones y realiza otra práctica enfocada en este tema.`;
 }

    // =========================================
    // SALIR
    // =========================================

    function exitPractice() {

        const practiceScreen =
            document.getElementById(
                "practiceScreen"
            );


        const studyScreen =
            document.getElementById(
                "studyScreen"
            );


        practiceScreen.classList.add(
            "hidden"
        );


        studyScreen.classList.remove(
            "hidden"
        );


        studyScreen.classList.add(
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

document.addEventListener("DOMContentLoaded", () => {

    const nextButton =
        document.getElementById("nextQuestionButton");

    const exitButton =
        document.getElementById("exitPracticeButton");

    const reviewErrorsButton =
        document.getElementById("reviewErrorsButton");

    const repeatPracticeButton =
        document.getElementById("repeatPracticeButton");

    const resultsHomeButton =
        document.getElementById("resultsHomeButton");


    // SIGUIENTE PREGUNTA

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            nextQuestion
        );

    }


    // SALIR DE LA PRÁCTICA

    if (exitButton) {

        exitButton.addEventListener(
            "click",
            () => {

                const confirmExit =
                    confirm(
                        "¿Quieres salir de esta práctica? El progreso de esta sesión se perderá."
                    );

                if (confirmExit) {
                    exitPractice();
                }

            }
        );

    }


    // REVISAR ERRORES

    if (reviewErrorsButton) {

        reviewErrorsButton.addEventListener(
            "click",
            reviewErrors
        );

    }


    // REPETIR PRÁCTICA

    if (repeatPracticeButton) {

        repeatPracticeButton.addEventListener(
            "click",
            repeatPractice
        );

    }


    // VOLVER AL INICIO

    if (resultsHomeButton) {

        resultsHomeButton.addEventListener(
            "click",
            goHomeFromResults
        );

    }

 });

 // =========================================
// REVISAR ERRORES
// =========================================

function reviewErrors() {

    const incorrectIds =
        session.answers
            .filter(answer => !answer.correct)
            .map(answer => answer.questionId);


    if (incorrectIds.length === 0) {

        alert(
            "¡No tienes errores que revisar en esta práctica!"
        );

        return;

    }


    const errorQuestions =
        session.questions.filter(
            question =>
                incorrectIds.includes(question.id)
        );


    session = {

        questions: shuffle(errorQuestions),

        currentIndex: 0,

        correctAnswers: 0,

        incorrectAnswers: 0,

        answers: [],

        configuration: {
            ...session.configuration
        },

        answered: false

    };


    const resultsScreen =
        document.getElementById("resultsScreen");


    resultsScreen.classList.add("hidden");


    showPracticeScreen();

    renderQuestion();

}


// =========================================
// PRACTICAR OTRA VEZ
// =========================================

function repeatPractice() {

    const configuration = {
        ...session.configuration
    };


    const resultsScreen =
        document.getElementById("resultsScreen");


    resultsScreen.classList.add("hidden");


    startPractice(configuration);

}


// =========================================
// VOLVER AL INICIO DESDE RESULTADOS
// =========================================

function goHomeFromResults() {

    const resultsScreen =
        document.getElementById("resultsScreen");

    const practiceScreen =
        document.getElementById("practiceScreen");

    const studyScreen =
        document.getElementById("studyScreen");

    const homeScreen =
        document.getElementById("homeScreen");


    resultsScreen.classList.add("hidden");

    practiceScreen.classList.add("hidden");

    studyScreen.classList.add("hidden");


    homeScreen.classList.remove("hidden");

    homeScreen.classList.remove("entering");


    void homeScreen.offsetWidth;


    homeScreen.classList.add("entering");


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

 }


    // =========================================
    // API PÚBLICA
    // =========================================

    return {
        startPractice
    };

})();