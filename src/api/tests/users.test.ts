import { test, expect, APIResponse } from "@playwright/test";
import Ajv2020 from "ajv/dist/2020.js";
import addFormats from 'ajv-formats';
import * as fs from "fs";
import * as path from "path";

test.describe('Users controller tests', () => {
  test('GET /users should return 200 and valid data', async ({ request }) => {
    const response = await request.get('/api/users');

    //Assert status code is 200
    expect(response.status()).toBe(200);
    
    const responseBody = await response.json();
    
    //Load the JSON schema against which the response data will be validated
    const ajv = new Ajv2020();

    //Add email and url formats to the AJV validator
    addFormats(ajv);
    
    const schemaPath = path.resolve("./src/api/schemas/get-users.json");
    const rawSchema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
    const validate = ajv.compile(rawSchema);

    //Assert the data respects the JSON schema
    expect(validate(responseBody)).toBeTruthy();
  });
});
