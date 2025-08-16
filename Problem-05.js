function resultReport(marks) {
  if (!Array.isArray(marks)) return "Invalid";

  let total = 0;
  let pass = 0;
  let fail = 0;

  for (let i = 0; i < marks.length; i++) {
    const mark = marks[i];
    total += mark;
    if (mark >= 40) pass++;
    else fail++;
  }

  const finalScore = marks.length > 0 ? Math.round(total / marks.length) : 0;

  return {
    finalScore: finalScore,
    pass: pass,
    fail: fail,
  };
}
