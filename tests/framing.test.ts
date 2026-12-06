import assert from 'node:assert/strict';
import test from 'node:test';
import { PerspectiveCamera, Sphere, Frustum, Matrix4, Vector3 } from 'three';
import { destinations, destinationById } from '../src/data/portfolio.ts';
import { orbitalPosition, focusDistance } from '../src/utils/orbits.ts';
import { focusFraming } from '../src/utils/focusFraming.ts';

test('guided views include each planet and exclude the solar disc over a complete orbit', () => {
  const sun = new Sphere(new Vector3(), destinationById.sun.radius);
  for (const body of destinations.filter(body => body.orbit > 0)) {
    for (const aspect of [0.46, 1.6, 2.4]) {
      const camera = new PerspectiveCamera(44, aspect, 0.1, 400);
      for (let step = 0; step < 48; step++) {
        const target = new Vector3(...orbitalPosition({ ...body, phase: step * Math.PI / 24 }, 0));
        const radial = target.clone().negate().normalize();
        const up = camera.up.clone().addScaledVector(radial, -camera.up.dot(radial)).normalize();
        const frame = focusFraming(target.length(), sun.radius, focusDistance(body.radius, aspect) * 1.25, camera.fov);
        camera.position.copy(target).addScaledVector(radial, frame.distance * Math.cos(frame.elevation))
          .addScaledVector(up, frame.distance * Math.sin(frame.elevation));
        camera.lookAt(target);
        camera.updateMatrixWorld();
        const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
        assert.ok(!frustum.intersectsSphere(sun), body.name);
        assert.ok(frustum.planes.every(plane => plane.distanceToPoint(target) >= body.radius), body.name);
      }
    }
  }
});
