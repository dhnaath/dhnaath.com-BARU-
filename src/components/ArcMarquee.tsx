import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  useAnimationFrame,
  type MotionValue,
} from 'motion/react';

export interface ArcMarqueeImage {
  id?: string;
  src?: string;
  alt?: string;
  isGradient?: boolean;
  gradientColors?: string[];
  animationType?: 'flow1' | 'flow2' | 'flow3' | 'flow4' | 'flow5' | string;
  title?: string | React.ReactNode;
  subtitle?: string;
  code?: string;
  note?: string;
  href?: string;
  color?: string;
}

interface ArcMarqueeProps {
  images: ArcMarqueeImage[];
  cardWidth?: number;
  cardHeight?: number;
  speed?: number;
  verticalPadding?: number;
  gap?: number;
  onSelectCard?: (card: ArcMarqueeImage) => void;
}

export default function ArcMarquee({
  images,
  cardWidth = 315,
  cardHeight = 417,
  speed = 34,
  verticalPadding = 340,
  gap = 45,
  onSelectCard,
}: ArcMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const itemWidth = cardWidth + gap;
  const safeImages = images.length > 0 ? images : [{ title: 'Item', color: '#2d2d2d' }];
  const tripleImages = [...safeImages, ...safeImages, ...safeImages];
  const totalSetWidth = safeImages.length * itemWidth;

  const offset = useMotionValue(totalSetWidth);
  const [isDragging, setIsDragging] = useState(false);
  const didDragRef = useRef(false);
  const dummyX = useMotionValue(0);

  useEffect(() => {
    offset.set(totalSetWidth);
  }, [offset, totalSetWidth]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useAnimationFrame((_, delta) => {
    if (isDragging || containerWidth === 0 || totalSetWidth <= 0) return;

    const moveAmount = (speed * Math.min(delta, 64)) / 1000;
    let newOffset = offset.get() + moveAmount;

    if (newOffset >= totalSetWidth * 2) {
      newOffset -= totalSetWidth;
    } else if (newOffset < totalSetWidth) {
      newOffset += totalSetWidth;
    }

    offset.set(newOffset);
  });

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      className="relative flex w-full cursor-grab items-start justify-center overflow-hidden py-6 active:cursor-grabbing md:py-8"
      style={{ height: cardHeight + verticalPadding }}
    >
      <motion.div
        className="absolute inset-0"
        style={{ x: dummyX }}
        drag="x"
        onDragStart={() => {
          didDragRef.current = false;
          setIsDragging(true);
        }}
        onDragEnd={() => {
          setIsDragging(false);
          window.setTimeout(() => {
            didDragRef.current = false;
          }, 80);
        }}
        onDrag={(_, info) => {
          if (Math.abs(info.offset.x) > 5) {
            didDragRef.current = true;
          }
          let newOffset = offset.get() - info.delta.x;
          if (newOffset >= totalSetWidth * 2) {
            newOffset -= totalSetWidth;
          } else if (newOffset < totalSetWidth) {
            newOffset += totalSetWidth;
          }
          offset.set(newOffset);
        }}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
      >
        {containerWidth > 0 &&
          tripleImages.map((image, i) => (
            <ArcCard
              key={`${i}-${image.id ?? image.src ?? i}`}
              image={image}
              index={i}
              offset={offset}
              itemWidth={itemWidth}
              cardWidth={cardWidth}
              cardHeight={cardHeight}
              containerWidth={containerWidth}
              onClick={() => {
                if (!didDragRef.current && onSelectCard) {
                  onSelectCard(image);
                }
              }}
            />
          ))}
      </motion.div>
    </div>
  );
}

