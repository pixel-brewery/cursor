// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-actionbar-flyout` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-actionbar-flyout',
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
        'isOpen',
        'isPressed',
        'label',
        'lang',
        'openChanged',
        'placement',
        'ripple',
        'size',
        'staysOpen',
        'themeName',
        'toggle',
        'type',
        'value',
        'variant',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'openChanged',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'close',
        'emit',
        'focus',
        'off',
        'on',
        'open',
        'requestUpdate',
    ],
    events: ['changed', 'connected', 'disconnected', 'openChanged'],
})
export class ActionbarFlyoutAccessor extends ElementAccessor {}
