import { useEffect, useState } from 'react';
import { api, type Course, type Step } from '../api/client';
import { ProgressBar } from './ProgressBar';
import { StepItem } from './StepItem';
import { AddStepForm } from './AddStepForm';

interface CourseCardProps {
  course: Course;
  onDeleteCourse: (id: number) => void;
}

export function CourseCard({ course, onDeleteCourse }: CourseCardProps) {
  const [steps, setSteps] = useState<Step[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api
      .getSteps(course.id)
      .then(setSteps)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, [course.id]);

  const totalSteps = steps.length;
  const completedSteps = steps.filter((s) => s.completed_at !== null).length;
  const progress =
    totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);

  async function handleToggleStep(step: Step) {
    const isCompleted = step.completed_at === null;
    try {
      const updated = await api.toggleStep(step.id, isCompleted);
      setSteps((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    } catch (err) {
      console.error('Failed to toggle step:', err);
    }
  }

  async function handleAddStep(data: {
    title: string;
    note?: string;
    resource_url?: string;
  }) {
    try {
      const created = await api.createStep(course.id, data);
      setSteps((prev) => [...prev, created]);
    } catch (err) {
      console.error('Failed to create step:', err);
    }
  }

  async function handleDeleteStep(stepId: number) {
    try {
      await api.deleteStep(stepId);
      setSteps((prev) => prev.filter((s) => s.id !== stepId));
    } catch (err) {
      console.error('Failed to delete step:', err);
    }
  }

  return (
    <div className="rounded-2xl border border-[#E4E2DC] bg-white p-5 text-[#1F1E1B]">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="min-h-11 flex-1 text-left"
        >
          <h2 className="text-lg font-semibold transition-colors hover:text-[#3B4BD6]">
            {course.title}
          </h2>
          <p className="mt-1 text-sm text-[#55524B]">
            {isLoading
              ? 'Loading steps...'
              : `${completedSteps} / ${totalSteps} steps completed (${progress}%)`}
          </p>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="min-h-11 rounded-lg border border-[#CFCCC4] bg-white px-4 text-sm hover:bg-[#F7F6F3]"
          >
            {isOpen ? 'Collapse' : 'Open'}
          </button>
          <button
            type="button"
            onClick={() => onDeleteCourse(course.id)}
            className="min-h-11 rounded-lg px-4 text-sm text-red-700 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>

      <ProgressBar progress={progress} />

      {isOpen && (
        <div className="mt-4 border-t border-[#E4E2DC] pt-4">
          {steps.length === 0 ? (
            <p className="text-sm text-[#55524B]">
              No steps yet. Add the first one below.
            </p>
          ) : (
            <ul className="space-y-2">
              {steps.map((step) => (
                <StepItem
                  key={step.id}
                  step={step}
                  onToggle={handleToggleStep}
                  onDelete={handleDeleteStep}
                />
              ))}
            </ul>
          )}

          <AddStepForm onAdd={handleAddStep} />
        </div>
      )}
    </div>
  );
}
