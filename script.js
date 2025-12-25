function checkAnswer() {
    const input = document.getElementById("searchBox").value.toLowerCase();
    const result = document.getElementById("result");

    if (input.includes("kon ho") || input.includes("kaun ho") || input.includes("who are you")) {
        result.innerHTML = "Main Jeehand hoon ❤️";
    } else {
        result.innerHTML = "💭 Kuch aur pooch kar dekho...";
    }
}
