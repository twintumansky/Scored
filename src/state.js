let activeFilter = null; // (Live, Upcoming, Finished)
let activeSport = "cricket"; // currently selected sport

// For handling empty state for non-configured sports
function getEmptyState(sport, reason = "no_fixtures") {
  const illustrations = {
    football: "./assets/images/football_empty_state.svg",
    cricket: "./assets/images/cricket_empty_state.svg",
    tennis: "./assets/images/tennis_empty_state.svg",
    basketball: "./assets/images/basketball_empty_state.svg",
    badminton: "./assets/images/badminton_empty_state.svg",
    motorsport: "./assets/images/motorsport_empty_state.svg",
    mma: "./assets/images/mma_empty_state.svg",
    default: "./assets/images/empty_state_generic.svg",
  };

  const messages = {
    football: "No football matches available right now.",
    cricket: "No cricket matches available right now.",
    tennis: "Warming up on the sidelines… stay tuned!",
    basketball: "Warming up on the sidelines… stay tuned!",
    badminton: "Warming up on the sidelines… stay tuned!",
    motorsport: "No races are available right now.",
    mma: "Warming up on the sidelines… stay tuned!",
    default: "Nothing to show here yet.",
  };

  if (
    reason === "no_fixtures" &&
    (sport === "football" ||
      sport === "cricket" ||
      sport === "motorsport" ||
      sport === "tennis")
  ) {
    messages[sport] =
      `No scheduled ${sport} matches are available at the moment. Please check back later.`;
  }

  const illustrationSrc = illustrations[sport] || illustrations.default;
  const messageText = messages[sport] || messages.default;

  return `
    <div class="empty-state">
        <img src="${illustrationSrc}" alt="${sport} illustration" class="empty-state-img" />
        <p class="empty-state-message">${messageText}</p>
    </div>
`;
}

// UI instance at initial fetch
function setStaticUI(sport) {
  // Removing pre-applied styles from all sections
  document.querySelectorAll(".main-section").forEach((section) => {
    section.classList.remove("active");
    section.classList.add("hidden");
  });

  // Hiding any pre-selected status for initial fetch
  activeFilter = null;

  // Displaying fixtures of selected sport
  const sectionToShow = isTeamSport(sport)
    ? document.querySelector(".team-sport-container")
    : document.querySelector(".motorsport-container");

  if (sectionToShow) {
    sectionToShow.classList.add("active");
    sectionToShow.classList.remove("hidden");
  }

  // Rendering sport-specific header assets
  document.querySelectorAll(".sport-header-container").forEach((headerEl) => {
    const headerSport = headerEl.id.replace("-header-container", "");
    headerEl.style.display =
      headerSport === sport && isTeamSport(sport) ? "block" : "none";
  });

  // Toggling status buttons for sports with fixtures
  const statusButtonsContainer = document.querySelector(
    "#container-status-buttons",
  );
  const showStatusButtons = ["football", "cricket", "basketball"].includes(
    sport,
  );
  statusButtonsContainer.style.display = showStatusButtons ? "grid" : "none";
}

// Fixtures by status(Live/Finished/Upcoming)
statusButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const status = button.textContent.trim().toUpperCase();

    if (activeFilter === status) {
      activeFilter = null;
      button.classList.remove("active");
    } else {
      statusButtons.forEach((btn) => btn.classList.remove("active"));
      activeFilter = status;
      button.classList.add("active");
    }

    // Refilter and display matches using the currently stored sortedFixtures and activeSport
    if (window.sortedFixtures) {
      // initial fetch for assigning to storage
      const filteredByStatus = fixturesByStatus(
        window.sortedFixtures,
        activeFilter,
        activeSport,
      );

      displaySport(filteredByStatus, activeSport);
    } else {
      console.warn("No fixtures available at this moment.");
    }
  });
});
