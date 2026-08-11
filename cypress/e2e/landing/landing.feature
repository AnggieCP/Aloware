Feature: Aloware landing page
  As a visitor
  I want the landing page to load successfully
  So that I can browse Aloware's product information

  Background: Visit Aloware site
    Given I visit the Aloware landing page

  @TC-001 @smoke
  Scenario: Landing page loads successfully
    Then the page should load successfully

  @TC-007
  Scenario: Utility bar displays the expected set of options
    Then I should see the utility bar with the following options:
      | Branded Calling   |
      | RCS Messaging     |
      | MCP               |
      | Knowledge Base    |
      | Download App      |
      | Become a Partner  |
      | Admin Login       |
      | Agent Login       |

  @TC-008
  Scenario: "Branded Calling" opens the Branded Calling product page
    Then the "Branded Calling" utility bar option should link to "https://aloware.com/products/branded-calling"
