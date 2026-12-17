// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-pane-switch` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-pane-switch',
    properties: [
        'activePane',
        'appearance',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'intl',
        'lang',
        'paneChanged',
        'primaryLabel',
        'secondaryLabel',
        'themeName',
        'variant',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'paneChanged',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'off',
        'on',
        'requestUpdate',
        'showPrimary',
        'showSecondary',
    ],
    events: ['changed', 'connected', 'disconnected', 'paneChanged'],
})
export class PaneSwitchAccessor extends ElementAccessor {}
