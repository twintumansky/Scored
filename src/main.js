document.addEventListener("DOMContentLoaded", async () => {
  const preloader = document.getElementById("preloader");
  const sportNavButtons = document.querySelectorAll(".nav-cards");
  const liveScoresDiv = document.querySelector("#fixtures-container");
  const statusButtons = document.querySelectorAll(".container-buttons");
  const footer = document.querySelector("footer");

  async function fetchFixtures(sport) {
    // activeSport = sport;
    const config = sportConfig[activeSport];
    const container = isTeamSport(sport)
      ? liveScoresDiv
      : motorsportCardContainer;

    await contentTransition(container, () => {
      if (!config) {
        container.innerHTML = getEmptyStateHTML(activeSport, "not_configured");
        footer.style.display = "none";
      } else {
        container.style.minHeight = "70vh";
        container.innerHTML = '<div class="preloader-spinner spinner"></div>';
      }
    });

    // for non-configured sport sections
    if (!config) {
      return;
    }

    // fetching sport specific data from API endpoints
    let url = `${config.apiEndpoint}`;
    try {
      const response = await fetch(url);
      if (!response.ok)
        throw new Error(`HTTP error status - ${response.status}`);

      const data = await response.json();
      console.log(`API Response for ${activeSport}:`, data);

      const fixturesToDisplay = fixtureProcessor[activeSport]?.() || [];
      displaySport(fixturesToDisplay, activeSport);
    } catch (error) {
      console.error("Error fetching fixtures:", error);
      contentTransition(container, () => {
        container.innerHTML =
          '<p class="error">Unable to load fixtures. Please try again later.</p>';
      });
    }

    setStaticUI(activeSport);
  }

  // Initial fetch call of currently selected sport
  await fetchFixtures(activeSport);
  preloader.classList.add("hidden");
});
