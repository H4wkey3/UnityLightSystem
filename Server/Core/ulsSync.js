import * as alt from 'alt-server';
import { ULS_EVENTS } from '../../shared/events.js';
import { debug, warn } from '../utils/logger.js';

// Speichert Stage und Stage2Mode pro Spieler
const playerStates = new Map();

/**
 * Client sagt: „Ich will Stage setzen“
 */
alt.onClient(ULS_EVENTS.SET_STAGE, (player, stage, stage2Mode) => {
    if (!player || stage === undefined) return;

    // Optional: Berechtigung prüfen (nur LEOs)
    // if (!player.isPolice) return;

    playerStates.set(player, {
        stage,
        stage2Mode
    });

    debug('Stage set received', {
        player: player.id,
        stage,
        stage2Mode
    });

    // Broadcast an alle Clients
    alt.emitClient(null, ULS_EVENTS.SYNC_STAGE, player.id, stage, stage2Mode);
});

/**
 * Optional: Cleanup bei Disconnect
 */
alt.on('playerDisconnect', (player) => {
    playerStates.delete(player);
    debug('Player disconnected - State cleared', { player: player.id });
});

