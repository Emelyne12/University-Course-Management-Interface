import { useEffect, useState } from 'react'

const initialState = {
  title: '',
  code: '',
  department: '',
  instructor: '',
  credits: '',
  semester: '',
  description: '',
}

function normalizeFormState(course) {
  if (!course) return initialState

  return {
    title: course.title ?? '',
    code: course.code ?? '',
    department: course.department ?? '',
    instructor: course.instructor ?? '',
    credits:
      typeof course.credits === 'number' || typeof course.credits === 'string'
        ? String(course.credits)
        : '',
    semester: course.semester ?? '',
    description: course.description ?? '',
  }
}

function CourseForm({ selectedCourse, isSaving, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => normalizeFormState(selectedCourse))

  useEffect(() => {
    setForm(normalizeFormState(selectedCourse))
  }, [selectedCourse])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const payload = {
      ...form,
      credits: form.credits === '' ? null : Number(form.credits),
    }

    onSubmit(payload)
  }

  const isEditing = Boolean(selectedCourse)

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          {isEditing ? 'Edit Course' : 'Create Course'}
        </h2>
        {isEditing ? (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Title
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-cyan-500"
            placeholder="Introduction to Databases"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Code
          <input
            required
            name="code"
            value={form.code}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-cyan-500"
            placeholder="CSC301"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Department
          <input
            required
            name="department"
            value={form.department}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-cyan-500"
            placeholder="Computer Science"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Instructor
          <input
            name="instructor"
            value={form.instructor}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-cyan-500"
            placeholder="Dr. Josephine Niyonzima"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Credits
          <input
            required
            type="number"
            min="0"
            name="credits"
            value={form.credits}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-cyan-500"
            placeholder="3"
          />
        </label>

        <label className="grid gap-1 text-sm font-medium text-slate-700">
          Semester
          <input
            name="semester"
            value={form.semester}
            onChange={handleChange}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-cyan-500"
            placeholder="Semester 1"
          />
        </label>
      </div>

      <label className="grid gap-1 text-sm font-medium text-slate-700">
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-cyan-500"
          placeholder="Short course summary"
        />
      </label>

      <button
        type="submit"
        disabled={isSaving}
        className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSaving ? 'Saving...' : isEditing ? 'Update Course' : 'Create Course'}
      </button>
    </form>
  )
}

export default CourseForm
