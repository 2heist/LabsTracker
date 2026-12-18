import type { StepsRepository } from '../repositories/steps.repository.js';
import type { ReviewsRepository } from '../repositories/reviews.repositorie.js';
import type { StepRow, UpdateStepDto } from '../types.js';

const DEFAULT_REVIEW_INTERVALS = [1, 3, 7, 14];

function addDays(baseDate: Date, days: number): string {
  const date = new Date(baseDate);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10); // 'YYYY-MM-DD'
}

export class StepsService {
  constructor(
    private readonly stepsRepo: StepsRepository,
    private readonly reviewsRepo: ReviewsRepository,
  ) {}

  getAllByCourseId(courseId: number): Promise<StepRow[]> {
    return this.stepsRepo.getAllByCourseId(courseId);
  }

  getById(id: number): Promise<StepRow | null> {
    return this.stepsRepo.getById(id);
  }

  create(data: {
    course_id: number;
    title: string;
    note?: string;
    resource_url?: string;
    position?: number;
  }): Promise<StepRow> {
    const trimmedTitle = data.title.trim();
    if (!trimmedTitle) {
      throw new Error('Step title cannot be empty');
    }
    return this.stepsRepo.create({
      ...data,
      title: trimmedTitle,
    });
  }

  update(id: number, data: UpdateStepDto): Promise<StepRow | null> {
    return this.stepsRepo.update(id, data);
  }

  async toggleComplete(id: number, isCompleted: boolean): Promise<StepRow | null> {
    const updatedStep = await this.stepsRepo.toggleComplete(id, isCompleted);
    if (!updatedStep) return null;

    if (isCompleted) {
      const now = new Date();
      const reviewItems = DEFAULT_REVIEW_INTERVALS.map((interval_days) => ({
        step_id: id,
        interval_days,
        due_date: addDays(now, interval_days),
      }));
      await this.reviewsRepo.createMany(reviewItems);
    } else {
      await this.reviewsRepo.deleteByStepId(id);
    }

    return updatedStep;
  }

  delete(id: number): Promise<boolean> {
    return this.stepsRepo.delete(id);
  }
}