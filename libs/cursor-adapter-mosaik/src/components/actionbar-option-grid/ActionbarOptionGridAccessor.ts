// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-actionbar-option-grid` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-actionbar-option-grid',
    properties: [
        'changed',
        'columns',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'label',
        'lang',
        'optionChanged',
        'themeName',
        'value',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'optionChanged',
    ],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['changed', 'connected', 'disconnected', 'optionChanged'],
})
export class ActionbarOptionGridAccessor extends ElementAccessor {}
