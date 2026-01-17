import { shallowMount } from '@vue/test-utils'
import Logo from '~/components/utils/Logo.vue'

describe('Logo.vue', () => {
  test('renders correctly', () => {
    const wrapper = shallowMount(Logo)
    expect(wrapper.exists()).toBe(true)
    expect(wrapper.find('h1').text()).toContain('iHateRegex')
  })
})
