import { test as base } from '@playwright/test';
import ApiClient from 'api/clients/ApiClient';

type ApiClientFixture = {
  apiClient: ApiClient;
};

export const test = base.extend<ApiClientFixture>({
  apiClient: async ({ request, baseURL }, use) => {
    const apiClient = new ApiClient(request, baseURL ? baseURL : '');
    await use(apiClient);
  },
});
export { expect } from '@playwright/test';
