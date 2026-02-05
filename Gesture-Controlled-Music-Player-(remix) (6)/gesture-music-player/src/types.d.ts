/* MediaPipe type definitions */

interface HandsConstructorOptions {
  locateFile?: (file: string) => string;
}

declare class Hands {
  constructor(options: HandsConstructorOptions);
  setOptions(options: HandsOptions): void;
  onResults(callback: (results: HandsResults) => void): void;
  send(options: { image: HTMLVideoElement }): Promise<void>;
}

interface HandsOptions {
  maxNumHands: number;
  modelComplexity: number;
  minDetectionConfidence: number;
  minTrackingConfidence: number;
}

interface HandsResults {
  multiHandLandmarks?: Array<Array<{ x: number; y: number; z: number }>>;
  multiHandedness?: Array<{ score: number; label: string }>;
}

declare class Camera {
  constructor(
    videoElement: HTMLVideoElement,
    options: {
      onFrame: () => Promise<void>;
      width: number;
      height: number;
    }
  );
  start(): void;
  stop(): void;
}

// MediaPipe drawing utilities
declare function drawConnectors(
  canvasCtx: CanvasRenderingContext2D,
  landmarks: Array<{ x: number; y: number; z: number }>,
  connections: Array<[number, number]>,
  options?: {
    color?: string;
    lineWidth?: number;
  }
): void;

declare function drawLandmarks(
  canvasCtx: CanvasRenderingContext2D,
  landmarks: Array<{ x: number; y: number; z: number }>,
  options?: {
    color?: string;
    lineWidth?: number;
    radius?: number;
  }
): void;

declare const HAND_CONNECTIONS: Array<[number, number]>;
