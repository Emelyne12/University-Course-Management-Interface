function CourseTable({ courses, isLoading, onEdit, onDelete, onGetById }) {
  if (isLoading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500 shadow-sm">
        Loading courses...
      </div>
    )
  }

  if (!courses.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500 shadow-sm">
        No courses found. Create your first course.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 font-semibold text-slate-700">Code</th>
            <th className="px-4 py-3 font-semibold text-slate-700">Title</th>
            <th className="px-4 py-3 font-semibold text-slate-700">Credits</th>
            <th className="px-4 py-3 font-semibold text-slate-700">Department</th>
            <th className="px-4 py-3 font-semibold text-slate-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {courses.map((course) => (
            <tr key={course.id ?? course._id} className="hover:bg-slate-50">
              <td className="px-4 py-3 text-slate-700">{course.code ?? '-'}</td>
              <td className="px-4 py-3 font-medium text-slate-900">{course.title ?? '-'}</td>
              <td className="px-4 py-3 text-slate-700">{course.credits ?? '-'}</td>
              <td className="px-4 py-3 text-slate-700">{course.department ?? '-'}</td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onGetById(course.id ?? course._id)}
                    className="rounded-lg border border-cyan-200 bg-cyan-50 px-2.5 py-1.5 text-xs font-semibold text-cyan-800 hover:bg-cyan-100"
                  >
                    View
                  </button>
                  <button
                    onClick={() => onEdit(course)}
                    className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(course.id ?? course._id)}
                    className="rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-800 hover:bg-rose-100"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default CourseTable
