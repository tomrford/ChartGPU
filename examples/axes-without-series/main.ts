import { ChartGPU } from '../../src/index';
import type { ChartGPUOptions, DataPoint } from '../../src/index';

const data: ReadonlyArray<DataPoint> = [
  [0, 2],
  [2, 7],
  [4, 4],
  [6, 8],
  [8, 3],
  [10, 6],
];

const options = (showSeries: boolean): ChartGPUOptions => ({
  grid: { left: 64, right: 24, top: 24, bottom: 56 },
  xAxis: { type: 'value', min: 0, max: 10, name: 'Time (s)' },
  yAxis: { type: 'value', min: 0, max: 10, name: 'Value' },
  series: showSeries
    ? [
        {
          type: 'line',
          name: 'Sample',
          data,
          color: '#4a9eff',
          lineStyle: { width: 2 },
        },
      ]
    : [],
});

async function main(): Promise<void> {
  const container = document.getElementById('chart');
  const toggle = document.getElementById('toggle');
  const status = document.getElementById('status');
  if (!container || !(toggle instanceof HTMLButtonElement) || !status) {
    throw new Error('Example elements not found');
  }

  let showSeries = false;
  const chart = await ChartGPU.create(container, options(showSeries));
  const updateStatus = (): void => {
    status.textContent = showSeries
      ? 'Series visible. Remove it again: the configured axes should remain.'
      : 'No series. Both configured axes should still be visible.';
    toggle.textContent = showSeries ? 'Remove series' : 'Add series';
  };
  updateStatus();

  toggle.addEventListener('click', () => {
    showSeries = !showSeries;
    chart.setOption(options(showSeries));
    updateStatus();
  });

  const resizeObserver = new ResizeObserver(() => chart.resize());
  resizeObserver.observe(container);
  window.addEventListener('beforeunload', () => {
    resizeObserver.disconnect();
    chart.dispose();
  });
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  const errorElement = document.getElementById('error');
  if (errorElement) {
    errorElement.textContent = message;
    errorElement.hidden = false;
  }
});
