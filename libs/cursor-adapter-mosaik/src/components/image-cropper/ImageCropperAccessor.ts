// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-image-cropper` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-image-cropper',
    properties: [
        'alt',
        'aspectRatio',
        'changed',
        'connected',
        'controlValue',
        'crossOrigin',
        'dir',
        'disabled',
        'disconnected',
        'guides',
        'imageFailed',
        'imageLoaded',
        'intl',
        'lang',
        'minHeight',
        'minWidth',
        'naturalHeight',
        'naturalWidth',
        'shape',
        'src',
        'state',
        'step',
        'themeName',
        'value',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'imageFailed',
        'imageLoaded',
        'naturalHeight',
        'naturalWidth',
        'state',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'off',
        'on',
        'requestUpdate',
        'reset',
        'toBlob',
        'toCanvas',
    ],
    events: [
        'change',
        'changed',
        'connected',
        'disconnected',
        'imageFailed',
        'imageLoaded',
        'input',
    ],
})
export class ImageCropperAccessor extends ElementAccessor {}
