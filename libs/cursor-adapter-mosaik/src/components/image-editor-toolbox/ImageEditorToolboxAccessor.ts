// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-image-editor-toolbox` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-image-editor-toolbox',
    properties: [
        'changed',
        'colors',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'editor',
        'fontSizes',
        'intl',
        'lang',
        'placement',
        'stamps',
        'strokeWidths',
        'themeName',
        'tools',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['changed', 'connected', 'disconnected'],
})
export class ImageEditorToolboxAccessor extends ElementAccessor {}
