import { debug } from '../utils/logger.js';
import { stageMachine } from '../Core/stageMachine.js';
import { sirenController } from '../audio/sirenController.js';
import { trafficAdvisorController } from '../ta/trafficAdvisorController.js';
import { auxLightController } from '../aux/auxLightController.js';
import { ULS_ACTIONS } from './actionTypes.js';
import { ULS_SIREN_MODES } from '../../shared/constants.js';

class ULSActionDispatcher {
    dispatch(action) {
        debug('ULS action dispatched', action);

        switch (action) {
            case ULS_ACTIONS.STAGE_UP:
                stageMachine.nextStage();
                break;

            case ULS_ACTIONS.STAGE_DOWN:
                stageMachine.prevStage();
                break;

            case ULS_ACTIONS.SIREN_WAIL_TOGGLE:
                sirenController.setManual(ULS_SIREN_MODES.WAIL);
                break;

            case ULS_ACTIONS.SIREN_PHASER_TOGGLE:
                sirenController.setManual(ULS_SIREN_MODES.PHASER);
                break;

            case ULS_ACTIONS.SIREN_YELP_DOWN:
                sirenController.setManual(ULS_SIREN_MODES.YELP);
                break;

            case ULS_ACTIONS.SIREN_YELP_UP:
                sirenController.clearManualOverride();
                break;

            case ULS_ACTIONS.SIREN_RUMBLER_TOGGLE:
                sirenController.toggleRumbler();
                break;

            case ULS_ACTIONS.TA_CYCLE:
                trafficAdvisorController.cycleMode();
                break;

            case ULS_ACTIONS.AUX_TAKEDOWN_TOGGLE:
                auxLightController.toggle('TAKEDOWN');
                break;

            case ULS_ACTIONS.AUX_SCENE_TOGGLE:
                auxLightController.toggle('SCENE');
                break;
        }
    }
}

export const actionDispatcher = new ULSActionDispatcher();
