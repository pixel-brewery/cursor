// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-text-diff` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-text-diff',
    properties: [
        'afterText',
        'beforeText',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'intl',
        'lang',
        'showUnchanged',
        'themeName',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['changed', 'connected', 'disconnected'],
})
export class TextDiffAccessor extends ElementAccessor {}
