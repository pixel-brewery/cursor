// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-pixel-transition` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-pixel-transition',
    properties: [
        'active',
        'changed',
        'columns',
        'connected',
        'controlValue',
        'desaturate',
        'dir',
        'disconnected',
        'dissolve',
        'fit',
        'intensity',
        'lang',
        'motionState',
        'pattern',
        'running',
        'sequence',
        'themeName',
        'trigger',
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
        'assignToSlot',
        'emit',
        'getSlotAssignments',
        'getSlotAssignmentsOf',
        'getSlotContent',
        'hasSlot',
        'hasSlotContent',
        'off',
        'on',
        'onSlotChanges',
        'requestUpdate',
        'toggle',
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class PixelTransitionAccessor extends ElementAccessor {}
