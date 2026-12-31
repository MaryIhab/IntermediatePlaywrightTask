import { APIRequestContext } from '@playwright/test';

const BOOKS_URL = 'https://fakerapi.it/api/v2/books';

async function getBooks(request: APIRequestContext) {
  const response = await request.get(BOOKS_URL);
  return response;
}

export default { getBooks };