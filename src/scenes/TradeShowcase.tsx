import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from 'remotion';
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
          backgroundColor: theme.colors.primary,
          boxShadow: `0 0 ${20 * pulse}px ${theme.colors.primary}`,
          transform: `scale(${pulse})`,
        }}
      />

      {/* Label box */}
      <div
        style={{
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.primary}`,
          borderRadius: 12,
          padding: '10px 16px',
          maxWidth: 220,
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: theme.colors.primary,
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

export const TradeShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Determine which screenshot to show based on frame
  const phase1End = 120; // swap
  const phase2End = 240; // quotes
  const phase3End = durationInFrames; // limit orders

  const currentPhase = frame < phase1End ? 1 : frame < phase2End ? 2 : 3;

  // Screenshot transitions
  const swap = {
    opacity: interpolate(frame, [0, 20, phase1End - 20, phase1End], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    scale: interpolate(frame, [0, 30], [1.1, 1], { extrapolateRight: 'clamp' }),
  };

  const quotes = {
    opacity: interpolate(frame, [phase1End, phase1End + 20, phase2End - 20, phase2End], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    scale: interpolate(frame, [phase1End, phase1End + 30], [1.1, 1], { extrapolateRight: 'clamp' }),
  };

  const limitOrders = {
    opacity: interpolate(frame, [phase2End, phase2End + 20], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    scale: interpolate(frame, [phase2End, phase2End + 30], [1.1, 1], { extrapolateRight: 'clamp' }),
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
      {/* Title bar */}
      <div
        style={{
          opacity: titleOpacity,
          position: 'absolute',
          top: 40,
          left: 0,
          right: 0,
          textAlign: 'center',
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
          {currentPhase === 1 && 'Instant Token Swaps'}
          {currentPhase === 2 && 'Partial Fill Quotes'}
          {currentPhase === 3 && 'Limit Orders'}
        </h2>
      </div>

      {/* Screenshots container */}
      <div
        style={{
          position: 'absolute',
          top: 100,
          left: 60,
          right: 60,
          bottom: 40,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* Swap screenshot */}
        <div
          style={{
            position: 'absolute',
            opacity: swap.opacity,
            transform: `scale(${swap.scale})`,
          }}
        >
          <Img
            src={staticFile('trade-swap.png')}
            style={{
              maxWidth: '100%',
              maxHeight: 800,
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
          {/* Callouts for swap */}
          {currentPhase === 1 && (
            <>
              <Callout
                x={-240}
                y={180}
                label="Swap Form"
                description="Enter amount to swap between any Miden tokens"
                frame={frame}
                delay={30}
                direction="left"
              />
              <Callout
                x={700}
                y={120}
                label="Live Price Chart"
                description="Real-time price data from TradingView"
                frame={frame}
                delay={50}
              />
              <Callout
                x={700}
                y={400}
                label="Swap History"
                description="Track all confirmed swaps with transaction details"
                frame={frame}
                delay={70}
              />
            </>
          )}
        </div>

        {/* Quotes screenshot */}
        <div
          style={{
            position: 'absolute',
            opacity: quotes.opacity,
            transform: `scale(${quotes.scale})`,
          }}
        >
          <Img
            src={staticFile('trade-quotes.png')}
            style={{
              maxWidth: '100%',
              maxHeight: 800,
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
          {/* Callouts for quotes */}
          {currentPhase === 2 && (
            <>
              <Callout
                x={700}
                y={80}
                label="Available Quotes"
                description="See all partial fill offers from market makers"
                frame={frame - phase1End}
                delay={30}
              />
              <Callout
                x={700}
                y={220}
                label="Best Quote"
                description="Highlighted best rate for your trade size"
                frame={frame - phase1End}
                delay={50}
              />
              <Callout
                x={700}
                y={400}
                label="One-Click Fill"
                description="Instantly fill any quote with a single click"
                frame={frame - phase1End}
                delay={70}
              />
            </>
          )}
        </div>

        {/* Limit orders screenshot */}
        <div
          style={{
            position: 'absolute',
            opacity: limitOrders.opacity,
            transform: `scale(${limitOrders.scale})`,
          }}
        >
          <Img
            src={staticFile('trade-limit-orders.png')}
            style={{
              maxWidth: '100%',
              maxHeight: 800,
              borderRadius: 20,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
            }}
          />
          {/* Callouts for limit orders */}
          {currentPhase === 3 && (
            <>
              <Callout
                x={-240}
                y={100}
                label="Limit Orders"
                description="Set your price and let the market come to you"
                frame={frame - phase2End}
                delay={30}
                direction="left"
              />
              <Callout
                x={-240}
                y={350}
                label="Order Expiry"
                description="Choose how long your order stays active"
                frame={frame - phase2End}
                delay={50}
                direction="left"
              />
              <Callout
                x={700}
                y={380}
                label="Order History"
                description="Track open and filled orders in real-time"
                frame={frame - phase2End}
                delay={70}
              />
            </>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};
