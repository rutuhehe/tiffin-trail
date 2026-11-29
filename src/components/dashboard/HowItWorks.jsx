import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SpotArt from '../illustrations/SpotArt';

const STEPS = [
  { art: 'map', title: 'Add locations', text: 'Place homes, railway stations and offices on the network and connect them with travel times.', to: '/map-setup' },
  { art: 'tiffin', title: 'Create tiffin orders', text: 'Choose a pickup home, a destination office and a delivery deadline for each tiffin.', to: '/tiffin-orders' },
  { art: 'user', title: 'Assign collectors', text: 'Add dabbawalas with a carrying capacity and a starting location.', to: '/collectors' },
  { art: 'route', title: 'Optimise delivery routes', text: 'Run the optimiser and compare the naive plan with the optimised one.', to: '/route-results' },
];

// A four-stop journey. The dotted trail draws itself the first time it scrolls into view.
export default function HowItWorks() {
  const listRef = useRef(null);
  // Without IntersectionObserver, show the finished trail straight away.
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (visible || !listRef.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section className="card">
      <div className="card__header">
        <h2>How it works</h2>
      </div>
      <ol ref={listRef} className={`journey ${visible ? 'is-visible' : ''}`}>
        {STEPS.map((step, index) => (
          <li key={step.title} className="journey__step" style={{ '--step-index': index }}>
            <SpotArt name={step.art} />
            <div className="journey__marker">
              <span className="journey__number">{index + 1}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <Link to={step.to} className="journey__link">
              Go to page →
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
