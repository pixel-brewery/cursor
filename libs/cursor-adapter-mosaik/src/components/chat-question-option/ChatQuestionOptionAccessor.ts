// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-question-option` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-question-option',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'description',
        'dir',
        'disabled',
        'disconnected',
        'icon',
        'intl',
        'isChecked',
        'isRecommended',
        'label',
        'lang',
        'themeName',
        'value',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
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
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class ChatQuestionOptionAccessor extends ElementAccessor {}
