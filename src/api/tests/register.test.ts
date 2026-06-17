import { test, expect } from 'api/api-fixture';

const registerPath = '/api/register';

test.describe('Register controller tests', () => {
  test('POST /register should return 200 and valid token', async ({ apiClient }) => {
    const requestBody = {
      email: 'george.bluth@reqres.in',
      password: 'test_password',
    };

    const response = await apiClient.post(registerPath, requestBody);

    //Assert status code is 200
    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    // Assert user was registered
    expect(responseBody).toHaveProperty('id');
    expect(responseBody.id).toBeGreaterThan(0);
    expect(responseBody).toHaveProperty('token');

    // Assert token contains 17 alphanumeric characters
    expect(responseBody.token).toMatch(/^\w{17}$/);
  });

  test('POST /register should return 400 and return error message', async ({ apiClient }) => {
    const requestBody = {
      email: 'george.bluth@reqres.in',
      password: '',
    };

    const response = await apiClient.post(registerPath, requestBody);

    //Assert status code is 400
    expect(response.status()).toBe(400);

    const responseBody = await response.json();

    // Assert error message was returned
    expect(responseBody).toHaveProperty('error');
    expect(responseBody.error).toBe('Missing password');
  });
});
