import * as alt from 'alt-client';
import { vehicleAdapter } from '../vehicle/vehicleAdapter.js';

export async function run(token, shouldContinue) {
    let toggle = false;

    while (shouldContinue()) {
        toggle = !toggle;

        vehicleAdapter.setExtra(1, toggle);
        vehicleAdapter.setExtra(2, !toggle);

        await alt.Utils.wait(250);
    }
}