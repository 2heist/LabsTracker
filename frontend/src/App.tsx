import { useEffect, useState } from 'react';
import { api, type Course } from './api/client';
import { CreateCourseForm } from './components/CreateCourseForm';
import { CourseCard } from './components/CourseCard';
import { DueReviewsList } from './components/DueReviewsList';

export function App() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reviewsRefreshKey, setReviewsRefreshKey] = useState(0);

  useEffect(() => {
    api
      .getCourses()
      .then(setCourses)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleCreateCourse(title: string) {
    try {
      setError(null);
      const created = await api.createCourse(title);
      setCourses((prev) => [created, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create course');
    }
  }

  async function handleUpdateCourse(id: number, title: string) {
    const updated = await api.updateCourse(id, title);
    setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  }

  async function handleDeleteCourse(id: number) {
    try {
      await api.deleteCourse(id);
      setCourses((prev) => prev.filter((c) => c.id !== id));
      setReviewsRefreshKey((k) => k + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete course');
    }
  }

  function handleStepsChange() {
    setReviewsRefreshKey((k) => k + 1);
  }

  return (
    <div className="min-h-screen bg-[#F7F6F3] px-6 py-8 text-[#1F1E1B]">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">LabsTracker</h1>
        </header>

        <DueReviewsList refreshKey={reviewsRefreshKey} />

        <CreateCourseForm onCreate={handleCreateCourse} />

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-[#55524B]">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="text-[#55524B]">No courses yet. Create your first one above!</p>
        ) : (
          <div className="space-y-4">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onDeleteCourse={handleDeleteCourse}
                onUpdateCourse={handleUpdateCourse}
                onStepsChange={handleStepsChange}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;