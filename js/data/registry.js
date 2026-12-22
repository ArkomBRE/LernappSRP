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

  function getLessonExercises(mod, lesson) {
    if (!mod || !lesson || !Array.isArray(lesson.exerciseIds)) return [];
    return lesson.exerciseIds
      .map((id) => exerciseById[id])
      .filter(Boolean);
  }

  function getLessonGroups(mod) {
    const groups = [];
    const byKey = {};
    const lessons = (mod && mod.lessons) || [];
    lessons.forEach((lesson, index) => {
      const label = lesson.group || { de: 'Lektionen', sr: 'Lekcije' };
      const key = label.de || label.sr || 'default';
      if (!byKey[key]) {
        byKey[key] = { key, label, items: [] };
        groups.push(byKey[key]);
      }
      byKey[key].items.push({ lesson, index });
    });
    return groups;
  }

  ns.registry = {
    modules,
    allExercises,
    exerciseById,
    moduleById,
    getLessonExercises,
    getLessonGroups,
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
