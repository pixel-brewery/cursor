// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-drawer` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-drawer',
    properties: [
        'animationPropertyPrefix',
        'animationTarget',
        'attention',
        'changed',
        'clickOutsideToClose',
        'closeAttempted',
        'closeable',
        'closed',
        'collapsed',
        'connected',
        'controlValue',
        'dir',
        'disconnected',
        'drawerRootStyles',
        'elevation',
        'enter',
        'exit',
        'expanded',
        'hasBackdrop',
        'hasDrawerHeaderContent',
        'hasInset',
        'hasShadow',
        'header',
        'height',
        'isCollapsed',
        'isComposed',
        'isFullScreen',
        'isOpen',
        'lang',
        'mode',
        'opened',
        'position',
        'pressEscapeToClose',
        'subHeader',
        'themeName',
        'width',
    ],
    readOnlyProperties: [
        'animationPropertyPrefix',
        'animationTarget',
        'changed',
        'closeAttempted',
        'closed',
        'collapsed',
        'connected',
        'controlValue',
        'disconnected',
        'drawerRootStyles',
        'expanded',
        'hasDrawerHeaderContent',
        'hasInset',
        'isComposed',
        'opened',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'assignToSlot',
        'close',
        'collapse',
        'emit',
        'expand',
        'getSlotAssignments',
        'getSlotAssignmentsOf',
        'getSlotContent',
        'hasSlot',
        'hasSlotContent',
        'innerOffsetWidth',
        'off',
        'on',
        'onSlotChanges',
        'open',
        'play',
        'requestAttention',
        'requestUpdate',
        'resolveEnterAnimation',
        'resolveExitAnimation',
        'toggle',
    ],
    events: [
        'changed',
        'closeAttempted',
        'closed',
        'collapsed',
        'connected',
        'disconnected',
        'expanded',
        'opened',
    ],
})
export class DrawerAccessor extends ElementAccessor {}
