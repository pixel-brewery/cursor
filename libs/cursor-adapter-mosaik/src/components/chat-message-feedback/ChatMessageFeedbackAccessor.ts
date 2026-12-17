// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-feedback` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-feedback',
    properties: [
        'changed',
        'closeable',
        'closed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'feedbackChanged',
        'intl',
        'lang',
        'themeName',
        'value',
    ],
    readOnlyProperties: [
        'changed',
        'closed',
        'connected',
        'controlValue',
        'disconnected',
        'feedbackChanged',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'close',
        'emit',
        'off',
        'on',
        'rate',
        'requestUpdate',
    ],
    events: ['changed', 'closed', 'connected', 'disconnected', 'feedbackChanged'],
})
export class ChatMessageFeedbackAccessor extends ElementAccessor {}
