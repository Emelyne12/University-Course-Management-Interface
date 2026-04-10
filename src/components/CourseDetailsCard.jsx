function CourseDetailsCard({ course }) {
  if (!course) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
        Select a course and click View to see detailed information.
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Course Details</h3>
      <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
        <div>
          <dt className="font-semibold text-slate-600">ID</dt>
          <dd className="text-slate-800">{course.id ?? course._id ?? '-'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-600">Code</dt>
          <dd className="text-slate-800">{course.code ?? '-'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-600">Title</dt>
          <dd className="text-slate-800">{course.title ?? '-'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-600">Department</dt>
          <dd className="text-slate-800">{course.department ?? '-'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-600">Instructor</dt>
          <dd className="text-slate-800">{course.instructor ?? '-'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-600">Credits</dt>
          <dd className="text-slate-800">{course.credits ?? '-'}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-600">Semester</dt>
          <dd className="text-slate-800">{course.semester ?? '-'}</dd>
        </div>
      </dl>
      <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
        {course.description ?? 'No description provided.'}
      </div>
    </div>
  )
}

export default CourseDetailsCard
