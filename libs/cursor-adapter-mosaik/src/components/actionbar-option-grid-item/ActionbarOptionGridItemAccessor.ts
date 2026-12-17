// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-actionbar-option-grid-item` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-actionbar-option-grid-item',
    properties: [
        'activated',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'icon',
        'iconPosition',
        'iconSize',
        'isChecked',
        'label',
        'lang',
        'themeName',
        'value',
    ],
    readOnlyProperties: [
        'activated',
        'changed',
        'connected',
        'controlValue',
        'disconnected',
    ],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['activated', 'changed', 'connected', 'disconnected'],
})
export class ActionbarOptionGridItemAccessor extends ElementAccessor {}
