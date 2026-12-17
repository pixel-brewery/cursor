// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-number-counter` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-number-counter',
    properties: [
        'alignment',
        'changeEffect',
        'changed',
        'connected',
        'controlValue',
        'decimals',
        'digitMode',
        'dir',
        'disabled',
        'disconnected',
        'duration',
        'from',
        'grouping',
        'integerDigits',
        'lang',
        'locale',
        'notation',
        'prefixText',
        'readonly',
        'suffixText',
        'text',
        'themeName',
        'to',
        'trigger',
        'variant',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
    methods: [
        'addEventListener',
        'adoptStyle',
        'emit',
        'format',
        'off',
        'on',
        'requestUpdate',
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class NumberCounterAccessor extends ElementAccessor {}
