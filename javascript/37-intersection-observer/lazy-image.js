// 이미지 지연 로딩
const io = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const img = entry.target;
    img.src = img.dataset.src;
    obs.unobserve(img);
  });
});

document.querySelectorAll('img[data-src]').forEach((img) => io.observe(img));
