import { shallowMount, RouterLinkStub } from '@vue/test-utils'
import SearchResult from '~/components/utils/SearchResult.vue'

describe('SearchResult.vue', () => {
  const propsData = {
    id: 'email',
    title: 'Email Regex'
  }

  test('renders correctly with props', () => {
    const wrapper = shallowMount(SearchResult, {
      propsData,
      stubs: {
        NuxtLink: RouterLinkStub
      },
      slots: {
        default: 'This matches an email address'
      }
    })
    
    expect(wrapper.find('h3').text()).toBe('Email Regex')
    expect(wrapper.text()).toContain('This matches an email address')
    expect(wrapper.findComponent(RouterLinkStub).props().to).toBe('/expr/email')
  })
})
