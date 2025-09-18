export const scrollToLocation = (id: string) => {
  let attempts = 0;
  const maxAttempts = 20;

  const tryScroll = () => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (attempts < maxAttempts) {
      attempts++;
      requestAnimationFrame(tryScroll);
    }
  };

  tryScroll();
};
