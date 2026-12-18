/* Canvas home page banner (12/10/26).
   Shows only when the page address has ?home or ?v=2. Her Canvas home page (Front Page)
   embeds the site as ...lesson-plans/?v=2, so the banner appears there with no Canvas edit
   except deleting the old Canva planet image. Opened on its own, the site keeps its normal header.
   Edit the BUTTONS list below to change the buttons. */
(function () {
  if (!/[?&](home\b|v=2\b)/.test(location.search)) return;
  var head = document.querySelector('.site-head');
  if (!head) return;

  var BUTTONS = [
    { label: 'Assignments', sub: 'Current quarter', url: 'https://ktufsd.instructure.com/courses/94292/modules/83449', icon: 'list' },
    { label: 'ESSRT', sub: 'Printable', url: 'https://www.nysed.gov/sites/default/files/programs/state-assessment/earth_space_science_ref_tables_2026.pdf', icon: 'book' },
    { label: 'ESSRT Explorer and Lab Animations', sub: '', url: 'https://troutmanscience.com', icon: 'play' },
    { label: 'Syllabus', sub: '', url: 'https://ktufsd.instructure.com/courses/81792/modules/47074', icon: 'doc' },
    { label: 'Resources', sub: 'Study guides', url: 'https://ktufsd.instructure.com/courses/94292/modules/74138', icon: 'folder' },
    { label: 'Due Dates', sub: 'Late work', url: '#late', icon: 'cal', local: true }
  ];

  var ICON = {
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
    book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor" stroke="none"/>',
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'
  };
  function svg(k) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[k] + '</svg>';
  }

  /* Earth and Moon drawn in code (no image file needed) */
  var ART = '<svg class="hb-art" viewBox="0 0 120 120" aria-hidden="true">' +
    '<defs><radialGradient id="hbE" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#7fd3ff"/><stop offset="1" stop-color="#1d6fd1"/></radialGradient>' +
    '<radialGradient id="hbM" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c3d6"/></radialGradient>' +
    '<clipPath id="hbC"><circle cx="54" cy="64" r="40"/></clipPath></defs>' +
    '<ellipse cx="60" cy="62" rx="56" ry="17" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2" transform="rotate(-18 60 62)"/>' +
    '<circle cx="54" cy="64" r="40" fill="url(#hbE)"/>' +
    '<g clip-path="url(#hbC)" fill="#3fb37f">' +
    '<path d="M28 40c8-6 18-4 22 2s-2 12-8 14-6 10-12 10-12-6-12-12 4-10 10-14z"/>' +
    '<path d="M62 62c6-4 16-2 20 4s0 16-6 20-14 2-16-4 -4-16 2-20z"/>' +
    '<path d="M60 30c6-2 12 0 14 4s-4 6-10 6-8-8-4-10z"/></g>' +
    '<circle cx="54" cy="64" r="40" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/>' +
    '<circle cx="101" cy="25" r="12" fill="url(#hbM)"/>' +
    '<circle cx="97" cy="22" r="2.6" fill="#a3aec2"/><circle cx="105" cy="29" r="1.8" fill="#a3aec2"/>' +
    '</svg>';

  var btns = BUTTONS.map(function (b) {
    return '<a class="hb-btn" href="' + b.url + '"' + (b.local ? ' data-local="1"' : ' target="_blank" rel="noopener"') + '>' +
      '<span class="hb-ic">' + svg(b.icon) + '</span>' +
      '<span class="hb-txt"><b>' + b.label + '</b>' + (b.sub ? '<small>' + b.sub + '</small>' : '') + '</span></a>';
  }).join('');

  var css = [
    '.home-banner{position:relative;overflow:hidden;display:flex;align-items:center;gap:18px;flex-wrap:nowrap;',
    'background:linear-gradient(120deg,#0f2f8f 0%,#1f4fd8 55%,#3a6ff0 100%);color:#fff;border-radius:18px;',
    'padding:14px 20px;margin:0 0 18px;box-shadow:0 8px 24px rgba(31,79,216,.22)}',
    '.hb-art{width:70px;height:70px;flex:0 0 auto}',
    '.hb-title{flex:0 0 auto;white-space:nowrap}',
    '.hb-title .hb-kicker{margin:0;font:600 13px/1.2 "Inter",Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.85)}',
    '.hb-title h1{margin:2px 0 0;font:700 28px/1.1 "Outfit","Inter",Arial,sans-serif;color:#fff}',
    '.hb-title p{margin:3px 0 0;font-size:15px;color:rgba(255,255,255,.9)}',
    '.hb-btns{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;flex:1 1 0;min-width:0}',
    '.hb-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px;background:#fff;color:#1f4fd8;text-decoration:none;',
    'border-radius:14px;padding:8px 6px;min-height:84px;box-shadow:0 2px 6px rgba(10,30,90,.18);transition:transform .12s,box-shadow .12s}',
    '.hb-btn:hover,.hb-btn:focus-visible{transform:translateY(-2px);box-shadow:0 6px 14px rgba(10,30,90,.28)}',
    '.hb-ic{flex:0 0 auto;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#e9effd}',
    '.hb-txt{display:flex;flex-direction:column;align-items:center;min-width:0;line-height:1.2}',
    '.hb-txt b{font:600 15px/1.15 "Outfit","Inter",Arial,sans-serif}',
    '.hb-txt small{font-size:12px;color:#5d6877;margin-top:2px}',
    '.hb-msg{display:inline-flex;align-items:center;gap:5px;margin-left:12px;padding:2px 10px 2px 8px;border-radius:999px;vertical-align:1px;',
    'font:600 12px/1.4 "Inter",Arial,sans-serif;letter-spacing:0;text-transform:none;color:#fff;text-decoration:none;',
    'background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1px rgba(255,255,255,.55);transition:background .12s}',
    '.hb-msg:hover,.hb-msg:focus-visible{background:rgba(255,255,255,.3)}',
    '.hb-msg svg{width:14px;height:14px}',
    '.home-sub{margin:0 0 4px;font:600 14px/1.2 "Inter",Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#1f4fd8}',
    '@media (max-width:980px){.home-banner{flex-wrap:wrap}.hb-btns{flex:1 1 100%;grid-template-columns:repeat(6,minmax(0,1fr))}}@media (max-width:760px){.hb-btns{grid-template-columns:repeat(3,minmax(0,1fr))}.hb-title{white-space:normal}}',
    '@media (max-width:640px){.home-banner{padding:14px 16px;gap:12px}.hb-art{width:60px;height:60px}',
    '.hb-title h1{font-size:24px}.hb-btns{grid-template-columns:repeat(2,minmax(0,1fr));flex-basis:100%}',
    '.hb-btn{min-height:50px;padding:8px 10px;flex-direction:row;justify-content:flex-start;text-align:left}.hb-txt{align-items:flex-start}.hb-ic{width:32px;height:32px}.hb-txt small{display:none}}'
  ].join('');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var ban = document.createElement('header');
  ban.className = 'home-banner';
  ban.innerHTML = ART +
    '<div class="hb-title"><p class="hb-kicker">Welcome to' +
    '<a class="hb-msg" href="https://ktufsd.instructure.com/conversations" target="_blank" rel="noopener">' + svg('mail') + 'Message Me</a></p><h1>Earth &amp; Space Science</h1>' +
    '<p>Mrs. Troutman &middot; Kenmore West</p></div>' +
    '<nav class="hb-btns" aria-label="Course links">' + btns + '</nav>';
  head.parentNode.replaceChild(ban, head);

  /* "Due Dates" button (12/18/26): opens the late-work drop-downs that are still accepting work and jumps there */
  Array.prototype.forEach.call(ban.querySelectorAll('a[data-local]'), function (a) {
    a.addEventListener('click', function (ev) {
      var sec = document.getElementById('late');
      if (!sec) return;
      ev.preventDefault();
      Array.prototype.forEach.call(sec.querySelectorAll('.lblock:not(.past)'), function (d) { d.open = true; });
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* small label so students know the agenda starts here */
  var top = document.querySelector('.topbar');
  if (top) {
    var lab = document.createElement('p');
    lab.className = 'home-sub';
    lab.textContent = 'Class Agenda';
    top.parentNode.insertBefore(lab, top);
  }
})();
