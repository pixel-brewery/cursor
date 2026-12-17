// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-source` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-source',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'description',
        'dir',
        'disconnected',
        'href',
        'icon',
        'image',
        'index',
        'intl',
        'label',
        'lang',
        'target',
        'themeName',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['changed', 'click', 'connected', 'disconnected'],
})
export class ChatMessageSourceAccessor extends ElementAccessor {}
