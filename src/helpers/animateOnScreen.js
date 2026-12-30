/* Runs a function on every frame while an element is on screen, until it returns false */
export const animateOnScreen = (element, draw) => {
  let frame = 0;
  const tick = (now) => {
    frame = draw(now) === false ? 0 : requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver((entries) => {
    cancelAnimationFrame(frame);
    if (entries.at(-1).isIntersecting) frame = requestAnimationFrame(tick);
  });
  observer.observe(element);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
};
