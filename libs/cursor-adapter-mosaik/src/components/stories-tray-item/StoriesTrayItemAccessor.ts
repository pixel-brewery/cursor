// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-stories-tray-item` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-stories-tray-item',
    properties: [
        'activated',
        'blurred',
        'changed',
        'connected',
        'controlValue',
        'count',
        'dir',
        'disabled',
        'disconnected',
        'intl',
        'label',
        'lang',
        'seen',
        'src',
        'themeName',
        'unseen',
    ],
    readOnlyProperties: [
        'activated',
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'unseen',
    ],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['activated', 'changed', 'connected', 'disconnected'],
})
export class StoriesTrayItemAccessor extends ElementAccessor {}
