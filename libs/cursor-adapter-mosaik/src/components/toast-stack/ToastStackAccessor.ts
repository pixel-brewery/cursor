// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-toast-stack` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-toast-stack',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'intl',
        'isExpanded',
        'lang',
        'maxDepth',
        'position',
        'stacking',
        'toasts',
        'trigger',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'isExpanded',
        'toasts',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'assignToSlot',
        'collapse',
        'emit',
        'expand',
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
export class ToastStackAccessor extends ElementAccessor {}
