// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-prompt-box-voice-recorder-tool` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-prompt-box-voice-recorder-tool',
    properties: [
        'canPause',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disabledWhen',
        'disconnected',
        'dock',
        'elapsedTime',
        'intl',
        'lang',
        'level',
        'maxDurationTime',
        'objectUrl',
        'recCancel',
        'recPause',
        'recResume',
        'recStart',
        'recStop',
        'state',
        'themeName',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'recCancel',
        'recPause',
        'recResume',
        'recStart',
        'recStop',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'attach',
        'detach',
        'emit',
        'execute',
        'off',
        'on',
        'requestUpdate',
    ],
    events: [
        'changed',
        'connected',
        'disconnected',
        'recorderCancel',
        'recorderPause',
        'recorderResume',
        'recorderStart',
        'recorderStop',
    ],
})
export class PromptBoxVoiceRecorderToolAccessor extends ElementAccessor {}
