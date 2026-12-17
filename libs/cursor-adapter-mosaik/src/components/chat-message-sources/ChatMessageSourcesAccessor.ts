// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-sources` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-sources',
    properties: [
        'changed',
        'collapsed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'expanded',
        'intl',
        'isExpanded',
        'lang',
        'max',
        'overflowCount',
        'sources',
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
        'overflowCount',
        'sources',
        'toggled',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'collapse',
        'emit',
        'expand',
        'off',
        'on',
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
export class ChatMessageSourcesAccessor extends ElementAccessor {}
