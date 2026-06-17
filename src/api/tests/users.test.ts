import { validateSchema } from 'utils/schema-loader';
import { JsonSchemas } from 'api/enums/JsonSchemas';
import { test, expect } from 'api/api-fixture';
import { TestInfo } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import * as path from 'path';
import * as fs from 'fs';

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

const testUser = {
  first_name: 'Test',
  last_name: 'User',
  email: 'example@test.com',
  job: 'Driver',
};

async function attachSchemaErrors(errors: string | undefined, testInfo: TestInfo) {
  if (errors) {
    await testInfo.attach('Schema validation errors', {
      body: errors,
      contentType: 'text/plain',
    });
  }
}

test.describe(`GET ${usersPath}`, () => {
  test.describe('Positive cases', () => {
    test('should get a list of users when a page number is specified', async ({
      apiClient,
    }, testInfo) => {
      const pageNumber = 2;
      const queryParams = new URLSearchParams({ page: `${pageNumber}` });

      const response = await apiClient.get(`${usersPath}`, queryParams);

      //Assert status code is 200
      expect(response.status()).toBe(200);

      const responseBody = await response.json();

      let { isValid, errors } = validateSchema(JsonSchemas.Get_Users, responseBody);

      attachSchemaErrors(errors, testInfo);

      //Assert the data respects the JSON schema
      expect(isValid).toBeTruthy();

      // Assert the correct page was returned
      expect(responseBody.page).toEqual(pageNumber);

      //Assert number of items is less than or equal to the number of users per page
      expect(responseBody.data.length).toBeLessThanOrEqual(responseBody.per_page);
    });

    test('should get a user when user ID is valid', async ({ apiClient }) => {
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

    test('should get a list of users when a delay is specified', async ({
      apiClient,
    }, testInfo) => {
      const delay = 3;

      test.setTimeout((delay + 1) * 1000);

      const queryParams = new URLSearchParams({ delay: `${delay}` });

      const response = await apiClient.get(`${usersPath}`, queryParams);

      //Assert status code is 200
      expect(response.status()).toBe(200);

      const responseBody = await response.json();

      let { isValid, errors } = validateSchema(JsonSchemas.Get_Users, responseBody);

      attachSchemaErrors(errors, testInfo);

      //Assert the data respects the JSON schema
      expect(isValid).toBeTruthy();

      //Assert number of items is less than or equal to the number of users per page
      expect(responseBody.data.length).toBeLessThanOrEqual(responseBody.per_page);
    });
  });

  test.describe('Negative cases', () => {
    test('should return 404 not found when user ID is not valid', async ({ apiClient }) => {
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
    const testData: Array<Record<string, unknown>> = parse(
      fs.readFileSync('./src/api/data/users.csv'),
      {
        columns: true,
        skip_empty_lines: true,
      },
    );

    for (const user of testData) {
      test(`should create a new user with email "${user.email}" when request data is valid`, async ({
        apiClient,
      }) => {
        console.log(user.first_name);
        const response = await apiClient.post(usersPath, user);

        //Assert status code is 201
        expect(response.status()).toBe(201);

        const responseBody = await response.json();

        // Assert user was created and id and timestamp were generated
        expect(responseBody).toMatchObject(user);
        expect(responseBody.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
      });
    }
  });
});

test.describe(`PUT ${usersPath}`, () => {
  test.describe('Positive cases', () => {
    test('should update the user when request data is valid', async ({ apiClient }) => {
      // Precondition: create the user to be updated
      let response = await apiClient.post(usersPath, testUser);

      //Assert status code is 201
      expect(response.status()).toBe(201);

      let responseBody = await response.json();
      userId = responseBody.id;

      // Update the user
      const requestBody = {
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
    test('should delete the user when user ID is valid', async ({ apiClient }) => {
      // Precondition: create the user to be updated
      let response = await apiClient.post(usersPath, testUser);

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
