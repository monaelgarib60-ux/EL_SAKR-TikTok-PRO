
document.addEventListener("DOMContentLoaded", () => {
  const storyInput = document.getElementById("storyInput");
  const sceneCount = document.getElementById("sceneCount");
  const generateBtn = document.getElementById("generateScenesBtn");
  const downloadBtn = document.getElementById("downloadScenesBtn");
  const scenesContainer = document.getElementById("storyScenes");

  if (
    !storyInput ||
    !sceneCount ||
    !generateBtn ||
    !downloadBtn ||
    !scenesContainer ||
    !window.ELSakrStory
  ) return;

  let currentScenes = [];

  generateBtn.addEventListener("click", () => {
    const story = storyInput.value.trim();

    if (!story) {
      scenesContainer.textContent = "اكتب قصتك أولاً.";
      return;
    }

    try {
      currentScenes = window.ELSakrStory.createScenes(
        story,
        Number(sceneCount.value)
      );

      scenesContainer.replaceChildren();

      currentScenes.forEach(scene => {
        const card = document.createElement("article");
        card.className = "story-scene";

        const heading = document.createElement("h3");
        heading.textContent = "المشهد " + scene.number;

        const description = document.createElement("p");
        description.textContent = scene.description;

        const prompt = document.createElement("p");
        prompt.textContent = scene.prompt;

        card.append(heading, description, prompt);
        scenesContainer.appendChild(card);
      });

    } catch (error) {
      scenesContainer.textContent = error.message;
    }
  });

  downloadBtn.addEventListener("click", () => {
    if (!currentScenes.length) {
      scenesContainer.textContent = "قسّم القصة أولاً.";
      return;
    }

    window.ELSakrStory.downloadPrompts(currentScenes);
  });
});
