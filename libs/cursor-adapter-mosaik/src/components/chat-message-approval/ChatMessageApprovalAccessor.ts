// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-approval` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-approval',
    properties: [
        'approved',
        'changed',
        'connected',
        'controlValue',
        'denied',
        'description',
        'dir',
        'disabled',
        'disconnected',
        'icon',
        'intl',
        'label',
        'lang',
        'state',
        'themeName',
    ],
    readOnlyProperties: [
        'approved',
        'changed',
        'connected',
        'controlValue',
        'denied',
        'disconnected',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'approve',
        'assignToSlot',
        'deny',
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
    events: ['approved', 'changed', 'connected', 'denied', 'disconnected'],
})
export class ChatMessageApprovalAccessor extends ElementAccessor {}
