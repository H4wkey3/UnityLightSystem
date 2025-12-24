import * as alt from 'alt-client';
import { vehicleAdapter } from './vehicleAdapter.js';
import { debug } from '../utils/logger.js';
import { getVehicleConfig } from './vehicleConfigs.js';
import { patternRunner } from '../core/patternRunner.js';

alt.on('enteredVehicle', (vehicle) => {
    debug('Entered vehicle', { model: vehicle.model });

    vehicleAdapter.attach(vehicle);

    const config = getVehicleConfig(vehicle);
    if (!config) return;

    debug('Applying vehicle config', config);

    // Extras setzen
    if (config.extras) {
        config.extras.forEach(id => vehicleAdapter.setExtra(id, true));
    }

    // Sirene setzen
    if (config.siren) vehicleAdapter.setSiren(true);

    // Indicators setzen
    if (config.indicators) {
        vehicleAdapter.setIndicator(
            config.indicators.left,
            config.indicators.right
        );
    }

    // Pattern starten
    if (config.defaultPattern) {
        patternRunner.update(config.defaultPattern, 'STATIC'); // Stage2Mode default
    }
});

alt.on('leftVehicle', () => {
    debug('Left vehicle');
    vehicleAdapter.detach();
});
