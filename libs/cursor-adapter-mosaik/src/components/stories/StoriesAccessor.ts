// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-stories` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-stories',
    properties: [
        'activeGroup',
        'activeItem',
        'changed',
        'closeable',
        'closed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'groups',
        'interval',
        'intl',
        'isPlaying',
        'lang',
        'loop',
        'muted',
        'paused',
        'storiesEnded',
        'storyEnded',
        'storyStarted',
        'themeName',
    ],
    readOnlyProperties: [
        'activeItem',
        'changed',
        'closed',
        'connected',
        'controlValue',
        'disconnected',
        'groups',
        'isPlaying',
        'storiesEnded',
        'storyEnded',
        'storyStarted',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'close',
        'emit',
        'next',
        'nextGroup',
        'off',
        'on',
        'previous',
        'previousGroup',
        'requestUpdate',
    ],
    events: [
        'changed',
        'closed',
        'connected',
        'disconnected',
        'storiesEnded',
        'storyEnded',
        'storyStarted',
    ],
})
export class StoriesAccessor extends ElementAccessor {}
