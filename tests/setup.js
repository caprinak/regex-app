import { config } from '@vue/test-utils'

config.mocks = {
  $md: {
    render: (content) => `<div>${content}</div>`,
  },
  $search: jest.fn((query, catalog, options) => {
    return Promise.resolve([])
  }),
  $axios: {
    $get: jest.fn(() => Promise.resolve('')),
  },
  $route: {
    path: '/',
    params: {},
    query: {},
  },
  $router: {
    push: jest.fn(),
  },
  $toast: {
    show: jest.fn(),
    error: jest.fn(),
    success: jest.fn(),
  },
}
