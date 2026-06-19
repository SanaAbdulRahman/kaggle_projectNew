/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Particle {
  id: string;
  type: 'snowflake' | 'balloon';
  left: number;       // Horizontal start position (0 - 100%)
  size: number;       // Dimension of particle (px)
  duration: number;   // Full animation duration (seconds)
  color?: string;     // Color value (primarily for balloons)
  wiggle: number;     // Amplitude of side-to-side drift (px)
  rotationSpeed: number; // Speed of spin rotation
  spinDirection: number; // 1 or -1
}

export type SimulationType = 'snowflake' | 'balloon';

export interface ActiveSimulation {
  type: SimulationType;
  endTime: number;    // UTC Timestamp for completion
  timeLeft: number;   // Seconds remaining
}
