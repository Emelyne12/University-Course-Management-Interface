import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { BookOpen, LogOut, Search } from 'lucide-react'
import CourseDetailsCard from '../components/CourseDetailsCard'
import CourseForm from '../components/CourseForm'
import CourseTable from '../components/CourseTable'
import useAuth from '../hooks/useAuth'
import {
  createCourse,
  deleteCourse,
  fetchCourseById,
  fetchCourses,
  updateCourse,
} from '../services/coursesApi'

function DashboardPage() {
  const { logout } = useAuth()
  const [courses, setCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [detailsCourse, setDetailsCourse] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [idQuery, setIdQuery] = useState('')

  useEffect(() => {
    loadCourses()
  }, [])

  async function loadCourses() {
    setIsLoading(true)

    try {
      const data = await fetchCourses()
      setCourses(data)
    } catch (error) {
      toast.error(error?.response?.data?.message ?? 'Failed to fetch courses.')
    } finally {
      setIsLoading(false)
    }
  }

  async function handleSaveCourse(payload) {
    setIsSaving(true)

    try {
      if (selectedCourse) {
        const id = selectedCourse.id ?? selectedCourse._id
        await updateCourse(id, payload)
        toast.success('Course updated successfully.')
      } else {
        await createCourse(payload)
        toast.success('Course created successfully.')
      }

      setSelectedCourse(null)
      await loadCourses()
    } catch (error) {
      if (error?.response?.status === 401) {
        toast.error('Session expired. Please sign in again.')
        logout()
        return
      }

      const details = error?.response?.data?.details
      const detailedMessage = Array.isArray(details)
        ? details.map((entry) => entry?.message).filter(Boolean).join(' | ')
        : null

      toast.error(
        detailedMessage ??
          error?.response?.data?.message ??
          (error?.message === 'Network Error'
            ? 'Network Error while saving course. Check backend/CORS availability.'
            : error?.message) ??
          'Saving course failed.',
      )
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDeleteCourse(courseId) {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this course?',
    )

    if (!confirmed) {
      return
    }

    try {
      await deleteCourse(courseId)
      toast.success('Course deleted successfully.')
      if ((detailsCourse?.id ?? detailsCourse?._id) === courseId) {
        setDetailsCourse(null)
      }
      await loadCourses()
    } catch (error) {
      toast.error(error?.response?.data?.message ?? 'Delete failed.')
    }
  }

  async function handleGetCourseById(courseId) {
    try {
      const data = await fetchCourseById(courseId)
      setDetailsCourse(data)
      toast.success('Course loaded.')
    } catch (error) {
      toast.error(error?.response?.data?.message ?? 'Course not found.')
    }
  }

  async function handleSearchById(event) {
    event.preventDefault()
    const query = idQuery.trim()

    if (!query) {
      toast.error('Enter a course ID first.')
      return
    }

    const normalizedQuery = query.toLowerCase()

    const directMatch = courses.find((course) => {
      const id = String(course.id ?? course._id ?? '').trim()
      const code = String(course.code ?? '').trim().toLowerCase()
      const title = String(course.title ?? course.courseName ?? '')
        .trim()
        .toLowerCase()

      return (
        id === query ||
        code === normalizedQuery ||
        title === normalizedQuery ||
        title.includes(normalizedQuery)
      )
    })

    if (directMatch) {
      setDetailsCourse(directMatch)
      toast.success('Course loaded.')
      return
    }

    await handleGetCourseById(query)
  }

  const totalCredits = useMemo(
    () =>
      courses.reduce((sum, course) => {
        const credits = Number(course.credits)
        return Number.isNaN(credits) ? sum : sum + credits
      }, 0),
    [courses],
  )

  return (
    <main className="min-h-screen bg-[linear-gradient(120deg,#f8fafc_0%,#ecfeff_40%,#fff7ed_100%)] px-4 py-6 md:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-3xl bg-slate-900 px-6 py-6 text-white shadow-xl md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">
                Supervisor Dashboard
              </p>
              <h1 className="mt-2 font-display text-3xl md:text-4xl">
                University Course Management
              </h1>
            </div>
            <button
              onClick={logout}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">
                Total Courses
              </p>
              <p className="mt-2 text-3xl font-semibold">{courses.length}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">
                Total Credits
              </p>
              <p className="mt-2 text-3xl font-semibold">{totalCredits}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-cyan-200">
                Catalog Health
              </p>
              <p className="mt-2 text-3xl font-semibold">
                {courses.length ? 'Active' : 'No Data'}
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <CourseForm
            selectedCourse={selectedCourse}
            isSaving={isSaving}
            onSubmit={handleSaveCourse}
            onCancel={() => setSelectedCourse(null)}
          />

          <div className="space-y-4">
            <form
              onSubmit={handleSearchById}
              className="flex gap-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <input
                value={idQuery}
                onChange={(event) => setIdQuery(event.target.value)}
                placeholder="Find by ID, code, or course name"
                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-cyan-600"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-700 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-600"
              >
                <Search size={16} />
                Find
              </button>
            </form>

            <CourseDetailsCard course={detailsCourse} />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 text-slate-900">
            <BookOpen size={18} />
            <h2 className="font-display text-2xl">Course Catalog</h2>
          </div>
          <CourseTable
            courses={courses}
            isLoading={isLoading}
            onEdit={setSelectedCourse}
            onDelete={handleDeleteCourse}
            onGetById={handleGetCourseById}
          />
        </section>
      </div>
    </main>
  )
}

export default DashboardPage
