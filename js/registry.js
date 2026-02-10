import * as BaseCommands from './commands/base.js';
import * as FunCommands from './commands/fun.js';

export const commandRegistry = {};

function register(module) {
    for (const [key, cmdObj] of Object.entries(module.commands)) {
        commandRegistry[key] = cmdObj;
    }
}

// Module laden
register(BaseCommands);
register(FunCommands);