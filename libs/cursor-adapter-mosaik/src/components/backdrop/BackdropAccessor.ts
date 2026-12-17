// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-backdrop` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-backdrop',
    properties: [
        'animationPropertyPrefix',
        'animationTarget',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'enter',
        'exit',
        'hidden',
        'lang',
        'themeName',
    ],
    readOnlyProperties: [
        'animationPropertyPrefix',
        'animationTarget',
        'changed',
        'connected',
        'controlValue',
        'disconnected',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'off',
        'on',
        'onEnterAnimation',
        'onExitAnimation',
        'play',
        'requestUpdate',
        'resolveEnterAnimation',
        'resolveExitAnimation',
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class BackdropAccessor extends ElementAccessor {}
