import { Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { startApplicationPage, page } from "../../globalPagesSetup.js";
import { productInfo } from "../../utilities/qa-data-reader.js";
import { todo } from "node:test";

Then("program start date is displayed", async function () {
  await expect(startApplicationPage.programStartDate).toBeVisible();
});

Then("program start date is correct", async function () {
  await expect(startApplicationPage.programStartDate).toHaveText(
    productInfo.startDate
  );
});

Then("refund dates are displayed", async function () {
  await expect(startApplicationPage.refundEndDate).toBeVisible();
});

Then("refund dates are correct", async function () {
  //TODO
  await expect(startApplicationPage.refundEndDate).toHaveText(
    productInfo.refundEndDate
  );
});

