// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-particles` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-particles',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'effect',
        'interaction',
        'lang',
        'motionState',
        'quantity',
        'ripple',
        'running',
        'size',
        'speed',
        'src',
        'text',
        'themeName',
        'variant',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'motionState',
        'running',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'burst',
        'emit',
        'off',
        'on',
        'requestUpdate',
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class ParticlesAccessor extends ElementAccessor {}
