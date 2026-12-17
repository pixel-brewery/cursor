// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-step` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-step',
    properties: [
        'changed',
        'collapsed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'duration',
        'expanded',
        'icon',
        'intl',
        'isExpanded',
        'label',
        'lang',
        'state',
        'stateLabel',
        'themeName',
        'toggled',
    ],
    readOnlyProperties: [
        'changed',
        'collapsed',
        'connected',
        'controlValue',
        'disconnected',
        'expanded',
        'stateLabel',
        'toggled',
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
export class ChatMessageStepAccessor extends ElementAccessor {}
