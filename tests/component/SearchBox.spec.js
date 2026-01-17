import { shallowMount } from '@vue/test-utils'
import SearchBox from '~/components/utils/SearchBox.vue'

describe('SearchBox.vue', () => {
  test('renders correctly', () => {
    const wrapper = shallowMount(SearchBox)
    expect(wrapper.find('input').exists()).toBe(true)
  })

  test('updates query on input', async () => {
    const wrapper = shallowMount(SearchBox)
    const input = wrapper.find('input')
    await input.setValue('email')
    expect(wrapper.vm.query).toBe('email')
  })

  test('emits "changed" event on keyup', async () => {
    const wrapper = shallowMount(SearchBox)
    const input = wrapper.find('input')
    await input.setValue('email')
    await input.trigger('keyup')
    expect(wrapper.emitted().changed).toBeTruthy()
    expect(wrapper.emitted().changed[0]).toEqual(['email'])
  })

  test('sets initial query from props', () => {
    const wrapper = shallowMount(SearchBox, {
      propsData: {
        initQuery: 'test'
      }
    })
    expect(wrapper.vm.query).toBe('test')
  })
})
