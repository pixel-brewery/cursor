// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-question` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-question',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'header',
        'intl',
        'isNoteAllowed',
        'isOtherAllowed',
        'isSkippable',
        'kind',
        'label',
        'lang',
        'note',
        'options',
        'other',
        'questionAnswered',
        'response',
        'selectionMode',
        'state',
        'themeName',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'options',
        'questionAnswered',
        'response',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'answer',
        'emit',
        'move',
        'off',
        'on',
        'pick',
        'reopen',
        'requestUpdate',
        'skip',
    ],
    events: ['changed', 'connected', 'disconnected', 'questionAnswered'],
})
export class ChatQuestionAccessor extends ElementAccessor {}
