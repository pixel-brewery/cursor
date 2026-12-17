// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-stories-tray` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-stories-tray',
    properties: [
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'intl',
        'label',
        'lang',
        'themeName',
        'virtualized',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'off',
        'on',
        'requestUpdate',
        'scrollBack',
        'scrollForward',
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class StoriesTrayAccessor extends ElementAccessor {}
