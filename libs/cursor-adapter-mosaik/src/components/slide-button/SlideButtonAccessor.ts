// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-slide-button` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-slide-button',
    properties: [
        'appearance',
        'changed',
        'confirmed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'icon',
        'intl',
        'isConfirmed',
        'isFocused',
        'label',
        'lang',
        'size',
        'themeName',
        'threshold',
        'variant',
    ],
    readOnlyProperties: [
        'changed',
        'confirmed',
        'connected',
        'controlValue',
        'disconnected',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'focus',
        'off',
        'on',
        'requestUpdate',
        'reset',
    ],
    events: ['changed', 'confirmed', 'connected', 'disconnected'],
})
export class SlideButtonAccessor extends ElementAccessor {}
