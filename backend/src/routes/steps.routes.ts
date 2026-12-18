import { Router } from 'express';
import type { StepsController } from '../controllers/steps.controller.js';
import type { ReviewsController } from '../controllers/reviews.controller.js';

export function createStepsRouter(
  stepsController: StepsController,
  reviewsController: ReviewsController,
): Router {
  const router = Router();

  router.get('/:id', stepsController.getById);
  router.patch('/:id', stepsController.update);
  router.patch('/:id/toggle', stepsController.toggleComplete);
  router.delete('/:id', stepsController.delete);
  router.get('/:stepId/reviews', reviewsController.getByStepId);

  return router;
}