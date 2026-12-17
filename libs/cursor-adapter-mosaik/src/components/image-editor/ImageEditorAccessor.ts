// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-image-editor` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-image-editor',
    properties: [
        'alt',
        'changed',
        'color',
        'connected',
        'controlValue',
        'crossOrigin',
        'dir',
        'disabled',
        'disconnected',
        'documentChanged',
        'editorState',
        'editorStateChanged',
        'extensions',
        'fontSize',
        'historyLimit',
        'imageFailed',
        'imageLoaded',
        'intl',
        'lang',
        'maxSourcePixels',
        'naturalHeight',
        'naturalWidth',
        'showToolbox',
        'src',
        'stamp',
        'state',
        'strokeWidth',
        'themeName',
        'tool',
        'toolDefinitions',
        'toolboxPlacement',
        'value',
        'zoom',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'documentChanged',
        'editorState',
        'editorStateChanged',
        'imageFailed',
        'imageLoaded',
        'naturalHeight',
        'naturalWidth',
        'state',
        'toolDefinitions',
        'zoom',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'canCommand',
        'command',
        'emit',
        'isCommandActive',
        'off',
        'on',
        'requestUpdate',
        'toBlob',
        'toCanvas',
    ],
    events: [
        'changed',
        'connected',
        'disconnected',
        'documentChanged',
        'editorStateChanged',
        'imageFailed',
        'imageLoaded',
    ],
})
export class ImageEditorAccessor extends ElementAccessor {}
