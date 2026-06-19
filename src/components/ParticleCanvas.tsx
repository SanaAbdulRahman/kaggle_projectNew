/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Snowflake } from 'lucide-react';
import { Particle } from '../types';

const BalloonSVG = ({ size, color, id }: { size: number; color: string; id: string }) => {
  const stringHeight = size * 1.5;
  const balloonHeight = size * 1.35;
  const gradId = `balloon-grad-${id}`;
  
  return (
    <div style={{ width: size, height: balloonHeight + stringHeight }} className="relative select-none pointer-events-none">
      <svg 
        width={size} 
        height={balloonHeight + stringHeight} 
        viewBox={`0 0 ${size} ${balloonHeight + stringHeight}`}
        className="overflow-visible"
      >
        <defs>
          {/* Sphere reflection 3D gradient */}
          <radialGradient id={gradId} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="30%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="1" />
          </radialGradient>
        </defs>
        
        {/* Wavy premium string */}
        <path
          d={`M ${size / 2} ${balloonHeight} Q ${size / 2 - 14} ${balloonHeight + stringHeight * 0.4}, ${size / 2 + 6} ${balloonHeight + stringHeight * 0.8} T ${size / 2} ${balloonHeight + stringHeight}`}
          stroke="#4a4a52"
          strokeWidth="1.2"
          strokeDasharray="1.5 1.5"
          fill="none"
          opacity="0.8"
        />
        
        {/* Balloon contour */}
        <path
          d={`M 0 ${balloonHeight * 0.45} 
             C 0 ${balloonHeight * 0.12}, ${size} ${balloonHeight * 0.12}, ${size} ${balloonHeight * 0.45} 
             C ${size} ${balloonHeight * 0.78}, ${size / 2 + 4} ${balloonHeight * 0.98}, ${size / 2} ${balloonHeight} 
             C ${size / 2 - 4} ${balloonHeight * 0.98}, 0 ${balloonHeight * 0.78}, 0 ${balloonHeight * 0.45} Z`}
          fill={`url(#${gradId})`}
        />
        
        {/* Soft elegant glossy plastic highlights */}
        <ellipse 
          cx={size * 0.3} 
          cy={balloonHeight * 0.28} 
          rx={size * 0.08} 
          ry={balloonHeight * 0.06} 
          fill="rgba(255, 255, 255, 0.55)"
          transform={`rotate(-22, ${size * 0.3}, ${balloonHeight * 0.28})`}
        />
        
        {/* Tied knot at bottom */}
        <polygon
          points={`${size / 2 - 4},${balloonHeight} ${size / 2 + 4},${balloonHeight} ${size / 2},${balloonHeight + 4.5}`}
          fill={color}
          stroke={color}
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

interface ParticleCanvasProps {
  particles: Particle[];
}

export default function ParticleCanvas({ particles }: ParticleCanvasProps) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10 select-none">
      <AnimatePresence mode="popLayout">
        {particles.map((particle) => {
          if (particle.type === 'snowflake') {
            return (
              <motion.div
                key={particle.id}
                initial={{ 
                  y: -50, 
                  x: 0,
                  opacity: 0,
                  rotate: 0
                }}
                animate={{ 
                  y: '105vh',
                  x: [0, particle.wiggle, -particle.wiggle, particle.wiggle / 2, 0],
                  opacity: [0, 0.85, 0.85, 0.4, 0],
                  rotate: [0, 180 * particle.spinDirection * particle.rotationSpeed, 360 * particle.spinDirection * particle.rotationSpeed]
                }}
                transition={{ 
                  duration: particle.duration, 
                  ease: 'linear',
                  times: [0, 0.15, 0.85, 0.95, 1]
                }}
                className="absolute py-2"
                style={{ 
                  left: `${particle.left}%`,
                }}
              >
                <div style={{ width: particle.size, height: particle.size }} className="flex items-center justify-center">
                  <Snowflake 
                    size={particle.size} 
                    className="text-indigo-200/90 drop-shadow-[0_2px_8px_rgba(165,180,252,0.4)] stroke-[1.25]" 
                  />
                </div>
              </motion.div>
            );
          } else {
            return (
              <motion.div
                key={particle.id}
                initial={{ 
                  y: '105vh',
                  x: 0,
                  opacity: 0,
                  rotate: particle.spinDirection * 6
                }}
                animate={{ 
                  y: -180,
                  x: [0, -particle.wiggle * 0.7, particle.wiggle * 1.1, -particle.wiggle * 0.4, 0],
                  opacity: [0, 0.9, 0.9, 0.7, 0],
                  rotate: [
                    particle.spinDirection * 6, 
                    -particle.spinDirection * 9, 
                    particle.spinDirection * 7, 
                    -particle.spinDirection * 4,
                    0
                  ]
                }}
                transition={{ 
                  duration: particle.duration, 
                  ease: 'easeInOut',
                  times: [0, 0.12, 0.85, 0.95, 1]
                }}
                className="absolute px-2"
                style={{ 
                  left: `${particle.left}%`,
                }}
              >
                <BalloonSVG 
                  size={particle.size} 
                  color={particle.color || '#6366f1'} 
                  id={particle.id} 
                />
              </motion.div>
            );
          }
        })}
      </AnimatePresence>
    </div>
  );
}
