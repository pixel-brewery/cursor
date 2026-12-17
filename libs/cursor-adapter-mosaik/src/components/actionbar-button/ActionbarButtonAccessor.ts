// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-actionbar-button` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-actionbar-button',
    properties: [
        'appearance',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'icon',
        'iconPosition',
        'iconSize',
        'isFocused',
        'isPressed',
        'label',
        'lang',
        'ripple',
        'size',
        'themeName',
        'toggle',
        'type',
        'value',
        'variant',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'focus',
        'off',
        'on',
        'requestUpdate',
    ],
    events: ['changed', 'click', 'connected', 'disconnected'],
})
export class ActionbarButtonAccessor extends ElementAccessor {}
