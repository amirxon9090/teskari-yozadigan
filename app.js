function reverseText() {
    let text = document.getElementById("textInput").value;
    let reversed = "";

    for (let i = text.length - 1; i >= 0; i--) {
        reversed += text[i];  
    }

    document.getElementById("result").textContent = reversed;
}