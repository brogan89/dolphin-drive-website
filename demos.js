// /demos page: one card per entry in DEMOS (data.js). One track plays at a time; the next starts when one ends.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clock = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "-:--";

document.getElementById("count").textContent = `${DEMOS.length} tracks`;

const list = document.getElementById("tracks");
list.innerHTML = DEMOS.map((d, i) => `
  <li class="track">
    <p class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</p>
    <h2>${esc(d.title)}</h2>
    <div class="player">
      <button class="play" aria-label="Play ${esc(d.title)}">
        <svg viewBox="0 0 24 24" aria-hidden="true" class="icon-play"><path class="fill" d="M7 4.5v15L19.5 12z"/></svg>
        <svg viewBox="0 0 24 24" aria-hidden="true" class="icon-pause"><path d="M8 5v14M16 5v14"/></svg>
      </button>
      <span class="now">0:00</span>
      <input type="range" min="0" max="0" step="any" value="0" aria-label="Seek ${esc(d.title)}">
      <span class="dur">-:--</span>
    </div>
    <audio preload="metadata" src="../assets/audio/demos/${encodeURIComponent(d.file)}"></audio>
  </li>`).join("");

const cards = [...list.children];
const audios = cards.map(li => li.querySelector("audio"));

cards.forEach((li, i) => {
  const a = audios[i], btn = li.querySelector(".play"), bar = li.querySelector("input"), title = DEMOS[i].title;
  const paint = () => {
    bar.value = a.currentTime;
    bar.style.setProperty("--p", `${(a.currentTime / a.duration) * 100 || 0}%`);
    bar.setAttribute("aria-valuetext", `${clock(a.currentTime)} of ${clock(a.duration)}`);
    li.querySelector(".now").textContent = clock(a.currentTime);
  };
  a.addEventListener("loadedmetadata", () => { bar.max = a.duration; li.querySelector(".dur").textContent = clock(a.duration); paint(); });
  a.addEventListener("timeupdate", paint);
  a.addEventListener("play", () => {
    audios.forEach(o => o !== a && o.pause());
    li.classList.add("playing");
    btn.setAttribute("aria-label", `Pause ${title}`);
  });
  a.addEventListener("pause", () => { li.classList.remove("playing"); btn.setAttribute("aria-label", `Play ${title}`); });
  a.addEventListener("ended", () => { a.currentTime = 0; audios[i + 1]?.play(); });
  btn.onclick = () => a.paused ? a.play() : a.pause();
  bar.oninput = () => { a.currentTime = bar.value; paint(); };
});
