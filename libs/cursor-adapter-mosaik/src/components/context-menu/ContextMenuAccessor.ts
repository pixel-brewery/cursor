// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-context-menu` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-context-menu',
    properties: [
        'changed',
        'closeOnSelect',
        'connected',
        'controlValue',
        'dir',
        'disabled',
        'disconnected',
        'for',
        'invoker',
        'invokerChanged',
        'invokerValue',
        'isOpen',
        'itemsOnly',
        'lang',
        'openChanged',
        'themeName',
    ],
    readOnlyProperties: [
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'invoker',
        'invokerChanged',
        'invokerValue',
        'isOpen',
        'openChanged',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'close',
        'emit',
        'off',
        'on',
        'openFor',
        'requestUpdate',
    ],
    events: ['changed', 'connected', 'disconnected', 'invokerChanged', 'openChanged'],
})
export class ContextMenuAccessor extends ElementAccessor {}
