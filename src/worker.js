import { runTrial, summarize } from './engine.js?v=0.3.0';

self.onmessage = ({ data }) => {
  try {
    const { count, options, comparisons = [] } = data;
    if (!Number.isInteger(count) || count < 1 || count > 1000 || !Array.isArray(comparisons) || comparisons.length > 2) {
      throw new RangeError('Ungültiger Simulationsumfang.');
    }
    const groups = [{ name: 'Gewähltes Szenario', options }, ...comparisons];
    const total = count * groups.length;
    let done = 0;
    const all = groups.map(group => {
      const trials = [];
      for (let i = 0; i < count; i++) {
        const seed = (Number(options.seed) + i * 104729) >>> 0;
        trials.push(runTrial({ ...group.options, seed }));
        done++;
        if (done % 20 === 0 || done === total) self.postMessage({ type: 'progress', done, total });
      }
      return { name: group.name, scenario: group.options.scenario, ...summarize(trials) };
    });
    self.postMessage({ type: 'result', all });
  } catch (error) {
    self.postMessage({ type: 'error', message: error.message });
  }
};