const ArcCard: React.FC<{
  image: ArcMarqueeImage;
  index: number;
  offset: MotionValue<number>;
  itemWidth: number;
  cardWidth: number;
  cardHeight: number;
  containerWidth: number;
  onClick?: () => void;
}> = ({
  image,
  index,
  offset,
  itemWidth,
  cardWidth,
  cardHeight,
  containerWidth,
  onClick,
}) => {
  const cardBaseX = index * itemWidth;
  const containerCenterX = containerWidth / 2;
  const initialXOffset = containerCenterX - cardWidth / 2;

  const x = useTransform(offset, (o: number) => initialXOffset + cardBaseX - o);
  const ARC_RADIUS = Math.max(containerWidth * 1.6, cardWidth * 2.2);

  const getTheta = (o: number) => {
    const currentX = initialXOffset + cardBaseX - o;
    const cardCenterX = currentX + cardWidth / 2;
    const distance = cardCenterX - containerCenterX;
    const clampedDistance = Math.max(-ARC_RADIUS, Math.min(ARC_RADIUS, distance));
    const rawTheta = Math.asin(clampedDistance / ARC_RADIUS);
    const MAX_THETA_RAD = (32 * Math.PI) / 180;
    return Math.max(-MAX_THETA_RAD, Math.min(MAX_THETA_RAD, rawTheta));
  };

  const y = useTransform(offset, (o: number) => {
    const theta = getTheta(o);
    return ARC_RADIUS - ARC_RADIUS * Math.cos(theta);
  });

  const rotate = useTransform(offset, (o: number) => {
    const theta = getTheta(o);
    return theta * (180 / Math.PI);
  });

  const scale = useTransform(offset, (o: number) => {
    const currentX = initialXOffset + cardBaseX - o;
    const cardCenterX = currentX + cardWidth / 2;
    const distance = cardCenterX - containerCenterX;
    const clampedDistance = Math.max(-ARC_RADIUS, Math.min(ARC_RADIUS, distance));
    return 1 - Math.abs(clampedDistance / ARC_RADIUS) * 0.15;
  });

  return (
    <motion.div
      onClick={onClick}
      className="absolute top-0 overflow-hidden rounded-[20pt] shadow-lg will-change-transform select-none"
      style={{
        left: 0,
        width: cardWidth,
        height: cardHeight,
        x,
        y,
        rotate,
        scale,
        border: '1px solid var(--color-border)',
        backgroundColor: !image.isGradient && image.color ? image.color : '#1b1b1b',
      }}
    >
      {image.isGradient && image.gradientColors && (
        <GradientBlobs
          colors={image.gradientColors}
          animationType={image.animationType || 'flow1'}
        />
      )}

      {image.src && (
        <img
          src={image.src}
          alt={image.alt || (typeof image.title === 'string' ? image.title : 'Showcase card')}
          referrerPolicy="no-referrer"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      )}

      {image.title && (
        <div
          className={`absolute inset-0 flex h-full w-full flex-col justify-end p-5 md:p-6 ${
            image.src ? 'bg-gradient-to-t from-black/72 via-black/22 to-transparent' : ''
          }`}
        >
          {image.subtitle && (
            <span className="relative z-10 mb-1 text-[12px] font-medium tracking-[0.02em] text-white/80 [filter:drop-shadow(0_1px_4px_rgba(0,0,0,0.55))]">
              {image.subtitle}
            </span>
          )}
          <h3 className="relative z-10 text-[18px] leading-tight font-bold text-white [filter:drop-shadow(0_0_8px_rgba(0,0,0,0.5))] md:text-xl">
            {image.title}
          </h3>
        </div>
      )}
    </motion.div>
  );
};

interface BlobConfig {
  animate: {
    x: string[];
    y: string[];
    scale: number[];
  };
  dur: number;
  cls: string;
}

