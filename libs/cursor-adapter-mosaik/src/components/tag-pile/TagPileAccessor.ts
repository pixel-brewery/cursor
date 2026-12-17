// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-tag-pile` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-tag-pile',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'interaction',
        'lang',
        'motionState',
        'running',
        'themeName',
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
        'drop',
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
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class TagPileAccessor extends ElementAccessor {}
