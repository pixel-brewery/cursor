// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-dither` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-dither',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'interaction',
        'invert',
        'lang',
        'motionState',
        'running',
        'source',
        'speed',
        'src',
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
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['changed', 'connected', 'disconnected'],
})
export class DitherAccessor extends ElementAccessor {}
