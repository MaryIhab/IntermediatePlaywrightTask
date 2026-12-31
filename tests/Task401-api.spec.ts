import { test, expect } from '@playwright/test';
import Endpoints from '../Pages/API/Endpoints';

let response;
let jsonResponse;

test.describe('Task 401', () => {

    test('Get books returns 200', async ({ request }) => {
    response = await Endpoints.getBooks(request);
    jsonResponse=await response.json();
    console.log(jsonResponse);
    expect(response.status()).toBe(200);
  });

  test('Print title of books with ID 10', async ({ request }) => {
    response = await Endpoints.getBooks(request);
    jsonResponse = await response.json();

    const book = jsonResponse.data[9];
    expect(book).toBeDefined();
    console.log(jsonResponse);
    console.log(book.title);

  });
});