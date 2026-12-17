// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-markdown` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-markdown',
    properties: [
        'changed',
        'citations',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'isBusy',
        'lang',
        'text',
        'themeName',
    ],
    readOnlyProperties: [
        'changed',
        'citations',
        'connected',
        'controlValue',
        'disconnected',
    ],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['changed', 'connected', 'disconnected'],
})
export class ChatMessageMarkdownAccessor extends ElementAccessor {}
