// Generated from the Mosaik Custom Elements Manifest. Edit the Nx executor instead.

// #region Imports

import { Accessor } from '../../cdk/accessors/Accessor.js';
import { ElementAccessor } from '../../cdk/accessors/ElementAccessor.js';

// #endregion

/**
 * Cursor accessor for the `mosaik-chart-series` Web Component.
 *
 * @public
 */
@Accessor({
    tagName: 'mosaik-chart-series',
    properties: [
        'activeOffset',
        'binValue',
        'binWidth',
        'bins',
        'candleStyle',
        'changed',
        'chartLayer',
        'color',
        'connected',
        'controlValue',
        'currentCategory',
        'curve',
        'dash',
        'data',
        'dir',
        'disconnected',
        'fieldChildren',
        'fieldClose',
        'fieldColor',
        'fieldGroup',
        'fieldHigh',
        'fieldLow',
        'fieldOpen',
        'fieldSize',
        'fieldTotal',
        'fieldValues',
        'fieldWeight',
        'fieldX',
        'fieldY',
        'forecast',
        'gaps',
        'innerRadius',
        'lang',
        'lineWidth',
        'markerShape',
        'markers',
        'maxPoints',
        'minStageWidth',
        'name',
        'overlap',
        'pattern',
        'stack',
        'startAngle',
        'sweepAngle',
        'themeName',
        'tiling',
        'type',
        'variant',
        'yAxis',
    ],
    readOnlyProperties: [
        'changed',
        'chartLayer',
        'connected',
        'controlValue',
        'disconnected',
    ],
    methods: [
        'addEventListener',
        'adoptStyle',
        'appendData',
        'emit',
        'off',
        'on',
        'renderChart',
        'requestUpdate',
    ],
    events: ['changed', 'connected', 'disconnected'],
})
export class ChartSeriesAccessor extends ElementAccessor {}
