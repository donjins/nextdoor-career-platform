import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ExamInterface from '../components/exam/ExamInterface';

export default function ExamRunner() {
  const { examId } = useParams();
  const navigate = useNavigate();
  const {
    activeExamSession,
    setActiveExamSession,
    submitExamAttempt
  } = useApp();

  if (!activeExamSession || activeExamSession.exam?.id !== examId) {
    return (
      <div className="container" style={{ paddingTop: '4rem', maxWidth: '620px' }}>
        <div className="empty-state stack-md">
          <span className="eyebrow">Examination Session</span>
          <h2>Pre-examination checks required</h2>
          <p className="text-secondary">
            To enter full-screen examination mode, please review the examination instructions and
            complete the system &amp; camera checks first.
          </p>
          <div>
            <Link to="/app/assessments" className="btn btn-primary">
              Return to Technical Assessments
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleComplete = (payload) => {
    const attempt = submitExamAttempt(payload);
    setActiveExamSession(null);
    navigate(`/app/results/${attempt.id}`, { replace: true });
  };

  return (
    <ExamInterface
      field={activeExamSession.field}
      exam={activeExamSession.exam}
      examQuestions={activeExamSession.examQuestions}
      initialCameraStream={activeExamSession.cameraStream}
      initialCameraStatus={activeExamSession.cameraStatus}
      onSubmitAttempt={handleComplete}
    />
  );
}
