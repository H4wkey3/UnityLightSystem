export const ULS_STAGES = {
    OFF: 0,
    CRUISE: 1,
    STAGE_1: 2,
    STAGE_2: 3,
    STAGE_3: 4
};

export const ULS_STAGE_NAMES = {
    0: 'OFF',
    1: 'CRUISE',
    2: 'STAGE_1',
    3: 'STAGE_2',
    4: 'STAGE_3'
};

export const ULS_AUX_LIGHTS ={
    TAKEDOWN: 'TAKEDOWN',
    SCENE: 'SCENE',
    TA: 'TA'
};

export const ULS_TA_MODES = {
    OFF: 'OFF',
    SYNC: 'SYNC',
    LEFT: 'LEFT',
    RIGHT: 'RIGHT'
};

export const ULS_SIREN_MODES = {
    OFF: 'OFF',
    WAIL: 'WAIL',
    YELP: 'YELP',
    HILO: 'HILO',
    PHASER: 'PHASER'
};

export const ULS_SIREN_MODIFIERS = {
    RUMBLER: 'RUMBLER'
};

export const ULS_STAGE_SIREN_DEFAULT = {
    [ULS_STAGES.OFF]: { mode: 'OFF', rumbler: false },
    [ULS_STAGES.CRUISE]: { mode: 'OFF', rumbler: false },
    [ULS_STAGES.STAGE_1]: { mode: 'OFF', rumbler: false },
    [ULS_STAGES.STAGE_2]: { mode: 'OFF', rumbler: false },
    [ULS_STAGES.STAGE_3]: { mode: 'WAIL', rumbler: false }
};

