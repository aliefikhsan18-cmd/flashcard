import { useState, useEffect } from "react";

const CARDS = [
  { q: "What is the difference between var, let, and const?", a: "var is function-scoped and can be re-declared. let and const are block-scoped. let allows reassignment; const does not — but const objects can still have their contents mutated." },
  { q: "What is a closure in JavaScript?", a: "A closure is a function that retains access to its outer (enclosing) scope even after the outer function has returned. It 'closes over' the variables it references." },
  { q: "Explain the event loop in JavaScript.", a: "The event loop continuously checks the call stack and the task queue. When the stack is empty, it pushes the next queued callback onto the stack, enabling async non-blocking behavior." },
  { q: "What is the virtual DOM in React?", a: "The virtual DOM is an in-memory representation of the real DOM. React diffs the new virtual DOM against the previous one and only applies the minimal set of real DOM changes needed." },
  { q: "What are React hooks?", a: "Hooks (introduced in React 16.8) let functional components use state and lifecycle features. Core hooks include useState, useEffect, useContext, useRef, and useCallback." },
  { q: "What is the difference between == and === in JavaScript?", a: "== performs type coercion before comparing (loose equality). === compares both value AND type without coercion (strict equality). Always prefer === to avoid unexpected bugs." },
  { q: "What is a Promise?", a: "A Promise is an object representing the eventual completion or failure of an async operation. It can be in one of three states: pending, fulfilled, or rejected." },
  { q: "What is the difference between null and undefined?", a: "undefined means a variable has been declared but not yet assigned a value. null is an intentional assignment representing 'no value' or 'empty'." },
  { q: "What is CSS specificity?", a: "Specificity is the algorithm browsers use to determine which CSS rule applies. It's calculated as a score: inline styles > IDs > classes/attributes > elements. Higher specificity wins." },
  { q: "What is the difference between flexbox and CSS grid?", a: "Flexbox is one-dimensional — it handles layout in a row OR column. Grid is two-dimensional — it handles rows AND columns simultaneously, making it better for complex page layouts." },
  { q: "What is an API?", a: "An API (Application Programming Interface) is a contract that defines how software components communicate. A REST API uses HTTP methods (GET, POST, PUT, DELETE) to exchange data, usually as JSON." },
  { q: "What is async/await in JavaScript?", a: "async/await is syntactic sugar over Promises. An async function always returns a Promise; await pauses execution inside that function until the awaited Promise settles, making async code read synchronously." },
  { q: "What is the box model in CSS?", a: "Every HTML element is a rectangular box composed of: content → padding → border → margin. box-sizing: border-box makes width/height include padding and border, simplifying layouts." },
  { q: "What is event delegation?", a: "Event delegation attaches a single listener to a parent element instead of many listeners to children. It works because events bubble up the DOM — you check event.target to identify the source." },
  { q: "What is the difference between localStorage and sessionStorage?", a: "Both store key-value pairs in the browser. localStorage persists until explicitly cleared. sessionStorage is cleared when the browser tab is closed." },
  { q: "What is a RESTful API?", a: "A RESTful API follows REST constraints: stateless, client-server architecture, uniform interface, cacheable responses. Each URL represents a resource; HTTP verbs (GET/POST/PUT/DELETE) define the action." },
  { q: "What is the difference between synchronous and asynchronous code?", a: "Synchronous code executes line-by-line, blocking the next line until the current finishes. Asynchronous code (callbacks, Promises, async/await) lets the program continue while waiting for an operation to complete." },
  { q: "What is a higher-order function?", a: "A higher-order function takes a function as an argument or returns a function. Classic examples: Array.map(), filter(), reduce(), and forEach() all accept callback functions." },
  { q: "What is the difference between margin and padding in CSS?", a: "Padding is space inside the element, between content and border — it has the element's background. Margin is space outside the border — it's transparent and collapses with adjacent margins." },
  { q: "What is TypeScript?", a: "TypeScript is a statically-typed superset of JavaScript developed by Microsoft. It adds optional type annotations, interfaces, and generics that catch errors at compile time, then compiles down to plain JavaScript." },
];

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Lato:wght@300;400;700&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Lato', sans-serif;
    background: #f5f0e8;
    min-height: 100vh;
  }

  .app {
    min-height: 100vh;
    background: #f5f0e8;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 32px 20px;
    position: relative;
    overflow: hidden;
  }

  .bg-deco {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }
  .bg-circle {
    position: absolute;
    border-radius: 50%;
    opacity: 0.07;
  }
  .bg-circle-1 { width: 600px; height: 600px; background: #c0392b; top: -200px; right: -150px; }
  .bg-circle-2 { width: 400px; height: 400px; background: #2c3e50; bottom: -100px; left: -100px; }

  .header {
    text-align: center;
    margin-bottom: 36px;
  }
  .eyebrow {
    font-family: 'Lato', sans-serif;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: #c0392b;
    margin-bottom: 10px;
  }
  .title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(32px, 6vw, 52px);
    font-weight: 900;
    color: #1a1a1a;
    line-height: 1.1;
  }
  .subtitle {
    font-family: 'Lato', sans-serif;
    font-size: 14px;
    color: #888;
    margin-top: 8px;
    font-weight: 300;
    letter-spacing: 0.5px;
  }

  /* Progress */
  .progress-wrap {
    width: 100%;
    max-width: 560px;
    margin-bottom: 28px;
  }
  .progress-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .progress-label {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #aaa;
  }
  .progress-count {
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 700;
    color: #1a1a1a;
  }
  .progress-track {
    height: 4px;
    background: rgba(0,0,0,0.1);
    border-radius: 99px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #c0392b, #e74c3c);
    border-radius: 99px;
    transition: width 0.5s cubic-bezier(0.4,0,0.2,1);
  }

  /* Card scene */
  .scene {
    width: 100%;
    max-width: 560px;
    perspective: 1200px;
    margin-bottom: 28px;
  }
  .card-inner {
    position: relative;
    width: 100%;
    min-height: 280px;
    transition: transform 0.65s cubic-bezier(0.4, 0, 0.2, 1);
    transform-style: preserve-3d;
    cursor: pointer;
  }
  .card-inner.flipped {
    transform: rotateY(180deg);
  }
  .card-face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 44px 40px;
    min-height: 280px;
  }
  .card-front {
    background: #fff;
    border: 1px solid rgba(0,0,0,0.07);
    box-shadow: 0 8px 40px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.06);
  }
  .card-back {
    background: #2c3e50;
    box-shadow: 0 8px 40px rgba(44,62,80,0.3);
    transform: rotateY(180deg);
  }
  .card-tag {
    position: absolute;
    top: 20px;
    left: 24px;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 3px;
    text-transform: uppercase;
  }
  .card-front .card-tag { color: #ccc; }
  .card-back .card-tag { color: rgba(255,255,255,0.3); }

  .card-number {
    position: absolute;
    top: 18px;
    right: 24px;
    font-family: 'Playfair Display', serif;
    font-size: 13px;
    font-weight: 700;
  }
  .card-front .card-number { color: #ddd; }
  .card-back .card-number { color: rgba(255,255,255,0.25); }

  .card-q {
    font-family: 'Playfair Display', serif;
    font-size: clamp(17px, 3vw, 22px);
    font-weight: 700;
    color: #1a1a1a;
    text-align: center;
    line-height: 1.5;
  }
  .card-a {
    font-family: 'Lato', sans-serif;
    font-size: clamp(14px, 2.5vw, 16px);
    color: rgba(255,255,255,0.88);
    text-align: center;
    line-height: 1.75;
    font-weight: 300;
  }

  .flip-hint {
    position: absolute;
    bottom: 18px;
    right: 22px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    opacity: 0.35;
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .card-front .flip-hint { color: #333; }
  .card-back .flip-hint { color: #fff; }

  /* Navigation */
  .nav {
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    max-width: 560px;
  }
  .nav-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid rgba(0,0,0,0.12);
    background: #fff;
    cursor: pointer;
    transition: all 0.2s;
    color: #333;
    font-size: 18px;
    flex-shrink: 0;
    box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  }
  .nav-btn:hover:not(:disabled) {
    border-color: #c0392b;
    color: #c0392b;
    transform: scale(1.08);
  }
  .nav-btn:disabled { opacity: 0.3; cursor: default; }

  .nav-dots {
    display: flex;
    gap: 6px;
    flex: 1;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(0,0,0,0.12);
    cursor: pointer;
    transition: all 0.25s;
  }
  .dot.active { background: #c0392b; transform: scale(1.3); }
  .dot.seen { background: rgba(192,57,43,0.35); }

  .seen-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 24px;
    padding: 6px 14px;
    border-radius: 99px;
    background: rgba(192,57,43,0.08);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #c0392b;
  }
`;

export default function App() {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(new Set());

  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = STYLES;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  const go = (dir) => {
    const next = idx + dir;
    if (next < 0 || next >= CARDS.length) return;
    setSeen(s => new Set([...s, idx]));
    setFlipped(false);
    setTimeout(() => setIdx(next), flipped ? 350 : 0);
  };

  const jumpTo = (i) => {
    if (i === idx) return;
    setSeen(s => new Set([...s, idx]));
    setFlipped(false);
    setTimeout(() => setIdx(i), flipped ? 350 : 0);
  };

  const flip = () => setFlipped(f => !f);

  const pct = Math.round(((seen.size + (seen.has(idx) ? 0 : 0)) / CARDS.length) * 100);
  const viewedCount = seen.size + (seen.has(idx) ? 0 : 1);

  return (
    <div className="app">
      <div className="bg-deco">
        <div className="bg-circle bg-circle-1" />
        <div className="bg-circle bg-circle-2" />
      </div>

      <div className="header">
        <div className="eyebrow">Study Deck</div>
        <h1 className="title">Flash<br/>Cards</h1>
        <p className="subtitle">JavaScript & Web Development · {CARDS.length} cards</p>
      </div>

      <div className="progress-wrap">
        <div className="progress-row">
          <span className="progress-label">Progress</span>
          <span className="progress-count">{viewedCount} / {CARDS.length}</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${(viewedCount / CARDS.length) * 100}%` }} />
        </div>
      </div>

      <div className="scene">
        <div className={`card-inner${flipped ? " flipped" : ""}`} onClick={flip}>
          {/* Front */}
          <div className="card-face card-front">
            <span className="card-tag">Question</span>
            <span className="card-number">{String(idx + 1).padStart(2, "0")}</span>
            <p className="card-q">{CARDS[idx].q}</p>
            <span className="flip-hint">↩ flip</span>
          </div>
          {/* Back */}
          <div className="card-face card-back">
            <span className="card-tag">Answer</span>
            <span className="card-number">{String(idx + 1).padStart(2, "0")}</span>
            <p className="card-a">{CARDS[idx].a}</p>
            <span className="flip-hint">↩ flip</span>
          </div>
        </div>
      </div>

      <div className="nav">
        <button className="nav-btn" onClick={() => go(-1)} disabled={idx === 0} title="Previous">
          ←
        </button>
        <div className="nav-dots">
          {CARDS.map((_, i) => (
            <div
              key={i}
              className={`dot${i === idx ? " active" : seen.has(i) ? " seen" : ""}`}
              onClick={() => jumpTo(i)}
              title={`Card ${i + 1}`}
            />
          ))}
        </div>
        <button className="nav-btn" onClick={() => go(1)} disabled={idx === CARDS.length - 1} title="Next">
          →
        </button>
      </div>

      {viewedCount === CARDS.length && (
        <div className="seen-badge">
          ✓ All cards reviewed
        </div>
      )}
    </div>
  );
}