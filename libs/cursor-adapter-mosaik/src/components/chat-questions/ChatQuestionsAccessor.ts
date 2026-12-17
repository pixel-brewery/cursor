// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chat-questions` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chat-questions',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'current',
        'dir',
        'disabled',
        'disconnected',
        'intl',
        'lang',
        'layout',
        'questions',
        'questionsAnswered',
        'state',
        'themeName',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'questions',
        'questionsAnswered',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'goTo',
        'next',
        'off',
        'on',
        'previous',
        'requestUpdate',
        'skipAll',
        'submit',
    ],
    events: ['changed', 'connected', 'disconnected', 'questionsAnswered'],
})
export class ChatQuestionsAccessor extends ElementAccessor {}
