// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-cookies-consent` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-cookies-consent',
    properties: [
        'acceptable',
        'accepted',
        'animationPropertyPrefix',
        'animationTarget',
        'changed',
        'connected',
        'controlValue',
        'customizable',
        'dir',
        'disconnected',
        'dismissable',
        'dismissed',
        'elevation',
        'enter',
        'exit',
        'hasAcceptedCookies',
        'header',
        'intl',
        'lang',
        'showSettings',
        'themeName',
    ],
    readOnlyProperties: [
        'accepted',
        'animationPropertyPrefix',
        'animationTarget',
        'changed',
        'connected',
        'controlValue',
        'disconnected',
        'dismissed',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'assignToSlot',
        'emit',
        'getSlotAssignments',
        'getSlotAssignmentsOf',
        'getSlotContent',
        'hasSlot',
        'hasSlotContent',
        'off',
        'on',
        'onEnterAnimation',
        'onExitAnimation',
        'onSlotChanges',
        'play',
        'requestUpdate',
        'resolveEnterAnimation',
        'resolveExitAnimation',
    ],
    events: [
        'changed',
        'connected',
        'cookiesAccepted',
        'cookiesDismissed',
        'disconnected',
    ],
})
export class CookiesConsentAccessor extends ElementAccessor {}
