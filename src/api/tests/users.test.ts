import { validateSchema } from '../../utils/schema-loader';
import { JsonSchemas } from '../enums/JsonSchemas';
import { test, expect } from '../api-fixture';
import ApiClient from '../clients/ApiClient';

const usersPath = '/api/users';

// variable to control if it needs to cleanup the test data
let userId: number | undefined;

// clean up the test data if needed
test.afterEach(async ({ apiClient }) => {
  if (userId) {
    const response = await apiClient.delete(`${usersPath}/${userId}`);

    //Assert status code is 204
    expect(response.status()).toBe(204);
  }
  userId = undefined;
});

test.describe(`GET ${usersPath}`, () => {
  test.describe('Positive cases', () => {
    test('GET /users should return 200 and valid data', async ({ apiClient }) => {
      const pageNumber = 2;
      const queryParams = new URLSearchParams({ page: `${pageNumber}` });

      const response = await apiClient.get(`${usersPath}`, queryParams);

      //Assert status code is 200
      expect(response.status()).toBe(200);

      const responseBody = await response.json();

      let { isValid, errors } = validateSchema(JsonSchemas.Get_Users, responseBody);

      //Assert the data respects the JSON schema
      expect(isValid).toBeTruthy();

      // Assert the correct page was returned
      expect(responseBody.page).toEqual(pageNumber);
    });

    test('GET user by id should return 200 and valid data', async ({ apiClient }) => {
      //Precondition to get a random user
      let response = await apiClient.get(usersPath);

      //Assert status code is 200
      expect(response.status()).toBe(200);

      let responseBody = await response.json();
      const user = responseBody.data[Math.floor(Math.random() * responseBody.data.length)];

      // Get the random user to test
      response = await apiClient.get(`/api/users/${user.id}`);

      // Assert status code is 200
      expect(response.status()).toBe(200);

      responseBody = await response.json();

      // Assert returned user is equal to the one returned by GET /users
      expect(responseBody.data).toEqual(user);
    });
  });

  test.describe('Negative cases', () => {
    test('GET user by id should return 200 and valid data', async ({ apiClient }) => {
      const invalidId = 99999;
      const response = await apiClient.get(`/api/users/${invalidId}`);

      // Assert status code is 404
      expect(response.status()).toBe(404);

      const responseBody = await response.json();

      // Assert response body is empty
      expect(responseBody).toEqual({});
    });
  });
});

test.describe(`POST ${usersPath}`, () => {
  test.describe('Positive cases', () => {
    test('POST /users should return 200 and valid data', async ({ apiClient }) => {
      const requestBody = {
        first_name: 'Test',
        last_name: 'User',
        email: 'example@test.com',
        job: 'driver',
      };

      const response = await apiClient.post(usersPath, requestBody);

      //Assert status code is 201
      expect(response.status()).toBe(201);

      const responseBody = await response.json();

      // Assert user was created and id and timestamp were generated
      expect(responseBody).toMatchObject(requestBody);
      expect(responseBody.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    });
  });
});

test.describe(`PUT ${usersPath}`, () => {
  test.describe('Positive cases', () => {
    test('PUT /users/id should return 200 and valid data', async ({ apiClient }) => {
      // Precondition: create the user to be updated
      let requestBody = {
        first_name: 'Test',
        last_name: 'User',
        email: 'example@test.com',
        job: 'Driver',
      };

      let response = await apiClient.post(usersPath, requestBody);

      //Assert status code is 201
      expect(response.status()).toBe(201);

      let responseBody = await response.json();
      userId = responseBody.id;

      // Update the user
      requestBody = {
        first_name: 'Updated',
        last_name: 'Test User',
        email: 'updated@test.com',
        job: 'Nurse',
      };

      response = await apiClient.put(`${usersPath}/${userId}`, requestBody);

      //Assert status code is 200
      expect(response.status()).toBe(200);

      responseBody = await response.json();

      // Assert the user was updated
      expect(responseBody).toMatchObject(requestBody);
      expect(responseBody.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
    });
  });
});

test.describe(`DELETE ${usersPath}`, () => {
  test.describe('Positive cases', () => {
    test('DELETE /users/id should return 204 and valid data', async ({ apiClient }) => {
      // Precondition: create the user to be updated
      let requestBody = {
        first_name: 'Test',
        last_name: 'User',
        email: 'example@test.com',
        job: 'Driver',
      };

      let response = await apiClient.post(usersPath, requestBody);

      //Assert status code is 201
      expect(response.status()).toBe(201);

      let responseBody = await response.json();

      // Delete the user
      response = await apiClient.delete(`${usersPath}/${responseBody.id}`);

      //Assert status code is 204
      expect(response.status()).toBe(204);
    });
  });
});
