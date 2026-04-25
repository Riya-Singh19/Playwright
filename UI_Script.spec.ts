import { test, Browser, BrowserContext, Page, expect, Locator, Frame, APIResponse } from "@playwright/test";
import { webkit, chromium, firefox } from 'playwright';

//-------------------------------------writing UI and API testing together----------------------------------------
//asserting title

// test("asserting title", async ({ page, request }) => {
//     await page.goto('https://www.demoblaze.com/');
//     //fetching the text value of first product
//     const text = await page.locator("a[class='hrefch']").first().innerText();
//     console.log(text);
//     const response: APIResponse = await request.get('/entries')
//     const body = await response.json();
//     const req = body.Items[0].title;
//     console.log(req);

//     expect(text).toBe(req);
// })

//-------------------script that is adding  2products to Cart and getting the text of both products----------------------------
//API TESTING

test('GET API TEST', async ({ page, request }) => {

    const response: APIResponse = await request.post("/addtocart", {
        data: [{
            "cookie": "MicrosoftApplicationsTelemetryDeviceId=016a4abc-d3a5-4fb8-8d2e-6eeaa9c56790",
            "flag": false,
            "id": "1144ed42-5250-29b4-b261-adb66a5f9e70",
            "prod_id": 1,
        },
        {
            "cookie": "MicrosoftApplicationsTelemetryDeviceId=016a4abc-d3a5-4fb8-8d2e-6eeaa9c56790",
            "flag": false,
            "id": "88133791-b878-b411-019f-083c26fe00b2",
            "prod_id": 2
        }]
    });
    //Getting the response

    const viewCartRes: APIResponse = await request.post("/viewcart", {

        //  const body = await response.json();
        // console.log(body);

    });
    //UI TESTING

    await page.goto('https://www.demoblaze.com/cart.html');

    const product1 = await page.getByText('Nokia lumia 1520').first().textContent();
    const product2 = page.getByText('Samsung galaxy s6').first().textContent();

    console.log(product1, product2);
})




