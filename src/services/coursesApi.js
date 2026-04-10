import { COURSES_ENDPOINT } from '../config/env'
import http from './http'

export async function fetchCourses() {
  const response = await http.get(COURSES_ENDPOINT)
  const payload = response.data

  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.courses)) return payload.courses

  return []
}

export async function fetchCourseById(courseId) {
  const response = await http.get(`${COURSES_ENDPOINT}/${courseId}`)
  const payload = response.data

  return payload?.data ?? payload?.course ?? payload
}

export async function createCourse(course) {
  const response = await http.post(COURSES_ENDPOINT, course)
  return response.data
}

export async function updateCourse(courseId, course) {
  const response = await http.put(`${COURSES_ENDPOINT}/${courseId}`, course)
  return response.data
}

export async function deleteCourse(courseId) {
  const response = await http.delete(`${COURSES_ENDPOINT}/${courseId}`)
  return response.data
}
