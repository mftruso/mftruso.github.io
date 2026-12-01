import { describe, test, beforeEach, expect } from 'vitest'
import { shallowMount, RouterLinkStub } from "@vue/test-utils";
import ArticleCard from '@/components/ArticleCard.vue'

describe('ArticleCard', () => {
  let wrapper

  beforeEach(() => {
    wrapper = shallowMount(ArticleCard, {
      stubs: {
        NuxtLink: RouterLinkStub
      },
      propsData: { article: { title: 'Cool Project', description: 'I learned a lot', path: 'cool', link: 'https://github.com', img: '/images/cool.png', alt: 'Screenshot of Cool Project' } }
    })
  })

  test('Matches Snapshot', () => {
    expect(wrapper.html()).toMatchSnapshot()
    const buttons = wrapper.findAll('v-btn')
    const link = wrapper.findComponent('nuxtlink')
    expect(buttons).toHaveLength(2)
    expect(link).toBeTruthy()
  })

  test('uses the alt text from frontmatter for the image', () => {
    expect(wrapper.find('v-img').attributes('alt')).toBe('Screenshot of Cool Project')
  })
})
