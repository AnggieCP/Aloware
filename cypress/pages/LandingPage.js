class LandingPage {
  selectors = {
    mainHeading: "h1",
    navigation: "nav",
    footer: "footer",
    utilityBar: ".navbar-top_inner",
    utilityBarLink: ".nav-menu_link",
    cookieAcceptBtn: 'button:contains("Accept")',
  };

  visit() {
    cy.visit("/");
    return this;
  }

  dismissCookieBanner() {
    cy.get("body").then(($body) => {
      if ($body.find(this.selectors.cookieAcceptBtn).length) {
        cy.contains("button", "Accept").click();
      }
    });
    return this;
  }

  getMainHeading() {
    return cy.get(this.selectors.mainHeading);
  }

  getNavigation() {
    return cy.get(this.selectors.navigation);
  }

  getFooter() {
    return cy.get(this.selectors.footer);
  }

  getUtilityBar() {
    return cy.get(this.selectors.utilityBar);
  }

  getUtilityBarLink(label) {
    return this.getUtilityBar().contains(this.selectors.utilityBarLink, label);
  }
}

export default new LandingPage();
