import * as alt from 'alt-client';
import { ULS_EVENTS } from '../../shared/events.js';
import { patternRunner } from './patternRunner.js';
import { debug } from '../utils/logger.js';

/**
 * Wenn der Server eine Stage aktualisiert hat
 */
alt.on(ULS_EVENTS.SYNC_STAGE, (playerId, stage, stage2Mode) => {
    debug('Stage sync received', { playerId, stage, stage2Mode });

    const localPlayer = alt.Player.local;
    if (localPlayer.id !== playerId) {
        // Andere Spieler, optional: visuelle Lightbars
        // Für jetzt: nur Debug
        return;
    }

    // Für mich selbst: PatternRunner updaten
    patternRunner.update(stage, stage2Mode);
});
