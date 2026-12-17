// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-captcha` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-captcha',
    properties: [
        'celebrate',
        'challenge',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'form',
        'internals',
        'intl',
        'label',
        'labels',
        'lang',
        'max',
        'min',
        'name',
        'operators',
        'rejected',
        'required',
        'state',
        'themeName',
        'validationMessage',
        'validity',
        'value',
        'verified',
        'willValidate',
    ],
    readOnlyProperties: [
        'challenge',
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'internals',
        'labels',
        'rejected',
        'state',
        'validationMessage',
        'validity',
        'verified',
        'willValidate',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'checkValidity',
        'emit',
        'formAssociatedCallback',
        'formDisabledCallback',
        'formResetCallback',
        'formStateRestoreCallback',
        'getFormState',
        'getFormValue',
        'off',
        'on',
        'reportValidity',
        'requestUpdate',
        'retry',
    ],
    events: [
        'change',
        'changed',
        'connected',
        'disconnected',
        'invalid',
        'rejected',
        'verified',
    ],
})
export class CaptchaAccessor extends ElementAccessor {}
