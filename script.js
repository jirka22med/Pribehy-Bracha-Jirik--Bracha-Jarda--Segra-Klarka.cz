// ============================================================
//  STAR TREK: KAPITOLY - script.js
//  Přepínání kapitol (bez audia)
// ============================================================

// Index aktuálně zobrazené kapitoly
let currentChapterIndex = 0;

/**
 * Zobrazí kapitolu s daným číslem a zvýrazní její tlačítko.
 * Volá se z index.html přes onclick="showChapter(N)".
 * @param {number} chapterNumber - číslo kapitoly (0 = Úvod)
 */
function showChapter(chapterNumber) {
  // Najdeme vybranou kapitolu a tlačítko, které k ní patří
  const selectedChapter = document.getElementById('chapter' + chapterNumber);
  const activeButton = document.querySelector(
    '.button[onclick="showChapter(' + chapterNumber + ')"]'
  );

  // Kapitola neexistuje (např. ještě není napsaná) - nic neměníme
  if (!selectedChapter) {
    console.warn(`⚠️ Kapitola ${chapterNumber}: v index.html zatím neexistuje`);
    return;
  }

  // Skryje všechny kapitoly
  document.querySelectorAll('.chapter').forEach(chapter => {
    chapter.classList.remove('active');
  });

  // Odstraní zvýraznění ze všech tlačítek
  document.querySelectorAll('.button').forEach(button => {
    button.classList.remove('active');
  });

  // Zobrazí vybranou kapitolu a zvýrazní její tlačítko
  selectedChapter.classList.add('active');
  if (activeButton) activeButton.classList.add('active');

  // Uloží index aktuální kapitoly
  currentChapterIndex = chapterNumber;
}

// Po načtení stránky se otevře Úvod (kapitola 0)
document.addEventListener('DOMContentLoaded', function () {
  showChapter(0);
});

// === ZÁVĚREČNÉ HLÁŠENÍ Z MŮSTKU ===
console.log("🚀 SCRIPT.JS - HLÁŠENÍ Z MŮSTKU");
console.log("📖 Přepínání kapitol    : aktivní");
console.log("🖖 Hvězdná flotila online!");