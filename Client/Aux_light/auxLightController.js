import { debug } from '../utils/logger.js';
import { vehicleAdapter } from '../Vehicle/vehicleAdapter.js';
import { ULS_AUX_LIGHTS } from '../../shared/constants.js';

class ULSAuxLightController {
    constructor() {
        this.state = {
            [ULS_AUX_LIGHTS.TAKEDOWN]: false,
            [ULS_AUX_LIGHTS.SCENE]: false
        };
    }

    toggle(type) {
        if (!(type in this.state)) return;

        const next = !this.state[type];
        this.state[type] = next;

        debug('Aux light toggled', { type, active: next });
        this._apply(type, next);
    }

    set(type, value) {
        if (!(type in this.state)) return;

        if (this.state[type] === value) return;
        this.state[type] = value;

        debug('Aux light set', { type, active: value });
        this._apply(type, value);
    }

    reset() {
        Object.keys(this.state).forEach(type => {
            this.state[type] = false;
            this._apply(type, false);
        });

        debug('Aux lights reset');
    }

    _apply(type, active) {
        switch (type) {
            case ULS_AUX_LIGHTS.TAKEDOWN:
                vehicleAdapter.setTakedown(active);
                break;

            case ULS_AUX_LIGHTS.SCENE:
                vehicleAdapter.setScene(active);
                break;
        }
    }
}

export const auxLightController = new ULSAuxLightController();
