import * as alt from 'alt-client';
import { ULS_EVENTS } from '../../shared/events.js';
import { ULS_STAGES, ULS_STAGE2_MODES } from '../../shared/constants.js';
import { debug } from '../utils/logger.js';

/**
 * Sagen wir, Spieler drückt Taste → Stage wechseln
 */
export function setStage(stage, stage2Mode = ULS_STAGE2_MODES.STATIC) {
    debug('Sending stage to server', { stage, stage2Mode });
    alt.emitServer(ULS_EVENTS.SET_STAGE, stage, stage2Mode);
}
