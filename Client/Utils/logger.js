import * as alt from 'alt-client';

const LEVELS =['DEBUG','INFO','WARN','ERROR'];

export function log(level, message, data = null){
    const prefix = `[ULS] [${level}]`;
    if (data) {
        alt.log(`${prefix} ${message} | ${JSON.stringify(data)}`);
    } else {
        alt.log(`${prefix} ${message}`);
    }
}

export const debug = (m, d) => log('DEBUG', m, d);
export const info  = (m, d) => log('INFO',  m, d);
export const warn  = (m, d) => log('WARN',  m, d);
export const error = (m, d) => log('ERROR', m, d);
