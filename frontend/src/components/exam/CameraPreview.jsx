import React, { useEffect, useRef } from 'react';

export default function CameraPreview({
  stream,
  status = 'idle',
  required = true,
  compact = false
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (videoEl && stream) {
      videoEl.srcObject = stream;
    }
  }, [stream]);

  const statusMeta = {
    active: { label: 'Camera Active', cls: 'tag-sage' },
    requesting: { label: 'Requesting...', cls: 'tag-yellow' },
    denied: { label: 'Permission Denied', cls: 'tag-coral' },
    unavailable: { label: 'No Camera Found', cls: 'tag-orange' },
    lost: { label: 'Stream Interrupted', cls: 'tag-coral' },
    idle: { label: required ? 'Check Pending' : 'Not Required', cls: 'tag' }
  };

  const currentMeta = statusMeta[status] || statusMeta.idle;

  return (
    <div className="camera-preview-box">
      <div className="flex-between" style={{ gap: '0.5rem' }}>
        <span className="eyebrow">Camera Preview</span>
        <span className={`tag ${currentMeta.cls}`}>{currentMeta.label}</span>
      </div>

      <div
        className="camera-video-frame"
        style={compact ? { aspectRatio: '16 / 9', maxHeight: '148px' } : undefined}
      >
        {stream && status === 'active' ? (
          <video ref={videoRef} autoPlay playsInline muted />
        ) : (
          <span>
            {status === 'denied'
              ? 'Camera permission blocked by browser'
              : status === 'unavailable'
                ? 'No camera device detected'
                : status === 'lost'
                  ? 'Camera stream stopped'
                  : required
                    ? 'Awaiting camera permission'
                    : 'Camera not required for this exam'}
          </span>
        )}
      </div>

      <p className="text-muted" style={{ fontSize: '0.73rem', marginTop: '0.45rem', lineHeight: 1.4 }}>
        Live preview &amp; permission status only. No video is recorded and no images are captured.
      </p>
    </div>
  );
}
