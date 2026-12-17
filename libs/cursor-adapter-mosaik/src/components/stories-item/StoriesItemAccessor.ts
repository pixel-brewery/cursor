// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-stories-item` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-stories-item',
    properties: [
        'caption',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'duration',
        'held',
        'intl',
        'isActive',
        'itemKey',
        'label',
        'lang',
        'poster',
        'progress',
        'src',
        'themeName',
        'type',
        'unavailable',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'isActive',
        'progress',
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
        'restart',
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class StoriesItemAccessor extends ElementAccessor {}
