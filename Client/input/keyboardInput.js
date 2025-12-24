import * as alt from 'alt-client';
import { actionDispatcher } from './actionDispatcher.js';
import { ULS_ACTIONS } from './actionTypes.js';
import { debug } from '../utils/logger.js';

const KEY_MAP = {
    107: ULS_ACTIONS.STAGE_UP,          // NUM +
    109: ULS_ACTIONS.STAGE_DOWN,        // NUM -

    81: ULS_ACTIONS.SIREN_WAIL_TOGGLE,  // Q
    82: ULS_ACTIONS.SIREN_PHASER_TOGGLE,// R
    71: ULS_ACTIONS.SIREN_RUMBLER_TOGGLE,// G

    66: ULS_ACTIONS.TA_CYCLE,           // B

    76: ULS_ACTIONS.AUX_TAKEDOWN_TOGGLE,// L
    75: ULS_ACTIONS.AUX_SCENE_TOGGLE    // K
};

alt.on('keydown', (key) => {
    if (KEY_MAP[key]) {
        actionDispatcher.dispatch(KEY_MAP[key]);
    }

    // Yelp HOLD
    if (key === 69) {
        actionDispatcher.dispatch(ULS_ACTIONS.SIREN_YELP_DOWN);
    }
});

alt.on('keyup', (key) => {
    if (key === 69) {
        actionDispatcher.dispatch(ULS_ACTIONS.SIREN_YELP_UP);
    }
});

debug('Keyboard input initialized');
