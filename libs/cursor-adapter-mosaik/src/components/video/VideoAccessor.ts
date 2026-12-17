// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-video` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-video',
    properties: [
        'autoFullScreen',
        'autoPlay',
        'changed',
        'connected',
        'controlValue',
        'currentTime',
        'dir',
        'disabled',
        'disconnected',
        'duration',
        'fit',
        'hasSrc',
        'height',
        'intl',
        'lang',
        'legend',
        'legendPosition',
        'loop',
        'muted',
        'poster',
        'preload',
        'ratio',
        'showControls',
        'showDownload',
        'showPictureInPicture',
        'src',
        'state',
        'themeName',
        'toggleTrigger',
        'tools',
        'videoEnded',
        'videoFailed',
        'videoStateChanged',
        'videoTimeChanged',
        'volume',
        'width',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'duration',
        'hasSrc',
        'state',
        'videoEnded',
        'videoFailed',
        'videoStateChanged',
        'videoTimeChanged',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'load',
        'off',
        'on',
        'pause',
        'play',
        'requestUpdate',
        'toggle',
    ],
    events: [
        'changed',
        'connected',
        'disconnected',
        'videoEnded',
        'videoFailed',
        'videoStateChanged',
        'videoTimeChanged',
    ],
})
export class VideoAccessor extends ElementAccessor {}