function GradientBlobs({
  colors,
  animationType,
}: {
  colors: string[];
  animationType: string;
}) {
  const configs: Record<string, BlobConfig[]> = {
    flow1: [
      { animate: { x: ['0%', '20%', '-20%', '0%'], y: ['0%', '20%', '-20%', '0%'], scale: [1, 1.2, 0.8, 1] }, dur: 8, cls: 'top-[-20%] left-[-20%]' },
      { animate: { x: ['0%', '-30%', '10%', '0%'], y: ['0%', '20%', '-10%', '0%'], scale: [1, 1.3, 0.9, 1] }, dur: 9, cls: 'top-[-10%] right-[-20%]' },
      { animate: { x: ['0%', '20%', '-20%', '0%'], y: ['0%', '-30%', '20%', '0%'], scale: [1, 0.8, 1.2, 1] }, dur: 10, cls: 'bottom-[-20%] left-[-10%]' },
      { animate: { x: ['0%', '-20%', '20%', '0%'], y: ['0%', '-20%', '30%', '0%'], scale: [1, 1.1, 0.9, 1] }, dur: 11, cls: 'bottom-[-20%] right-[-20%]' },
    ],
    flow2: [
      { animate: { x: ['-10%', '30%', '-20%', '-10%'], y: ['-10%', '40%', '-30%', '-10%'], scale: [1, 1.5, 0.8, 1] }, dur: 12, cls: 'top-[-10%] left-[-10%]' },
      { animate: { x: ['20%', '-40%', '10%', '20%'], y: ['10%', '-30%', '20%', '10%'], scale: [1, 0.9, 1.4, 1] }, dur: 14, cls: 'top-[10%] right-[-10%]' },
      { animate: { x: ['0%', '40%', '-40%', '0%'], y: ['30%', '-20%', '40%', '30%'], scale: [1.2, 0.8, 1.3, 1.2] }, dur: 11, cls: 'bottom-[-10%] left-[-10%]' },
      { animate: { x: ['-30%', '20%', '-30%', '-30%'], y: ['-20%', '30%', '-10%', '-20%'], scale: [0.9, 1.5, 0.9, 0.9] }, dur: 15, cls: 'bottom-[10%] right-[-10%]' },
    ],
    flow3: [
      { animate: { x: ['0%', '50%', '0%'], y: ['0%', '50%', '0%'], scale: [0.8, 1.4, 0.8] }, dur: 6, cls: 'top-[-30%] left-[-30%]' },
      { animate: { x: ['0%', '-50%', '0%'], y: ['0%', '50%', '0%'], scale: [1.2, 0.7, 1.2] }, dur: 7, cls: 'top-[-30%] right-[-30%]' },
      { animate: { x: ['0%', '50%', '0%'], y: ['0%', '-50%', '0%'], scale: [0.9, 1.3, 0.9] }, dur: 5, cls: 'bottom-[-30%] left-[-30%]' },
      { animate: { x: ['0%', '-50%', '0%'], y: ['0%', '-50%', '0%'], scale: [1.1, 0.8, 1.1] }, dur: 8, cls: 'bottom-[-30%] right-[-30%]' },
    ],
    flow4: [
      { animate: { x: ['-20%', '40%', '-20%'], y: ['40%', '-20%', '40%'], scale: [1, 1.8, 1] }, dur: 18, cls: 'top-[-20%] left-[-20%]' },
      { animate: { x: ['40%', '-20%', '40%'], y: ['40%', '-20%', '40%'], scale: [1.3, 0.8, 1.3] }, dur: 16, cls: 'top-[-10%] right-[-10%]' },
      { animate: { x: ['-30%', '30%', '-30%'], y: ['-30%', '30%', '-30%'], scale: [0.8, 1.4, 0.8] }, dur: 19, cls: 'bottom-[-20%] left-[-20%]' },
      { animate: { x: ['30%', '-30%', '30%'], y: ['-30%', '30%', '-30%'], scale: [1.5, 0.9, 1.5] }, dur: 17, cls: 'bottom-[-10%] right-[-10%]' },
    ],
    flow5: [
      { animate: { x: ['0%', '40%', '0%', '-40%', '0%'], y: ['-40%', '0%', '40%', '0%', '-40%'], scale: [1, 1.3, 1, 1.3, 1] }, dur: 20, cls: 'top-[-10%] left-[-10%]' },
      { animate: { x: ['0%', '-40%', '0%', '40%', '0%'], y: ['40%', '0%', '-40%', '0%', '40%'], scale: [1.2, 0.9, 1.2, 0.9, 1.2] }, dur: 22, cls: 'bottom-[-10%] right-[-10%]' },
      { animate: { x: ['-40%', '0%', '40%', '0%', '-40%'], y: ['0%', '40%', '0%', '-40%', '0%'], scale: [0.8, 1.4, 0.8, 1.4, 0.8] }, dur: 18, cls: 'top-[-10%] right-[-10%]' },
      { animate: { x: ['40%', '0%', '-40%', '0%', '40%'], y: ['0%', '-40%', '0%', '40%', '0%'], scale: [1.4, 0.8, 1.4, 0.8, 1.4] }, dur: 24, cls: 'bottom-[-10%] left-[-10%]' },
    ],
  };

  const pattern = configs[animationType] || configs.flow1;

  return (
    <div
      className="pointer-events-none relative h-full w-full overflow-hidden"
      style={{ backgroundColor: colors[0] ?? 'var(--color-bg)' }}
    >
      {pattern.map((blob, i) => (
        <motion.div
          key={i}
          animate={blob.animate}
          transition={{ duration: blob.dur, repeat: Infinity, ease: 'easeInOut' }}
          className={`filter blur-[30px] absolute ${blob.cls} h-[80%] w-[80%] rounded-full opacity-[98%]`}
          style={{ backgroundColor: colors[i % colors.length] }}
        />
      ))}
    </div>
  );
}
