const verses = [
  {
    reference: "Philippians 4:13",
    text: "I can do all this through him who gives me strength."
  },
  {
    reference: "John 3:16",
    text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life."
  },
  {
    reference: "Psalm 23:1",
    text: "The Lord is my shepherd; I shall not want."
  },
  {
    reference: "Proverbs 3:5",
    text: "Trust in the Lord with all your heart and lean not on your own understanding."
  },
  {
    reference: "Romans 8:28",
    text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose."
  }
];

function showRandomVerse() {
  const verse = verses[Math.floor(Math.random() * verses.length)];

  document.getElementById("verse").textContent = verse.text;
  document.getElementById("reference").textContent = "— " + verse.reference;
}

// Show one when the page loads
window.onload = showRandomVerse;
