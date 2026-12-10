import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import runnerImage from '../assets/runner.png';
import Starfield from './Starfield';

gsap.registerPlugin(ScrollTrigger);

type Stage = {
  title: string;
  subtitle: string;
  summary: string;
  detail: string;
  skills: string[];
  highlights: string[];
};

interface AnimationProps {
  setActiveStageIndex: (index: number) => void;
  activeStageIndex: number;
  journeyStages: Stage[];
}

const STORY_TRIGGER_ID = 'career-journey-story';
const MOBILE_QUERY = '(max-width: 899px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const orbitMarks = ['CU', 'MERN', 'MR', 'ST', 'NEXT'];

const Animation: React.FC<AnimationProps> = ({
  setActiveStageIndex,
  activeStageIndex,
  journeyStages,
}) => {
  const storyRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const orbitRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const parallaxRef = useRef({ x: 0, y: 0 });
  const activeStageRef = useRef(activeStageIndex);
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
  const canAnimate = !isMobile && !prefersReducedMotion;

  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_QUERY);
    const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const updatePreferences = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(reducedMotionQuery.matches);
    };

    mobileQuery.addEventListener('change', updatePreferences);
    reducedMotionQuery.addEventListener('change', updatePreferences);

    return () => {
      mobileQuery.removeEventListener('change', updatePreferences);
      reducedMotionQuery.removeEventListener('change', updatePreferences);
    };
  }, []);

  useEffect(() => {
    const story = storyRef.current;
    const pin = pinRef.current;
    if (!story || !pin || !canAnimate) return;

    const media = gsap.matchMedia();
    media.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = cardRefs.current
        .slice(0, journeyStages.length)
        .filter((card): card is HTMLElement => card !== null);
      const orbitNodes = orbitRefs.current
        .slice(0, journeyStages.length)
        .filter((node): node is HTMLSpanElement => node !== null);
      const cardContent = cards.map((card) =>
        Array.from(card.querySelectorAll<HTMLElement>(
          '.journey-story__card-kicker, h3, .journey-story__summary, .journey-story__detail, .journey-story__meta'
        ))
      );
      const lights = Array.from(story.querySelectorAll<HTMLElement>('.journey-story__light'));
      const core = coreRef.current;
      const visual = visualRef.current;
      const progressWash = story.querySelector<HTMLElement>('.journey-story__progress-wash');

      if (!core || !visual || cards.length !== journeyStages.length) return;

      gsap.set(cards, { autoAlpha: 0, x: 28, y: 14, scale: 0.98 });
      gsap.set(cards[0], { autoAlpha: 1, x: 0, y: 0, scale: 1 });
      cardContent.forEach((items, index) => {
        gsap.set(items, { autoAlpha: index === 0 ? 1 : 0, y: index === 0 ? 0 : 10 });
      });
      gsap.set(lights, { autoAlpha: 0.16, scale: 0.88 });
      if (lights[0]) gsap.set(lights[0], { autoAlpha: 0.5, scale: 1 });

      const entrance = gsap.timeline();
      entrance
        .fromTo(
          visual,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out' }
        )
        .fromTo(
          orbitNodes,
          { autoAlpha: 0, scale: 0.72 },
          { autoAlpha: 1, scale: 1, duration: 0.45, stagger: 0.07, ease: 'power2.out' },
          0.16
        )
        .fromTo(
          cardContent[0],
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.36, stagger: 0.07, ease: 'power2.out' },
          0.1
        );

      const storyTimeline = gsap.timeline({
        scrollTrigger: {
          id: STORY_TRIGGER_ID,
          trigger: story,
          start: () => {
            const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
            return `top top+=${Math.round(headerHeight)}`;
          },
          end: () => `+=${window.innerHeight * (journeyStages.length - 1)}`,
          pin,
          pinSpacing: true,
          scrub: 1.15,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextIndex = Math.min(
              journeyStages.length - 1,
              Math.round(self.progress * (journeyStages.length - 1))
            );
            if (nextIndex !== activeStageRef.current) {
              activeStageRef.current = nextIndex;
              setActiveStageIndex(nextIndex);
            }
          },
        },
      });

      if (progressWash) {
        storyTimeline.to(
          progressWash,
          { opacity: 0.42, duration: journeyStages.length - 1, ease: 'none' },
          0
        );
      }

      const coreScales = [1.06, 0.96, 1.08, 0.95];
      const coreRotations = [-5, 4, -3, 5];

      for (let index = 1; index < journeyStages.length; index += 1) {
        const segment = index - 1;
        storyTimeline
          .to(
            cards[index - 1],
            { autoAlpha: 0, x: -24, y: -8, scale: 0.98, duration: 0.34, ease: 'power1.in' },
            segment
          )
          .fromTo(
            cards[index],
            { autoAlpha: 0, x: 28, y: 16, scale: 0.97 },
            { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 0.48, ease: 'power2.out' },
            segment + 0.12
          )
          .fromTo(
            cardContent[index],
            { autoAlpha: 0, y: 10 },
            { autoAlpha: 1, y: 0, duration: 0.34, stagger: 0.06, ease: 'power2.out' },
            segment + 0.2
          )
          .to(
            core,
            {
              scale: coreScales[segment % coreScales.length],
              rotation: coreRotations[segment % coreRotations.length],
              duration: 1,
              ease: 'sine.inOut',
            },
            segment
          );

        orbitNodes.forEach((node, nodeIndex) => {
          const angle = (nodeIndex / orbitNodes.length) * Math.PI * 2 + index * 0.52;
          const radius = 15 + ((nodeIndex + index) % 2) * 13;
          storyTimeline.to(
            node,
            {
              x: Math.cos(angle) * radius,
              y: Math.sin(angle) * radius,
              rotation: (nodeIndex % 2 === 0 ? 1 : -1) * index * 2,
              scale: nodeIndex === index ? 1.1 : 0.94,
              duration: 1,
              ease: 'sine.inOut',
            },
            segment
          );
        });

        lights.forEach((light, lightIndex) => {
          const isCurrentLight = lightIndex === index % lights.length;
          storyTimeline.to(
            light,
            {
              autoAlpha: isCurrentLight ? 0.58 : 0.14,
              scale: isCurrentLight ? 1.12 : 0.88,
              duration: 0.85,
              ease: 'sine.inOut',
            },
            segment
          );
        });
      }

      return () => {
        entrance.kill();
        storyTimeline.scrollTrigger?.kill();
        storyTimeline.kill();
      };
    });

    return () => {
      media.revert();
      ScrollTrigger.getById(STORY_TRIGGER_ID)?.kill();
    };
  }, [canAnimate, journeyStages.length, setActiveStageIndex]);

  const scrollToStage = (index: number) => {
    const trigger = ScrollTrigger.getById(STORY_TRIGGER_ID);
    if (trigger) {
      const progress = index / (journeyStages.length - 1);
      window.scrollTo({
        top: trigger.start + (trigger.end - trigger.start) * progress,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      return;
    }

    cardRefs.current[index]?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'center',
    });
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canAnimate || event.pointerType === 'touch' || !storyRef.current) return;
    const bounds = storyRef.current.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
    parallaxRef.current = { x, y };
    gsap.to(storyRef.current, {
      '--mx': x,
      '--my': y,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handlePointerLeave = () => {
    if (!canAnimate || !storyRef.current) return;
    parallaxRef.current = { x: 0, y: 0 };
    gsap.to(storyRef.current, {
      '--mx': 0,
      '--my': 0,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  return (
    <section
      className="journey-story"
      id="journey-map"
      ref={storyRef}
      aria-label="Career journey story"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {canAnimate && <Starfield parallaxRef={parallaxRef} />}
      <div className="journey-map__sky" aria-hidden="true" />
      {canAnimate && (
        <>
          <div className="journey-map__fog journey-map__fog--a" aria-hidden="true" />
          <div className="journey-map__fog journey-map__fog--b" aria-hidden="true" />
          <div className="journey-map__rays" aria-hidden="true" />
        </>
      )}
      <div className="journey-story__light journey-story__light--blue" aria-hidden="true" />
      <div className="journey-story__light journey-story__light--mint" aria-hidden="true" />
      <div className="journey-story__light journey-story__light--cyan" aria-hidden="true" />
      <div className="journey-story__progress-wash" aria-hidden="true" />

      <div className="journey-story__pin" ref={pinRef}>
        <div className="journey-story__content">
          <div className="journey-story__eyebrow">
            <p className="eyebrow">Career timeline · 01—05</p>
            {canAnimate && <span>SCROLL TO MOVE · SCROLL BACK TO REWIND</span>}
          </div>

          <div className="journey-story__cards" aria-live="polite">
            {journeyStages.map((stage, index) => (
              <article
                className={`journey-story__card${canAnimate && activeStageIndex === index ? ' is-active' : ''}`}
                id={`journey-stage-${index}`}
                key={stage.title}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
                aria-hidden={canAnimate ? activeStageIndex !== index : undefined}
              >
                <p className="eyebrow journey-story__card-kicker">
                  MILESTONE {String(index + 1).padStart(2, '0')} <span>·</span> {stage.subtitle}
                </p>
                <h3>{stage.title}</h3>
                <p className="journey-story__summary">{stage.summary}</p>
                <p className="journey-story__detail">{stage.detail}</p>
                <div className="journey-story__meta">
                  <div>
                    <span>Highlights</span>
                    <ul>
                      {stage.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </div>
                  <div>
                    <span>{index === journeyStages.length - 1 ? 'Forward focus' : 'Technologies & focus'}</span>
                    <ul>
                      {stage.skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {canAnimate && (
            <nav className="journey-story__steps" aria-label="Career milestones">
              {journeyStages.map((stage, index) => (
                <button
                  type="button"
                  className={`journey-story__step${index <= activeStageIndex ? ' is-reached' : ''}`}
                  key={stage.title}
                  aria-label={`Go to milestone ${index + 1}: ${stage.title}`}
                  aria-controls={`journey-stage-${index}`}
                  aria-current={activeStageIndex === index ? 'step' : undefined}
                  onClick={() => scrollToStage(index)}
                >
                  <span className="journey-story__step-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="journey-story__step-line" aria-hidden="true" />
                  <span className="journey-story__step-label">{stage.title}</span>
                </button>
              ))}
            </nav>
          )}
          {!canAnimate && (
            <p className="journey-story__static-note">
              Five milestones, from university foundations to future growth.
            </p>
          )}
        </div>

        <div className="journey-story__visual" ref={visualRef} aria-hidden="true">
          <span className="journey-story__orbit journey-story__orbit--outer" />
          <span className="journey-story__orbit journey-story__orbit--inner" />
          <span className="journey-story__orbit journey-story__orbit--tilted" />
          <div className="journey-story__core" ref={coreRef}>
            <span className="journey-story__core-glow" />
            <img src={runnerImage} alt="" />
            <span className="journey-story__core-label">CAREER<br />JOURNEY</span>
          </div>
          {journeyStages.map((stage, index) => (
            <span
              className={`journey-story__orbit-node journey-story__orbit-node--${index + 1}${canAnimate && activeStageIndex === index ? ' is-active' : ''}`}
              key={stage.title}
              ref={(element) => {
                orbitRefs.current[index] = element;
              }}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{orbitMarks[index] ?? stage.title.slice(0, 2).toUpperCase()}</strong>
            </span>
          ))}
          <span className="journey-story__visual-caption">SHIVANSH RANA <i /> FULL STACK DEVELOPER</span>
        </div>
      </div>
    </section>
  );
};

export default Animation;
