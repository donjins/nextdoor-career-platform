import { apiRequest, USE_MOCK_DATA } from './api';

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Randomly selects MCQ questions for an examination from the matching
 * technical field according to the configured Easy / Medium / Hard counts.
 */
export function selectRandomQuestionsForExam(exam, allQuestions) {
  const fieldPool = allQuestions.filter((q) => q.fieldId === exam.fieldId);
  const dist = exam.difficultyDistribution || { Easy: 0, Medium: 0, Hard: 0 };

  const picked = [];
  const pickedIds = new Set();

  ['Easy', 'Medium', 'Hard'].forEach((level) => {
    const targetCount = Number(dist[level] || 0);
    const matchingLevel = shuffleArray(fieldPool.filter((q) => q.difficulty === level));
    for (let i = 0; i < Math.min(targetCount, matchingLevel.length); i += 1) {
      picked.push(matchingLevel[i]);
      pickedIds.add(matchingLevel[i].id);
    }
  });

  const targetTotal = Number(exam.totalQuestions || picked.length);
  if (picked.length < targetTotal) {
    const remaining = shuffleArray(fieldPool.filter((q) => !pickedIds.has(q.id)));
    while (picked.length < targetTotal && remaining.length > 0) {
      const next = remaining.shift();
      picked.push(next);
      pickedIds.add(next.id);
    }
  }

  return shuffleArray(picked);
}

/**
 * Computes detailed examination result breakdowns without mixing scores
 * across different technical fields.
 */
export function evaluateExamAttempt({
  exam,
  field,
  examQuestions,
  selectedAnswers,
  durationUsedMinutes,
  monitoringSummary,
  candidateName = 'Aarav Menon'
}) {
  const marksPerQ = Number(exam.marksPerQuestion || 1);
  const negativePerWrong = Number(exam.negativeMarking || 0);

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const subjectMap = {};
  const topicMap = {};
  const difficultyMap = {
    Easy: { difficulty: 'Easy', correct: 0, total: 0 },
    Medium: { difficulty: 'Medium', correct: 0, total: 0 },
    Hard: { difficulty: 'Hard', correct: 0, total: 0 }
  };

  examQuestions.forEach((q) => {
    const chosen = selectedAnswers[q.id];
    const isAnswered = chosen !== undefined && chosen !== null;
    const isCorrect = isAnswered && chosen === q.correctIndex;

    if (!isAnswered) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }

    if (!subjectMap[q.subject]) {
      subjectMap[q.subject] = { subject: q.subject, correct: 0, total: 0 };
    }
    subjectMap[q.subject].total += 1;
    if (isCorrect) subjectMap[q.subject].correct += 1;

    if (!topicMap[q.topic]) {
      topicMap[q.topic] = { topic: q.topic, subject: q.subject, correct: 0, total: 0 };
    }
    topicMap[q.topic].total += 1;
    if (isCorrect) topicMap[q.topic].correct += 1;

    const diffKey = difficultyMap[q.difficulty] ? q.difficulty : 'Medium';
    difficultyMap[diffKey].total += 1;
    if (isCorrect) difficultyMap[diffKey].correct += 1;
  });

  const totalQuestions = examQuestions.length || 1;
  const maxScore = Number((totalQuestions * marksPerQ).toFixed(2));
  const rawScore = correctCount * marksPerQ - incorrectCount * negativePerWrong;
  const totalScore = Number(Math.max(0, rawScore).toFixed(2));
  const percentage = Math.max(0, Math.round((totalScore / maxScore) * 100));

  const subjectBreakdown = Object.values(subjectMap).map((s) => ({
    ...s,
    accuracy: Math.round((s.correct / s.total) * 100)
  }));

  const topicBreakdown = Object.values(topicMap).map((t) => ({
    ...t,
    accuracy: Math.round((t.correct / t.total) * 100)
  }));

  const difficultyBreakdown = Object.values(difficultyMap)
    .filter((d) => d.total > 0)
    .map((d) => ({
      ...d,
      accuracy: Math.round((d.correct / d.total) * 100)
    }));

  return {
    id: `att-${Date.now()}`,
    candidateName,
    examId: exam.id,
    fieldId: field.id,
    fieldName: field.name,
    examTitle: exam.title,
    completedAt: new Date().toISOString().slice(0, 10),
    durationUsedMinutes: Math.max(1, durationUsedMinutes),
    resultsReleased: Boolean(exam.releaseResultsImmediately),
    totalScore,
    maxScore,
    percentage,
    marksPerQuestion: marksPerQ,
    negativeMarking: negativePerWrong,
    passingPercentage: Number(exam.passingPercentage || 65),
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    subjectBreakdown,
    topicBreakdown,
    difficultyBreakdown,
    monitoringSummary: monitoringSummary || {
      warningCount: 0,
      maxWarnings: exam.monitoring?.maxWarnings || 3,
      autoSubmittedReason: null,
      cameraStatus: exam.monitoring?.requireCamera ? 'Verified' : 'Not required',
      events: []
    },
    questionSnapshot: examQuestions.map((q) => q.id),
    answers: { ...selectedAnswers }
  };
}

export async function submitAttemptToApi(attempt) {
  if (USE_MOCK_DATA) return attempt;
  return apiRequest('/examinations/attempts', {
    method: 'POST',
    body: JSON.stringify(attempt)
  });
}
