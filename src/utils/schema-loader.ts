import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import * as path from 'path';
import * as fs from 'fs';

//Load the JSON schema against which the response data will be validated
const ajv = new Ajv2020({ allErrors: true });

//Add email and url formats to the AJV validator
addFormats(ajv);

const schemasDir = path.join('./src/api/schemas');

fs.readdirSync(schemasDir).forEach((file: string) => {
  if (file.endsWith('.json')) {
    const filePath = path.join(schemasDir, file);
    const schemaContent = fs.readFileSync(filePath, 'utf8');
    const schema = JSON.parse(schemaContent);

    // register the JSON schema using the file_name as the key
    const schemaKey = file.replaceAll('.json', '');
    ajv.addSchema(schema, schemaKey);
  }
});

export function validateSchema<T>(
  schemaKey: string,
  data: object,
): { isValid: boolean; errors?: string } {
  const validateFunction = ajv.getSchema<T>(schemaKey);

  if (!validateFunction) {
    throw new Error(`Schema with key "${schemaKey}" was not found.`);
  }

  const isValid = validateFunction(data) as boolean;
  return {
    isValid,
    errors: !isValid ? ajv.errorsText(validateFunction.errors) : undefined,
  };
}
