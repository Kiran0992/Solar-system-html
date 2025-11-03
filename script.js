const planetData = {
  mercury: "Mercury: Smallest planet, closest to Sun",
  venus: "Venus: Earth's twin, hottest planet",
  earth: "Earth: Home planet with life",
  mars: "Mars: Red planet, future for humans?"
};

document.querySelectorAll(".planet").forEach(planet => {
  planet.addEventListener("click", () => {
    alert(planetData[planet.classList[1]]);
  });
});
