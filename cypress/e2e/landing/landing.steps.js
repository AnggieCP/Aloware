import { Given, Then } from "@badeball/cypress-cucumber-preprocessor";
import LandingPage from "../../pages/LandingPage";

Given("I visit the Aloware landing page", () => {
  LandingPage.visit();
  LandingPage.dismissCookieBanner();
});

Then("the page should load successfully", () => {
  cy.url().should("eq", `${Cypress.config("baseUrl")}/`);
  cy.title().should("not.be.empty");
  LandingPage.getMainHeading().should("be.visible");
});

Then("I should see the utility bar with the following options:", (dataTable) => {
  const options = dataTable.raw().flat();
  options.forEach((option) => {
    LandingPage.getUtilityBarLink(option).should("be.visible");
  });
});

Then("the {string} utility bar option should link to {string}", (label, url) => {
  LandingPage.getUtilityBarLink(label)
    .should("have.attr", "href", url)
    .and("have.attr", "target", "_blank");
});
