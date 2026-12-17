// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-branch` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-branch',
    properties: [
        'branchChanged',
        'changed',
        'connected',
        'controlValue',
        'count',
        'dir',
        'disabled',
        'disconnected',
        'index',
        'intl',
        'lang',
        'themeName',
    ],
    readOnlyProperties: [
        'branchChanged',
        'changed',
        'connected',
        'controlValue',
        'disconnected',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'next',
        'off',
        'on',
        'previous',
        'requestUpdate',
    ],
    events: ['branchChanged', 'changed', 'connected', 'disconnected'],
})
export class ChatMessageBranchAccessor extends ElementAccessor {}
