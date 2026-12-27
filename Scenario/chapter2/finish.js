/* 챕터2 마무리: 배역표(cast.js)의 이름을 대사, 증거, 도면, 설정에 넣는다. 항상 마지막에 불러온다. */
(function () {
  "use strict";
  const cast = window.CHAPTER2_CAST;
  const hasFinal = (word) => (word.charCodeAt(word.length - 1) - 0xac00) % 28 > 0;
  const josa = { 은: "는", 이: "가", 을: "를", 과: "와" };
  const fill = (text) => text.replace(/\{(\w+)(~|!|\.full)?(?:\|(은|이|을|과))?\}/g, (whole, key, form, particle) => {
    const who = cast[key];
    if (!who) return whole;
    let word = who.given;
    if (form === "~") word += hasFinal(word) ? "이" : "";
    else if (form === "!") word += hasFinal(word) ? "아" : "야";
    else if (form === ".full") word = who.full;
    return particle ? word + (hasFinal(word) ? particle : josa[particle]) : word;
  });
  const walk = (value) => {
    if (typeof value === "string") return fill(value);
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, walk(v)]));
    return value;
  };
  for (const key of ["SCENARIO_STORY", "SCENARIO_EVIDENCE", "SCENARIO_DIAGRAMS", "SCENARIO_GUILTY", "SCENARIO_EPILOGUE_LINES", "SCENARIO_CREDITS_HTML"]) {
    if (window[key]) window[key] = walk(window[key]);
  }
})();
