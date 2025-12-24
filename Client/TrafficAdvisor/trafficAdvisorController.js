import { debug } from '../utils/logger.js';
import { ULS_TA_MODES } from '../../shared/constants.js';
import { patternRunner } from '../Core/patternRunner.js';
import { vehicleAdapter } from '../Vehicle/vehicleAdapter.js';

class ULSTrafficAdvisorController {
    constructor() {
        this.mode = ULS_TA_MODES.OFF;
        this.runner = new patternRunner('TRAFFIC_ADVISOR');
    }

    setMode(mode) {
        if (this.mode === mode) return;

        debug('TA mode changed', { from: this.mode, to: mode });
        this.mode = mode;

        this._apply();
    }

    cycleMode() {
        const order = [
            ULS_TA_MODES.OFF,
            ULS_TA_MODES.SYNC,
            ULS_TA_MODES.LEFT,
            ULS_TA_MODES.RIGHT
        ];

        const index = order.indexOf(this.mode);
        const next = order[(index + 1) % order.length];

        this.setMode(next);
    }

    reset() {
        this.mode = ULS_TA_MODES.OFF;
        this.runner.stop();
        debug('TA reset');
    }

    _apply() {
        this.runner.stop();

        if (this.mode === ULS_TA_MODES.OFF) {
            vehicleAdapter.clearTAExtras();
            return;
        }

        const pattern = TA_PATTERNS[this.mode];
        if (!pattern) {
            debug('TA pattern missing', { mode: this.mode });
            return;
        }

        this.runner.play(pattern);
    }
}

export const trafficAdvisorController = new ULSTrafficAdvisorController();
