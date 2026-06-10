function countWord() {

    let text = document.getElementById("textArea").value;
    let word = document.getElementById("searchWord").value;

    if (word == "") {
        alert("Please enter a word to search");
        return;
    }

    let words = text.toLowerCase().split(/\W+/);
    let count = 0;

    for (let i = 0; i < words.length; i++) {
        if (words[i] == word.toLowerCase()) {
            count++;
        }
    }

    document.getElementById("result").innerHTML =
        "Occurrences: " + count;
}