import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { selectRandomQuestionsForExam } from '../services/examService';
import TechnicalFieldList from '../components/exam/TechnicalFieldList';
import TechnicalFieldDetails from '../components/exam/TechnicalFieldDetails';
import ExamInstructions from '../components/exam/ExamInstructions';
import ExamSetup from '../components/exam/ExamSetup';

export default function Assessments() {
  const {
    technicalFields,
    exams,
    questions,
    attempts,
    candidate,
    setActiveExamSession
  } = useApp();

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeFields = technicalFields.filter((f) => f.active);

  const [selectedFieldId, setSelectedFieldId] = useState(
    () => searchParams.get('field') || null
  );
  const [selectedExamId, setSelectedExamId] = useState(null);
  const [step, setStep] = useState(() => (searchParams.get('field') ? 'field' : 'list'));

  useEffect(() => {
    const paramField = searchParams.get('field');
    if (paramField && activeFields.some((f) => f.id === paramField)) {
      setSelectedFieldId(paramField);
      if (step === 'list') setStep('field');
    }
  }, [searchParams]);

  const selectedField = activeFields.find((f) => f.id === selectedFieldId) || null;
  const selectedExam = exams.find((e) => e.id === selectedExamId) || null;

  const handleSelectField = (field) => {
    setSelectedFieldId(field.id);
    setSelectedExamId(null);
    setStep('field');
    setSearchParams({ field: field.id });
  };

  const handleBackToFields = () => {
    setSelectedFieldId(null);
    setSelectedExamId(null);
    setStep('list');
    setSearchParams({});
  };

  const handleOpenExam = (exam) => {
    setSelectedExamId(exam.id);
    setStep('instructions');
  };

  const handleLaunchExam = ({ cameraStream, cameraStatus }) => {
    if (!selectedField || !selectedExam) return;
    const examQuestions = selectRandomQuestionsForExam(selectedExam, questions);
    setActiveExamSession({
      field: selectedField,
      exam: selectedExam,
      examQuestions,
      cameraStream,
      cameraStatus
    });
    navigate(`/exam/${selectedExam.id}`);
  };

  if (step === 'setup' && selectedField && selectedExam) {
    return (
      <ExamSetup
        field={selectedField}
        exam={selectedExam}
        onBack={() => setStep('instructions')}
        onLaunchExam={handleLaunchExam}
      />
    );
  }

  if (step === 'instructions' && selectedField && selectedExam) {
    return (
      <ExamInstructions
        field={selectedField}
        exam={selectedExam}
        onBack={() => setStep('field')}
        onProceedToSetup={() => setStep('setup')}
      />
    );
  }

  if (step === 'field' && selectedField) {
    return (
      <TechnicalFieldDetails
        field={selectedField}
        exams={exams}
        attempts={attempts}
        onBack={handleBackToFields}
        onOpenExam={handleOpenExam}
      />
    );
  }

  return (
    <div className="stack-lg">
      <div className="page-header">
        <div>
          <span className="eyebrow">Role-Based Technical Examinations</span>
          <h1 className="page-title" style={{ marginTop: '0.35rem' }}>
            Choose a Technical Field
          </h1>
          <p className="page-subtitle">
            Every technical field has its own subjects, topics, and independent MCQ examinations.
            Open any field regardless of background—no combined global score, no career-level
            locks.
          </p>
        </div>

        <Link to="/app/results" className="btn btn-secondary">
          View Field Results ({attempts.length})
        </Link>
      </div>

      <TechnicalFieldList
        fields={activeFields}
        exams={exams}
        attempts={attempts}
        preferredFields={candidate.preferredFields || []}
        onSelectField={handleSelectField}
      />

      {attempts.length > 0 && (
        <section className="stack-sm" style={{ paddingTop: '0.5rem' }}>
          <div className="flex-between">
            <div>
              <h2 className="section-heading">Recent field attempts</h2>
              <p className="text-muted" style={{ fontSize: '0.82rem' }}>
                Scores are kept strictly separate per technical field
              </p>
            </div>
            <Link to="/app/results" className="btn btn-ghost btn-sm">
              Open Results
            </Link>
          </div>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Technical Field</th>
                  <th>Examination</th>
                  <th>Date</th>
                  <th>Result</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {attempts.slice(0, 5).map((att) => (
                  <tr key={att.id}>
                    <td>
                      <span className="tag">{att.fieldName}</span>
                    </td>
                    <td>
                      <strong>{att.examTitle}</strong>
                    </td>
                    <td className="font-mono">{att.completedAt}</td>
                    <td>
                      {att.resultsReleased ? (
                        <span
                          className={`tag font-mono ${
                            att.percentage >= att.passingPercentage ? 'tag-sage' : 'tag-yellow'
                          }`}
                        >
                          {att.percentage}% ({att.totalScore}/{att.maxScore})
                        </span>
                      ) : (
                        <span className="tag tag-yellow">Pending release</span>
                      )}
                    </td>
                    <td>
                      <Link to={`/app/results/${att.id}`} className="btn btn-secondary btn-sm">
                        Open Report
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
