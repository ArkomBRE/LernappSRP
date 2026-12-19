/* Module & Exercise Registry */
window.SrpskiLab = window.SrpskiLab || {};

(function (ns) {
  'use strict';

  const modules = ns.modules || [];
  const allExercises = [];
  const exerciseById = {};
  const moduleById = {};

  for (const mod of modules) {
    moduleById[mod.id] = mod;
    for (const ex of mod.exercises || []) {
      const enriched = Object.assign({}, ex, { moduleId: mod.id });
      allExercises.push(enriched);
      exerciseById[ex.id] = enriched;
    }
  }

  ns.registry = {
    modules,
    allExercises,
    exerciseById,
    moduleById,
    getDiagnosticExercises() {
      return (ns.diagnosticIds || [])
        .map((id) => exerciseById[id])
        .filter(Boolean);
    },
    getTotalLessons() {
      return modules.reduce((acc, m) => acc + (m.lessons ? m.lessons.length : 0), 0);
    },
  };
})(window.SrpskiLab);
