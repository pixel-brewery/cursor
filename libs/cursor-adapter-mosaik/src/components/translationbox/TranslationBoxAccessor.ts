// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-translationbox` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-translationbox',
    properties: [
        'appearance',
        'changed',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'dropDownDistance',
        'dropDownHeight',
        'dropDownMaxHeight',
        'dropDownMaxWidth',
        'dropDownPlacement',
        'dropDownSkidding',
        'dropDownStaysOpen',
        'dropDownStrategy',
        'dropDownWidth',
        'formatter',
        'hasPrefix',
        'hasSuffix',
        'intl',
        'invalid',
        'isDropDownOpen',
        'isFocused',
        'label',
        'lang',
        'locale',
        'multiline',
        'multilineRows',
        'name',
        'parser',
        'placeholder',
        'readonly',
        'size',
        'state',
        'themeName',
        'toggleIcon',
        'value',
        'variant',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'hasPrefix',
        'hasSuffix',
        'state',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'assignToSlot',
        'blur',
        'checkValidity',
        'close',
        'emit',
        'focus',
        'getSlotAssignments',
        'getSlotAssignmentsOf',
        'getSlotContent',
        'hasSlot',
        'hasSlotContent',
        'off',
        'on',
        'onSlotChanges',
        'open',
        'requestUpdate',
        'reset',
        'toggle',
    ],
    events: [
        'blur',
        'change',
        'changed',
        'connected',
        'disconnected',
        'focus',
        'input',
    ],
})
export class TranslationBoxAccessor extends ElementAccessor {}
