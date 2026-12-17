// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-disclosure` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-disclosure',
    properties: [
        'caretPosition',
        'caretVisible',
        'changed',
        'collapsed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'expanded',
        'isExpanded',
        'lang',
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
        'toggled',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'hide',
        'off',
        'on',
        'requestUpdate',
        'show',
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
export class DisclosureAccessor extends ElementAccessor {}
