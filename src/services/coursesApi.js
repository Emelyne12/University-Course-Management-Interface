import { COURSES_ENDPOINT } from '../config/env'
import http from './http'

function normalizeCourse(course) {
  if (!course || typeof course !== 'object') {
    return course
  }

  return {
    ...course,
    id: course.id ?? course._id ?? course.courseId,
    title: course.title ?? course.courseName ?? '',
    code: course.code ?? course.courseCode ?? '',
    description: course.description ?? '',
    department: course.department ?? '',
    instructor: course.instructor ?? '',
    credits: course.credits ?? '',
    semester: course.semester ?? '',
  }
}

function mapCoursePayloadForApi(course) {
  const payload = {
    // Primary backend contract.
    courseName: (course.title ?? course.courseName ?? '').trim(),
    courseCode: (course.code ?? course.courseCode ?? '').trim(),
    description: course.description ?? '',
  }

  // Keep optional fields only when user actually provided values.
  if (course.department) payload.department = course.department
  if (course.instructor) payload.instructor = course.instructor
  if (course.semester) payload.semester = course.semester
  if (course.credits !== '' && course.credits !== null && course.credits !== undefined) {
    payload.credits = Number(course.credits)
  }

  return payload
}

export async function fetchCourses() {
  const response = await http.get(COURSES_ENDPOINT)
  const payload = response.data

  if (Array.isArray(payload)) return payload.map(normalizeCourse)
  if (Array.isArray(payload?.data)) return payload.data.map(normalizeCourse)
  if (Array.isArray(payload?.courses)) return payload.courses.map(normalizeCourse)

  return []
}

export async function fetchCourseById(courseId) {
  const response = await http.get(`${COURSES_ENDPOINT}/${courseId}`)
  const payload = response.data

  const course = payload?.data ?? payload?.course ?? payload

  return normalizeCourse(course)
}

export async function createCourse(course) {
  const response = await http.post(COURSES_ENDPOINT, mapCoursePayloadForApi(course))
  return response.data
}

export async function updateCourse(courseId, course) {
  const response = await http.put(
    `${COURSES_ENDPOINT}/${courseId}`,
    mapCoursePayloadForApi(course),
  )
  return response.data
}

export async function deleteCourse(courseId) {
  const response = await http.delete(`${COURSES_ENDPOINT}/${courseId}`)
  return response.data
}
