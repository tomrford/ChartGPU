import { describe, expect, it } from 'vitest';
import type { ResolvedChartGPUOptions } from '../../../../config/OptionResolver';
import { shouldRenderCartesianAxes } from '../shouldRenderCartesianAxes';

function makeOptions(overrides: Partial<ResolvedChartGPUOptions> = {}): ResolvedChartGPUOptions {
  return {
    series: [],
    xAxis: { type: 'value', min: 0, max: 10 },
    yAxes: [{ id: 'y', type: 'value', min: -1, max: 1 }],
    ...overrides,
  } as ResolvedChartGPUOptions;
}

describe('shouldRenderCartesianAxes', () => {
  it('renders axes for an empty chart with explicit domains', () => {
    expect(shouldRenderCartesianAxes(makeOptions())).toBe(true);
  });

  it('does not render empty-chart axes when a domain is incomplete', () => {
    expect(shouldRenderCartesianAxes(makeOptions({ xAxis: { type: 'value', min: 0 } }))).toBe(false);
    expect(
      shouldRenderCartesianAxes(
        makeOptions({
          yAxes: [
            { id: 'left', type: 'value', min: -1, max: 1 },
            { id: 'right', type: 'value', min: 0 },
          ],
        })
      )
    ).toBe(false);
  });

  it('keeps pie-only charts axis-free even when domains are explicit', () => {
    expect(
      shouldRenderCartesianAxes(
        makeOptions({
          series: [{ type: 'pie', data: [{ value: 1 }], visible: true }],
        })
      )
    ).toBe(false);
  });

  it('renders axes whenever a cartesian series is present', () => {
    expect(
      shouldRenderCartesianAxes(
        makeOptions({
          series: [{ type: 'line', data: [], visible: true }],
          xAxis: { type: 'value' },
          yAxes: [{ id: 'y', type: 'value' }],
        })
      )
    ).toBe(true);
  });
});
