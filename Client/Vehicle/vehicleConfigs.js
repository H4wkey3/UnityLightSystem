import { debug } from '../utils/logger.js';
import { ULS_PATTERN_TYPES } from '../../shared/types.js';
import { sirenController } from '../audio/sirenController.js';
const vehicleConfigs = new Map();

/**
 * Fahrzeugregistrierung
 * key = Fahrzeugmodell (alt:V hash / model)
 */
export function registerVehicleConfig(model, config) {
    vehicleConfigs.set(model, config);
    debug('Vehicle config registered', { model, config });
}

/**
 * Lade config für Fahrzeug
 */
export function getVehicleConfig(vehicle) {
    if (!vehicle) return null;

    const model = vehicle.model;
    if (!vehicleConfigs.has(model)) return null;

    return vehicleConfigs.get(model);
}

alt.on('enteredVehicle', () => {
    sirenController.reset();
});

alt.on('leftVehicle', () => {
    sirenController.reset();
});

clearTAExtras() {
    // Beispiel-Extras
    this.setExtra(7, false);
    this.setExtra(8, false);
}