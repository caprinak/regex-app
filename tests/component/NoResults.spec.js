import { shallowMount } from '@vue/test-utils'
import NoResults from '~/components/utils/NoResults.vue'

describe('NoResults.vue', () => {
  test('renders correctly', () => {
    const wrapper = shallowMount(NoResults)
    expect(wrapper.text()).toContain('No results found')
  })
})
