/** Homepage motion entry point (loaded only by src/pages/index.astro). */
import { withMotion } from './reduced-motion';
import { setupCourses } from './horizontal';
import { hero, manifesto, practicalInfo, values, transmission, coaching, galas, project } from './reveals';

withMotion((conditions) => {
  hero();
  manifesto();
  const stopCourses = setupCourses(conditions);
  const stopInfo = practicalInfo();
  values();
  transmission();
  coaching();
  const stopGalas = galas(conditions);
  project();

  return () => {
    stopCourses?.();
    stopInfo?.();
    stopGalas?.();
  };
});
