(() => {
  'use strict';

  const logEl = document.getElementById('td-log');
  const sysEl = document.getElementById('td-sys');
  const clockEl = document.getElementById('td-clock');
  const form = document.getElementById('td-form');
  const input = document.getElementById('td-input');
  const updateBtn = document.getElementById('td-update-btn');

  const BANNER = [
    ' ██╗    ██╗██╗  ██╗██╗████████╗███████╗██╗  ██╗ █████╗ ████████╗██████╗ ███████╗██╗   ██╗',
    ' ██║    ██║██║  ██║██║╚══██╔══╝██╔════╝██║  ██║██╔══██╗╚══██╔══╝██╔══██╗██╔════╝██║   ██║',
    ' ██║ █╗ ██║███████║██║   ██║   █████╗  ███████║███████║   ██║   ██║  ██║█████╗  ██║   ██║',
    ' ██║███╗██║██╔══██║██║   ██║   ██╔══╝  ██╔══██║██╔══██║   ██║   ██║  ██║██╔══╝  ╚██╗ ██╔╝',
    ' ╚███╔███╔╝██║  ██║██║   ██║   ███████╗██║  ██║██║  ██║   ██║   ██████╔╝███████╗ ╚████╔╝ ',
    '                    instagram.com/pinoyunknown // TerminalDeck-WebUI v2.0'
  ];

  function print(text, cls = '') {
    const line = document.createElement('div');
    line.className = `td-line ${cls}`.trim();
    line.textContent = text;
    logEl.appendChild(line);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function showBanner() {
    BANNER.forEach((l) => print(l, 'td-line--ok'));
    print('Type "help", "status", "repos", "update", or "clear".');
  }

  async function checkUpdates() {
    print('[SYNC] Querying GitHub FuturisticSoftwares/TerminalDeck-WebUI...');
    try {
      const r = await fetch('https://api.github.com/repos/FuturisticSoftwares/TerminalDeck-WebUI/commits?per_page=1');
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      const top = data[0];
      print(`[OK] Latest commit: ${(top.sha || '').slice(0, 8)} — ${top.commit?.message || 'Synced'}`, 'td-line--ok');
    } catch (err) {
      print(`[WARN] GitHub update check unavailable (${err.message}). Run "git pull origin main" in CLI.`, 'td-line--warn');
    }
  }

  function renderSys() {
    const rows = [
      ['NODE', 'CyberDeckOS // TerminalDeck-WebUI v2.0'],
      ['PLATFORM', navigator.platform || 'Linux/Web'],
      ['CPU CORES', String(navigator.hardwareConcurrency || 4)],
      ['NETWORK', navigator.onLine ? 'ONLINE' : 'OFFLINE'],
      ['REPO', 'FuturisticSoftwares/TerminalDeck-WebUI']
    ];
    sysEl.textContent = '';
    rows.forEach(([k, v]) => {
      const d = document.createElement('div');
      d.textContent = `[ ${k.padEnd(9)} ] ${v}`;
      sysEl.appendChild(d);
    });
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    print(`whitehat@cyberdeckos:~$ ${raw}`);
    if (cmd === 'help') {
      print('Commands: help | banner | status | repos | update | clear');
    } else if (cmd === 'banner') {
      showBanner();
    } else if (cmd === 'status') {
      print(`ONLINE=${navigator.onLine} | CORES=${navigator.hardwareConcurrency || 4} | UTC=${new Date().toISOString()}`);
    } else if (cmd === 'repos') {
      [
        'https://github.com/FuturisticSoftwares/FuturisticSoftwares.github.io',
        'https://github.com/FuturisticSoftwares/CyberDeckOS',
        'https://github.com/FuturisticSoftwares/CyberBrowser',
        'https://github.com/FuturisticSoftwares/TerminalDeck',
        'https://github.com/FuturisticSoftwares/TerminalDeck-WebUI',
        'https://github.com/FuturisticSoftwares/TerminalDeck-Python',
        'https://github.com/FuturisticSoftwares/VirtualDisplay',
        'https://github.com/FuturisticSoftwares/CyberKeyboard-FloatingUI'
      ].forEach((u) => print('  • ' + u));
    } else if (cmd === 'update') {
      checkUpdates();
    } else if (cmd === 'clear') {
      logEl.textContent = '';
    } else {
      print(`Unknown directive: ${cmd}. Type "help".`);
    }
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = '';
  });
  updateBtn?.addEventListener('click', checkUpdates);

  setInterval(() => {
    if (clockEl) clockEl.textContent = new Date().toISOString().replace('T', ' ').slice(11, 19) + ' UTC';
  }, 1000);

  renderSys();
  showBanner();
})();
