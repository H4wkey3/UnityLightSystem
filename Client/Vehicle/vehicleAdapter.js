import * as alt from 'alt-client';
import { debug, warn } from '../utils/logger.js';
import { safeExecute } from '../utils/errors.js';

class ULSVehicleAdapter {
    constructor() {
        this.vehicle = null;
    }

    /**
     * Setzt das aktuell aktive Fahrzeug
     */
    attach(vehicle) {
        this.vehicle = vehicle;
        debug('Vehicle attached', {
            id: vehicle?.scriptID,
            model: vehicle?.model
        });
    }

    detach() {
        debug('Vehicle detached');
        this.vehicle = null;
    }

    isReady() {
        return !!this.vehicle;
    }

    /* =======================
       🔧 Licht / Extras API
       ======================= */

    setExtra(extraId, state) {
        if (!this.vehicle) return;

        safeExecute(() => {
            this.vehicle.setExtra(extraId, !state);
            debug('Extra toggled', {
                extra: extraId,
                state
            });
        }, 'ULSVehicleAdapter.setExtra');
    }

    setExtras(map) {
        if (!this.vehicle) return;

        Object.entries(map).forEach(([id, state]) => {
            this.setExtra(Number(id), state);
        });
    }

    /* =======================
       🔊 Sirenen / Signale
       ======================= */

    setSiren(state) {
        if (!this.vehicle) return;

        this.vehicle.setSirenActive(state);

        debug('Siren set', { state });
    }

    setIndicator(left, right) {
        if (!this.vehicle) return;

        this.vehicle.setIndicatorLights(left, right);
        debug('Indicators set', { left, right });
    }

setTakedown(active) {
    // Beispiel: Extra 9
    this.setExtra(9, active);
}

setScene(active) {
    // Beispiel: Scene links/rechts/hinten
    this.setExtra(10, active);
    this.setExtra(11, active);
}    
    /* =======================
       🧹 Reset
       ======================= */

    resetAll() {
        if (!this.vehicle) return;

        debug('Vehicle reset requested');

        // später: bekannte Extras resetten
        this.setSiren(false);
    }
    clearTAExtras() {
    // Beispiel-Extras
    this.setExtra(7, false);
    this.setExtra(8, false);
}

export const vehicleAdapter = new ULSVehicleAdapter();