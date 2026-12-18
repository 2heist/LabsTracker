import { Router } from 'express';
import type { ReviewsController } from '../controllers/reviews.controller.js';

export function createReviewsRouter(reviewsController: ReviewsController): Router {
  const router = Router();

  router.get('/due', reviewsController.getDue);
  router.patch('/:id/done', reviewsController.markDone);

  return router;
}