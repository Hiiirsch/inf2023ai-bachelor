export const commands = {
    'cat': {
        description: 'Zeigt eine Katze',
        execute: (args, print) => {
            const ts = new Date().getTime();
            print(`Fetching cat...<br><img src="https://cataas.com/cat?width=300&t=${ts}" class="terminal-img">`);
        }
    },
    'crash': {
        description: 'Systemabsturz simulieren',
        execute: (args, print) => {
            document.body.innerHTML = `
                <div class="crash-overlay">
                    <div>SYSTEM FAILURE</div>
                    <div style="font-size:1rem; margin-top:20px;">
                        KERNEL PANIC<br>DELETING BACHELOR DEGREE...
                    </div>
                </div>`;
            setTimeout(() => location.reload(), 4000);
        }
    },
    'rm': { // Alias für Crash
        description: 'Dangerous',
        execute: (args, print) => {
            if(args[1] === '-rf' && (args[2] === '/' || args[2] === '*')) {
                commands.crash.execute(args, print);
            } else {
                print('Usage: rm -rf / (Do not do it!)', 'error');
            }
        }
    }
};