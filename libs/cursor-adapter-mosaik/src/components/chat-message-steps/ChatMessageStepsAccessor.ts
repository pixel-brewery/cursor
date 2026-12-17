// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-message-steps` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-message-steps',
    properties: [
        'autoExpand',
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
        'isBusy',
        'isExpanded',
        'label',
        'lang',
        'steps',
        'summary',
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
        'steps',
        'summary',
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
export class ChatMessageStepsAccessor extends ElementAccessor {}
