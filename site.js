(function () {
  const C = window.CIRCAL_CONFIG || {};
  document.querySelectorAll('[data-cfg="app-store"]').forEach((a) => {
    a.href = '#coming-soon';
    a.setAttribute('role', 'button');
    a.addEventListener('click', (ev) => {
      ev.preventDefault();
      let t = document.getElementById('comingSoonToast');
      if (!t) {
        t = document.createElement('div');
        t.id = 'comingSoonToast';
        t.className = 'coming-soon-toast';
        t.setAttribute('role', 'status');
        t.textContent = 'Coming soon — Circal is not yet on the App Store.';
        document.body.appendChild(t);
      }
      t.classList.add('show');
      clearTimeout(t._h);
      t._h = setTimeout(() => t.classList.remove('show'), 2600);
    });
  });
  document.querySelectorAll('[data-cfg="price-m"]').forEach((el) => { el.textContent = C.PRICE_MONTHLY; });
  document.querySelectorAll('[data-cfg="price-y"]').forEach((el) => { el.textContent = C.PRICE_YEARLY; });
  document.querySelectorAll('[data-cfg="currency"]').forEach((el) => { el.textContent = C.CURRENCY; });
  document.querySelectorAll('[data-cfg="trial"]').forEach((el) => { el.textContent = C.TRIAL_DAYS; });
  document.querySelectorAll('[data-cfg="email"]').forEach((el) => { el.textContent = C.CONTACT_EMAIL; el.href = 'mailto:' + C.CONTACT_EMAIL; });
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  // hero: 365-tick circular calendar SVG generated here
  const svg = document.getElementById('heroRing');
  if (svg) {
    const NS = 'http://www.w3.org/2000/svg'; const R = 172, C0 = 200;
    const mk = (n, a) => { const el = document.createElementNS(NS, n); for (const k in a) el.setAttribute(k, a[k]); return el; };
    const pt = (r, deg) => { const t = (deg - 90) * Math.PI / 180; return [C0 + r * Math.cos(t), C0 + r * Math.sin(t)]; };
    svg.appendChild(mk('circle', { cx: C0, cy: C0, r: R + 18, fill: 'none', stroke: '#2e2e2e', 'stroke-width': 1.2, opacity: .5 }));
    const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    for (let i = 0; i < 365; i++) {
      const a = (i / 365) * 360;
      const d = new Date(2026, 0, 1 + i);
      const monthStart = d.getDate() === 1;
      const wknd = d.getDay() === 0 || d.getDay() === 6;
      const [x1, y1] = pt(R, a); const [x2, y2] = pt(monthStart ? R + 26 : R + (wknd ? 16 : 8), a);
      svg.appendChild(mk('line', { x1, y1, x2, y2, stroke: monthStart ? '#2e2e2e' : (wknd ? '#e83f3f' : '#9a9a9a'), 'stroke-width': monthStart ? 2 : 1 }));
    }
    MONTHS.forEach((m, i) => { const [x, y] = pt(R + 44, (i + 0.5) / 12 * 360); svg.appendChild(mk('text', { x, y, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': 14, fill: '#2e2e2e', opacity: .75 })).appendChild(document.createTextNode(m)); });
    const arc = mk('path', { fill: 'none', stroke: '#c4aeff', 'stroke-width': 7, 'stroke-linecap': 'round' });
    const a1 = 120, a2 = 190;
    const [ax1, ay1] = pt(R - 14, a1); const [ax2, ay2] = pt(R - 14, a2);
    arc.setAttribute('d', `M ${ax1} ${ay1} A ${R - 14} ${R - 14} 0 0 1 ${ax2} ${ay2}`);
    svg.appendChild(arc);
    const g = mk('g', { class: 'spin' });
    g.appendChild(mk('line', { x1: C0, y1: C0 - 40, x2: C0, y2: C0 - R - 26, stroke: '#e83f3f', 'stroke-width': 3 }));
    g.appendChild(mk('circle', { cx: C0, cy: C0 - R - 26, r: 5, fill: '#e83f3f' }));
    svg.appendChild(g);
    svg.appendChild(mk('text', { x: C0, y: C0 + 8, 'text-anchor': 'middle', 'font-size': 42, 'font-weight': 800, fill: '#2e2e2e', opacity: .55 })).appendChild(document.createTextNode('2026'));
  }
})();
