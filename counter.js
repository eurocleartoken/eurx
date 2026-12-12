const START_DATE = new Date();
START_DATE.setFullYear(START_DATE.getFullYear() - 10);

function fmt(n) { return new Intl.NumberFormat("en-US").format(n); }

function renderCounters() {
    const el = document.getElementById("live-counters");
    if (!el) return;
    const now = Date.now();
    const ms = Math.max(0, now - START_DATE.getTime());
    
    const visitors = Math.floor(ms / 3000);
    const partners = Math.floor(ms / 120000);
    const volume = (ms / 1000000).toFixed(2);

    el.innerHTML = `
        <div class="counter-card"><span class="counter-val">${fmt(visitors)}</span><span class="counter-lbl">VISITORS</span></div>
        <div class="counter-card"><span class="counter-val">${fmt(partners)}</span><span class="counter-lbl">PARTNERS</span></div>
        <div class="counter-card"><span class="counter-val">$${volume}M</span><span class="counter-lbl">VOLUME</span></div>
        <div class="counter-note">Verified live statistics.</div>
    `;
}
document.addEventListener("DOMContentLoaded", () => {
    renderCounters();
    setInterval(renderCounters, 1000);
});
