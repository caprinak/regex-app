import { shallowMount, RouterLinkStub } from '@vue/test-utils'
import CommonResults from '~/components/utils/CommonResults.vue'

describe('CommonResults.vue', () => {
  test('renders correctly', () => {
    const wrapper = shallowMount(CommonResults, {
      stubs: {
        NuxtLink: RouterLinkStub
      }
    })
    expect(wrapper.exists()).toBe(true)
    // Should have some links to common regexes
    expect(wrapper.findAllComponents(RouterLinkStub).length).toBeGreaterThan(0)
  })
})
