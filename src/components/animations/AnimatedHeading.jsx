// FILE: src/components/animations/AnimatedHeading.jsx
import React, { useState, useEffect } from 'react';

const AnimatedHeading = ({
  text,
  initialDelay = 200,
  charDelay = 30,
  transitionDuration = 500,
  className = '',
  style = {},
}) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(true);
    }, initialDelay);
    return () => clearTimeout(timer);
  }, [initialDelay]);

  // Support both physical and literal '\n' string representations
  const lines = text.replace(/\\n/g, '\n').split('\n');

  return (
    <h1 className={className} style={{ ...style, display: 'block' }}>
      {lines.map((line, lineIndex) => {
        const words = line.split(' ');
        let charCount = 0; // Cumulative count within this specific line for stagger delay

        return (
          <span key={lineIndex} className="block whitespace-nowrap lg:whitespace-normal">
            {words.map((word, wordIndex) => {
              return (
                <span key={wordIndex} className="inline-block whitespace-nowrap">
                  {word.split('').map((char, charIndex) => {
                    const delay = (lineIndex * line.length * charDelay) + (charCount * charDelay);
                    charCount++;
                    return (
                      <span
                        key={charIndex}
                        className="inline-block transition-all ease-out"
                        style={{
                          opacity: animate ? 1 : 0,
                          transform: animate ? 'translateX(0)' : 'translateX(-18px)',
                          transitionDuration: `${transitionDuration}ms`,
                          transitionDelay: `${delay}ms`,
                        }}
                      >
                        {char}
                      </span>
                    );
                  })}
                  {/* Append a non-breaking space after the word, unless it is the last word in the line */}
                  {wordIndex < words.length - 1 && (
                    <span
                      className="inline-block transition-all ease-out"
                      style={{
                        opacity: animate ? 1 : 0,
                        transform: animate ? 'translateX(0)' : 'translateX(-18px)',
                        transitionDuration: `${transitionDuration}ms`,
                        transitionDelay: `${(lineIndex * line.length * charDelay) + (charCount * charDelay)}ms`,
                      }}
                    >
                      {'\u00A0'}
                    </span>
                  )}
                  {/* Account for the spacer character in delay index calculations */}
                  {(() => {
                    if (wordIndex < words.length - 1) {
                      charCount++;
                    }
                    return null;
                  })()}
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
};

export default AnimatedHeading;
