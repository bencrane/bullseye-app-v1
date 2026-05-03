import { useState, useEffect } from 'react';

export type SignalState = 'PENDING' | 'PROVISIONED';

export interface MarketSignal {
  id: string;
  timestamp: number;
  estimatedValue: number;
  state: SignalState;
}

export interface EngineConfig {
  goal: number;
  pplBid: number;
  yieldRate: number; // e.g., 0.1 for 10% close rate
}

export function useMarketEngine(config: EngineConfig) {
  // Initialize with 6 static signals to avoid "staggering" in
  const [signals, setSignals] = useState<MarketSignal[]>([
    { id: 'PRD-7377', timestamp: Date.now() - 120000, estimatedValue: 20748, state: 'PROVISIONED' },
    { id: 'PRD-9950', timestamp: Date.now() - 300000, estimatedValue: 35931, state: 'PROVISIONED' },
    { id: 'PRD-8096', timestamp: Date.now() - 600000, estimatedValue: 41570, state: 'PROVISIONED' },
    { id: 'PRD-9924', timestamp: Date.now() - 900000, estimatedValue: 9229, state: 'PROVISIONED' },
  ]);
  
  const [activeAllocations, setActiveAllocations] = useState(0);

  // Fulfillment Math: Days to Fill = Goal / (PPL * Yield) * Calibration
  const effectiveVelocity = config.pplBid > 0 && config.yieldRate > 0 
    ? (config.pplBid * config.yieldRate)
    : 0;
    
  // Calibration factor to make the demo numbers look like realistic timelines
  const CALIBRATION_FACTOR = 0.08; 
  
  const daysToFill = config.pplBid > 0 && config.yieldRate > 0
    ? Math.max(1, Math.round((config.goal / (config.pplBid * config.yieldRate)) * CALIBRATION_FACTOR))
    : 999;

  const isLowPriority = daysToFill > 90;

  // Signal Generator Effect - DISABLED per user request to "leave it"
  useEffect(() => {
    /* 
    const baseInterval = 8000; 
    const speedFactor = config.pplBid > 0 ? Math.max(0.5, 1200 / config.pplBid) : 1;
    const intervalMs = baseInterval * speedFactor;

    const intervalId = setInterval(() => {
      const newSignal: MarketSignal = {
        id: `PRD-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: Date.now(),
        estimatedValue: Math.floor(5000 + Math.random() * 45000),
        state: 'PROVISIONED',
      };

      setSignals(prev => {
        const updated = [newSignal, ...prev].slice(0, 15);
        return updated;
      });

      setActiveAllocations(prev => prev + 1);
    }, intervalMs);

    return () => clearInterval(intervalId);
    */
  }, [config.pplBid]);

  return {
    signals,
    daysToFill: daysToFill === 999 ? '∞' : daysToFill,
    isLowPriority,
    activeAllocations,
    effectiveVelocity
  };
}
