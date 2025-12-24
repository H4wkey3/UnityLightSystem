import * as alt from 'alt-client';
import { 
    ULS_STAGES, 
    ULS_STAGE_NAMES,
    ULS_STAGE2_MODES 
} from '../../shared/constants.js';
import { debug } from '../utils/logger.js';
import { safeExecute } from '../utils/errors.js';
import { patternRunner } from './patternRunner.js';
import { ULS_STAGE_SIREN_DEFAULT } from '../../shared/constants.js';
import { sirenController } from '../audio/sirenController.js';

export class ULSStageMachine {
    constructor() {
        this.currentStage = ULS_STAGES.OFF;
        this.stage2Mode = ULS_STAGE2_MODES.STATIC;
        this.vehicleCheckInterval = null;

        debug('StageMachine initialized');
    }

    setStage(targetStage) {
        safeExecute(() => {
            if (this.currentStage === targetStage) return;

            const prev = this.currentStage;
            this.currentStage = targetStage;

            debug('Stage changed', {
                from: ULS_STAGE_NAMES[prev],
                to: ULS_STAGE_NAMES[targetStage]
            });

            this.handleStageSideEffects(targetStage);
            this.onStageChanged(prev, targetStage);
        }, 'ULSStageMachine.setStage');
    }

    handleStageSideEffects(stage) {
        if (stage === ULS_STAGES.CODE2) {
            this.startStage2Watcher();
        } else {
            this.stopStage2Watcher();
        }
    }

    startStage2Watcher() {
        if (this.vehicleCheckInterval) return;

        debug('Stage 2 watcher started');

        this.vehicleCheckInterval = alt.setInterval(() => {
            const player = alt.Player.local;
            if (!player.vehicle) return;

            const speed = player.vehicle.speed;
            const newMode = speed > 1
                ? ULS_STAGE2_MODES.MOVE
                : ULS_STAGE2_MODES.STATIC;

            if (newMode !== this.stage2Mode) {
                this.stage2Mode = newMode;
                debug('Stage 2 mode switched', {
                    mode: this.stage2Mode
                });
                this.onStage2ModeChanged(this.stage2Mode);
            }
        }, 500);
    }

  
    stopStage2Watcher() {
        if (!this.vehicleCheckInterval) return;

        alt.clearInterval(this.vehicleCheckInterval);
        this.vehicleCheckInterval = null;
        this.stage2Mode = ULS_STAGE2_MODES.STATIC;

        debug('Stage 2 watcher stopped');
    }

      onStageChanged(prev, next) {
        patternRunner.update(this.currentStage, this.stage2Mode)
        const siren = ULS_STAGE_SIREN_DEFAULT[next];
        if (siren) {
            sirenController.setDefault(siren.mode,siren.rumbler):
        }
    }

    onStage2ModeChanged(mode){
        patternRunner.update(this.currentStage, this.stage2Mode)
    }
}
