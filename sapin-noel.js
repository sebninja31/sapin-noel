// sapin-noel : carte « Sapin de Noël » pour Home Assistant.
// Un sapin dessiné par défaut, ou vos propres images (image_eteint et image_allume).
const SAPIN_SVG = `<svg viewBox="0 0 200 260" class="fallback"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f7a4d"/><stop offset="1" stop-color="#14412b"/></linearGradient></defs>
<polygon points="100,18 150,95 128,95 168,160 140,160 184,226 16,226 60,160 32,160 72,95 50,95" fill="url(#g)"/>
<rect x="88" y="226" width="24" height="26" fill="#6b4226"/><polygon points="100,2 106,16 122,17 110,27 114,42 100,34 86,42 90,27 78,17 94,16" fill="#ffd45a"/>
<circle class="l" cx="78" cy="110" r="5" fill="#ff5a5a"/><circle class="l" cx="122" cy="124" r="5" fill="#ffd45a"/><circle class="l" cx="90" cy="158" r="5" fill="#5ab8ff"/><circle class="l" cx="128" cy="180" r="5" fill="#ff7ad9"/><circle class="l" cx="66" cy="196" r="5" fill="#ffd45a"/><circle class="l" cx="108" cy="210" r="5" fill="#ff5a5a"/><circle class="l" cx="150" cy="212" r="5" fill="#5ab8ff"/></svg>`;
class SapinNoel extends HTMLElement {
  setConfig(c) {
    if (!c || !c.entity) throw new Error('sapin-noel : indiquez « entity »');
    this._c = Object.assign({name:'Sapin de Noël'}, c);
  }
  getCardSize() { return 6; }
  set hass(h) { this._hass = h; if (!this.shadowRoot) this._build(); this._update(); }
  _build() {
    const r = this.attachShadow({mode:'open'});
    r.innerHTML = `<style>
:host{display:block}
.card{position:relative;overflow:hidden;color:#fff;font-family:system-ui,-apple-system,sans-serif;border-radius:22px;padding:22px;min-height:440px;
 background:linear-gradient(145deg,rgba(25,45,64,.95),rgba(14,29,44,.92));border:1px solid rgba(177,211,228,.12);display:flex;flex-direction:column;gap:14px}
.head{display:flex;justify-content:space-between;align-items:center}
.title{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55);font-weight:700}
.name{font-size:24px;font-weight:800;margin-top:2px}
.badge{padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;background:rgba(255,255,255,.08);color:rgba(255,255,255,.6)}
.on .badge{background:rgba(255,212,90,.18);color:#ffd45a}
.stage{position:relative;flex:1;display:flex;align-items:center;justify-content:center;min-height:250px;cursor:pointer}
.trees{position:relative;height:290px;aspect-ratio:3/4}
.tree{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity .8s}
.t-on{opacity:0}.on .t-on{opacity:1}.on .t-off{opacity:0}
.fallback{height:270px}.fallback .l{opacity:.25}.on .fallback .l{opacity:1;animation:tw 1.6s ease-in-out infinite}
.fallback .l:nth-of-type(2n){animation-delay:.5s}.fallback .l:nth-of-type(3n){animation-delay:1s}
@keyframes tw{0%,100%{opacity:.35}50%{opacity:1}}
.btn{border:0;border-radius:16px;padding:16px;font-size:17px;font-weight:800;color:#fff;background:rgba(255,255,255,.09);cursor:pointer;width:100%}
.on .btn.main{background:linear-gradient(135deg,#ffb23d,#ff5d7a);color:#2a1300}
.row{display:flex;gap:10px}.row .btn{font-size:14px;padding:12px}
.btn.sub.on2{background:rgba(255,212,90,.2);color:#ffd45a}
</style><div class="card"><div class="head"><div><div class="title">Décoration</div><div class="name"></div></div><div class="badge"></div></div>
<div class="stage"><div class="trees"><img class="tree t-off" alt=""><img class="tree t-on" alt=""></div><div class="fb"></div></div>
<button class="btn main"></button></div>`;
    const offI = r.querySelector('.t-off'), onI = r.querySelector('.t-on'), fb = r.querySelector('.fb');
    const dessin = () => { r.querySelector('.trees').style.display = 'none'; fb.innerHTML = SAPIN_SVG; };
    if (this._c.image_eteint && this._c.image_allume) {
      offI.onerror = onI.onerror = dessin;
      offI.src = this._c.image_eteint; onI.src = this._c.image_allume;
    } else dessin();
    r.querySelector('.name').textContent = this._c.name;
    const toggle = id => this._hass.callService('homeassistant','toggle',{entity_id:id});
    r.querySelector('.stage').onclick = r.querySelector('.main').onclick = () => toggle(this._c.entity);
  }
  _update() {
    const r = this.shadowRoot, s = this._hass.states[this._c.entity];
    const on = s && s.state === 'on';
    r.querySelector('.card').classList.toggle('on', on);
    r.querySelector('.badge').textContent = !s || s.state === 'unavailable' ? 'Indisponible' : on ? 'Allumé' : 'Éteint';
    r.querySelector('.main').textContent = on ? 'Éteindre le sapin' : 'Allumer le sapin';
  }
}
if (!customElements.get('sapin-noel')) customElements.define('sapin-noel', SapinNoel);
