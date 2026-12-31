import React, { useState, useEffect } from 'react';
import CameraPreview from './CameraPreview';

export default function ExamSetup({
  field,
  exam,
  onBack,
  onLaunchExam
}) {
  const requireCamera = Boolean(exam.monitoring?.requireCamera);
  const requireFullscreen = Boolean(exam.monitoring?.requireFullscreen);

  const [cameraStatus, setCameraStatus] = useState(requireCamera ? 'idle' : 'idle');
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraError, setCameraError] = useState('');
  const [fullscreenNote, setFullscreenNote] = useState('');

  const fullscreenSupported =
    typeof document !== 'undefined' &&
    Boolean(document.documentElement?.requestFullscreen);

  const requestCameraCheck = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraStatus('unavailable');
      setCameraError('Browser mediaDevices API is unavailable in this environment.');
      return;
    }

    setCameraStatus('requesting');
    setCameraError('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      setCameraStream(stream);
      setCameraStatus('active');
    } catch (err) {
      if (err?.name === 'NotFoundError' || err?.name === 'DevicesNotFoundError') {
        setCameraStatus('unavailable');
        setCameraError('No webcam hardware was detected on this device.');
      } else {
        setCameraStatus('denied');
        setCameraError(
          'Camera permission was denied. Allow camera access in browser site settings and retry.'
        );
      }
    }
  };

  useEffect(() => {
    if (requireCamera) {
      requestCameraCheck();
    }
  }, [requireCamera]);

  // Clean up preview stream ONLY if user navigates back without launching
  const handleBackClick = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
    }
    onBack();
  };

  const handleEnterFullscreenAndStart = async () => {
    setFullscreenNote('');
    if (requireFullscreen && fullscreenSupported && !document.fullscreenElement) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        setFullscreenNote(
          'Full-screen request was blocked by the browser window; starting in focused exam view.'
        );
      }
    }
    onLaunchExam({
      cameraStream,
      cameraStatus: requireCamera ? cameraStatus : 'not_required'
    });
  };

  const cameraReady = !requireCamera || cameraStatus === 'active';

  return (
    <div className="stack-lg">
      <div>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={handleBackClick}
          style={{ paddingLeft: 0 }}
        >
          ← Back to Instructions
        </button>
      </div>

      <div className="two-col-even" style={{ alignItems: 'start' }}>
        <section className="surface-bordered stack-md">
          <div>
            <span className="eyebrow">Pre-Examination Readiness Check</span>
            <h2 className="page-title" style={{ fontSize: '1.55rem', marginTop: '0.3rem' }}>
              Technical &amp; Camera Verification
            </h2>
            <p className="text-secondary" style={{ marginTop: '0.35rem' }}>
              Verify your browser environment before entering full-screen mode for{' '}
              <strong>{exam.title}</strong> ({field.name}).
            </p>
          </div>

          <div className="stack-sm">
            <div className="surface-paper flex-between" style={{ padding: '0.9rem 1rem' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>Full-Screen Mode</div>
                <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                  {requireFullscreen
                    ? 'Browser full-screen mode will activate when you click Start.'
                    : 'Recommended for distraction-free focus.'}
                </div>
              </div>
              <span className={`tag ${fullscreenSupported ? 'tag-sage' : 'tag-yellow'}`}>
                {fullscreenSupported ? 'Supported' : 'Fallback'}
              </span>
            </div>

            <div className="surface-paper flex-between" style={{ padding: '0.9rem 1rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>
                  Camera Permission {requireCamera ? '(Required)' : '(Optional)'}
                </div>
                <div className="text-muted" style={{ fontSize: '0.8rem' }}>
                  Status preview only — zero recording or image capture.
                </div>
              </div>
              <div className="flex-center">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={requestCameraCheck}
                >
                  {cameraStatus === 'active' ? 'Recheck Camera' : 'Enable Camera'}
                </button>
              </div>
            </div>

            {cameraError && (
              <div className="warning-banner">
                <span>{cameraError}</span>
              </div>
            )}

            {fullscreenNote && (
              <div className="tag tag-yellow" style={{ padding: '0.55rem 0.75rem' }}>
                {fullscreenNote}
              </div>
            )}
          </div>

          <div className="flex-between surface-ruled" style={{ flexWrap: 'wrap' }}>
            <span className="text-muted" style={{ fontSize: '0.82rem' }}>
              {cameraReady
                ? 'All required checks satisfied.'
                : 'Enable camera permission above to start this proctored exam.'}
            </span>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              disabled={!cameraReady}
              style={{ opacity: cameraReady ? 1 : 0.5 }}
              onClick={handleEnterFullscreenAndStart}
            >
              Enter Full-Screen &amp; Start Exam
            </button>
          </div>
        </section>

        <aside className="stack-md">
          <CameraPreview
            stream={cameraStream}
            status={cameraStatus}
            required={requireCamera}
          />
          <div className="surface-paper stack-xs">
            <span className="eyebrow">Monitoring Rules Configured</span>
            <div className="flex-between" style={{ fontSize: '0.86rem' }}>
              <span>Tab visibility tracking</span>
              <strong>{exam.monitoring?.trackTabSwitch ? 'Active' : 'Off'}</strong>
            </div>
            <div className="flex-between" style={{ fontSize: '0.86rem' }}>
              <span>Window focus tracking</span>
              <strong>{exam.monitoring?.trackWindowBlur ? 'Active' : 'Off'}</strong>
            </div>
            <div className="flex-between" style={{ fontSize: '0.86rem' }}>
              <span>Allowed warnings</span>
              <strong className="font-mono">{exam.monitoring?.maxWarnings || 3}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
