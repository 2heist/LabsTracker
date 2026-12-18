import { Router } from 'express';
import type { CoursesController } from '../controllers/courses.controller.js';
import type { StepsController } from '../controllers/steps.controller.js';

export function createCoursesRouter(
  coursesController: CoursesController,
  stepsController: StepsController,
): Router {
  const router = Router();

  router.get('/', coursesController.getAll);
  router.get('/:id', coursesController.getById);
  router.post('/', coursesController.create);
  router.patch('/:id', coursesController.update);
  router.delete('/:id', coursesController.delete);
  router.get('/:courseId/steps', stepsController.getAllByCourseId);
  router.post('/:courseId/steps', stepsController.create);

  return router;
}