import { test as base } from '@playwright/test';
import ApiClient from 'api/clients/ApiClient';

type ApiClientFixxture = {
  apiClient: ApiClient;
};

export const test = base.extend<ApiClientFixxture>({
  apiClient: async ({ request, baseURL }, use) => {
    const apiClient = new ApiClient(request, baseURL ? baseURL : '');
    await use(apiClient);
  },
});
export { expect } from '@playwright/test';
