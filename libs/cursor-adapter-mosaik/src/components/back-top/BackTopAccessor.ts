// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-back-top` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-back-top',
    properties: [
        'animationPropertyPrefix',
        'animationTarget',
        'changed',
        'connected',
        'control',
        'controlValue',
        'dir',
        'disconnected',
        'enter',
        'exit',
        'for',
        'intl',
        'lang',
        'offset',
        'position',
        'restored',
        'revealAfter',
        'size',
        'themeName',
        'to',
    ],
    readOnlyProperties: [
        'animationPropertyPrefix',
        'animationTarget',
        'changed',
        'connected',
        'control',
        'controlValue',
        'disconnected',
        'position',
        'restored',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'attach',
        'detach',
        'emit',
        'off',
        'on',
        'play',
        'requestUpdate',
        'resolveEnterAnimation',
        'resolveExitAnimation',
    ],
    events: ['changed', 'connected', 'disconnected', 'restored'],
})
export class BackTopAccessor extends ElementAccessor {}
