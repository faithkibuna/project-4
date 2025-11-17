function analyzeSentence() {
  let sentence = document.getElementById("sentenceInput").value;

  if (!sentence.endsWith(".")) {
    document.getElementById("output").innerHTML =
      "❌ The sentence must end with a period (.)";
    return;
  }

  let characters = 0;
  let words = 1;
  let vowels = 0;

  let vowelList = "aeiouAEIOU";

  for (let i = 0; i < sentence.length; i++) {
    let char = sentence[i];

    characters++;

    if (char === " ") {
      words++;
    }

    if (vowelList.includes(char)) {
      vowels++;
    }
  }

  document.getElementById("output").innerHTML = `<b>Results:</b><br>
        Characters: ${characters}<br>
        Words: ${words}<br>
        Vowels: ${vowels}`;
}
