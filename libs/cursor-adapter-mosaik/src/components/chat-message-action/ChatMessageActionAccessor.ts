// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-action` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-action',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'copied',
        'copyText',
        'dir',
        'disabled',
        'disconnected',
        'icon',
        'intl',
        'isCopied',
        'label',
        'lang',
        'themeName',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'copied',
        'disconnected',
        'isCopied',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'copy',
        'emit',
        'off',
        'on',
        'requestUpdate',
    ],
    events: ['changed', 'connected', 'copied', 'disconnected'],
})
export class ChatMessageActionAccessor extends ElementAccessor {}
