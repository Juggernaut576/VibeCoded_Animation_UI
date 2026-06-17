/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SnowflakeEffect from './components/SnowflakeEffect';
import BalloonEffect from './components/BalloonEffect';

export default function App() {
  const [isSnowing, setIsSnowing] = useState(false);
  const [isBallooning, setIsBallooning] = useState(false);

  const handleSnowflakes = () => {
    if (isSnowing) return;
    setIsSnowing(true);
    setTimeout(() => setIsSnowing(false), 5000);
  };

  const handleBalloons = () => {
    if (isBallooning) return;
    setIsBallooning(true);
    setTimeout(() => setIsBallooning(false), 5000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative font-sans">
      {isSnowing && <SnowflakeEffect />}
      {isBallooning && <BalloonEffect />}
      
      <div className="relative z-10 w-full max-w-md bg-white border border-slate-200 rounded-lg shadow-sm p-8 flex flex-col items-center">
        <h1 className="text-[28px] font-bold text-slate-900 mb-2">
          Atmosphere
        </h1>
        <p className="text-sm text-slate-500 text-center mb-8 leading-relaxed">
          Select an ambient effect to briefly transform the environment. Each interaction lasts for five seconds.
        </p>

        <div className="flex flex-row w-full gap-3 justify-center">
          <button
            onClick={handleSnowflakes}
            disabled={isSnowing}
            className="flex-1 flex items-center justify-center rounded-md bg-blue-600 hover:brightness-110 text-white font-semibold text-sm transition-all py-2.5 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Snowflakes
          </button>

          <button
            onClick={handleBalloons}
            disabled={isBallooning}
            className="flex-1 flex items-center justify-center rounded-md bg-slate-500 hover:brightness-110 text-white font-semibold text-sm transition-all py-2.5 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Balloons
          </button>
        </div>
      </div>
    </div>
  );
}
