// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-audio-visualizer` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-audio-visualizer',
    properties: [
        'analysing',
        'appearance',
        'audioVisualizerFailed',
        'bands',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'gain',
        'isBusy',
        'lang',
        'level',
        'mirror',
        'motionState',
        'paused',
        'running',
        'stream',
        'themeName',
        'values',
        'variant',
    ],
    readOnlyProperties: [
        'analysing',
        'audioVisualizerFailed',
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'motionState',
        'running',
    ],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['audioVisualizerFailed', 'changed', 'connected', 'disconnected'],
})
export class AudioVisualizerAccessor extends ElementAccessor {}
