// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-contour` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-contour',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'interaction',
        'lang',
        'lines',
        'motionState',
        'running',
        'speed',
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
export class ContourAccessor extends ElementAccessor {}
