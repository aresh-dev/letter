const message = `Hai, how's ur day, bul? I hope it's always good yaa.\n\nActually i don't have a lot things to say, i just wanna say thank u for still being a good person.\n\nKalo kamu lagi menjalani hari-hari yang berat, don't think too much about it.\nInget bahwa kamu pernah lewatin ini sebelumnya.\n\nApapun yang kamu hadapi, i'll trust u that u will do the best for it.\n\nI'll always support u, bul.\nAnd i always loving u in\nevery situation :)`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }

    typeWriter();
  }, 600);
}