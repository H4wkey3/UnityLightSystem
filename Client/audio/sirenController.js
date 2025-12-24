import { debug } from '../utils/logger.js';
import { vehicleAdapter } from '../Vehicle/vehicleAdapter.js';
import {ULS_SIREN_MODES} from '../../shared/constants.js';

class ULSSirenController {
    constructor() {
        this.state = {
            mode: ULS_SIREN_MODES.OFF,
            rumbler: false,
            manualOverride: false
        };
    }

    /**
     * Set siren (Stage-driven)
     */
    setDefault(mode, rumbler = false) {
        if (this.state.manualOverride) {
            debug('Siren default ignored (manual override active)');
            return;
        }

        this._apply(mode, rumbler, false);
    }

    /**
     * Manual siren change (Keybinds)
     */
    setManual(mode, rumbler = this.state.rumbler) {
        this._apply(mode, rumbler, true);
    }

    /**
     * Toggle rumbler on current siren
     */
    toggleRumbler() {
        if (this.state.mode === ULS_SIREN_MODES.OFF) return;

        this._apply(
            this.state.mode,
            !this.state.rumbler,
            true
        );
    }

    /**
     * Reset override (Stage regains control)
     */
    clearManualOverride() {
        this.state.manualOverride = false;
        debug('Siren manual override cleared');
    }

    /**
     * Full reset (vehicle change)
     */
    reset() {
        this.state = {
            mode: ULS_SIREN_MODES.OFF,
            rumbler: false,
            manualOverride: false
        };

        vehicleAdapter.setSiren(false);
        debug('Siren reset');
    }

    /**
     * INTERNAL APPLY
     */
    _apply(mode, rumbler, manual) {
        if (
            this.state.mode === mode &&
            this.state.rumbler === rumbler &&
            this.state.manualOverride === manual
        ) return;

        this.state = {
            mode,
            rumbler,
            manualOverride: manual
        };

        debug('Siren state updated', this.state);

        this._applyToVehicle();
    }

    /**
     * Apply to alt:V vehicle
     * (Placeholder for future custom sounds)
     */
    _applyToVehicle() {
        if (this.state.mode === ULS_SIREN_MODES.OFF) {
            vehicleAdapter.setSiren(false);
            return;
        }

        vehicleAdapter.setSiren(true);

        // Rumbler placeholder
        if (this.state.rumbler) {
            debug('Rumbler active (placeholder)');
            // später: Low-Frequency Sound / Meta
        }
    }
}

export const sirenController = new ULSSirenController();
