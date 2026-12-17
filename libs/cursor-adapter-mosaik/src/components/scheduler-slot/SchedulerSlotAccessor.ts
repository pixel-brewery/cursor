// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-scheduler-slot` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-scheduler-slot',
    properties: [
        'capacity',
        'changed',
        'connected',
        'controlValue',
        'daysOfWeek',
        'dir',
        'disconnected',
        'end',
        'endTime',
        'from',
        'label',
        'lang',
        'start',
        'startTime',
        'status',
        'until',
    ],
    readOnlyProperties: ['changed', 'connected', 'controlValue', 'disconnected'],
    methods: ['addEventListener', 'adoptStyle', 'emit', 'off', 'on', 'requestUpdate'],
    events: ['changed', 'connected', 'disconnected'],
})
export class SchedulerSlotAccessor extends ElementAccessor {}
