/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { JOURNEY_CARDS } from './data/journeyCards';
import { Header } from './components/Header';
import { ChristmasBackdrop } from './components/ChristmasBackdrop';
import { SwipeCardDeck } from './components/SwipeCardDeck';
import { Footer } from './components/Footer';

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="relative min-h-screen flex flex-col text-slate-900">
      <ChristmasBackdrop />

      <Header />

      <main className="relative z-30 flex-1 flex items-center justify-center px-6 pt-10 pb-8 sm:pt-14 sm:pb-12">
        <div className="w-full max-w-[600px]">
          <SwipeCardDeck
            cards={JOURNEY_CARDS}
            currentIndex={currentIndex}
            onIndexChange={setCurrentIndex}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
