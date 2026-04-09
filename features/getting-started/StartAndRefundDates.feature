@sep11
Feature: Program start dates and Refund dates

    As a customer, I want to see the program start dates and refund policy details before enrolling
    so that I can make informed decisions.

    #* AC1: Program Start date and refund dates must be displayed in Step 1 in Test Automation with Selenium Program.

    Background:
        Given user is on the enrollment page


    Scenario: Verify that program start date and refund dates are displayed
        Then program start date is displayed
        And  program start date is correct
        Then refund dates are displayed
        And  refund dates are correct
