/** Homepage motion entry point (loaded only by src/pages/index.astro). */
import { withMotion } from './reduced-motion';
import { setupCourses } from './horizontal';
import { hero, manifesto, practicalInfo, values, transmission, coaching, galas } from './reveals';

withMotion((conditions) => {
  hero();
  const stopManifesto = manifesto();
  const stopCourses = setupCourses(conditions);
  const stopInfo = practicalInfo();
  values();
  const stopTransmission = transmission();
  coaching();
  const stopGalas = galas(conditions);

  return () => {
    stopManifesto?.();
    stopTransmission?.();
    stopCourses?.();
    stopInfo?.();
    stopGalas?.();
  };
});
