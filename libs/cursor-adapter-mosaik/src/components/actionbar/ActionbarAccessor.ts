// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-actionbar` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-actionbar',
    properties: [
        'changed',
        'collapseDelay',
        'collapsed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'expandDirection',
        'expandable',
        'expanded',
        'fit',
        'intl',
        'isExpanded',
        'lang',
        'orientation',
        'overflow',
        'overflowItems',
        'overflowMode',
        'showScrollButtons',
        'showScrollbar',
        'size',
        'themeName',
        'toggled',
        'wrap',
    ],
    readOnlyProperties: [
        'changed',
        'collapsed',
        'connected',
        'controlValue',
        'disconnected',
        'expanded',
        'overflowItems',
        'toggled',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'assignToSlot',
        'collapse',
        'emit',
        'expand',
        'getScrollableElement',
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
    events: [
        'changed',
        'collapsed',
        'connected',
        'disconnected',
        'expanded',
        'toggled',
    ],
})
export class ActionbarAccessor extends ElementAccessor {}
