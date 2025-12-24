import * as alt from 'alt-server';

export const log = (level, message, data = null) => {
    const prefix = `[ULS][${level}]`;
    if (data) {
        alt.log(`${prefix} ${message} | ${JSON.stringify(data)}`);
    } else {
        alt.log(`${prefix} ${message}`);
    }
};

export const debug = (msg, data) => log('DEBUG', msg, data);
export const info  = (msg, data) => log('INFO',  msg, data);
export const warn  = (msg, data) => log('WARN',  msg, data);
export const error = (msg, data) => log('ERROR', msg, data);