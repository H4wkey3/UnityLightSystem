import { ULSStageMachine } from './stageMachine.js';
import { debug } from '../utils/logger.js';

class ULSManager {
    constructor() {
        this.stageMachine = new ULSStageMachine();
        debug('ULS Manager ready');
    }

    setStage(stage) {
        this.stageMachine.setStage(stage);
    }

    nextStage() {
        this.stageMachine.next();
    }

    previousStage() {
        this.stageMachine.previous();
    }
}

export const ulsManager = new ULSManager();
