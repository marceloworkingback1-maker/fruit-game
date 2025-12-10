const images = document.querySelectorAll("img");
const words = document.querySelectorAll(".word");

images.forEach(img => {
  img.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", img.id);
  });
});

words.forEach(word => {
  word.addEventListener("dragover", e => e.preventDefault());
  word.addEventListener("drop", e => {
    const draggedId = e.dataTransfer.getData("text/plain");
    if (draggedId === word.dataset.fruit) {
      word.classList.add("correct");
      word.textContent = `✅ ${word.textContent}`;
    } else {
      alert("Oops! Try again.");
    }
  });
});