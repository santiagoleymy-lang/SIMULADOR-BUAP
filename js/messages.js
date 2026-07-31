const motivationMessages = [
    "Nenaaaaa animo hechale ganas yo se que tu puedes ❤️",
    "Mamachita ponle los kilos vale la pena ❤️",
    "Totoooo tu puedessss dale con todo ❤️",
    "Tú puedes mi coló hermosa yo lo sé ❤️",
    "Nenaaa vamos ya te la you know mujer mia ❤️",
    "Síguete esforzando mi amor recuerda que todo tiene su recompensa ❤️",
    "Love you always ❤️",
    "Love you a lot of ❤️",
    "Coshiiii tú puedessss ❤️",
    "Eres la mejor tú puedes mi princesa hermosa ❤️"
];


function getRandomMotivationMessage() {

    const lastMessageIndex = Number(
        localStorage.getItem("lastMotivationMessage")
    );

    let randomIndex;

    // Evitamos repetir el último mensaje mostrado.
    do {

        randomIndex = Math.floor(
            Math.random() * motivationMessages.length
        );

    } while (
        motivationMessages.length > 1 &&
        randomIndex === lastMessageIndex
    );


    localStorage.setItem(
        "lastMotivationMessage",
        randomIndex
    );

    return motivationMessages[randomIndex];
}