export const commands = {
    'help': {
        description: 'Zeigt Hilfe an',
        execute: (args, print) => {
            print('Available commands:', 'system');
            print('- <span class="cmd-link" onclick="runCommand(\'uptime\')">uptime</span>');
            print('- <span class="cmd-link" onclick="runCommand(\'cat\')">cat</span>');
            print('- <span class="cmd-link" onclick="runCommand(\'crash\')">crash</span>');
            print('- <span class="cmd-link" onclick="runCommand(\'clear\')">clear</span>');
        }
    },
    'clear': {
        description: 'Terminal leeren',
        execute: (args, print) => {
            document.getElementById('output').innerHTML = '';
        }
    },
    'uptime': {
        description: 'Studienzeit berechnen',
        execute: (args, print) => {
            const start = new Date('2023-10-01');
            const now = new Date();
            const diff = Math.floor((now - start) / (1000 * 60 * 60 * 24));
            print(`Studienzeit: <span class="success">${diff} Tage</span> Schlafmangel.`);
        }
    }
};