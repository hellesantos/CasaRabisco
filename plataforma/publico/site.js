// Usado em todas as páginas novas. Por enquanto, só fecha um selo quando outro abre.
document.querySelectorAll(".selos").forEach((grupo) => {
  const selos = [...grupo.querySelectorAll("details")];
  selos.forEach((selo) =>
    selo.addEventListener("toggle", () => {
      if (selo.open) selos.forEach((outro) => { if (outro !== selo) outro.open = false; });
    })
  );
});
