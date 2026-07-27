import type { ResolvedChartGPUOptions } from '../../../config/OptionResolver';

function hasFiniteBounds(axis: { readonly min?: number; readonly max?: number }): boolean {
  return Number.isFinite(axis.min) && Number.isFinite(axis.max);
}

/**
 * Cartesian axes normally belong to cartesian series. An empty chart can also
 * render them when every domain is explicit, without making pie-only charts
 * show otherwise-unused axes.
 */
export function shouldRenderCartesianAxes(options: ResolvedChartGPUOptions): boolean {
  if (options.series.some((series) => series.type !== 'pie')) return true;
  if (options.series.length > 0) return false;

  return (
    hasFiniteBounds(options.xAxis) && options.yAxes.length > 0 && options.yAxes.every((axis) => hasFiniteBounds(axis))
  );
}
