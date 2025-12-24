import { debug } from '../utils/logger.js';
import { ULS_STAGES, ULS_STAGE2_MODES } from '../../shared/constants.js';
import { ULS_PATTERN_TYPES } from '../../shared/types.js';

class ULSPatternRunner {
    constructor() {
        this.activePattern = ULS_PATTERN_TYPES.NONE;
        this.patternToken = 0;

        debug('PatternRunner initialized');
    }

    /**
     * Entscheidet, welches Pattern laufen soll
     */
    resolvePattern(stage, stage2Mode) {
        if (stage === ULS_STAGES.OFF) return ULS_PATTERN_TYPES.NONE;
        if (stage === ULS_STAGES.CRUISE) return ULS_PATTERN_TYPES.CRUISE;

        if (stage === ULS_STAGES.CODE2) {
            return stage2Mode === ULS_STAGE2_MODES.MOVE
                ? ULS_PATTERN_TYPES.CODE2_MOVE
                : ULS_PATTERN_TYPES.CODE2_STATIC;
        }

        if (stage === ULS_STAGES.CODE3) return ULS_PATTERN_TYPES.CODE3;

        return ULS_PATTERN_TYPES.NONE;
    }

    /**
     * Öffentlicher Einstieg
     */
    update(stage, stage2Mode) {
        const nextPattern = this.resolvePattern(stage, stage2Mode);

        if (nextPattern === this.activePattern) return;

        this.stopCurrentPattern();
        this.startPattern(nextPattern);
    }

    stopCurrentPattern() {
        this.patternToken++;
        debug('Pattern stopped', { pattern: this.activePattern });
        this.activePattern = ULS_PATTERN_TYPES.NONE;
    }

    startPattern(pattern) {
        if (pattern === ULS_PATTERN_TYPES.NONE) return;

        this.activePattern = pattern;
        const token = ++this.patternToken;

        debug('Pattern started', { pattern });

        this.runPatternLoop(pattern, token);
    }

    /**
     * Simulierter Pattern-Loop
     * (echte Light-Logik kommt später)
     */
    async runPatternLoop(pattern, token) {
        while (this.patternToken === token) {
            debug('Pattern tick', { pattern });

            // Platzhalter-Tick
            await alt.Utils.wait(500);
        }
    }
}

export const patternRunner = new ULSPatternRunner();