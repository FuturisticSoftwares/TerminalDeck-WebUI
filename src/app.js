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
    print('Type "help", "tools", "usage <nmap|web|wifi|sqlmap|harden>", "status", "repos", "update", or "clear".');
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

  const TOOL_USAGE = {
    nmap: [
      '[NMAP NETWORK & PORT SCANNER]',
      '  nmap -sn 192.168.1.0/24                 # Ping sweep LAN hosts',
      '  nmap -sV -sC -T4 <target>               # Service versions + safe NSE scripts',
      '  nmap -p- --open -T4 <target>            # All 65,535 open TCP ports',
      '  sudo nmap -sS -O -A <target>            # Stealth SYN + OS detection'
    ],
    web: [
      '[WEB VULNERABILITY SCANNERS]',
      '  nikto -h https://target.local           # Web server headers & CVEs',
      '  whatweb -v https://target.local         # Stack & CMS fingerprint',
      '  wafw00f https://target.local            # WAF/CDN detection',
      '  gobuster dir -u https://target.local -w /usr/share/wordlists/dirb/common.txt',
      '  ffuf -u https://target.local/FUZZ -w /usr/share/wordlists/dirb/common.txt -mc 200,301,302',
      '  sslscan target.local:443                # TLS cipher & cert audit'
    ],
    nikto: [
      '[NIKTO WEB SERVER SCANNER]',
      '  nikto -h https://target.local',
      '  nikto -h http://127.0.0.1:8765 -o nikto-report.txt'
    ],
    sqlmap: [
      '[SQLMAP INJECTION AUDITOR]',
      '  sqlmap -u "https://target.local/item?id=1" --batch --banner',
      '  sqlmap -u "https://target.local/item?id=1" --dbs --batch'
    ],
    gobuster: [
      '[GOBUSTER & FFUF WEB FUZZERS]',
      '  gobuster dir -u https://target.local -w /usr/share/wordlists/dirb/common.txt',
      '  ffuf -u https://target.local/FUZZ -w /usr/share/wordlists/dirb/common.txt -mc 200,301,302'
    ],
    wifi: [
      '[WI-FI & RF SCANNERS]',
      '  iw dev                                  # List wireless adapters',
      '  nmcli dev wifi list                     # Nearby SSIDs, channels & security',
      '  sudo airmon-ng start wlan0              # Enable monitor mode',
      '  sudo airodump-ng wlan0mon               # Live 2.4/5GHz AP & client scanner',
      '  wavemon                                 # Real-time Wi-Fi signal/SNR HUD'
    ],
    harden: [
      '[CYBERDECK KERNEL & OS SECURITY]',
      '  sudo cyberdeck-harden --audit           # 12-point KSPP + UFW + AppArmor score',
      '  sudo cyberdeck-harden --verify          # SHA-256 anti-tamper manifest check',
      '  sudo cyber-anonymous start              # Tor IPv4/IPv6 + fingerprint shield'
    ]
  };

  function runCommand(raw) {
    const clean = raw.trim();
    const parts = clean.split(/\s+/);
    const cmd = (parts[0] || '').toLowerCase();
    const arg = parts.slice(1).join(' ').toLowerCase();
    if (!cmd) return;
    print(`whitehat@cyberdeckos:~$ ${raw}`);
    if (cmd === 'help') {
      print('Commands: help | tools | scanners | usage <nmap|web|nikto|sqlmap|gobuster|wifi|harden> | banner | status | repos | update | clear');
    } else if (cmd === 'tools' || cmd === 'scanners') {
      print('=== CYBERDECK OS // BUILT-IN SCANNER & SECURITY COMMANDS ===', 'td-line--ok');
      print('  [NETWORK]  nmap | masscan | arp-scan | netdiscover | tshark | wireshark');
      print('  [WEB]      nikto | sqlmap | gobuster | ffuf | whatweb | wafw00f | sslscan | wapiti | mitmproxy');
      print('  [WI-FI]    aircrack-ng | airodump-ng | wavemon | iw | nmcli');
      print('  [OSINT/OS] dnsrecon | exiftool | binwalk | lynis | cyberdeck-harden | cyber-anonymous');
      print('  Type "usage nmap", "usage web", "usage wifi", "usage sqlmap", or "usage harden" for full syntax.');
    } else if (cmd === 'usage') {
      const lines = TOOL_USAGE[arg];
      if (lines) {
        lines.forEach((l, idx) => print(l, idx === 0 ? 'td-line--ok' : ''));
      } else {
        print('Usage: usage <nmap|web|nikto|sqlmap|gobuster|wifi|harden>  (or type "tools")');
      }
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
