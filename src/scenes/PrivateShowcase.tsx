import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Img, staticFile } from 'remotion';
import { theme } from '../lib/theme';

const Callout: React.FC<{
  x: number;
  y: number;
  label: string;
  description: string;
  frame: number;
  delay: number;
  direction?: 'left' | 'right';
}> = ({ x, y, label, description, frame, delay, direction = 'right' }) => {
  const staggeredFrame = Math.max(0, frame - delay);

  const opacity = interpolate(staggeredFrame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(staggeredFrame, [0, 15], [0.8, 1], {
    extrapolateRight: 'clamp',
  });

  const pulse = 1 + Math.sin(staggeredFrame * 0.15) * 0.1;

  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity,
        transform: `scale(${scale})`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        flexDirection: direction === 'left' ? 'row-reverse' : 'row',
      }}
    >
      {/* Pulse dot */}
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: '50%',
          backgroundColor: theme.colors.success,
          boxShadow: `0 0 ${20 * pulse}px ${theme.colors.success}`,
          transform: `scale(${pulse})`,
        }}
      />

      {/* Label box */}
      <div
        style={{
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.success}`,
          borderRadius: 12,
          padding: '10px 16px',
          maxWidth: 220,
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: theme.colors.success,
            fontFamily: theme.fonts.heading,
            marginBottom: 4,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: 13,
            color: theme.colors.text.secondary,
            fontFamily: theme.fonts.body,
            lineHeight: 1.4,
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
};

const PrivacyBadge: React.FC<{ frame: number; delay: number }> = ({ frame, delay }) => {
  const staggeredFrame = Math.max(0, frame - delay);
  const opacity = interpolate(staggeredFrame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(staggeredFrame, [0, 20], [20, 0], { extrapolateRight: 'clamp' });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        backgroundColor: `${theme.colors.success}20`,
        border: `1px solid ${theme.colors.success}40`,
        borderRadius: 30,
        padding: '8px 20px',
      }}
    >
      <span style={{ fontSize: 20 }}>🔐</span>
      <span
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: theme.colors.success,
          fontFamily: theme.fonts.mono,
        }}
      >
        Zero-Knowledge Privacy
      </span>
    </div>
  );
};

export const PrivateShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Phase timing (3 phases now)
  const phase1End = Math.floor(durationInFrames / 3); // send
  const phase2End = Math.floor((durationInFrames * 2) / 3); // receive
  const currentPhase = frame < phase1End ? 1 : frame < phase2End ? 2 : 3;

  // Screenshot transitions
  const send = {
    opacity: interpolate(frame, [0, 20, phase1End - 20, phase1End], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    scale: interpolate(frame, [0, 30], [1.05, 1], { extrapolateRight: 'clamp' }),
  };

  const receive = {
    opacity: interpolate(frame, [phase1End, phase1End + 20, phase2End - 20, phase2End], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    scale: interpolate(frame, [phase1End, phase1End + 30], [1.05, 1], { extrapolateRight: 'clamp' }),
  };

  const history = {
    opacity: interpolate(frame, [phase2End, phase2End + 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    scale: interpolate(frame, [phase2End, phase2End + 30], [1.05, 1], { extrapolateRight: 'clamp' }),
  };

  // Title
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        background: theme.colors.background,
        fontFamily: theme.fonts.body,
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34, 197, 94, 0.1) 0%, transparent 70%)',
          transform: 'translate(-50%, -50%)',
        }}
      />

      {/* Title bar */}
      <div
        style={{
          opacity: titleOpacity,
          position: 'absolute',
          top: 40,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 16,
          zIndex: 10,
        }}
      >
        <h2
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: theme.colors.text.primary,
            margin: 0,
            fontFamily: theme.fonts.heading,
          }}
        >
          {currentPhase === 1 && 'Private Transfers'}
          {currentPhase === 2 && 'Payment Requests'}
          {currentPhase === 3 && 'Transaction History'}
        </h2>
        <PrivacyBadge frame={frame} delay={20} />
      </div>

      {/* Screenshots container */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          bottom: 40,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* Send screenshot */}
        <div
          style={{
            position: 'absolute',
            opacity: send.opacity,
            transform: `scale(${send.scale})`,
          }}
        >
          <Img
            src={staticFile('private-transfers.png')}
            style={{
              maxWidth: '100%',
              maxHeight: 700,
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
          {/* Callouts for send */}
          {currentPhase === 1 && (
            <>
              <Callout
                x={550}
                y={60}
                label="Encrypted Notes"
                description="Funds sent as encrypted Miden notes"
                frame={frame}
                delay={40}
              />
              <Callout
                x={550}
                y={180}
                label="Token Selection"
                description="Send any token in your wallet"
                frame={frame}
                delay={60}
              />
              <Callout
                x={550}
                y={300}
                label="Private Recipient"
                description="Only sender and recipient know the details"
                frame={frame}
                delay={80}
              />
            </>
          )}
        </div>

        {/* Receive screenshot */}
        <div
          style={{
            position: 'absolute',
            opacity: receive.opacity,
            transform: `scale(${receive.scale})`,
          }}
        >
          <Img
            src={staticFile('private-receive.png')}
            style={{
              maxWidth: '100%',
              maxHeight: 700,
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
          {/* Callouts for receive */}
          {currentPhase === 2 && (
            <>
              <Callout
                x={550}
                y={40}
                label="Request Payments"
                description="Generate payment links for any token"
                frame={frame - phase1End}
                delay={40}
              />
              <Callout
                x={550}
                y={180}
                label="Optional Message"
                description="Add context to your payment request"
                frame={frame - phase1End}
                delay={60}
              />
              <Callout
                x={550}
                y={340}
                label="Active Requests"
                description="Track pending and completed payments"
                frame={frame - phase1End}
                delay={80}
              />
            </>
          )}
        </div>

        {/* History screenshot */}
        <div
          style={{
            position: 'absolute',
            opacity: history.opacity,
            transform: `scale(${history.scale})`,
          }}
        >
          <Img
            src={staticFile('private-history.png')}
            style={{
              maxWidth: '100%',
              maxHeight: 700,
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
          {/* Callouts for history */}
          {currentPhase === 3 && (
            <>
              <Callout
                x={550}
                y={80}
                label="Sent Payments"
                description="Complete history of all private transfers"
                frame={frame - phase2End}
                delay={40}
              />
              <Callout
                x={550}
                y={200}
                label="Status Tracking"
                description="See pending and claimed payments"
                frame={frame - phase2End}
                delay={60}
              />
              <Callout
                x={550}
                y={340}
                label="Recipient Info"
                description="Track who received your transfers"
                frame={frame - phase2End}
                delay={80}
              />
            </>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
