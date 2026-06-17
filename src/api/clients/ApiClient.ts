import { APIRequestContext } from '@playwright/test';

export default class ApiClient {
  private request: APIRequestContext;
  private baseUrl: string;

  constructor(request: APIRequestContext, baseUrl: string) {
    this.request = request;
    this.baseUrl = baseUrl;
  }

  async get(endpoint: string, queryParams?: URLSearchParams) {
    return this.invoke('get', endpoint, queryParams, undefined);
  }

  async post(endpoint: string, requestBody?: object, queryParams?: URLSearchParams) {
    return this.invoke('post', endpoint, queryParams, requestBody);
  }

  async put(endpoint: string, requestBody?: object, queryParams?: URLSearchParams) {
    return this.invoke('put', endpoint, queryParams, requestBody);
  }

  async patch(endpoint: string, requestBody?: object, queryParams?: URLSearchParams) {
    return this.invoke('patch', endpoint, queryParams, requestBody);
  }

  async delete(endpoint: string, queryParams?: URLSearchParams) {
    return this.invoke('delete', endpoint, queryParams, undefined);
  }

  private async invoke(
    method: string,
    endpoint: string,
    queryParams?: URLSearchParams,
    body?: object,
  ) {
    const requestOptions = {
      method: method,
      data: body,
    };

    let requestUrl = endpoint ? this.baseUrl.concat(endpoint) : this.baseUrl;
    requestUrl = queryParams ? requestUrl.concat(`?${queryParams.toString()}`) : requestUrl;

    const response = await this.request.fetch(requestUrl, requestOptions);

    return response;
  }
}
