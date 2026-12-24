import { describe, expect, it } from 'vitest'
import { matchRoutes } from 'react-router-dom'
import { appRoutes } from './routeConfig'

describe('application route architecture', () => {
  it.each([
    '/',
    '/about',
    '/features',
    '/explore-colleges',
    '/colleges/srm-institute-of-science-and-technology',
    '/login',
    '/register',
    '/register/student',
    '/register/college',
    '/forgot-password',
    '/student/skill-match',
    '/student/career-recommendations',
    '/student/applications',
    '/student/notifications',
    '/student/settings',
    '/student/colleges/sample-id',
    '/college/admission-management',
    '/admin/ai-management',
  ])('matches %s', (path) => {
    expect(matchRoutes(appRoutes, path)).not.toBeNull()
  })
})
