// Question bank helpers.
// Each item: { s: subject, t: 'written' | 'short' | 'mcq', topic, q, a (HTML), code?, o?, c?, verify? }
window.QA = [];
window.makeAdder = function (s) {
  return {
    // লিখিত (বর্ণনামূলক) প্রশ্ন
    w: function (topic, q, a, code, extra) {
      QA.push(Object.assign({ s: s, t: 'written', topic: topic, q: q, a: a, code: code }, extra || {}));
    },
    // সংক্ষিপ্ত প্রশ্ন
    sh: function (topic, q, a, code, extra) {
      QA.push(Object.assign({ s: s, t: 'short', topic: topic, q: q, a: a, code: code }, extra || {}));
    },
    // MCQ: o = options, c = correct index (0-based), a = explanation
    m: function (topic, q, o, c, a, extra) {
      QA.push(Object.assign({ s: s, t: 'mcq', topic: topic, q: q, o: o, c: c, a: a || '' }, extra || {}));
    }
  };
};
