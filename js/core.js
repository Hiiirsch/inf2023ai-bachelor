import { commandRegistry } from './registry.js';

const output = document.getElementById('output');
const input = document.getElementById('commandInput');

// Hilfsfunktion für Output (global verfügbar machen für einfache Nutzung in Konsole)
export function printLine(html, type = '') {
    const el = document.createElement('div');
    el.className = 'response ' + type;
    el.innerHTML = html;
    output.appendChild(el);
    output.scrollTop = output.scrollHeight;
}

// Global verfügbar machen für onclick events in HTML strings
window.runCommand = (cmd) => {
    input.value = cmd;
    input.focus();
    // Trigger Enter
    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    input.dispatchEvent(event);
};

// Start
window.onload = () => {
    printLine('Kernel loaded...', 'system');
    printLine('Mounting file system...', 'system');
    printLine('<br>Welcome to <strong>INF2023AI</strong> Graduation Terminal.');
    printLine('Type <span class="cmd-link" onclick="runCommand(\'help\')">help</span> to start.<br>');
    input.focus();
    startMatrix();
};

// Input Handler
input.addEventListener('keydown', async (e) => {
    if (e.key === 'Enter') {
        const fullCmd = input.value.trim();
        input.value = '';
        
        // History
        const hist = document.createElement('div');
        hist.innerHTML = `<span style="color:#2ea043">visitor@inf2023ai:~$</span> ${fullCmd}`;
        output.appendChild(hist);

        if(!fullCmd) return;

        const args = fullCmd.split(' ');
        const cmdName = args[0].toLowerCase();

        if (commandRegistry[cmdName]) {
            await commandRegistry[cmdName].execute(args, printLine);
        } else {
            printLine(`Command not found: ${cmdName}. Try "help".`, 'error');
        }
        output.scrollTop = output.scrollHeight;
    }
});

// Matrix Effekt
function startMatrix() {
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const chars = '01';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#0F0';
        ctx.font = fontSize + 'px monospace';
        for(let i = 0; i < drops.length; i++) {
            const text = chars.charAt(Math.floor(Math.random() * chars.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        }
    }
    setInterval(draw, 50);
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}