import { describe, test, expect, vi, beforeEach } from 'vitest'
import { mockNuxtImport, mountSuspended } from '@nuxt/test-utils/runtime'
import ProjectPage from '~/pages/projects/[...slug].vue'

const { first, path } = vi.hoisted(() => {
  const first = vi.fn()
  const path = vi.fn(() => ({ first }))
  return { first, path }
})

mockNuxtImport('queryCollection', () => () => ({ path }))

const emberDays = {
  title: 'Ember Days',
  description: 'SPA with Vue',
  body: { type: 'minimark', value: [] },
}

describe('project page', () => {
  beforeEach(() => {
    first.mockReset()
    path.mockClear()
    clearNuxtData()
  })

  test('looks up the lowercased path', async () => {
    first.mockResolvedValue(emberDays)
    const wrapper = await mountSuspended(ProjectPage, { route: '/projects/emberDays' })
    expect(path).toHaveBeenCalledWith('/projects/emberdays')
    expect(wrapper.text()).toContain('Ember Days')
  })

  test('ignores a trailing slash', async () => {
    first.mockResolvedValue(emberDays)
    const wrapper = await mountSuspended(ProjectPage, { route: '/projects/emberDays/' })
    expect(path).toHaveBeenCalledWith('/projects/emberdays')
    expect(wrapper.text()).toContain('Ember Days')
  })

  test('says not found when there is no matching project', async () => {
    first.mockResolvedValue(null)
    const wrapper = await mountSuspended(ProjectPage, { route: '/projects/nope' })
    expect(wrapper.text()).toContain('Document not found')
  })

  test('shows a load error instead of not found when the query fails', async () => {
    first.mockRejectedValue(new Error('failed to fetch sql_dump.txt'))
    const wrapper = await mountSuspended(ProjectPage, { route: '/projects/emberDays' })
    expect(wrapper.text()).not.toContain('Document not found')
    expect(wrapper.text()).toContain('Couldn\'t load this project')
  })
})
