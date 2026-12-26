import { useCallback, useEffect, useMemo, useRef } from "react";
import debounce from "lodash/debounce";
import useLatest from "./useLatest";

type ParticleOptions = {
  size?: number;
  distance?: number;
};

const defaultParticleOptions = {
  size: 30,
  distance: 500,
};

const createParticle = (x: number, y: number, imgSrc: string, options: ParticleOptions = {}) => {
  const { size, distance } = { ...defaultParticleOptions, ...options };

  const particle = document.createElement("particle");
  document.body.appendChild(particle);

  const width = Math.floor(Math.random() * size + 8);
  const height = width;
  const destinationX = (Math.random() - 0.5) * distance;
  const destinationY = (Math.random() - 0.5) * distance;
  const rotation = Math.random() * 520;
  const delay = Math.random() * 200;

  particle.style.backgroundRepeat = "no-repeat";
  particle.style.backgroundSize = "contain";
  particle.style.backgroundImage = `url(${imgSrc})`;
  particle.style.left = "0";
  particle.style.top = "0";
  particle.style.opacity = "0";
  particle.style.pointerEvents = "none";
  particle.style.position = "fixed";
  particle.style.width = `${width}px`;
  particle.style.height = `${height}px`;

  const animation = particle.animate(
    [
      {
        transform: `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(0deg)`,
        opacity: 1,
      },
      {
        transform: `translate(-50%, -50%) translate(${x + destinationX}px, ${
          y + destinationY
        }px) rotate(${rotation}deg)`,
        opacity: 0,
      },
    ],
    {
      duration: Math.random() * 1000 + 5000,
      easing: "cubic-bezier(0, .9, .57, 1)",
      delay,
    },
  );

  animation.onfinish = () => {
    particle.remove();
  };
};

type Options = {
  imgSrc: string;
  selector?: string;
  numberOfParticles?: number;
  debounceDuration?: number;
  disableWhen?: () => boolean;
  particleOptions?: ParticleOptions;
};

/**
 * @see https://css-tricks.com/playing-with-particles-using-the-web-animations-api/
 */
const useParticleBurst = (options: Options): { initialize: () => void; teardown: () => void } => {
  const { selector, debounceDuration = 200 } = options;
  const latestOptions = useLatest(options);
  const targets = useRef(new Set<EventTarget>());

  const burst = useMemo(
    () =>
      debounce(
        (x: number, y: number) => {
          const { imgSrc, numberOfParticles = 30, disableWhen, particleOptions } = latestOptions.current;

          if (disableWhen?.()) return;

          for (let i = 0; i < numberOfParticles; i += 1) {
            createParticle(x, y, imgSrc, particleOptions);
          }
        },
        debounceDuration,
        { leading: true },
      ),
    [debounceDuration, latestOptions],
  );

  // The event is read before the debounce, because its currentTarget is gone afterwards
  const listener = useCallback(
    (event: Event) => {
      const { clientX, clientY, currentTarget, target } = event as MouseEvent;
      const element = currentTarget instanceof Element ? currentTarget : target;

      // Clicks made with the keyboard have no position, so burst from the middle of the element
      if (clientX === 0 && clientY === 0 && element instanceof Element) {
        const { left, width, top, height } = element.getBoundingClientRect();
        burst(left + width / 2, top + height / 2);
      } else {
        burst(clientX, clientY);
      }
    },
    [burst],
  );

  const initialize = useCallback(() => {
    const elements = selector ? Array.from(document.querySelectorAll(selector)) : [document];

    elements.forEach((element) => {
      element.addEventListener("click", listener);
      targets.current.add(element);
    });
  }, [selector, listener]);

  const teardown = useCallback(() => {
    targets.current.forEach((element) => element.removeEventListener("click", listener));
    targets.current.clear();
    burst.cancel();
  }, [listener, burst]);

  useEffect(() => {
    initialize();
    return teardown;
  }, [initialize, teardown]);

  return { initialize, teardown };
};

export default useParticleBurst;
