// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-code-block` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-code-block',
    properties: [
        'changed',
        'code',
        'connected',
        'controlValue',
        'copied',
        'dir',
        'disconnected',
        'fileName',
        'intl',
        'isCopied',
        'lang',
        'language',
        'themeName',
        'wrap',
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
export class ChatCodeBlockAccessor extends ElementAccessor {}
